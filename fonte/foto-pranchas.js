// Folha de contato das pranchas em saida/, para conferir o desenho. Uso: npm run pranchas -- [slug...]
const fs=require('fs'),path=require('path'),sharp=require('sharp'),{Resvg}=require('@resvg/resvg-js');
const R=path.join(__dirname,'..'),S=R+'/saida/pranchas',letras=fs.readdirSync(__dirname+'/letras').map(f=>`${__dirname}/letras/${f}`),todas={};
for(let i=1;i<6;i++)Object.assign(todas,require(`${R}/pranchas/c${i}.js`));
const nomes=process.argv.length>2?process.argv.slice(2):Object.keys(todas),colunas=Math.min(nomes.length,nomes.length>12?8:4),L=480,A=600,V=16;
fs.mkdirSync(S,{recursive:true});
const fotos=nomes.map(n=>{if(!todas[n])throw Error('prancha inexistente: '+n);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 1000">${todas[n](n.replace(/-/g,'')+'_')}</svg>`.replace(/href="(fotos\/[^"]+)"/g,(m,f)=>`href="data:image/jpeg;base64,${fs.readFileSync(`${__dirname}/${f}`).toString('base64')}"`);
 const png=new Resvg(svg,{font:{fontFiles:letras,loadSystemFonts:false,defaultFontFamily:'Inter Tight'},fitTo:{mode:'width',value:800}}).render().asPng();fs.writeFileSync(`${S}/${n}.png`,png);return png});
(async()=>{const composite=await Promise.all(fotos.map(async(f,i)=>({input:await sharp(f).resize(L,A).toBuffer(),left:V+i%colunas*(L+V),top:V+(i/colunas|0)*(A+V)})));
 await sharp({create:{width:V+colunas*(L+V),height:V+Math.ceil(nomes.length/colunas)*(A+V),channels:3,background:'#fff'}}).composite(composite).png().toFile(S+'/_folha.png');console.log(nomes.length,'pranchas em saida/pranchas/_folha.png')})().catch(e=>{console.error(e);process.exit(1)});
