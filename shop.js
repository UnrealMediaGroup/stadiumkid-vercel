const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),q=new URLSearchParams(location.search);
const offers=[
 ['hall','Hall of Fame','99.99','Printed + digital','For the moment they tear open the wrapper and find their own name. Card ten holds your note.','10 printed cards + 1 Golden Ticket','All six digital designs','Poster and phone wallpaper','/hall-of-fame'],
 ['superstar','Superstar','59.99','Digital only','For the family group chat. Share six designs from one game-day photo.','6 digital cards, front and back','Poster and phone wallpaper','No shipping','/superstar-set'],
 ['rookie','Rookie','29.99','Digital only','For a first season or a first goal. Pick one design to print and frame at home.','1 digital card, front and back','Poster and phone wallpaper','No shipping','/rookie']];
let offer=offers.find(o=>o[8]===location.pathname)||offers.find(o=>o[0]===q.get('package'))||offers[0];
let i=Math.max(0,sports.findIndex(s=>s[0]===q.get('sport'))),j=['look-a','look-b','look-c','look-d','look-e','look-f'].indexOf(q.get('style'));if(j<0)j=i===0&&q.get('angle')!=='poses'?5:0;
const angle=location.pathname==='/birthday'?'birthday':location.pathname==='/grandparents'?'gift':q.get('angle');
const hook={name:['Their name.','Their own pack.','Type a first name to see it on the wrapper and cards. Try it before you add a photo.'],poses:['One photo.','Five poses.','Make a 10-card baseball pack starring your kid. Keep their face, choose illustrated poses and add a note on card ten.'],note:['They’ll see their name.','Then your note.','Ten cards starring your kid. On the back of card ten, a note they can keep long after the season ends.'],free:['One photo.','Their first card.','Turn a game-day photo into their own sports card. Save a free preview for a post or story.'],reaction:['They open a pack.','They find themselves.','Turn one photo into ten trading cards. Put their name on the front and your own note on card ten.'],unbox:['The pack opens.','There’s your kid.','See the reveal, then turn a favorite photo into ten cards with a personal note on card ten.'],inhand:['From your phone.','Into their hands.','Turn one game-day photo into a pack of ten. Their name and number go on the front. Your message goes on card ten.'],photo:['One phone photo.','Their own pack.','Turn a favorite shot into 10 trading cards. Choose a portrait style and preview both sides for free.'],birthday:['The birthday pack','with their name on it.','Give them 10 trading cards of their own. Put a birthday message on the back of card ten.'],gift:['Your grandkid.','Your favorite player.','Make 10 cards from a favorite photo. Write them a note about the game you still talk about.'],card:['One photo.','Ten trading cards.','Put your kid on every card, from their first season to the play you still talk about. Add a personal note on the back.'],season:['One season.','Theirs to keep.','Turn a favorite photo into 10 cards with their name, number and the little moments the scoreboard missed.']}[angle];
function pitch(a,b,c){const md=document.querySelector('meta[name=description]');if(md&&location.pathname!=='/')md.content=c;$('#title').replaceChildren(a+' ',document.createElement('br'),Object.assign(document.createElement('em'),{textContent:b}));$('#desc').textContent=c}
if(hook&&offer[0]==='hall'){pitch(...hook);document.title=hook[0]+' '+hook[1]+' | StadiumKid'}
if(location.pathname===offer[8]||offer!==offers[0]){
 const tier=offers.indexOf(offer);
 $('#included').hidden=false;
 $('#included-label').textContent=offer[1]+' · $'+offer[2]+' one time';
 $('#inside').innerHTML=[
 [['10 printed cards','Six photo designs and four special editions, each with a front and back.'],['1 Golden Ticket','An extra card with its own ticket design, separate from the ten.'],['The full digital set','Six digital cards, a poster and a wallpaper for their phone.']],
 [['6 digital cards','All six designs in their sport, with a personalized front and back.'],['1 poster','A bigger version of their favorite design for their room.'],['1 phone wallpaper','A copy sized for the screen you look at every day.']],
 [['1 digital card','Choose your favorite design. Flip the sample to see the back that comes with your design.'],['1 poster','Their card design as a digital poster you can print yourself.'],['1 phone wallpaper','Take their favorite moment with you on your lock screen.']]
 ][tier].map(([k,v])=>'<div><h3>'+k+'</h3><p>'+v+'</p></div>').join('');
 $('#delivery').textContent=(tier?'Digital files only. No physical cards or shipping. Tax is extra.':'Shipping and tax are extra. The Golden Ticket is a separate collectible.')+' Preview only. Ordering is closed.';
 $('#tag').textContent=offer[1]+' · '+offer[3];document.title=offer[1]+' | StadiumKid';
 pitch(...[['They tear it open.','It’s all them.','Up to six photos. Ten printed cards starring your kid, a Golden Ticket and six digital designs. Leave a personal note on card ten.'],['One player.','Six designs.','Make six digital trading cards, a poster and a phone wallpaper from up to six favorite photos. Add a memory to the back.'],['Their first','trading card.','Turn one photo into a two-sided digital card with their name and team. Includes a poster and phone wallpaper.']][offers.indexOf(offer)])
}
$('#cost').textContent=(offer===offers[0]?'Printed pack $99.99 + shipping & tax':'Digital $'+offer[2]+' + tax')+' · Preview only';
 if(location.pathname==='/'&&!hook&&offer===offers[0])$('#tag').textContent='Personalized sports cards';
