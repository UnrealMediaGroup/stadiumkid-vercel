(()=>{
 const input=$('#quickName'),trial=$('#trial'),tag=$('#liveStatus'),link=$('#make');
 let job=0,timer,assets,cache=null;
 const original=offer[0]==='superstar'?'Preview their six cards':angle==='free'?'Start my free preview':link.innerHTML;
 function state(copy){tag.textContent=copy;tag.hidden=!copy}
 async function setup(){
  const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='/type.css';
  const loaded=new Promise((resolve,reject)=>{sheet.onload=resolve;sheet.onerror=reject});document.head.append(sheet);
  const [r]=await Promise.all([import('/assets/sample-render.js'),loaded]);await r.fonts();return r
 }
 function model(index,name,standalone=false){
  const [sport,title]=sports[index];
  const key=index+'|'+name;
  if(!standalone&&cache?.key===key)return cache;
  const info={key,sport,title,images:[],work:[]};
  info.load=(async()=>{
    const r=await(assets||=setup()),demo=r.example(sport),[who,number,club]=examples[index];
    const team={...r.team(sport),name:demo.team||club,season:'2026',design:'look-a'};
    const player=r.player(sport,{demo:true,name:name||(index===0?'Nico Reyes':index===1?'Maya':who),number:demo.number||number});
    player.photoFinish=window.currentPortrait||"press";const photo=await r.photo(team,player,null);if(!photo)throw Error();
    if(standalone)player.demo=false;Object.assign(info,{r,team,player,photo,items:r.set(offer[0]==='hall'?'hall':'superstar','look-a')});return info;
  })();
  info.card=k=>info.work[k]||=(async()=>{
   const {r,team,player,photo,items}=await info.load;
   const frame=r.frame(team,items[k],k,offer[0]==='hall'?10:6);await r.load(frame,player,photo);
   const canvas=document.createElement('canvas');r.draw(canvas,'front',frame,player,photo,.88);
   const data=canvas.toDataURL('image/webp',.95),img=new Image();img.src=data;await img.decode();info.images[k]=data;return data
  })();
  if(!standalone)cache=info;return info
 }
 window.studyModel=(index,name)=>model(index,name,true);
 window.activeNumber=(idx,name)=>cache?.key===idx+'|'+name?cache.player?.number:null;
 window.packImage=async(idx,k,player)=>{const item=model(idx,player);await item.load;const src=await item.card(k);return {src,number:item.player.number||''}};
 window.quickImage=(index,k)=>cache?.key===index+'|'+input.value.trim()?cache.images[k]:null;
 function update(){
  const serial=++job,name=input.value.trim(),index=i,style=j;
  clearTimeout(timer);
  $('#filmTab').textContent=offer[0]==='hall'?'Unbox · 0:12':'Play · 0:12';
  if(!name){state('');cache=null;link.innerHTML=original;return}
  link.textContent='Add their photo';
  if(!sample){state('Original art');return}
  timer=setTimeout(async()=>{
   if(serial!==job)return;
   try{
    const info=model(index,name);
    if(!info.images[style])state('Making preview…');
    const front=await info.card(style);if(serial!==job)return;
    for(const el of [$('.front'),$('#big'),$('#thumb'),$('#playerPack img')])el.src=front;
    $('.front').alt=$('#big').alt='Sample card for '+name+', '+sports[index][1]+' · '+sports[index][2][style];
    state(info.r.illustrated(info.sport)?'Sample artwork':'Sample player');
    const order=[style,(style+5)%6,(style+1)%6,(style+2)%6,(style+3)%6,(style+4)%6];
    for(const k of order){
     if(serial!==job)return;
     const data=await info.card(k);if(serial!==job)return;if(k===style||k===(style+5)%6||k===(style+1)%6)updateGifts();
     if(k===(style+5)%6)$('.left').src=data;
     if(k===(style+1)%6)$('.right').src=data;
     if(sample){const img=$('#grid').children[k].firstElementChild;img.removeAttribute('data-url');img.src=data}
     await new Promise(resolve=>setTimeout(resolve,45));
    }
    if(sample)updateGifts()
   }catch{if(serial===job){state('Try in Studio');assets=null;cache=null}}
  },cache?.images[style]&&cache.key===index+'|'+name?0:130);
 }
 function mode(enabled){
  sample=enabled;
  all('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',String((el.dataset.mode==='sample')===enabled)));
  $('#grid').classList.toggle('samples',enabled);
 }
 window.refreshPlayer=update;window.changeFinish=()=>{cache=null;window.liveArt={};if(input.value.trim())update();else if(sample)render(false)};
 function change(){
  trial.value=input.value;
  const enabled=!!input.value.trim();
  if(!enabled||!sample){mode(enabled);render(false)}if(!enabled){$('#playerPack img').removeAttribute('src');$('#playerPack pack-wrapper').removeAttribute('player');pickView(offer[0]==='hall'&&i===0&&!q.has('style')?'pack':'cards')}
  if(enabled){
    const view=offer[0]==='hall'?'pack':'cards';
    window.pickView(view);update()
  }
 }
 input.addEventListener('input',change);
 input.addEventListener('keydown',e=>{if(e.key==='Enter')input.blur()});
 trial.addEventListener('input',()=>{input.value=trial.value;updateGifts()});
 $('#pack').addEventListener('close',()=>{
 const kit=$('#playerPack'),fromKit=document.activeElement===kit;
 const selected=document.activeElement?.closest('#grid button');
 mode(!!input.value.trim());render(false);
 if(fromKit&&input.value.trim()){pickView('pack');kit.focus({preventScroll:true})}
 else if(input.value.trim()){pickView('cards');if(selected)$('#grid').children[j]?.focus({preventScroll:true})}
 if(selected)$('#grid').children[j]?.focus({preventScroll:true})
});
 window.addEventListener('pageshow',()=>{if(input.value)change()});
 window.playerReel=async()=>{
  const data=model(i,input.value.trim()),first=j,s=offer[0],next=url();
  const btn=$('[data-view=video]');btn.disabled=true;
  const timeout=setTimeout(()=>{btn.disabled=false},6500);
  const text=$('#filmTab');text.textContent='Loading…';
  try{
   await data.load;
   window.playSpotlight({name:data.player.name,number:data.player.number,team:data.team.name,sport:data.title,tier:s,link:next,load:async()=>{
    const list=[await data.card(first)];
    if(s!=='rookie')for(let x=1;x<6;x++)list.push(await data.card((first+x)%6));
    if(s==='hall')for(let x=6;x<10;x++)list.push(await data.card(x));
    return list
   }})
  }catch{cache=null;assets=null;state('Try again');return}
  finally{btn.disabled=false;text.textContent=s==='hall'?'Unbox · 0:12':'Play · 0:12';clearTimeout(timeout)}
 }
})();
(()=>{
 const cost=$('#cost'),sheet=document.createElement('dialog');
 sheet.id='compare';sheet.setAttribute('aria-labelledby','setHeading');
 sheet.innerHTML='<button aria-label="Close comparison" type="button">×</button><h2 id="setHeading">Compare sets</h2><p>Want a pack to unwrap? Choose Hall of Fame. All three include a digital poster and phone wallpaper.</p><div></div><small>Planned prices in USD. Tax is extra. Shipping applies only to the printed pack. Ordering isn’t open yet.</small>';
 document.body.append(sheet);
 sheet.querySelector('button').onclick=()=>sheet.close();
 sheet.onclick=e=>{if(e.target!==sheet)return; const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()};
 cost.textContent=(offer[0]==='hall'?'Printed pack $99.99':offer[1]+' $'+offer[2])+' · Compare sets';
 const preview=document.createElement('small');preview.textContent='Orders aren’t open yet';cost.after(preview);
 cost.setAttribute('aria-haspopup','dialog');
 cost.onclick=e=>{
  e.preventDefault();
  sheet.querySelector('div').innerHTML=offers.map(([id,title,price,type,sub,line],k)=>'<a href="'+url('/studio',id)+'"><b>'+title+' <span>$'+price+'</span></b><em>'+line+(k===0?' + 6 digital cards':' · No printed cards')+'</em><strong>Preview '+title+'</strong></a>').join('');
  sheet.showModal()
 };
 document.addEventListener('click',e=>{
  const a=e.target.closest('a.details');if(!a||a.origin!==location.origin||e.ctrlKey||e.metaKey)return;
  try{sessionStorage.setItem('skVisit',JSON.stringify([a.pathname,$('#quickName').value,Date.now(),a.pathname==='/hall-of-fame'?$('#message').value:'']))}catch{}
 });
 try{
  const [path,name,ts,letter]=JSON.parse(sessionStorage.getItem('skVisit')||'[]');sessionStorage.removeItem('skVisit');
  if(path===location.pathname&&Date.now()-ts<60000&&typeof letter==='string'&&letter){
    $('#message').value=letter.slice(0,160);
    queueMicrotask(()=>$('#message').dispatchEvent(new Event('input')))
  }
  if(path===location.pathname&&Date.now()-ts<60000&&name){$('#quickName').value=name.slice(0,16);$('#quickName').dispatchEvent(new Event('input'))}
 }catch{}
})();
(()=>{
 const pack=$('#heroPhoto'),image=pack.querySelector('img'),box=$('#photoDialog'),full=$('#fullPack'),buttons=[...all('[data-shot]')],rail=$('#photoRail');
 const labels={aftergame:'Nico shows his dad the card after the game',reaction:'Nico smiles as he holds up his own baseball card in the dugout',golden:'Nico’s foil pack and two baseball cards against a glove at sunset',collector:'Nico’s burgundy foil wrapper with a stack of gold and prism cards',inhand:'A child holding Nico’s iridescent Comets card at the field'};
 let index=0;
 function show(n,zoom=false){
  index=(n+buttons.length)%buttons.length;
  const key=buttons[index].dataset.shot,alt=labels[key];
  rail.dataset.photo=key;image.alt=alt;image.dataset.full='/show/'+key+'.webp';image.dataset.responsive='/show/'+key+'-sm.webp 800w, /show/'+key+'.webp 1350w';
  image.srcset=image.dataset.responsive;image.src=image.dataset.full;
  pack.setAttribute('aria-label','AI concept. Enlarge photo '+(index+1)+' of '+buttons.length+'. '+alt);
  if(zoom){full.alt=alt;full.src=image.dataset.full}
  buttons.forEach((b,k)=>{for(const control of [b,rail.children[k]])control.setAttribute('aria-pressed',String(k===index))})
 }
 buttons.forEach((button,k)=>{
  button.onclick=()=>show(k,true);
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',button.textContent);b.setAttribute('aria-pressed',String(k===0));
  const thumb=new Image();thumb.loading='lazy';thumb.alt='';thumb.width=46;thumb.height=40;thumb.src='/show/'+button.dataset.shot+'-thumb.webp';b.append(thumb);b.onclick=()=>show(k);rail.append(b)
 });
 function cycle(e,zoom){
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),zoom);(zoom?buttons:rail.children)[index].focus({preventScroll:true})
 }
 rail.onkeydown=e=>cycle(e,false);box.onkeydown=e=>cycle(e,true);
 for(const el of [pack,full]){
  let x,y;
  el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
  el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)){e.preventDefault();show(index+(dx<0?1:-1),el===full)}}
 }
 window.resetPhotoView=()=>show(index,true);
 if(i===0&&offer[0]==='hall'&&(angle==='card'||location.pathname==='/hall-of-fame'))show(1);if(i===0&&offer[0]==='hall'&&angle==='inhand')show(2);if(i===0&&offer[0]==='hall'&&angle==='reaction')show(3);if(i===0&&offer[0]==='hall'&&angle==='note')show(4);
})();
(()=>{
 const heading=$('#tag'),original=heading.textContent;
 const reflect=()=>{
  if(location.pathname==='/'&&!hook&&offer[0]==='hall')heading.textContent=i===0?original:'Personalized '+sports[i][1].toLowerCase()+' cards';
 };
 $('#sport').addEventListener('change',reflect);$('#gallerySport').addEventListener('change',reflect);reflect();
 const trigger=$('#make');
 trigger.addEventListener('click',()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)trigger.animate([{filter:'brightness(1)'},{filter:'brightness(.87)'},{filter:'brightness(1)'}],{duration:240})});
})();
(()=>{
 const image=$('#styledKid'),start=$('#finishUse'),choices=[...all('[data-look]')];
 const text=['The original colors of their photo.','Fine grain and ink shading.','Bolder outlines and halftone dots.','Warm highlights and bold blocks of color. Your pose stays the same.'];
 let active=1;
 window.updateFinishLink=()=>{window.refreshStudyCard?.();const dest=new URL(url(),location.href);dest.searchParams.set('portrait',choices[active].dataset.look);start.href=dest};
 choices.forEach((b,n)=>b.onclick=()=>{
  active=n;
  window.currentPortrait=b.dataset.look;window.changeFinish();
  all('a[href]').forEach(a=>{if(a.origin!==location.origin||!['/studio','/hall-of-fame','/superstar-set','/rookie'].includes(a.pathname))return;const target=new URL(a.href);target.searchParams.set('portrait',b.dataset.look);a.href=target.href});
  const heroSample=$('#photoStart img:last-of-type');
  if(heroSample){const photo=$('#photoStart figure:last-child img');photo.src='/show/eli-'+n+'.webp';photo.alt='Sample player in '+b.textContent+' style'}
  choices.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===n)));
  window.refreshStudyCard?.();
  $('#finishDesc').textContent=text[n];start.textContent='Try '+b.textContent+' with your photo';window.updateFinishLink();
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)image.animate([{opacity:.7},{opacity:1}],{duration:200})
 });
 window.updateFinishLink();
 const requested=choices.find(b=>b.dataset.look===q.get('portrait'));if(requested)requested.click();
 const tour=$('#tour');tour.textContent=offer[0]==='hall'?'See all 10 cards & the Golden Ticket':offer[0]==='superstar'?'Flip through the six cards':'See both sides';
 tour.onclick=()=>window.showSampleFrom(tour)
})();
if(q.get('demo')==='action'){
 const original={title:$('#title').innerHTML,desc:$('#desc').textContent};
 window.refreshStudy=()=>{
  if(i!==0){$('#title').innerHTML=original.title;$('#desc').textContent=original.desc;document.querySelector('[data-mode="sample"]').textContent='Photo previews';return}
  document.querySelector('[data-mode="sample"]').textContent='Action concept';
  $('#title').textContent='One player. Six poses.';
  $('#desc').textContent='Artwork concept using a fictional player. Choose up to six photos or find real poses in a game video.';
 };
 window.refreshStudy();
 $('#poseDemo').innerHTML='<div><img src="/show/snapshot.webp" alt="Original fictional photo" width="56" height="64"><img src="/show/catch.webp" alt="Catch" width="56" height="64"><img src="/show/run.webp" alt="Sprint" width="56" height="64"></div><p><strong>Action concept · Fictional player</strong>Six poses created from one reference. Studio uses your actual shots. It does not generate poses.</p>';
}
if(['poses','action'].includes(q.get('demo'))&&i===0){
 document.querySelector('[data-mode="sample"]').click();
 window.pickView('cards')
}

