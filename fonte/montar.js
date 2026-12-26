// Monta a pasta pagina/ a partir de textos/, pranchas/, pesquisa/ e fonte/.
// Uso: npm run montar
const fs=require('fs'),path=require('path'),sharp=require('sharp'),fila=[];
const R=path.join(__dirname,'..'),O=R+'/pagina';
const {Resvg}=require('@resvg/resvg-js');
const slug=n=>n.toLowerCase().replace(/ \/ | /g,'-'),liso=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cats=['Design digital e interfaces','Estéticas futuristas e tecnológicas','Movimentos gráficos e artísticos','Branding e direção de arte','Abordagens contemporâneas e híbridas'];
const origens={doc:['Origem documentada','Documentado: há autor, obra ou data para apontar'],pos:['Nome posterior','Posterior: a prática veio antes do rótulo'],inf:['Rótulo informal','Informal: ninguém está documentado como autor']};
const J={};for(const f of ['cat1','cat2','cat3','cat4e5'])Object.assign(J,JSON.parse(fs.readFileSync(`${R}/pesquisa/${f}.json`)));
const D={};for(let i=1;i<6;i++)Object.assign(D,require(`${R}/pranchas/c${i}.js`));
const A=JSON.parse(fs.readFileSync(__dirname+'/anyadv.json')),W=Object.keys(A).map(Number).sort((a,b)=>a-b),larg=(s,w)=>[...s].reduce((t,c)=>t+(A[w][c]??.6),0);
// largura de letra (wdth) para o texto preencher a coluna no corpo pedido
const estica=(s,min,max)=>{const em=100/max;let w=50,e=larg(s,50);const f=x=>{for(let i=1;i<W.length;i++)if(x<=W[i]){const a=larg(s,W[i-1]),b=larg(s,W[i]);return a+(b-a)*(x-W[i-1])/(W[i]-W[i-1])}return larg(s,150)};
 for(let x=50;x<=150;x+=.5){const q=f(x);if(q<=em){w=x;e=q}}return{w,s:+Math.min(max*1.45,99/e).toFixed(2)}};
