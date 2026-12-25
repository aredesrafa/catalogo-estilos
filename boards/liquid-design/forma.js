/* Forma líquida do board: o conteúdo pesa, a superfície se ajusta.
   Cada bloco de texto ou botão entra como uma caixa num campo de distância; a união suave dessas caixas faz os elementos próximos
   se juntarem por um pescoço e os distantes se soltarem. O contorno sai como caminho de SVG, então vale em qualquer navegador,
   sem filtro e sem perder nitidez. A mesma conta desenha a lente de vidro. Código próprio; o princípio está em CREDITOS.txt.
   Sem dependência do navegador: roda também em Node, para a foto do board. */
(casa=>{
const lim=(v,a,b)=>v<a?a:v>b?b:v;
/* distância até uma forma: caixa com quatro raios, ou círculo quando vier só r */
const dist=(s,px,py)=>{
 if(s.w===undefined)return Math.hypot(px-s.x,py-s.y)-s.r;
 const hx=s.w/2,hy=s.h/2,x=px-s.x-hx,y=py-s.y-hy,q=s.r,r=Math.min(x<0?(y<0?q[0]:q[3]):(y<0?q[1]:q[2]),hx,hy);
 const a=(x<0?-x:x)-hx+r,b=(y<0?-y:y)-hy+r;
 return (a>0&&b>0?Math.sqrt(a*a+b*b):Math.max(a,b))-r};
/* união suave: k é o alcance da tensão superficial, em px */
const junta=(a,b,k)=>{const h=k-(a<b?b-a:a-b);return (a<b?a:b)-(h>0?h*h/k/4:0)};
/* respiro do contorno: ondas longas que não se repetem, para nenhuma borda sair reta */
const onda=(x,y,l)=>(Math.sin(x/l+1.3)+Math.sin(y/l*1.27+.4)+Math.sin((x*.8-y*.63)/l*1.61+2.2))/3;
const campo=(formas,c)=>{const k=Math.max(c.k,.01);return (x,y)=>{let d=1e6;for(const s of formas)d=junta(d,dist(s,x,y)-(s.i||0),k);
 if(c.a)d+=c.a*onda(x+(c.f||0),y,c.l||120);if(c.dentro)d=Math.max(d,c.dentro(x,y));return d}};
/* contorno do campo em caminho de SVG: malha, cruzamentos e curva pelos pontos médios */
const contorno=(f,X0,Y0,X1,Y1,p=5)=>{
 const n=Math.max(2,Math.ceil((X1-X0)/p)),m=Math.max(2,Math.ceil((Y1-Y0)/p)),L=n+1,v=new Float32Array(L*(m+1));
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)v[j*L+i]=i&&j&&i<n&&j<m?f(X0+i*p,Y0+j*p):1;
 const liga=new Map(),pt=new Map(),H=(i,j)=>{const c=(j*L+i)*2;if(!pt.has(c)){const a=v[j*L+i],b=v[j*L+i+1];pt.set(c,[X0+(i+a/(a-b))*p,Y0+j*p])}return c},
  V=(i,j)=>{const c=(j*L+i)*2+1;if(!pt.has(c)){const a=v[j*L+i],b=v[(j+1)*L+i];pt.set(c,[X0+i*p,Y0+(j+a/(a-b))*p])}return c};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const a=v[j*L+i]<0,b=v[j*L+i+1]<0,c=v[(j+1)*L+i+1]<0,d=v[(j+1)*L+i]<0,t=(a?8:0)|(b?4:0)|(c?2:0)|(d?1:0);if(!t||t===15)continue;
  const N=()=>H(i,j),S=()=>H(i,j+1),O=()=>V(i,j),E=()=>V(i+1,j),s=(de,pa)=>liga.set(de,pa),meio=v[j*L+i]+v[j*L+i+1]+v[(j+1)*L+i+1]+v[(j+1)*L+i]<0;
  /* sempre com o líquido à direita do traço */
  if(t===8)s(O(),N());else if(t===4)s(N(),E());else if(t===2)s(E(),S());else if(t===1)s(S(),O());
  else if(t===12)s(O(),E());else if(t===6)s(N(),S());else if(t===3)s(E(),O());else if(t===9)s(S(),N());
  else if(t===7)s(N(),O());else if(t===11)s(E(),N());else if(t===13)s(S(),E());else if(t===14)s(O(),S());
  else if(t===10){if(meio){s(O(),S());s(E(),N())}else{s(O(),N());s(E(),S())}}
  else{if(meio){s(N(),O());s(S(),E())}else{s(N(),E());s(S(),O())}}}
 let saida='';const r=q=>Math.round(q*10)/10;
 while(liga.size){const ini=liga.keys().next().value,P=[];let c=ini;while(liga.has(c)){P.push(pt.get(c));const d=liga.get(c);liga.delete(c);c=d}
  const Q=P.filter((q,i)=>{const o=P[(i+1)%P.length];return Math.hypot(q[0]-o[0],q[1]-o[1])>p*.28});if(Q.length<4)continue;
  const M=(a,b)=>r((a[0]+b[0])/2)+' '+r((a[1]+b[1])/2);saida+='M'+M(Q[Q.length-1],Q[0]);
  for(let i=0;i<Q.length;i++)saida+='Q'+r(Q[i][0])+' '+r(Q[i][1])+' '+M(Q[i],Q[(i+1)%Q.length]);saida+='Z'}
 return saida};
