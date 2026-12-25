window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],board=$('.neumorphic'),pl=$('[data-player]'),t=$('[data-tempo]'),light=$('[data-light]');
 const fmt=v=>String(v).padStart(2,'0');
 function tempo(){const v=+t.value,m=(23*60+v)%1440,a=v/120*Math.PI*2;$('[data-clock]').textContent=fmt(Math.floor(m/60))+':'+fmt(m%60);$('[data-restante]').textContent=120-v;$('[data-ring]').setAttribute('stroke-dasharray',v+' 120');$('[data-ring-dot]').setAttribute('cx',140+114*Math.sin(a));$('[data-ring-dot]').setAttribute('cy',140-114*Math.cos(a))}
 t.addEventListener('input',tempo);$$('[data-salto]').forEach(b=>b.addEventListener('click',tempo));tempo();
 const dial=$('[data-dial]'),svg=dial.querySelector('svg');let moving=false;
 function pos(e){const r=svg.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(!r.width)return;let a=Math.atan2(x,-y);if(a<0)a+=Math.PI*2;t.value=Math.round(a/(Math.PI*2)*120);t.dispatchEvent(new Event('input',{bubbles:true}))}
 svg.addEventListener('pointerdown',e=>{const r=svg.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);if(d<r.width*.29)return;moving=true;svg.setPointerCapture?.(e.pointerId);pos(e)});
 svg.addEventListener('pointermove',e=>{if(moving)pos(e)});['pointerup','pointercancel','lostpointercapture'].forEach(k=>svg.addEventListener(k,()=>moving=false));
 function estado(){$('[data-estado]').textContent=pl.classList.contains('pausado')?'Pausado':'No ar'}$('[data-tocar]').addEventListener('click',estado);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();estado();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 function ilumina(){const deg=+light.value,a=deg*Math.PI/180,x=Math.cos(a),y=Math.sin(a);for(const [k,v] of Object.entries({dx:x*8,dy:y*8,lx:-x*8,ly:-y*8,sx:x*4,sy:y*4,slx:-x*4,sly:-y*4}))board.style.setProperty('--'+k,v.toFixed(2)+'px');$('[data-light-value]').textContent=deg+'°';$('[data-light-needle]').style.transform='rotate('+(deg-90)+'deg)';light.setAttribute('aria-valuetext',deg+' graus')}
 light.addEventListener('input',ilumina);$('[data-reset-light]').addEventListener('click',()=>{light.value=45;ilumina()});ilumina();
 const series=JSON.parse($('[data-dash]').dataset.dash),i=$('[data-inspect]'),line=$('[data-linha]');let k='hoje';
 function sample(){const n=+i.value,p=(line.getAttribute('d').match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),x=p[n*2],y=p[n*2+1];if(!Number.isFinite(x)||!Number.isFinite(y))return;$('[data-dot]').setAttribute('cx',x);$('[data-dot]').setAttribute('cy',y);$('[data-guide]').setAttribute('d','M'+x+' '+y+'V92');$('[data-sample]').textContent=series[k].s[n]+' / 90';$('[data-index]').textContent=n+1;i.setAttribute('aria-valuetext','Amostra '+(n+1)+', índice '+series[k].s[n])}
 new MutationObserver(sample).observe(line,{attributes:true,attributeFilter:['d']});i.addEventListener('input',sample);$$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{k=b.dataset.serie;sample()}));sample();
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
