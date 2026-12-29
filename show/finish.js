(()=>{
const cutouts=new WeakMap();
// Retain the original alpha mask, with local contrast at two scales to keep facial detail.
function ink(src){
 if(cutouts.has(src))return cutouts.get(src);
 const scale=Math.min(1,1450/Math.max(src.width,src.height)),w=Math.round(src.width*scale),h=Math.round(src.height*scale);
 if(!w||!h)return src;
 const c=document.createElement('canvas');c.width=w;c.height=h;let g=c.getContext('2d',{willReadFrequently:true});
 try{
 g.drawImage(src,0,0,w,h);const pixels=g.getImageData(0,0,w,h),p=pixels.data;
 let small=document.createElement('canvas');small.width=Math.max(1,Math.round(w/9));small.height=Math.max(1,Math.round(h/9));let k=small.getContext('2d');k.imageSmoothingQuality='high';k.drawImage(c,0,0,small.width,small.height);
 g.clearRect(0,0,w,h);g.drawImage(small,0,0,w,h);let b=g.getImageData(0,0,w,h).data;
 for(let i=0;i<p.length;i+=4){
  if(!p[i+3])continue;
  let y=.299*p[i]+.587*p[i+1]+.114*p[i+2],blur=.299*b[i]+.587*b[i+1]+.114*b[i+2];
  const detail=b[i+3]>205?Math.max(-16,Math.min(16,(y-blur)*.49)):0;
  let bias=detail+(y-126)*.073,light=y/255;
  p[i]+=bias+(p[i]-y)*.13+4*light;p[i+1]+=bias+(p[i+1]-y)*.13;p[i+2]+=bias+(p[i+2]-y)*.13+5-9*light;
 }
 g.putImageData(pixels,0,0);cutouts.set(src,c);return c
 }catch{return src}
}
let ticketGrain;
function draw(e,a,name,team,num){
 const variant=a.code.slice(-1),vintage=variant==='A',gold=variant==='E',prism=variant==='F',script=variant==='C'||variant==='D',comet=variant==='B';
 const red='#af221b',cream='#fff0c8',navy='#101326',x=412.5;
 const grad=(start,end,colors)=>{const g=e.createLinearGradient(0,start,0,end);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g};
 const metal=(t,b)=>grad(t,b,['#fff0a8','#d4882c','#fff2b6','#f3bb51','#a35415','#ffdc81']);
 const path=(d,c,l,w=3)=>{const p=new Path2D(d);if(c){e.fillStyle=c;e.fill(p)}if(l){e.strokeStyle=l;e.lineWidth=w;e.stroke(p)}};
 const label=(str,px,py,font,max,color,outline,stroke=3,tracking=0)=>{
  e.save();e.font=font;e.textAlign='center';e.textBaseline='middle';if('letterSpacing'in e)e.letterSpacing=tracking+'px';
  if(outline){e.lineWidth=stroke;e.strokeStyle=outline;e.strokeText(str,px,py,max)}e.fillStyle=color;e.fillText(str,px,py,max);e.restore()
 };
 const star=(cx,cy,r,col)=>{e.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2;e.lineTo(cx+Math.cos(a)*r*(i%2?.42:1),cy+Math.sin(a)*r*(i%2?.42:1))}e.closePath();e.fillStyle=col;e.fill()};
 const hero=name.toUpperCase(),number=String(num||'');
 e.save();e.lineJoin='round';e.lineCap='round';
 if(vintage){
  const stock=grad(0,1125,['#d59856','#ffedbd','#fff3cd','#d6a368','#eed5a0','#ffe6ae','#b36a32']);
  const crimson=grad(760,995,['#751611','#cd351e','#8f1814']);
  e.save();
  // Edge wear, letterpress registration and screen dots share a fixed print grid.
  if(!ticketGrain){
   const tile=document.createElement('canvas');tile.width=tile.height=256;
   const ctx=tile.getContext('2d');let n=512;
   const rand=()=>((n=n*16807%2147483647)/2147483647);
   for(let i=0;i<12200;i++){
    ctx.fillStyle=rand()<.52?'#42150824':'#ffe4ae4a';
    ctx.fillRect(rand()*256,rand()*256,1+rand()*2,1+rand())
   }
   for(let i=0;i<130;i++){
    ctx.fillStyle=rand()<.5?'#4c251750':'#fbe6b590';
    ctx.fillRect(rand()*256,rand()*256,rand()*6,rand()*3)
   }
   ticketGrain=tile
  }
  const glow=e.createRadialGradient(410,366,192,410,366,527);
  glow.addColorStop(0,'#f1942c00');glow.addColorStop(.72,'#b6572612');glow.addColorStop(1,'#281009ac');
  e.fillStyle=glow;e.fillRect(0,0,825,875);
  for(let flip of [false,true]){
   e.save();if(flip){e.translate(825,0);e.scale(-1,1)}
   e.fillStyle=stock;e.fillRect(0,0,42,1125);
   e.fillStyle='#7e2012';e.fillRect(42,0,6,1125);e.fillRect(51,0,2,1125);
   for(let y=82;y<1060;y+=43){
    e.beginPath();e.arc(16,y,9,0,7);e.fillStyle='#572b1b';e.fill();e.strokeStyle='#fff2ba';e.lineWidth=2;e.stroke()
   }
   path('M32 0H199L32 148Z','#891c10','#efcf93',5);
   path('M39 0H170L39 119Z',navy,'#edac56',4);
   star(81,39,30,'#ffdf8a');star(81,39,19,'#ffefc4');
   e.restore()
  }
  e.translate(412,877);e.rotate(-.065);e.translate(-412,-877);
  e.fillStyle=stock;e.fillRect(-80,766,990,465);
  e.fillStyle=red;for(let y of [766,782,961,1078,1092])e.fillRect(-80,y,990,y===766||y===1092?10:3);
  const type='900 186px "Big Shoulders Display"';
  e.save();e.transform(1,0,-.075,1,66,0);
  label(hero,x+4,895,type,683,'#4b2317','#4b2317',4,3);
  label(hero,x,889,type,683,crimson,'#fff2c8',6,3);
  e.restore();
  star(39,876,21,red);star(786,876,21,red);
  const end=number?620:925;
  path('M-70 974 H'+end+' L'+(end-42)+' 1066 H-70Z','#981f15');
  const middle=number?298:412;
  label(team,middle,1027,'italic 700 68px "Barlow Condensed"',number?458:650,cream,null,0,7);
  if(number){
   label(number,704,1029,'italic 700 122px "Barlow Condensed"',151,'#951b12');
   star(552,1016,13,cream);star(49,1016,13,cream)
  }
  e.restore();
  e.fillStyle=e.createPattern(ticketGrain,'repeat');
  e.save();e.globalAlpha=.37;e.fillRect(0,0,825,803);e.restore();
  e.fillRect(0,803,825,322);
 }else{
  const edge=gold||comet?'#fac260':prism?'#e1b9ff':variant==='C'?'#ffd28a':'#48f4ed';
  const dark=gold||prism?navy:comet?'#300e0c':variant==='C'?'#87133e':'#081e32';
  const light=prism?grad(756,950,['#b0eeff','#fffdf2','#f5c1ff','#80e3ff','#fff3b6','#ff9e4a','#ffe783']):gold||comet?metal(747,936):grad(730,950,['#ffffff','#fff2d1',edge]);
  e.fillStyle=grad(699,1125,['#02071600',dark+'99',dark]);e.fillRect(0,699,825,426);
  e.save();e.translate(x,853);
  if(script||comet)e.rotate(-.125);
  if(comet){
   const trail=grad(-130,100,['#2f090000','#421205','#32090f','#130d1700']);
   path('M-430 -28 Q-42 -170 453 -58 L420 100 Q0 23 -450 108Z',trail);
   for(const [y,width] of [[80,10],[94,3],[-82,3]]){
    path('M-435 '+(y+41)+' Q-78 '+(y-46)+' 441 '+(y+7),null,metal(-130,130),width)
   }
  }else if(gold||prism){
   path('M-408 5 Q0 -258 408 5 L401 168 Q0 -1 -401 168Z',dark,edge,9);
   path('M-402 19 Q0 -229 402 19 M-400 151 Q0 -20 400 151',null,edge,3)
  }else{
   path('M-440 -39 L-333 -96 L-356 -68 L205 -113 L168 -94 L433 -91 L378 -23 L444 -41 L356 47 L398 48 L-390 91 L-341 65 L-421 84Z',variant==='C'?'#cb1956':dark,edge,5);
   for(let k=0;k<9;k++){
    const side=k%2?1:-1;
    path('M'+side*385+' '+(-90+k*19)+' l'+(-side*(35+k*11))+' 10 l'+(side*(50+k*9))+' -4Z',edge)
   }
   path('M-383 94 Q-68 49 378 82 L247 94 Q-68 68 -383 106Z',edge)
  }
  e.translate(-x,-853);
  const font=script?'400 156px "Permanent Marker"':gold?'900 142px Cinzel':comet?'italic 700 182px "Barlow Condensed"':'900 177px "Big Shoulders Display"';
  e.font=font;e.textAlign='center';e.textBaseline='middle';e.fillStyle=light;
  function line(kind,off){
   e.save();e.translate(x,script||comet?852:805);if(prism)e.transform(1,0,-.12,1,0,0);if(script)e.transform(1,0,-.08,hero.length>10?.96:1.14,0,0);
   let text=Array.from(hero),widths=text.map(ch=>e.measureText(ch).width),w=widths.reduce((a,b)=>a+b,0),scale=Math.min(1.32,666/Math.max(1,w));
   if(!prism&&!gold){e[kind](hero,0,off,685)}
   else{let left=-w*scale/2;for(let i=0;i<text.length;i++){let half=widths[i]*scale/2,dx=left+half;e.save();e.translate(dx,dx*dx/2120+off);e.rotate(Math.atan(dx/1060));e.scale(scale,text.length>8?.87:.94);e[kind](text[i],0,0);e.restore();left+=half*2}}
   e.restore()
  }
  // Keep gradients aligned with the glyphs as the name bends.
  e.fillStyle=prism?grad(-68,70,['#6eeaff','#fff','#e5acff','#fdffff','#fff38a','#f38337','#fff5bb']):gold||comet?metal(-82,106):grad(-65,75,['#fff','#fffcef',edge]);
  e.strokeStyle=dark;e.lineWidth=29;line('strokeText',12);
  e.strokeStyle=gold?'#b16b20':prism?'#774dbb':dark;e.lineWidth=23;line('strokeText',8);e.strokeStyle=edge;e.lineWidth=13;line('strokeText',1);e.strokeStyle=dark;e.lineWidth=8;line('strokeText',0);line('fillText',0);
  e.restore();
  if((gold||prism)&&hero.length<=3){
   for(const side of [-1,1]){const center=x+side*296;star(center,877,19,edge)}
  }
  const cy=script||comet?994:956;
  e.save();e.translate(x,cy);
  path('M-320 -32 H320 L289 0 L320 32 H-320 L-292 0Z',gold?'#eeb450':dark,edge,4);
  label(team,0,4,'italic 700 53px "Barlow Condensed"',493,gold?navy:'#fff9de',null,0,7);
  star(-266,0,16,gold?navy:edge);star(266,0,16,gold?navy:edge);
  e.restore();
  if(number){
   let nx=script||comet?697:x,ny=script||comet?1009:1024;
   e.beginPath();e.ellipse(nx,ny,64,43,0,0,7);e.fillStyle=dark;e.fill();e.strokeStyle=edge;e.lineWidth=5;e.stroke();
   label(number,nx,ny+5,'italic 700 75px "Barlow Condensed"',98,edge)
  }
 }
 e.restore()
}
const editions={"01-A": "Vintage ticket", "01-B": "Comet trail", "01-C": "Bubblegum pop", "01-D": "Sunset skyline", "01-E": "Gold deco", "01-F": "Prism burst", "02-A": "Sunset stitch", "02-B": "Teal lightning", "02-C": "Scrapbook collage", "02-D": "Signature series", "02-E": "Comic pop", "02-F": "Phoenix crystal", "03-A": "Royal tile", "03-B": "Ocean wave", "03-C": "Chalk tactics", "03-D": "Street festival", "03-E": "Lion trophy", "03-F": "Galaxy grid", "04-A": "Cosmic halo", "04-B": "Street mural", "04-C": "Ice crystal", "04-D": "Varsity letterman", "04-E": "Lightning comic", "04-F": "Crown gold", "05-A": "Stadium red", "05-B": "Chrome shards", "05-C": "Retro pennant", "05-D": "Playbook blueprint", "05-E": "Hero cape", "05-F": "Diamond ring", "06-A": "Northern wolf", "06-B": "Tartan crest", "06-C": "Net burst", "06-D": "Neon moon", "06-E": "Pencil sketch", "06-F": "Mountain sunset", "07-A": "Ice shatter", "07-B": "Maple vintage", "07-C": "Aurora lake", "07-D": "Ink speed", "07-E": "Goal light", "07-F": "Crystal net", "08-A": "Beach sunset", "08-B": "Electric net", "08-C": "Comic sunburst", "08-D": "Ribbon shine", "08-E": "Retro pennant", "08-F": "Black and gold", "09-A": "Star spotlight", "09-B": "Varsity crest", "09-C": "Sticker party", "09-D": "Retro megaphone", "09-E": "Aurora leap", "09-F": "Champion confetti", "10-A": "Saturn orbit", "10-B": "Motion study", "10-C": "Garden floral", "10-D": "Art deco medal", "10-E": "Violet bolt", "10-F": "Diamond sapphire", "11-A": "Pool lanes", "11-B": "Kraken crest", "11-C": "Waterline", "11-D": "Stopwatch orange", "11-E": "Koi wave", "11-F": "Splash foil", "12-A": "Clay court", "12-B": "Grass streak", "12-C": "Club garden", "12-D": "Night neon", "12-E": "Palm court", "12-F": "Racket shatter", "13-A": "Pine lake", "13-B": "Shot tracer", "13-C": "Heritage clubs", "13-D": "Green contour", "13-E": "Sand blast", "13-F": "Eagle gold", "14-A": "Speed red", "14-B": "Laurel wings", "14-C": "Motion blur", "14-D": "Cheetah street", "14-E": "Starting blocks", "14-F": "Holo finish", "15-A": "Stone bear", "15-B": "Mat rivalry", "15-C": "Champion belt", "15-D": "Gym banner", "15-E": "Green surge", "15-F": "Iron bear", "16-A": "Boombox neon", "16-B": "Gold record", "16-C": "Dance arcade", "16-D": "Street court", "16-E": "Disco ball", "16-F": "Sound wave", "17-A": "Ink dragon", "17-B": "Bamboo tiger", "17-C": "Power rays", "17-D": "Belt stitch", "17-E": "Temple mist", "17-F": "Phoenix fire", "18-A": "Autumn ride", "18-B": "Rosette royal", "18-C": "Wildflower", "18-D": "Moonlight jump", "18-E": "Show garden", "18-F": "Sapphire horseshoe", "19-A": "Aurora glide", "19-B": "Silver swan", "19-C": "Winter stamp", "19-D": "Gold spotlight", "19-E": "Ice prism", "19-F": "Watercolor melody", "20-A": "Viper neon", "20-B": "Sunset field", "20-C": "Comic dots", "20-D": "Playbook holo", "20-E": "Red rush", "20-F": "Crown graffiti"};
// Static facets behind the portrait and around the die-cut border.
function facets(ctx,a,border){
 const gold=/gold|champion|trophy|crown|royal|heritage|laurel|medal|deco|crest/i.test(editions[a.code]);
 const gem=/diamond|chrome|crystal|foil|shatter|prism|aurora|galaxy|cosmic|sapphire|holo/i.test(editions[a.code]);
 if(a.extra||(!gem&&!gold))return;
 ctx.save();
 const metal=ctx.createLinearGradient(25,25,740,1020);
 const colors=gold?['#fbb843','#ffefac','#b47630','#fffcc2','#dc9134','#fff2a0','#9e5811']:['#84efff','#dd94ff','#fffbc6','#5eedff','#f9b1ff','#f9feff','#ffba5d'];
 colors.forEach((c,k)=>metal.addColorStop(k/6,c));
 const rect=(d,w,col)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.strokeRect(d,d,825-2*d,1125-2*d)};
 if(gold){
  if(border){
   rect(14,30,'#101426');rect(12,6,metal);rect(25,2,metal);
   for(let x of [0,825])for(let y of [0,1125]){ctx.save();ctx.translate(x,y);ctx.scale(x?-1:1,y?-1:1);ctx.strokeStyle=metal;ctx.lineWidth=3;ctx.stroke(new Path2D('M12 152 L152 12 M22 97 L97 22 M39 78 L39 39 L78 39'));ctx.restore()}
  }else{
   ctx.globalAlpha=.84;ctx.strokeStyle=metal;for(let r of [305,311,326,343]){ctx.beginPath();ctx.arc(413,435,r,0,Math.PI*2);ctx.lineWidth=r===326?9:3;ctx.stroke()}
  }
 }else{
  let seed=487;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  if(border){
   const ring=new Path2D();ring.rect(0,0,825,1125);ring.moveTo(33,153);ring.lineTo(152,33);ring.lineTo(680,33);ring.lineTo(792,145);ring.lineTo(792,960);ring.lineTo(661,1092);ring.lineTo(170,1092);ring.lineTo(33,955);ring.closePath();ctx.clip(ring,'evenodd')
  }else{
   const mask=new Path2D();mask.rect(0,0,825,1125);mask.moveTo(655,423);mask.ellipse(412,423,243,295,0,0,Math.PI*2);ctx.clip(mask,'evenodd')
  }
  const shades=['#1b225d','#ec60c9','#4ce3fa','#ffe277','#6d32de','#317ade','#e7f9ff','#c896ff','#30debc','#ef7e67'];
  for(let y=-86;y<1200;y+=88)for(let x=-92;x<910;x+=92){
   let cx=x+12+68*rand(),cy=y+10+68*rand(),v=[[x,y],[x+92,y],[x+92,y+88],[x,y+88]];
   if(border&&cx>200&&cx<625&&cy>180&&cy<940)continue;
   for(let j=0;j<4;j++){
    let [x0,y0]=v[j],[x1,y1]=v[(j+1)%4];
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x0,y0);ctx.lineTo(x1,y1);ctx.closePath();
    const g=ctx.createLinearGradient(cx,cy,x0,y0);g.addColorStop(0,shades[Math.floor(rand()*10)]);g.addColorStop(1,shades[Math.floor(rand()*10)]);ctx.fillStyle=g;ctx.globalAlpha=border?.86:.19+.29*rand();ctx.fill();
    ctx.strokeStyle='#fff9';ctx.lineWidth=1.4;ctx.stroke()
   }
   if(rand()>.61){ctx.globalAlpha=.95;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(cx,cy-24);ctx.lineTo(cx+2,cy-2);ctx.lineTo(cx+20,cy);ctx.lineTo(cx+2,cy+2);ctx.lineTo(cx,cy+24);ctx.lineTo(cx-2,cy+2);ctx.lineTo(cx-20,cy);ctx.lineTo(cx-2,cy-2);ctx.fill()}
  }
  if(border){ctx.globalAlpha=1;rect(7,5,metal);rect(30,3,metal)}
 }
 ctx.restore()
}
function accent(e,a){
 if(!a.extra&&a.code.startsWith("04-")&&a.code!=="04-C")return;
 facets(e,a,false);
 const name=editions[a.code]||'';
 if(a.extra)return;
 if(a.code.startsWith('01-')){
   e.save();
   const key=a.code.slice(-1);
   const vignette=e.createRadialGradient(413,385,168,413,385,563);
   vignette.addColorStop(0,'#080e2400');vignette.addColorStop(.57,'#18082809');vignette.addColorStop(1,key==='C'?'#a5065126':'#030c2580');
   e.fillStyle=vignette;e.fillRect(0,0,825,1125);
   if(key==='B'||key==='F'){
    let seed=991;
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    e.globalCompositeOperation='screen';
    for(let i=0;i<180;i++){
     const x=rand()*825,y=rand()*815,r=rand()**5*5+1;
     e.fillStyle=key==='F'?'#ffffffad':'#ffb150d6';
     e.fillRect(x,y,r,r*.6);
     if(r>5){e.fillStyle='#fffbdab0';e.fillRect(x-r*1.7,y,r*4,1.7);e.fillRect(x,y-r*1.7,1.7,r*4)}
    }
   }
   e.restore();return
 }
 e.save();e.beginPath();e.rect(53,56,719,1013);e.clip();
 const foil=/gold|champion|trophy|crown|royal|heritage|laurel|medal|deco|crest/i.test(name),ice=/diamond|chrome|crystal|foil|ice|shatter|prism|aurora|galaxy|cosmic|sapphire|holo/i.test(name),electric=/bolt|neon|lightning|comic|speed|street|power|motion|splash|streak|electric|fire|burst/i.test(name);
 let seed=(parseInt(a.code)*1399+name.length);const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const path=(d,c,w=0)=>{const p=new Path2D(d);if(w){e.strokeStyle=c;e.lineWidth=w;e.stroke(p)}else{e.fillStyle=c;e.fill(p)}};
 const tint=foil?'#ffd585':a.line;
 if(foil){
  const gold=e.createLinearGradient(70,90,620,630);
  ['#b87822','#fff1af','#ce9742','#fff6ca','#ae7525'].forEach((c,k)=>gold.addColorStop(k/4,c));
  e.globalAlpha=.88;
  for(let k=0;k<3;k++){let r=300+k*18;e.beginPath();e.ellipse(412,477,r,359+k*18,0,0,Math.PI*2);e.strokeStyle=gold;e.lineWidth=k===1?8:2;e.stroke()}
  for(let k=0;k<48;k++){e.save();e.translate(412,477);e.scale(1,1.18);e.rotate(k*Math.PI/24);e.fillStyle=gold;e.fillRect(324,-1.5,k%3===0?22:10,3);e.restore()}
 }else if(ice){
  e.globalCompositeOperation='screen';e.globalAlpha=.48;
  for(let i=0;i<42;i++){const x=i%2===0?52:773,y=120+rand()*626,w=(i%2===0?1:-1)*(28+rand()*165),h=10+rand()*133;
   let g=e.createLinearGradient(x,y,x+w,y-h);g.addColorStop(0,['#90d9ff','#f29cff','#fff6ae',a.line][i%4]);g.addColorStop(1,'#ffffff00');
   path('M'+x+' '+y+' l'+w+' '+(-h)+' l'+(-w*.7)+' '+(h+14)+'Z',g)
  }
 }else if(electric){
  e.globalAlpha=.62;for(let k=0;k<24;k++){e.save();e.translate(412,490);e.rotate(k*Math.PI/12+.14);e.fillStyle=k%3?tint:a.ink1;e.beginPath();e.moveTo(165+rand()*145,0);e.lineTo(518,-rand()*26);e.lineTo(480,8);e.fill();e.restore()}
 }else{
  e.globalAlpha=.42;e.fillStyle=tint;
  for(let x=0;x<10;x++)for(let y=0;y<40;y++)for(const side of [1,-1]){e.beginPath();e.arc(412+side*(353-x*14),162+14*y+(x%2)*7,Math.max(.3,(10-x)*.45),0,7);e.fill()}
 }
 e.restore()
}
function trim(e,a){if(!a.extra&&a.code.startsWith("04-"))return;
 facets(e,a,true);
 if(a.extra||a.code.startsWith('01-'))return;
 const title=editions[a.code]||'';
 e.save();e.lineJoin='round';
 let g=e.createLinearGradient(40,130,755,810);
 const gold=/gold|royal|champion|trophy|crest|laurel|deco/i.test(title);
 [a.line,gold?'#ffe9a2':'#fff',gold?'#b87a24':a.ink2,a.line,gold?'#ffdf86':'#fff'].forEach((c,i)=>g.addColorStop(i/4,c));
 e.strokeStyle=g;e.fillStyle=g;e.lineWidth=4;
 for(const side of [1,-1]){
  e.save();if(side===-1){e.translate(825,0);e.scale(-1,1)}
  e.beginPath();e.moveTo(60,960);e.lineTo(60,1024);e.lineTo(99,1064);e.lineTo(224,1064);e.stroke();
  for(let n=0;n<3;n++){
   e.beginPath();e.moveTo(63+n*16,1036);e.lineTo(89+n*16,1062);e.lineTo(101+n*16,1062);e.lineTo(75+n*16,1036);e.fill()
  }e.restore()
 }
 e.restore()
}
// One extra treatment per source. Keep transparent pixels and original facial structure.
const editionsByPhoto=new WeakMap();
function portrait(src,mode){
 if(mode==='natural')return src;
 const base=ink(src);
 if(mode!=='press'&&mode!=='comic')return base;
 const stored=editionsByPhoto.get(src);
 if(stored?.mode===mode)return stored.image;
 const c=document.createElement('canvas'),w=c.width=base.width,h=c.height=base.height;
 try{
  const g=c.getContext('2d',{willReadFrequently:true});
  g.drawImage(base,0,0);
  const pixels=g.getImageData(0,0,w,h),d=pixels.data;
  const y=new Uint8Array(w*h);
  for(let j=0,i=0;j<y.length;j++,i+=4)y[j]=(54*d[i]+183*d[i+1]+19*d[i+2])>>8;
  const bold=mode==='comic',step=bold?32:23;
  const pitch=Math.max(4,Math.round(Math.max(w,h)/162)),delta=Math.max(1,Math.round(pitch/5));
  let seed=132;
  for(let row=delta;row<h-delta;row++){
   for(let col=delta,k=row*w+delta;col<w-delta;col++,k++){
    const j=k*4;
    if(!d[j+3])continue;
    const xp=k+delta,xm=k-delta,yp=k+w*delta,ym=k-w*delta;
    const mid=y[k],avg=(y[xp]+y[xm]+y[yp]+y[ym]+4*mid)/8;
    const edge=Math.abs(y[xp]-y[xm])+Math.abs(y[yp]-y[ym]);
    const tone=avg+(mid-avg)*.68;
    const block=step*Math.round(tone/step);
    const inked=Math.max(0,Math.min(1,(edge-26)/100))*(bold?.63:.42);
    seed=(seed*16807)%2147483647;
    const grain=(seed/2147483647-.5)*(bold?8:6);
    const dx=((col+(Math.floor(row/pitch)%2)*pitch*.5)%pitch)/pitch-.5,dy=(row%pitch)/pitch-.5;
    const dot=dx*dx+dy*dy<Math.max(0,.159-tone*.00082)?bold?27:9:0;
    const contrast=bold?1.075:1.035;
    const tone2=(tone-122)*contrast+122+(block-tone)*(bold?.68:.46)+grain-dot;
    const hi=tone/255;
    const sat=bold?1.22:1.12;
    const factor=1-inked;
    const rim=bold?0:Math.min(26,Math.max(0,(y[xm]-y[xp])*.19))*(1-hi);
    d[j]=factor*(tone2+(d[j]-mid)*sat+hi*8+rim)+inked*10;
    d[j+1]=factor*(tone2+(d[j+1]-mid)*sat+hi*2+rim*.62)+inked*19;
    d[j+2]=factor*(tone2+(d[j+2]-mid)*sat+(bold?9:6)-hi*17)+inked*40;
   }
  }
  g.putImageData(pixels,0,0);
  editionsByPhoto.set(src,{image:c,mode});return c
 }catch{return base}
}

