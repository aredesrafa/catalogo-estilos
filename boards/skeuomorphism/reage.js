/* Movimentos do aparelho. O que é comum (sintonia, volume, períodos, formulários) fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
/* player: estação, anel de luz e teclas presas */
const pl=q('[data-player]'),si=q('[data-sint]'),pts=qq('.anel circle'),teclas=qq('[data-est-f]');
const EST={'105.8':['Rádio Oitava','Clair de lune, Claude Debussy'],'91.1':['Cais FM','Boletim do mar, com Joana Reis'],'98.7':['Norte FM','Jazz até tarde'],'101.3':['Vila FM','Conversa de esquina']};
const est=q('[data-est]'),mus=q('[data-mus]');
const ler=()=>{const v=+si.value,f=(v-88)/20,k=Object.keys(EST).find(k=>Math.abs(k-v)<.15);pts.forEach((c,i)=>c.setAttribute('fill',i/(pts.length-1)<=f+.001?'#ff6a26':'#8f8574'));
  teclas.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));pl.classList.toggle('chiado',!k);est.textContent=k?EST[k][0]:'Sem estação';mus.textContent=k?EST[k][1]:'Gire mais um pouco'};
si.addEventListener('input',ler);const gi=q('[data-giro]');for(const n of ['pointermove','pointerup'])gi.addEventListener(n,ler);
let anda=0;const vai=alvo=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),passo=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/420)),z=1-(1-k)**3;si.value=de+(alvo-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(passo)};passo(performance.now())};
teclas.forEach(b=>b.addEventListener('click',()=>vai(+b.dataset.estF)));gi.addEventListener('pointerdown',()=>cancelAnimationFrame(anda));ler();
/* dashboard: ponteiro e contador seguem o número */
const num=q('[data-num]'),tamb=q('[data-tamb]'),vu=q('.vu');
const conta=()=>{const s=num.textContent.trim(),t=s.padStart(6,' '),c=qq(':scope>*',tamb);t.split('').forEach((d,i)=>{const e=c[i];if(!e||d==='.')return;e.classList.toggle('vaga',d===' ');const r=q('i',e);if(r&&d!==' ')r.style.setProperty('--d',d)});
  vu.style.setProperty('--g',(-48+96*Math.min(20,+s.replace(/\D/g,'')/1000)/20).toFixed(1))};
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>requestAnimationFrame(conta)));conta();
};
