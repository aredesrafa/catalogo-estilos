// Etapas "Como se constrói" e foto da prancha do Memphis Design. Uso: node cenas/memphis-passos.js <pasta das renderizações>, depois de memphis-pecas.js
const sharp=require('sharp'),D=process.argv[2]+'/',R=__dirname+'/../',O=R+'boards/memphis-design/',P=require(O+'pecas.json'),W=1100,H=1320;
// monta o player fora do navegador: a tira de estampas multiplicada na frente da caixa, a bola na haste e n peças na pilha
const monta=async(folha,f,n,fundo)=>{const x0=Math.round(W*.1615),y0=Math.round(H*.447),w=Math.round(W*.504),h=Math.round(H*.218),t=Math.round(w*.47),k=['boia','contra','prosa','martelo'],i=Math.floor(Math.min(folha,2.999)),d=Math.round((folha-i)*w);
 const chapa=async j=>sharp({create:{width:w,height:h,channels:3,background:'#fff'}}).composite([{input:await sharp(`${D}${k[j]}.png`).resize(t,t).toBuffer(),tile:true,gravity:'northwest'}]).png().toBuffer();
 let face=await chapa(folha>=3?3:i);if(folha<3&&d>0)face=await sharp({create:{width:w,height:h,channels:3,background:'#2b1f22'}}).composite([{input:await sharp(face).extract({left:d,top:0,width:w-d,height:h}).toBuffer(),left:0,top:0},{input:await sharp(await chapa(i+1)).extract({left:0,top:0,width:d-4,height:h}).toBuffer(),left:w-d+4,top:0}]).png().toBuffer();
 const px=(k,dx=0)=>({input:`${O}${k}.webp`,left:Math.round(P[k][0]/100*W+dx),top:Math.round(P[k][1]/100*H)});
 return sharp({create:{width:W,height:H,channels:3,background:fundo}}).composite([{input:D+'base.png'},{input:face,left:x0,top:y0,blend:'multiply'},px('bola',(f-.89)*.48648*W),px('toca'),...Array.from({length:n},(_,i)=>px('v'+i))]).png().toBuffer()};
const sal=(s,n)=>s.webp({quality:86}).toFile(`${R}fonte/passos/memphis-${n}.webp`);
module.exports={monta};
if(require.main===module)(async()=>{
 for(const n of[0,1,2]){const m=await sharp(`${D}passo${n}.png`).metadata(),w=Math.round(m.height*1.6);await sal(sharp(`${D}passo${n}.png`).extract({left:Math.max(0,Math.min(m.width-w,m.width)),top:0,width:Math.min(w,m.width),height:m.height}).resize(1200,750,{fit:'cover',position:'right'}),n)}
 const a=await sharp(await monta(2.42,.77,6,'#c3e5d6')).extract({left:0,top:330,width:W,height:688}).resize(1200,750).toBuffer();await sal(sharp(a),3);
 await sharp(await monta(3,.89,7,'#b9a9ea')).resize(800,960).jpeg({quality:88}).toFile(R+'fonte/fotos/memphis.jpg');
})();