let sample=false;const art=n=>sample&&window.quickImage?.(i,(n+6)%6)||sample&&window.liveArt?.[i]?.[(n+6)%6]||((sample?'/assets/looks/card-v2/':'/art/')+String(i+1).padStart(2,'0')+'-'+'ABCDEF'[(n+6)%6]+(sample?'.webp':'.jpg'));
const url=(path='/studio',id=offer[0])=>{let a=new URLSearchParams({sport:sports[i][0],style:'look-'+'abcdef'[j],package:id});const look=window.currentPortrait||q.get('portrait');if(['natural','press','comic','poster'].includes(look))a.set('portrait',look);if(['name','birthday','gift','card','season','photo','unbox','inhand','reaction','free','note','poses'].includes(angle))a.set('angle',angle);for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){const value=q.get(key);if(value&&value.length<=120)a.set(key,value)}return path+'?'+a};
for(const s of all('select')){sports.forEach(([id,name])=>s.add(new Option(name,id)));s.onchange=()=>{i=s.selectedIndex;j=0;render(true)}}
let galleryNear=false;
const revealGallery=()=>{
 galleryNear=true;
 for(const image of all('#grid img[data-url]')){image.src=image.dataset.url;image.removeAttribute('data-url')}
};
const nearObserver=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){revealGallery();nearObserver.disconnect()}
},{rootMargin:'280px'});
nearObserver.observe($('#designs'));
function render(change){
 window.refreshInserts?.();window.refreshStudy?.();
 $('#poseDemo').hidden=!(sample&&i===0&&offer[0]!=='rookie');
 if(window.refreshPlayer)window.refreshPlayer();window.updateFinishLink?.();
 if(change||sample)revealGallery();
 if(change && window.pickView)window.pickView('cards');
 const [id,name,labels]=sports[i];if(sample&&window.drawExamples)window.drawExamples(i,j);for(const s of all('select'))s.selectedIndex=i;
 if(change){let u=new URL(location.href);u.searchParams.set('sport',id);u.searchParams.set('style','look-'+'abcdef'[j]);history.replaceState(null,'',u)}
 $('#position').textContent=String(j+1).padStart(2,'0')+' / 06';
 $('.front').src=art(j);$('.front').alt=name+' • '+labels[j];$('.left').src=art(j-1);$('.right').src=art(j+1);
 $('#testDrive').hidden=!(offer[0]==='hall'&&i===0);
 $('#openPack').hidden=!$('#testDrive').hidden;
 $('#caption').textContent=name+' / '+labels[j];$('#picked').textContent='Selected · '+labels[j];$('#detail').textContent=labels[j];$('#big').src=art(j);$('#big').alt=name+' '+labels[j]+(sample?' studio sample':' illustration');
 $('#thumb').src=art(j);$('#quickname').textContent=labels[j];$('#quickset').textContent=offer[1]+' · $'+offer[2];
 all('#use,#make,#bigUse,#filmMake,#last,#quickmake').forEach(a=>a.href=url());
 $('#grid').replaceChildren(...labels.map((label,k)=>{let b=document.createElement('button');b.setAttribute('aria-pressed',j===k);b.innerHTML='<img loading="lazy" alt=""><span>'+label+'</span>';if(galleryNear)b.firstChild.src=art(k);else b.firstChild.dataset.url=art(k);b.onclick=()=>{j=k;render(true);$('#grid').children[k].focus({preventScroll:true});$('#zoom').showModal()};return b}));
 renderGifts();syncSetLinks();
}
all('[data-mode]').forEach(button=>button.onclick=()=>{
 sample=button.dataset.mode==='sample';
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 
 
 $('#grid').classList.toggle('samples',sample);render(false);
});
$('#kind').removeAttribute('aria-pressed');$('#kind').setAttribute('aria-haspopup','dialog');
 $('#memory').hidden=offer[0]!=='hall';$('#cardTenNav').hidden=offer[0]!=='hall';
 $('#origin').hidden=offer[0]!=='hall';
