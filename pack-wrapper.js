class PackWrapper extends HTMLElement{
 static get observedAttributes(){return ['player','number']}
 connectedCallback(){
  if(!this.hasAttribute("player"))return;
  if(!this.shadowRoot){
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`<style>
:host{display:block;aspect-ratio:2/3;filter:drop-shadow(1px 9px 9px #05010955)}
svg{display:block;width:100%;height:100%;clip-path:polygon(11% 1.7%,89% 1.7%,89% 8%,87.7% 14%,87.7% 85%,89% 93%,89% 98%,11% 98%,11% 93%,12.4% 85%,12.4% 14%,11% 8%)}
</style><svg aria-hidden="true" viewBox="0 0 1024 1536" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="metal" x1="0" x2="0.5" y1="0" y2="1"><stop stop-color="#ffeaac"/><stop offset=".23" stop-color="#d79946"/><stop offset=".45" stop-color="#fff1b4"/><stop offset=".7" stop-color="#c78a48"/><stop offset="1" stop-color="#f6cb77"/></linearGradient></defs>
<image href="/show/wrapper.webp" width="1024" height="1536"/>
<rect x="232" y="792" width="560" height="111" rx="14" fill="#ffeed6" stroke="#bd914f" stroke-width="5"/>
<text id="word" x="512" y="870" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" letter-spacing="4" fill="#410e1c"></text>
<text id="num" text-anchor="middle" x="512" y="1215" fill="url(#metal)" stroke="#fff0c7" stroke-width="4" paint-order="stroke" font-family="Impact,Arial,sans-serif" font-weight="900" font-size="358"></text></svg>`;
  }
  this.update();
 }
 attributeChangedCallback(){if(this.shadowRoot)this.update();else if(this.isConnected)this.connectedCallback()}
 update(){
  const name=(this.getAttribute('player')||'').trim().toUpperCase()||'ALL STAR',n=(this.getAttribute('number')||'').trim()||'★';
  const word=this.shadowRoot.querySelector('#word'),num=this.shadowRoot.querySelector('#num');
  word.textContent=name;num.textContent=n;
  for(const [el,max,size] of [[word,508,70],[num,545,358]]){
    el.setAttribute('font-size',size);el.removeAttribute('textLength');
    if(el.getComputedTextLength()>max){el.setAttribute('lengthAdjust','spacingAndGlyphs');el.setAttribute('textLength',max)}
  }
  this.setAttribute('role','img');this.setAttribute('aria-label','Wrapper concept for '+name+(n==='★'?'':', number '+n));
 }
}
customElements.define('pack-wrapper',PackWrapper);
