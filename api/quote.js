// The public preview may quote a set. No order, payment or customer record is created.
const {SETS} = require('./_shop.js');
const prices = Object.freeze(Object.fromEntries(Object.entries(SETS).map(([k,v])=>[k,v.cents])));
module.exports = function quote(req,res) {
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Allow','POST');
 const fail = code => res.status(code).json({ordersOpen:false,error:'Quote unavailable'});
 if(req.method!=='POST')return fail(405);
 if(req.headers['content-type']?.split(';')[0].trim()!=='application/json')return fail(415);
 if(Number(req.headers['content-length'])>256)return fail(413);
 let body;
 try{body=req.body}catch{return fail(400)}
 if(!body||typeof body!=='object'||Object.keys(body).length!==2)return fail(400);
 const {sku,quantity}=body;
 if(typeof sku!=='string'||!Object.hasOwn(prices,sku)||!Number.isInteger(quantity)||quantity<1||quantity>(sku==='hall'?5:1))return fail(400);
 return res.status(200).json({sku,quantity,currency:'USD',unitCents:prices[sku],subtotalCents:prices[sku]*quantity,shippingCents:sku==='hall'?null:0,taxCents:null,ordersOpen:false,dueCents:0})
}
