/* Vidro do board.
   A óptica (borda que puxa a cena para dentro, separação de cor, desfoque curto, saturação e brilho) foi adaptada do Glasswork,
   de Kubai087: https://github.com/kubai087/glasswork (refract.js e glass.css), licença MIT. O texto da licença está em CREDITOS.txt.
   O que mudou aqui: um WebGL só para as cinco peças, uma passada por superfície, desfoque forte por níveis da imagem,
   canto sem emenda quando a borda é mais larga que o raio, cena montada a partir do HTML e prova antes de ligar. */
(()=>{
const lim=(v,a,b)=>Math.min(b,Math.max(a,v));
const F_VERT=`#version 300 es
in vec2 aPos;void main(){gl_Position=vec4(aPos,0.,1.);}`;
const F_VIDRO=`#version 300 es
precision highp float;
uniform sampler2D uCena;uniform vec2 uTela;uniform float uEsc,uAlfa,uTexel,uRaio;
uniform vec4 uCaixa,uMapa,uLente,uTom;uniform vec2 uSome;out vec4 cor;
float caixa(vec2 p,vec2 m,float r){vec2 q=abs(p)-m+r;return min(max(q.x,q.y),0.)+length(max(q,vec2(0.)))-r;}
vec3 cena(vec2 p,float n){return textureLod(uCena,clamp(p*uMapa.xy+uMapa.zw,vec2(0.),vec2(1.)),n).rgb;}
// desfoque gaussiano em espiral; o nível da imagem sobe com o raio, para um raio grande não virar pontinhos
vec3 fosco(vec2 p,float r){float n=log2(max(1.,r*uTexel*.55));if(r<.6)return cena(p,0.);vec3 s=cena(p,n);float t=1.;
 for(int i=0;i<18;i++){float f=float(i),d=r*2.1*sqrt((f+.5)/18.),a=f*2.39996,w=exp(-(d*d)/(2.*r*r));s+=cena(p+vec2(cos(a),sin(a))*d,n)*w;t+=w;}return s/t;}
vec3 satura(vec3 c,float s){return mix(vec3(dot(c,vec3(.213,.715,.072))),c,s);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uTela.y-gl_FragCoord.y)/uEsc,m=uCaixa.zw*.5,l=p-uCaixa.xy-m;
 float r=min(uRaio,min(m.x,m.y)),d=caixa(l,m,r);if(d>.75){cor=vec4(0.);return;}
 float b=min(uLente.x,min(m.x,m.y)*.58),R=min(max(r,b),min(m.x,m.y)),D=caixa(l,m,R);vec2 e=vec2(.5,0.);
 vec2 g=vec2(caixa(l+e,m,R)-caixa(l-e,m,R),caixa(l+e.yx,m,R)-caixa(l-e.yx,m,R)),dentro=-g/max(length(g),1e-4);
 float f=clamp(1.+D/max(b,1.),0.,1.),q=uLente.y*b*pow(max(f,1e-4),uLente.z),k=uLente.w;vec3 c;
 if(q>.05&&k>0.)c=vec3(fosco(p+dentro*q*(1.+k),uTom.x).r,fosco(p+dentro*q,uTom.x).g,fosco(p+dentro*q*(1.-k),uTom.x).b);else c=fosco(p+dentro*q,uTom.x);
 c=clamp((satura(c,uTom.y)-.5)*uTom.z+.5,0.,1.)*uTom.w;
 float a=clamp(.5-d*uEsc,0.,1.)*uAlfa*(uSome.y>uSome.x?smoothstep(uSome.x,uSome.y,p.y):1.);
 cor=vec4(clamp(c,0.,1.)*a,a);}`;
/* lente: largura da borda, força, queda, dispersão. tom: desfoque, saturação, contraste, brilho */
const MAT={claro:{lente:[26,.62,2,.16],tom:[2.2,1.22,1,.93]},barra:{lente:[22,.7,2,.14],tom:[9,1.4,.9,.8]},leite:{lente:[22,.9,2,.1],tom:[26,1.7,.62,1.16]}};
let gl,pg,u={},tela,motivo='';const cenas=new Map();
const U=['uCena','uTela','uEsc','uAlfa','uTexel','uCaixa','uMapa','uLente','uTom','uRaio','uSome'];
const abre=g=>{gl=g;const f=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error('shader: '+gl.getShaderInfoLog(x));return x};
 pg=gl.createProgram();gl.attachShader(pg,f(gl.VERTEX_SHADER,F_VERT));gl.attachShader(pg,f(gl.FRAGMENT_SHADER,F_VIDRO));gl.bindAttribLocation(pg,0,'aPos');gl.linkProgram(pg);
 if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error('programa: '+gl.getProgramInfoLog(pg));gl.useProgram(pg);U.forEach(k=>u[k]=gl.getUniformLocation(pg,k));
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.SCISSOR_TEST);gl.uniform1i(u.uCena,0)};
const sobe=(chave,fonte)=>{let t=cenas.get(chave);if(!t){t=gl.createTexture();cenas.set(chave,t)}gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,fonte);gl.generateMipmap(gl.TEXTURE_2D);
 for(const[k,v]of[['MIN_FILTER','LINEAR_MIPMAP_LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v])};
/* q: {chave,w,h(px da tela),esc,mapa,texel,vidros:[{x,y,w,h,r,mat,alfa,some}]} em px do CSS */
const desenha=q=>{gl.bindTexture(gl.TEXTURE_2D,cenas.get(q.chave));gl.viewport(0,0,q.w,q.h);gl.scissor(0,0,q.w,q.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform2f(u.uTela,q.w,q.h);gl.uniform1f(u.uEsc,q.esc);gl.uniform4fv(u.uMapa,q.mapa);gl.uniform1f(u.uTexel,q.texel);
 for(const v of q.vidros){const x=Math.max(0,Math.floor(v.x*q.esc)-1),y=Math.max(0,Math.floor(v.y*q.esc)-1),X=Math.min(q.w,Math.ceil((v.x+v.w)*q.esc)+1),Y=Math.min(q.h,Math.ceil((v.y+v.h)*q.esc)+1);if(X<=x||Y<=y)continue;
  gl.scissor(x,q.h-Y,X-x,Y-y);const m=MAT[v.mat]||MAT.claro;gl.uniform4f(u.uCaixa,v.x,v.y,v.w,v.h);gl.uniform1f(u.uRaio,v.r);gl.uniform4fv(u.uLente,m.lente);gl.uniform4fv(u.uTom,m.tom);gl.uniform1f(u.uAlfa,v.alfa??1);gl.uniform2fv(u.uSome,v.some||[0,0]);gl.drawArrays(gl.TRIANGLES,0,3)}};
/* prova: um vidro pequeno sobre uma cor conhecida; se o aparelho devolver branco, preto ou nada, fica a versão em CSS */
const prova=()=>{const n=32,d=new Uint8Array(n*n*4);for(let i=0;i<d.length;i+=4)d.set([90,120,200,255],i);let t=gl.createTexture();cenas.set('prova',t);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,n,n,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);
 const p=new Uint8Array(4);for(const mat of ['claro','barra','leite']){const[,sa,co,br]=MAT[mat].tom,cor=[90,120,200],l=.213*90+.715*120+.072*200,alvo=cor.map(c=>lim((l+(c-l)*sa-127.5)*co+127.5,0,255)*br).map(c=>Math.min(255,c));desenha({chave:'prova',w:64,h:64,esc:1,mapa:[1/64,1/64,0,0],texel:.5,vidros:[{x:2,y:2,w:60,h:60,r:20,mat}]});for(const[x,y]of[[32,32],[5,32],[9,9]]){gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);if(p[3]<250||alvo.some((a,i)=>Math.abs(a-p[i])>26)){motivo=`a prova do vidro devolveu ${[...p]} em ${mat}`;return false}}}
 gl.deleteTexture(t);cenas.delete('prova');return !gl.getError()};
const prepara=(externo)=>{if(gl&&!gl.isContextLost?.())return true;try{tela=externo||document.createElement('canvas');const g=tela.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!g){motivo='este navegador está sem WebGL2';return false}
 if(!externo){tela.width=tela.height=64;tela.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;cenas.clear();motivo='o navegador encerrou o WebGL';dispatchEvent(new Event('vidro-perdido'))})}
 cenas.clear();abre(g);if(prova())return true;gl=null;return false}catch(e){motivo=e.message;gl=null;return false}};

