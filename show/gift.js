(()=>{
 const hall=offer[0]==='hall', name=$('#quickName'), copy=$('#desc'), note=$('#message');
 const defaultPitch=hall&&!hook&&location.pathname==='/';
 const action=$('.hero .action');
 const occasion=hall&&['birthday','gift','note','season'].includes(angle);
 if(offer[0]==='rookie'){
  $('#fan').classList.add('singleDesign');
  $('#angles [data-view="cards"]').textContent='Designs';
  $('#fan').setAttribute('aria-label','See both sides of the selected design');
 }
 if(defaultPitch||occasion){
  const jump=document.createElement('button');
  jump.type='button';jump.className='noteJump';jump.setAttribute('aria-controls','letterForm');
  function sync(){
   jump.textContent=note.value.trim()?'Read your note on card 10':({birthday:'Add a birthday note',gift:'Sign the last card',season:'Save a memory on card 10',note:'Write your note'})[angle]||'Hide a note on card 10';
  }
  sync();
  new MutationObserver(sync).observe($('#remaining'),{childList:true});
  jump.onclick=()=>{
   $('#trailer video').pause();
   if($('#letterForm').hidden)$('#writeNote').click();
   else $('#memory').scrollIntoView({block:'start'});
   note.focus({preventScroll:true})
  };
  const updatePitch=()=>{
   const sport=sports[i][1].toLowerCase();
   if(occasion){
    const messages={
     birthday:'Turn one photo into 10 printed cards they can tear open on their birthday. ',
     gift:'Give them 10 printed cards from one photo and a note they can keep. ',
     note:'One photo becomes 10 printed cards. The last one carries a message only you could write. ',
     season:'One photo. Ten printed cards to remember this season. '
    };
    copy.replaceChildren(messages[angle],jump);
    return;
   }
   $('#tag').textContent=i===0&&!q.has('sport')?'Custom cards · 20 sports':'Personalized '+sport+' cards';
   copy.replaceChildren('One photo. Ten printed trading cards starring your kid. ',jump);
  };
  updatePitch();
  for(const el of [$('#sport'),$('#gallerySport')])el.addEventListener('change',updatePitch);
 }
 $('#exploreStudio').textContent='Skip photo for now';
 const price=$('#cost'),cost=price.parentElement;
 price.textContent=(hall?'10 printed + 6 digital':offer[1]+' digital')+' · $'+offer[2];
 const compare=document.createElement('span');compare.textContent='Compare sets';price.append(compare);
 cost.querySelector('small').textContent=hall?'Ordering isn’t open yet · Shipping and tax extra':'Ordering isn’t open yet · Tax extra';
 const assure=$('.hero .assurance');
 assure.textContent='No signup · Your photo stays on this device';
 const links=document.createElement('div');
 links.className='tryLinks';
 const demo=document.createElement('a');
 demo.href='#how';demo.textContent='See before & after';
 demo.onclick=()=>$('#trailer video').pause();
 links.append($('#exploreStudio'),demo);action.insertBefore(links,cost);
 const live=$('#liveStatus'),stage=$('#fan');
 function status(){
  const waiting=live.textContent==='Making preview…';
  stage.classList.toggle('preparing',waiting);
  stage.setAttribute('aria-busy',String(waiting));
  if(live.textContent==='Try in Studio')live.textContent='Sample only · Name unavailable';
 }
 new MutationObserver(status).observe(live,{childList:true});
 $('#testDrive').textContent='Explore all 10 cards';
 const kit=$('#playerPack');
 if(hall)$('#sport').addEventListener('change',()=>{if(name.value.trim())window.pickView('pack')});
 const prompt=kit.querySelector('b');
 const refreshLabel=()=>{prompt.textContent=kit.classList.contains('waiting')?'Preparing…':'Open pack'};
 new MutationObserver(refreshLabel).observe(kit,{attributes:true,attributeFilter:['class']});
 syncSetLinks();
 
 $('#watch span:last-child').innerHTML='Riley’s story <small>0:30</small>';
})();
;(()=>{
 if(angle!=='name'||offer[0]!=='hall')return;
 const hero=$('.hero'),fields=$('.starters'),input=$('#quickName'),pack=$('#playerPack');
 hero.classList.add('nameFirst');
 const marker=document.createComment('player inputs');
 fields.before(marker);
 const phone=matchMedia('(max-width:760px)');
 const place=()=>{if(phone.matches) $('.product').before(fields);else marker.after(fields)};
 phone.addEventListener('change',place);place();
 input.placeholder='Try a first name';
 input.enterKeyHint='go';
 input.parentElement.querySelector('small').textContent='';
 $('#tag').textContent='10 personalized trading cards';
 $('#desc').textContent='Type a first name to see it on the pack. No photo needed to try it.';
 const original=$('#desc').textContent;
 const refresh=()=>{
   const active=input.value.trim()&&!pack.hidden&&!pack.classList.contains('waiting');
   const line=active?'Open the sample pack to flip through all 10 cards, then add your own photo.':input.value.trim()&&pack.hidden?'Flip through the sample cards or add a photo to put your player on the team.':original;
   if($('#desc').textContent!==line)$('#desc').textContent=line
 };
 new MutationObserver(refresh).observe(pack,{attributes:true,attributeFilter:['class','hidden']});
 input.addEventListener('keydown',e=>{
   if(e.key==='Enter'&&!e.isComposing&&input.value.trim()&&!pack.hidden){
    e.preventDefault();pack.click()
   }
 });
 refresh()
})();