(()=>{
 const topBar=document.querySelector('body>header'),nav=$('#nav'),trigger=$('#menu'),make=$('#make'),compare=$('#cost');
 const current=$('#navStart');
 let opener=null;
 document.addEventListener('click',event=>{
  if(event.target.closest('#compareAtSets'))opener=$('#compareAtSets')
 },true);
 $('#compare').addEventListener('close',()=>{if(opener){opener.focus({preventScroll:true});opener=null}});
 if(offer[0]!=='hall')$('#make').textContent=offer[0]==='rookie'?'Make their card':'Preview their six cards';
 if(angle==='free'){$('#make').textContent='Start my free preview';$('.hero .assurance').textContent='No signup · Your photo stays on this device'}
 
 const sync=()=>{current.href=url('/studio',window.selectedSet?.()[0]||offer[0]);current.textContent='Free preview';};
 const view=new IntersectionObserver(entries=>{
  const outside=entries[0].boundingClientRect.bottom<=topBar.offsetHeight;
  topBar.classList.toggle('pastHero',outside);current.hidden=!outside
 },{rootMargin:'-80px 0px 0px 0px'});
 view.observe(make);sync();
 new MutationObserver(sync).observe(make,{attributes:true,attributeFilter:['href']});
 const toggle=()=>trigger.getAttribute('aria-expanded')==='true';
 const close=()=>{if(toggle())menu(false)};
 document.addEventListener('focusin',e=>{
  if(toggle()&&!nav.contains(e.target)&&e.target!==trigger)close();
  if(!e.target.closest('dialog,header,#quick')&&e.target.matches('a,summary,button,select,input')){
   const r=e.target.getBoundingClientRect();
   const top=topBar.getBoundingClientRect().bottom;
   const floor=$('#quick').hidden?innerHeight:$('#quick').getBoundingClientRect().top;
   if(r.top<top||r.bottom>floor)e.target.scrollIntoView({block:'center',behavior:'instant'})
  }
 });
 nav.addEventListener('keydown',e=>{
  if(!toggle())return;
  const links=Array.from(nav.querySelectorAll('a')),pos=links.indexOf(e.target);
  if(e.key==='Tab'&&((e.shiftKey&&pos===0)||(!e.shiftKey&&pos===links.length-1))){
   e.preventDefault();close();trigger.focus();return
  }
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();links[(pos+links.length+(e.key==='ArrowDown'?1:-1))%links.length].focus()
  }
 });
 matchMedia('(max-width:760px)').addEventListener('change',close);
 $('#compareAtSets').onclick=()=>compare.click();
 const destination=$('#compare');
 compare.addEventListener('click',()=>{
  const links=destination.querySelectorAll('a');
  links.forEach((a,k)=>{
   if(offers[k][0]===(opener?window.selectedSet()[0]:offer[0]))a.setAttribute('aria-current','true');
   const visual=new Image();visual.alt='';visual.width=55;visual.height=64;
   const chosen=k===1?(j+1)%6:j;
   const custom=$('#quickName').value.trim()&&(window.quickImage?.(i,chosen)||window.quickImage?.(i,j));
   visual.src=custom||(k===0&&i===0?'/show/golden-sm.webp':art(chosen));
   a.prepend(visual)
  })
 });
 const group=$('#grid');
 group.addEventListener('keydown',e=>{
  const cards=Array.from(group.children),pos=cards.indexOf(e.target);
  if(pos===-1)return;
  const count=cards.filter(el=>el.offsetTop===cards[0].offsetTop).length;
  const next={ArrowLeft:pos-1,ArrowRight:pos+1,ArrowUp:pos-count,ArrowDown:pos+count,Home:0,End:cards.length-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();cards[Math.min(cards.length-1,Math.max(next,0))].focus()
 });
 
})();
;(()=>{
 const example=$('#sampleLink'),original=example.href;
 function syncSample(){
  const native=i===0&&offer[0]==='hall';
  example.textContent=native?'Try the 10-card sample pack':offer[0]==='rookie'?'Flip a '+sports[i][1].toLowerCase()+' card':'Explore the '+sports[i][1].toLowerCase()+' sample '+(offer[0]==='hall'?'pack':'set');
  if(native){example.href=original;example.removeAttribute('aria-haspopup')}
  else{example.href=url();example.setAttribute('aria-haspopup','dialog')}
 }
 example.addEventListener('click',ev=>{
  if(i===0&&offer[0]==='hall'||ev.ctrlKey||ev.metaKey)return;
  ev.preventDefault();ev.stopImmediatePropagation();window.showSampleFrom(example)
 },true);
 new MutationObserver(syncSample).observe($('#make'),{attributes:true,attributeFilter:['href']});
 syncSample();
 const sent=new Set();
 function track(event,product=offer[0]){
  try{
   if(localStorage.getItem('stadiumkid-analytics-consent')!=='yes')return;
   if(!offers.some(row=>row[0]===product))return;
   const token=event+'|'+sports[i][0]+'|'+product;if(sent.has(token))return;
   sent.add(token);
   const values={sport:sports[i][0],package:product};
   if(['name','birthday','gift','card','season','unbox','photo','inhand','reaction','free','note','poses'].includes(angle))values.angle=angle;
   const last={};
   for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){
    let value=q.get(key)||'';
    if(/^[a-z0-9._-]{1,40}$/i.test(value)&&!(/\d(?:\D?\d){6,}/.test(value)))last[key]=value
   }
   window.dispatchEvent(new CustomEvent('stadiumkid:analytics',{detail:{event,page:location.pathname,values,attribution:{last},at:new Date().toISOString()}}))
  }catch{}
 }
 track('product_view');
 $('#quickName').addEventListener('change',e=>{if(e.target.value.trim())track('name_preview')});
 $('#giftOptions').addEventListener('click',ev=>{const b=ev.target.closest('[data-tier]');if(b)track('set_selected',offers[Number(b.dataset.tier)][0])});
 $('#directPhoto').addEventListener('change',ev=>{if(ev.target.files?.length)track('photo_selected')});
 $('#angles').addEventListener('click',ev=>{if(ev.target.closest('[data-view=compare]')&&$('#poseStage'))track('pose_demo_open')});
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(a&&a.id!=='sampleLink'&&a.origin===location.origin&&a.pathname==='/studio'&&!e.defaultPrevented)track('preview_cta',new URL(a.href).searchParams.get('package')||offer[0]);
  if(e.target.closest('#cost,#compareAtSets'))track('compare_sets');
  if(e.target.closest('.tryLinks a[href="#how"]'))track('before_after_open');
  if(e.target.closest('.cycleLook button'))track('design_cycle');
  if(e.target.closest('[data-look]'))track('finish_preview');
  if(e.target.closest('#sampleLink,#openPack,#testDrive,#playerPack'))track('sample_open')
 },true);
 $('#trailer video').addEventListener('ended',()=>track('unbox_complete'));
})();

