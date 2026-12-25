// Etapas "Como se constrói" do Liquid Design, com o mesmo forma.js do board: caixas, campo, contorno e matéria.
// Uso: npm run foto -- liquid-design 1200 saida/liquido.png && node cenas/passos-liquido.js saida/liquido.png <topo do recorte>
const F=require('../boards/liquid-design/forma.js'),{Resvg}=require('@resvg/resvg-js'),sharp=require('sharp'),fs=require('fs'),L=__dirname+'/../fonte/letras';
const [,,foto,topo=0]=process.argv,W=960,H=600,caixa=(x,y,w,h,r)=>({x,y,w,h,r});
const itens=[[caixa(190,112,470,92,[46,52,30,50]),'22h','Câmara lenta',24],[caixa(96,210,720,150,[74,84,78,68]),'23h','Concerto para a madrugada',38],[caixa(262,366,500,98,[34,50,56,48]),'1h','Rádio apagada',24]];
const formas=[...itens.map(i=>i[0]),{x:786,y:236,r:58}],campo=F.campo(formas,{k:56,a:5,l:72}),risca=(n,at)=>`<path d="${F.contorno((x,y)=>campo(x,y)-n,-80,-80,W+80,H+80,6)}" ${at}/>`;
const texto=(c='#102d33')=>itens.map(([b,h,t,s],i)=>`<text x="${b.x+44}" y="${b.y+b.h/2+s*.36}" font-size="${s*1.25}" font-weight="600" letter-spacing="-1.5" fill="${c}">${h}</text><text x="${b.x+(i===1?170:126)}" y="${b.y+b.h/2+s*.32}" font-size="${s}" font-weight="600" letter-spacing="-1" fill="${c}">${t}</text>`).join('');
const retos=at=>itens.map(([b])=>`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" ${at}/>`).join(''),fundo=c=>`<rect width="${W}" height="${H}" fill="${c}"/>`;
const cit='<radialGradient id="c" cx=".36" cy=".1" r="1.05"><stop stop-color="#f3ffcf"/><stop offset=".42" stop-color="#d5f76a"/><stop offset="1" stop-color="#a5d044"/></radialGradient>';
const ativo=F.contorno(F.campo([{...itens[1][0],x:90,w:734,y:206,h:158},{x:790,y:238,r:60}],{k:56,a:5,l:72}),-20,-20,W,H,6);
const cenas=[fundo('#d9efe5')+retos('fill="#fdfff8" stroke="#7fb5a4" stroke-width="2"')+texto(),
 fundo('#0a2a33')+[84,66,50,36,24,13,4].map((n,i)=>risca(n,`fill="none" stroke="#7fd6c4" stroke-width="1.6" stroke-opacity="${(.16+i*.1).toFixed(2)}"`)).join('')+risca(0,'fill="none" stroke="#d5f76a" stroke-width="4"')+retos('fill="none" stroke="#d5f5eb" stroke-width="1.5" stroke-dasharray="5 6" stroke-opacity=".7"')+texto('#d5f5eb'),
 fundo('#d9efe5')+risca(0,'fill="#fdfff8" stroke="#8fc4b2" stroke-width="2"')+`<path d="${ativo}" fill="url(#c)" stroke="#8db93a" stroke-opacity=".5"/>`+texto()];
(async()=>{for(const[i,c]of cenas.entries()){const p=new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Inter Tight"><defs>${cit}</defs>${c}</svg>`,{font:{fontFiles:fs.readdirSync(L).map(f=>`${L}/${f}`),loadSystemFonts:false,defaultFontFamily:'Inter Tight'},fitTo:{mode:'width',value:W}}).render().asPng();await sharp(p).webp({quality:88}).toFile(`${__dirname}/../fonte/passos/liquid-${i}.webp`)}
 if(foto)await sharp(foto).extract({left:16,top:+topo,width:1168,height:730}).resize(W,H).webp({quality:88}).toFile(__dirname+'/../fonte/passos/liquid-3.webp')})();
