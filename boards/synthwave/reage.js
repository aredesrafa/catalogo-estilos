window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],pl=$('[data-player]'),stage=$('[data-light-stage]'),t=$('[data-tempo]'),stripes=$$('[data-stripe]');
 if(typeof FontFace!=='undefined'&&document.fonts)for(const f of $$('[data-local-font]')){const family=f.dataset.localFont,weight=f.dataset.weight;if(![...document.fonts].some(x=>x.family.replace(/["']/g,"")===family&&x.weight===weight)){const face=new FontFace(family,'url(data:font/ttf;base64,'+f.dataset.font+')',{weight});document.fonts.add(face);face.load().catch(()=>{})}}
 let level=2,phase=0;
 const draw=()=>{const v=+t.value,offset=(v/15+phase)%1;stripes.forEach((p,i)=>{const z=((i+offset)/8)%1,y=145+89*z*z;p.setAttribute('d','M0 '+y.toFixed(2)+'H480');p.setAttribute('opacity',(.18+.72*z).toFixed(2))});const y=145+89*(v/120)**1.18;$('[data-scanpath]').setAttribute('d','M0 '+y.toFixed(2)+'H480')};
 const intensity=n=>{level=n;stage.dataset.level=String(n);$$('[data-light]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.light===n));draw()};
 $$('[data-light]').forEach(b=>b.addEventListener('click',()=>intensity(+b.dataset.light)));
 function time(){const v=+t.value;$('[data-remaining]').textContent=120-v;$$('[data-seg]').forEach((b,i)=>b.style.setProperty('--fill',Math.max(0,Math.min(1,v/5-i))*100+'%'));draw()}
 t.addEventListener('input',time);$$('[data-salto]').forEach(b=>b.addEventListener('click',time));time();
 let visible=true,frame=0,last=0;
 if(!calmo&&typeof IntersectionObserver!=='undefined'){
  const obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!frame){last=0;frame=requestAnimationFrame(tick)}else if(!visible&&frame){cancelAnimationFrame(frame);frame=0}});
  function tick(now){frame=0;if(!stage.isConnected){obs.disconnect();return}if(!visible)return;if(!pl.classList.contains('pausado')&&!document.hidden){if(last)phase=(phase+Math.min(60,now-last)*[0,.00018,.00033,.00065][level])%1;draw()}last=now;frame=requestAnimationFrame(tick)}
  obs.observe(stage);
 }
 function state(){const p=pl.classList.contains('pausado');$('[data-state]').textContent=p?'Pausado':'No ar';$('[data-action]').textContent=p?'Ouvir':'Pausar'}
 $('[data-tocar]').addEventListener('click',state);$$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 const S=JSON.parse($('[data-dash]').dataset.dash),ins=$('[data-inspect]');let period='hoje';
 function sample(){const s=S[period].s,i=+ins.value,v=s[i],x=i*300/13,y=92-v/90*86;$('[data-sample]').textContent=v+' / 90';$('[data-scan]').setAttribute('d','M'+x+' 0V96');$('[data-point]').setAttribute('cx',x);$('[data-point]').setAttribute('cy',y);ins.setAttribute('aria-valuetext','Amostra '+(i+1)+', índice '+v)}
 ins.addEventListener('input',sample);$$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{period=b.dataset.serie;sample()}));sample();$('.sw-chart svg').addEventListener('pointerdown',e=>{const r=e.currentTarget.getBoundingClientRect();if(r.width){ins.value=Math.max(0,Math.min(13,Math.round((e.clientX-r.left)/r.width*13)));sample()}});
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
