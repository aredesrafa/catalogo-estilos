window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],pl=$('[data-player]'),t=$('[data-tempo]');
 // A junta de cada célula delimita dez minutos reais da escala de 120.
 function tramo(){
  const v=+t.value,n=Math.min(11,Math.floor(v/10));
  $$('[data-bloco]').forEach((b,i)=>{b.classList.toggle('done',i<n);b.setAttribute('aria-pressed',i===n)});
  $('[data-bloco-atual]').textContent='TRAMO '+String(n+1).padStart(2,'0')+' / 12';
  $('[data-restante]').textContent=(120-v)+' MIN RESTANTES';
 }
 tramo();t.addEventListener('input',tramo);
 $$('[data-salto]').forEach(b=>b.addEventListener('click',tramo));
 $$('[data-bloco]').forEach(b=>b.addEventListener('click',()=>{t.value=b.dataset.bloco;t.dispatchEvent(new Event('input',{bubbles:true}))}));
 function estado(){const p=pl.classList.contains('pausado');$('[data-estado]').textContent=p?'PAUSADO':'NO AR';$('[data-action]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',estado);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();estado();if(pl.scrollIntoView)pl.scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'})}));
 // A tabela e a curva compartilham exatamente a mesma fonte de dados.
 const series=JSON.parse($('[data-dash]').dataset.dash);
 function dados(k){$$('[data-amostra]').forEach(c=>c.textContent=series[k].s[+c.dataset.amostra])}
 dados('hoje');$$('[data-serie]').forEach(b=>b.addEventListener('click',()=>dados(b.dataset.serie)));
 $$('[data-modo]').forEach(b=>b.addEventListener('click',()=>{$$('[data-modo]').forEach(o=>o.setAttribute('aria-pressed',o===b));$$('[data-vista]').forEach(v=>v.hidden=v.dataset.vista!==b.dataset.modo)}));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{const p=$('[data-parte="'+b.dataset.pagina+'"]');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})}));
};
