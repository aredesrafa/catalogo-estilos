window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],t=$('[data-tempo]'),pl=$('[data-player]'),caps=$$('[data-onda]');
 function tempo(){let v=+t.value;const near=Math.round(v/20)*20;caps.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.onda===near));$('[data-restante]').textContent=120-v}
 t.addEventListener('input',tempo);$$('[data-salto]').forEach(b=>b.addEventListener('click',tempo));caps.forEach(b=>b.addEventListener('click',()=>{t.value=b.dataset.onda;t.dispatchEvent(new Event('input',{bubbles:true}))}));tempo();
 function state(){const p=pl.classList.contains('pausado');$('[data-estado]').textContent=p?'Pausado':'No ar';$('[data-action]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',state);$$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 const series=JSON.parse($('[data-dash]').dataset.dash),bars=$$('[data-bar]'),range=$('[data-inspect]'),chart=$('.cl-data-bars');let current='hoje';
 function inspect(){const n=+range.value,v=series[current].s[n];bars.forEach((b,i)=>{b.style.setProperty('--v',100*series[current].s[i]/90+'%');b.classList.toggle('selected',i===n)});$('[data-sample]').textContent=v+' / 90';$('[data-index]').textContent=n+1;range.setAttribute('aria-valuetext','Amostra '+(n+1)+', índice '+v)}
 range.addEventListener('input',inspect);chart.addEventListener('pointerdown',e=>{const r=chart.getBoundingClientRect();if(r.width){range.value=Math.max(0,Math.min(13,Math.floor((e.clientX-r.left)/r.width*14)));inspect()}});$$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.serie;inspect()}));inspect();
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
