/* Phone menu, front and back switches */
(()=>{const m=document.getElementById('menu'),n=document.getElementById('nav'),set=o=>{n.classList.toggle('open',o);document.documentElement.classList.toggle('menuopen',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};if(!n.querySelector('.navcta')){const c=document.createElement('a');c.className='btn navcta';c.href='/studio';c.textContent='Make their cards';n.append(c)}m.onclick=()=>set(!n.classList.contains('open'));n.onclick=()=>set(false);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);m.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('header'))set(false)});
document.querySelectorAll('.seg').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('[data-side]');if(!b)return;s.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.six img').forEach(i=>{const k=b.dataset.side==='b'?'b':'f';i.src=i.getAttribute('src').replace(/-[fb]\.webp$/,'-'+k+'.webp');i.alt=i.alt.replace(/(front|back)$/,k==='b'?'back':'front')})}));
/* a sport opens from its first twelve designs to all of them */
document.querySelectorAll('[data-all]').forEach(b=>b.onclick=()=>{const g=b.previousElementSibling,o=g.classList.toggle('few');b.setAttribute('aria-expanded',String(!o));b.dataset.t??=b.textContent;b.textContent=o?b.dataset.t:'Show fewer';if(o)b.closest('section').scrollIntoView({block:'start'});else g.children[12]?.focus({preventScroll:true})})})();
/* mark the page you are on, in the header and the footer */
(()=>{const p=location.pathname.replace(/\/$/,'')||'/';document.querySelectorAll('header a[href],footer a[href]').forEach(a=>{const h=a.getAttribute('href');if(h===p&&p!=='/')a.setAttribute('aria-current','page')});const st=document.querySelector('header a[href="/shop"]');if(st&&/^\/(hall-of-fame|superstar-set|rookie)$/.test(p))st.setAttribute('aria-current','true')})();
/* all designs: the sport links show one sport at a time, so the page is one screen of cards and not twenty */
(()=>{const j=document.querySelector('nav.jump[aria-label="Sports"]');if(!j)return;const secs=[...document.querySelectorAll('section.sport')],all=document.createElement('a'),say=document.createElement('p');all.href='#all';all.textContent='All sports';j.prepend(all);say.className='vh';say.setAttribute('role','status');j.after(say);
 const show=first=>{const h=decodeURIComponent(location.hash.slice(1)),one=secs.find(s=>s.id===h);secs.forEach(s=>{s.hidden=!!one&&s!==one});j.querySelectorAll('a').forEach(a=>{(one?a.getAttribute('href')==='#'+h:a===all)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});if(!first)say.textContent=one?'Showing '+one.querySelector('h2').textContent+' only.':'Showing all sports.';if(one&&!first)one.scrollIntoView({block:'start'})};
 addEventListener('hashchange',()=>show(false));show(true)})();
/* one song sample at a time */
document.addEventListener('play',e=>{if(e.target.tagName==='AUDIO')document.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})},true);
/* song samples: one button, a seek bar and the time, in place of the browser's own player */
document.querySelectorAll('audio[controls]').forEach(a=>{const n=(a.getAttribute('aria-label')||'sample').split(',')[0],w=document.createElement('div'),b=document.createElement('button'),r=document.createElement('input'),t=document.createElement('span'),f=x=>Math.floor(x/60)+':'+('0'+Math.floor(x%60)).slice(-2);
 w.className='player';b.type='button';r.type='range';r.min=0;r.max=30;r.step=1;r.value=0;r.setAttribute('aria-label','Position in '+n);const set=()=>{b.setAttribute('aria-label',(a.paused?'Play ':'Pause ')+n);b.dataset.s=a.paused?'play':'pause';r.max=Math.round(a.duration)||30;r.value=Math.floor(a.currentTime);t.textContent=f(a.currentTime)+' / '+f(a.duration||30)};
 b.onclick=()=>a.paused?a.play().catch(()=>{}):a.pause();r.oninput=()=>{a.currentTime=+r.value};for(const e of ['play','pause','timeupdate','loadedmetadata','ended'])a.addEventListener(e,set);a.removeAttribute('controls');a.after(w);w.append(b,r,t);set()});
/* with no connection, opening a page shows the offline page in place of the browser's error */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>{try{navigator.serviceWorker.register('/sw.js').catch(()=>{})}catch(e){}});
/* ---------- ad measurement: OFF until an id is filled in here ----------
   Put the Meta Pixel id and/or the TikTok Pixel id between the quotes. While both are empty nothing below loads,
   nothing is asked and nothing is sent. With an id set, visitors are asked first, and the pixel loads only after they say yes.
   Only event names are sent (page viewed, photo added, cards ready, review opened): never a name, a photo or a message. */
window.SK_ADS={meta:'',tiktok:''};
{const q=[];window.skTrack=(name,data)=>{q.push([name,data||{}]);window.skTrackGo&&window.skTrackGo()};window.skTrackQ=q;
 try{const p=new URLSearchParams(location.search),u={};for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'])if(p.get(k))u[k]=p.get(k).slice(0,80);if(Object.keys(u).length)sessionStorage.skUtm=JSON.stringify(u)}catch(e){}
 if(window.SK_ADS.meta||window.SK_ADS.tiktok){const j=document.createElement('script');j.src='/ads.js';j.defer=true;document.head.append(j)}}

