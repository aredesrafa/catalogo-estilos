// Foto do Liquid Design sem navegador: mede as caixas que o renderizador montou, calcula os contornos com o mesmo forma.js da página,
// pinta a membrana do player ponto a ponto e refrata, em cada lente, o que ficou atrás dela.
const {JSDOM}=require('jsdom'),sharp=require('sharp'),path=require('path');
module.exports=async({html,faz,pinta,imagens,R})=>{
 const F=require(R+'boards/liquid-design/forma.js'),D=new JSDOM('<body>'+html+'</body>').window.document,$$=(s,r=D)=>[...r.querySelectorAll(s)];
 // medida: cada elemento marcado vira uma chapa de cor única numa foto sem mais nada
 const marcados=$$('[data-corpo],[data-g],.l-tempo,[data-superficie],nav button,[data-segue]').filter(e=>e.tagName!=='path'&&e.tagName!=='canvas');
 const fundo=e=>{let n=0;for(let p=e.parentElement;p;p=p.parentElement)if(marcados.includes(p))n++;return n+100*(marcados.filter(m=>m.dataset.corpo).indexOf(e.closest("[data-corpo]"))%4)},caixas=new Map(),limpa='*,*::before,*::after{background:none!important;color:transparent!important;border-color:transparent!important;box-shadow:none!important;text-shadow:none!important;overflow:visible!important;filter:none!important}img,svg,.pele{opacity:0!important}.fake,.fake *{background:none!important}';
 marcados.forEach((e,i)=>e.classList.add('med'+i));const niveis=[...new Set(marcados.map(fundo))];
 for(const n of niveis){const cor=marcados.map((e,i)=>fundo(e)===n?`.med${i}.med${i}.med${i}{background:rgb(${(i+1)*5%256},${((i+1)*5>>8)*40},200)!important;border-radius:0!important}`:'').join('');
  const doc=faz(D.body.innerHTML).replace('</style>',limpa+cor+'</style>'),{data,info}=await sharp(await pinta(doc)).raw().toBuffer({resolveWithObject:true}),C=info.channels,acha=new Map();
  for(let y=0,q=0;y<info.height;y++)for(let x=0;x<info.width;x++,q+=C){if(data[q+2]!==200)continue;const i=((data[q+1]/40<<8)+data[q])/5-1;if(i%1||i<0||i>=marcados.length)continue;const a=acha.get(i);if(!a)acha.set(i,[x,y,x,y]);else{if(x<a[0])a[0]=x;if(x>a[2])a[2]=x;if(y>a[3])a[3]=y}}
  for(const[i,a]of acha)caixas.set(marcados[i],{x:a[0],y:a[1],w:a[2]-a[0]+1,h:a[3]-a[1]+1})}
 if(process.env.MEDIDAS)require('fs').writeFileSync(process.env.MEDIDAS,JSON.stringify(marcados.map(e=>caixas.get(e))));
 const nada={x:0,y:0,w:0,h:0},rel=(e,b)=>{const a=caixas.get(e)||nada;return{x:a.x-b.x,y:a.y-b.y,w:a.w,h:a.h}},lentes=[];
 // membrana: o mesmo campo do shader, em JavaScript
 const palco=caixas.get(D.querySelector('[data-superficie]')),{pinta:membrana}=require('./membrana-liquida.js');imagens['cena.png']=await sharp(membrana(palco.w,palco.h,41/120),{raw:{width:palco.w,height:palco.h,channels:3}}).png().toBuffer();
 const im=D.createElement('img');im.src='cena.png';im.setAttribute('style','position:absolute;left:0;top:0;width:100%;height:100%');D.querySelector('.l-lens-fallback').replaceWith(im);
 for(const el of $$('[data-corpo]')){const b=caixas.get(el);if(!b)continue;const c=F.corpo(el,e=>rel(e,b)),m=c.c.m||24,svg=[...el.children].find(e=>e.matches('.pele'));
  const t=el.dataset.tinta&&el.querySelector('.l-enviar');if(t){const y=rel(t,b).y,g=svg.querySelector('linearGradient'),s=g.querySelectorAll('stop');g.setAttribute('y2',b.h);s[1].setAttribute('offset',(y-14)/b.h);s[2].setAttribute('offset',(y+10)/b.h)}
  for(const k of c.camadas){if(k.n.tagName==='CANVAS'){lentes.push({n:k.n,f:k.f,b});continue}if(!k.fs.length){k.n.remove();continue}k.n.setAttribute('d',F.contorno(k.f,-m,-m,b.w+m,b.h+m,c.c.p||5))}
  if(svg){svg.setAttribute('viewBox',`${-m} ${-m} ${b.w+2*m} ${b.h+2*m}`);svg.setAttribute('width',b.w+2*m);svg.setAttribute('height',b.h+2*m);svg.setAttribute('style',`left:${-m}px;top:${-m}px;width:${b.w+2*m}px;height:${b.h+2*m}px`)}}
 const fio=D.querySelector('[data-fio]'),fb=caixas.get(fio.parentElement);if(fb){const d=F.fio(fb.w,41/120);fio.setAttribute('viewBox',`0 0 ${fb.w} 50`);fio.querySelector('[data-cheio]').setAttribute('d',d.cheio);fio.querySelector('[data-resto]').setAttribute('d',d.resto)}
 // cena sem o que flutua por cima; depois cada lente refrata o seu pedaço
 const doc=faz(D.body.innerHTML).replace('</style>','[data-lente]>*{opacity:0!important}</style>'),{data,info}=await sharp(await pinta(doc)).removeAlpha().ensureAlpha().raw().toBuffer({resolveWithObject:true}),fo=26,ma=26;
 for(const[i,l]of lentes.entries()){const w=l.b.w+2*ma,h=l.b.h+2*ma,cw=w+2*fo,ch=h+2*fo,cena=new Uint8ClampedArray(cw*ch*4),sai=new Uint8ClampedArray(w*h*4);
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const X=F.lim(l.b.x-ma-fo+x,0,info.width-1),Y=F.lim(l.b.y-ma-fo+y,0,info.height-1),q=(Y*info.width+X)*4;for(let k=0;k<4;k++)cena[(y*cw+x)*4+k]=data[q+k]}
  F.refrata(F.mapa((x,y)=>l.f(x-ma,y-ma),w,h,1),cena,cw,ch,fo,sai);imagens[`lente${i}.png`]=await sharp(Buffer.from(sai),{raw:{width:w,height:h,channels:4}}).png().toBuffer();
  const g=D.createElement('img');g.src=`lente${i}.png`;g.setAttribute('style',`position:absolute;left:${-ma}px;top:${-ma}px;width:${w}px;height:${h}px;z-index:0`);l.n.replaceWith(g)}
 return faz(D.body.innerHTML).replace('</style>','.l-segment button,.l-barra button{display:flex;align-items:center;justify-content:center}</style>')};
