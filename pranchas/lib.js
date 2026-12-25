// Ajudantes para escrever as pranchas (SVG 800 x 1000) sem repetição.
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const at=o=>Object.entries(o||{}).filter(([,v])=>v!==undefined&&v!==null).map(([k,v])=>` ${k}="${v}"`).join('');
// texto: f fonte, s tamanho, w peso, c cor, a âncora, ls espaçamento, i itálico
const t=(x,y,str,o={})=>{const{f='Inter Tight',s=24,w=400,c='#000',a,ls,i,fb='sans-serif',...r}=o;
  return `<text x="${x}" y="${y}" font-family="'${f}',${fb}" font-size="${s}" font-weight="${w}" fill="${c}"${a?` text-anchor="${a==='m'?'middle':'end'}"`:''}${ls!==undefined?` letter-spacing="${ls}"`:''}${i?' font-style="italic"':''}${at(r)}>${esc(str)}</text>`};
const r=(x,y,w,h,c,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${at(o)}/>`;
const c=(x,y,q,f,o)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${at(o)}/>`;
const e=(x,y,a,b,f,o)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${at(o)}/>`;
const l=(x,y,X,Y,s,w=2,o)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${s}" stroke-width="${w}"${at(o)}/>`;
const p=(d,f='none',o)=>`<path d="${d}" fill="${f}"${at(o)}/>`;
const g=(o,...k)=>`<g${at(o)}>${k.flat(9).join('')}</g>`;
const n=(q,fn)=>Array.from({length:q},(_,i)=>fn(i)).join('');
// movimento: sempre num <g> próprio, sem atributo transform
const mv=(k,ox,oy,d,...kids)=>`<g class="a-${k}" style="transform-origin:${ox}px ${oy}px${d?`;animation-delay:${d}s`:''}">${kids.flat(9).join('')}</g>`;
const lg=(id,stops,x2=0,y2=1,o)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"${at(o)}>${stops.map(([q,k,op])=>`<stop offset="${q}" stop-color="${k}"${op!==undefined?` stop-opacity="${op}"`:''}/>`).join('')}</linearGradient>`;
const rg=(id,stops,cx=.5,cy=.5,q=.5,o)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${q}"${at(o)}>${stops.map(([q,k,op])=>`<stop offset="${q}" stop-color="${k}"${op!==undefined?` stop-opacity="${op}"`:''}/>`).join('')}</radialGradient>`;
const blur=(id,s)=>`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
// sombras: lista de [dx,dy,desfoque,cor,opacidade]
const sh=(id,list,m=.5)=>`<filter id="${id}" x="-${m*100}%" y="-${m*100}%" width="${100+m*200}%" height="${100+m*200}%">${list.map(([x,y,b,k,o],i)=>`<feGaussianBlur in="SourceAlpha" stdDeviation="${b}"/><feOffset dx="${x}" dy="${y}" result="o${i}"/><feFlood flood-color="${k}" flood-opacity="${o}"/><feComposite in2="o${i}" operator="in" result="s${i}"/>`).join('')}<feMerge>${list.map((_,i)=>`<feMergeNode in="s${i}"/>`).join('')}<feMergeNode in="SourceGraphic"/></feMerge></filter>`;
// sombra interna
const ish=(id,list)=>`<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%">${list.map(([x,y,b,k,o],i)=>`<feOffset in="SourceAlpha" dx="${x}" dy="${y}"/><feGaussianBlur stdDeviation="${b}" result="b${i}"/><feComposite in="SourceAlpha" in2="b${i}" operator="out" result="c${i}"/><feFlood flood-color="${k}" flood-opacity="${o}"/><feComposite in2="c${i}" operator="in" result="s${i}"/>`).join('')}<feMerge><feMergeNode in="SourceGraphic"/>${list.map((_,i)=>`<feMergeNode in="s${i}"/>`).join('')}</feMerge></filter>`;
const grain=(id,f=.8,op=.25,k='0 0 0')=>{const[a,b,d]=k.split(' ');return `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 ${a} 0 0 0 0 ${b} 0 0 0 0 ${d} ${op*4} 0 0 0 ${-op*1.6}"/></filter>`};
// aleatório com semente, para o desenho sair sempre igual
const rnd=s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296;
const pol=(x,y,q,a)=>[+(x+q*Math.cos(a*Math.PI/180)).toFixed(1),+(y+q*Math.sin(a*Math.PI/180)).toFixed(1)];
const arc=(x,y,q,a,b)=>{const[A,B]=pol(x,y,q,a),[C,D]=pol(x,y,q,b);return `M${A} ${B}A${q} ${q} 0 ${b-a>180?1:0} 1 ${C} ${D}`};
const play=(x,y,s,k,o)=>p(`M${x-s*.4} ${y-s*.55}L${x+s*.6} ${y}L${x-s*.4} ${y+s*.55}Z`,k,o);
module.exports={esc,t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play};
