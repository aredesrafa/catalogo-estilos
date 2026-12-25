window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],t=$('[data-tempo]'),pl=$('[data-player]');
 function tempo(){const v=+t.value;$('[data-restante]').textContent=120-v;$$('[data-wave]').forEach((b,i)=>b.classList.toggle('passed',i<Math.round(v/120*28)))}
 t.addEventListener('input',tempo);$$('[data-salto]').forEach(b=>b.addEventListener('click',tempo));tempo();
 function status(){const p=pl.classList.contains('pausado');$('[data-estado]').textContent=p?'PAUSA':'AO VIVO';$('[data-play-text]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',status);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();status();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 const msg=$('#ct-msg'),consent=$('.nb-check input');
 function preview(){const v=msg.value.trim();$('[data-mic-count]').textContent=msg.value.length+' caracteres';$('[data-mic-state]').textContent=consent.checked?'Leitura autorizada':'Mensagem privada';$('[data-mic-preview]').textContent=consent.checked?(v||'Escreva sua mensagem.'):'Sua mensagem não aparece na leitura pública.'}
 msg.addEventListener('input',preview);consent.addEventListener('change',preview);preview();
 const series=JSON.parse($('[data-dash]').dataset.dash),bars=$$('[data-bar]');let current='hoje',idx=13;
 function update(){const s=series[current].s,v=s[idx],d=idx?v-s[idx-1]:0;bars.forEach((b,i)=>{b.style.setProperty('--v',(s[i]/90*100)+'%');b.setAttribute('aria-pressed',i===idx);b.setAttribute('aria-label','Amostra '+(i+1)+', índice '+s[i]+' de 90')});$('[data-sample-name]').textContent='AMOSTRA '+String(idx+1).padStart(2,'0')+' / 14';$('[data-sample-value]').textContent=v;$('[data-sample-delta]').textContent=idx?(d>0?'+':'')+d+' vs. anterior':'Primeira amostra'}
 bars.forEach((b,i)=>{b.addEventListener('click',()=>{idx=i;update()});b.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();idx=Math.max(0,Math.min(13,i+(e.key==='ArrowRight'?1:-1)));bars[idx].focus();update()}})});
 $$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.serie;update()}));update();
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
