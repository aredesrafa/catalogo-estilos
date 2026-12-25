// O shader da membrana do Liquid Design (boards/liquid-design/reage.js) refeito em JavaScript, só para a foto do board sem navegador.
const mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},m3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)),nor=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
exports.pinta=(W,H,t)=>{
 const bola=(x,y,cx,cy,sx,sy)=>Math.exp(-(((x-cx)/sx)**2+((y-cy)/sy)**2)),d=mix(.16,.56,t);
 const campo=(x,y)=>bola(x,y,-d,-.12+t*.09,.34,.31)*1.10+bola(x,y,d,.19-t*.1,.34,.29)*1.14+bola(x,y,.01,-.025,.29,.19)*.2*(1-t*.72),alt=(x,y)=>Math.sqrt(Math.max(0,campo(x,y)-.41))*.58;
 const fundo=(x,y)=>{const o=y+.10*Math.sin(x*3.1+.6)+.05*Math.sin(x*6.7-y*2.3),q=(y+.24*x+.13)/.31,a=Math.abs((((o*6.2)%1)+1)%1-.5),g=1-ss(.02,.075,a),c=m3([.036,.15,.185],[.07,.27,.29],Math.exp(-q*q)*.74);return[c[0]+.10*g*.42,c[1]+.185*g*.42,c[2]+.164*g*.42]};
 const meia=a=>nor([a[0],a[1],a[2]+1]),l1=meia(nor([-.62,.74,.20])),l2=meia(nor([.70,.62,.16])),l3=nor([.30,-.86,.22]),out=Buffer.alloc(W*H*3);
 for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k+=3){const x=(2*(i+.5)-W)/W*1.06,y=(H-2*(j+.5))/W*1.06-.21,v=campo(x,y);let c=fundo(x,y).map(n=>n*(1-.32*ss(.14,.53,campo(x-.02,y+.06))));
  if(v>=.39){const h=alt(x,y),e=.008,n=nor([alt(x-e,y)-alt(x+e,y),alt(x,y-e)-alt(x,y+e),2*e]),z=1-n[2],o=.30+h*.2,r=fundo(x-n[0]*o,y-n[1]*o);
   const cit=ss(-.25,.95,n[0]*.62+n[1]*.55+x*.55),luz=ss(-.7,1,n[1]*.8-n[0]*.35),h1=Math.pow(Math.max(dot(n,l1),0),70),h2=Math.pow(Math.max(dot(n,l2),0),46),b=Math.pow(Math.max(dot(n,l3),0),3.2),th=1-ss(.412,.45,v);
   const corpo=m3([.02,.34,.40],[.62,.80,.16],cit),q=r.map((f,a)=>f*1.55+corpo[a]*(.11+.62*luz*(.35+z))+[.10,.62,.60][a]*b*.55*(1-cit*.4)+[.86,1,.95][a]*h1*.95+[.95,1,.55][a]*h2*.8+[.70,.98,.72][a]*th*.5);
   c=m3(c,q.map(a=>Math.min(1,Math.max(0,a))),ss(.397,.42,v))}
  for(let a=0;a<3;a++)out[k+a]=Math.min(255,Math.max(0,c[a]*255))}
 return out};
