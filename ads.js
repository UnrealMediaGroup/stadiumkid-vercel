/* StadiumKid ad measurement. Loaded only when nav.js has a Meta or TikTok pixel id.
   Asks first. Loads a pixel only after "Allow". "No thanks" is remembered and nothing loads.
   Sends event names only: PageView, ViewContent (set pages), PhotoAdded, CardsReady, ReviewOpened. */
(()=>{const A=window.SK_ADS||{},KEY='skAds',get=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}},put=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
if(!A.meta&&!A.tiktok)return;let on=false;
const SETS={'/hall-of-fame':['Hall of Fame',59.99],'/superstar-set':['Superstar',39.99],'/rookie':['Rookie',29.99]};
/* checkout and purchase carry the set and the price only: never a name, an address or an email */
const TT={Purchase:'CompletePayment'};
const send=(name,data)=>{const std=['PageView','ViewContent','InitiateCheckout','Purchase'].includes(name);
  if(A.meta&&window.fbq)window.fbq(std?'track':'trackCustom',name,data);
  if(A.tiktok&&window.ttq){if(name==='PageView')window.ttq.page();else window.ttq.track(TT[name]||name,data)}};
window.skTrackGo=()=>{if(!on)return;const q=window.skTrackQ||[];while(q.length){const [n,d]=q.shift();send(n,d)}};
const start=()=>{if(on)return;on=true;
  if(A.meta){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');window.fbq('init',String(A.meta))}
  if(A.tiktok){!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];ttq.setAndDefer=function(o,m){o[m]=function(){o.push([m].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(id){var u='https://analytics.tiktok.com/i18n/pixel/events.js';ttq._i=ttq._i||{};ttq._i[id]=[];ttq._i[id]._u=u;ttq._t=ttq._t||{};ttq._t[id]=+new Date;ttq._o=ttq._o||{};ttq._o[id]={};var s=d.createElement('script');s.type='text/javascript';s.async=!0;s.src=u+'?sdkid='+encodeURIComponent(id)+'&lib='+t;var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x)};ttq.load(String(A.tiktok))}(window,document,'ttq')}
  send('PageView',{});const S=SETS[location.pathname];if(S)send('ViewContent',{content_name:S[0],content_type:'product',value:S[1],currency:'USD'});window.skTrackGo()};
const ask=()=>{if(document.getElementById('adask'))return;const d=document.createElement('div');d.id='adask';d.setAttribute('role','region');d.setAttribute('aria-label','Ad cookies');
  d.style.cssText='position:fixed;z-index:50;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:34rem;margin:0 auto;padding:16px 18px;border-radius:14px;background:#fff;color:#091932;box-shadow:0 10px 40px rgba(9,25,50,.35);font:500 .9375rem/1.5 DM,system-ui,Arial,sans-serif';
  const names=[A.meta&&'Meta',A.tiktok&&'TikTok'].filter(Boolean).join(' and ');
  d.innerHTML='<p style="margin:0 0 12px"><b>Ad cookies.</b> May we use cookies from '+names+' to see which of our ads bring people here? Photos, names and messages are never shared. You can change this any time from the footer.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" data-a="no" style="flex:1 1 9rem;min-height:48px;border-radius:12px;border:1.5px solid #091932;background:#fff;color:#091932;font:700 1rem/1 DM,system-ui,Arial,sans-serif;cursor:pointer">No thanks</button><button type="button" data-a="yes" style="flex:1 1 9rem;min-height:48px;border-radius:12px;border:1.5px solid #091932;background:#091932;color:#fff;font:700 1rem/1 DM,system-ui,Arial,sans-serif;cursor:pointer">Allow</button></div>';
  d.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;put(b.dataset.a);d.remove();if(b.dataset.a==='yes')start();const l=document.getElementById('adlink');l&&l.focus()});
  document.body.append(d)};
const foot=()=>{const f=document.querySelector('footer .wrap');if(!f||document.getElementById('adlink'))return;const b=document.createElement('button');b.type='button';b.id='adlink';b.textContent='Ad cookie choices';b.style.cssText='background:none;border:0;padding:12px 0;color:#ccd6e8;font:inherit;text-decoration:underline;cursor:pointer;min-height:44px';b.onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}ask()};f.append(b)};
const go=()=>{foot();const v=get();if(v==='yes')start();else if(v!=='no'&&navigator.globalPrivacyControl!==true)ask();else if(v!=='no'&&navigator.globalPrivacyControl===true)put('no')};
document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go()})();
