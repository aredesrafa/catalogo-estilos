// Recorta as peças móveis do player na caixa em que elas aparecem e grava as posições em boards/memphis-design/pecas.json (em % da foto do móvel).
// Uso: node cenas/memphis-pecas.js <pasta das renderizações>
const sharp=require('sharp'),fs=require('fs'),D=process.argv[2]+'/',O=__dirname+'/../boards/memphis-design/';
(async()=>{const P={},n=v=>+v.toFixed(3);
 for(const k of['bola','toca',...Array.from({length:10},(_,i)=>'v'+i)]){const{data,info:{width:w,height:h}}=await sharp(D+k+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
  // a sombra que cai longe, no chão atrás da base, fica de fora: a peça leva só a sombra encostada nela
  const lim=k[0]==='v'?Math.round(w*.94):w;let a=w,b=h,c=0,d=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4+3;if(x>=lim||data[i]<14){data[i]=0;continue}if(data[i]>40){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}}
  a=Math.max(0,a-3);b=Math.max(0,b-3);const W=Math.min(w,c+4)-a,H=Math.min(h,d+4)-b;P[k]=[n(a/w*100),n(b/h*100),n(W/w*100),n(H/h*100)];
  await sharp(data,{raw:{width:w,height:h,channels:4}}).extract({left:a,top:b,width:W,height:H}).webp({quality:88,alphaQuality:90}).toFile(O+k+'.webp')}
 fs.writeFileSync(O+'pecas.json',JSON.stringify(P));
 for(const k of['base','mdf'])if(fs.existsSync(D+k+'.png'))await sharp(D+k+'.png').webp({quality:86,alphaQuality:88}).toFile(O+k+'.webp');
 for(const k of['radio','celular','caixa'])if(fs.existsSync(D+k+'.png'))await sharp(D+k+'.png').resize(560).webp({quality:84}).toFile(O+k+'.webp');
 console.log(P)})();
