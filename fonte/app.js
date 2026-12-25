{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const {estilos:E,categorias:C,pares:PARES,origens:K}=JSON.parse($('#dados').textContent);
const T=E.length,POR=Object.fromEntries(E.map((x,i)=>[x.slug,(x.i=i,x)]));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const liso=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const calmo=matchMedia('(prefers-reduced-motion:reduce)'),larga=matchMedia('(min-width:900px)');
const guarda={le:(k,p)=>{try{return JSON.parse(localStorage.getItem('estilos-'+k))??p}catch{return p}},grava:(k,v)=>{try{localStorage.setItem('estilos-'+k,JSON.stringify(v))}catch{}}};
const EIXOS=['Tipografia','Cor','Forma','Superfície','Composição'];
const vistos=new Set(guarda.le('vistos',[]).filter(s=>POR[s]));
let atual=POR[guarda.le('ultimo','')]?.i??-1,rolagem=0,ordem='lista',origem='',tela='';
const thumb=(x,l='lazy')=>`<img src="mini/${x.slug}.webp" alt="" width="360" height="450" loading="${l}" decoding="async">`;

/* prancha: miniatura na hora, SVG com as fontes carregadas por cima */
const cache={};
const busca=s=>cache[s]??=fetch(`pranchas/${s}.svg`).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{delete cache[s];throw e});
async function monta(el,x,tocar=true){
  el.className='prancha';el.dataset.s=x.slug;el.innerHTML=thumb(x,'eager');el.setAttribute('role','img');el.setAttribute('aria-label',`Exemplo no estilo ${x.n}: anúncio da Rádio Oitava, 105.8 FM, Concerto para a madrugada, sábado, 23h. ${x.e}`);
  try{
    const txt=await busca(x.slug);
    await Promise.race([Promise.all(x.fontes.map(f=>document.fonts.load(f,'Aa1ã深').catch(()=>0))),new Promise(r=>setTimeout(r,3500))]);
    if(el.dataset.s!==x.slug||!el.isConnected)return;
    const d=new DOMParser().parseFromString(txt,'image/svg+xml').documentElement;if(d.nodeName!=='svg')return;
    d.setAttribute('aria-hidden','true');el.append(document.importNode(d,true));
    requestAnimationFrame(()=>{el.classList.add('pronta');if(tocar)toca(el)});
    const b=el.closest('.quadro')?.querySelector('.rever');if(b)b.hidden=!el.querySelector('[class^="a-"]');
  }catch{}
}
const toca=el=>{if(calmo.matches)return;el.classList.remove('toca');void el.offsetWidth;el.classList.add('toca')};

/* parede */
const PERIODOS=[['Até 1914',0,1914],['1915 a 1945',1915,1945.99],['1946 a 1979',1946,1979.99],['1980 a 1999',1980,1999.99],['2000 a 2015',2000,2015.99],['2016 em diante',2016,3000]];
const cartao=(x,data)=>`<li><a href="#${x.slug}">${thumb(x)}<span class="${vistos.has(x.slug)?'visto':''}">${esc(x.n)}</span>${data?`<small>${esc(x.y)}</small>`:''}${x.board?'<small class="tem">com board</small>':''}</a></li>`;
function parede(){
  const q=liso($('#q').value.trim()),ok=E.filter(x=>(!origem||x.k===origem)&&(!q||x.indice.includes(q)));
  if(q)ok.sort((a,b)=>(liso(b.n).includes(q)-liso(a.n).includes(q))||a.i-b.i);
  const grupos=q?[[ok.length===1?'1 estilo encontrado':`${ok.length} estilos encontrados`,ok,'']]:ordem==='data'?PERIODOS.map(([n,a,b])=>[n,ok.filter(x=>x.ys>=a&&x.ys<=b).sort((a,b)=>a.ys-b.ys),'']):C.map((n,i)=>[n,ok.filter(x=>x.c===i),`var(--c${i+1})`]);
  $('#parede').innerHTML=ok.length?grupos.filter(g=>g[1].length).map(([n,l,k])=>`<section class="faixa"${k?` style="--faixa:${k}"`:''}><div class="miolo"><header><h2>${esc(n)}</h2>${q?'':`<span>${l.length} ${l.length===1?'estilo':'estilos'}</span>`}</header><ul class="parede">${l.map(x=>cartao(x,ordem==='data'||q)).join('')}</ul></div></section>`).join(''):`<div class="miolo vazio"><p>Nenhum estilo com esse termo. Tente um autor, uma década ou um elemento, como “Sottsass”, “gradiente” ou “serifa”.</p></div>`;
  $('#achados').textContent=q||origem?`${ok.length} estilos`:'';
}
$('#q').addEventListener('input',parede);
$('#q').addEventListener('keydown',e=>{if(e.key==='Enter'){const a=$('#parede a');if(a&&$('#q').value.trim())location.hash=a.hash}if(e.key==='Escape'){$('#q').value='';parede()}});
$$('[data-ordem]').forEach(b=>b.addEventListener('click',()=>{ordem=b.dataset.ordem;$$('[data-ordem]').forEach(o=>o.setAttribute('aria-pressed',o===b));parede()}));
$('#origem').addEventListener('change',e=>{origem=e.target.value;parede()});

