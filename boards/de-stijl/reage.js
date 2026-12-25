/* A composição é o controle. O comum (períodos, formulários) fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
const pl=q('[data-player]'),comp=q('.comp'),si=q('[data-sint]'),vo=q('[data-vol]'),bot=qq('[data-est-f]'),num=q('.c .num');
/* as letras prontas vêm escondidas no player: aqui só se copia */
const L=Object.fromEntries(qq('[data-c]').map(b=>[b.dataset.c,b.innerHTML])),escreve=(p,s)=>{if(p.dataset.v!==s){p.dataset.v=s;p.innerHTML=[...s].map(c=>L[c]).join('')}};
const EST={'90.8':['Cais FM','Boletim do mar, com Joana Reis'],'95.8':['Norte FM','Jazz até tarde'],'100.8':['Vila FM','Conversa de esquina'],'105.8':['Rádio Oitava','Clair de lune, Claude Debussy']};
const perto=(v,d)=>Object.keys(EST).find(k=>Math.abs(k-v)<=d);
const ler=()=>{const v=+si.value,k=perto(v,.06),t=v.toFixed(1).replace('.',',');comp.style.setProperty('--f',(v-88)/20);escreve(num,t);q('[data-ler-sint]').textContent=t;
  pl.classList.toggle('chiado',!k);bot.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));q('[data-est]').textContent=k?EST[k][0]:'Entre duas';q('[data-mus]').textContent=k?EST[k][1]:'Solte a linha perto de uma estação'};
const volume=()=>comp.style.setProperty('--vol',vo.value);
let anda=0;const segue=a=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),dur=Math.min(900,260+Math.abs(a-de)*45);const p=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/dur)),z=k<.5?8*k**4:1-(2-2*k)**4/2;si.value=de+(a-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(p)};p(performance.now())};
const encaixa=()=>{const k=perto(+si.value,1.1);if(k&&Math.abs(k-si.value)>.04)segue(+k)};
si.addEventListener('input',ler);si.addEventListener('change',encaixa);vo.addEventListener('input',volume);bot.forEach(b=>b.addEventListener('click',()=>segue(+b.dataset.estF)));
/* puxar a linha: a vertical só anda para os lados, a horizontal só para cima e para baixo */
qq('[data-pega]').forEach(p=>{const vert=p.dataset.pega==='sint',alvo=vert?si:vo;let dif=null;
  const onde=e=>{const r=comp.getBoundingClientRect();return vert?((e.clientX-r.left)/r.width-.5)/.32:((e.clientY-r.top)/r.height-.4)/.2};
  const agora=()=>vert?(si.value-88)/20:vo.value/10;
  p.addEventListener('pointerdown',e=>{e.preventDefault();cancelAnimationFrame(anda);dif=agora()-onde(e);p.classList.add('puxa');try{p.setPointerCapture(e.pointerId)}catch(_){}alvo.focus({preventScroll:true})});
  p.addEventListener('pointermove',e=>{if(dif===null)return;const x=Math.min(1,Math.max(0,onde(e)+dif));alvo.value=vert?88+x*20:x*10;alvo.dispatchEvent(new Event('input',{bubbles:true}))});
  for(const n of ['pointerup','pointercancel'])p.addEventListener(n,()=>{if(dif===null)return;dif=null;p.classList.remove('puxa');if(vert)encaixa()})});
/* as barras do plano azul só andam enquanto toca */
if(!calmo)pl.classList.add('toca-ja');
/* número do dashboard e preço do plano nas letras da casa */
const S=JSON.parse(q('[data-dash]').dataset.dash),visor=q('[data-visor] .pv'),cols=qq('.cols i');
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{const s=S[b.dataset.serie];escreve(visor,s.v);cols.forEach((c,i)=>c.style.setProperty('--v',s.s[i]/90))}));
qq('[name=plano]').forEach(r=>r.addEventListener('change',()=>{if(r.checked)escreve(q('[data-preco] .pv'),r.dataset.valor.replace('R$ ',''))}));
q('[data-limpar]').addEventListener('click',()=>setTimeout(()=>{const r=q('[name=plano]:checked');if(r)escreve(q('[data-preco] .pv'),r.dataset.valor.replace('R$ ',''));confere()}));
/* campo certo recebe o plano de cor */
const campos=qq('.campo').map(c=>[c,q('input,select,textarea',c)]),vale=i=>!!i.value.trim()&&(i.type!=='email'||/^\S+@\S+\.\S+$/.test(i.value))&&(!i.dataset.mascara||i.value.replace(/\D/g,'').length>=(i.dataset.mascara==='cnpj'?14:10));
const confere=()=>campos.forEach(([c,i])=>c.classList.toggle('ok',vale(i)));campos.forEach(([,i])=>{i.addEventListener('input',confere);i.addEventListener('change',confere)});
/* a faixa amarela do menu corre até a página escolhida */
const nav=q('.nav nav'),corre=q('.corre'),mede=()=>{const a=q('[aria-current]',nav);if(a&&a.offsetWidth){corre.style.setProperty('--nl',a.offsetLeft+'px');corre.style.setProperty('--nw',a.offsetWidth+'px')}};
qq('button',nav).forEach(b=>b.addEventListener('click',()=>{qq('button',nav).forEach(o=>o===b?o.setAttribute('aria-current','page'):o.removeAttribute('aria-current'));mede()}));
if(window.ResizeObserver)new ResizeObserver(mede).observe(nav);mede();ler();volume();confere();
};
