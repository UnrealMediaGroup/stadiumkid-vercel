// Orders. Closed unless ORDERS_OPEN=1 and a backend is connected.
//   POST /api/order            a new order: checked here, priced here, then handed to the backend
//   GET  /api/order?o=ID&k=KEY  what the buyer may see about that order
// A backend is one file that exports:
//   create(order)   -> { id, key, payUrl, photoUrl }   save it as awaiting payment; say where the photo and the buyer go next
//   find(id, key)   -> the saved order, or null
// Payments, storage and email all live in the backend, so changing provider never touches this file or the pages.
const { check, view } = require('./_shop.js');

function backend() {
  if (process.env.ORDERS_OPEN !== '1') return { closed: true };
  const name = process.env.ORDER_BACKEND || '';
  // The test backend keeps orders in memory and takes no money. It never loads on the public host.
  if (name === 'demo' && !process.env.VERCEL) return require('../launch/backend-demo.js');
  return { missing: true };
}

module.exports = async function order(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const send = (code, data) => res.status(code).json(data);
  const b = backend();
  if (b.closed) return send(503, { ordersOpen: false, error: 'Ordering isn’t open yet.' });
  if (b.missing) return send(501, { ordersOpen: false, error: 'Ordering isn’t connected yet.' });
  try {
    if (req.method === 'GET') {
      const q = req.query || {};
      const o = /^[A-Z0-9-]{6,24}$/.test(q.o || '') && /^[a-f0-9]{32,64}$/.test(q.k || '') ? await b.find(q.o, q.k) : null;
      return o ? send(200, { ordersOpen: true, order: view(o) }) : send(404, { ordersOpen: true, error: 'We couldn’t find that order.' });
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return send(405, { error: 'Not allowed' }); }
    if ((req.headers['content-type'] || '').split(';')[0].trim() !== 'application/json') return send(415, { error: 'Send JSON.' });
    if (Number(req.headers['content-length']) > 16384) return send(413, { error: 'That order is too large.' });
    let body; try { body = req.body; } catch { return send(400, { error: 'That order could not be read.' }); }
    const r = check(body);
    if (r.error) return send(422, { ordersOpen: true, error: r.error, field: r.field });
    const made = await b.create(r.order);
    return send(201, { ordersOpen: true, id: made.id, key: made.key, payUrl: made.payUrl, photoUrl: made.photoUrl, cents: r.order.cents, currency: r.order.currency });
  } catch (e) {
    return send(500, { error: 'Something went wrong on our side. Nothing was charged. Please try again.' });
  }
};
