window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],pl=$('[data-player]'),t=$('[data-tempo]'),chap=$$('[data-chapter]');
 function chapter(){const v=+t.value;chap.forEach((b,i)=>b.setAttribute('aria-pressed',v>=+b.dataset.chapter&&(!chap[i+1]||v<+chap[i+1].dataset.chapter)));t.style.setProperty('--pos',v/120*100+'%')}
 chap.forEach(b=>b.addEventListener('click',()=>{t.value=b.dataset.chapter;t.dispatchEvent(new Event('input',{bubbles:true}));chapter()}));t.addEventListener('input',chapter);$$('[data-salto]').forEach(b=>b.addEventListener('click',chapter));chapter();
 function state(){const p=pl.classList.contains('pausado');$('[data-state]').textContent=p?'Pausado':'No ar';$('[data-action]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',state);$$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 const S=JSON.parse($('[data-dash]').dataset.dash);let period='hoje',mode='jump';
 function draw(){const s=S[period].s;let i=mode==='jump'?1:0;for(let j=i+1;j<s.length;j++)if(mode==='jump'?s[j]-s[j-1]>s[i]-s[i-1]:s[j]>s[i])i=j;
 const p=j=>[j*300/(s.length-1),92-s[j]/90*86], [x,y]=p(i);$('[data-pin]').setAttribute('cx',x);$('[data-pin]').setAttribute('cy',y);$('[data-guide]').setAttribute('d','M'+x+' '+y+'V92');
 $('[data-highlight]').setAttribute('d',mode==='jump'?'M'+p(i-1).join(' ')+'L'+x+' '+y:'M'+Math.max(0,x-7)+' '+y+'H'+Math.min(300,x+7));
 $('[data-headline]').textContent=mode==='jump'?'O maior avanço: +'+(s[i]-s[i-1])+' pontos.':'O pico do período: '+s[i]+'.';
 $('[data-explain]').textContent=mode==='jump'?'Da amostra '+i+' à '+(i+1)+', o índice passa de '+s[i-1]+' para '+s[i]+'.':'A amostra '+(i+1)+' de '+s.length+' tem o maior índice relativo.';
 $('[data-pin]').dataset.index=String(i);$$('[data-note]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.note===mode));
 }
 $$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{period=b.dataset.serie;draw()}));$$('[data-note]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.note;draw()}));draw();
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
