// Par de portas em marchetaria, desenho próprio: uma fonte de arcos sobre base em degraus, com raios atrás. Uso: node deco-porta.js pasta/
// Sai: ids.png (cada madeira uma cor), dir.png (direção do veio), metal.png (filetes)
const {Resvg}=require('@resvg/resvg-js'),fs=require('fs'),out=process.argv[2];
const W=1000,H=1250,P=n=>`rgb(${n*20},0,0)`;            // 0 ébano 1 mogno 2 raiz âmbar 3 bordo claro 4 jacarandá
const esp=f=>f(1)+f(-1);                                 // tudo é desenhado de um lado e espelhado no eixo
const X=(s,x)=>500+s*x;
let cor=[],met=[],ang=[];
const add=(d,m,a)=>{met.push(`<path d="${d}" fill="#000"/>`);cor.push(`<path d="${d}" fill="${P(m)}"/>`);ang.push(`<path d="${d}" fill="rgb(${a??90},0,0)"/>`)};
const fio=(d,w=5)=>met.push(`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}"/>`);
// raios atrás, saindo do pé da fonte
const cy=1010,N=11;for(const s of [1,-1])for(let i=0;i<N;i++){const a0=i/N*Math.PI/2,a1=(i+1)/N*Math.PI/2,R=1500,p=a=>`${X(s,Math.sin(a)*R)} ${cy-Math.cos(a)*R}`;
  add(`M500 ${cy}L${p(a0)}L${p(a1)}Z`,[1,0][i%2],Math.round(90+s*(90-(90-(a0+a1)*90/Math.PI))));fio(`M500 ${cy}L${p(a0)}`,3)}
// arcos: dois andares concêntricos de cada lado
const andar=(cx,y0,raios,pes,ms)=>{for(const s of [1,-1]){raios.forEach((r,i)=>{const r2=raios[i+1]??0,f=(q,e)=>`M${X(s,cx-q)} ${cy}V${y0}A${q} ${q} 0 0 ${s>0?1:0} ${X(s,cx+q)} ${y0}V${e}`;
   add(f(r,pes[i])+`H${X(s,cx-r)}Z`,ms[i],90)});raios.forEach((r,i)=>{fio(`M${X(s,cx-r)} ${cy}V${y0}A${r} ${r} 0 0 ${s>0?1:0} ${X(s,cx+r)} ${y0}V${pes[i]}`,i?5:8);
   })}};
const degr=(cx,y0,raios,pes,ms)=>{andar(cx,y0,raios,pes,ms)};
degr(232,372,[204,168,132,96,60,24],[1010,1010,1010,1010,1010,1010],[3,0,2,1,3,0]);
degr(268,700,[168,136,104,72,40],[1010,1010,1010,1010,1010],[4,3,0,2,1]);
degr(300,900,[136,104,72,40],[1010,1010,1010,1010],[3,0,2,0]);
// gotas no alto dos arcos
for(const s of [1,-1])for(const [x,y,r] of [[232,120,17],[232,76,11],[232,43,7]]){const c=`M${X(s,x)-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;add(c,3,90);fio(c,4)}
// haste central em divisas
for(let i=0;i<9;i++){const y=250+i*82,w=28;for(const s of [1,-1]){const d=`M500 ${y+0}L${X(s,w)} ${y+30}V${y+112}L500 ${y+82}Z`;add(d,[2,0][i%2],90+s*35);fio(d,3)}}
for(const s of [1,-1]){const d=`M500 168L${X(s,28)} 280L500 250Z`;add(d,3,90);fio(d,4)}
// base em degraus
[[478,1190,1250,0],[478,1138,1190,4],[398,1094,1138,2],[318,1052,1094,0],[238,1010,1052,3]].forEach(([w,a,b,m])=>{const d=`M${500-w} ${a}H${500+w}V${b}H${500-w}Z`;add(d,m,0);fio(d,5)});
fio(`M0 1010H1000`,6);
// caneluras no degrau maior e no pé
for(let x=60;x<=940;x+=40)fio(`M${x} 1200V1240`,4);
// moldura de cada folha: três filetes, canto em degrau
const mold=(x0,x1)=>{const y0=8,y1=1242,m=(k,q)=>`M${x0+k+q} ${y0+k}H${x1-k-q}V${y0+k+q/2}H${x1-k-q/2}V${y0+k+q}H${x1-k}V${y1-k-q}H${x1-k-q/2}V${y1-k-q/2}H${x1-k-q}V${y1-k}H${x0+k+q}V${y1-k-q/2}H${x0+k+q/2}V${y1-k-q}H${x0+k}V${y0+k+q}H${x0+k+q/2}V${y0+k+q/2}H${x0+k+q}Z`;return m};
for(const [a,b] of [[0,500],[500,1000]]){const m=mold(a,b);const d=`M${a} 0H${b}V1250H${a}Z`+m(13,40);cor.push(`<path fill-rule="evenodd" d="${d}" fill="${P(0)}"/>`);ang.push(`<path fill-rule="evenodd" d="${d}" fill="rgb(90,0,0)"/>`);met.push(`<path fill-rule="evenodd" d="${d}" fill="#000"/>`,`<path d="${m(13,40)}" fill="none" stroke="#fff" stroke-width="6"/>`,`<path d="${m(4,40)}" fill="none" stroke="#fff" stroke-width="2.5"/>`)}
const svg=(b,f)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${b}"/>${f}</svg>`;
// o metal não passa por cima da moldura preta
const corte=`<defs><clipPath id="k"><path d="M0 0H1000V1250H0Z"/></clipPath></defs>`;
fs.mkdirSync(out,{recursive:true});
const sal=(n,s)=>fs.writeFileSync(out+'/'+n,new Resvg(s,{fitTo:{mode:'width',value:2000},shapeRendering:n==='metal.png'?2:1}).render().asPng());
const M=met.length-6;
sal('ids.png',svg(P(0),cor.join('')).replace('<svg ','<svg shape-rendering="crispEdges" '));sal('dir.png',svg('rgb(90,0,0)',ang.join('')).replace('<svg ','<svg shape-rendering="crispEdges" '));
sal('metal.png',svg('#000',corte+`<g clip-path="url(#k)">${met.slice(0,M).join('')}</g>`+met.slice(M).join('')));