;(()=>{
 const moments=[
  'I kept the ball from your first hit. But my favorite part was when you got to first and looked for me.',
  'All the way home you talked about the double. I keep thinking about how loud you cheered when your friend got her first hit.',
  'You had a clear shot and passed to the teammate who hadn’t scored all season. I’ll never forget the two of you celebrating.',
  'We spent all summer counting free throws in the driveway. When that one went in, I could almost hear you say, “One more.”',
  'I saw you turn around after that touchdown to find the kid who threw you the ball. You made sure you celebrated together.',
  'All those afternoons playing catch against the garage paid off. I still smile when I see the dents.',
  'I used to lace up your skates. Today I watched you kneel down and tie a little kid’s skates before practice.',
  'You missed two serves and asked for the ball again. That’s the part of the match I’ll always remember.',
  'Even with the music going and the whole gym cheering, I could pick out your voice counting everyone in.',
  'You climbed right back onto the beam. I think I held my breath until I saw that little smile at the end.',
  'You touched the wall, pushed up your goggles and looked for me before you looked at the clock. I was right there.',
  'I remember chasing balls over the fence with you. Today I watched you put that same serve right on the line.',
  'You sank that long putt and handed me the ball for luck. It’s still in my bag.',
  'You crossed the finish line, caught your breath and ran back to cheer the last runner home. That was my favorite part.',
  'I watched you shake hands after a tough match and head straight over to cheer for your teammate. I’m so proud of you.',
  'I knew every step from watching you rehearse in the kitchen. I still cried when the curtain went up.',
  'I remember you practicing that kick in slow motion in the hallway. Today you made it look effortless.',
  'You finished your round and leaned down to whisper thank you. I think your horse knew exactly what you meant.',
  'I saw you grin when you landed that jump. I wish you could have seen the size of my smile up in the stands.',
  'You chased that play all the way down the sideline and came up waving the flag. I nearly dropped my phone cheering.'
 ];
 const starter=$('#ideas').lastElementChild;
 const occasionNotes={
  birthday:['A birthday wish','I remember tying your shoes before your first game. Now you’re the one who gets everyone out the door. Happy birthday, kiddo.'],
  gift:['From the stands','You always turn around to find me before you start. Even when I’m watching from miles away, I’m waving back. Love you, kiddo.'],
  season:['Season highlight','I still have the photo from day one. You walked in knowing nobody. You walked out with a whole team of friends.']
 };
 const occasionNote=occasionNotes[angle];
 const words=$('#beforeLetter blockquote'),message=$('#message');
 const displayNote=()=>{
  if(offer[0]!=='hall')return;
  const typed=message.value.trim();
  words.textContent='“'+(typed||occasionNote?.[1]||moments[i])+'”';
  words.classList.toggle('personalWords',!!typed);
 };
 $('#leaveLetter').addEventListener('click',displayNote);
 $('#letterForm').addEventListener('keydown',e=>{if(e.key==='Escape')displayNote()});
 if(occasionNote&&offer[0]==='hall'){
  $('#writeNote').textContent=angle==='birthday'?'Write a birthday note →':angle==='gift'?'Leave them a note →':'Save a memory →';
  $('.explainGift').textContent=({birthday:'On the back of card ten, tell them what you loved about watching them grow this year.',gift:'Tell them what you notice from the stands. Your words go on the back of their last card.',season:'The scoreboard misses the best parts. Write about the teammate they helped or the day they finally tried again.'})[angle];
 }
 const initial=$('#title').innerHTML,normal=offer[0]==='hall'&&!hook&&location.pathname==='/'&&!q.has('demo');
 let chosen=false;
 for(const b of all('[data-mode]'))b.addEventListener('click',e=>{if(e.isTrusted)chosen=true});
 function adapt(){
  if(offer[0]==='hall'){
   displayNote();
   starter.textContent=occasionNote?.[0]||'Use example';
   starter.dataset.example=occasionNote?.[1]||moments[i];
   if(normal){
    if(i||q.has('sport')){
     $('#title').innerHTML='The rarest pull?<br><em>Your kid.</em>';
     $('#desc').firstChild.nodeValue='One photo becomes 10 printed '+sports[i][1].toLowerCase()+' cards with their name and number. ';
     document.title='Personalized '+sports[i][1]+' Trading Cards | StadiumKid';
    }else{
     $('#title').innerHTML=initial;document.title=originalTitle
    }
   }
  }
  if(!chosen&&!sample&&!$('#quickName').value.trim()&&(i||q.has('sport'))&&!q.has('demo')&&angle!=='poses')$('[data-mode=sample]').click()
 }
 const originalTitle=document.title;


 for(const control of [$('#sport'),$('#gallerySport')])control.addEventListener('change',adapt);
 adapt()
})();
;(()=>{
 const stage=$('#how .insideProof'),source=stage.querySelector('img'),card=$('#styledKid');
 const row=$('.cycleLook'),intro=$('#how .transformIntro .label'),caption=card.nextElementSibling;
 let visible=false,version=0,last='',batch,group='';
 row.querySelectorAll('button').forEach((button,k)=>button.onclick=()=>{
  j=(j+(k?1:5))%6;render(true)
 });
 async function refresh(){
  const index=i,design=j,[sport,title,labels]=sports[i],look=window.currentPortrait||'press';
  const name=$('#quickName').value.trim(),key=JSON.stringify([sport,design,look,name]);
  if(key===last)return;
  const token=++version;
  row.querySelector('small').textContent=title+' · '+(design+1)+' / 6';
  row.querySelector('strong').textContent=labels[design];
  intro.textContent=title+' · Before & after';
  if(!visible){last='';return;}
  last=key;
  const kid=({baseball:'pitch',softball:'maya',basketball:'elite',soccer:'shark',football:'horn',hockey:'wolf'})[sport];
  const original=!index?'/show/pitch.webp':kid?'/players/'+kid+'.jpg':'/players/demo-'+sport+'.webp';
  source.src=original;source.alt='Fictional '+title.toLowerCase()+' player before styling';
  source.nextElementSibling.textContent='Sample image';
  $('#sampleLink + small').textContent='Fictional player. The preview uses the image shown here.'+(index===0&&offer[0]==='hall'?' The six-pose demo uses additional AI artwork.':'');
  stage.setAttribute('aria-busy','true');caption.textContent='Styling…';
  try{
   const target=JSON.stringify([sport,look,name]);if(group!==target){batch=window.studyModel(index,name);group=target}
   const src=await batch.card(design);
   if(token!==version)return;
   card.src=src;card.alt=title+' · '+labels[design]+' · '+$('[data-look][aria-pressed=true]').textContent+' finish';
   caption.textContent='Studio preview';
  }catch{
   if(token!==version)return;
   last=group='';card.src=art(design);card.alt=labels[design]+' design example';caption.textContent='Design only';
  }finally{if(token===version)stage.removeAttribute('aria-busy')}
 }
 let pending;
 $('#quickName').addEventListener('input',()=>{clearTimeout(pending);pending=setTimeout(refresh,250)});
 window.refreshStudyCard=refresh;
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)refresh()},{rootMargin:'380px'}).observe(stage);
 refresh();
})();