/* board: peças de interface em HTML, isoladas num shadow root para a pele de um estilo não vazar para a página */
const lidos={},roteiro=u=>lidos[u]??=new Promise((ok,mal)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=mal;document.head.append(s)});
async function monteBoard(casa,x){
  try{
    const r=await fetch(`boards/${x.slug}.txt`);if(!r.ok)throw 0;const h=await r.text();if(!casa.isConnected)return;
    const s=casa.attachShadow({mode:'open'});s.innerHTML=h;casa.previousElementSibling?.classList.contains('espera')&&casa.previousElementSibling.remove();
    window.vivo(s,calmo.matches);
    if(x.board.script)(async()=>{for(const u of x.board.script)await roteiro(`boards/${x.slug}/${u}`);if(casa.isConnected)await window.reage(s,calmo.matches,casa)})().catch(e=>console.warn('board:',e));
    const b=$('#estacao .controle');if(b){const m=()=>{casa.classList.toggle(x.board.classe,b.getAttribute('aria-pressed')==='true')};b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');m()});if(matchMedia('(prefers-reduced-transparency:reduce)').matches&&x.board.classe==='solido')b.setAttribute('aria-pressed','true');m()}
  }catch{const e=$('#estacao .espera');if(e)e.textContent='O board não carregou. Recarregue a página para tentar de novo.'}
}
const forte=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const refs=f=>f.refs?`<section class="inteira origem"><h2>De onde veio</h2><ul class="casos">${f.refs.map(r=>`<li><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p><a href="${esc(r[2])}" rel="noopener">${esc(r[3])}</a></li>`).join('')}</ul></section>`:'';
const fundo=x=>{const f=x.fundo;if(!f)return '';const p=f.passos.itens;return refs(f)+`<section class="inteira passos"><h2>Como se constrói</h2><div class="bancada"><div class="janela">${p.map((q,i)=>`<img src="passos/${q[0]}.webp" alt="" loading="lazy" decoding="async" style="object-position:${f.passos.recorte}"${i===p.length-1?' class="on"':''}>`).join('')}</div><ol>${p.map((q,i)=>`<li><button type="button" aria-pressed="${i===p.length-1}" data-passo="${i}"><span>${i+1}</span><b>${esc(q[1])}</b><small>${esc(q[2])}</small></button></li>`).join('')}</ol></div></section>
  <section><h2>Em produto real</h2><ul class="casos">${f.casos.map(c=>`<li><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p><a href="${esc(c[2])}" rel="noopener">${esc(c[3])}</a></li>`).join('')}</ul></section>
  <section><h2>Onde falha</h2><ul class="falhas">${f.falha.map(t=>`<li>${forte(t)}</li>`).join('')}</ul></section>
  <section class="inteira acesso"><h2>Acessibilidade</h2><div>${f.acesso.map(t=>`<p>${esc(t)}</p>`).join('')}</div>${f.tabela?`<table><caption>${esc(f.tabela.legenda)}</caption><thead><tr>${f.tabela.cab.map((c,i)=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${f.tabela.lin.map(l=>`<tr><th scope="row">${esc(l[0])}</th>${l.slice(1).map(v=>{const ok=parseFloat(v.replace(',','.'))>=f.tabela.min;return `<td class="${ok?'ok':'nao'}">${v}<small>${ok?'passa':'não passa'}</small></td>`}).join('')}</tr>`).join('')}</tbody></table>`:''}</section>`};

/* estação */
const elo=(s,t)=>`<a href="#${s}">${t}</a>`;
function estacao(x){
  const viz=PARES.filter(p=>p[0]===x.slug||p[1]===x.slug).map(p=>[POR[p[0]===x.slug?p[1]:p[0]],p[2]]);
  const ant=E[(x.i+T-1)%T],seg=E[(x.i+1)%T],n=E.filter(e=>e.c===x.c);
  $('#estacao').style.setProperty('--faixa',`var(--c${x.c+1})`);
  $('#estacao').classList.toggle('comboard',!!x.board);$('#estacao').innerHTML=`<div class="miolo"><p class="linha"><span>${esc(C[x.c])}</span><span>${n.indexOf(x)+1} de ${n.length}</span></p>
  <header class="topo"><div class="estica"><h1 tabindex="-1" style="--w:${x.w};--s:${x.s}">${esc(x.n)}</h1></div><p class="def">${esc(x.d)}</p></header>
  ${x.board?'':`<figure class="quadro"><div class="prancha"></div><figcaption><span>${esc(x.e)}</span><span class="acoes"><button class="chip rever" hidden>Rever o movimento</button><a class="chip" style="text-decoration:none" href="#${viz[0]?[x.slug,viz[0][0].slug].join('--'):'comparar'}">Comparar</a></span></figcaption></figure>`}${x.board?`</div><section class="tabuleiro" aria-label="Board de exemplos no estilo ${esc(x.n)}"><div class="miolo"><div class="acoes">${x.board.texto?`<button type="button" class="chip controle" aria-pressed="false">${esc(x.board.texto)}</button>`:''}<a class="chip" style="text-decoration:none" href="#${[x.slug,viz[0][0].slug].join('--')}">Comparar</a></div>${x.board.nota?`<p class="obs">${esc(x.board.nota)}</p>`:''}${x.board.script?.includes('vidro.js')?'<p class="obs material" role="status">Preparando o vidro.</p>':''}<p class="espera">Montando o board.</p><div class="casa"></div></div></section><div class="miolo"><p class="abre">${esc(x.fundo.abre)}</p>`:''}
  <div class="corpo"><section><h2>Origem</h2><dl class="fatos"><div><dt>Quando</dt><dd>${esc(x.y)}</dd></div><div><dt>Onde</dt><dd>${esc(x.o)}</dd></div><div><dt>O nome</dt><dd>${esc(K[x.k][1])}</dd></div></dl><p>${esc(x.h)}</p></section>
  <section><h2>Elementos</h2><dl class="eixos">${x.ax.map((a,i)=>`<div><dt>${EIXOS[i]}</dt><dd>${esc(a)}</dd></div>`).join('')}</dl></section>
  ${fundo(x)}<section class="dupla"><div><h2>Quando usar</h2><p>${esc(x.u)}</p></div><div><h2>Cuidado</h2><p>${esc(x.a)}</p></div></section>
  <section><h2>Para ver</h2><ul class="ver">${x.v.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></section>
  <section><h2>Não confundir com</h2><ul class="vizinhos">${viz.map(([v,t])=>`<li><a href="#${v.slug}" tabindex="-1" aria-hidden="true">${thumb(v)}</a><div><h3>${esc(v.n)}</h3><p>${esc(t)}</p><p class="elos">${elo(x.slug+'--'+v.slug,`Comparar<span class="sr"> com ${esc(v.n)}</span>`)}${elo(v.slug,`Abrir<span class="sr"> ${esc(v.n)}</span>`)}</p></div></li>`).join('')}</ul></section>
  <details class="fontes"><summary>Fontes (${x.fs.length+(x.fundo?x.fundo.fontes.length:0)})</summary><ul>${[...x.fs,...(x.fundo?x.fundo.fontes:[])].map(f=>`<li><a href="${esc(f[1])}" rel="noopener">${esc(f[0])}</a></li>`).join('')}</ul></details></div></div>
  <nav class="proximos" aria-label="Estilos vizinhos na lista"><a href="#${ant.slug}">Anterior<b>${esc(ant.n)}</b></a><a href="#${seg.slug}">Próximo<b>${esc(seg.n)}</b></a></nav>`;
  const h=$('#estacao h1'),cabe=()=>{h.style.fontSize='';if(h.scrollWidth>h.clientWidth+1)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*h.clientWidth/h.scrollWidth*.99+'px'};
  cabe();document.fonts.ready.then(cabe);
  if(x.board){monteBoard($('#estacao .casa'),x);$$('#estacao [data-passo]').forEach(b=>b.addEventListener('click',()=>{$$('#estacao [data-passo]').forEach(o=>o.setAttribute('aria-pressed',o===b));$$('#estacao .janela img').forEach((m,i)=>m.classList.toggle('on',i<=+b.dataset.passo))}))}
  else{const pr=$('#estacao .prancha');monta(pr,x);$('#estacao .rever').addEventListener('click',()=>toca(pr))}
  atual=x.i;vistos.add(x.slug);guarda.grava('ultimo',x.slug);guarda.grava('vistos',[...vistos]);
  setTimeout(()=>busca(seg.slug).catch(()=>0),900);
}

/* comparar */
const opcoes=C.map((n,i)=>`<optgroup label="${esc(n)}">${E.filter(x=>x.c===i).map(x=>`<option value="${x.slug}">${esc(x.n)}</option>`).join('')}</optgroup>`).join('');
$('#cA').innerHTML=$('#cB').innerHTML=opcoes;
$('#pares').innerHTML=PARES.map(([a,b])=>`<a href="#${a}--${b}"><span>${esc(POR[a].n)} e ${esc(POR[b].n)}</span></a>`).join('');
function comparar(a,b){
  $('#cA').value=a.slug;$('#cB').value=b.slug;
  const p=PARES.find(p=>(p[0]===a.slug&&p[1]===b.slug)||(p[1]===a.slug&&p[0]===b.slug));
  $('#dif').textContent=p?p[2]:'Estes dois não costumam se confundir. A tabela mostra onde cada um decide diferente.';
  $('#nA').textContent=a.n;$('#nA').href='#'+a.slug;$('#nB').textContent=b.n;$('#nB').href='#'+b.slug;
  $('#tab').innerHTML=`<div class="cabeca"><b></b><span>${esc(a.n)}</span><span>${esc(b.n)}</span></div>`+[['Quando',a.y,b.y],['Em uma frase',a.d,b.d],...EIXOS.map((e,i)=>[e,a.ax[i],b.ax[i]]),['Quando usar',a.u,b.u],['Cuidado',a.a,b.a]].map(([e,x,y])=>`<div><b>${e}</b><span>${esc(x)}</span><span>${esc(y)}</span></div>`).join('');
  monta($('#pA'),a,false);monta($('#pB'),b,false);corre(50);$('#corre').value=50;
  $$('#pares a').forEach(l=>{const on=p&&l.hash===`#${p[0]}--${p[1]}`;on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')});
}
const corre=v=>{$('#sobre').style.setProperty('--x',v+'%')};
$('#corre').addEventListener('input',e=>corre(e.target.value));
const vai=(a,b)=>{if(a===b)b=PARES.find(p=>p.includes(a))?.find(s=>s!==a&&POR[s])??E[(POR[a].i+1)%T].slug;location.hash=`${a}--${b}`};
$('#cA').addEventListener('change',()=>vai($('#cA').value,$('#cB').value));
$('#cB').addEventListener('change',()=>{const a=$('#cA').value,b=$('#cB').value;a===b?vai(b,a):vai(a,b)});
$('#troca').addEventListener('click',()=>vai($('#cB').value,$('#cA').value));
$$('[data-modo]').forEach(b=>b.addEventListener('click',()=>{$('#palco').classList.toggle('lado',b.dataset.modo==='lado');$$('[data-modo]').forEach(o=>o.setAttribute('aria-pressed',o===b))}));

/* dial */
const fita=$('#fita'),visor=$('#visor'),agulha=$('#agulha');
fita.innerHTML=E.map(x=>`<i data-i="${x.i}" class="${x.i===0||E[x.i-1].c!==x.c?'ini':''}" style="--k:${['#7cc8ff','#c9b3ff','#ffd22e','#ff9d86','#5fdccf'][x.c]}"></i>`).join('');
$('#rotulos').innerHTML=C.map((n,c)=>`<span style="left:${E.findIndex(x=>x.c===c)/T*100}%;--k:${['#7cc8ff','#c9b3ff','#ffd22e','#ff9d86','#5fdccf'][c]}">${esc(['Digital','Futuristas e tecnológicas','Movimentos','Branding','Híbridas'][c])}</span>`).join('');
let alvo=-1,espera=0,mudo=0;
const mostra=i=>{visor.textContent=i<0?'Sintonize um estilo':E[i].n;fita.setAttribute('aria-valuenow',i+1);fita.setAttribute('aria-valuetext',i<0?'nenhum':E[i].n)};
function ponteiro(i,suave=true){
  mostra(tela==='estacao'?i:-1);const k=Math.max(i,0);agulha.hidden=larga.matches&&i<0;
  $$('#fita i').forEach((t,j)=>t.classList.toggle('visto',vistos.has(E[j].slug)));
  if(larga.matches)agulha.style.left=(k+.5)/T*100+'%';
  else{agulha.style.left='';const t=fita.children[k];mudo=performance.now()+(suave?700:200);fita.scrollTo({left:t.offsetLeft+t.offsetWidth/2-fita.clientWidth/2,behavior:suave&&!calmo.matches?'smooth':'instant'})}
}
const sob=()=>{const m=fita.scrollLeft+fita.clientWidth/2;let b=0,d=1e9;for(const t of fita.children){const k=Math.abs(t.offsetLeft+t.offsetWidth/2-m);if(k<d){d=k;b=+t.dataset.i}}return b};
const sintoniza=i=>{if(i===atual&&tela==='estacao')return;history.replaceState?location.replace('#'+E[i].slug):location.hash=E[i].slug};
fita.addEventListener('scroll',()=>{if(larga.matches||performance.now()<mudo)return;const i=sob();mostra(i);clearTimeout(espera);espera=setTimeout(()=>{if(!tocando)sintoniza(sob())},260)},{passive:true});
let tocando=false;
fita.addEventListener('touchstart',()=>{tocando=true;mudo=0},{passive:true});
for(const ev of ['touchend','touchcancel'])fita.addEventListener(ev,()=>{tocando=false;clearTimeout(espera);espera=setTimeout(()=>{if(performance.now()>=mudo&&sob()!==(tela==='estacao'?atual:-1)&&visor.textContent===E[sob()].n)sintoniza(sob())},320)},{passive:true});
fita.addEventListener('click',e=>{const t=e.target.closest('i');if(t)location.hash=E[+t.dataset.i].slug});
fita.addEventListener('pointermove',e=>{if(!larga.matches)return;const t=e.target.closest('i');if(t)mostra(+t.dataset.i)});
fita.addEventListener('pointerleave',()=>{if(larga.matches)mostra(tela==='estacao'?atual:-1)});
fita.addEventListener('keydown',e=>{const m={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];let i=atual;if(m)i=Math.min(T-1,Math.max(0,atual+m));else if(e.key==='Home')i=0;else if(e.key==='End')i=T-1;else return;e.preventDefault();e.stopPropagation();foco=true;sintoniza(i)});
let foco=false;
addEventListener('keydown',e=>{const de=e.composedPath()[0];if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(de.tagName))return;
  if(tela==='estacao'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){location.hash=E[(atual+(e.key==='ArrowRight'?1:T-1))%T].slug}
  if(e.key==='/'){e.preventDefault();location.hash='';mudaTela('capa');$('#q').focus()}});
larga.addEventListener('change',()=>ponteiro(atual,false));

/* rotas */
function mudaTela(t){if(tela==='capa'&&t!=='capa')rolagem=scrollY;const antes=tela;tela=t;for(const id of ['capa','estacao','comparar'])$('#'+id).hidden=id!==t;
  if(t!=='estacao')$('#estacao').innerHTML='';if(t!=='comparar')$('#pA').innerHTML=$('#pB').innerHTML='';
  $('#iIndice').toggleAttribute('aria-current',t==='capa');$('#iComparar').toggleAttribute('aria-current',t==='comparar');return antes}
function rota(){
  const h=decodeURIComponent(location.hash.slice(1)),[a,b]=h.split('--');
  if(POR[h]){mudaTela('estacao');estacao(POR[h]);scrollTo(0,0);document.title=POR[h].n+', catálogo de estilos';ponteiro(atual);if(!foco)$('#estacao h1').focus({preventScroll:true});foco=false}
  else if(h==='comparar'||(POR[a]&&POR[b]&&a!==b)){const era=mudaTela('comparar');comparar(POR[a]??POR.vaporwave,POR[b]??POR.synthwave);if(era!=='comparar')scrollTo(0,0);document.title='Comparar estilos, catálogo de estilos';ponteiro(atual,false)}
  else{const era=mudaTela('capa');parede();retoma();document.title='Catálogo de estilos de design';ponteiro(atual,false);if(era&&era!=='capa')scrollTo(0,rolagem)}
}
const retoma=()=>{const x=E[atual],r=$('#retomar');r.hidden=!x;if(x){r.href='#'+x.slug;r.textContent=`Continuar em ${x.n}`}};
$('#sorte').addEventListener('click',()=>{const f=E.filter(x=>!vistos.has(x.slug)),l=f.length?f:E;location.hash=l[Math.random()*l.length|0].slug});
addEventListener('hashchange',rota);rota();
}
