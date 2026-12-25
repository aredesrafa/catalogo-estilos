// Deforma um texto entre duas curvas (envelope), como no letreiramento psicodélico.
const path=require('path'),opentype=require('opentype.js');const cache={};
exports.warp=(txt,font,{x,w,top,bot},fill)=>{const f=cache[font]??=opentype.parse(new Uint8Array(require('fs').readFileSync(path.join(__dirname,'../fonte/letras',font+'.ttf'))).buffer);
 const P=f.getPath(txt,0,0,100),b=P.getBoundingBox();const m=(X,Y)=>{const u=(X-b.x1)/(b.x2-b.x1),v=(Y-b.y1)/(b.y2-b.y1);return[(x+u*w).toFixed(0),(top(u)+v*(bot(u)-top(u))).toFixed(0)]};
 let d='',cx=0,cy=0;const seg=(fn,k)=>{for(let i=1;i<=k;i++)d+='L'+m(...fn(i/k)).join(' ')};
 for(const c of P.commands){const a=cx,q=cy;if(c.type==='M')d+='M'+m(c.x,c.y).join(' ');else if(c.type==='L')seg(t=>[a+(c.x-a)*t,q+(c.y-q)*t],2);else if(c.type==='Q')seg(t=>[(1-t)**2*a+2*(1-t)*t*c.x1+t*t*c.x,(1-t)**2*q+2*(1-t)*t*c.y1+t*t*c.y],3);else if(c.type==='C')seg(t=>[(1-t)**3*a+3*(1-t)**2*t*c.x1+3*(1-t)*t*t*c.x2+t**3*c.x,(1-t)**3*q+3*(1-t)**2*t*c.y1+3*(1-t)*t*t*c.y2+t**3*c.y],4);else{d+='Z';continue}cx=c.x;cy=c.y}
 return `<path d="${d}" fill="${fill}"/>`};
