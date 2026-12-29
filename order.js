/* The order page and the confirmation page.
   A player's photo and details stay on this device until the buyer presses the payment button. */
(()=>{
const $=i=>document.getElementById(i),q=new URLSearchParams(location.search),OPEN=document.documentElement.dataset.orders==='open',PICK=10;
const SETN={hall:['Hall of Fame','35 printed cards',5999,['3 matching sets of 10 cards','4 extra copies of a favorite','1 printed Golden Ticket']],superstar:['Superstar','15 printed cards',3999,['1 set of 10 different cards','4 extra copies of a favorite','1 printed Golden Ticket']],rookie:['Rookie','10 printed cards',2999,['10 different two-sided cards','Their number, stats and team','Your message on the back']]};
const STATES='AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const money=c=>'$'+(c/100).toFixed(2),track=(n,d)=>window.skTrack&&skTrack(n,d||{}),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const base=()=>new Promise(ok=>{let r;try{r=indexedDB.open('stadiumkid-cards',1)}catch(e){return ok(null)}r.onupgradeneeded=()=>r.result.createObjectStore('players',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)});
const saved=async id=>{const d=await base();if(!d)return null;return new Promise(ok=>{const s=d.transaction('players','readonly').objectStore('players'),r=id?s.get(id):s.getAll();r.onsuccess=()=>ok(id?r.result||null:(r.result||[]).sort((a,b)=>b.t-a.t)[0]||null);r.onerror=()=>ok(null)})};
const engine=()=>new Promise(ok=>{const go=()=>window.SK&&SK.render?ok(true):0;if(go())return;let n=0;const t=setInterval(()=>{if(go()||++n>150){clearInterval(t);ok(!!(window.SK&&SK.render))}},100)});
let url='';
function hold(p){if(p.photo&&p.photo.blob){url=URL.createObjectURL(p.photo.blob);SK.KIDS.me={...p.photo.meta,src:url}}}
const fit=e=>{const b=e.firstElementChild;if(b&&e.clientWidth)b.style.transform='scale('+e.clientWidth/750+')'};
const sized=new ResizeObserver(l=>l.forEach(x=>fit(x.target)));
async function draw(e,k,d,mark){const t=e._t=(e._t||0)+1;await SK.ready(k.split('/')[0],d);if(e._t!==t)return;const h=await SK.render(k,'front',d);if(e._t!==t)return;const b=el('div');b.innerHTML=h+(mark?'<div class="wm" aria-hidden="true"><b>PREVIEW</b></div>':'');b.style.cssText='width:750px;height:1050px';b.querySelectorAll('img').forEach(i=>i.alt='');await Promise.all([...b.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));if(e._t!==t)return;e.replaceChildren(b);fit(e);sized.observe(e)}

/* ---------------- the order page ---------------- */
async function orderPage(){
 const say=t=>{$('os').textContent=t},empty=(h,t)=>{$('oeh').textContent=h;$('oet').textContent=t;$('oempty').hidden=false;$('obody').hidden=true;document.querySelector('.ord .steps3').hidden=true};
 if(!await engine())return empty('The card maker didn’t load','Check your connection, then reload this page.');
 const want=q.get('player'),X=await saved(want||localStorage.skPlayer||'')||(want?null:await saved());
 const L=SK.LIST,row=s=>L.find(r=>r[0]===s);
 if(!X||!row(X.sport))return empty(want?'That player isn’t saved on this device':'Make their cards first',want?'Cards are saved in the browser you made them in. Open My cards on that device, or start a new player here.':'Add a photo and a name in the card maker. Then come back here to see the set.');
 const name=[X.v.first,X.v.last].map(s=>(s||'').trim()).filter(Boolean).join(' ');
 if(!X.photo||!name)return empty(!X.photo?'Add their photo first':'Add their name first',(!X.photo?'A printed set needs your player’s photo.':'A printed set needs your player’s name.')+' It takes a minute in the card maker.'),$('oeb').href='/studio?player='+encodeURIComponent(X.id),void 0;
 hold(X);
 const ten=row(X.sport)[2].slice(0,PICK),key=c=>X.sport+'/'+c,by=X.by[X.sport]||{pos:'',stats:SK.SAMPLE[key(ten[0])].stats.map(s=>[s[0],''])},data={...X.v,pos:by.pos,stats:by.stats,kid:'me'};
 let set=SETN[q.get('set')]?q.get('set'):'';try{if(!set&&SETN[sessionStorage.skSet])set=sessionStorage.skSet}catch(e){}if(!set)set='superstar';
 let fav='';try{fav=JSON.parse(sessionStorage.skFav||'{}')[X.id+X.sport]||''}catch(e){}if(!ten.includes(fav))fav=ten.includes(q.get('fav'))?q.get('fav'):ten.includes(X.card[X.sport])?X.card[X.sport]:ten[0];
 $('obody').hidden=false;$('oempty').hidden=true;$('oedit').href='/studio?player='+encodeURIComponent(X.id);
 document.title=(OPEN?'Order ':'Review ')+name+'’s cards | StadiumKid';$('oh').textContent=OPEN?'Order '+name+'’s cards':name+'’s set';
 $('owho').textContent=name+' · '+row(X.sport)[1];
 /* set choice */
 $('osets').replaceChildren(...Object.entries(SETN).map(([k,S])=>{const l=el('label'),i=el('input'),b=el('span');i.type='radio';i.name='oset';i.value=k;i.checked=k===set;b.append(el('b','',S[0]),el('small','',S[1]),el('em','',money(S[2])));l.append(i,b);i.onchange=()=>{set=k;try{sessionStorage.skSet=k}catch(e){}paint()};return l}));
 /* the ten designs, and the favorite that gets four extra copies */
 $('oten').replaceChildren(...ten.map(c=>{const l=el('label'),i=el('input'),v=el('i','card'),n=el('span','',SK.BY[key(c)].name),m=el('em','ofav','Favorite');v.setAttribute('aria-hidden','true');i.type='radio';i.name='ofav';i.value=c;i.checked=c===fav;i.onchange=()=>{fav=c;try{sessionStorage.skFav=JSON.stringify({[X.id+X.sport]:c})}catch(e){}paint()};l.append(i,v,n,m);return l}));
 const seen=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){seen.unobserve(x.target);draw(x.target,key(x.target.previousElementSibling.value),data,true).catch(()=>{})}}),{rootMargin:'300px'});
 $('oten').querySelectorAll('i.card').forEach(v=>seen.observe(v));
 const sum=()=>{const S=SETN[set],rows=[['Set',S[0]+', '+S[1]],['Includes',S[3].join(' · ')],['Player',name+', '+row(X.sport)[1]]];if(set!=='rookie')rows.push(['Favorite','4 extra copies of '+SK.BY[key(fav)].name]);rows.push(['Shipping','Standard U.S., one address, included'],['Tax',OPEN?'Added at payment':'Extra'],[OPEN?'Total before tax':'Planned price',money(S[2])]);
  $('osum').replaceChildren(...rows.flatMap(([a,b],i)=>{const t=el('dt','',a),v=el('dd','',b);if(i===rows.length-1)t.className=v.className='tot';return [t,v]}))};
 function paint(){const S=SETN[set],x=set==='rookie';$('oten').classList.toggle('nofav',x);$('oten').querySelectorAll('input').forEach(i=>{i.disabled=x;i.checked=i.value===fav});$('otenL').textContent=x?'The ten designs in this set':'The ten designs in this set. Tap one to pick the favorite.';$('otenH').textContent=x?'Rookie is one of each design, front and back.':S[0]+' adds 4 extra copies of one favorite to trade or frame.';sum();draw($('oc'),key(x?ten[0]:fav),data,true).catch(()=>{});if(OPEN)$('ogo').textContent='Continue to payment · '+money(S[2])}
 paint();
 if(!OPEN){$('oclosed').hidden=false;return}
 {const r=$('st-rev'),o=$('st-ord'),v=document.createElement('span');v.className='vh';v.textContent='Done: ';r.removeAttribute('aria-current');r.className='ok';r.prepend(v);o.textContent='Order';o.setAttribute('aria-current','step')}
 /* ---- ordering is open: the delivery form ---- */
 const f=$('of'),F=n=>f.elements[n],fields=['email','name','line1','line2','city','state','zip'];f.hidden=false;$('oopen').hidden=false;
 F('state').append(...STATES.map(s=>{const o=el('option','',s);o.value=s;return o}));
 try{const d=JSON.parse(sessionStorage.skOrderForm||'{}');fields.forEach(n=>{if(d[n])F(n).value=d[n]});if(d.consent===X.id)F('consent').checked=true}catch(e){}
 const keep=()=>{try{sessionStorage.skOrderForm=JSON.stringify({...Object.fromEntries(fields.map(n=>[n,F(n).value])),consent:F('consent').checked?X.id:''})}catch(e){}};
 const rules={email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'Enter an email address, like name@example.com.',name:v=>v.length>1?'':'Enter the name for the package.',line1:v=>v.length>2?'':'Enter the street address.',city:v=>v.length>1?'':'Enter the city.',state:v=>STATES.includes(v)?'':'Choose a state. We ship within the United States.',zip:v=>/^\d{5}(-\d{4})?$/.test(v)&&!/^00000/.test(v)?'':'Enter a 5-digit ZIP code.',consent:()=>F('consent').checked?'':'Tick the box so we can use the photo to print the cards.'};
 const mark=(n,msg)=>{const i=F(n),e=$('e-'+n);i.setAttribute('aria-invalid',msg?'true':'false');e.textContent=msg;e.hidden=!msg;return !msg};
 const test=n=>mark(n,rules[n](n==='consent'?'':F(n).value.trim()));
 Object.keys(rules).forEach(n=>{const i=F(n);i.addEventListener('blur',()=>{if(n==='consent'||i.value.trim())test(n)});const again=()=>{keep();if(i.getAttribute('aria-invalid')==='true')test(n);if($('onote').textContent){const left=f.querySelectorAll('[aria-invalid=true]').length;$('onote').textContent=left?(left===1?'One thing to fix above.':left+' things to fix above.'):''}};i.addEventListener('input',again);i.addEventListener('change',again)});
 F('line2').addEventListener('input',keep);
 if(q.get('canceled')){say('Payment was canceled. Nothing was charged, and your details are still here.');{const s=$('os');s.tabIndex=-1;setTimeout(()=>{$('oside').scrollIntoView({block:'center'});s.focus({preventScroll:true})},400)}history.replaceState(null,'',location.pathname+'?player='+encodeURIComponent(X.id))}
 let busy=false;const go=$('ogo'),note=$('onote'),tell=t=>{note.textContent='';requestAnimationFrame(()=>{note.textContent=t})};
 /* phones: the total and the way forward stay in reach until the real button is on screen */
 if('IntersectionObserver' in window){const bar=el('div','obar'),t=el('b'),b=el('button','btn','Continue to payment');b.type='button';bar.hidden=true;bar.append(t,b);$('main').append(bar);const up=()=>{t.textContent=(go.textContent.split(' · ')[1]||'')};up();new MutationObserver(up).observe(go,{childList:true,characterData:true,subtree:true});b.onclick=()=>go.click();new IntersectionObserver(e=>{bar.hidden=e[0].isIntersecting;document.documentElement.classList.toggle('hasbar',!bar.hidden)}).observe($('oopen'))}
 f.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;
  const bad=Object.keys(rules).filter(n=>!test(n));
  if(bad.length){F(bad[0]).focus();return tell(bad.length===1?'One thing to fix above.':bad.length+' things to fix above.')}
  busy=true;go.setAttribute('aria-busy','true');go.dataset.t=go.textContent;go.textContent='Sending your order…';tell('');
  const done=t=>{busy=false;go.removeAttribute('aria-busy');go.textContent=go.dataset.t;if(t)tell(t)};
  try{
   const body={set,sport:X.sport,favorite:set==='rookie'?null:fav,player:{first:X.v.first||'',last:X.v.last||'',num:X.v.num||'',team:X.v.team||'',msg:X.v.msg||'',extra:X.v.extra||'',pos:by.pos||'',stats:by.stats},email:F('email').value.trim(),ship:Object.fromEntries(['name','line1','line2','city','state','zip'].map(n=>[n,F(n).value.trim()])),photoConsent:true,hasPhoto:true};
   const r=await fetch('/api/order',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));
   if(r.status===422&&j.field&&f.elements[j.field]){mark(j.field,j.error);F(j.field).focus();return done('One thing to fix above.')}
   if(!r.ok||!j.payUrl)return done(j.error||'We couldn’t start your order. Nothing was charged. Please try again.');
   go.textContent='Sending the photo…';
   const up=await fetch(j.photoUrl,{method:'PUT',headers:{'content-type':X.photo.blob.type||'image/png'},body:X.photo.blob});
   if(!up.ok)return done('The photo didn’t upload. Nothing was charged. Check your connection and try again.');
   store('skOrderNow',{id:j.id,key:j.key,player:X.id,set,cents:j.cents,t:Date.now()});track('InitiateCheckout',{value:j.cents/100,currency:j.currency,content_ids:[set]});
   go.textContent='Opening payment…';location.assign(j.payUrl)
  }catch(err){done(navigator.onLine===false?'You’re offline. Nothing was charged. Reconnect and try again.':'We couldn’t reach our server. Nothing was charged. Please try again.')}});
}