/* ---------- cena: o que está atrás do vidro, desenhado uma vez a partir do HTML ---------- */
const linhas=no=>{const s=no.textContent,out=[],r=document.createRange();let topo=null,ini=0;for(let i=0;i<=s.length;i++){let y=null;if(i<s.length){r.setStart(no,i);r.setEnd(no,i+1);const c=r.getClientRects()[0];if(!c||!c.width)continue;y=c.top}
 if(topo===null){topo=y;ini=i}else if(i===s.length||Math.abs(y-topo)>3){r.setStart(no,ini);r.setEnd(no,i);const c=r.getClientRects()[0];if(c)out.push({t:s.slice(ini,i).trim(),x:c.left,y:c.top,h:c.height});topo=y;ini=i}}return out};
const pinta=(x,raiz,ox,oy)=>{const anda=el=>{const s=getComputedStyle(el);if(s.display==='none')return;const b=el.getBoundingClientRect(),X=b.left-ox,Y=b.top-oy;x.globalAlpha=+s.opacity||1;
 if(el.dataset.grad){const f=x.createLinearGradient(0,Y,0,Y+b.height),cs=el.dataset.grad.split('|');cs.forEach((c,i)=>f.addColorStop(i/(cs.length-1),c));x.fillStyle=f;x.fillRect(X,Y,b.width,b.height)}
 if(el.tagName==='IMG'){if(!el.naturalWidth)return;const k=Math.max(b.width/el.naturalWidth,b.height/el.naturalHeight),w=b.width/k,h=b.height/k,[px,py]=(s.objectPosition||'50% 50%').split(' ').map(v=>parseFloat(v)/100);x.drawImage(el,(el.naturalWidth-w)*px,(el.naturalHeight-h)*py,w,h,X,Y,b.width,b.height);return}
 for(const n of el.childNodes){if(n.nodeType===3&&n.textContent.trim()){x.fillStyle=s.color;x.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;const le=parseFloat(s.letterSpacing)||0,nat='letterSpacing'in x;if(nat)x.letterSpacing=le+'px';x.textBaseline='alphabetic';
  for(const l of linhas(n)){const m=x.measureText(l.t),as=m.fontBoundingBoxAscent,y=l.y-oy+(l.h-as-m.fontBoundingBoxDescent)/2+as;if(nat||!le)x.fillText(l.t,l.x-ox,y);else[...l.t].forEach((c,i)=>x.fillText(c,l.x-ox+x.measureText(l.t.slice(0,i)).width+i*le,y))}}else if(n.nodeType===1)anda(n)}};anda(raiz)};

