// Etapas "Como se constrói" e foto da prancha do Bauhaus. Uso: node cenas/passos-bauhaus.js <pasta das renderizações> . Antes, fotografe a luz:
// xvfb-run -a node fonte/foto-luz.js mesa 600 0 <pasta>/mesa-a.png '{"f":0.14}' ; idem mesa-b.png '{"f":0.89}' ; mesa-p.png com largura 800
const fs=require('fs'),sharp=require('sharp'),{Resvg}=require('@resvg/resvg-js'),R=__dirname+'/../',D=process.argv[2]+'/',P=R+'fonte/passos/';
const {mostrador}=require(R+'boards/bauhaus/board.js'),PAPEL='#ebe6dc';
const pinta=(svg,w)=>new Resvg(svg,{font:{fontFiles:[R+'fonte/letras/Outfit-700.ttf'],loadSystemFonts:false,defaultFontFamily:'Outfit'},fitTo:{mode:'width',value:w}}).render().asPng();
const disco=w=>pinta(mostrador.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '),w);
const mesa=async(f,w)=>{const {height:h}=await sharp(D+f).metadata().then(m=>({height:Math.round(m.height*w/m.width)}));const d=await sharp(disco(w)).toBuffer(),dm=await sharp(d).metadata();const H=Math.max(h,dm.height);
 return sharp({create:{width:w,height:H,channels:3,background:PAPEL}}).composite([{input:d,left:0,top:0},{input:await sharp(D+f).resize(w).toBuffer(),left:0,top:0}]).png().toBuffer()};
const sal=(s,n)=>s.resize(1200,750,{fit:'cover'}).webp({quality:86}).toFile(P+n+'.webp');
(async()=>{
 // planta: o piano visto de cima, só com quadrado, quarto de círculo e triângulo
 const V='#c9301c',A='#2255ad',Y='#f2b51d',K='#1b1a18';
 const planta=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750"><path fill="${PAPEL}" d="M0 0H1200V750H0Z"/><g transform="translate(90 40)"><path fill="${V}" d="M0 360H420V570H0Z"/><path fill="${A}" d="M0 350V-0A420 350 0 0 1 420 350Z"/><path fill="${K}" d="M0 580H420V670H0Z"/><path fill="#fff" d="${Array.from({length:10},(_,i)=>`M${i*42+3} 586H${i*42+39}V664H${i*42+3}Z`).join('')}"/></g><g transform="translate(640 90)"><path fill="${V}" d="M0 0H200V200H0Z"/><circle cx="380" cy="100" r="104" fill="${A}"/><path fill="${Y}" d="M0 300H200L0 512Z"/><path fill="none" stroke="${K}" stroke-width="5" d="M280 300H480V500H280ZM280 500A200 200 0 0 0 480 300M280 300L480 500"/></g></svg>`;
 await sal(sharp(pinta(planta,1200)),'bauhaus-0');await sal(sharp(D+'b-barro.png'),'bauhaus-1');await sal(sharp(D+'b-hero.png'),'bauhaus-2');
 const c=async f=>sharp(await mesa(f,600)).extract({left:0,top:0,width:600,height:550}).toBuffer();
 await sharp({create:{width:1200,height:750,channels:3,background:PAPEL}}).composite([{input:await c('mesa-a.png'),left:0,top:100},{input:await c('mesa-b.png'),left:600,top:100}]).webp({quality:88}).toFile(P+'bauhaus-3.webp');
 const p=await mesa('mesa-p.png',800);await sharp(p).jpeg({quality:88}).toFile(R+'fonte/fotos/bauhaus.jpg');console.log(await sharp(p).metadata().then(m=>[m.width,m.height]));
})();
