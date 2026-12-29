const skPoses={
 baseball:['Eli','/show/phone-small.webp','pose-card',['At bat','Pitcher','Trophy','Swing','Sprint'],0,'swing, pitch and lift the trophy'],
 basketball:['Jordan','/players/elite.jpg','basket',['Ball','Captain','Drive','Shoot','Win'],3,'drive, shoot and lift the trophy'],
 soccer:['Leo','/players/shark.jpg','soccer',['Captain','Goal','Trophy','Save','Sprint'],2,'make the save, celebrate and lift the trophy'],
 football:['Jax','/players/horn.jpg','football',['Pass','Captain','Trophy','Rush','Catch'],0,'throw a pass, make the catch and lift the trophy'],
 softball:['Maya','/players/maya.jpg','softball',['Pitch','At bat','Catch','Trophy','Sprint'],0,'pitch, step up to bat and lift the trophy']
};
function skPoseInfo(){
 const sport=sports[i][0],data=skPoses[sport];if(!data)return null;
 const [name,photo,file,labels,lead,action]=data;
 return {name,photo,labels,lead,action,card:k=>'/show/'+file+'-'+(sport==='baseball'?k+1:k)+'.webp'}
}
(()=>{
const modal=$('#pack'),open=$('#openPack'),canvas=$('#card'),retry=$('#retry'),note=$('#loadMsg'),jump=$('#jump');
const hall=offer[0]==='hall',single=offer[0]==='rookie';
const size=single?1:hall?11:6;
open.textContent=hall?'Open sample pack':single?'Flip a sample card':'See all six cards';
let engine,player,team,photo,list,current=0,back=false,stamp=0,mode='init',sheet;
const wrapper=$('#unwrap'),toggle=$('#wrapToggle');
function personalize(){
 const seal=$('#unwrap pack-wrapper');
 seal.setAttribute('player',($('#trial').value.trim()||originalName).split(/\s+/)[0]);
 seal.setAttribute('number',player.number||'');
}
function wrap(show){
 wrapper.hidden=!show;$('#flip').hidden=show;
 toggle.textContent=show?'See card':'See wrapper';
 toggle.setAttribute('aria-pressed',String(show));
 $('#turn').disabled=show||mode!=='ready';
 if(show){personalize();$('#count').textContent='Pack concept';$('#edition').textContent='Hall of Fame';$('#explain').textContent='Preview the wrapper with their first name. Final packaging may change.'}
 else if(list){mark();if(mode==='ready'&&canvas.dataset.player!==player.name)display()}
}
toggle.onclick=()=>{clearTimeout(delay);player.name=$('#trial').value.trim()||originalName;wrap(wrapper.hidden)};
wrapper.onclick=()=>{wrap(false);$('#flip').focus()};
function busy(message){
 toggle.hidden=!hall||!!message;
 if(!wrapper.hidden){wrapper.hidden=true;document.getElementById("flip").hidden=false;toggle.textContent='See wrapper';toggle.setAttribute('aria-pressed','false')}
 note.textContent=message;note.hidden=!message;canvas.hidden=!!message;retry.hidden=true;
 $('#flip').disabled=!!message;$('#turn').disabled=!!message;
}
function error(){
 busy('The sample couldn’t load. Check your connection and try again.');retry.hidden=false;
}
function mark(){
 const ticket=current===10;
 $('#count').textContent=(ticket?'Bonus card':('Card '+(current+1)+' of '+(hall?10:size)))+' · '+(back?'Back':'Front');
 $('#edition').textContent=ticket?'Golden Ticket':list[current].label;
 $('#turn').textContent=back?'Show front':'Show back';
 $('#earlier').disabled=!current;$('#later').disabled=current===size-1;
 $('#explain').textContent=current===7&&!back?'Their name and number, stitched in print. No number? We use initials.':(engine.illustrated(team.sport)?'Illustrated sample. ':'Fictional photo sample. ')+(ticket?'The Golden Ticket comes in addition to the ten cards.':'Try a name, then add your own photo.');
 Array.from(jump.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===current)));
 const active=jump.children[current];if(active)jump.scrollLeft=active.offsetLeft-(jump.clientWidth-active.offsetWidth)/2;
 const link=$('#packUse'),target=new URL(url(),location.href);
 if(q.get('demo')==='action'&&i===0)$('#explain').textContent='Fictional action concept. Studio uses the poses in your own photos.';
 if(current<6)target.searchParams.set('style',list[current].design);
 link.href=target;link.textContent=current<6?'Add their photo':'Preview their pack';
}
async function display(){
 if(!list)return;
 const id=++stamp,frame=engine.frame(team,list[current],current,hall?10:size);
 mark();busy('Drawing card…');mode='draw';
 try{
 await engine.load(frame,player,photo);if(id!==stamp)return;
 const model=back&&frame.design==='look-f' ? {...player,crop:{...player.crop,y:.21}}:player;
 engine.draw(canvas,back?'back':'front',frame,model,photo,.88);
 const backs={
 'look-a':'Player profile. '+team.name+', '+team.season,
 'look-b':'Season stats. '+player.stats.map(s=>s.label+' '+s.value).join(', '),
 'look-c':'Jersey number '+player.number+' for '+team.name,
 'look-d':team.name+' pennant, '+team.season,
 'look-e':'In our words. '+player.line,
 'look-f':'Game face portrait',
 'look-g':'One word for every letter of their name',
 'look-h':'Space for teammates, a coach and family to sign',
 'look-i':'The moment. '+player.moment,
 'look-j':'From your family. '+player.dedication,
 ticket:'Family Hall of Fame'
 };
 const description=player.name+', '+sports[i][1]+', '+$('#edition').textContent+', '+(back?'back. '+backs[frame.design]:'front. Number '+player.number+', '+team.name);
 canvas.setAttribute('aria-label',description);
 $('#flip').setAttribute('aria-label',description+'. Show '+(back?'front':'back'));
 canvas.dataset.player=player.name;busy('');mode='ready';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)canvas.animate([{opacity:.55,transform:'perspective(600px) rotateY(-16deg)'},{opacity:1,transform:'none'}],{duration:185,easing:'ease-out'});
 }catch(e){if(id===stamp)error()}
}
let originalName='',source=open,delay,requested='selected';
 async function prepare(which='selected',from=open){
 source=from;requested=which;clearTimeout(delay);$('#trial').disabled=true;
 const id=++stamp;mode='init';list=null;current=0;back=false;busy('Preparing the cards…');
 jump.replaceChildren();$('#count').textContent='';$('#edition').textContent='';$('#explain').textContent='Fictional sample. Your own photo stays on your device.';
 $('#packUse').href=url();$('#packUse').textContent='Preview their cards';
 $('#earlier').disabled=$('#later').disabled=true;
 $('#packTitle').textContent=hall?'Sample pack':single?'Sample card':'Sample set';
 if(!modal.open)modal.showModal();modal.scrollTop=0;
 try{
 if(!sheet){sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='/type.css';sheet.ready=new Promise((ok,no)=>{sheet.onload=ok;sheet.onerror=()=>{sheet=null;no(new Error('Fonts unavailable'))}});document.head.append(sheet)}
 const [r]=await Promise.all([import('/assets/sample-render.js'),sheet.ready]);if(id!==stamp)return;
 engine=r;const sport=sports[i][0],demo=r.example(sport),[name,number,club]=examples[i];
 player=r.player(sport,{demo:true,name:i===0?'Nico Reyes':i===1?'Maya':name,number:i===0?'12':demo.number||number,dedication:$('#message').value.trim()||(i===0?'I kept the ball from your first hit. But my favorite part was when you got to first and looked for me.':'My favorite part of every game is watching you look for us in the crowd.'),moment:'The whole sideline cheered.',line:'One more practice before dinner.'});
 player.photoFinish=window.currentPortrait||"press";player.stats.forEach((s,k)=>s.value=String([14,9,4,2][k]||1));
 team={...r.team(sport),design:'look-'+'abcdef'[j],name:i===0?"Comets":demo.team||club,season:'2026'};
 const [image]=await Promise.all([r.photo(team,player,null),r.fonts()]);if(id!==stamp)return;if(!image)throw Error('Sample unavailable');photo=image;
 list=r.set(offer[0],team.design).map(c=>({...c,label:c.premium?'Golden Ticket':r.label(c.design,sport)}));
 originalName=player.name;$('#trial').placeholder=originalName;$('#trial').disabled=false;player.name=$('#trial').value.trim()||originalName;
 current=Number.isInteger(which)?which:which==='note'?9:Math.max(0,list.findIndex(c=>c.design===team.design));back=which==='note';
 jump.replaceChildren(...list.map((c,k)=>{let b=document.createElement('button');b.textContent=c.premium?'★':k+1;b.setAttribute('aria-label',c.premium?'Golden Ticket':'Card '+(k+1)+', '+c.label);b.onclick=()=>choose(k);return b}));
 await display();
 }catch(e){if(id===stamp)error()}
}
function choose(next){if(!list||next<0||next>=size)return;current=next;back=false;display()}
function flip(){if(mode==='ready'){back=!back;display()}}
window.showSampleFrom=el=>prepare('selected',el);
open.onclick=()=>prepare();
const insertSection=$('#inserts'),insertList=$('#insertList');
if(hall){
 insertSection.hidden=false;
 const inserts=[['Close-up','Their name, letter by letter'],['Jersey number','Room for autographs'],['Milestone','A moment from the season'],['Signature','Your note on the back']];
 const buttons=inserts.map(([title,detail],k)=>{
  const b=document.createElement('button');b.type='button';b.setAttribute('aria-haspopup','dialog');
  const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.width=363;c.height=495;
  const strong=document.createElement('strong'),small=document.createElement('small');
  strong.textContent=title;small.textContent=detail;b.append(c,strong,small);b.setAttribute('aria-description','Open card '+(k+7));
  b.onclick=()=>prepare(k+6,b);insertList.append(b);return b
 });
 buttons[1].id='jerseyTry';
 let revision=0,inView=false,timerId;
 async function preview(rev){
  try{
   if(!sheet){sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='/type.css';sheet.ready=new Promise((ok,no)=>{sheet.onload=ok;sheet.onerror=()=>{sheet=null;no(new Error('Fonts unavailable'))}});document.head.append(sheet)}
   const [r]=await Promise.all([import('/assets/sample-render.js'),sheet.ready]);
   const [sport]=sports[i],sample=r.example(sport),[name,no,club]=examples[i];
   const who=r.player(sport,{name:$('#quickName').value.trim()||(i===0?'Nico Reyes':i===1?'Maya':name),demo:true,number:i===0?'12':sample.number||no});
   who.photoFinish=window.currentPortrait||'press';
   who.stats.forEach((s,k)=>s.value=String([14,9,4,2][k]||1));
   const t={...r.team(sport),design:'look-'+'abcdef'[j],name:i===0?'Comets':sample.team||club,season:'2026'};
   const [pic]=await Promise.all([r.photo(t,who,null),r.fonts()]),cards=r.set('hall',t.design);
   if(!pic)throw Error();
   for(const k of [1,0,2,3]){
    if(rev!==revision)return;
    const f=r.frame(t,cards[k+6],k+6,10);await r.load(f,who,pic);if(rev!==revision)return;
    r.draw(buttons[k].firstChild,'front',f,who,pic,.44);buttons[k].firstChild.hidden=false;
    await new Promise(resolve=>setTimeout(resolve,15))
   }
  }catch{if(rev===revision)buttons.forEach(b=>b.firstChild.hidden=true)}
 }
 function update(){clearTimeout(timerId);const rev=++revision;if(inView)timerId=setTimeout(()=>preview(rev),150)}
 new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)update()},{rootMargin:'400px'}).observe(insertSection);
 window.refreshInserts=update;
 for(const node of [$('#quickName'),$('#trial')])node.addEventListener('input',update);
 if(new URLSearchParams(location.search).get('card')==='jersey')queueMicrotask(()=>prepare(7,open))
}
 $('#kind').textContent='Flip & explore';$('#kind').onclick=()=>prepare('selected',$('#kind'));
 $('#inspectCard').onclick=()=>{const target=document.activeElement;$('#zoom').close();prepare('selected',document.activeElement===target?$('#fan'):document.activeElement)};
 $('#seeNote').onclick=()=>prepare('note',$('#seeNote'));
 $('#trial').oninput=()=>{clearTimeout(delay);if(!wrapper.hidden){personalize();player.name=$('#trial').value.trim()||originalName;return}delay=setTimeout(()=>{if(!list)return;player.name=$('#trial').value.trim()||originalName;display()},180)};
 
 modal.addEventListener('click',e=>{if(e.target.closest('#packUse')){const style=list?.[current]?.design;if(current<6&&style){j='abcdef'.indexOf(style.slice(-1));render(true)}}});retry.onclick=()=>mode==='init'?prepare(requested,source):display();