window.cardFinish={ink,portrait,draw,accent,trim}
})();
window.cardFinish.profile=(g,team,player,rows,portrait,memories=false)=>{
 g.save();
 const paper='#fdf3da',ink='#102038',rust='#aa2f1c',center=412.5;
 const wash=g.createLinearGradient(0,0,825,1125);
 ['#f1d7a5','#fff8e5','#fae5bc'].forEach((c,i)=>wash.addColorStop(i/2,c));
 g.fillStyle=wash;g.fillRect(0,0,825,1125);
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const text=(s,x,y,font,w,color,align='center',spacing=0)=>{g.font=font;g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;if('letterSpacing'in g)g.letterSpacing=spacing+'px';g.fillText(s,x,y,w)};
 const title=size=>'900 '+size+'px "Big Shoulders Display"',small=size=>'700 '+size+'px "Barlow Condensed"';
 g.strokeStyle=ink;g.lineWidth=5;g.strokeRect(21,21,783,1083);g.lineWidth=2;g.strokeRect(32,32,761,1061);
 box(35,35,755,88,ink);
 text(memories?'SEASON JOURNAL':'PLAYER PROFILE',center,81,small(46),604,paper,'center',7);
 for(let x of [82,743])text('★',x,80,'bold 38px Arial',46,'#f8c96c');
 text((player.name.trim()||'Your player').toUpperCase(),center,201,title(108),685,rust);
 box(56,272,713,4,ink);
 const radius=memories?147:rows.length>3?153:191,cy=308+radius;
 for(let sign of [-1,1]){
  for(let k=0;k<6;k++){
   let w=(310-radius)+k*7;box(sign<0?65:760-w,cy-35+14*k,w,4,rust)
  }
 }
 g.fillStyle=paper;g.beginPath();g.arc(center,cy,radius+12,0,Math.PI*2);g.fill();g.strokeStyle=ink;g.lineWidth=5;g.stroke();
 portrait(center,cy,radius);
 const top=cy+radius+34;
 if(memories){
  text('A MOMENT TO REMEMBER',center,top+36,small(42),665,rust,'center',3);
  for(let k=0;k<3;k++)box(78,top+126+90*k,669,2,'#998970');
 }else{
  const h=Math.min(105,(994-top)/Math.max(rows.length,1)),y=top+(994-top-rows.length*h)/2;
  rows.forEach(([label,value],i)=>{
   const py=y+i*h;
   if(i%2===0)box(58,py,709,h,'#95622213');
   box(58,py,709,2,'#98744488');
   text(label.toUpperCase(),82,py+h/2+2,small(35),194,rust,'left',2);
   text(String(value),742,py+h/2+2,small(44),456,ink,'right')
  });box(58,y+rows.length*h,709,2,'#98744488')
 }
 box(35,1010,755,81,rust);text('STADIUMKID',76,1055,title(48),330,paper,'left',3);
 text(team.total>1?'CARD '+String(team.serial||1).padStart(2,'0')+' / '+team.total:'★',746,1055,small(38),305,paper,'right',2);
 g.restore()
};

