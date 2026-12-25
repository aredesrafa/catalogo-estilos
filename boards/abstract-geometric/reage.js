/* Movimentos do módulo: tudo gira em passos de 90 graus. O comum (sintonia, volume, períodos, formulários) fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
/* os quinze módulos de cada algarismo saem do próprio HTML: guarda um desenho por número */
const ALG={0:'afbfzffzffzfdfc',1:'zafzzfzzfzzfzzf',2:'ffbzzfafcfzzfff',3:'ffbzzffffzzfffc',4:'fzffzfdffzzfzzf',5:'ffffzzffbzzfffc',6:'afffzzffbfzfdfc',7:'ffbzzfzaczfzzfz',8:'afbfzfffffzfdfc',9:'afbfzfdffzzfffc'};
const al=c=>{const e=document.createElement('i');e.className='al'+(/\d/.test(c)?'':' pt'+(c===','?' vg':''));const f=/\d/.test(c)?ALG[c]:'zzzz'+(c===','?'c':'f');for(const k of f){const i=document.createElement('i');i.className=k;e.append(i)}if(/\d/.test(c))e.dataset.al=c;return e};
const escreve=(nm,s)=>{const v=[...nm.children];/* alinha pela direita, para a vírgula e o ponto não andarem */
  while(v.length>s.length)v.shift().remove();while(v.length<s.length){const e=al(s[s.length-v.length-1]);nm.prepend(e);v.unshift(e)}
  [...s].forEach((c,i)=>{const e=v[i];if(!/\d/.test(c)||!e.dataset.al){if(/\d/.test(c)!==!!e.dataset.al)e.replaceWith(al(c));return}if(e.dataset.al===c)return;e.dataset.al=c;[...e.children].forEach((m,k)=>{m.className=ALG[c][k]})})};
/* player: disco, encaixe e painel */
const pl=q('[data-player]'),si=q('[data-sint]'),roda=q('.roda'),fr=q('.freq .nm'),dentes=qq('.dentes i'),niv=qq('.niveis i'),vo=q('[data-vol]'),bot=qq('[data-est-f]'),gi=q('[data-giro]');
const EST={'90.8':['Cais FM','Boletim do mar, com Joana Reis'],'95.8':['Norte FM','Jazz até tarde'],'100.8':['Vila FM','Conversa de esquina'],'105.8':['Rádio Oitava','Clair de lune, Claude Debussy']};
const perto=(v,d)=>Object.keys(EST).find(k=>Math.abs(k-v)<=d);
const ler=()=>{const v=+si.value,k=perto(v,.06);roda.style.setProperty('--ang',(180+(v-105.8)*18).toFixed(2)+'deg');escreve(fr,v.toFixed(1).replace('.',','));
  dentes.forEach((d,i)=>d.classList.toggle('on',88+i+.5<=v));bot.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));pl.classList.toggle('chiado',!k);
  q('[data-est]').textContent=k?EST[k][0]:'Fora de sintonia';q('[data-mus]').textContent=k?EST[k][1]:'Gire até o desenho encaixar'};
let anda=0;const vai=alvo=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),dur=Math.min(900,260+Math.abs(alvo-de)*45);const passo=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/dur)),z=k<1?1-(1-k)**3:1;si.value=de+(alvo-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(passo)};passo(performance.now())};
const encaixa=()=>{const k=perto(+si.value,.9);if(k&&Math.abs(k-si.value)>.04)vai(+k)};
si.addEventListener('input',ler);si.addEventListener('change',encaixa);bot.forEach(b=>b.addEventListener('click',()=>vai(+b.dataset.estF)));
gi.addEventListener('pointerdown',()=>cancelAnimationFrame(anda));gi.addEventListener('pointermove',ler);for(const n of ['pointerup','pointercancel'])gi.addEventListener(n,()=>{ler();encaixa()});
const nivel=()=>niv.forEach((d,i)=>d.classList.toggle('on',i<+vo.value));vo.addEventListener('input',nivel);nivel();ler();
/* tocando, uma diagonal por tempo gira um quarto de volta, no painel e no disco ao mesmo tempo */
if(!calmo){const g=qq('.mural g[data-m]').filter(e=>+e.dataset.n<4);g.forEach(e=>{const[x,y]=e.dataset.c.split(' ');e.removeAttribute('transform');e.style.transformOrigin=x+'px '+y+'px';e.style.rotate=e.dataset.g*90+'deg'});
  let t=0;const id=setInterval(()=>{if(!raiz.host||!raiz.host.isConnected){clearInterval(id);return}if(pl.classList.contains('pausado')||document.hidden)return;const d=t++%14;g.forEach(e=>{if(+e.dataset.m===d){e.dataset.g=+e.dataset.g+1;e.style.rotate=e.dataset.g*90+'deg'}})},640)}
/* dashboard: os módulos sobem e trocam de forma */
const S=JSON.parse(q('[data-dash]').dataset.dash),cols=qq('.col'),nd=q('[data-visor] .nm');
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{const x=S[b.dataset.serie];escreve(nd,x.v);
  cols.forEach((c,i)=>{const v=x.s[i],n=Math.max(1,Math.round(v/90*8)),sobe=!i||v>=x.s[i-1];[...c.children].forEach((m,k)=>{const h=8-k;m.className=h>n?'z':h===n?(sobe?'a':'b'):'f'})})}));
/* campos: cada letra gira a forma; certo vira círculo */
qq('.campo').forEach(c=>{const e=q('input,textarea,select',c),s=q('.selo i',c);let r=0;
  const ve=()=>{const v=e.value.trim();c.classList.toggle('certo',!!v&&!c.classList.contains('falha')&&(e.type!=='email'||/^\S+@\S+\.\S{2,}$/.test(v))&&(e.type!=='tel'||v.replace(/\D/g,'').length>9)&&(e.dataset.mascara!=='cnpj'||v.length===18))};
  e.addEventListener('input',()=>{r+=90;s.style.setProperty('--r',r+'deg');requestAnimationFrame(ve)});e.addEventListener('blur',()=>setTimeout(ve));e.form.addEventListener('submit',()=>setTimeout(ve));e.form.addEventListener('reset',()=>setTimeout(ve));ve()});
/* admin: o preço é escrito em módulos */
const pr=q('[data-preco] .nm'),fa=q('[data-form=cliente]'),preco=()=>requestAnimationFrame(()=>escreve(pr,q('[data-r-valor]',fa).textContent.replace(/[^\d.]/g,'')));
qq('[name=plano]',fa).forEach(p=>p.addEventListener('change',preco));fa.addEventListener('reset',()=>setTimeout(preco));
};