;(()=>{
 const edit=$('#letterForm'),dear=$('#dear'),note=$('#message'),writing=$('#writeNote'),photo=$('#notePicture'),canvas=$('#letterCard'),info=$('#painting'),undo=$('#undoNote'),section=$('#memory');
 let seq=0,timer,resources,old='';
 if(offer[0]!=='hall')return;
 const suggestions=[
  'I saw you stay to help someone who was struggling with the same thing you learned last week. That made me so proud.',
  'Every year you get a little taller. I still see the kid who ran over for a hug after practice. Happy birthday!',
  'My favorite part of every game is the second you spot me in the crowd. I’ll always be there cheering for you.'
 ];
 function path(){ $('#saveLetter').href=url('/studio','hall') }
 function renderNote(){
  path();
  $('#remaining').textContent=note.value.length+' / 160';
  const n=++seq;photo.disabled=true;clearTimeout(timer);
  if(edit.hidden)return;
  timer=setTimeout(async()=>{
   const words=note.value.trim(),name=dear.value.trim()||'All Star';
   try{
    if(!resources)resources=(async()=>{
     let css=document.createElement('link');css.rel='stylesheet';css.href='/type.css';
     let ready=new Promise((ok,no)=>{css.onload=ok;css.onerror=no});document.head.append(css);
     const [render]=await Promise.all([import('/assets/sample-render.js'),ready]);await render.fonts();return render
    })();
    const r=await resources,sport=sports[i][0];
    if(seq!==n)return;
    const team={...r.team(sport),name:'All Star',season:'2026',design:'look-a'};
    const player=r.player(sport,{name,number:'',dedication:words||'Your message will appear here.'});
    const item=r.set('hall','look-a')[9],frame=r.frame(team,item,9,10);
    await r.load(frame,player,null);
    if(seq!==n)return;
    r.draw(canvas,'back',frame,player,null,.8);
    canvas.setAttribute('aria-label','Card ten. Dear '+name+'. '+player.dedication);
    canvas.hidden=false;photo.disabled=false;info.hidden=true;
   }catch{
    if(seq!==n)return;
    resources=null;photo.disabled=true;canvas.hidden=true;info.hidden=false;info.textContent='Preview unavailable. You can still add your note in Studio.'
   }
  },130)
 }
 function setEdit(on,manual=false){
  edit.hidden=!on;photo.hidden=!on;$('#beforeLetter').hidden=on;
  section.classList.toggle('writing',on);writing.setAttribute('aria-expanded',String(on));
  if(on){
   dear.value=$('#quickName').value;canvas.hidden=true;info.hidden=false;info.textContent='Preparing card ten…';
   renderNote();if(manual)dear.focus({preventScroll:true});
   section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }else{clearTrial();seq++;writing.textContent=note.value.trim()?'Edit your note →':'Write your note →';writing.focus({preventScroll:true});writing.scrollIntoView({block:'nearest'})}
 }
 writing.onclick=()=>setEdit(true,true);$('#leaveLetter').onclick=()=>setEdit(false);
 edit.onsubmit=e=>{e.preventDefault();note.focus()};
 edit.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();setEdit(false)}};
 note.oninput=()=>{undo.hidden=true;renderNote()};
 dear.oninput=()=>{$('#quickName').value=dear.value;$('#quickName').dispatchEvent(new Event('input'));renderNote()};
 $('#quickName').addEventListener('input',()=>{dear.value=$('#quickName').value;renderNote()});
 for(const input of [$('#sport'),$('#gallerySport')])input.addEventListener('change',renderNote);
 [...$('#ideas').children].forEach((b,k)=>b.onclick=()=>{if(undo.hidden)old=note.value;note.value=b.dataset.example||suggestions[k];undo.hidden=false;renderNote()});
 undo.onclick=()=>{note.value=old;undo.hidden=true;renderNote();note.focus({preventScroll:true})};
 new MutationObserver(path).observe($('#make'),{attributes:true,attributeFilter:['href']});
 path();
 if(angle==='note'&&location.hash==='#memory')setEdit(true)
})();
;(()=>{
 const zoom=$('#bigLetter'),big=zoom.querySelector('canvas'),small=$('#letterCard'),button=$('#notePicture');
 button.onclick=()=>{
   if(small.hidden)return;
   big.width=small.width;big.height=small.height;
   big.getContext('2d').drawImage(small,0,0);
   big.setAttribute('aria-label',small.getAttribute('aria-label'));
   zoom.showModal()
 };
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
 zoom.onclose=()=>{big.width=1;big.removeAttribute('aria-label');button.focus({preventScroll:true})};
})();

