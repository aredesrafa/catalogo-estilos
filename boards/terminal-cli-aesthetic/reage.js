window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)],pl=$('[data-player]'),t=$('[data-tempo]'),log=$('[data-log]'),inp=$('[data-command]');
 if(typeof FontFace!=='undefined'&&document.fonts)for(const f of $$('[data-font-family]')){const family=f.dataset.fontFamily,weight=f.dataset.weight;if(![...document.fonts].some(x=>x.family.replace(/["']/g,'')===family&&x.weight===weight)){const face=new FontFace(family,'url(data:font/ttf;base64,'+f.dataset.font+')',{weight});document.fonts.add(face);face.load().catch(()=>{})}}
 function time(){const v=+t.value;$('[data-remaining]').textContent=120-v;$$('[data-tick]').forEach((b,i)=>b.dataset.lit=v>=5*(i+1)?'1':'0')}
 t.addEventListener('input',time);$$('[data-salto]').forEach(b=>b.addEventListener('click',time));time();
 function state(){const p=pl.classList.contains('pausado');$('[data-state]').textContent=p?'PAUSADO':'NO AR';$('[data-action]').textContent=p?'TOCAR':'PAUSAR'}
 $('[data-tocar]').addEventListener('click',state);$$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();pl.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'center'})}));
 const history=[];let cursor=0,draft='';
 function append(text,kind){const line=document.createElement('p');if(kind)line.className=kind;line.textContent=text;log.append(line);while(log.children.length>16)log.firstElementChild.remove();log.scrollTop=log.scrollHeight}
 function run(raw){const command=raw.trim().slice(0,80).toLowerCase();if(!command)return;history.push(command);if(history.length>24)history.shift();cursor=history.length;draft='';inp.value='';
  if(command==='limpar'){log.replaceChildren();append('[ OK ] tela limpa','cli-dim');return}
  append('$ '+command,'cli-prompt');
  if(command==='ajuda')append('ajuda · status · tocar · pausar · ir 0..120 · limpar','cli-dim');
  else if(command==='status')append('[ OK ] '+$('[data-agora]').textContent+' / '+$('[data-state]').textContent+' / 105.8 FM');
  else if(command==='pausar'||command==='tocar'){const paused=pl.classList.contains('pausado');if((command==='pausar'&&!paused)||(command==='tocar'&&paused))$('[data-tocar]').click();append('[ OK ] '+$('[data-state]').textContent)}
  else if(/^ir\s+\d{1,3}$/.test(command)){const n=Number(command.split(/\s+/)[1]);if(n<=120){t.value=n;t.dispatchEvent(new Event('input',{bubbles:true}));append('[ OK ] posição '+$('[data-agora]').textContent)}else append('[ ERRO ] use um minuto de 0 a 120','cli-dim')}
  else append('[ ERRO ] comando desconhecido. Digite ajuda.','cli-dim')
 }
 $('[data-command-form]').addEventListener('submit',e=>{e.preventDefault();run(inp.value)});$$('[data-cmd]').forEach(b=>b.addEventListener('click',()=>{run(b.dataset.cmd);inp.focus()}));
 inp.addEventListener('keydown',e=>{if(e.key!=='ArrowUp'&&e.key!=='ArrowDown')return;e.preventDefault();if(!history.length)return;if(e.key==='ArrowUp'){if(cursor===history.length)draft=inp.value;cursor=Math.max(0,cursor-1)}else cursor=Math.min(history.length,cursor+1);inp.value=cursor===history.length?draft:history[cursor]});
 const S=JSON.parse($('[data-dash]').dataset.dash),ins=$('[data-inspect]');let period='hoje';function sample(){const data=S[period].s,i=+ins.value,v=data[i];$('[data-sample]').textContent=v+' / 90';$$('[data-column]').forEach((col,k)=>{col.dataset.active=k===i?'1':'0';[...col.children].forEach((cell,j)=>cell.dataset.on=j<Math.round(data[k]/10)?'1':'0')});ins.setAttribute('aria-valuetext','Amostra '+(i+1)+', índice '+v)}
 ins.addEventListener('input',sample);$$('[data-serie]').forEach(b=>b.addEventListener('click',()=>{period=b.dataset.serie;$('[data-dash-command]').textContent='audiencia --'+period;sample()}));sample();$$('[data-column]').forEach(c=>c.addEventListener('pointerdown',()=>{ins.value=c.dataset.column;sample()}));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{$$('[data-pagina]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');$('[data-parte="'+b.dataset.pagina+'"]')?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
