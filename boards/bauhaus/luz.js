/* Uma lâmpada sobre papel, vista de cima. O shader calcula por pixel a sombra de esferas, blocos e cones, com penumbra que
   cresce com a distância. O chão sai transparente, só com a sombra: o que está impresso embaixo, em HTML, também escurece.
   Um WebGL só para todas as cenas; cada cena é copiada para o próprio canvas. */
(()=>{
const N=18,TIPO={esfera:0,bloco:1,cone:2};
const VERT=`#version 300 es
in vec2 aPos;void main(){gl_Position=vec4(aPos,0.,1.);}`;
const FRAG=`#version 300 es
precision highp float;
#define N ${N}
uniform vec4 uA[N],uB[N];uniform vec3 uC[N];uniform int uN;uniform vec2 uTela;uniform float uEsc,uAng,uForca;uniform vec3 uL;out vec4 cor;
// distância até o contorno da peça, vista de cima
float contorno(int i,vec2 p){vec4 a=uA[i];vec2 d=p-a.xy;if(uB[i].x==1.){vec2 q=abs(d)-a.zw;return min(max(q.x,q.y),0.)+length(max(q,vec2(0.)));}return length(d)-a.z;}
float topo(int i,vec2 p,out vec3 n){vec4 a=uA[i],b=uB[i];vec2 d=p-a.xy;float l=length(d);
 if(b.x==0.){float z=sqrt(max(a.z*a.z-l*l,0.));n=normalize(vec3(d,max(z,a.z*.02)));return a.z+z;}
 if(b.x==2.){n=normalize(vec3(d/max(l,1e-3)*b.y,a.z));if(l<b.w*a.z)n=normalize(mix(vec3(0.,0.,1.),n,smoothstep(0.,b.w*a.z,l)));return b.y*max(1.-l/a.z,0.);}
 vec2 q=abs(d)-a.zw+b.w,s=sign(d);vec2 t=smoothstep(vec2(0.),vec2(b.w),q)*s;n=normalize(vec3(t*.9,1.));return b.y;}
bool bate(int i,vec3 o,vec3 r){vec4 a=uA[i],b=uB[i];
 if(b.x==0.){vec3 d=o-vec3(a.xy,a.z);float k=dot(d,r),c=dot(d,d)-a.z*a.z,h=k*k-c;return h>0.&&-k+sqrt(h)>0.;}
 if(b.x==1.){vec3 m=(vec3(a.xy,b.y*.5)-o)/r,h=vec3(a.zw,b.y*.5)/abs(r),p=m-h,q=m+h;return max(max(p.x,p.y),p.z)<min(min(q.x,q.y),q.z)&&min(min(q.x,q.y),q.z)>.01;}
 float k=a.z/b.y;k*=k;vec3 d=o-vec3(a.xy,b.y);float A=dot(r.xy,r.xy)-k*r.z*r.z,B=dot(d.xy,r.xy)-k*d.z*r.z,C=dot(d.xy,d.xy)-k*d.z*d.z,D=B*B-A*C;if(D<0.)return false;D=sqrt(D);
 if(abs(A)<1e-6)A=1e-6;float t=(-B-D)/A,u=(-B+D)/A,z=d.z+t*r.z,w=d.z+u*r.z;return (t>.01&&z<0.&&z>-b.y)||(u>.01&&w<0.&&w>-b.y);}
float ruido(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float grao(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 #define H(a) fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453)
 return mix(mix(H(i),H(i+vec2(1.,0.)),f.x),mix(H(i+vec2(0.,1.)),H(i+vec2(1.,1.)),f.x),f.y);}
float visto(vec3 o,int eu){vec3 t=normalize(cross(uL,vec3(0.,0.,1.))),b=cross(t,uL);float s=0.,g=ruido(gl_FragCoord.xy)*6.2832;
 for(int k=0;k<20;k++){float f=float(k),d=uAng*sqrt((f+.5)/20.),a=f*2.39996+g;vec3 r=normalize(uL+t*cos(a)*d+b*sin(a)*d);bool x=false;
  for(int i=0;i<uN;i++){if(i==eu)continue;if(bate(i,o,r)){x=true;break;}}if(!x)s+=1.;}
 return s/20.;}
// quanto cada peça tapa do céu, num ponto do chão
float tapa(int i,vec2 p,float d){float h=min(uB[i].y,uA[i].z*2.);if(uB[i].x==0.){float r=uA[i].z,q=length(p-uA[i].xy);return r*r*r/pow(q*q+r*r,1.5);}return .5*exp(-max(d,0.)/(h*(uB[i].x==2.?.22:.42)+1.));}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uTela.y-gl_FragCoord.y)/uEsc;
 // chão
 float v=visto(vec3(p,.02),-1),ao=0.;vec3 volta=vec3(0.);int m=-1;float dm=1e9,zm=-1.;vec3 nm=vec3(0.,0.,1.);
 for(int i=0;i<uN;i++){float d=contorno(i,p),o=tapa(i,p,d);ao=1.-(1.-ao)*(1.-o*.62);
  vec2 de=normalize(p-uA[i].xy+1e-4);volta+=uC[i]*o*max(dot(de,normalize(uL.xy+1e-5)),0.);
  if(d<.75/uEsc){vec3 n;float z=topo(i,p,n);if(z>zm||m<0){zm=z;m=i;nm=n;dm=d;}}}
 float noite=(1.-uForca)*.60,s=(1.-v)*.50*uForca+ao*.34;s=1.-(1.-s)*(1.-noite);
 vec3 c=vec3(.10,.085,.12)*s;float a=s;vec3 tinge=volta*.34*uForca*v;float ta=dot(tinge,vec3(.4));c=c*(1.-ta)+tinge*.62;a=a+ta*(1.-a);
 vec2 bo=min(p,uTela/uEsc-p);float be=smoothstep(0.,16.,min(bo.x,bo.y));a=mix(noite,a,be);c=mix(vec3(.10,.085,.12)*noite,c,be);
 if(m>=0){vec3 A=pow(uC[m],vec3(2.2));float k=clamp(.5-dm*uEsc,0.,1.);
  float g=grao(p*vec2(.045,1.1)+float(m)*17.)*.6+grao(p*vec2(.12,2.6))*.4;A*=.95+.10*g;nm=normalize(nm+vec3(0.,(g-.5)*.05,0.));
  float nl=max(dot(nm,uL),0.),w=nl>0.?visto(vec3(p,zm)+nm*.6,m):0.,base=uL.z;
  float ceu=.5+.5*nm.z;vec3 chao=vec3(.62,.52,.40)*(1.-ceu)*1.5;
  vec3 luz=vec3(1.,.985,.95)*(nl*w/base)*.72*uForca+(vec3(.27,.28,.31)*ceu+chao*.34*(.35+.65*uForca))*mix(.52,1.,uForca);
  vec3 h=normalize(uL+vec3(0.,0.,1.));float e=pow(max(dot(nm,h),0.),70.)*.42*w*uForca+pow(1.-max(nm.z,0.),4.)*.05;
  vec3 o=pow(clamp(A*luz+e,0.,1.),vec3(1./2.2));c=mix(c,o,k);a=mix(a,1.,k);}
 cor=vec4(c,a);}`;
let tela,gl,pr,u={},pronto=null,motivo='';
const prepara=t=>{tela=t;gl=t.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl){motivo='sem WebGL2';return false}
 const faz=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){motivo=gl.getShaderInfoLog(x)||'shader';throw 0}return x};
 try{pr=gl.createProgram();gl.attachShader(pr,faz(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,faz(gl.FRAGMENT_SHADER,FRAG));gl.bindAttribLocation(pr,0,'aPos');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){motivo=gl.getProgramInfoLog(pr)||'link';throw 0}}catch{return false}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 for(const n of ['uA','uB','uC','uN','uTela','uEsc','uAng','uForca','uL'])u[n]=gl.getUniformLocation(pr,/^u[ABC]$/.test(n)?n+'[0]':n);return true};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