$('#earlier').onclick=()=>choose(current-1);$('#later').onclick=()=>choose(current+1);
$('#flip').onclick=$('#turn').onclick=flip;
if(single){$('#earlier').hidden=$('#later').hidden=jump.hidden=true}
modal.addEventListener('close',()=>{wrapper.hidden=true;$('#flip').hidden=false;stamp++;list=null;clearTimeout(delay);source.focus({preventScroll:true})});
modal.addEventListener('keydown',e=>{if(e.target===$('#trial')||!wrapper.hidden)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(current+(e.key==='ArrowLeft'?-1:1))}});
let x=0;canvas.ontouchstart=e=>x=e.touches[0].clientX;canvas.ontouchend=e=>{let d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40){e.preventDefault();choose(current+(d<0?1:-1))}};
})();

document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]');
 if(event.defaultPrevented||!link||link.pathname!=='/studio'||link.origin!==location.origin||event.metaKey||event.ctrlKey)return;
 const name=$('#quickName').value.trim()||$('#trial').value.trim();
 try{sessionStorage.removeItem('skTrial');const dedication=new URL(link.href).searchParams.get('package')==='hall'?$('#message').value.trim():'';if(name||dedication)sessionStorage.setItem('skTrial',JSON.stringify({name,dedication,sport:sports[i][0],time:Date.now()}))}catch{}
});
$('#sport').addEventListener('change',clearTrial);
$('#gallerySport').addEventListener('change',clearTrial);
function clearTrial(){const own=$('#message').value.trim();$('#memory blockquote').textContent=own?'“'+own+'”':i===0?'“I kept the ball from your first hit. But my favorite part was when you got to first and looked for me.”':'“My favorite part of every game is watching you look for us in the crowd.”'}
clearTrial();
(()=>{
 const product=$('.product'), tray=$('#angles'), cinema=$('#trailer'), video=cinema.querySelector('video'), pack=$('#heroPhoto'), fan=$('.stage');
 const hall=offer[0]==='hall';
 const kit=$('#playerPack'),end=$('#revealEnd');
 video.addEventListener('ended',()=>end.hidden=false);
 video.addEventListener('play',()=>end.hidden=true);
 end.onclick=()=>{pick('cards');$('#quickName').focus()};
 kit.onclick=()=>window.showSampleFrom(kit);
 let down;
 function pick(view){
  const comparison=$('#photoStart')||$('#poseStage');
  const canShow=i===0||(comparison?.id==='poseStage'&&!!skPoseInfo());
  const compare=!!comparison&&view==='compare'&&canShow&&hall&&!$('#quickName').value.trim();
  if(comparison)comparison.hidden=!compare;
  if(compare)comparison.refreshPose?.();
  const show=hall&&i===0,personal=!!$('#quickName').value.trim()||!show;
  $('#filmTab').textContent=hall?'Unbox · 0:12':'Play · 0:12';
  const branded=hall&&personal;tray.querySelector('[data-view=pack]').hidden=!hall;
  const before=tray.querySelector('[data-view=compare]');
  if(before){before.hidden=!hall||!canShow||!!$("#quickName").value.trim();tray.classList.toggle('has-compare',!before.hidden)}
  if(view==='compare'&&!compare)view='cards';
  tray.classList.toggle('two',!hall);
  if(view==='video'&&personal){video.pause();window.playerReel();return}
  if(!hall)view='cards';
  tray.hidden=false;
  $('#field').hidden=!show;if(show&&!$('#field').hasAttribute('src')){$('#field').srcset='/show/aftergame-sm.webp 800w, /show/aftergame.webp 1402w';$('#field').sizes='(max-width:760px) 90vw, 560px';$('#field').src=$('#field').dataset.photo;}
  $('#memory').classList.toggle('withoutPhoto',!show);

  if(view!=='video')video.pause();
  clearTimeout(kit._debounce);
  kit.hidden=!(view==='pack'&&branded);
  if(!kit.hidden){
    const wrap=kit.querySelector('pack-wrapper');
    const name=$('#quickName').value.trim()||(i===1?'Maya':examples[i][0]);
    wrap.setAttribute('player',name.split(/\s+/)[0]);
    wrap.setAttribute('number',window.activeNumber?.(i,name)||'');
    const front=kit.querySelector('img');
    const ready=window.quickImage?.(i,j);
    kit.classList.toggle('waiting',!!$('#quickName').value.trim()&&!ready);
    if(ready||!$('#quickName').value.trim())front.src=ready||art(j);
    kit.removeAttribute('aria-label');kit.setAttribute('aria-description','Sample pack for '+name);
    const token=kit._token=Symbol();
    const activeSport=i,activeStyle=j;
    kit._debounce=setTimeout(()=>window.packImage?.(activeSport,activeStyle,name).then(({src,number})=>{
     if(kit.hidden||kit._token!==token)return;
     wrap.setAttribute('number',number);front.src=src;kit.classList.remove('waiting')
    }).catch(()=>{if(kit._token===token&&!kit.hidden)pick('cards')}),ready?0:130)
  }
  pack.hidden=view!=='pack'||branded;$('#photoRail').hidden=pack.hidden;if(!pack.hidden){const photo=pack.querySelector('img');if(!photo.hasAttribute('src')){photo.loading='eager';photo.srcset=photo.dataset.responsive;photo.src=photo.dataset.full}}
  fan.hidden=view!=='cards';
  $('#displayCase').hidden=!fan.hidden;
  cinema.hidden=view!=='video';
  product.classList.add('multi');
  for(let b of tray.children)b.setAttribute('aria-pressed',String(b.dataset.view===view));
  if(view==='video'){
   if(video.error){$('#playError').hidden=false;window.playerReel();return}
   if(!video.poster)video.poster=video.dataset.poster;if(video.ended)video.currentTime=0;
   video.play().catch(()=>{if(video.error)$('#playError').hidden=false;else if(video.muted)video.controls=true});
  }
 }
 window.pickView=pick;
 tray.onclick=e=>{const b=e.target.closest('[data-view]');if(b)pick(b.dataset.view)};
 pack.onclick=()=>{window.resetPhotoView?.();$('#photoDialog').showModal()};
 pack.ontouchstart=e=>down=e.touches[0].clientX;
 pack.ontouchend=e=>{if(Math.abs(e.changedTouches[0].clientX-down)>45){e.preventDefault();pick('cards')}};
 $('#fromPhoto').onclick=()=>{$('#photoDialog').close();window.showSampleFrom(pack)};
 $('#watch').addEventListener('click',()=>video.pause());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
 new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)video.pause()}).observe(product);
 for(let b of all('[data-mode]'))b.addEventListener('click',()=>pick('cards'));
 pack.querySelector('img').onerror=()=>{pick('cards');tray.querySelector("[data-view=pack]").hidden=true};
 if(hall&&!['free','photo'].includes(angle)){
  const panel=document.createElement('div');
  panel.id='poseStage';panel.hidden=true;
  panel.innerHTML='<div class="duo"><figure><img loading="lazy" width="420" height="525" src="/show/phone-small.webp" alt="Sample player holding a baseball and glove"><figcaption>Original photo</figcaption></figure><svg viewBox="0 0 50 32" aria-hidden="true"><path d="M4 24 Q21 5 45 14 M36 4 L46 14 33 21" stroke="#ffda86" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><img class="result" width="300" height="420" loading="lazy" alt=""></div><div class="stepPoses"><button type="button" aria-label="Previous pose">‹</button><span aria-live="polite"></span><button type="button" aria-label="Next pose">›</button></div>';
  $('#displayCase').append(panel);
  const tab=document.createElement('button');tab.type='button';tab.dataset.view='compare';tab.textContent='Poses';tab.setAttribute('aria-controls','poseStage');
  tray.insertBefore(tab,tray.querySelector('[data-view=video]'));tray.classList.add('withPoses');
  const img=panel.querySelector('.result'),caption=panel.querySelector('.stepPoses span');let labels=['At bat','Pitcher','Trophy','Swing','Sprint'];
  let pos=3,start;
  function changePose(n){
   const info=skPoseInfo();if(!info)return;
   pos=(n+5)%5;img.src=info.card(pos);img.alt=info.name+' on the illustrated '+info.labels[pos].toLowerCase()+' card';
   caption.textContent=labels[pos]+'  ·  '+(pos+1)+' of 5';
  }
  const [prev,next]=panel.querySelectorAll('button');prev.onclick=()=>changePose(pos-1);next.onclick=()=>changePose(pos+1);
  panel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();changePose(pos+(e.key==='ArrowRight'?1:-1))}});
  panel.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  panel.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(t.clientY-start.clientY))changePose(pos+(dx<0?1:-1));start=null},{passive:true});
  panel.refreshPose=()=>{
   const info=skPoseInfo();if(!info)return;
   const src=panel.querySelector('figure img');
   src.src=info.photo;src.alt=info.name+' in the original '+sports[i][1].toLowerCase()+' photo';
   labels=info.labels;changePose(info.lead)
  };
 }

 if(angle==='poses'&&hall&&(i===0||!!skPoseInfo()))pick('compare');else if(angle==='unbox'&&hall&&i===0){video.muted=true;pick(matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData?'pack':'video')}else if(['free','photo'].includes(angle)&&hall&&i===0&&!q.has('style')){
   const first=document.createElement('button');first.id='photoStart';first.type='button';
   first.setAttribute('aria-label','Compare four portrait styles');
   const proof=$('.insideProof').cloneNode(true);proof.querySelector('[id]').removeAttribute('id');
   proof.querySelectorAll('img').forEach(el=>el.loading='eager');
   first.append(proof);first.onclick=()=>{location.hash='how';document.querySelector('.finishOptions button[aria-pressed=true]').focus({preventScroll:true})};
   $('#displayCase').append(first);
   const tab=document.createElement('button');tab.dataset.view='compare';tab.textContent='Before & after';tray.prepend(tab);
   tray.classList.add('has-compare');
   pick('compare')
  }else pick(q.has('style')||i!==0?'cards':'pack');
})();
window.liveArt={};
(()=>{
 const pending=new Set();
 let fonts;
 window.drawExamples=async function(index,style){
 const version=window.currentPortrait||"press";if(pending.has(index)||window.liveArt[index]||$("#quickName").value.trim())return;
 pending.add(index);
 try{
 if(!fonts){
  const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='/type.css';
  fonts=new Promise((ok,no)=>{sheet.onload=ok;sheet.onerror=no});document.head.append(sheet)
 }
 const [r]=await Promise.all([import('/assets/sample-render.js'),fonts]);
 const [sport]=sports[index],demo=r.example(sport),[name,number,club]=examples[index];
 const person=r.player(sport,{demo:true,name:index===0?'Nico Reyes':index===1?'Maya':name,number:index===0?'12':demo.number||number});
 const team={...r.team(sport),name:index===0?'Comets':demo.team||club,season:'2026',design:'look-a'};
 person.photoFinish=window.currentPortrait||"press";const [photo]=await Promise.all([r.photo(team,person,null),r.fonts()]);
 if(!photo)return;
 const result=[];
 for(const [k,c] of r.set('superstar','look-a').entries()){
  if(!sample||i!==index)return;
  const frame=r.frame(team,c,k,6),canvas=document.createElement('canvas');
  await r.load(frame,person,photo);
  r.draw(canvas,'front',frame,person,photo,.76);
  const data=canvas.toDataURL('image/webp',.94);
  if(data.length<1000)return;
  result.push(data);
  await new Promise(resolve=>setTimeout(resolve,10))
 }
 if(version===(window.currentPortrait||"press")&&result.length===6&&!$("#quickName").value.trim()){
 if(Object.keys(window.liveArt).length>=3)delete window.liveArt[Object.keys(window.liveArt)[0]];
 window.liveArt[index]=result;
 if(i===index&&sample){
 const refresh=(selector,idx)=>{const el=$(selector);if(el)el.src=result[(idx+6)%6]};
 refresh('.front',j);refresh('.left',j-1);refresh('.right',j+1);refresh('#big',j);refresh('#thumb',j);
 all('#grid img').forEach((el,k)=>el.src=result[k]);all('.mini img').forEach(el=>el.src=result[j]);
 }
 }
 }catch{ /* The existing photo examples remain available offline. */ }
 finally{pending.delete(index);if(sample&&index===i&&version!==(window.currentPortrait||"press"))window.drawExamples(i,j)}
 };
})();


