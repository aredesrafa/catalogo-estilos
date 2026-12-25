// Fotografa a luz do Bauhaus fora do navegador, com o boards/bauhaus/luz.js de verdade em WebGL2 (headless-gl). foto-board.js usa o resultado no lugar do canvas.
// Uso: xvfb-run -a node fonte/foto-luz.js mesa|grafico <largura> <altura|0> saida.png '{"f":0.89}' [cor de fundo] . Pede: npm i --no-save gl@9.0.0-rc.10
const fs=require('fs'),sharp=require('sharp'),[,,q,w,h,out,js,bg]=process.argv,win={},esc=2;
new Function('window','document',fs.readFileSync(__dirname+'/../boards/bauhaus/luz.js','utf8'))(win,{});const L=win.LUZ,o=js?JSON.parse(js):{};
const m=q==='mesa'?L.mesa(+w,o):L.grafico(+w,+h,o.s||[18,21,20,26,31,29,36,42,47,45,58,71,78,84]),H=q==='mesa'?m.alt:+h,W=Math.round(w*esc),A=Math.round(H*esc);
const g=require('gl')(W,A,{createWebGL2Context:true,preserveDrawingBuffer:true});if(!g||!L.prepara({width:W,height:A,getContext:()=>g})){console.log('REPROVOU',L.motivo);process.exit(1)}
L.pinta(+w,H,esc,{...m.cena,...(o.cena||{})});const b=new Uint8Array(W*A*4);g.readPixels(0,0,W,A,g.RGBA,g.UNSIGNED_BYTE,b);const f=Buffer.alloc(W*A*4);
for(let y=0;y<A;y++)for(let x=0;x<W;x++){const i=((A-1-y)*W+x)*4,k=(y*W+x)*4,a=b[i+3];for(let c=0;c<3;c++)f[k+c]=a?Math.min(255,Math.round(b[i+c]*255/a)):0;f[k+3]=a}
fs.mkdirSync(require('path').dirname(out),{recursive:true});let s=sharp(f,{raw:{width:W,height:A,channels:4}});if(bg)s=s.flatten({background:bg});s.png().toFile(out).then(()=>{console.log(out,W,A,g.getError()||'');process.exit(g.getError()?1:0)});
