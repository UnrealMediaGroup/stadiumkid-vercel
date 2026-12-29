(()=>{
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-clamp(x))**4;
const motion=matchMedia('(prefers-reduced-motion:reduce)');
async function play({name,number,team,sport,tier,load,link,onContinue}){
 const hall=tier==='hall',single=tier==='rookie',first=(name||'All Star').trim().split(/\s+/)[0];
 const dlg=document.createElement('dialog');dlg.className='highlights';dlg.setAttribute('aria-label','Personalized card film');
 dlg.innerHTML=`<div class="reelTop"><strong>Player spotlight</strong><button class="reelClose" aria-label="Close film">Close ×</button></div>
 <div class="movie" aria-hidden="true"><div class="light"></div><div class="streaks"></div><div class="huge"></div><canvas width="340" height="528"></canvas><div class="playfield"></div>
 <div class="headline"></div><div class="movieFoot"></div></div>
 <div class="reelControls"><button class="run" disabled>Play</button><input type="range" min="0" max="12" value="0" step=".05" aria-label="Film time in seconds"><button class="sound" aria-label="Sound" aria-pressed="false">Sound off</button></div>
 <div class="movieInfo" role="status">Preparing cards…</div>`;
 document.body.append(dlg);
 const q=s=>dlg.querySelector(s),stage=q('.playfield'),bg=q('.movie'),label=q('.headline'),sub=q('.movieFoot'),info=q('.movieInfo'),seek=q('input'),run=q('.run'),sound=q('.sound');
 const music=new Audio(hall?'/show/rip.m4a':'/show/score.m4a');music.preload='none';
 q('.reelClose').onclick=()=>dlg.close();
 dlg.onclick=e=>{if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()};
 dlg.showModal();
 let raf,playing=false,elapsed=0,t0=0,muted=true,finished=false,ready=false;
 const stop=()=>{cancelAnimationFrame(raf);music.pause();playing=false;run.textContent=finished?'Replay':'Play'};
 const suspend=()=>{if(document.hidden)stop()};
 document.addEventListener('visibilitychange',suspend);
 dlg.onclose=()=>{stop();document.removeEventListener('visibilitychange',suspend);music.removeAttribute('src');music.load();dlg.remove()};
 const audio=()=>{if(muted||!playing){music.pause();return}music.currentTime=Math.min(elapsed,11.99);music.play().catch(()=>{muted=true;sound.textContent='Sound off';sound.setAttribute('aria-pressed','false')})};
 sound.onclick=()=>{muted=!muted;sound.textContent=muted?'Sound off':'Sound on';sound.setAttribute('aria-pressed',String(!muted));audio()};
 const credit=link?'Fictional player · Personalized preview':'Personalized preview · Only on this device';
 try{
 const data=await load();if(!dlg.open)return;
 if(!data.length)throw Error();
 const cards=data.slice(0,hall?10:6).map((src,idx)=>{
  const div=document.createElement('div');div.className='reelCard';stage.append(div);
  const img=new Image();img.src=src;div.append(img);return div
 });
 const sleeve=document.createElement('pack-wrapper');sleeve.setAttribute('player',first);sleeve.setAttribute('number',number||'');const tab=sleeve.cloneNode(true);if(hall)stage.append(sleeve,tab);
 const edge=Array.from({length:57},(_,i)=>(100*i/56)+'% '+(11+.6*Math.sin(i*7.87)+.36*Math.sin(i*3))+'%').join(',');
 tab.style.clipPath='polygon(0 0,100% 0,'+edge.split(',').reverse().join(',')+')';
 const logo=new Image();logo.className='reelLogo';logo.src='/brand/StadiumKid-Wordmark-Cream.svg';bg.append(logo);
 await Promise.all([...cards.map(e=>e.firstChild),logo].map(im=>im.decode()));if(!dlg.open)return;
 q('.huge').textContent=number||'★';
 const title=first.toUpperCase();
 info.textContent=credit;dlg.setAttribute('aria-label',name+' · '+sport+' · '+team+'. A 12-second film of '+(hall?'the wrapper concept and ':'')+'personalized card designs.');
 if(link){let a=document.createElement('a');a.href=link;if(onContinue)a.onclick=onContinue;a.className='cta';a.textContent='Add their photo';dlg.append(a)}
 function put(el,dx,dy,scale,angle,ry,shine,z){
  el.style.visibility='visible';el.style.zIndex=z;
  el.style.transform='translate(-50%,-50%) translate('+dx+'%,'+dy+'%) rotateZ('+angle+'deg) rotateY('+ry+'deg) scale('+scale+')';
  el.style.setProperty('--glint',shine+'%')
 }
 let lastTitle;
 function paint(t){
  const k=t<2?0:t<4.5?1:t<7.5?2:t<10?3:4;
  const u=t-[0,2,4.5,7.5,10][k],reduced=motion.matches;
  const T=reduced?1.3:u;
  cards.forEach(c=>c.style.visibility='hidden');tab.style.visibility=sleeve.style.visibility='hidden';sleeve.style.clipPath='';logo.hidden=k!==4;
  bg.dataset.scene=k;
  if(!reduced){
   bg.style.setProperty('--dolly',1.09-.035*T);bg.style.setProperty('--flare',(-10+180*T)+'%');bg.style.setProperty('--power',Math.max(0,1-1.4*T));
   const dust=q('canvas').getContext('2d');dust.clearRect(0,0,340,528);
   for(let a=1;a<=68;a++){
    const r=.4+.98*(a%8)/8;dust.fillStyle='rgba(255,216,150,'+(.34+.27*Math.sin(a+2*t))+')';dust.beginPath();dust.arc((a*173.4+13*t*r)%340,528-(a*241.5+24*t*r)%528,r,0,7);dust.fill()
   }
  }
  const heading=[hall?'THEIR PACK.':'PLAYER SPOTLIGHT',title,single?team:(hall?'TEN CARDS.':'SIX DESIGNS.'),single?'ONE OF ONE.':'ONE PLAYER.',title][k];
  if(heading!==lastTitle){label.textContent=heading;label.style.fontSize=Math.min(13,160/Math.max(1,[...heading].length))+'cqw';lastTitle=heading}
  sub.textContent=[hall?first+' · Wrapper concept':sport,team||sport,sport,first+' · '+(number?'#'+number:sport),sport][k];
  sub.style.fontSize=Math.min(4.6,139/Math.max(1,sub.textContent.length))+'cqw';
  if(hall&&!reduced&&t<4.5){
   const pull=clamp((t-1.17)/.42),lift=clamp((t-1.62)/1.08),hero=ease((t-2.11)/1.27);
   const inShot=ease(t/1.1),tip=1-inShot,wiggle=Math.sin(27*t)*Math.sin(Math.PI*pull);
   const x=-6*tip+wiggle*.55,y=9*tip+lift*lift*148,scale=1.04+.38*tip;
   const rz=-3-9*tip+wiggle-10*lift*lift,ry=-23*tip+4*Math.sin(2*t);
   if(t>1.16)put(cards[0],0,4-9*Math.sin(lift*Math.PI/2)+5*hero,.69+.265*hero+Math.max(t-3.38,0)*.014,-3+hero*6,ry*(1-hero)-6*hero,(t-2.35)*160-130,1);
   if(lift<1){
    if(pull>0)sleeve.style.clipPath='polygon('+edge+',100% 100%,0 100%)';
    put(sleeve,x,y,scale,rz,ry,190*t-156,3);
    if(pull>0&&pull<1)put(tab,x+pull*26,y-65*pull*pull,scale,rz+pull*21,ry-24*pull,190*t-156,4)
   }
   if(t>1.16&&t<2.28){
    const c=q('canvas').getContext('2d');
    for(let i=0;i<56;i++){
     let a=t-1.16-(i%10)*.025;if(a<=0)continue;
     c.save();c.translate(170+Math.cos(i*3.47)*(76+a*210),135-a*(110+90*Math.sin(i))+a*a*355);c.rotate(i+a*9);
     c.fillStyle='rgba(255,213,135,'+clamp(1-a)+')';c.fillRect(-1,-3,2,5);c.restore()
    }
   }
  }else if(k===0){
   put(hall?sleeve:cards[0],0,0,.94+.35*(1-ease(T*1.65))+.03*T,-10+T*4,-26+T*24,T*140-125,2)
  }else if(k===1){
   const p=ease(T*2.1);
   put(cards[0],0,55*(1-p),.91+.045*T,-8+T*5,82*(1-p)+10-T*8,160*T-157,2);
  }else if(k===2){
   const count=Math.min(6,cards.length),n=reduced?0:Math.min(count-1,Math.floor(u*count/3)),phase=reduced?.3:u%(3/count),p=ease(phase*5);
   put(cards[n],(1-p)*126,0,.97+phase*.035,n%2?6:-6,(1-p)*-45,phase*500-145,2);
  }else if(k===3&&cards.length===10){
   const n=u<.46?6:u<1.28?7:u<1.79?8:9;
   const time=u-[.0,.46,1.28,1.79][n-6];
   const f=reduced?1:ease(time*6);
   if(!reduced&&f<1)put(cards[n-1],-85*f,0,.94-.1*f,-5*f,-26*f,130,1);
   put(cards[n],88*(1-f),0,.91+(reduced?0:time*.085),n%2?2:-3,42*(1-f),reduced?150:time*470-148,3)
  }else if(k===3||k===4){
   const f=k===4?1:ease(T*1.42),scale=(k===4?.71:.83)+(single?.1:0);
   if(cards.length>1){
    put(cards[7]||cards[1],-31*f,5,scale*.89,-18*f,-9,145*T-160,1);
    put(cards[9]||cards[2]||cards[1],31*f,5,scale*.89,18*f,9,145*T-245,1)
   }
   put(cards[0],0,k===4?6:-1,scale,-3+2*Math.sin(T),3,140*T-170,3);
  }
  seek.value=t;
 }
 function animate(now){
  if(!playing)return;
  elapsed=Math.min(12,(now-t0)/1000);paint(elapsed);
  if(elapsed>=12){finished=true;stop();return}
  raf=requestAnimationFrame(animate)
 }
 function start(){if(finished){elapsed=0;finished=false}playing=true;t0=performance.now()-elapsed*1000;run.textContent='Pause';audio();raf=requestAnimationFrame(animate)}
 run.onclick=()=>playing?stop():start();
 seek.oninput=()=>{elapsed=+seek.value;finished=elapsed>=12;t0=performance.now()-elapsed*1000;paint(elapsed);if(finished)stop();else audio()};
 run.disabled=false;ready=true;paint(0);if(!document.hidden&&!motion.matches)start()
 }catch{if(dlg.open){info.textContent='The film couldn’t load. Close it and try again.';q('.movie').hidden=true}}
}
window.playSpotlight=play;
})();