/* ---------- palco: uma peça. O CSS anima; o vidro lê as caixas a cada quadro e desenha embaixo ---------- */
class Palco{
 constructor(el){this.el=el;this.fundo=el.querySelector('.fundo');this.tela=el.querySelector('.tela');this.ctx=null;this.sujo=true;this.visivel=false;this.dx=this.dy=0;this.ate=0;this.deriva=el.hasAttribute('data-deriva');this.amp=16;this.some=null}
 mova(x,y){this.dx=x;this.dy=y;this.fundo.style.transform=`translate3d(${x}px,${y}px,0)`}
 monta(){const o=this.fundo.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),k=Math.min(dpr,4096/o.height,4096/o.width),c=document.createElement('canvas');c.width=Math.max(1,Math.round(o.width*k));c.height=Math.max(1,Math.round(o.height*k));const x=c.getContext('2d');x.scale(c.width/o.width,c.height/o.height);x.imageSmoothingQuality='high';pinta(x,this.fundo,o.left,o.top);sobe(this,c);this.cw=o.width;this.ch=o.height;this.texel=c.width/o.width;c.width=c.height=1;this.sujo=false}
 vidros(){const o=this.el.getBoundingClientRect(),out=[];this.el.querySelectorAll('[data-v]').forEach(e=>{const b=e.getBoundingClientRect();if(!b.width||b.bottom<o.top||b.top>o.bottom)return;const s=getComputedStyle(e),k=e.offsetWidth?b.width/e.offsetWidth:1,a=+s.opacity;if(s.visibility==='hidden'||a<.01)return;
  out.push({x:b.left-o.left,y:b.top-o.top,w:b.width,h:b.height,r:(parseFloat(s.borderTopLeftRadius)||0)*(s.borderTopLeftRadius.includes('%')?b.width/100:k),mat:e.dataset.v,alfa:a,some:e.closest('.rola')?this.some:null})});return out}
 quadro(){if(!gl)return;if(this.sujo)this.monta();const o=this.el.getBoundingClientRect(),f=this.fundo.getBoundingClientRect(),esc=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(o.width*esc)),h=Math.max(1,Math.round(o.height*esc));
  if(tela.width<w||tela.height<h){tela.width=Math.max(tela.width,w);tela.height=Math.max(tela.height,h)}if(this.tela.width!==w||this.tela.height!==h){this.tela.width=w;this.tela.height=h}
  desenha({chave:this,w,h,esc:w/o.width,mapa:[1/this.cw,1/this.ch,(o.left-f.left)/this.cw,(o.top-f.top)/this.ch],texel:this.texel,vidros:this.vidros()});
  this.ctx=this.ctx||this.tela.getContext('2d');this.ctx.clearRect(0,0,w,h);this.ctx.drawImage(tela,0,tela.height-h,w,h,0,0,w,h)}
 acorda(ms=900){this.ate=Math.max(this.ate,performance.now()+ms);liga()}
 solta(){if(gl&&cenas.has(this)){gl.deleteTexture(cenas.get(this));cenas.delete(this)}this.sujo=true;this.tela.width=this.tela.height=1}
}
const palcos=new Set();let roda=0;
const passo=t=>{roda=0;let segue=false;for(const p of palcos){if(!p.visivel)continue;const vivo=p.deriva&&!p.parado;if(vivo)p.mova(Math.sin(t/5200)*p.amp,Math.cos(t/6900)*p.amp*.7);if(vivo||t<p.ate||p.sujo){try{p.quadro()}catch(e){motivo=e.message;dispatchEvent(new Event('vidro-perdido'));return}segue=true}}if(segue&&!document.hidden)roda=requestAnimationFrame(passo)};
const liga=()=>{if(!roda&&gl&&palcos.size)roda=requestAnimationFrame(passo)};
document.addEventListener('visibilitychange',liga);
window.VIDRO={prepara,Palco,palcos,liga,lim,MAT,desenha,sobe,get motivo(){return motivo},get gl(){return gl}};
})();
