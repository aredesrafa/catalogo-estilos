/* Movimentos do board. O CSS anima os elementos; o vidro só acompanha as caixas. Roda depois de vivo(), que cuida do que é comum. */
window.reage=async(raiz,calmo,casa)=>{
const {Palco,palcos,lim,prepara,liga}=window.VIDRO,q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
palcos.clear();const P={};qq('[data-palco]').forEach(e=>P[e.dataset.palco]=new Palco(e));const todos=Object.values(P);
/* marca do item escolhido: desliza até ele */
const segue=()=>qq('[data-segue]').forEach(m=>{const pai=m.parentElement,a=q(m.dataset.segue,pai);if(a)Object.assign(m.style,{left:a.offsetLeft+'px',top:a.offsetTop+'px',width:a.offsetWidth+'px',height:a.offsetHeight+'px'})});
const palcoDe=e=>P[e.target.closest?.('[data-palco]')?.dataset.palco];
for(const n of ['click','change','pointerdown','pointerup','transitionrun'])raiz.addEventListener(n,e=>{if(n==='click'||n==='change')requestAnimationFrame(segue);palcoDe(e)?.acorda(900)});
/* player: tempo, alça e menu */
const pl=P.player,tempo=q('[data-tempo]'),poe=(i,v)=>{i.parentElement.style.setProperty('--v',v*100+'%');i.parentElement.style.setProperty('--vf',v)};
const poeTempo=()=>poe(tempo,+tempo.value/120);tempo.addEventListener('input',poeTempo);qq('[data-salto]').forEach(b=>b.addEventListener('click',poeTempo));poeTempo();
const cartao=q('[data-agora-cartao]'),alca=q('[data-alca]');let pega=null,cx=0,cy=0;
const limites=()=>{const p=pl.el.getBoundingClientRect(),c=cartao.getBoundingClientRect();return{x0:p.left+10-c.left+cx,x1:p.right-10-c.right+cx,y0:p.top+76-c.top+cy,y1:p.bottom-10-c.bottom+cy}};
let L;const leva=(x,y)=>{cx=lim(x,Math.min(L.x0,0),Math.max(L.x1,0));cy=lim(y,L.y0,L.y1);cartao.style.transform=`translate(${cx}px,${cy}px)`;pl.acorda(900)};
alca.addEventListener('pointerdown',e=>{alca.setPointerCapture(e.pointerId);cartao.classList.remove('solto');L=limites();pega=[e.clientX-cx,e.clientY-cy]});
alca.addEventListener('pointermove',e=>{if(pega)leva(e.clientX-pega[0],e.clientY-pega[1])});for(const n of ['pointerup','pointercancel'])alca.addEventListener(n,()=>{pega=null});
alca.addEventListener('keydown',e=>{const d={ArrowLeft:[-28,0],ArrowRight:[28,0],ArrowUp:[0,-28],ArrowDown:[0,28]}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();cartao.classList.remove('solto');L=limites();cartao.classList.add('solto');leva(cx+d[0],cy+d[1])});
alca.addEventListener('dblclick',()=>{cartao.classList.add('solto');cx=cy=0;cartao.style.transform='';pl.acorda(1200)});
const bm=q('[data-menu]'),folha=q('[data-folha]'),itens=qq('button',folha),dono=q('[data-player]');let aberto=false,fecha=0;
const abre=(sim,foco=true)=>{if(sim===aberto)return;aberto=sim;clearTimeout(fecha);bm.setAttribute('aria-expanded',sim);dono.classList.toggle('aberto',sim);
  if(sim){folha.hidden=false;folha.classList.add('fechado');folha.offsetWidth;folha.classList.remove('fechado');if(foco)itens[0].focus({preventScroll:true})}
  else{folha.classList.add('fechado');if(foco)bm.focus({preventScroll:true});fecha=setTimeout(()=>{folha.hidden=true;pl.acorda(200)},calmo?0:260)}pl.acorda(1100)};
bm.addEventListener('click',()=>abre(true));itens.forEach(b=>b.addEventListener('click',()=>abre(false)));
folha.addEventListener('keydown',e=>{const i=itens.indexOf(raiz.activeElement);if(e.key==='Escape'){e.stopPropagation();abre(false)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();itens[(i+(e.key==='ArrowDown'?1:2))%3].focus()}});
raiz.addEventListener('pointerdown',e=>{if(aberto&&!e.composedPath().includes(folha)&&!e.composedPath().includes(bm))abre(false,false)});
/* dashboard: o ponto corre pela curva e o número acompanha */
const S=JSON.parse(q('[data-dash]').dataset.dash),cur=q('[data-cursor]'),graf=cur.parentElement,num=q('[data-num]'),topo={hoje:12480,semana:9310,mes:8745};let serie='hoje';
const poeCur=muda=>{const s=S[serie].s,i=+cur.value,n=i===13?topo[serie]:Math.round(topo[serie]*s[i]/s[13]/10)*10;graf.style.setProperty('--c',i/13);graf.style.setProperty('--cy',(92-s[i]/90*86)/96);cur.setAttribute('aria-valuetext',n.toLocaleString('pt-BR')+' ouvintes');if(muda)num.textContent=n.toLocaleString('pt-BR')};
cur.addEventListener('input',()=>poeCur(true));qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{serie=b.dataset.serie;cur.value=13;poeCur(false)}));poeCur(false);
qq('[data-roda]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
const vol=q('[data-volume]');vol.addEventListener('input',()=>poe(vol,vol.value/100));poe(vol,.72);
/* website: a página rola e o fundo passa por baixo da barra */
const st=P.site,estrada=q('[data-estrada]'),rola=q('[data-rola]'),vai=qq('.nav [data-vai]');st.some=[58,84];let y=-1,secao=0;
const presa=()=>parseFloat(getComputedStyle(st.el).top)||0;
const rolaSite=()=>{const r=estrada.getBoundingClientRect(),h=st.el.offsetHeight,n=Math.round(lim(presa()-r.top,0,Math.max(0,r.height-h)));if(n===y)return;y=n;rola.style.transform=`translate3d(0,${-y}px,0)`;st.mova(0,-y);const s=Math.round(y/h);if(s!==secao){secao=s;vai.forEach((b,i)=>i===s?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));segue()}st.acorda(260)};
qq('[data-vai]').forEach(b=>b.addEventListener('click',()=>scrollTo({top:estrada.getBoundingClientRect().top+scrollY-presa()+st.el.offsetHeight*b.dataset.vai,behavior:calmo?'instant':'smooth'})));
let pediu=0;const rolou=()=>{if(!casa.isConnected){desliga();return}if(!pediu)pediu=requestAnimationFrame(()=>{pediu=0;rolaSite()})};addEventListener('scroll',rolou,{passive:true});
/* liga o material */
const diz=t=>{const m=casa.getRootNode().querySelector('.material');if(m)m.textContent=t};
const muda=gl=>{todos.forEach(p=>{p.el.classList.toggle('gl',gl);p.deriva=p.el.hasAttribute('data-deriva')&&!calmo&&gl;gl?palcos.add(p):palcos.delete(p)});diz(gl?'Vidro com refração ligado.':'Vidro sem a dobra da borda: '+(window.VIDRO.motivo||'preparando')+'.')};
const refaz=()=>{segue();y=-1;rolaSite();todos.forEach(p=>{p.sujo=true;p.acorda(300)})};
const ver=new IntersectionObserver(es=>es.forEach(e=>{const p=todos.find(p=>p.el===e.target);p.visivel=e.isIntersecting;if(p.visivel)p.acorda(300);else if(palcos.has(p))p.solta()}),{rootMargin:'240px'});
const larg=new Map(),tam=new ResizeObserver(es=>{let sim=false;es.forEach(e=>{const b=e.target,k=b.offsetWidth+'x'+b.offsetHeight;if(larg.get(b)!==k){larg.set(b,k);sim=true}});if(sim)requestAnimationFrame(refaz)});
const perdeu=()=>muda(false);addEventListener('vidro-perdido',perdeu);
const desliga=()=>{removeEventListener('scroll',rolou);removeEventListener('vidro-perdido',perdeu);ver.disconnect();tam.disconnect();todos.forEach(p=>{p.solta();palcos.delete(p)})};
segue();rolaSite();todos.forEach(p=>{ver.observe(p.el);tam.observe(p.el)});
await Promise.all(qq('.fundo img').map(i=>(i.decode?i.decode():Promise.resolve()).catch(()=>0)));await document.fonts.ready;if(!raiz.host?.isConnected){desliga();return}
muda(prepara());refaz();liga();document.fonts.addEventListener?.('loadingdone',()=>{if(raiz.host?.isConnected)refaz()});
};
