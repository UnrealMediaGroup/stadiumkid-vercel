// Runs last. Shows the hero once it is fully drawn, keeps keyboard order in step with the layout,
// and gives each landing page its own canonical address.
(()=>{
 const root=document.documentElement,hero=document.querySelector('main>.hero');
 if(hero){
  const product=hero.querySelector('.product'),action=hero.querySelector('.action');
  if(product&&action){
   const place=()=>{
    const wide=getComputedStyle(hero).display==='grid';
    if(wide&&action.nextElementSibling!==product)action.after(product);
    if(!wide&&action.previousElementSibling!==product)action.before(product);
   };
   place();addEventListener('resize',place,{passive:true});
  }
 }
 // Gift pages get their own plan: what to do for a birthday, or as a grandparent.
 const plans={
  '/birthday':['Birthday gift','A birthday surprise in three steps.',[
   ['Pick the photo','Use one clear game-day photo of the birthday kid. It stays on your device.'],
   ['Write the birthday note','Your message goes on the back of card ten, up to 160 characters.'],
   ['Show them on the day','Save a free watermarked preview to share. Printed packs aren’t on sale yet, so don’t plan around a shipped one.']],'Start the birthday preview'],
  '/grandparents':['From the grandparents','From the stands to their shelf.',[
   ['Ask for a favorite photo','A parent or guardian picks one clear photo and says yes to using it.'],
   ['Sign the last card','Tell them what you notice from the stands. Your words go on the back of card ten.'],
   ['Share the preview','Save a free watermarked preview and send it to the family. Printed packs aren’t on sale yet.']],'Start their preview']
 }[location.pathname];
 if(plans&&hero){
  const sec=document.createElement('section');sec.id='giftPlan';sec.setAttribute('aria-labelledby','giftPlanTitle');
  const wrap=document.createElement('div');wrap.className='wrap';
  const label=document.createElement('div');label.className='label';label.textContent=plans[0];
  const h=document.createElement('h2');h.id='giftPlanTitle';h.textContent=plans[1];
  const ol=document.createElement('ol');
  for(const [t,d] of plans[2]){const li=document.createElement('li'),h3=document.createElement('h3'),p=document.createElement('p');h3.textContent=t;p.textContent=d;li.append(h3,p);ol.append(li)}
  const go=document.createElement('a');go.className='go';go.textContent=plans[3];
  try{go.href=url('/studio')}catch(e){go.href='/studio'}
  wrap.append(label,h,ol,go);sec.append(wrap);hero.after(sec);
 }
 const link=document.querySelector('link[rel=canonical]');
 if(link)link.href=location.origin+(location.pathname==='/'?'/':location.pathname);
 // Keyboard focus stays inside an open dialog.
 document.addEventListener('focusin',e=>{
  const open=[...document.querySelectorAll('dialog[open]')].pop();
  if(!open||open.contains(e.target))return;
  const first=open.querySelector('button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])');
  (first||open).focus({preventScroll:true});
 });
 // The hero's price line follows the set chosen further down the page.
 const cost=document.querySelector('#cost'),opts=document.querySelector('#giftOptions');
 if(cost&&opts&&window.selectedSet){
  new MutationObserver(()=>{
   const s=window.selectedSet();if(!s)return;
   const hall=s[0]==='hall',text=(hall?'10 printed + 6 digital':s[1]+' digital')+' · $'+s[2];
   const node=[...cost.childNodes].find(n=>n.nodeType===3);
   if(node&&node.textContent!==text)node.textContent=text;
   const small=cost.parentElement.querySelector('small');
   if(small)small.textContent=hall?'Ordering isn’t open yet · Shipping and tax extra':'Ordering isn’t open yet · Tax extra';
   // The hero's own links open the builder with the same set.
   for(const link of hero?hero.querySelectorAll('a[href*="/studio"]'):[]){
    const u=new URL(link.href,location.origin);
    if(u.searchParams.get('package')===s[0])continue;
    u.searchParams.set('package',s[0]);link.href=u.pathname+u.search;
   }
  }).observe(opts,{attributes:true,attributeFilter:['data-tier']});
 }
 root.classList.add('heroReady');
})();
