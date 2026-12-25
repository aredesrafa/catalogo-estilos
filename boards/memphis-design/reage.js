/* A estação escolhe o laminado do board inteiro. O comum (períodos, formulários) fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
const pl=q('[data-player]'),board=q('.board'),si=q('[data-sint]'),vo=q('[data-vol]'),bot=qq('[data-est-f]'),pil=q('[data-pilha]'),pc=qq('.v');
const EST={'90.8':['Cais FM','Boletim do mar, com Joana Reis','boia'],'95.8':['Norte FM','Jazz até tarde','contra'],'100.8':['Vila FM','Conversa de esquina','prosa'],'105.8':['Rádio Oitava','Clair de lune, Claude Debussy','martelo']};
const perto=(v,d)=>Object.keys(EST).find(k=>Math.abs(k-v)<=d);
/* as estações estão a 5 MHz uma da outra: a tira de laminados anda uma folha a cada 5 */
const ler=()=>{const v=+si.value,k=perto(v,.06);pl.style.setProperty('--folha',Math.min(3,Math.max(0,(v-90.8)/5)).toFixed(3));pl.classList.toggle('entre',!k);
  bot.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));q('[data-est]').textContent=k?EST[k][0]:'Entre duas';q('[data-mus]').textContent=k?EST[k][1]:'Leve a bola até um dos cones';
  if(k)board.dataset.pele=EST[k][2]};
const volume=()=>{const n=+vo.value;pc.forEach((p,i)=>p.classList.toggle('fora',i>=n));pl.style.setProperty('--vol',n)};
let anda=0;const segue=a=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),dur=Math.min(950,300+Math.abs(a-de)*45);const p=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/dur)),z=k<.5?4*k**3:1-(2-2*k)**3/2;si.value=de+(a-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(p)};p(performance.now())};
si.addEventListener('pointerdown',()=>cancelAnimationFrame(anda));si.addEventListener('input',ler);si.addEventListener('change',()=>{const k=perto(+si.value,1.2);if(k&&Math.abs(k-si.value)>.04)segue(+k)});
bot.forEach(b=>b.addEventListener('click',()=>segue(+b.dataset.estF)));vo.addEventListener('input',volume);
/* o volume se puxa pela pilha: cada peça é um ponto */
let pega=false;const alca=q('.alca'),onde=e=>{const r=alca.getBoundingClientRect();if(!r.height)return;const v=Math.min(10,Math.max(0,Math.round((r.bottom-e.clientY)/r.height*10)));if(v!==+vo.value){vo.value=v;vo.dispatchEvent(new Event('input'))}};
alca.addEventListener('pointerdown',e=>{e.preventDefault();pega=true;try{alca.setPointerCapture(e.pointerId)}catch(_){}onde(e);vo.focus({preventScroll:true})});
alca.addEventListener('pointermove',e=>{if(pega)onde(e)});for(const n of['pointerup','pointercancel'])alca.addEventListener(n,()=>{pega=false});
/* dashboard */
const S=JSON.parse(q('[data-dash]').dataset.dash),tor=qq('.torres i');
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{const s=S[b.dataset.serie].s;tor.forEach((t,i)=>t.style.setProperty('--v',s[i]/90))}));
/* campo certo ganha laminado */
const campos=qq('.campo').map(c=>[c,q('input,select,textarea',c)]),vale=i=>!!i.value.trim()&&(i.type!=='email'||/^\S+@\S+\.\S{2,}$/.test(i.value))&&(!i.dataset.mascara||i.value.replace(/\D/g,'').length>=(i.dataset.mascara==='cnpj'?14:10));
const confere=()=>campos.forEach(([c,i])=>c.classList.toggle('ok',vale(i)));campos.forEach(([,i])=>{i.addEventListener('input',confere);i.addEventListener('change',confere)});
/* a bola pula para o pedestal do plano */
const pn=q('.planos'),rad=qq('[name=plano]'),pula=()=>{const i=rad.findIndex(r=>r.checked);if(i<0||+pn.style.getPropertyValue('--pos')===i)return;pn.style.setProperty('--pos',i);pn.style.setProperty('--alt',rad[i].dataset.alt);if(calmo)return;pn.classList.remove('pulo');void pn.offsetWidth;pn.classList.add('pulo')};
rad.forEach(r=>r.addEventListener('change',pula));q('[data-limpar]').addEventListener('click',()=>setTimeout(()=>{pula();confere()}));
if(!calmo)pl.classList.add('vivo');ler();volume();confere();
};
