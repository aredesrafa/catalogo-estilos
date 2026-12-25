/* A lâmpada anda com a sintonia. O comum (volume, períodos, formulários) fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)],L=window.LUZ;
const pl=q('[data-player]'),si=q('[data-sint]'),vo=q('[data-vol]'),gi=q('[data-giro]'),bot=qq('[data-est-f]'),board=q('.board');
const luz=!!(L&&L.liga());board.classList.toggle('luz',luz);
const EST={'90.8':['Cais FM','Boletim do mar, com Joana Reis'],'95.8':['Norte FM','Jazz até tarde'],'100.8':['Vila FM','Conversa de esquina'],'105.8':['Rádio Oitava','Clair de lune, Claude Debussy']};
const longe=v=>Math.min(...Object.keys(EST).map(k=>Math.abs(k-v))),perto=(v,d)=>Object.keys(EST).find(k=>Math.abs(k-v)<=d);
/* estado que se vê e estado para onde vai; tudo chega macio */
const vai={f:(+si.value-88)/20,vol:+vo.value,aperta:0,foco:0,forca:1},e={...vai,nivel:0},cm=q('[data-cena=mesa]'),cg=q('[data-cena=grafico]');
let sujo=true,quadro=0,antes=0,med=[0,0];const S=JSON.parse(q('[data-dash]').dataset.dash);let alvo=S.hoje.s.slice(),barras=alvo.slice(),gsujo=true;
const vivoAinda=()=>raiz.host?raiz.host.isConnected:true;
const passo=t=>{quadro=0;if(!vivoAinda())return;const dt=Math.min(.05,Math.max(0,(t-antes)/1000));antes=t;let mexe=false;
  for(const k in vai){const d=vai[k]-e[k];if(Math.abs(d)>.0005){e[k]+=calmo?d:d*(1-Math.exp(-dt*(k==='aperta'?22:k==='forca'?7:13)));mexe=sujo=true}else if(d){e[k]=vai[k];sujo=true}}
  const toca=!pl.classList.contains('pausado')&&!calmo&&vai.foco===0;if(toca){const x=t/1000;e.nivel=(.55*Math.sin(x*2.1)+.3*Math.sin(x*5.3+1)+.15*Math.sin(x*9.7))*(+vo.value/10);sujo=true}
  if(luz){const r=q('.mesa');const w=r.clientWidth;if(sujo&&w&&noQuadro.has(r)){const m=L.mesa(w,e);L.copia(cm,w,m.alt,m.cena);sujo=false}
   for(let i=0;i<barras.length;i++){const d=alvo[i]-barras[i];if(Math.abs(d)>.05){barras[i]+=calmo?d:d*(1-Math.exp(-dt*9));gsujo=mexe=true}}
   const W=cg.clientWidth,H=cg.clientHeight;if(gsujo&&W&&H){L.copia(cg,W,H,L.grafico(W,H,barras).cena);gsujo=false}}
  if(mexe||(toca&&luz&&noQuadro.has(q('.mesa'))))pede()};
const pede=()=>{if(!quadro){if(!antes||performance.now()-antes>200)antes=performance.now();quadro=requestAnimationFrame(passo)}};
/* só desenha o que está na tela */
const noQuadro=new Set([q('.mesa')]);if(window.IntersectionObserver){const io=new IntersectionObserver(l=>{l.forEach(i=>i.isIntersecting?noQuadro.add(i.target):noQuadro.delete(i.target));sujo=true;pede()},{rootMargin:'80px'});io.observe(q('.mesa'))}
if(window.ResizeObserver){const ro=new ResizeObserver(()=>{sujo=gsujo=true;pede()});ro.observe(q('.mesa'));ro.observe(cg)}
const ler=()=>{const v=+si.value,k=perto(v,.06);vai.f=(v-88)/20;if(arrasta||calmo)e.f=vai.f;vai.foco=k?0:Math.min(1,.25+longe(v)*.42);bot.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));
  q('[data-est]').textContent=k?EST[k][0]:'Fora de foco';q('[data-mus]').textContent=k?EST[k][1]:'Leve a sombra até a marca vermelha';sujo=true;pede()};
let anda=0,arrasta=false;const segue=a=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),dur=Math.min(1100,320+Math.abs(a-de)*50);const p=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/dur)),z=k<.5?4*k**3:1-(2-2*k)**3/2;si.value=de+(a-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(p)};p(performance.now())};
const encaixa=()=>{const k=perto(+si.value,.8);if(k&&Math.abs(k-si.value)>.04)segue(+k)};
si.addEventListener('input',ler);si.addEventListener('change',encaixa);bot.forEach(b=>b.addEventListener('click',()=>segue(+b.dataset.estF)));
/* tocar no mostrador leva a sombra até o dedo */
gi.addEventListener('pointerdown',ev=>{cancelAnimationFrame(anda);const r=gi.getBoundingClientRect(),x=ev.clientX-r.left-r.width/2,y=ev.clientY-r.top-r.height/2;arrasta=true;if(Math.hypot(x,y)>r.width*.3){let a=Math.atan2(y,x)-.75*Math.PI;a=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);if(a<=1.5*Math.PI){arrasta=false;longeDe=88+a/(1.5*Math.PI)*20}}});
let longeDe=null;gi.addEventListener('pointermove',()=>{if(arrasta){longeDe=null;ler()}else if(longeDe!==null){arrasta=true}});
for(const n of ['pointerup','pointercancel'])gi.addEventListener(n,()=>{arrasta=false;if(longeDe!==null){const v=longeDe;longeDe=null;const k=perto(v,1);segue(k?+k:v)}else{ler();encaixa()}});
vo.addEventListener('input',()=>{vai.vol=+vo.value;sujo=true;pede()});
q('[data-tocar]').addEventListener('click',()=>{const p=pl.classList.contains('pausado');vai.aperta=p?1:0;vai.forca=p?0:1;sujo=true;pede()});
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{alvo=S[b.dataset.serie].s.slice();gsujo=true;qq('.barras i').forEach((i,k)=>i.style.setProperty('--v',alvo[k]/90));pede()}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&vivoAinda())pede()});
ler();pede();
};
