/* Art Deco: a porta abre na estação certa, o leque muda de raio e o letreiro se reescreve. O comum fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
/* letreiro de três filetes: os mesmos desenhos do HTML */
const G={"0":[80,"M13.5 40A26.5 26.5 0 0 1 66.5 40V60A26.5 26.5 0 0 1 13.5 60Z"],"1":[49,"M4 13.5H33.5V100"],"2":[80,"M13.5 48V40A26.5 26.5 0 0 1 66.5 40C66.5 62 13.5 62 13.5 86.5H80"],"3":[74,"M4 13.5H42A18.25 18.25 0 0 1 42 50H20M42 50A18.25 18.25 0 0 1 42 86.5H4"],"4":[84,"M52 -4L15 65H84M58 38V100"],"5":[78,"M74 13.5H17.5V46H42A20.25 20.25 0 0 1 42 86.5H4"],"6":[80,"M64 13.5H40A26.5 26.5 0 0 0 13.5 40V60A26.5 26.5 0 0 0 66.5 60A17 17 0 0 0 49.5 43H13.5"],"7":[78,"M2 13.5H64.5C64.5 44 34 58 34 100"],"8":[80,"M40 50A18.25 18.25 0 1 1 40.1 50A26.5 18.25 0 1 1 39.9 50Z"],"9":[80,"M16 86.5H40A26.5 26.5 0 0 0 66.5 60V40A26.5 26.5 0 0 0 13.5 40A17 17 0 0 0 30.5 57H66.5"]};
const escreve=(casa,s)=>{const v=q('svg',casa),bg=v.dataset.bg;let x=0,o='';for(const c of s){if(c==='.'||c===','){o+=`<path fill="currentColor" d="M${x+3} 86h14v14${c===','?'l-9 13v-13h-5':'h-14'}z"/>`;x+=29;continue}
  o+=[[27,'currentColor'],[18,bg],[9,'currentColor']].map(([w,k])=>`<path fill="none" stroke="${k}" stroke-width="${w}" d="${G[c][1]}" transform="translate(${x} 0)"/>`).join('');x+=G[c][0]+9}
  x-=9;v.innerHTML=o;v.setAttribute('viewBox',`0 0 ${x} ${s.includes(',')?113:100}`);v.style.setProperty('--w',x/100)};
/* player */
const pl=q('[data-player]'),si=q('[data-sint]'),fr=q('.fq'),vo=q('[data-vol]'),bot=qq('[data-est-f]'),gi=q('[data-giro]'),luz=qq('.torre [data-d]');
const EST={'90.8':['Cais FM','Boletim do mar, com Joana Reis'],'95.8':['Norte FM','Jazz até tarde, sem locutor'],'100.8':['Vila FM','Conversa de esquina, ao vivo'],'105.8':['Rádio Oitava','Clair de lune, Claude Debussy']};
const perto=(v,d)=>Object.keys(EST).find(k=>Math.abs(k-v)<=d);let antes='';
const ler=()=>{const v=+si.value,k=perto(v,.06),t=v.toFixed(1).replace('.',',');if(t!==antes){antes=t;escreve(fr,t)}bot.forEach(b=>b.setAttribute('aria-pressed',b.dataset.estF===k));pl.classList.toggle('chiado',!k);if(k){q('[data-est]').textContent=EST[k][0];q('[data-mus]').textContent=EST[k][1]}};
let anda=0;const vai=alvo=>{cancelAnimationFrame(anda);const de=+si.value,t0=performance.now(),dur=Math.min(1500,420+Math.abs(alvo-de)*70);const passo=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/dur)),z=k<.5?2*k*k:1-(2-2*k)**2/2;si.value=de+(alvo-de)*z;si.dispatchEvent(new Event('input'));if(k<1)anda=requestAnimationFrame(passo)};passo(performance.now())};
const encaixa=()=>{const k=perto(+si.value,.9);if(k&&Math.abs(k-si.value)>.04)vai(+k)};
si.addEventListener('input',ler);si.addEventListener('change',encaixa);bot.forEach(b=>b.addEventListener('click',()=>vai(+b.dataset.estF)));
gi.addEventListener('pointerdown',()=>cancelAnimationFrame(anda));gi.addEventListener('pointermove',ler);for(const n of ['pointerup','pointercancel'])gi.addEventListener(n,()=>{ler();encaixa()});
/* volume acende do meio para os lados */
const nivel=()=>luz.forEach(i=>i.classList.toggle('on',+i.dataset.d<=+vo.value&&+vo.value>0));vo.addEventListener('input',nivel);nivel();ler();
/* dashboard: as varetas crescem, as do meio primeiro */
const S=JSON.parse(q('[data-dash]').dataset.dash),va=qq('.raio'),N=va.length,num=q('[data-visor]');let de=S.hoje.s,an=0;
const cunha=(r1,a,b)=>{const p=(r,t)=>`${(160-Math.cos(t)*r).toFixed(2)} ${(164-Math.sin(t)*r).toFixed(2)}`;return `M${p(1,a)}L${p(r1,a)}A${r1} ${r1} 0 0 1 ${p(r1,b)}L${p(1,b)}Z`};
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{const x=S[b.dataset.serie],ini=de.slice(),t0=performance.now();escreve(num,x.v);cancelAnimationFrame(an);
  const passo=t=>{let fim=true;de=x.s.map((v,i)=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0-Math.abs(i-6.5)*42)/520));if(k<1)fim=false;const z=1-(1-k)**4,y=ini[i]+(v-ini[i])*z;va[i].setAttribute('d',cunha(38+y/90*116,Math.PI*i/N+.012,Math.PI*(i+1)/N-.012));return y});if(!fim)an=requestAnimationFrame(passo)};passo(performance.now())}));
/* contato: depois do envio, as portas se fecham e voltam a abrir */
const ct=q('form[data-form=contato]'),av=q('.aviso',ct);ct.addEventListener('submit',()=>setTimeout(()=>{if(av.hidden||calmo)return;ct.classList.remove('fecha');void ct.offsetWidth;ct.classList.add('fecha')}));
ct.addEventListener('animationend',e=>{if(e.animationName==='fecha')ct.classList.remove('fecha')});
/* admin */
const fa=q('form[data-form=cliente]'),pr=q('[data-preco]'),preco=()=>requestAnimationFrame(()=>escreve(pr,q('[data-r-valor]',fa).textContent.replace(/[^\d.]/g,'')));
qq('[name=plano]',fa).forEach(p=>p.addEventListener('change',preco));fa.addEventListener('reset',()=>setTimeout(preco));
};