/* cena: {pecas:[{t,x,y,r|[rx,ry],h,q,cor}], para: ângulo para onde a sombra vai, alto: tangente da altura da lâmpada, ang: tamanho dela, forca: 0 a 1} */
const pinta=(w,h,esc,c)=>{const W=Math.round(w*esc),H=Math.round(h*esc);if(tela.width!==W||tela.height!==H){tela.width=W;tela.height=H}
 gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const A=new Float32Array(N*4),B=new Float32Array(N*4),C=new Float32Array(N*3);
 c.pecas.slice(0,N).forEach((p,i)=>{const r=[].concat(p.r);A.set([p.x,p.y,r[0],r[1]??r[0]],i*4);B.set([TIPO[p.t],Math.max(p.h||0,.5),0,p.q??3],i*4);C.set(hex(p.cor),i*3)});
 const n=Math.hypot(1,c.alto),L=[-Math.cos(c.para)/n,-Math.sin(c.para)/n,c.alto/n];
 gl.uniform4fv(u.uA,A);gl.uniform4fv(u.uB,B);gl.uniform3fv(u.uC,C);gl.uniform1i(u.uN,Math.min(N,c.pecas.length));gl.uniform2f(u.uTela,W,H);gl.uniform1f(u.uEsc,esc);gl.uniform1f(u.uAng,c.ang);gl.uniform1f(u.uForca,c.forca);gl.uniform3fv(u.uL,L);gl.drawArrays(gl.TRIANGLES,0,3);return[W,H]};