;(()=>{
 const example=$('#baseballPoses'),link=$('#poseTry');
 
 const copy=example.querySelector('p');
 function sync(){
  const info=skPoseInfo();
  example.hidden=!info||offer[0]==='rookie';
  if(example.hidden)return;
  const kind=sports[i][1];
  if(example.dataset.sport!==kind){
   example.dataset.sport=kind;
   example.querySelector('.label').textContent=kind+' • One-photo preview';
   copy.textContent='See them '+info.action+'. Studio keeps the face from your photo and adds an illustrated uniform. Choose the pose for card one, then swap poses between designs in Studio.';
   example.querySelectorAll('.poseSpread img').forEach((img,k)=>{
    img.src=info.card(k);img.alt=info.name+' • '+info.labels[k]+' '+kind.toLowerCase()+' card';
    $('#poseChoices').children[k].textContent=info.labels[k]
   });
  }
  const dest=new URL(url(),location.href);
  const index=Number($('.poseSpread').dataset.current)||0;
  dest.searchParams.set('style','look-'+'bcdef'[index]);
  dest.searchParams.set('leadPose',String(index));
  link.href=dest.href;link.textContent='Try '+skPoseInfo().labels[index]+' with their photo'
 }
 new MutationObserver(sync).observe($('#make'),{attributes:true,attributeFilter:['href']});sync()
})();
;(()=>{
 const holder=$('#baseballPoses .poseSpread'),cards=Array.from(holder.children),titles=['At bat','Pitcher','Trophy','Swing','Sprint'];
 const pick=$('#poseChoices');
 function selectPose(index){
   cards.forEach((el,k)=>{
     let offset=(k-index+7)%5-2;
     el.style.setProperty('--shift',offset);
     el.style.setProperty('--depth',Math.abs(offset));
     el.style.zIndex=String(3-Math.abs(offset));
     el.setAttribute('aria-hidden',String(k!==index));
     pick.children[k].setAttribute('aria-pressed',String(k===index));
   });
   holder.dataset.current=index;
   const link=$('#poseTry'),dest=new URL(link.href);
   dest.searchParams.set('leadPose',String(index));
   dest.searchParams.set('style','look-'+'bcdef'[index]);
   link.href=dest.href;if(skPoseInfo())link.textContent='Try '+skPoseInfo().labels[index]+' with their photo';
 }
 Array.from(pick.children).forEach((b,k)=>b.onclick=()=>selectPose(k));
 let x,y;
 holder.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 holder.addEventListener('touchend',e=>{const t=e.changedTouches[0],d=t.clientX-x;if(Math.abs(d)>44&&Math.abs(d)>Math.abs(t.clientY-y))selectPose((+holder.dataset.current+(d<0?1:4))%5)},{passive:true});
 selectPose(0)
})();

