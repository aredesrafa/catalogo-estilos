/* Liquid Design em movimento. Três coisas: o contorno de cada peça, que se refaz com a medida real (forma.js); a membrana do player,
   num shader; e as lentes de vidro, que refratam o que está atrás delas. Fora da interação nada redesenha. */
window.reage=(raiz,calmo,casa)=>{
 const F=window.FORMA;if(!F)return;
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)];
 const pl=$('[data-player]'),tempo=$('[data-tempo]'),stage=$('[data-superficie]'),canvas=$('[data-lente-cena]'),shape=$('[data-membrana]');
 // A superfície é um campo escalar de duas gotas, não uma imagem esticada.
 // z = sqrt(campo - limiar); a derivada espacial dá a normal para luz e refração.
 const vert='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const frag=`
 precision highp float;
 uniform vec2 u_res;
 uniform float u_t,u_pause;
 float bola(vec2 p,vec2 c,vec2 s){vec2 d=(p-c)/s;return exp(-dot(d,d));}
 float campo(vec2 p){
   float d=mix(.16,.56,u_t);
   vec2 a=vec2(-d,-.12+u_t*.09), b=vec2(d,.19-u_t*.10);
   return bola(p,a,vec2(.34,.31))*1.10+bola(p,b,vec2(.34,.29))*1.14
    +bola(p,vec2(.01,-.025),vec2(.29,.19))*.20*(1.-u_t*.72);
 }
 float altura(vec2 p){return sqrt(max(0.,campo(p)-.41))*.58;}
 // correnteza de fundo: linhas de nível que a gota entorta quando passa por cima
 vec3 fundo(vec2 p){
   float o=p.y+.10*sin(p.x*3.1+.6)+.05*sin(p.x*6.7-p.y*2.3);
   float g=1.-smoothstep(.02,.075,abs(fract(o*6.2)-.5));
   float q=(p.y+.24*p.x+.13)/.31;
   vec3 c=mix(vec3(.036,.15,.185),vec3(.07,.27,.29),exp(-q*q)*.74);
   return c+vec3(.10,.185,.164)*g*.42;
 }
 vec3 meia(vec3 l){return normalize(normalize(l)+vec3(0.,0.,1.));}
 void main(){
   vec2 p=(2.*gl_FragCoord.xy-u_res)/u_res.x*1.06-vec2(0.,.21);
   float v=campo(p);
   vec3 bg=fundo(p)*(1.-.32*smoothstep(.14,.53,campo(p+vec2(-.02,.06))));
   if(v<.39){gl_FragColor=vec4(bg,1.);return;}
   float h=altura(p), e=.008;
   vec3 n=normalize(vec3(altura(p-vec2(e,0.))-altura(p+vec2(e,0.)),altura(p-vec2(0.,e))-altura(p+vec2(0.,e)),2.*e));
   float z=1.-n.z;
   vec3 ref=fundo(p-n.xy*(.30+h*.2));
   float cit=smoothstep(-.25,.95,n.x*.62+n.y*.55+p.x*.55);
   float luz=smoothstep(-.7,1.,n.y*.8-n.x*.35);
   float h1=pow(max(dot(n,meia(vec3(-.62,.74,.20))),0.),70.);
   float h2=pow(max(dot(n,meia(vec3(.70,.62,.16))),0.),46.);
   float b=pow(max(dot(n,normalize(vec3(.30,-.86,.22))),0.),3.2);
   float fio=1.-smoothstep(.412,.45,v);
   vec3 corpo=mix(vec3(.02,.34,.40),vec3(.62,.80,.16),cit);
   vec3 color=ref*1.55+corpo*(.11+.62*luz*(.35+z))+vec3(.10,.62,.60)*b*.55*(1.-cit*.4)
    +vec3(.86,1.,.95)*h1*.95+vec3(.95,1.,.55)*h2*.8+vec3(.70,.98,.72)*fio*.5;
   color=mix(color,color*.72+vec3(.015,.04,.04),u_pause*.4);
   gl_FragColor=vec4(mix(bg,clamp(color,0.,1.),smoothstep(.397,.42,v)),1.);
 }`;
 let gl=null,program=null,loc={},frame=0,current=+tempo.value/120;
 // jsdom e aparelhos sem WebGL usam a membrana vetorial. Sem simulação contínua fora da interação.
 function setup(){
  if(!window.WebGLRenderingContext)return;
  try{
   gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});
   if(!gl)return;
   const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh};
   const vs=compile(gl.VERTEX_SHADER,vert),fs=compile(gl.FRAGMENT_SHADER,frag);
   program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('link');
   gl.deleteShader(vs);gl.deleteShader(fs);gl.useProgram(program);
   const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
   const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
   for(const k of ['u_res','u_t','u_pause'])loc[k]=gl.getUniformLocation(program,k);
   stage.dataset.render='webgl';
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;stage.dataset.render='svg'});
  }catch(e){gl=null;stage.dataset.render='svg'}
 }
 function vetorial(t){
  const n=34+88*t, a=240-n,b=240+n, y=125-15*t, h=132+22*t;
  const neck=Math.max(8,39*(1-t)),m=240;
  // No extremo, o mesmo campo se divide; no modo vetorial dois contornos passam a ser independentes.
  const f=x=>x.toFixed(2);
  const ellipse=(x,y,rx,ry)=>'M'+f(x-rx)+' '+f(y)+'a'+rx+' '+ry+' 0 1 0 '+2*rx+' 0a'+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0Z';
  return t>.82?ellipse(a,h,73,66)+ellipse(b,y,67,64):
   'M'+f(a-73)+' '+f(h)+'C'+f(a-73)+' '+f(h-72)+' '+f(a+30)+' '+f(h-94)+' '+f(a+59)+' '+f(h-34)+'C'+f(m-24)+' '+f(y-neck)+' '+f(m+14)+' '+f(y-neck)+' '+f(b-56)+' '+f(y-30)+'C'+f(b-19)+' '+f(y-99)+' '+f(b+73)+' '+f(y-65)+' '+f(b+68)+' '+f(y)+'C'+f(b+65)+' '+f(y+69)+' '+f(b-18)+' '+f(y+84)+' '+f(b-56)+' '+f(y+30)+'C'+f(m+17)+' '+f(y+neck)+' '+f(m-18)+' '+f(y+neck)+' '+f(a+48)+' '+f(h+35)+'C'+f(a+8)+' '+f(h+87)+' '+f(a-73)+' '+f(h+70)+' '+f(a-73)+' '+f(h)+'Z';
 }
 function render(t){
  current=t;
  shape.setAttribute('d',vetorial(t));stage.dataset.tensao=(t*100).toFixed(2);
  if(gl){
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.uniform2f(loc.u_res,canvas.width,canvas.height);gl.uniform1f(loc.u_t,t);gl.uniform1f(loc.u_pause,pl.classList.contains('pausado')?1:0);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  const l=lentes.get('cena');if(l)l.forEach(x=>x.pinta());
 }
 const tela=()=>{const b=stage.getBoundingClientRect();if(!b.width)return;const d=Math.min(devicePixelRatio||1,2),w=Math.round(b.width*d),h=Math.round(b.height*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}};
 function update(){
  const t=Number(tempo.value)/120,start=current,t0=performance.now();
  linhaDoTempo();$('[data-materia]').textContent='GOTA · '+Math.round(t*100)+'%';
  cancelAnimationFrame(frame);
  const step=now=>{const k=calmo?1:Math.min(1,Math.max(0,(now-t0)/300));render(start+(t-start)*(1-Math.pow(1-k,3)));if(k<1)frame=requestAnimationFrame(step)};
  step(performance.now());
 }
 // fio do tempo: o trecho tocado engrossa e termina numa gota
 const caixaT=$('.l-tempo'),fioT=$('[data-fio]');
 function linhaDoTempo(){const v=Number(tempo.value)/120,L=caixaT.clientWidth;caixaT.style.setProperty('--x',v.toFixed(4));if(!L)return;const d=F.fio(L,v);fioT.querySelector('[data-cheio]').setAttribute('d',d.cheio);fioT.querySelector('[data-resto]').setAttribute('d',d.resto)}

 // ---------- corpos: contorno a partir da medida real ----------
 const FOLGA=26,lentes=new Map(),corpos=[];
 class Corpo{
  constructor(el){this.el=el;this.molas=new Map();this.k=undefined;this.anda=0;this.antes=0;this.vidro=[...el.querySelectorAll('canvas[data-c]')].find(c=>c.closest('[data-corpo]')===el);
   if(this.vidro){const n=el.dataset.lente;lentes.set(n,[...(lentes.get(n)||[]),this])}}
  caixa(n){const a=this.o,b=n.getBoundingClientRect();return{x:b.left-a.left,y:b.top-a.top,w:b.width,h:b.height}}
  /* a gota da seleção: o lado da frente corre, o de trás demora, e no meio do caminho ela afina */
  mola(n,b){const q=[b.x,b.y,b.x+b.w,b.y+b.h];let m=this.molas.get(n);if(!m||calmo||!this.dt){if(!m||calmo)this.molas.set(n,m=q.slice());if(!this.dt)return this.solta(m,b)}
   for(let i=0;i<4;i++){const d=q[i]-m[i],frente=(i<2)===(d<0);m[i]+=d*(1-Math.exp(-this.dt*(frente?15:7)));if(Math.abs(q[i]-m[i])>.3)this.vivo=true;else m[i]=q[i]}return this.solta(m,b)}
  solta(m,b){const w=m[2]-m[0],h=m[3]-m[1],e=Math.max(0,w-b.w-Math.max(0,b.w*.05)),v=Math.max(0,h-b.h-Math.max(0,b.h*.05)),c=Math.min(h*.27,e*.34),l=Math.min(w*.12,v*.4);return{x:m[0]+l,y:m[1]+c,w:w-2*l,h:h-2*c}}
  quadro(dt){this.o=this.el.getBoundingClientRect();if(!this.o.width)return false;this.dt=dt;this.vivo=false;
   let c=F.corpo(this.el,n=>this.caixa(n),(n,b)=>this.mola(n,b),this.k);if(this.k===undefined||calmo||!dt)this.k=c.alvoK;else if(Math.abs(c.alvoK-this.k)>.3){this.k+=(c.alvoK-this.k)*(1-Math.exp(-dt*9));this.vivo=true}else this.k=c.alvoK;
   const w=this.o.width,h=this.o.height,m=c.c.m||24;
   for(const x of c.camadas){if(x.n.tagName==='CANVAS'){this.campo=x.f;this.mapa=null;this.pinta();continue}x.n.setAttribute('d',x.fs.length?F.contorno(x.f,-m,-m,w+m,h+m,c.c.p||5):'')}
   if(this.el.dataset.tinta){const g=$('#'+this.el.dataset.tinta),y=this.caixa(this.el.querySelector('.l-enviar')).y,s=g.querySelectorAll('stop');g.setAttribute('y2',h);s[1].setAttribute('offset',(y-14)/h);s[2].setAttribute('offset',(y+10)/h)}
   return this.vivo}
  acorda(){if(calmo){this.quadro(0);return}if(this.anda)return;this.antes=performance.now();const passo=t=>{const dt=Math.min(.034,Math.max(.001,(t-this.antes)/1000));this.antes=t;this.anda=this.quadro(dt)||t<this.ate?requestAnimationFrame(passo):0;if(!this.anda&&this.vidro){this.mapa=null;this.pinta()}};this.ate=performance.now()+60;this.anda=requestAnimationFrame(passo)}
  /* lente: a cena de trás é redesenhada num canvas próprio e cada ponto da borda busca a cor um pouco mais para dentro */
  pinta(){const v=this.vidro;if(!v||!this.o||!this.o.width||!this.campo||!v.getContext)return;const M=FOLGA,E=this.anda?1:Math.min(devicePixelRatio||1,2),w=Math.round(this.o.width)+2*M,h=Math.round(this.o.height)+2*M,W=w*E,H=h*E,f=FOLGA*E;
   if(!this.mapa||this.mapa.esc!==E){this.mapa=F.mapa((x,y)=>this.campo(x-M,y-M),w,h,E);Object.assign(v.style,{left:-M+'px',top:-M+'px',width:w+'px',height:h+'px'});if(v.width!==W||v.height!==H){v.width=W;v.height=H}}
   const m=this.mapa,cw=m.W+2*f,ch=m.H+2*f,c=this.fundo||(this.fundo=document.createElement('canvas'));if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}
   const x=c.getContext('2d',{willReadFrequently:true}),z=v.getContext('2d');if(!x||!z)return;x.setTransform(E,0,0,E,0,0);x.clearRect(0,0,cw,ch);x.translate(M+FOLGA,M+FOLGA);
   try{if(!CENAS[this.el.dataset.lente](x,this))return;const s=z.createImageData(m.W,m.H);F.refrata(m,x.getImageData(0,0,cw,ch).data,cw,ch,f,s.data);z.putImageData(s,0,0)}catch(e){v.hidden=true;this.el.classList.add('sem-lente')}}
 }
 // o que há atrás de cada lente, desenhado com a origem no canto do corpo
 const CENAS={
  cena:(x,c)=>{const b=stage.getBoundingClientRect(),X=b.left-c.o.left,Y=b.top-c.o.top;if(gl){x.drawImage(canvas,X,Y,b.width,b.height);return true}
   x.fillStyle='#0a2a33';x.fillRect(X,Y,b.width,b.height);const k=Math.max(b.width/480,b.height/360);x.save();x.translate(X+(b.width-480*k)/2,Y+(b.height-360*k)/2+24*k);x.scale(k,k);x.fillStyle='#14808a';x.fill(new Path2D(shape.getAttribute('d')));x.restore();return true},
  hero:(x,c)=>{const im=$('.l-hero>img');if(!im||!im.complete||!im.naturalWidth)return false;const b=im.getBoundingClientRect(),X=b.left-c.o.left,Y=b.top-c.o.top,k=Math.max(b.width/im.naturalWidth,b.height/im.naturalHeight),[px,py]=getComputedStyle(im).objectPosition.split(' ').map(v=>parseFloat(v)/100);x.fillStyle='#061b24';x.fillRect(-90,-90,9999,9999);x.drawImage(im,(im.naturalWidth-b.width/k)*px,(im.naturalHeight-b.height/k)*py,b.width/k,b.height/k,X,Y,b.width,b.height);return true},
  curva:(x,c)=>{const b=$('.l-curva').getBoundingClientRect(),X=b.left-c.o.left,Y=b.top-c.o.top;x.fillStyle='#0f4650';x.fillRect(-90,-90,9999,9999);x.save();x.translate(X,Y);x.scale(b.width/300,b.height/96);const g=x.createLinearGradient(0,0,0,96);g.addColorStop(0,'#7fd6a4');g.addColorStop(.4,'#2b9c93');g.addColorStop(1,'#12646a');x.fillStyle=g;x.fill(new Path2D($('[data-onda-area]').getAttribute('d')));const p=new Path2D($('[data-onda]').getAttribute('d'));x.restore();x.save();x.translate(X,Y);x.scale(b.width/300,b.height/96);x.lineWidth=2;x.strokeStyle='#e4ff94';x.stroke(p);x.restore();return true}};
 for(const el of $$('[data-corpo]'))corpos.push(new Corpo(el));
 const refaz=()=>{tela();linhaDoTempo();for(const c of corpos){c.molas.clear();c.quadro(0)}render(current)};
 const acorda=n=>{for(const c of corpos)if(c.el===n||c.el.contains(n)||n.contains&&n.contains(c.el))c.acorda()};

 // ---------- curva do dashboard: suave, com a gota de leitura ----------
 const lin=$('[data-linha]'),ler=$('[data-ler]'),leitor=$('.l-leitor');
 const curva=()=>{const P=[...lin.getAttribute('d').matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map(m=>[+m[1],+m[2]]);if(P.length<2)return;const d=F.fluida(P),V=P.map(p=>92-p[1]),i=Math.min(+ler.value,P.length-1),pc=Math.round(V[i]/Math.max(...V)*100);
  $('[data-onda]').setAttribute('d',d);$('[data-onda-area]').setAttribute('d',d+'V97H0Z');leitor.style.setProperty('--x',(i/(P.length-1)).toFixed(4));leitor.style.setProperty('--y',(1-P[i][1]/96).toFixed(4));
  const L=$('.l-chart').clientWidth,p=L*i/(P.length-1);if(L)leitor.style.setProperty('--p',F.lim(p-F.lim(p-56,6,L-118),24,88)+'px');$('[data-leitura] b').textContent=pc+'%';ler.setAttribute('aria-valuetext',pc+'% do pico');const c=corpos.find(c=>c.el===leitor);if(c)c.quadro(0)};
 ler.addEventListener('input',curva);
 // no toque, o dedo leva a gota de qualquer ponto da curva, sem precisar acertar o puxador
 const leva=e=>{if(e.type==='pointermove'&&!e.pressure&&!(e.buttons&1))return;const b=ler.getBoundingClientRect(),v=String(Math.round(F.lim((e.clientX-b.left)/b.width,0,1)*13));if(b.width&&v!==ler.value){ler.value=v;curva()}};
 for(const t of ['pointerdown','pointermove'])ler.addEventListener(t,leva);
 if(window.MutationObserver)new MutationObserver(curva).observe(lin,{attributes:true,attributeFilter:['d']});

 setup();refaz();curva();
 const heroi=$('.l-hero>img');if(heroi&&!heroi.complete)heroi.addEventListener('load',()=>(lentes.get('hero')||[]).forEach(c=>c.pinta()));
 if(document.fonts&&document.fonts.status==='loading')document.fonts.ready.then(()=>{if(casa.isConnected)refaz()});
 if(window.ResizeObserver){const m=new WeakMap(corpos.map(c=>[c.el,Math.round(c.o.width)]));const ro=new ResizeObserver(L=>{let largo=false;for(const e of L){const w=Math.round(e.target.getBoundingClientRect().width);if(m.get(e.target)!==w){m.set(e.target,w);largo=true}}if(!casa.isConnected){ro.disconnect();return}if(largo)refaz();else for(const e of L){const c=corpos.find(c=>c.el===e.target);if(c)c.quadro(0)}});corpos.forEach(c=>ro.observe(c.el))}
 for(const t of ['click','change','focusin','focusout'])raiz.addEventListener(t,e=>{const n=e.target.closest&&e.target.closest('[data-corpo]');requestAnimationFrame(()=>{if(n)acorda(n.closest('.palco')||n)})});
 raiz.addEventListener('transitionend',e=>{if(e.target.closest&&e.target.closest('.l-admin-nav'))corpos.find(c=>c.el.matches('.ad')).acorda()});
 tempo.addEventListener('input',update);
 $$('[data-salto]').forEach(b=>b.addEventListener('click',update));
 const state=()=>{const paused=pl.classList.contains('pausado');$('[data-estado]').textContent=paused?'Pausado':'No ar';$('[data-action]').textContent=paused?'Ouvir':'Pausar';render(current)};
 $('[data-tocar]').addEventListener('click',state);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();if(pl.scrollIntoView)pl.scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'})}));
 $$('[data-serie]').forEach((b,i)=>b.addEventListener('click',()=>b.closest('.l-segment').style.setProperty('--period',i)));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{const p=$('[data-parte="'+b.dataset.pagina+'"]');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})}));
};