const liga=()=>pronto??=prepara(document.createElement('canvas'));
/* desenha numa tela 2D; w e h em pixels de CSS */
const copia=(cv,w,h,cena)=>{if(!liga()||gl.isContextLost())return false;const esc=Math.min(devicePixelRatio||1,2),[W,H]=pinta(w,h,esc,cena);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const x=cv.getContext('2d');x.clearRect(0,0,W,H);x.drawImage(tela,0,0,W,H,0,0,W,H);return true};
/* as duas cenas do board, em função só da largura */
const COR={V:'#c9301c',A:'#2255ad',Y:'#f2b51d',K:'#1b1a18',W:'#f3eee2'};
const INI=.75*Math.PI,ARCO=1.5*Math.PI;
const mesa=(w,{f=.89,vol=6,aperta=0,foco=0,nivel=0,forca=1}={})=>{const R=w*.405,cx=w/2,cy=w*.5,hc=w*.27,b=w*.115,y=w*1.115;
 return{alt:Math.round(w*1.30),R,cx,cy,by:y,bx:w*.19,b,tr:[w*.42,w*.90],re:w*.072,
  cena:{para:INI+f*ARCO,alto:hc/(R*(.99+nivel*.09)),ang:.022+foco*.30,forca,pecas:[{t:'cone',x:cx,y:cy,r:w*.115,h:hc,q:.05,cor:COR.Y},{t:'bloco',x:w*.19,y,r:[b,b],h:b*(1.1-.85*aperta),q:3.5,cor:COR.V},{t:'esfera',x:w*(.42+.48*vol/10),y,r:w*.072,cor:COR.A}]}}};
const grafico=(w,h,s)=>{const n=s.length,p=w/n,b=p*.31,base=h-b-8,max=base-b-14;return{base,max,p,cena:{para:-Math.PI/2,alto:.55,ang:.012,forca:1,pecas:s.map((v,i)=>({t:'bloco',x:p*(i+.5),y:base,r:[b,b],h:Math.max(1,v/90*max*.55),q:2,cor:i===n-1?COR.V:COR.K}))}}};
window.LUZ={prepara,pinta,copia,liga,mesa,grafico,COR,INI,ARCO,get motivo(){return motivo},get gl(){return gl}};
})();