fs.mkdirSync(O+'/pranchas',{recursive:true});fs.mkdirSync(O+'/mini',{recursive:true});
const base=require(R+'/boards/base.js'),{prepara,heroi}=require('./boards.js'),FUNDO=require(R+'/textos/fundo.js');for(const d of ['fotos','passos','boards'])fs.mkdirSync(`${O}/${d}`,{recursive:true});for(const d of ['fotos','passos'])for(const f of fs.readdirSync(`${__dirname}/${d}`))fs.copyFileSync(`${__dirname}/${d}/${f}`,`${O}/${d}/${f}`);
const feitos=fs.readdirSync(R+'/boards').filter(d=>fs.existsSync(`${R}/boards/${d}/board.js`)),B={};
const FF=fs.readdirSync(__dirname+'/letras').map(f=>`${__dirname}/letras/${f}`),pesos={};
const est=[1,2,3,4,5].flatMap((i)=>require(`${R}/textos/t${i}.js`).map(x=>{const s=slug(x.n),id=s.replace(/-/g,'')+'_';
 const corpo=D[s](id),svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 800 1000">${corpo}</svg>`;fs.writeFileSync(`${O}/pranchas/${s}.svg`,svg);
 const png=new Resvg(svg.replace(/href="(fotos\/[^"]+)"/g,(m,f)=>`href="data:image/jpeg;base64,${fs.readFileSync(`${__dirname}/${f}`).toString('base64')}"`),{font:{fontFiles:FF,loadSystemFonts:false,defaultFontFamily:'Inter Tight'},fitTo:{mode:'width',value:800}}).render().asPng();fila.push(sharp(png).resize(360,450,{fit:'fill'}).webp({quality:74}).toFile(`${O}/mini/${s}.webp`));
 const fontes=[...new Set([...svg.matchAll(/<text[^>]*?font-family="([^"]+)"([^>]*)/g)].map(m=>{const f=m[1].split(',')[0].replace(/'/g,''),w=(m[0].match(/font-weight="(\d+)"/)||[])[1]||400,it=/font-style="italic"/.test(m[0]);(pesos[f]??=new Set()).add((it?1:0)+','+w);return `${it?'italic ':''}${w} 24px '${f}'`}))];
 const fs2=J[x.n].sources.filter(q=>x.s.includes(q.n)).map(q=>[q.title,q.url.replace(/\?(gi|ref)=[^&]*$/,'').replace(/ /g,'%20')]);
 if(feitos.includes(s)){const o=require(`${R}/boards/${s}/board.js`),b=prepara(s,base,o),dir=`${O}/boards/${s}`;fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(`${O}/boards/${s}.txt`,`<style>${b.css.replace(/\n\s*/g,'\n')}</style>${b.html}`);
  for(const f of fs.readdirSync(`${R}/boards/${s}`))if((/\.(webp|jpg|png)$/.test(f)||f==='CREDITOS.txt'||(o.script||[]).includes(f))&&!(b.definitiva&&f===o.hero.provisoria&&f.startsWith('hero')))fs.copyFileSync(`${R}/boards/${s}/${f}`,`${dir}/${f}`);if(b.definitiva)fila.push(sharp(heroi(s)).resize(1600,1600,{fit:'inside',withoutEnlargement:true}).webp({quality:82}).toFile(`${dir}/hero.webp`));
  for(const f of o.fontes){const[,n,p]=f.match(/^(.*?) ([\d ]+)$/);p.split(' ').forEach(w=>(pesos[n]??=new Set()).add('0,'+w))}B[s]={classe:'',texto:'',nota:'',...(o.controle||{}),...(o.script?{script:o.script}:{})}}
 const{s:_,...r}=x;return{...r,...(B[s]?{board:B[s],fundo:FUNDO[s]}:{}),slug:s,c:i-1,...estica(x.n,8,17),fontes,fs:fs2,indice:liso([x.n,x.d,x.h,x.o,x.y,x.ax.join(' '),x.v.join(' '),x.u].join(' '))}}));
const pares=require(R+'/textos/pares.js');
const fam=Object.entries(pesos).map(([f,s])=>{const l=[...s].map(q=>q.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),it=l.some(q=>q[0]);return 'family='+f.replace(/ /g,'+')+(it?':ital,wght@'+l.map(q=>q.join(',')).join(';'):l.length===1&&l[0][1]===400?'':':wght@'+l.map(q=>q[1]).join(';'))}).join('&');
const lin=(s,c)=>{const q=estica(s,6,c);return `<span style="--w:${q.w};--s:${q.s}">${s}</span>`};
const cont=k=>est.filter(x=>x.k===k).length;
let h=fs.readFileSync(__dirname+'/pagina.html','utf8')
 .replace('%TITULO%',()=>`<span class="larga estica" aria-hidden="true">${lin('Catálogo de estilos de design',9.2)}</span><span class="estreita estica" aria-hidden="true">${lin('Catálogo de',15.5)}${lin('estilos de design',15.5)}</span>`)
 .replace('%ORIGENS%',()=>[['doc','têm autor, obra ou data que se pode apontar.'],['pos','existiram antes de alguém lhes dar nome.'],['inf','são rótulos informais, sem autor documentado. A página diz isso em vez de inventar um.']].map(([k,t])=>`<div><b>${cont(k)}</b><p>${t}</p></div>`).join(''))
 .replace('%FONTES%',()=>'https://fonts.googleapis.com/css2?'+fam.replace(/&/g,'&amp;')+'&amp;display=swap')
 .replace('%DADOS%',()=>JSON.stringify({estilos:est,categorias:cats,pares,origens}).replace(/</g,'\\u003c').replace(/(\{"n":)/g,'\n$1'));
h=h.replace(/%N%/g,est.length).replace(/%PECAS%/g,Object.keys(B).length*5);fs.writeFileSync(O+'/index.html',h);fs.mkdirSync(O+'/letras-pagina',{recursive:true});for(const f of ['is400.ttf','is500.ttf','is600.ttf','is700.ttf'])fs.copyFileSync(__dirname+'/letras-pagina/'+f,O+'/letras-pagina/'+f);for(const f of ['estilo.css','app.js','board.js'])fs.copyFileSync(`${__dirname}/${f}`,`${O}/${f}`);
console.log('boards:',Object.keys(B).map(s=>s+(heroi(s)?'':' (hero provisório)')).join(', '));console.log(est.length,'estilos',Object.fromEntries(['doc','pos','inf'].map(k=>[k,cont(k)])),(h.length/1024|0)+'KB html');Promise.all(fila).catch(e=>{console.error(e);process.exit(1)});