/* "k 30, a 4" vira {k:30,a:4}; "r 40 20 60 30" vira lista */
const le=t=>{const o={};for(const p of (t||'').split(',')){const[c,...v]=p.trim().split(/\s+/);if(c)o[c]=v.length>1?v.map(Number):isNaN(v[0])?v[0]:+v[0]}return o};
const quatro=v=>Array.isArray(v)?v:[v||0,v||0,v||0,v||0];
/* caixa medida + ajustes escritos no HTML = formas. i engorda (cima, direita, baixo, esquerda); o pendura bolhas: x y raio, em fração da caixa */
const formas=(b,g,mais=0)=>{const i=quatro(g.i).map(v=>v+mais),r=quatro(g.r===undefined?999:g.r),x=b.x-i[3],y=b.y-i[0],w=b.w+i[1]+i[3],h=b.h+i[0]+i[2],s=[{x,y,w,h,r}];
 if(g.o)for(let n=0;n+2<g.o.length;n+=3)s.push({x:x+w*g.o[n],y:y+h*g.o[n+1],r:g.o[n+2]});return s};
/* lente: para cada ponto, de onde vem a cor de trás. A borda puxa a cena para dentro e separa as cores; o miolo quase não mexe */
const LENTE={borda:20,forca:.95,queda:2,disp:.08,sat:1.25,luz:.9,tinta:[190,240,228],vela:.07,fio:.85};
/* o campo é medido numa malha de 3 px e interpolado: a superfície é lisa, e assim a lente acompanha o dedo */
const mapa=(f,w,h,esc,op={})=>{const o={...LENTE,...op},W=Math.round(w*esc),H=Math.round(h*esc),n=W*H,dx=new Float32Array(n),dy=new Float32Array(n),al=new Float32Array(n),br=new Float32Array(n);
 const s=3,L=Math.ceil(w/s)+4,A=Math.ceil(h/s)+4,v=new Float32Array(L*A);for(let j=0,q=0;j<A;j++)for(let i=0;i<L;i++,q++)v[q]=f((i-1)*s,(j-1)*s);
 for(let j=0,q=0;j<H;j++){const Y=(j+.5)/esc/s+1,b=Y|0,t=Y-b;for(let i=0;i<W;i++,q++){const X=(i+.5)/esc/s+1,a=X|0,u=X-a,k=b*L+a,p=(1-u)*(1-t),r=u*(1-t),c=(1-u)*t,g=u*t,m=z=>v[z]*p+v[z+1]*r+v[z+L]*c+v[z+L+1]*g,d=m(k);if(d>.8)continue;al[q]=lim(.5-d*esc,0,1);if(d<-o.borda)continue;
  let gx=m(k+1)-m(k-1),gy=m(k+L)-m(k-L);const G=Math.hypot(gx,gy)||1;gx/=G;gy/=G;const e=lim(1+d/o.borda,0,1),S=o.forca*o.borda*Math.pow(e,o.queda);dx[q]=-gx*S;dy[q]=-gy*S;
  const l=gx*-.55+gy*-.835,fio=lim(1.35-Math.abs(d+.85),0,1),halo=Math.pow(e,5)*.22;br[q]=fio*(.16+o.fio*Math.pow(Math.max(0,l),1.6)+.62*Math.pow(Math.max(0,-l),2.4))+halo*(l>0?l:-l*.6)}}
 return{W,H,esc,dx,dy,al,br,o}};