/* ---------------- the confirmation page ---------------- */
async function thanksPage(){
 const show=(h,t,ok)=>{$('th').textContent=h;$('tt').textContent=t;$('tbody').hidden=!ok;$('tfail').hidden=!!ok};
 if(!OPEN)return show('Ordering isn’t open yet','No orders are taken and nothing is charged. You can make and save cards today.');
 const id=(q.get('o')||'').toUpperCase(),list=store('skOrders')||[],now=store('skOrderNow'),key=q.get('k')||(list.find(o=>o.id===id)||{}).key||(now&&now.id===id?now.key:'');
 if(!id||!key)return show('We couldn’t find that order','Open this page on the device you ordered from. It is saved there under My cards.');
 let j={},r;try{r=await fetch('/api/order?o='+encodeURIComponent(id)+'&k='+encodeURIComponent(key));j=await r.json()}catch(e){return show('We couldn’t load your order','Check your connection, then reload this page. If you paid, your order is safe.')}
 if(!r.ok||!j.order)return show('We couldn’t find that order','Open this page on the device you ordered from. It is saved there under My cards.');
 const o=j.order;
 if(o.state==='awaiting'){show('Payment isn’t finished','Nothing was charged. You can go back and finish your order.');const a=$('tback');a.hidden=false;a.href='/order'+(now&&now.player?'?player='+encodeURIComponent(now.player):'');return}
 if(q.get('k'))history.replaceState(null,'','/order/thanks?o='+encodeURIComponent(id));
 if(!list.some(x=>x.id===id)){list.unshift({id,key,set:o.set,name:o.player,cents:o.cents,t:Date.now()});store('skOrders',list.slice(0,20));track('Purchase',{value:o.cents/100,currency:o.currency,content_ids:[o.set],order_id:id})}
 try{localStorage.removeItem('skOrderNow');sessionStorage.removeItem('skOrderForm')}catch(e){}
 show('Order placed. '+o.player+' is going to print.','Order '+o.id+'. Keep this number in case you need help.',true);document.title='Order '+o.id+' | StadiumKid';
 const S=SETN[o.set],rows=[['Order number',o.id],['Set',o.setName+', '+o.cards+' printed cards'],['Player',o.player],['Sending to',o.shipTo],['Paid',money(o.cents)]];
 $('tsum').replaceChildren(...rows.flatMap(([a,b])=>[el('dt','',a),el('dd','',b)]));
 /* their card, if the player is still saved on this device */
 const P=await engine()&&((now&&await saved(now.player))||await saved(localStorage.skPlayer||''));
 if(P&&P.photo&&P.sport===o.sport){hold(P);const c=o.favorite||SK.LIST.find(x=>x[0]===P.sport)[2][0],by=P.by[P.sport]||{pos:'',stats:[]};$('tcard').hidden=false;draw($('tc'),P.sport+'/'+c,{...P.v,pos:by.pos,stats:by.stats,kid:'me'},false).catch(()=>{$('tcard').hidden=true})}
}
const page=document.body.dataset.page;(page==='thanks'?thanksPage():orderPage()).catch(()=>{const s=$('os')||$('tt');if(s)s.textContent='Something went wrong loading this page. Please reload.'});
})();
