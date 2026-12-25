// O caminho inteiro do vidro numa página em jsdom: monta o board, abre um WebGL2 de verdade (headless-gl), mexe em tudo e confere o estado.
// Uso: xvfb-run -a node teste-vidro.js
const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),C=require('@napi-rs/canvas');
const P=__dirname+'/../pagina/',err=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))err.push(e.stack||e.message)});vc.on('warn',(...a)=>err.push(a.map(x=>x?.stack||x).join(' ')));
const html=fs.readFileSync(P+'index.html','utf8').replace(/<script src="[^"]+"><\/script>/g,'');
const w=new JSDOM(html,{url:'https://x.test/a',runScripts:'outside-only',virtualConsole:vc}).window,d=w.document,N=300,M=240;
w.matchMedia=q=>({matches:!!w._calmo&&/motion/.test(q)||process.argv[2]==='contraste'&&/contrast:more/.test(q),addEventListener(){}});w.scrollTo=()=>{};w.Element.prototype.scrollTo=()=>{};d.fonts={load:async()=>[],ready:Promise.resolve(),addEventListener(){}};
w.fetch=async u=>({ok:true,text:async()=>fs.readFileSync(P+u,'utf8')});
let agora=0,fila=[];w.requestAnimationFrame=f=>{fila.push(f);return fila.length};w.cancelAnimationFrame=()=>{};w.performance.now=()=>agora;
const anda=(n)=>{for(let i=0;i<n;i++){agora+=16;const q=fila;fila=[];q.forEach(f=>f(agora))}},z=t=>new Promise(r=>setTimeout(r,t));
w.IntersectionObserver=class{constructor(f){this.f=f}observe(t){this.f([{target:t,isIntersecting:true}])}disconnect(){}};w.ResizeObserver=class{observe(){}disconnect(){}};
let topo=0;const caixa=e=>{if(e.dataset?.palco||e.dataset?.estrada!==undefined)return[0,e.dataset.palco?Math.max(topo,0)*0:topo,N,e.dataset.palco?M:M*3];const t=(e.style?.transform||'').match(/translate\(([-\d.]+)px, ?([-\d.]+)px\)/);let i=0,x=e;while(x=x.previousElementSibling)i++;return[20+i*30+(t?+t[1]:0),30+i*8+(t?+t[2]:0),60,40]};
w.Element.prototype.getBoundingClientRect=function(){const[x,y,a,b]=caixa(this);return{left:x,top:y,width:a,height:b,right:x+a,bottom:y+b}};
for(const[k,v]of[['offsetWidth',60],['offsetHeight',M]])Object.defineProperty(w.HTMLElement.prototype,k,{get(){return this.dataset.rola!==undefined?M*3:v},configurable:true});
w.Range.prototype.getClientRects=()=>[{left:5,top:5,width:9,height:14}];w.Element.prototype.setPointerCapture=()=>{};
w.Float32Array=Float32Array;w.Uint8Array=Uint8Array;w.Path2D=C.Path2D;w.DOMMatrix=C.DOMMatrix;const real=require('gl')(N,M*2,{createWebGL2Context:true,preserveDrawingBuffer:true});let quadros=0;
const orig=real.texImage2D.bind(real);real.texImage2D=(...a)=>a.length===6?orig(a[0],a[1],a[2],4,4,0,a[3],a[4],new Uint8Array(64).fill(140)):orig(...a);
w.HTMLCanvasElement.prototype.getContext=function(t){if(t==='webgl2')return w._semgl?null:real;return new Proxy(C.createCanvas(9,9).getContext('2d'),{get:(o,k)=>k==='drawImage'?()=>{quadros++;o.fillStyle=process.argv[2]==='branco'?'#fff':'#a06080';o.fillRect(0,0,9,9)}:typeof o[k]==='function'?o[k].bind(o):o[k],set:(o,k,v)=>{try{o[k]=v}catch{}return true}})};
w.Image=class{set src(u){if(!fs.existsSync(P+u))err.push('falta '+u);setTimeout(()=>this.onload(),0)}decode(){return Promise.resolve()}};w.HTMLImageElement.prototype.decode=()=>Promise.resolve();Object.defineProperty(w.HTMLImageElement.prototype,'naturalWidth',{get:()=>100});Object.defineProperty(w.HTMLImageElement.prototype,'naturalHeight',{get:()=>100});Object.defineProperty(w.HTMLImageElement.prototype,'complete',{get:()=>true});
const ap=d.head.append.bind(d.head);d.head.append=s=>{if(s.tagName==='SCRIPT'){w.eval(fs.readFileSync(P+s.getAttribute('src'),'utf8'));setTimeout(()=>s.onload(),0)}else ap(s)};
w._semgl=process.argv[2]==='semgl';w._calmo=process.argv[2]==='calmo';for(const f of ['board.js','app.js'])w.eval(fs.readFileSync(P+f,'utf8'));
const falhas=[],ok=(n,v)=>{if(!v)falhas.push(n)},ev=(e,t,o={})=>{const x=new w.Event(t,{bubbles:true,composed:true,cancelable:true});Object.assign(x,{pointerId:1,clientX:50,clientY:50,pointerType:'touch'},o);e.dispatchEvent(x)};
(async()=>{w.location.hash='glassmorphism';for(let i=0;i<12;i++){await z(30);anda(2)}
 const s=d.querySelector('#estacao .casa').shadowRoot,q=k=>s.querySelector(k),gl=!w._semgl,m=()=>d.querySelector('.material').textContent,V=w.VIDRO;
 ok('material '+m(),gl?/refração ligado/.test(m()):/sem a dobra.*WebGL2/.test(m()));ok('classe',q('[data-palco]').classList.contains('gl')===gl);anda(30);if(gl){ok('quadros',quadros>5);ok('cinco palcos',V.palcos.size===5)}
 const tecla=(e,k)=>e.dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true,composed:true,cancelable:true}));
 q('[data-menu]').click();anda(20);ok('menu abre',!q('[data-folha]').hidden&&q('[data-menu]').getAttribute('aria-expanded')==='true'&&s.activeElement===q('[data-folha] button'));tecla(q('[data-folha] button'),'Escape');await z(320);anda(20);ok('menu fecha e devolve o foco',q('[data-folha]').hidden&&s.activeElement===q('[data-menu]'));
 const al=q('[data-alca]'),c=q('[data-agora-cartao]');tecla(al,'ArrowUp');ok('player anda por teclado '+c.style.transform,/translate/.test(c.style.transform));ok('seta na alça não troca de estilo',w.location.hash==='#glassmorphism');ev(al,'pointerdown');ev(al,'pointermove',{clientX:70});ev(al,'pointerup');ev(al,'dblclick');ok('volta ao lugar',c.style.transform==='');
 q('[data-cursor]').value=4;ev(q('[data-cursor]'),'input');ok('leitura no gráfico '+q('[data-num]').textContent,q('[data-num]').textContent==='4.610');q('[data-serie=mes]').click();anda(60);ok('período',q('[data-num]').textContent==='8.745'&&q('[data-cursor]').value==='13');
 q('[data-roda]').click();ok('roda',q('[data-roda]').getAttribute('aria-pressed')==='false');
 topo=-M;w.dispatchEvent(new w.Event('scroll'));anda(40);ok('fundo passa por baixo '+q('[data-palco=site] .fundo').style.transform,/, ?-2\d\dpx/.test(q('[data-palco=site] .fundo').style.transform)&&/-2\d\dpx/.test(q('[data-rola]').style.transform));ok('menu do site acompanha',s.querySelectorAll('.nav nav button')[1].hasAttribute('aria-current'));
 w.location.hash='flat-design';await z(80);anda(4);topo=0;w.dispatchEvent(new w.Event('scroll'));anda(3);ok('soltou tudo',V.palcos.size===0);w.location.hash='glassmorphism';for(let i=0;i<10;i++){await z(30);anda(4)}ok('remonta',d.querySelector('#estacao .casa').shadowRoot.querySelector('[data-palco]').classList.contains('gl')===gl);
 if(gl)ok('erro GL',real.getError()===0);console.log(process.argv[2]||'com gl',falhas.length?falhas:'ok','quadros',quadros,'ERROS',err.slice(0,4));process.exit()})();