render(false);
function move(n){j=(j+n+6)%6;render(true)}
all('.next,.prev').forEach(b=>b.onclick=()=>move(b.classList.contains('prev')?-1:1));
$('#fan').onclick=()=>$('#zoom').showModal();
let start;$('#fan').ontouchstart=e=>start=e.touches[0].clientX;$('#fan').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>44){e.preventDefault();move(dx<0?1:-1)}};
$('#watch').onclick=()=>{const film=$('#film video');if(film.ended)film.currentTime=0;film.poster=film.dataset.poster;$('#film').showModal();$('#film video').play().catch(()=>{})};
$('#film').onclose=()=>$('#film video').pause();
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'Close':'Menu'}
$('#menu').onclick=()=>{const open=!$('#nav').classList.contains('open');menu(open);if(open)$('#nav a').focus()};$('#nav').onclick=e=>{menu(false);const a=e.target.closest('a');if(a?.hash){const target=$(a.hash);if(target){target.tabIndex=-1;target.focus({preventScroll:true})}}};document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}if($('#zoom').open||e.target===$('#fan')){if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}});
if(location.pathname==='/shop')document.title='Compare trading card sets | StadiumKid';if(location.pathname==='/shop')shopPage();

const visible=new Set();const watchCTA=new IntersectionObserver(entries=>{
 for(const e of entries){if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)}
 $('#quick').hidden=!!visible.size||$('#make').getBoundingClientRect().bottom>0;
},{rootMargin:'0px 0px 80px 0px'});
for(const e of all('main .cta,#make,.pitch,footer'))watchCTA.observe(e);

if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const card=$('.front');
 card.addEventListener('load',()=>card.animate([{opacity:.75,translate:'8px 0'},{opacity:1,translate:'0 0'}],{duration:180}));
}
;(()=>{
 const query=new URLSearchParams('example=one&poses=6');
 for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','angle']){
  const value=q.get(key);if(value&&value.length<=120)query.set(key,value)
 }
 for(const link of all('#testDrive,#sampleLink'))link.href='/proofs?'+query;
})();
for(const el of all('#testDrive,#sampleLink'))el.addEventListener('click',()=>{
 try{
  const name=$('#quickName').value.trim().slice(0,16);
  sessionStorage.removeItem('skSampleName');
  if(name)sessionStorage.setItem('skSampleName',JSON.stringify({name,time:Date.now()}))
 }catch{}
});



