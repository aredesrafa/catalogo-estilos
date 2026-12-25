// As estampas do board de Memphis Design, desenhadas do zero: cada estação da rádio tem o seu laminado, e o motivo diz o que toca.
// Uso: node cenas/memphis-estampas.js <pasta para os png do Blender>   (grava também boards/memphis-design/*.webp)
const {Resvg}=require('@resvg/resvg-js'),sharp=require('sharp'),fs=require('fs'),R=__dirname+'/../',N=240;
const C={K:'#17151a',W:'#f7f3ea',V:'#e5412d',Y:'#f7c325',T:'#18a08f',R:'#f5a3b5',A:'#3d78d8',L:'#b7a6ea',M:'#bfe3cf'};
const sorte=s=>()=>{s|=0;s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// pontos espalhados sem se tocar, num azulejo que emenda
const espalha=(semente,dist,max=4000)=>{const r=sorte(semente),p=[];for(let i=0;i<max;i++){const x=r()*N,y=r()*N;if(p.every(q=>{const a=Math.abs(q.x-x),b=Math.abs(q.y-y);return Math.hypot(Math.min(a,N-a),Math.min(b,N-b))>dist}))p.push({x,y,r:r(),s:r(),i:p.length})}return p};
const azulejo=(fundo,pontos,motivo)=>{let s='';for(const q of pontos)for(const dx of[-N,0,N])for(const dy of[-N,0,N]){const x=q.x+dx,y=q.y+dy;if(x>-40&&x<N+40&&y>-40&&y<N+40)s+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${Math.floor(q.r*8)*45+12})">${motivo(q)}</g>`}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}"><path fill="${fundo}" d="M0 0H${N}V${N}H0Z"/>${s}</svg>`};
const grade=(fundo,nx,ny,motivo,tijolo=0)=>{let s='';const w=N/nx,h=N/ny;for(let j=-1;j<=ny;j++)for(let i=-1;i<=nx;i++){const a=(i+nx)%nx,b=(j+ny)%ny;s+=`<g transform="translate(${((i+.5+(b%2?tijolo:0))*w).toFixed(2)} ${((j+.5)*h).toFixed(2)})">${motivo(a,b,b*nx+a)}</g>`}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}"><path fill="${fundo}" d="M0 0H${N}V${N}H0Z"/>${s}</svg>`};
const E={
 // Rádio Oitava, piano: martelos de feltro em fila, cabeça para cima e para baixo, uns fora do prumo
 martelo:grade(C.W,8,4,(a,b,i)=>`<g transform="rotate(${(a%2?180:0)+[0,0,14,0,-16,0,0,9][(i*5+b)%8]})"><path d="M0 23V-6" stroke="${C.K}" stroke-width="4.6"/><path d="M-10.5 -10a10.5 10.5 0 0 1 21 0v9h-21z" fill="${(i*7+b*3)%11===2||(i*7+b*3)%11===6?C.V:(i*7+b*3)%11===9?C.Y:C.K}"/></g>`,.5),
 // Cais FM, boletim do mar: marola quebrada, com boia na crista
 boia:grade(C.A,4,6,(a,b,i)=>`<path d="M-30 6L-15 -8 0 6 15 -8 30 6" fill="none" stroke="${b%2?C.K:C.W}" stroke-width="7" stroke-dasharray="${[58,72,47,82][(i*3+b)%4]} 14"/>${(a*2+b)%6===3?`<path d="M3 -9h24a12 12 0 0 1-24 0z" fill="${C.V}" transform="translate(0 -3)"/><path d="M9 -14h12v-9h-12z" fill="${C.Y}"/>`:''}`,.5),
 // Norte FM, jazz: escada que perde o passo
 contra:grade(C.Y,4,5,(a,b,i)=>`<path d="M-24 17v-13h16v-13h16v-13h16" fill="none" stroke="${C.K}" stroke-width="7"/><path d="${(i*3+b)%5===1?'M8 6h17v13h-17z':'M10 8h13v9h-13z'}" fill="${(i*3+b)%5===1?C.V:(i*3+b)%5===3?C.T:C.Y}"/>${(i+b)%3?'':`<path d="M-24 -20h11v11h-11z" fill="${C.T}"/>`}`,.5),
 // Vila FM, conversa de esquina: vírgulas em par, uma responde a outra
 prosa:grade(C.T,5,5,(a,b,i)=>`<g transform="rotate(${[0,90,0,180,90,270,0,90][(a*3+b*5)%8]})">${[0,180].map((g,k)=>`<path transform="rotate(${g}) translate(-9.5 0)" d="M-9 -3a9 9 0 1 1 11.5 8.800C1.5 11-2.5 15.5-8.5 16.500c3-3.5 3.8-6.5 2.8-9A9 9 0 0 1-9 -3z" fill="${k?C.K:[C.W,C.R,C.W,C.Y][(a*3+b*3+(a*b)%3)%4]}"/>`).join('')}</g>`),
 // neutro, para bases: lascas
 lasca:azulejo('#ece7dd',espalha(21,15),q=>`<path d="M-4.5 3L-1 -4.5 5 -1.5 2.5 4z" fill="${['#17151a','#8d8791','#17151a','#e5412d','#8d8791'][q.i%5]}" transform="scale(${(.6+q.s*.7).toFixed(2)})"/>`),
};
module.exports={C,E};
if(require.main===module)(async()=>{const D=process.argv[2];for(const k in E){const b=w=>new Resvg(E[k],{fitTo:{mode:'width',value:w}}).render().asPng();fs.writeFileSync(`${D}/${k}.png`,b(1200));if(k!=="lasca")await sharp(b(480)).webp({quality:90}).toFile(`${R}boards/memphis-design/${k}.webp`)}})();