async function skLocalTransfer(payload){
 const key='sk-pick-once';
 const token=payload?crypto.randomUUID():sessionStorage.getItem(key);
 if(!token)return null;
 if(payload)sessionStorage.setItem(key,token);
 const db=await new Promise((resolve,reject)=>{
  const open=indexedDB.open('stadiumkid-pick',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('files');
  open.onsuccess=()=>resolve(open.result);
  open.onerror=()=>reject(open.error);
  open.onblocked=()=>reject(Error('Local storage blocked'));
 });
 try{
  return await new Promise((resolve,reject)=>{
   let result=null;const tx=db.transaction('files','readwrite'),store=tx.objectStore('files');
   tx.onabort=()=>reject(tx.error);
   tx.oncomplete=()=>{if(!payload)sessionStorage.removeItem(key);resolve(result)};
   if(payload){
    const cursor=store.openCursor();
    cursor.onsuccess=()=>{const record=cursor.result;if(!record)return;if(record.value.created<Date.now()-120000)record.delete();record.continue()};
    store.put(payload,token)
   }else{
    const read=store.get(token);read.onsuccess=()=>{result=read.result;store.delete(token)}
   }
  })
 }finally{db.close()}
}

;(()=>{
 const button=$('#make'),skip=$('#exploreStudio'),file=$('#directPhoto'),status=$('#directStatus');
 let enabled=false;
 try{enabled=!!(window.indexedDB&&crypto.randomUUID&&window.File&&window.sessionStorage)}catch{}
 const caption=()=>{
   skip.href=button.href;
   if(!enabled)return;
   const label='Add photo · Free preview';
   if(button.textContent!==label)button.textContent=label;
   button.classList.add('pickDirect');
   skip.hidden=false
 };
 new MutationObserver(caption).observe(button,{attributes:true,attributeFilter:['href'],childList:true});
 caption();
 let destination,origin=button;
 const messageBoxes=[];
 const restore=()=>{file.value='';origin.removeAttribute('aria-busy');status.textContent='';status.hidden=true;
   messageBoxes.splice(0).forEach(el=>el.remove())};
 window.addEventListener('pageshow',()=>{restore();skLocalTransfer().catch(()=>{})});
 const notice=(message,fallback=false)=>{
   origin.removeAttribute('aria-busy');
   const box=origin===button?status:document.createElement('div');
   if(box!==status){
     box.setAttribute('role','status');box.className='pickMessage';
     messageBoxes.push(box);origin.before(box)
   }
   box.hidden=false;box.textContent=message;
   if(fallback){
     const link=document.createElement('a');link.href=destination;link.textContent='Add it in Studio';
     box.append(' ',link)
   }
   if(box.getBoundingClientRect().bottom>innerHeight||box.getBoundingClientRect().top<0)box.scrollIntoView({block:'center'})
 };
 for(const start of [button,$('#packUse'),$('#saveLetter'),$('#poseTry')])start.addEventListener('click',e=>{
  if(!enabled||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button)return;
  if(start.id==='packUse'&&start.textContent!=='Add their photo')return;
  e.preventDefault();
  if(origin.hasAttribute('aria-busy'))return;
  restore();origin=start;destination=start.href;
  if(start===button&&$('#poseStage')&&!$('#poseStage').hidden){
   const info=skPoseInfo(),src=$('#poseStage .result').src;
   const index=info?.labels.findIndex((_,k)=>src.endsWith(info.card(k)));
   if(index>=0){
    const next=new URL(destination);
    next.searchParams.set('style','look-'+'bcdef'[index]);
    next.searchParams.set('leadPose',String(index));destination=next.href
   }
  }
  start.after(file);
  file.click()
 });
 file.addEventListener('change',async()=>{
   const photo=file.files?.[0];if(!photo)return;
   file.value='';
   if(!photo.size||photo.size>40*1024*1024){notice('Choose a photo up to 40 MB.');return}
   if(!/\.(?:jpeg|jpg|heic|heif|png|webp)$/i.test(photo.name)&&!/^image\/(?:jpeg|heic|heif|png|webp)$/i.test(photo.type)){notice('Choose a JPEG, PNG, HEIC or WebP image.');return}
   if(!destination||new URL(destination).origin!==location.origin)return;
   const dest=new URL(destination);
   const state={stadiumKidPhoto:photo,created:Date.now(),name:$('#quickName').value.trim(),note:dest.searchParams.get('package')==='hall'?$('#message').value.trim():''};
   notice('Opening your card…');origin.setAttribute('aria-busy','true');
   const retry=()=>{restore();notice('This browser couldn’t open the photo here.',true)};
   try{
     await skLocalTransfer(state);
     dest.hash='new-photo';
     location.assign(dest.href)
   }catch{retry()}
 });
 if(offer[0]==='hall'&&location.pathname==='/'&&!hook){
  $('#desc').textContent='One photo. Ten trading cards starring your kid. On the last one, tell them why you’re proud.'
 }
})();
;(()=>{
 if(angle!=='poses'||offer[0]!=='hall')return;
 const match=()=>{
  const sport=sports[i][1];
  const info=skPoseInfo();
  const copy=info?['One photo.','Five poses.','Make 10 '+sport.toLowerCase()+' cards with their real face. Pick an illustrated pose for card one.']:['Their season.','Their own pack.','Turn a favorite '+sport.toLowerCase()+' photo into 10 cards starring your kid. Leave a personal note on card ten.'];
  $('#tag').textContent='Personalized '+sport.toLowerCase()+' cards';pitch(...copy);document.title=copy[0]+' '+copy[1]+' | StadiumKid'
 };
 for(const el of [$('#sport'),$('#gallerySport')])el.addEventListener('change',match);
 match()
})();

;(()=>{
 const holder=$('.poseSpread'),result=$('#poseStage .result'),gallery=document.createElement('dialog');
 gallery.id='inspectPose';
 gallery.setAttribute('aria-labelledby','poseCaption');
 gallery.innerHTML=`<header><span>STADIUMKID &nbsp; / &nbsp; <b></b></span><button type="button" aria-label="Close pose viewer">Close ×</button></header>
 <section><button type="button" aria-label="Previous pose">‹</button><img alt="" width="320" height="448"><button type="button" aria-label="Next pose">›</button></section>
 <strong id="poseCaption" aria-live="polite"></strong><div role="group" aria-label="Select a pose"></div>
 <small>One sample photo · Illustrated poses</small>
 <button type="button" class="makePose">Add photo · Free preview</button>`;
 document.body.append(gallery);
 let active=0,from,anchor;
 const stage=gallery.querySelector('section'),photo=stage.querySelector('img'),thumbs=gallery.querySelector('div');
 function choose(k){
  active=(k+5)%5;const info=skPoseInfo();if(!info)return;
  photo.src=info.card(active);photo.alt=info.name+' • '+info.labels[active];
  gallery.querySelector('.makePose').textContent='Try '+info.labels[active]+' with their photo';
  $('#poseCaption').textContent=info.labels[active]+' · '+(active+1)+' of 5';
  Array.from(thumbs.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(active===n)))
 }
 function open(el,k){
  const info=skPoseInfo();if(!info)return;
  from=el;gallery.querySelector('header b').textContent=sports[i][1];
  thumbs.replaceChildren(...info.labels.map((word,n)=>{
   const b=document.createElement('button'),image=new Image();
   b.type='button';image.src=info.card(n);image.alt=word;b.append(image);b.onclick=()=>choose(n);return b
  }));
  choose(k);gallery.showModal();gallery.scrollTop=0
 }
 gallery.querySelector('header button').onclick=()=>gallery.close();
 stage.firstElementChild.onclick=()=>choose(active-1);
 stage.lastElementChild.onclick=()=>choose(active+1);
 gallery.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();choose(active+(e.key==='ArrowRight'?1:-1))}};
 stage.ontouchstart=e=>anchor=e.touches[0];
 stage.ontouchend=e=>{if(!anchor)return;const pt=e.changedTouches[0],dx=pt.clientX-anchor.clientX;
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(pt.clientY-anchor.clientY))choose(active+(dx<0?1:-1));anchor=null};
 gallery.querySelector('.makePose').onclick=()=>{$('#poseChoices').children[active].click();gallery.close();$('#poseTry').click()};
 gallery.onclose=()=>{if(from===holder)$('#poseChoices').children[active].click();from?.focus({preventScroll:true})};
 for(const el of [holder,result].filter(Boolean)){
  el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label','Enlarge sample poses');el.setAttribute('aria-haspopup','dialog');
  el.onclick=e=>{
   if(el===holder&&e.target.tagName==='IMG'&&e.target.getAttribute('aria-hidden')==='true'){
    $('#poseChoices').children[Array.from(holder.children).indexOf(e.target)].click();return
   }
   open(el,el===holder?Number(holder.dataset.current)||0:skPoseInfo().labels.findIndex((_,k)=>result.src.endsWith(skPoseInfo().card(k))))
  };
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
 }
})();
