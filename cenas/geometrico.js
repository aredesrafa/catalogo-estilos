// Módulos do Abstract Geometric em SVG: uma forma por quadrado, girada em passos de 90 graus.
// Uso: node geometrico.js saida.png   (hero 1536x1024)
const C={K:'#0f1f1a',G:'#00573f',O:'#ff4b1f',P:'#ffb7ce',S:'#8ecbff',W:'#fffdf7'};
// t: f cheio, q quarto, l folha, m meio, t triângulo, c círculo, r anel (quarto vazado), z vazio
const forma=(t,k,f,b)=>({z:'',f:`<path d="M0 0H${k}V${k}H0Z" fill="${f}"/>`,q:`<path d="M0 ${k}A${k} ${k} 0 0 1 ${k} 0V${k}Z" fill="${f}"/>`,l:`<path d="M0 ${k}A${k} ${k} 0 0 1 ${k} 0A${k} ${k} 0 0 1 0 ${k}Z" fill="${f}"/>`,
 m:`<path d="M0 ${k}V${k/2}A${k/2} ${k/2} 0 0 1 ${k} ${k/2}V${k}Z" fill="${f}"/>`,h:`<path d="M0 ${k}A${k/2} ${k/2} 0 0 1 ${k} ${k}Z" fill="${f}"/>`,t:`<path d="M0 0L${k} ${k}H0Z" fill="${f}"/>`,c:`<circle cx="${k/2}" cy="${k/2}" r="${k/2}" fill="${f}"/>`,p:`<circle cx="${k/2}" cy="${k/2}" r="${k/4}" fill="${f}"/>`,
 r:`<path d="M0 ${k}A${k} ${k} 0 0 1 ${k} 0V${k/2}A${k/2} ${k/2} 0 0 0 ${k/2} ${k}Z" fill="${f}"/>`}[t]);
const tile=(x,y,k,s)=>{const[t,g,f,b]=s;return `<g transform="translate(${x} ${y})">${b?`<path d="M0 0H${k}V${k}H0Z" fill="${C[b]}" stroke="${C[b]}" stroke-width=".7"/>`:''}<g transform="rotate(${g*90} ${k/2} ${k/2})">${forma(t,k,C[f]||f)}</g></g>`};
module.exports={C,forma,tile};
if(require.main===module){const {Resvg}=require('@resvg/resvg-js'),fs=require('fs');const u=128;
 const T=(x,y,n,s)=>tile(x*u,y*u,n*u,[s[0],+s[1],s[2],s[3]]);
 // painel de 8 por 8: módulos de 4, 2 e 1. O disco é o mesmo painel, girado.
 const L=[[0,0,4,'q0OW'],[4,0,4,'q1GS'],[0,4,4,'q3KS'],[4,4,4,'q2PO'],
 [2,2,2,'r0WK'],[4,2,2,'l1OP'],[2,4,2,'q2WG'],[4,4,2,'m1WK'],[6,0,2,'h2WG'],[6,6,2,'q0WG'],[0,6,2,'t0OW'],
 [2,2,1,'q0PG'],[3,3,1,'q2SO'],[5,3,1,'c0KW'],[4,5,1,'q1OS'],[7,5,1,'l0KP'],[6,5,1,'l1KP'],[1,5,1,'p0OS'],[0,2,1,'t2SK'],[7,2,1,'t1OW'],[3,6,1,'l1GW'],[3,7,1,'l0GW'],[2,7,1,'r3KO'],[5,1,1,'p0KP']].map(([x,y,n,s])=>T(x,y,n,s)).join('');
 const g=+(process.argv[3]||200),R=3.5*u;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1536 1024"><defs><clipPath id="d"><circle cx="${4*u}" cy="${4*u}" r="${R}"/></clipPath><g id="m">${L}</g></defs><path d="M0 0H1536V1024H0Z" fill="${C.P}"/>${tile(0,6*u,2*u,['q',1,'G','P'])}${tile(2*u,7*u,u,['q',0,'O','P'])}<g transform="translate(${4*u} 0)"><use xlink:href="#m"/><g transform="rotate(${g} ${4*u} ${4*u})"><g clip-path="url(#d)"><use xlink:href="#m"/></g></g></g></svg>`;
 fs.writeFileSync(process.argv[2].replace('.png','.svg'),svg);fs.writeFileSync(process.argv[2],new Resvg(svg).render().asPng())}
