window.reage=(raiz,calmo,casa)=>{
 const $=s=>raiz.querySelector(s),$$=s=>[...raiz.querySelectorAll(s)];
 const pl=$('[data-player]'),tempo=$('[data-tempo]'),stage=$('[data-superficie]'),canvas=$('[data-lente]'),shape=$('[data-membrana]');
 // A superfície é um campo escalar de duas gotas, não uma imagem esticada.
 // z = sqrt(campo - limiar); a derivada espacial dá a normal para luz e refração.
 const vert='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const frag=`
 precision mediump float;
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
 vec3 fundo(vec2 p){
   vec2 grid=abs(fract(p*7.)-.5);
   float g=1.-smoothstep(.014,.052,min(grid.x,grid.y));
   float f=sin(13.*(p.y+.20*sin(p.x*4.))+.6*p.x);
   float q=(p.y+.24*p.x+.13)/.31;float band=exp(-q*q);
   vec3 c=mix(vec3(.025,.092,.125),vec3(.055,.21,.23),band*.74);
   return c+vec3(.10,.185,.164)*g*.30+vec3(.015,.04,.033)*max(f,0.);
 }
 void main(){
   vec2 p=(2.*gl_FragCoord.xy-u_res)/u_res.y*.70;
   vec3 bg=fundo(p);
   float v=campo(p), edge=smoothstep(.397,.42,v);
   float fshadow=smoothstep(.14,.53,campo(p+vec2(0.,.045)));
   bg*=1.-.27*fshadow;
   if(v<.39){gl_FragColor=vec4(bg,1.);return;}
   float h=altura(p), e=.008;
   vec3 n=normalize(vec3(altura(p-vec2(e,0.))-altura(p+vec2(e,0.)),altura(p-vec2(0.,e))-altura(p+vec2(0.,e)),2.*e));
   vec3 eye=vec3(0.,0.,1.);
   vec3 l1=normalize(vec3(-.48,.65,.62)),l2=normalize(vec3(.62,.55,.52));
   float rim=pow(1.-max(n.z,0.),2.6);
   vec2 offset=n.xy*(.27+h*.15);
   vec3 ref=fundo(p-offset);
   vec3 color=ref*1.7+vec3(.005,.105,.115)*(1.-n.z)+vec3(.02,.13,.13)*h;
   float h1=pow(max(dot(n,normalize(l1+eye)),0.),55.);
   float h2=pow(max(dot(n,normalize(l2+eye)),0.),30.);
   float stripe=pow(max(0.,sin((p.x+n.x*.26+p.y*.22)*11.)),5.);
   color+=vec3(.61,.95,.86)*h1+vec3(.80,1.,.26)*h2*.78;
   color+=vec3(.20,.76,.65)*rim*.53+vec3(.24,.42,.12)*stripe*h*.5;
   float thin=1.-smoothstep(.412,.448,v);
   color+=vec3(.64,.96,.70)*thin*.67;
   color+=vec3(.16,.35,.31)*pow(max(dot(n,normalize(vec3(.25,-.85,.3))),0.),7.);
   color=mix(color, color*.72+vec3(.015,.04,.04),u_pause*.4);
   gl_FragColor=vec4(mix(bg,clamp(color,0.,1.),edge),1.);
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
 }
 function update(){
  const t=Number(tempo.value)/120,start=current,t0=performance.now();
  $('[data-materia]').textContent='GOTA · '+Math.round(t*100)+'%';
  cancelAnimationFrame(frame);
  const step=now=>{const k=calmo?1:Math.min(1,Math.max(0,(now-t0)/300));render(start+(t-start)*(1-Math.pow(1-k,3)));if(k<1)frame=requestAnimationFrame(step)};
  step(performance.now());
 }
 setup();render(current);
 tempo.addEventListener('input',update);
 $$('[data-salto]').forEach(b=>b.addEventListener('click',update));
 const state=()=>{const paused=pl.classList.contains('pausado');$('[data-estado]').textContent=paused?'Pausado':'No ar';$('[data-action]').textContent=paused?'Ouvir':'Pausar';render(current)};
 $('[data-tocar]').addEventListener('click',state);
 $$('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(pl.classList.contains('pausado'))$('[data-tocar]').click();state();if(pl.scrollIntoView)pl.scrollIntoView({behavior:calmo?'auto':'smooth',block:'center'})}));
 $$('[data-serie]').forEach((b,i)=>b.addEventListener('click',()=>b.closest('.l-segment').style.setProperty('--period',i)));
 $$('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{const p=$('[data-parte="'+b.dataset.pagina+'"]');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})}));
};
