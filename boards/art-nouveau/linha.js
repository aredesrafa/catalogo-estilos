// A linha em chicote: um traço de espessura viva, que engrossa no meio e termina enrolado. Desenho próprio.
const f=n=>n.toFixed(1);
const bez=([a,b,c,d],t)=>{const u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])};
const curva=q=>{let s=`M${f(q[0][0])} ${f(q[0][1])}`;for(let i=0;i<q.length-1;i++){const a=q[i-1]||q[i],b=q[i],c=q[i+1],e=q[i+2]||c;s+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return s};
// w: meia espessura no começo, no meio e no fim
const chicote=(q,w,n=44)=>{const p=[];for(let i=0;i<=n;i++){const t=i/n*(q.length-1),k=Math.min(q.length-2,Math.floor(t)),a=q[k-1]||q[k],b=q[k],c=q[k+1],e=q[k+2]||c;p.push(bez([b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6],c],t-k))}
 const L=[],R=[];p.forEach((o,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],k=Math.hypot(dx,dy)||1,t=i/n,g=t<.5?w[0]+(w[1]-w[0])*Math.sin(t*Math.PI):w[2]+(w[1]-w[2])*Math.sin(t*Math.PI);L.push([o[0]-dy/k*g,o[1]+dx/k*g]);R.unshift([o[0]+dy/k*g,o[1]-dx/k*g])});return curva(L)+'L'+curva(R).slice(1)+'Z'};
const folha=(x,y,c,l,a,cor,op=1)=>`<path transform="translate(${x} ${y}) rotate(${a})" fill="${cor}" stroke="#17302c" stroke-width="2" stroke-linejoin="round" d="M0 0C${c*.3} ${-l} ${c*.78} ${-l*.9} ${c} ${-l*.1}C${c*.7} ${l*.5} ${c*.3} ${l*.5} 0 0Z"/>`;
module.exports={curva,chicote,folha,f};
