window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],t=$('[data-tempo]'),pl=$('[data-player]');
 function time(){const v=+t.value;$('[data-pct]').style.width=(v/120*100)+'%';$('[data-restante]').textContent=120-v}
 t.addEventListener('input',time);$$('[data-salto]').forEach(b=>b.addEventListener('click',time));time();
 function state(){const p=pl.classList.contains('pausado');$('[data-estado]').textContent=p?'Pausado':'Ao vivo';$('[data-action]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',state);$$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 const btns=$$('[data-city]'),cells=$$('[data-city-cell]'),waffle=$('[data-waffle]');let selected=null;
 function filter(k){selected=k;btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.city===k));cells.forEach(c=>c.classList.toggle('dim',!!k&&c.dataset.cityCell!==k));const btn=btns.find(b=>b.dataset.city===k),n=btn?btn.querySelector('span').textContent:'Todas as cidades',v=k?cells.filter(c=>c.dataset.cityCell===k).length:cells.length;$('[data-city-label]').textContent=n;$('[data-city-value]').textContent=v+'%';waffle.setAttribute('aria-label',k?n+': '+v+' de 100 células':'100 células: São Paulo 38%, Recife 21%, Florianópolis 14%, demais cidades 27%')}
 btns.forEach(b=>b.addEventListener('click',()=>filter(selected===b.dataset.city?null:b.dataset.city)));$('[data-city-reset]').addEventListener('click',()=>filter(null));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
