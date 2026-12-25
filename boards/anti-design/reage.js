/* A letra é o equalizador. O comum (sintonia, volume, períodos, formulários) fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
const G=JSON.parse(q('.board').dataset.glifos),NS='http://www.w3.org/2000/svg';
/* escreve um número em letras esticadas; a largura de cada uma sai do próprio algarismo, para nunca repetir */
const lt=c=>{const i=document.createElement('i'),s=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');p.setAttribute('fill','currentColor');s.append(p);i.append(s);troca(i,c,1);return i};
const troca=(i,c,g)=>{const s=i.firstElementChild;s.setAttribute('viewBox',G[c][0]);s.firstElementChild.setAttribute('d',G[c][1]);i.className='lt'+(/[.,]/.test(c)?' po':'');i.style.setProperty('--g',g)};
const escreve=(gt,t)=>{while(gt.children.length>t.length)gt.lastElementChild.remove();while(gt.children.length<t.length)gt.append(lt('0'));[...t].forEach((c,i)=>troca(gt.children[i],c,/[.,]/.test(c)?.4:.7+((+c*7+i*5)%11)/8))};
/* player: estação, volume na boca, letras na altura do som */
const pl=q('[data-player]'),si=q('[data-sint]'),vo=q('[data-vol]'),boca=q('.boca'),eq=qq('.eq .lt'),bot=qq('[data-est-f]');
const EST={'105.8':['Rádio Oitava','Clair de lune, Claude Debussy'],'91.1':['Cais FM','Boletim do mar, com Joana Reis'],'98.7':['Norte FM','Jazz até tarde'],'101.3':['Vila FM','Conversa de esquina']};
let no=true;const ler=()=>{const v=+si.value,k=Object.keys(EST).find(k=>Math.abs(k-v)<.15);no=!!k;bot.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));q('[data-est]').textContent=k?EST[k][0]:'Chiado';q('[data-mus]').textContent=k?EST[k][1]:'shhhhhhhhhhhhhh'};
si.addEventListener('input',ler);ler();
let anda=0;const vai=a=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),passo=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/520)),z=k<1?1-(1-k)**3:1;si.value=de+(a-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(passo)};passo(performance.now())};
bot.forEach(b=>b.addEventListener('click',()=>vai(+b.dataset.estF)));
const abre=x=>boca.style.setProperty('--ab',(.34+vo.value*.095*x).toFixed(3));vo.addEventListener('input',()=>{abre(1.08);toca(0)});abre(1.08);
let t=0;const toca=f=>{const v=vo.value/10,b=[.72,1,.6,.9,.66,.98];eq.forEach((e,i)=>{const s=no?.5+.5*Math.sin(t*.9+i*1.7)*Math.sin(t*.37+i):Math.random();e.style.setProperty('--h',Math.max(.1,f?(.16+.84*v*(.25+.75*s)):b[i]*(.3+.7*Math.min(1,v/.6))).toFixed(3))})};
if(!calmo){const id=setInterval(()=>{if(!raiz.host||!raiz.host.isConnected){clearInterval(id);return}if(document.hidden||pl.classList.contains('pausado'))return;t++;toca(1);abre(.82+.36*Math.abs(Math.sin(t*.45)))},130)}
q('[data-tocar]').addEventListener('click',()=>{if(pl.classList.contains('pausado')){eq.forEach(e=>e.style.setProperty('--h','.12'));boca.style.setProperty('--ab','.3')}else{toca(0);abre(1.08)}});
/* passar o dedo ou o mouse numa palavra engorda a letra tocada e espreme as outras */
if(!calmo)qq('.gt').forEach(g=>{const b=[...g.children].map(e=>e.style.getPropertyValue('--g'));const sai=()=>{[...g.children].forEach((e,i)=>{e.style.flexGrow=''})};
  g.addEventListener('pointermove',e=>{const r=g.getBoundingClientRect(),n=g.children.length;let x=(e.clientX-r.left)/r.width;[...g.children].forEach(c=>{const o=c.getBoundingClientRect(),d=Math.abs((o.left+o.width/2-r.left)/r.width-x);c.style.flexGrow=(.35+2.6*Math.exp(-((d*n/1.5)**2))).toFixed(2)})});g.addEventListener('pointerleave',sai);g.addEventListener('pointercancel',sai);g.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')sai()})});
/* números */
const S=JSON.parse(q('[data-dash]').dataset.dash),nd=q('[data-visor] .gt');qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>escreve(nd,S[b.dataset.serie].v)));
const fa=q('[data-form=cliente]'),pr=q('[data-preco] .gt'),preco=()=>setTimeout(()=>escreve(pr,q('[data-r-valor]',fa).textContent.replace(/[^\d.]/g,'')));
qq('[name=plano]',fa).forEach(p=>p.addEventListener('change',preco));fa.addEventListener('reset',preco);
};
