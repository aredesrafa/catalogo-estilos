window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],pl=$('[data-player]'),t=$('[data-tempo]');
 // O único ponto da escala representa a mesma grandeza que os algarismos.
 function tempo(){
  const v=+t.value,m=(23*60+v)%1440;
  $('[data-horas]').textContent=String(Math.floor(m/60)).padStart(2,'0');
  $('[data-minutos]').textContent=String(m%60).padStart(2,'0');
  $('[data-restante]').textContent=120-v;$$('[data-minuto]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.minuto)===v));
 }
 tempo();t.addEventListener('input',tempo);$$('[data-salto]').forEach(b=>b.addEventListener('click',tempo));
 $$('[data-minuto]').forEach(b=>b.addEventListener('click',()=>{t.value=b.dataset.minuto;t.dispatchEvent(new Event('input',{bubbles:true}))}));
 const status=()=>{$('[data-estado]').textContent=pl.classList.contains('pausado')?'Pausado':'No ar'};
 $('[data-tocar]').addEventListener('click',status);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();status();if(pl.scrollIntoView)pl.scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'})}));
 const chart=$('.m-chart svg'),series=JSON.parse($('[data-dash]').dataset.dash),a=$('[data-audindice]'),dot=$('[data-amostra]'),line=$('[data-linha]'),vertical=$('[data-traco]');
 let active='hoje';
 // Lê as coordenadas do traçado realmente desenhado. O ponto se mantém
 // sobre ele inclusive durante a interpolação comum entre duas séries.
 function point(){
  const i=+a.value,coords=(line.getAttribute('d').match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),v=series[active].s[i];
  const x=coords[i*2],y=coords[i*2+1];
  if(!Number.isFinite(x)||!Number.isFinite(y))return;
  dot.setAttribute('cx',x);dot.setAttribute('cy',y);vertical.setAttribute('d','M'+x+' '+y+'V92');
  $('[data-amostra-valor]').textContent=v+' / 90';
  a.setAttribute('aria-valuetext','Amostra '+(i+1)+' de 14, índice '+v+' de 90');
 }
 new MutationObserver(point).observe(line,{attributes:true,attributeFilter:['d']});
 a.addEventListener('input',point);point();
 // A curva também é um alvo de seleção direta; o slider nativo é a alternativa no teclado.
 chart.addEventListener('pointerdown',e=>{const r=chart.getBoundingClientRect();if(r.width){a.value=Math.min(13,Math.max(0,Math.round((e.clientX-r.left)/r.width*13)));point()}});
 $$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.serie;point()}));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{const p=$('[data-parte="'+b.dataset.pagina+'"]');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})}));
};
