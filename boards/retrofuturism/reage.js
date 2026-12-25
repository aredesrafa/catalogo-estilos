window.reage=(raiz,calmo,casa)=>{
 const $=q=>raiz.querySelector(q),$$=q=>[...raiz.querySelectorAll(q)];
 const pl=$('[data-player]'),t=$('[data-tempo]'),front=$('[data-sat-frente]'),back=$('[data-sat-atras]');
 const cos=Math.cos,sin=Math.sin,twopi=Math.PI*2,incl=-.35;
 // Uma órbita circular inclinada, projetada na página por uma rotação plana.
 // O sinal da coordenada em profundidade decide se o planeta oculta a sonda.
 function pos(f){const a=Math.PI-twopi*f,x=173*cos(a),y=57*sin(a),z=sin(a);return [240+x*cos(incl)-y*sin(incl),128+x*sin(incl)+y*cos(incl),z]}
 function caminho(a,b){
  if(b-a<.000001)return '';
  return Array.from({length:Math.max(2,Math.ceil((b-a)*96)+1)},(_,i)=>i).map((i,_,l)=>{const [x,y]=pos(a+(b-a)*i/(l.length-1));return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)}).join(' ');
 }
 $('[data-orbita-frente]').setAttribute('d',caminho(0,.5));
 $('[data-orbita-atras]').setAttribute('d',caminho(.5,1));
 let current=+t.value/120,frame=0;
 function render(f){
  current=f;
  const [x,y,z]=pos(f),tr='translate('+x.toFixed(2)+' '+y.toFixed(2)+')';
  front.setAttribute('transform',tr);back.setAttribute('transform',tr);
  front.toggleAttribute('hidden',z<-.00001);back.toggleAttribute('hidden',z>=-.00001);
  $('[data-arco]').setAttribute('d',caminho(0,Math.min(.5,f)));
  $('[data-arco-atras]').setAttribute('d',f>.5?caminho(.5,f):'');
  $('[data-orbita]').dataset.lado=z<-.00001?'atras':'frente';
 }
 function update(){
  const value=+t.value,f=value/120,start=current,t0=performance.now();
  $('[data-graus]').textContent=Math.round(f*360)+'°';
  $$('[data-minuto]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.minuto)===value));
  cancelAnimationFrame(frame);
  const step=now=>{const k=calmo?1:Math.min(1,Math.max(0,(now-t0)/320));render(start+(f-start)*(1-(1-k)**3));if(k<1)frame=requestAnimationFrame(step)};
  step(performance.now());
 }
 render(current);update();
 t.addEventListener('input',update);
 $$('[data-salto]').forEach(b=>b.addEventListener('click',update));
 $$('[data-minuto]').forEach(b=>b.addEventListener('click',()=>{t.value=b.dataset.minuto;t.dispatchEvent(new Event('input',{bubbles:true}))}));
 function status(){const p=pl.classList.contains('pausado');$('[data-estado]').textContent=p?'PAUSADO':'NO AR';$('[data-action]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',status);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();status();if(pl.scrollIntoView)pl.scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'})}));
 // Registro perfurado representa a última amostra da série, em escala de 0 a 90.
 const series=JSON.parse($('[data-dash]').dataset.dash);
 function punch(k){const data=series[k].s,n=Math.round(data[data.length-1]/90*40);$$('[data-furo]').forEach((el,i)=>el.classList.toggle('ac',i<n));$('[data-perfurado]').textContent=n+' / 40'}
 punch('hoje');$$('[data-serie]').forEach(b=>b.addEventListener('click',()=>punch(b.dataset.serie)));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{const p=$('[data-parte="'+b.dataset.pagina+'"]');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})}));
};
