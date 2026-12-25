// Junta conteúdo comum + pele de um estilo. A imagem definitiva do hero, se houver, está em herois/<slug>.(webp|jpg|png).
const fs=require('fs'),R=__dirname+'/../';
exports.heroi=slug=>['webp','jpg','png'].map(e=>`${R}herois/${slug}.${e}`).find(f=>fs.existsSync(f));
exports.prepara=(slug,base,o)=>{const f=exports.heroi(slug),src=f?`boards/${slug}/hero.webp`:`boards/${slug}/${o.hero.provisoria}`;
 return{html:(o.html||base)({...o,hero:`<img src="${src}" alt="${o.hero.alt}" decoding="async">`}),css:(o.html?'':fs.readFileSync(R+'boards/base.css','utf8'))+fs.readFileSync(`${R}boards/${slug}/estilo.css`,'utf8'),definitiva:!!f}};