function selectedSet(){return offers[Number($('#giftOptions').dataset.tier)]||offer}
function syncSetLinks(){
 const [key,title,price]=window.selectedSet();
 const href=url('/studio',key);
 for(const el of all('#quickmake,#navStart,#last'))el.href=href;
 $('#quickset').textContent=title+' · $'+price;
 $('#quickmake').setAttribute('aria-label','Free preview of '+title);
 $('#last').textContent='Preview '+title+' free';
}
function updateGifts(){
 const box=$('#offers'),name=$('#quickName').value.trim(),options=$('#giftOptions');
 const label=name||(i===0?'Nico':i===1?'Maya':examples[i][0].split(' ')[0]);
 box.querySelectorAll('[data-design]').forEach(img=>{const path=(sample&&name&&(window.quickImage?.(i,(j+Number(img.dataset.design)+6)%6)||window.quickImage?.(i,j)))||art(j+Number(img.dataset.design));if(img.getAttribute('src')!==path)img.src=path});
 const wrapper=box.querySelector('pack-wrapper');
 if(wrapper){
  wrapper.setAttribute('player',((name&&(!sample||!window.quickImage?.(i,j)))?(i===0?'Nico':i===1?'Maya':examples[i][0]):label).split(/\s/)[0]);
  wrapper.setAttribute('number',name?window.activeNumber?.(i,name)||'':i===0?'12':examples[i][1]||'')
 }
 const apply=()=>{
   [...box.children].forEach((el,x)=>{
    el.classList.toggle('otherTier',options.dataset.tier!==String(x));
    options.children[x].setAttribute('aria-pressed',String(options.dataset.tier===String(x)))
   })
 };
 if(!options.dataset.tier){
  options.dataset.tier=String(offers.indexOf(offer));
  options.onclick=e=>{const b=e.target.closest('button');if(!b)return;options.dataset.tier=b.dataset.tier;apply();syncSetLinks()};
 }
 apply()
}
function renderGifts(){
 $('#offers').innerHTML=offers.map(([key,title,price,type,subtitle,a,b,c,path],x)=>{
 const shots=x===0?[1,0]:x===1?[-1,1,0]:[0];
 return '<article id="choice-'+key+'" aria-labelledby="tier-'+key+'"><div class="giftArt" aria-hidden="true">'+
 (x===0?'<pack-wrapper></pack-wrapper>':'')+shots.map(k=>'<img loading="lazy" data-design="'+k+'" alt="">').join('')+
 '<span>' + ['Wrapper concept','Sample designs','Sample design'][x]+'</span></div>'+
 '<div class="mini"><div><strong>'+type+'</strong><h3 id="tier-'+key+'">'+title+'</h3></div><b>$'+price+'</b></div>'+
 '<p>'+subtitle+'</p><ul><li>'+a+'</li><li>'+b+'</li><li>'+c+'</li></ul><a class="cta" href="'+url('/studio',key)+'">Preview '+title+'</a><a class="details" href="'+url(path,key)+'">'+title+' details</a></article>'
 }).join('');
 updateGifts()
}

// /shop is its own page: the three sets first, then a side-by-side table, then the rest.
function shopPage(){
 document.body.classList.add('shopPage');
 const sets=$('#sets'),main=$('#main'),old=sets.querySelector('h2');
 const h1=document.createElement('h1');h1.id='shopTitle';h1.innerHTML='Three sets. <em>One free preview.</em>';old.before(h1);old.textContent='Choose a set';old.className='srOnly';
 const lead=document.createElement('p');lead.className='shopLead';lead.textContent='Make a card for free first. Pick a set when ordering opens. Prices are planned and nothing is charged today.';h1.after(lead);
 $('#title').setAttribute('role','heading');$('#title').setAttribute('aria-level','2');
 const rows=[
  ['Planned price','$99.99','$59.99','$29.99'],
  ['Printed cards','10 + 1 Golden Ticket','None','None'],
  ['Digital cards','6','6','1'],
  ['Poster and phone wallpaper','Yes','Yes','Yes'],
  ['Photos you can use','Up to 6','Up to 6','1'],
  ['Walk-up song','Planned','Planned','Not included'],
  ['Your note on the back of card ten','Yes','Printed pack only','Printed pack only'],
  ['Shipping','Extra','None','None']];
 const table=document.createElement('div');table.className='setTable';table.setAttribute('role','region');table.setAttribute('aria-label','Sets side by side');table.tabIndex=0;
 table.innerHTML='<table><caption>Side by side</caption><thead><tr><td></td>'+offers.map(o=>'<th scope="col">'+o[1]+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(c=>'<td'+(c==='None'||c==='Printed pack only'||c==='Not included'?' class="no"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+
  '<tr><th scope="row">Free preview</th>'+offers.map(o=>'<td><a href="'+url('/studio',o[0])+'">Preview '+o[1]+'</a></td>').join('')+'</tr></tbody></table>';
 sets.querySelector('#origin').before(table);
 $('#compareAtSets').hidden=true;
 main.prepend(sets);
 for(const l of all('#nav a'))if(['#designs','#how','#memory'].includes(l.getAttribute('href')))l.setAttribute('href','/'+l.getAttribute('href'));
 const md=document.querySelector('meta[name=description]');if(md)md.content='Compare the three planned StadiumKid sets side by side: Hall of Fame, Superstar and Rookie. Make a free card preview first.';
 document.documentElement.classList.add('shopReady');
 if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}
}
