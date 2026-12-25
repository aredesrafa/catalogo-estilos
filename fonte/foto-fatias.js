// O Takumi nao conhece border-image: aqui cada elemento com peca em 9 fatias recebe nove caixas com os recortes, so para a foto de conferencia.
const sharp=require('sharp'),B=__dirname+'/../boards/skeuomorphism/';
// nome: moldura-4, tecla-osso-b-n-0 (b = apertada, n = corte menor da barra de navegação)
const corta=async nome=>{const[,peca,n,i]=nome.match(/^(.*?)(-n)?-(\d)$/),[t,r,b,l]=peca==='moldura'?[165,165,165,165]:n?[108,138,168,138]:[126,156,186,156],im=sharp(B+peca+'.webp'),{width:W,height:H}=await im.metadata(),x=i%3,y=i/3|0;
 return im.extract({left:[0,l,W-r][x],top:[0,t,H-b][y],width:[l,W-l-r,r][x],height:[t,H-t-b,b][y]}).png().toBuffer()};
exports.fatias=html=>{const usados=new Set();
 const nove=(n,[t,r,b,l],[ot,or,ob,ol])=>{const p=[];for(let i=0;i<9;i++){const x=i%3,y=(i/3)|0;usados.add(`${n}-${i}`);const h=x===0?`left:${-ol}px;width:${l}px`:x===1?`left:${l-ol}px;right:${r-or}px`:`right:${-or}px;width:${r}px`,v=y===0?`top:${-ot}px;height:${t}px`:y===1?`top:${t-ot}px;bottom:${b-ob}px`:`bottom:${-ob}px;height:${b}px`;p.push(`<div style="position:absolute;${h};${v};background:url(${n}-${i}.png) 0 0/100% 100%"></div>`)}return p.join('')};
 const nav0=html.indexOf('class="nav chapa"'),nav1=html.indexOf('</header>',nav0);
 html=html.replace(/<(button|label)([^>]*class="(t(?: [^"]*)?)"[^>]*)>([\s\S]*?)<\/\1>/g,(m,tag,a,c,d,i)=>{const cor=/\blar\b/.test(c)?'laranja':/\bpre\b/.test(c)?'preta':'osso',on=/aria-pressed="true"|aria-current/.test(a)||/ checked/.test(d),nav=i>nav0&&i<nav1;
  return `<${tag}${a}><div style="position:absolute;inset:0;z-index:-1;padding:0">${nove(`tecla-${cor}${on?'-b':''}${nav?'-n':''}`,nav?[36,46,56,46]:[42,52,62,52],[20,30,40,30])}</div>${d}</${tag}>`});
 html=html.replace(/<div class="(visor[^"]*)"([^>]*)>/g,(m,c,a)=>`<div class="${c}"${a}><div style="position:absolute;inset:0;z-index:3">${nove('moldura',[55,55,55,55],[25,25,25,25])}</div>`);
 return{html,usados:[...usados].map(async n=>({src:n+'.png',data:await corta(n)}))}};
