/* Espectro simulado, não um analisador de áudio. Picos fixos, sintonia e volume do estado real do demo. */
window.reage=(raiz,calmo)=>{
 const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
 const pl=q('[data-player]'),freq=q('[data-sint]',pl),vol=q('[data-vol]',pl),bars=qq('[data-bin]',pl),meter=qq('.meter i',pl);
 const presets=qq('[data-est-f]',pl),stations=presets.map(b=>({f:+b.dataset.estF,n:b.querySelector('b').textContent}));
 const marker=q('[data-marker]',pl),needle=q('[data-needle]',pl),lock=q('[data-lock]',pl),sig=q('[data-strength]',pl),station=q('[data-est]',pl),mus=q('[data-mus]',pl);
 let frame=0,alive=true;const emit=(el,t)=>el.dispatchEvent(new Event(t,{bubbles:true}));
 const closest=()=>stations.reduce((p,c)=>Math.abs(c.f-+freq.value)<Math.abs(p.f-+freq.value)?c:p);
 function render(t=0){
  const f=+freq.value,nearest=closest(),d=Math.abs(nearest.f-f),on=!pl.classList.contains('pausado'),locked=d<=.15&&on;
  const strength=on?Math.min(99,Math.round(9+90*Math.exp(-d*d/.45))):0;
  pl.classList.toggle('locked',locked);lock.textContent=!on?'RECEPTOR PAUSADO':locked?'SINAL TRAVADO':'BUSCANDO SINAL';sig.textContent=strength+'%';
  station.textContent=locked?nearest.n:'Sintonia livre';mus.textContent=!on?'Recepção pausada':locked&&Math.abs(f-105.8)<.15?'Clair de lune, Claude Debussy':locked?'Programação da estação':'Entre estações · nenhum programa';
  marker.setAttribute('transform','translate('+((f-88)/20*320).toFixed(2)+' 0)');
  needle.style.transform='rotate('+(-150+(f-88)/20*300).toFixed(2)+'deg)';
  meter.forEach((e,i)=>e.classList.toggle('on',(i+1)*100/7<=strength+4));
  presets.forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(+b.dataset.estF-f)<.055)));
  const amp=(+vol.value+2)/12;
  bars.forEach((b,i)=>{const x=88+(i+.5)/80*20;
    const peaks=stations.reduce((sum,s)=>sum+Math.exp(-Math.pow((x-s.f)/.35,2))*45,0);
    const tuned=26*Math.exp(-Math.pow((x-f)/.45,2));
    const noise=5+3*Math.sin(i*2.1+(calmo?0:t*.0015))+3*Math.cos(i*.94+(calmo?0:t*.002));
    const h=on?Math.min(97,Math.max(2,(noise+peaks+tuned)*amp)):2;
    b.setAttribute('y',(99-h).toFixed(2));b.setAttribute('height',h.toFixed(2));
  });
 }
 for(const e of [freq,vol])e.addEventListener('input',()=>render());
 q('[data-tocar]',pl).addEventListener('click',()=>render());
 presets.forEach(b=>b.addEventListener('click',()=>{freq.value=b.dataset.estF;emit(freq,'input')}));
 render();
 if(!calmo&&typeof requestAnimationFrame==='function'){
   let last=0;const tick=t=>{if(!raiz.host?.isConnected){alive=false;return}if(t-last>90){render(t);last=t}if(alive)frame=requestAnimationFrame(tick)};
   frame=requestAnimationFrame(tick);
 }
 // A navegação do site-exemplo funciona dentro do board; não abre páginas ou transmite áudio.
 qq('[data-site-listen]').forEach(b=>b.addEventListener('click',()=>{
   if(pl.classList.contains('pausado'))q('[data-tocar]',pl).click();
   freq.value='105.8';emit(freq,'input');
   pl.scrollIntoView?.({behavior:calmo?'instant':'smooth',block:'center'});
   q('[data-tocar]',pl).focus({preventScroll:true});
 }));
 qq('[data-site-nav]').forEach(b=>b.addEventListener('click',()=>{
   const target=b.dataset.siteNav==='contato'?q('.ct'):q('[data-site-part="'+b.dataset.siteNav+'"]');
   target?.scrollIntoView?.({behavior:calmo?'instant':'smooth',block:'start'});
   if(b.dataset.siteNav==='contato')q('#ct-nome').focus({preventScroll:true});
 }));
};