/* cena e saída em RGBA; a cena cobre a mesma área da lente com m px de folga em volta */
const refrata=(m,cena,cw,ch,folga,sai)=>{const{W,H,esc,dx,dy,al,br,o}=m,F=folga*esc,pega=(x,y,c)=>{x=lim(x,0,cw-1.001);y=lim(y,0,ch-1.001);const i=x|0,j=y|0,u=x-i,v=y-j,k=(j*cw+i)*4+c;return (cena[k]*(1-u)+cena[k+4]*u)*(1-v)+(cena[k+cw*4]*(1-u)+cena[k+cw*4+4]*u)*v};
 for(let j=0,q=0;j<H;j++)for(let i=0;i<W;i++,q++){const p=q*4;if(!al[q]){sai[p+3]=0;continue}const x=i+F,y=j+F,a=dx[q]*esc,b=dy[q]*esc,D=o.disp;
  let R=pega(x+a*(1+D),y+b*(1+D),0),G=pega(x+a,y+b,1),B=pega(x+a*(1-D),y+b*(1-D),2);const c=.213*R+.715*G+.072*B;
  R=(c+(R-c)*o.sat)*o.luz;G=(c+(G-c)*o.sat)*o.luz;B=(c+(B-c)*o.sat)*o.luz;const v=o.vela,f=Math.min(1,br[q]);
  R+=(o.tinta[0]-R)*v;G+=(o.tinta[1]-G)*v;B+=(o.tinta[2]-B)*v;sai[p]=R+(255-R)*f;sai[p+1]=G+(255-G)*f;sai[p+2]=B+(255-B)*f;sai[p+3]=al[q]*255}};
/* lê um corpo do HTML: para cada camada (caminho ou lente), as caixas que a formam. caixa(el) devolve {x,y,w,h} relativo ao corpo;
   movel(alvo,caixa) deixa a página animar a gota que segue a seleção */
const corpo=(el,caixa,movel=(a,b)=>b,k0)=>{const c=le(el.dataset.corpo),dono=n=>n.parentElement.closest('[data-corpo]')===el,solto=c.solto!==undefined&&(el.closest('.pausado')||el.getAttribute('aria-pressed')==='false');
 const itens=[...el.querySelectorAll('[data-g]')].filter(dono).map(n=>({g:le(n.dataset.g),b:caixa(n)})),k=k0===undefined?(solto?c.solto:c.k):k0,recuo=c.solto===undefined?0:-5*(c.k-k)/(c.k-c.solto);
 return{c,k,alvoK:solto?c.solto:c.k,camadas:[...el.querySelectorAll('[data-c]')].filter(dono).map(n=>{const fs=[];for(const i of itens)if((i.g.c||'base')===n.dataset.c&&i.b.w)fs.push(...formas(i.b,i.g,recuo));
  if(n.dataset.segue){let a=el.querySelector(n.dataset.segue);if(a&&a.matches('input[type=radio]'))a=a.closest('label');const b=a&&movel(n,caixa(a));if(b)fs.push(...formas(b,le('i '+(n.dataset.i||0)+', r '+(n.dataset.r||999))))}
  return{n,fs,f:campo(fs,{...c,k})}})}};
/* curva suave que passa por todos os pontos */
const fluida=P=>{const f=n=>n.toFixed(1);return P.map((p,i)=>{if(!i)return 'M'+f(p[0])+' '+f(p[1]);const a=P[i-1],b=P[Math.max(0,i-2)],c=P[Math.min(P.length-1,i+1)];return 'C'+f(a[0]+(p[0]-b[0])/6)+' '+f(a[1]+(p[1]-b[1])/6)+' '+f(p[0]-(c[0]-a[0])/6)+' '+f(p[1]-(c[1]-a[1])/6)+' '+f(p[0])+' '+f(p[1])}).join('')};
/* fio do tempo: o trecho tocado é líquido grosso que termina em gota; o resto é um filete com uma gota no fim */
const fio=(L,v)=>{const x=20+(L-40)*v,c=[{x:5,y:18,w:Math.max(2,x-5),h:14,r:quatro(7)},{x,y:25,r:17},{x:12,y:25,r:10}],r=[{x:L-9,y:25,r:5.5}],a=x+25;if(L-12-a>4)r.push({x:a,y:23,w:L-12-a,h:4,r:quatro(2)});
 return{cheio:contorno(campo(c,{k:26,a:2.6,l:11,f:-v*150}),-9,-3,L+6,54,3),resto:x>L-34?'':contorno(campo(r,{k:9}),0,0,L+4,50,2)}};
const F={corpo,fluida,fio,dist,junta,onda,campo,contorno,le,quatro,formas,mapa,refrata,lim,LENTE};
if(typeof module!=='undefined'&&module.exports)module.exports=F;else casa.FORMA=F;
})(typeof window!=='undefined'?window:globalThis);
