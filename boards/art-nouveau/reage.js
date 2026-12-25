/* Art Nouveau: a haste cresce, a luz anda atrás do vidro e o gráfico se recorta de novo. O comum fica em vivo(), que roda antes. */
window.reage=(raiz,calmo)=>{
const q=(s,r=raiz)=>r.querySelector(s),qq=(s,r=raiz)=>[...r.querySelectorAll(s)];
/* player: tempo 0 a 120. A libélula pousa na mesma curva que o HTML desenhou */
const pl=q('[data-player]'),t=q('[data-tempo]'),lib=q('.lib'),corte=q('[data-corte]'),fo=qq('.fo'),jan=q('[data-jan]');
const hy=k=>58+24*Math.sin(k*7.6+.5)*(1-.28*k)-k*10;let solta=true;
const luz=(x,y)=>{jan.style.setProperty('--lx',x.toFixed(1)+'%');jan.style.setProperty('--ly',y.toFixed(1)+'%')};
const arco=k=>{luz(14+k*72,58-Math.sin(k*Math.PI)*34)};
const cresce=v=>{const k=v/120,x=14+k*312,y=hy(k),d=(hy(k+.01)-hy(k-.01))/(.02*312);lib.style.left=(x/3.6).toFixed(2)+'%';lib.style.setProperty('--py',(y/1.12).toFixed(2)+'%');lib.style.setProperty('--pr',(Math.atan(d)*180/Math.PI).toFixed(1)+'deg');corte.setAttribute('width',x.toFixed(1));fo.forEach(f=>f.classList.toggle('on',+f.dataset.t<=k+.012));if(solta)arco(k)};
/* os botões de 15 minutos já mudaram o valor em vivo(); aqui a libélula vai atrás, sem pulo */
let de=+t.value,an=0;const voa=()=>{cancelAnimationFrame(an);const a=de,al=+t.value,t0=performance.now(),passo=n=>{const k=calmo?1:Math.min(1,Math.max(0,(n-t0)/650));de=a+(al-a)*(1-(1-k)**3);cresce(de);if(k<1)an=requestAnimationFrame(passo)};passo(performance.now())};
t.addEventListener('input',()=>{cancelAnimationFrame(an);de=+t.value;cresce(de)});qq('[data-salto]').forEach(b=>b.addEventListener('click',voa));cresce(de);
/* a luz segue o dedo ou o ponteiro e depois volta para a hora */
let alvo=null,px=43,py=34,ql=0;const segue=()=>{if(!alvo){ql=0;return}px+=(alvo[0]-px)*.14;py+=(alvo[1]-py)*.14;luz(px,py);ql=Math.abs(alvo[0]-px)+Math.abs(alvo[1]-py)>.2?requestAnimationFrame(segue):0};
jan.addEventListener('pointermove',e=>{const r=jan.getBoundingClientRect();solta=false;if(!alvo){px=parseFloat(jan.style.getPropertyValue('--lx'))||43;py=parseFloat(jan.style.getPropertyValue('--ly'))||34}alvo=[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100];if(calmo)luz(...alvo);else if(!ql)ql=requestAnimationFrame(segue)});
jan.addEventListener('pointerleave',()=>{alvo=null;solta=true;arco(t.value/120)});
/* tocando, o tempo anda sozinho, devagar */
if(!calmo){const id=setInterval(()=>{if(!raiz.host||!raiz.host.isConnected){clearInterval(id);return}if(pl.classList.contains('pausado')||document.hidden||raiz.activeElement===t||+t.value>=120)return;t.value=+t.value+1;t.dispatchEvent(new Event('input'))},4000)}
/* dashboard: a curva recorta os vidros */
const S=JSON.parse(q('[data-dash]').dataset.dash),ceu=qq('.ceu'),ag=qq('.agua'),fio=q('[data-fio]'),N=S.hoje.s.length;let s0=S.hoje.s,a2=0;
const X=i=>i/(N-1)*300,Y=v=>172-v/90*138,f=n=>n.toFixed(1),tom=v=>v>70?'#ecb04a':v>50?'#b9a2de':v>30?'#8a6cc4':v>18?'#5f7fb8':'#4d9b8c';
const curva=p=>{let s=`M${f(p[0][0])} ${f(p[0][1])}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;s+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return s};
const pinta=s=>{for(let i=0;i<N-1;i++){const a=X(i),b=X(i+1),k=i%2?5:-5,m=-k,y=Y(s[i]),z=Y(s[i+1]);ceu[i].setAttribute('d',`M${f(a)} -2C${f(a+k)} 30 ${f(a-k)} ${f(y-20)} ${f(a)} ${f(y)}L${f(b)} ${f(z)}C${f(b-m)} ${f(z-20)} ${f(b+m)} 30 ${f(b)} -2Z`);ag[i].setAttribute('d',`M${f(a)} ${f(y)}L${f(b)} ${f(z)}C${f(b+m)} ${f(z+14)} ${f(b-m)} 170 ${f(b)} 182L${f(a)} 182C${f(a-k)} 170 ${f(a+k)} ${f(y+14)} ${f(a)} ${f(y)}Z`);ag[i].setAttribute('fill',tom(s[i+1]))}fio.setAttribute('d',curva(s.map((v,i)=>[X(i),Y(v)])))};
qq('[data-serie]').forEach(b=>b.addEventListener('click',()=>{const x=S[b.dataset.serie].s,ini=s0.slice(),t0=performance.now();cancelAnimationFrame(a2);const passo=n=>{let fim=true;s0=x.map((v,i)=>{const k=calmo?1:Math.min(1,Math.max(0,(n-t0-i*28)/620));if(k<1)fim=false;return ini[i]+(v-ini[i])*(k<.5?4*k**3:1-(2-2*k)**3/2)});pinta(s0);if(!fim)a2=requestAnimationFrame(passo)};passo(performance.now())}));
/* campos: certo floresce */
qq('.campo').forEach(c=>{const e=q('input,textarea,select',c),ve=()=>{const v=e.value.trim();c.classList.toggle('certo',!!v&&!c.classList.contains('falha')&&(e.type!=='email'||/^\S+@\S+\.\S{2,}$/.test(v))&&(e.type!=='tel'||v.replace(/\D/g,'').length>9)&&(e.dataset.mascara!=='cnpj'||v.length===18))};
  e.addEventListener('input',()=>requestAnimationFrame(ve));e.addEventListener('blur',()=>setTimeout(ve));e.form.addEventListener('submit',()=>setTimeout(ve));e.form.addEventListener('reset',()=>setTimeout(ve));ve()});
};
