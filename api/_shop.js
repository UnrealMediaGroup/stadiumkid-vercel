// Shared by the order endpoints. The one place prices live on the server.
// The browser never sets a price: it sends a set name and the server looks the price up here.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SETS = Object.freeze({
  rookie: { name: 'Rookie', cards: 10, cents: 2999, extras: false },
  superstar: { name: 'Superstar', cards: 15, cents: 3999, extras: true },
  hall: { name: 'Hall of Fame', cards: 35, cents: 5999, extras: true },
});
const STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const PRINTED = 10; // the first ten designs of a sport are the printed set

// The catalogue the site shows, read from the same file the pages load.
let catalogue;
function designs(sport) {
  if (catalogue === undefined) {
    try {
      const box = { window: {} };
      vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'sets.js'), 'utf8'), box, { timeout: 500 });
      catalogue = new Map(box.window.SETS.map(r => [r[0], r[2].slice(0, PRINTED).map(d => d[0])]));
    } catch { catalogue = null; }
  }
  return catalogue ? catalogue.get(sport) || null : undefined;
}

const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');

// Returns { order } with only the fields we accept, or { error, field } naming the first problem.
function check(b) {
  const bad = (field, error) => ({ field, error });
  if (!b || typeof b !== 'object' || Array.isArray(b)) return bad('', 'That order could not be read.');
  if (!Object.hasOwn(SETS, b.set)) return bad('set', 'Choose a set.');
  const set = SETS[b.set];
  const sport = text(b.sport, 40);
  if (!/^[a-z0-9-]{1,40}$/i.test(sport)) return bad('sport', 'Choose a sport.');
  const ten = designs(sport);
  if (ten === undefined) return bad('', 'The design list could not be loaded. Try again in a minute.');
  if (!ten) return bad('sport', 'That sport is not available.');
  let favorite = null;
  if (set.extras) {
    favorite = text(b.favorite, 40);
    if (!ten.includes(favorite)) return bad('favorite', 'Choose a favorite from the ten designs in the set.');
  }
  const p = b.player && typeof b.player === 'object' ? b.player : {};
  const player = { first: text(p.first, 24), last: text(p.last, 28), num: text(p.num, 3).replace(/\D/g, ''), team: text(p.team, 40), pos: text(p.pos, 24), msg: text(p.msg, 240), extra: text(p.extra, 60), stats: [] };
  if (!player.first && !player.last) return bad('player', 'Add your player’s name in the card maker first.');
  if (Array.isArray(p.stats)) for (const s of p.stats.slice(0, 8)) if (Array.isArray(s)) player.stats.push([text(s[0], 24), text(s[1], 24)]);
  const email = text(b.email, 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return bad('email', 'Enter an email address, like name@example.com.');
  const s = b.ship && typeof b.ship === 'object' ? b.ship : {};
  const ship = { name: text(s.name, 80), line1: text(s.line1, 100), line2: text(s.line2, 100), city: text(s.city, 60), state: text(s.state, 2).toUpperCase(), zip: text(s.zip, 10) };
  if (ship.name.length < 2) return bad('name', 'Enter the name for the package.');
  if (ship.line1.length < 3) return bad('line1', 'Enter the street address.');
  if (ship.city.length < 2) return bad('city', 'Enter the city.');
  if (!STATES.includes(ship.state)) return bad('state', 'Choose a state. We ship within the United States.');
  if (!/^\d{5}(-\d{4})?$/.test(ship.zip) || /^00000/.test(ship.zip)) return bad('zip', 'Enter a 5-digit ZIP code.');
  if (b.photoConsent !== true) return bad('consent', 'Tick the box so we can use the photo to print the cards.');
  if (b.hasPhoto !== true) return bad('player', 'Add your player’s photo in the card maker first.');
  return { order: { set: b.set, setName: set.name, cards: set.cards, sport, designs: ten, favorite, player, email, ship, cents: set.cents, currency: 'USD', photoConsent: true, consentAt: new Date().toISOString() } };
}

// What a buyer may see about their own order. No email, no street address, no photo.
const view = o => ({ id: o.id, state: o.state, set: o.set, setName: o.setName, cards: o.cards, sport: o.sport, favorite: o.favorite, player: [o.player.first, o.player.last].filter(Boolean).join(' '), shipTo: o.ship.name + ', ' + o.ship.city + ', ' + o.ship.state, cents: o.cents, currency: o.currency, placed: o.placed, photo: !!o.photo });

module.exports = { SETS, STATES, PRINTED, check, view, designs };