(()=>{
 let fabric,ready;
 const load=()=>ready??=(async()=>{
   const img=new Image();img.src='/show/jersey.webp';
   try{await img.decode();fabric=img}catch{ready=null}
 })();
 function jersey(g,team,kid){
  g.save();g.fillStyle='#07132b';g.fillRect(0,0,825,1125);
  if(fabric)g.drawImage(fabric,0,0,825,1125);
  const name=kid.name.trim().toUpperCase()||'ALL STAR';
  const number=String(kid.number||'').trim()||name.split(/\s+/u).map(x=>[...x][0]).slice(0,2).join('');
  const season=String(kid.season||team.season||'').trim();
  const club=team.name.trim().toUpperCase()||'STADIUMKID';
  function band(y,h,colors){
   const fill=g.createLinearGradient(0,y,0,y+h);colors.forEach((x,i)=>fill.addColorStop(i/(colors.length-1),x));return fill
  }
  const foil=()=>band(30,1065,['#fff5cb','#ce8141','#ffda86','#ffeac1','#8c4f1a','#fff4a8','#e09c43']);
  g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';
  function thread(text,size,limit,depth){
    g.font='900 '+size+'px "Big Shoulders Display"';
    const scale=Math.min(1,limit/Math.max(1,g.measureText(text).width));
    g.save();g.scale(scale,1);g.lineWidth=depth+4;g.strokeStyle='#050b16';g.shadowColor='#000';g.shadowOffsetY=6*g.getTransform().d;g.shadowBlur=12*g.getTransform().d;g.strokeText(text,0,4);g.shadowColor='transparent';
    g.strokeStyle='#ffd88c';g.lineWidth=depth;g.strokeText(text,0,0);
    g.strokeStyle='#bd2c21';g.lineWidth=depth*.82;g.strokeText(text,0,0);
    g.strokeStyle='#16223c';g.lineWidth=depth*.41;g.strokeText(text,0,0);
    g.fillStyle=band(-size*.44,size*.85,['#ecce87','#fffadd','#f7deb1','#fff8df','#e0bd84']);g.fillText(text,0,0);
    g.setLineDash([depth*.16,depth*.11]);g.strokeStyle='#481c1880';g.lineWidth=Math.max(1,depth*.052);g.strokeText(text,0,0);
    g.restore()
  }
  g.save();g.translate(412.5,311);
  const chars=Array.from(name),size=140;
  g.font='900 '+size+'px "Big Shoulders Display"';
  let widths=chars.map(c=>g.measureText(c).width+10),total=widths.reduce((a,b)=>a+b,0);
  const scale=Math.min(1.25,676/total);
  let left=-total*scale/2;
  if(chars.length>14||/[^A-Z0-9 .'-]/.test(name)){
    thread(name,135,662,10)
  }else for(let j=0;j<chars.length;j++){
    let dx=left+widths[j]*scale/2;
    g.save();g.translate(dx,dx*dx/2210);g.rotate(Math.atan(dx/1105));g.scale(scale,Math.min(1,scale+.3));thread(chars[j],size,300,9);g.restore();
    left+=widths[j]*scale
  }
  g.restore();
  g.save();g.translate(412.5,652);thread(number,540,611,33);g.restore();
  if(fabric){g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.14;g.drawImage(fabric,0,0,825,1125);g.restore()}
  g.save();g.translate(412.5,984);
  g.fillStyle='#08152a';g.strokeStyle='#e1b573';g.lineWidth=4;
  g.beginPath();g.roundRect(-296,-55,592,110,9);g.fill();g.stroke();
  g.strokeStyle='#ffe49b';g.setLineDash([4,4]);g.lineWidth=1.5;g.strokeRect(-288,-47,576,94);
  g.font='italic 700 45px "Barlow Condensed"';g.fillStyle='#fff4d5';g.fillText(club,0,-14,510);
  g.font='800 21px Figtree';g.fillStyle='#f3c687';if('letterSpacing' in g)g.letterSpacing='3px';g.fillText(['STADIUMKID',season].filter(Boolean).join('  /  '),0,25,516);g.restore();
  g.strokeStyle=foil();g.lineWidth=6;g.strokeRect(41,41,743,1043);g.lineWidth=1.5;g.strokeRect(51,51,723,1023);g.restore()
 }
 window.specialFront={load,jersey};
})();
;(()=>{
 function grade(ctx,kind){
  const copy=document.createElement('canvas');copy.width=ctx.canvas.width;copy.height=ctx.canvas.height;
  const layer=copy.getContext('2d');layer.drawImage(ctx.canvas,0,0);
  layer.globalCompositeOperation='color';layer.fillStyle=kind==='signature'?'#111928':'#284354';layer.fillRect(0,0,copy.width,copy.height);
  layer.globalCompositeOperation='screen';
  const key=layer.createLinearGradient(0,0,copy.width,copy.height);key.addColorStop(0,kind==='signature'?'#e1984960':'#20c3ff65');key.addColorStop(.5,'#0000');key.addColorStop(1,'#0000');layer.fillStyle=key;layer.fillRect(0,0,copy.width,copy.height);
  ctx.save();ctx.resetTransform();ctx.drawImage(copy,0,0);ctx.restore();copy.width=0
 }
 function signature(g,a,person,name,team,num,sign){
  grade(g,'signature');g.save();
  const fade=g.createLinearGradient(0,498,0,1100);fade.addColorStop(0,'#03091100');fade.addColorStop(.62,'#030911e0');fade.addColorStop(1,'#030911');
  g.fillStyle=fade;g.fillRect(0,498,825,627);
  const gold=g.createLinearGradient(72,0,742,0);
  ['#b87b35','#ffe59d','#fff7ce','#d28f3a','#ffeca1','#f2c362'].forEach((c,i)=>gold.addColorStop(i/5,c));
  g.strokeStyle=gold;g.lineWidth=7;g.strokeRect(41,41,743,1043);g.lineWidth=1.5;g.strokeRect(51,51,723,1023);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#0a0f18';g.fillRect(202,40,421,65);
  g.fillStyle=gold;g.font='800 25px Figtree';if('letterSpacing'in g)g.letterSpacing='5px';g.fillText('SIGNATURE SERIES',412,75,395);
  if('letterSpacing'in g)g.letterSpacing='0px';
  if(person.signature?.length)sign(g,{...a,edge:'#0b0e17'},person,105,702,615,187);
  else{
   g.save();g.translate(412,794);g.rotate(-.105);g.shadowColor='#000';g.shadowBlur=8;g.font='400 138px Yellowtail';g.fillText(name,0,0,635);
   g.beginPath();g.moveTo(-195,61);g.quadraticCurveTo(-20,35,237,66);g.quadraticCurveTo(10,52,-195,67);g.fill();g.restore()
  }
  g.fillRect(93,917,639,2);g.font='900 65px "Big Shoulders Display"';g.fillText(name.toUpperCase(),412,969,617);
  g.fillStyle='#fff4d5';g.font='700 26px Figtree';if('letterSpacing'in g)g.letterSpacing='4px';g.fillText([team,num&&'#'+num].filter(Boolean).join('  /  '),412,1031,619);
  g.restore()
 }
 window.specialFront.signature=signature;
 window.specialFront.grade=grade;
})();
(()=>{
const painted=new WeakMap(),original=window.cardFinish.portrait;
window.cardFinish.portrait=function(src,mode){
 if(mode!=='poster')return original(src,mode);
 if(painted.has(src))return painted.get(src);
 const input=window.cardFinish.ink(src),w=input.width,h=input.height;
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d',{willReadFrequently:true});
 try{
 g.drawImage(input,0,0);
 const img=g.getImageData(0,0,w,h),a=img.data,y=new Uint8Array(w*h);
 for(let i=0;i<y.length;i++){const k=i*4;y[i]=(a[k]*54+a[k+1]*183+a[k+2]*19)>>8}
 const gap=Math.max(1,Math.round(Math.max(w,h)/450)),v=gap*w;
 const dirs=[gap,v,v+gap,v-gap],palette=[[11,21,47],[31,45,79],[70,76,104],[112,105,115],[168,137,116],[218,174,129],[251,213,157],[255,237,201],[255,250,231]];
 let seed=31415;
 for(let row=gap*2;row<h-gap*2;row++){
  for(let x=gap*2,i=w*row+x;x<w-gap*2;x++,i++){
   const k=4*i;if(!a[k+3])continue;
   const mid=y[i],dx=y[i+gap]-y[i-gap],dy=y[i+v]-y[i-v];
   let dir=gap,best=1e5;
   for(let j=0;j<4;j++){
    const d=dirs[j],score=Math.abs(y[i+d]-mid)+Math.abs(y[i-d]-mid)+.45*(Math.abs(y[i+d*2]-mid)+Math.abs(y[i-d*2]-mid));
    if(score<best){best=score;dir=d}
   }
   const smooth=(mid*2+2*(y[i-dir]+y[i+dir])+y[i-2*dir]+y[i+2*dir])/8;
   seed=seed*16807%2147483647;
   const grain=seed/2147483647-.5,level=Math.min(8,Math.max(0,((smooth*.69+mid*.31-120)*1.08+120+grain*7)/32));
   const idx=Math.round(level),pigment=palette[idx],tone=idx*32*.65+level*32*.35;
   const edge=Math.min(.64,Math.max(0,(Math.abs(dx)+Math.abs(dy)-40)/235));
   const lit=Math.min(1,Math.max(0,(-dx-dy-38)/160));
   const rim=a[k-8*gap+3]<80||a[k-8*v+3]<80;
   for(let ch=0;ch<3;ch++){
    const ink=(tone+(a[k+ch]-mid)*1.26)*.63+pigment[ch]*.37+grain*9;
    const shadowed=ink*(1-edge)+palette[0][ch]*edge;
    a[k+ch]=shadowed+lit*(ch===0?57:ch===1?37:14)+(rim?(ch===0?87:ch===1?55:20):0)
   }
  }
 }
 g.putImageData(img,0,0);painted.set(src,c);return c
 }catch{return original(src,'press')}
};
})();(()=>{
const painted=new WeakMap(),original=window.cardFinish.portrait;
window.cardFinish.portrait=function(src,mode){
 if(mode!=='poster')return original(src,mode);
 if(painted.has(src))return painted.get(src);
 const input=window.cardFinish.ink(src),w=input.width,h=input.height;
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d',{willReadFrequently:true});
 try{
 g.drawImage(input,0,0);
 const img=g.getImageData(0,0,w,h),a=img.data,y=new Uint8Array(w*h);
 for(let i=0;i<y.length;i++){const k=i*4;y[i]=(a[k]*54+a[k+1]*183+a[k+2]*19)>>8}
 const gap=Math.max(1,Math.round(Math.max(w,h)/450)),v=gap*w;
 const dirs=[gap,v,v+gap,v-gap],palette=[[11,21,47],[31,45,79],[69,71,93],[145,87,81],[190,127,90],[236,165,103],[251,213,157],[255,237,201],[255,250,231]];
 let seed=31415;
 for(let row=gap*2;row<h-gap*2;row++){
  for(let x=gap*2,i=w*row+x;x<w-gap*2;x++,i++){
   const k=4*i;if(!a[k+3])continue;
   const mid=y[i],dx=y[i+gap]-y[i-gap],dy=y[i+v]-y[i-v];
   let dir=gap,best=1e5;
   for(let j=0;j<4;j++){
    const d=dirs[j],score=Math.abs(y[i+d]-mid)+Math.abs(y[i-d]-mid)+.45*(Math.abs(y[i+d*2]-mid)+Math.abs(y[i-d*2]-mid));
    if(score<best){best=score;dir=d}
   }
   const smooth=(mid*2+2*(y[i-dir]+y[i+dir])+y[i-2*dir]+y[i+2*dir])/8;
   seed=seed*16807%2147483647;
   const grain=seed/2147483647-.5,level=Math.min(8,Math.max(0,((smooth*.69+mid*.31-120)*1.14+120+grain*7)/32));
   const idx=Math.round(level),pigment=palette[idx],tone=idx*32*.82+level*32*.18;
   const edge=Math.min(.64,Math.max(0,(Math.abs(dx)+Math.abs(dy)-54)/245));
   const lit=Math.min(1,Math.max(0,(-dx-dy-38)/160));
   const rim=a[k-8*gap+3]<80||a[k-8*v+3]<80;
   for(let ch=0;ch<3;ch++){
    const ink=(tone+(a[k+ch]-mid)*1.45)*.61+pigment[ch]*.39+grain*9;
    const shadowed=(ink+(ch===0?10:ch===1?2:-4))*(1-edge)+palette[0][ch]*edge;
    a[k+ch]=shadowed+lit*(ch===0?57:ch===1?37:14)+(rim?(ch===0?87:ch===1?55:20):0)
   }
  }
 }
 g.putImageData(img,0,0);painted.set(src,c);return c
 }catch{return original(src,'press')}
};
})();

// Directional ink and reflected stadium lights. Retain the player's exact silhouette.
(()=>{
 const cache=new WeakMap();
 window.cardFinish.light=(source,design,mode)=>{
  if(mode==='natural'||!source.width)return source;
  let code=design.code,prev=cache.get(source);
  if(prev?.code===code)return prev.canvas;
  let canvas=document.createElement('canvas'),w=canvas.width=source.width,h=canvas.height=source.height;
  let g=canvas.getContext('2d',{willReadFrequently:true});
  g.drawImage(source,0,0);
  let im=g.getImageData(0,0,w,h),p=im.data;
  let tint=({A:[255,189,95],B:[255,157,64],C:[255,135,210],D:[63,222,255],E:[255,194,63],F:[82,214,255]})[code.slice(-1)]||[255,211,135];
  const s=Math.max(1,Math.round(Math.max(w,h)/260)),row=w*4,step=s*4;
  for(let y=s;y<h-s;y++)for(let x=s,k=row*y+step;x<w-s;x++,k+=4){
   if(!p[k+3])continue;
   let left=(255-p[k-step+3])/255,right=(255-p[k+step+3])/255,top=(255-p[k-s*row+3])/255;
   let glow=Math.min(.87,(left+top)*.67+right*.38);
   let shine=Math.max(0,1-x/w*1.7-y/h*.55)*.085;
   let lum=(p[k]*54+p[k+1]*183+p[k+2]*19)/65280;
   let dark=(1-lum)**2,highlight=lum*lum;
   for(let c=0;c<3;c++){
    let v=p[k+c],edge=left>right?tint[c]:[255,213,137][c];
    let base=mode==='press'?(v-122)*1.13+122+dark*[6,5,10][c]+highlight*[11,3,-11][c]+(v-lum*255)*.14:v;
    p[k+c]=base+(255-base)*Math.min(1,(glow*edge+shine*tint[c])/255)
   }
  }
  g.putImageData(im,0,0);cache.set(source,{code,canvas});return canvas
 };
})();
// Court editions use the same coordinates on an on-screen sample and a full-resolution proof.
(()=>{
const ink='#110d21',cream='#fff4ce',pink='#ff0084';
const finishes={
 A:['#ffffcc','#ffb420','#fff96d','#ffad07','#bd3906','#ffc238'],
 B:['#fffced','#f0ddcc'],C:['#efffff','#7affff','#ade0ff','#ffffff','#52aee1','#ec9fff','#ffefb1','#87ecff'],
 D:['#481657','#2f0a4b'],E:['#ff9e00','#fff12d','#ffd21e'],F:['#fff3bf','#ffce58','#fffcc8','#b56813','#ffe580','#965014','#fff3a4']
};
const grad=(g,x,y,X,Y,colors)=>{
 const a=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
};
function shape(g,path,fill,line,w){
 const p=new Path2D(path);if(fill){g.fillStyle=fill;g.fill(p)}if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(p)}
}
let stock;
function varsity(g){
 if(!stock){
  stock=document.createElement('canvas');stock.width=825;stock.height=1125;
  const c=stock.getContext('2d');
  c.fillStyle=grad(c,0,0,620,975,['#fcdfa9','#fff4dd','#f2d79b','#fff1c4']);c.fillRect(0,0,825,1125);
  let seed=501;const next=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<108000;i++){
   const x=next()*825,y=next()*1125;
   c.fillStyle=next()>.55?'#87441829':'#ffffff66';c.fillRect(x,y,next()*4,2)
  }
  c.lineJoin='round';
  for(let side of [0,1]){
   c.save();if(side){c.translate(825,0);c.scale(-1,1)}
   shape(c,'M246 900 Q48 590 196 289',null,'#95621c',7);
   for(let j=0;j<9;j++){
    let y=344+56*j,x=145+.00094*(y-557)**2;
    for(let sign of [-1,1]){
     c.save();c.translate(x,y);c.rotate((y-557)*.002+sign*.66);
     shape(c,'M0 0 Q-31 -35 0 -81 Q23 -44 0 0Z',grad(c,-15,0,15,0,['#bc7a1a','#ffdf78','#ab6312']),'#9c5b10',2);
     shape(c,'M0 0 L0 -61',null,'#af7015',1.7);c.restore()
    }
   }
   c.restore()
  }
  c.lineWidth=14;c.strokeStyle='#532460';c.strokeRect(47,47,731,1031);
  c.setLineDash([6,5]);c.lineWidth=2;c.strokeStyle='#ffeaa9';c.strokeRect(47,47,731,1031)
 }
 g.drawImage(stock,0,0)
}
window.cardFinish.courtLight=(g,a)=>{
 let v=a.code[3];g.save();
 if(v==='D'){varsity(g);g.restore();return}
 const c={A:'#ff6804',B:'#ff0089',C:'#55e6ff',D:'#ffdd89',E:'#66aaff',F:'#ffb428'}[v];
 const halo=g.createRadialGradient(415,333,105,415,333,462);
 halo.addColorStop(0,c+'04');halo.addColorStop(.53,c+'3a');halo.addColorStop(1,'#0b061200');
 g.fillStyle=halo;g.fillRect(0,0,825,875);
 if(v==='A'){
  g.translate(425,350);g.rotate(-.26);g.globalCompositeOperation='screen';
  for(let r of [264,271,284]){
   g.strokeStyle=r===271?'#ffea91':'#ff5200';g.shadowBlur=28*g.getTransform().a;g.shadowColor='#ff4d00';g.lineWidth=r===271?6:3;
   g.beginPath();g.arc(0,0,r,0,7);g.stroke()
  }
 }
 if(v==='E'){
  for(let k of [0,1]){
   g.save();if(k){g.translate(825,0);g.scale(-1,1)}
   shape(g,'M 0 135 L 190 380 L 108 350 L 237 575 L 0 278 L 88 315 Z','#ffda02','#080918',9);
   shape(g,'M 0 188 L 161 349 L 97 321 L 139 408 Z','#fffeb5');
   shape(g,'M 0 496 L 134 650 L 79 636 L 183 750 L 0 645 Z','#fff31f',ink,7);g.restore()
  }
 }
 if(v==='A'||v==='C'||v==='F'){
  let seed=147;const next=()=>((seed=seed*16807%2147483647)/2147483647);
  g.globalCompositeOperation='screen';
  for(let i=0;i<230;i++){
   const x=next()*856-422,y=next()*925-400,r=next()**6*4+.8;
   const px=v==='A'?x:x+410,py=v==='A'?y:y+414;
   g.fillStyle=i%5?c+'99':'#ffffff';g.fillRect(px,py,r,r);
   if(r>4.52){g.fillStyle='#fff7ca';g.fillRect(px-13,py+1,30,2);g.fillRect(px+1,py-9,2,23)}
  }
 }
 g.restore()
};
window.cardFinish.court=(g,a,name,team,num)=>{
 const v=a.code[3],comic=v==='E',street=v==='B',college=v==='D',foil=v==='C'||v==='F',fire=v==='A';
 const edge={A:'#ff8d00',B:pink,C:'#a0f7ff',D:'#c88924',E:'#ffffff',F:'#ebbb54'}[v];
 const font=college||v==='F'?'900 139px Cinzel':street?'400 158px "Permanent Marker"':comic?'400 189px Bangers':fire?'italic 700 178px "Barlow Condensed"':'900 165px "Big Shoulders Display"';
 const label=(txt,x,y,face,fill,limit,outline,width)=>{
  g.font=face;if(outline){g.lineWidth=width;g.strokeStyle=outline;g.strokeText(txt,x,y,limit)}
  g.fillStyle=fill;g.fillText(txt,x,y,limit)
 };
 g.save();g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';
 if(college){g.fillStyle=grad(g,0,812,0,975,['#ffebc400','#ffebc4']);g.fillRect(0,812,825,313)}
 if(!college){
  const shade=grad(g,0,671,0,1069,['#09021400','#0b0312a0','#0d0414dd']);g.fillStyle=shade;g.fillRect(0,671,825,454);
 }
 if(street||comic){
  g.save();g.translate(410,853);g.rotate(comic?-.128:-.09);
  shape(g,'M-430 -51 L-355 -71 L-381 -86 L-88 -72 L-69 -95 L2 -78 L246 -95 L216 -75 L425 -94 L378 -54 L401 -22 L386 24 L414 51 L244 65 L252 77 L-283 90 L-262 65 L-430 92 L-388 37 Z',street?'#17101a':'#080c20',street?pink:'#ffffff',9);
  g.restore()
 }else if(!college){
  const metal=grad(g,45,805,788,912,finishes[v]);
  shape(g,'M29 799 Q413 679 796 799 L756 884 L795 971 Q592 914 535 939 L412 1052 L294 939 Q183 927 29 971 L65 882 Z',v==='F'?'#160d09':fire?'#310a2a':'#06142a',metal,13);
  shape(g,'M59 816 Q410 703 766 816 M63 940 Q410 824 762 940',null,metal,3);
 }
 g.save();g.translate(412.5,college?187:844);if(street||comic)g.rotate(comic?-.124:-.095);
 const word=name.toUpperCase();g.font=font;g.fontKerning='none';
 const max=college?506:602;
 const w=g.measureText(word).width;
 const size=Math.min(1,max/Math.max(1,w));g.scale(size,Math.max(.62,Math.sqrt(size)));
 const colors=grad(g,-22,-71,21,74,finishes[v]);
 const arc=college?35:street||comic?0:27;
 const place=(kind,style,line,off)=>{
  g[kind==='strokeText'?'strokeStyle':'fillStyle']=style;g.lineWidth=line;
  if(!arc){g[kind](word,0,off);return}
  let x=-w/2;
  for(const ch of Array.from(word)){
   let width=g.measureText(ch).width,mid=x+width/2,t=mid*size/max*2;
   g.save();g.translate(mid,off+arc*t*t);g.rotate(t*.16);g[kind](ch,0,0);g.restore();x+=width
  }
 };
 place('strokeText',college?'#632e0f':ink,23,10);
 place('strokeText',college?'#e6a631':street?ink:edge,17,1);
 place('strokeText',college?'#fff4c5':ink,10,0);
 place('fillText',colors,1,0);g.restore();
 const y=num?955:984;
 g.save();g.translate(412,y);if(street||comic)g.rotate(-.057);
 const dx=num&&(comic||street)?-87:0;
 g.translate(dx,0);
 shape(g,'M-266 43 L-235 -18 Q0 -55 236 -18 L269 43 Q0 9 -266 43 Z',college?'#32104e':street?pink:'#0d1022',college?'#dda84e':street?'#17101a':edge,6);
 g.letterSpacing='4px';
 label(team,0,1,'italic 700 43px "Barlow Condensed"',street?ink:'#fff8e1',425);
 g.restore();
 if(num){
  const block=street||comic;
  const x=block?639:412,y=block?982:1027;
  label(num,x,y,'italic 700 91px "Barlow Condensed"',college?'#431366':grad(g,x,y-32,x,y+33,finishes[v]),block?132:177,college?'#ffecaf':ink,13)
 }
 if(foil||fire){
  g.save();g.globalCompositeOperation='screen';
  for(const [x,y] of [[95,801],[668,769],[549,918],[187,950]]){
   const flare=g.createRadialGradient(x,y,0,x,y,35);flare.addColorStop(0,'#ffffff');flare.addColorStop(.13,edge);flare.addColorStop(1,edge+'00');g.fillStyle=flare;g.fillRect(x-35,y-35,70,70);
   g.fillStyle='#ffffffeb';g.fillRect(x-19,y-1,38,2);g.fillRect(x-1,y-12,2,24)
  }g.restore()
 }
 g.restore()
};
})();
;(()=>{
 const seal=new Image(),word=new Image();
 seal.src='/brand/gold-lights-icon.svg';word.src='/brand/StadiumKid-Wordmark-Cream.svg';
 let available=false;
 window.cardFinish.brandReady=Promise.all([seal.decode(),word.decode()]).then(()=>available=true).catch(()=>false);
 window.cardFinish.brand=(g,style)=>{
  if(!available)return false;
  const x=style.logo==='r'?693:style.logo==='c'?412:132;
  g.save();g.translate(x,107);if(style.code==='04-D'&&!style.extra){g.translate(-20,-8);g.scale(.78,.78)};g.shadowColor='#09102a';g.shadowBlur=6*g.getTransform().a;
  g.fillStyle='#09132bdc';g.beginPath();g.moveTo(-60,-23);g.lineTo(-38,-26);g.lineTo(0,-48);g.lineTo(38,-26);g.lineTo(60,-23);g.lineTo(64,30);g.lineTo(0,42);g.lineTo(-64,30);g.closePath();g.fill();
  g.shadowBlur=0;g.drawImage(seal,-30,-47,60,60);g.drawImage(word,-55,-1,110,35);g.restore();return true
 }
})();
// Each sport has six assigned finishes in gallery order, independent of the order chosen for a pack.
;(()=>{
const looks={
 2:'WXPSXI',3:'HWTXHI',5:'SIRTXH',6:'HRIXPW',7:'IRIXST',8:'WTXIRH',
 9:'SRPWIX',10:'ITWHXI',11:'THWSPI',12:'RSHTWI',13:'WTHSXH',14:'SHSXTI',
 15:'HSHRXI',16:'XHPSIW',17:'PHSRTX',18:'RHWSPI',
 19:'IWRHIS',20:'XRIWTS'
};
const style=a=>looks[Number(a.code.slice(0,2))]?.[a.code.charCodeAt(3)-65];
const colors=(g,x,y,X,Y,pal)=>{
 const grad=g.createLinearGradient(x,y,X,Y);pal.forEach((c,i)=>grad.addColorStop(i/(pal.length-1),c));return grad
};
function path(g,d,b,c,t=3){
 const p=new Path2D(d);if(b){g.fillStyle=b;g.fill(p)}if(c){g.strokeStyle=c;g.lineWidth=t;g.stroke(p)}
}
const bright=c=>{
 const n=parseInt(c.slice(1),16);return ((n>>16)*.25+((n>>8)&255)*.6+(n&255)*.15)>143
};
const palette={
 H:['#fff2cb','#e4992c','#fff3a6','#fffbec','#b1671a','#ffcd5c','#ffecbc'],
 I:['#ddfeff','#a1b8ff','#70fcff','#fffcff','#fcb5fa','#ffe688','#b5f8ff']
};
const fonts={H:'900 129px Cinzel',I:'900 162px "Big Shoulders Display"',R:'900 140px "Big Shoulders Display"',P:'400 132px "Permanent Marker"',W:'400 145px Yellowtail',T:'italic 700 141px "Barlow Condensed"',X:'400 166px Bangers',S:'900 160px "Big Shoulders Display"'};
window.cardFinish.edition=(g,a,name,team,num)=>{
 const t=style(a);if(!t)return;
 const shadow=bright(a.edge)?'#11152b':a.edge,deep=bright(a.fill)?shadow:a.fill;
 const rim=bright(a.line)?a.line:bright(a.ink1)?a.ink1:'#ffe09a';
 const paper=bright(a.ink1)?a.ink1:'#fff9e7';
 const metal=colors(g,65,897,737,800,palette[t]||[rim,'#ffffff',a.ink2,rim]);
 const base=colors(g,0,730,0,1100,[deep,shadow,'#0c1020']);
 g.save();g.lineJoin='round';g.lineCap='round';g.textAlign='center';g.textBaseline='middle';
 g.fillStyle=colors(g,0,655,0,1125,['#05112900',shadow+'85',shadow+'e0']);g.fillRect(0,655,825,470);
 let seed=Number(a.code.slice(0,2))*81+a.code.charCodeAt(3);const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 if(t==='H'||t==='R'){
  path(g,'M30 802 L103 813 L64 921 L20 951 L47 879Z M795 802 L722 813 L761 921 L805 951 L778 879Z',shadow,metal,7);
  path(g,'M60 786 Q412 674 765 786 L757 950 Q412 869 68 950Z',base,metal,11);
  path(g,'M72 797 Q412 691 753 797 M80 936 Q412 855 745 936',null,metal,t==='R'?5:2);
  if(t==='R'){g.setLineDash([7,7]);path(g,'M87 805 Q412 714 738 805 M90 922 Q412 838 735 922',null,rim,2);g.setLineDash([])}
 }else if(t==='I'){
  path(g,'M0 804 L161 773 L198 749 L627 749 L662 773 L825 804 L755 870 L819 948 L588 912 L412 945 L237 912 L6 948 L70 870Z',base,metal,8);
  for(let i=0;i<2;i++){g.save();if(i){g.translate(825,0);g.scale(-1,1)}
   for(let j=0;j<13;j++){
    const x=rand()*95,y=715+rand()*270;path(g,'M'+x+' '+y+'l'+(rand()*47+5)+' -67 l17 92Z',colors(g,x,y-55,x+40,y+12,['#f6ffffbf','#52faff4a','#e293ff85']),'#fff9',1.6)
   }g.restore()}
 }else if(t==='P'||t==='W'){
  g.save();g.translate(410,837);g.rotate(-.06);
  for(let i=0;i<85;i++){
   const y=rand()*172-86,size=291+rand()*136;
   g.fillStyle=i<18?rim:deep;g.fillRect(-size,y,size*2,rand()*15+3)
  }
  g.restore()
 }else if(t==='X'){
  path(g,'M0 813 L119 776 L71 710 L200 762 L419 732 L547 754 L741 690 L702 752 L825 749 L773 831 L822 893 L664 894 L684 937 L530 904 L247 953 L155 931 L39 973 L84 886Z',deep,rim,8);
  g.save();g.globalAlpha=.19;g.fillStyle=rim;
  for(let y=0;y<8;y++)for(let x=0;x<42;x++){g.beginPath();g.arc(93+x*15,801+y*13-x,3,0,7);g.fill()}g.restore()
 }else if(t==='S'){
  path(g,'M8 797 L185 781 L232 742 H593 L641 781 L817 797 L790 931 L548 915 L412 961 L277 915 L35 931Z',base,metal,8);
  for(const side of [0,1]){g.save();if(side){g.translate(825,0);g.scale(-1,1)}
   for(let k=0;k<3;k++){g.fillStyle=rim;g.fillRect(10,820+k*20,65-k*8,10)}g.restore()}
 }else{
  path(g,'M0 813 L135 813 L168 777 L788 724 L742 886 L71 947Z',base,rim,6);
  for(let i=0;i<15;i++){g.fillStyle=rim;g.fillRect(100+i*41,951-i*3.6,2,i%3?6:12)}
 }
 const raw=t==='W'?name:name.toUpperCase(),tilt={T:-.071,P:-.064,W:-.064,X:-.082}[t]||0;
 g.save();g.translate(412.5,t==='H'||t==='R'?823:840);g.rotate(tilt);
 g.font=fonts[t];g.fontKerning='none';
 const w=g.measureText(raw).width,max=t==='W'||t==='P'?579:t==='S'?610:622;
 const scale=Math.min(1,max/Math.max(w,1));
 g.scale(scale,Math.max(.61,Math.sqrt(scale)));
 const bend=t==='H'||t==='R'?31:0;
 const type=(method,paint,width,offset)=>{
  g[method==='fillText'?'fillStyle':'strokeStyle']=paint;g.lineWidth=width;
  if(!bend||/[^a-zA-Z0-9 .'-]/.test(raw)){g[method](raw,0,offset);return}
  let left=-w/2;for(const letter of raw){
   const size=g.measureText(letter).width,x=left+size/2,r=x*scale*2/max;
   g.save();g.translate(x,offset+bend*r*r);g.rotate(r*.155);g[method](letter,0,0);g.restore();left+=size
  }
 };
 const face=colors(g,0,-62,0,60,palette[t]||((t==='W'||t==='P')?[paper,'#fff4ce']:t==='X'?['#fffac7','#ffe636','#ff941e']:[paper,'#ffffff',rim]));
 type('strokeText','#080b1d',19,9);type('strokeText',t==='W'?a.ink2:metal,t==='W'?11:15,1);
 type('strokeText',shadow,t==='W'?8:10,0);type('fillText',face,1,0);g.restore();
 const crest=t==='H'||t==='R'||t==='I';
 const y=crest?971:981;
 const detail=num&&!crest?team+'   /   '+num:team;
 g.font='700 43px "Barlow Condensed"';g.letterSpacing='4px';
 const half=Math.max(151,Math.min(306,g.measureText(detail).width*.5+41));
 g.save();g.translate(412.5,y);
 path(g,'M-'+half+' 0 l25 -32 H'+(half-25)+' l25 32 l-25 32 H-'+(half-25)+'Z',crest?shadow:rim,crest?metal:shadow,5);
 g.fillStyle=crest?'#fffbed':'#091327';g.fillText(detail,0,0,half*2-68);g.restore();
 if(num&&crest){g.font='italic 700 67px "Barlow Condensed"';g.lineWidth=10;g.strokeStyle=shadow;g.fillStyle=t==='R'?paper:metal;g.strokeText(num,412,1035,167);g.fillText(num,412,1035,167)}
 if(t==='H'||t==='I'){
  for(const [x,y] of [[137,767],[626,757],[524,911]]){
   g.fillStyle=colors(g,x-25,y,x+24,y,['#ffffff00','#fff','#ffffff00']);g.fillRect(x-27,y,54,3);g.fillStyle='#fff';g.fillRect(x,y-9,2,20)
  }
 }
 g.restore()
};
})();
