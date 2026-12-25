// Vitral de íris à beira d'água, desenho próprio, para o Art Nouveau. Uso: node nouveau-vitral.js pasta/
// Sai: ids.png (cada vidro uma cor), chumbo.png (a linha), pintura.png (veios pintados no vidro)
const {Resvg}=require('@resvg/resvg-js'),fs=require('fs'),out=process.argv[2];
const W=1536,H=1024,P=n=>`rgb(${n*8},0,0)`;
// 0 noite 1 noite2 2 petróleo 3 verdeagua 4 celadon 5 lua 6 lua2 7 oliva 8 folha 9 folha clara 10 lilás 11 lilás claro 12 violeta 13 ocre 14 ferrugem 15 água funda 16 água 17 água clara 18 reflexo
let cor=[],ch=[],pin=[];
const vid=(d,m,w=5)=>{cor.push(`<path d="${d}" fill="${P(m)}"/>`);ch.push(`<path d="${d}" fill="#000" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/>`);pin.push(`<path d="${d}" fill="#000"/>`)};
const fio=(d,w=5)=>ch.push(`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`);
const veia=(d,w=1.6)=>pin.push(`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`);
const B=(p,t)=>{const [a,b,c,d]=p,u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])};
const f=n=>n.toFixed(1),curva=q=>{let s=`M${f(q[0][0])} ${f(q[0][1])}`;for(let i=0;i<q.length-1;i++){const a=q[i-1]||q[i],b=q[i],c=q[i+1],e=q[i+2]||c;s+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return s};
/* céu: linhas que nascem na touceira, à direita, e chicoteiam para a esquerda e para cima */
vid(`M-9 -9H1545V1040H-9Z`,1);
const pe=[1120,860];
const ceu=[[[-20,60],[300,10],[620,120],[900,60],[1180,-30]],[[-20,190],[260,120],[560,250],[830,190],[1040,60],[1300,-30]],[[-20,330],[230,250],[520,390],[790,330],[960,190],[1240,70],[1560,40]],[[-20,470],[220,390],[500,520],[770,470],[930,330],[1180,190],[1560,170]],[[-20,600],[240,520],[500,640],[760,600],[930,470],[1200,330],[1560,330]],[[-20,700],[260,640],[520,730],[790,700],[980,590],[1240,480],[1560,500]]];
const naCurva=(q,X)=>{for(let i=0;i<q.length-1;i++)if(X>=q[i][0]&&X<=q[i+1][0]){const a=q[i-1]||q[i],b=q[i],c=q[i+1],e=q[i+2]||c,B4=[b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6],c];let lo=0,hi=1;for(let k=0;k<24;k++){const m=(lo+hi)/2;B(B4,m)[0]<X?lo=m:hi=m}return B(B4,lo)[1]}return 0};
const emenda=(q,X,L,w=4.5)=>{const y=naCurva(q,X);fio(`M${X} ${f(y)}C${X-34} ${f(y+L*.3)} ${X+30} ${f(y+L*.6)} ${X-12} ${f(y+L)}`,w)};
fio('M330 -9C300 20 330 36 296 60',4.5);
ceu.forEach((q,i)=>{vid(curva(q)+`L1560 1040L-20 1040Z`,[0,1,2,1,2,3][i],i%2?5:7);for(const X of [[92,452,742],[300,620],[150,430,700],[330,640,20],[210,520],[90,700]][i])emenda(q,X,210)});
/* lua com halo, partida pelas próprias linhas do céu */
const disco=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
vid(disco(1130,352,262),4,6);
for(let i=0;i<14;i++){const a=i/14*2*Math.PI+.1,c=Math.cos,s=Math.sin;fio(`M${f(1130+c(a)*196)} ${f(352+s(a)*196)}Q${f(1130+c(a+.16)*232)} ${f(352+s(a+.16)*232)} ${f(1130+c(a+.05)*262)} ${f(352+s(a+.05)*262)}`,4)}
vid(disco(1130,352,196),5,7);fio('M944 292C1010 330 1080 250 1160 286S1290 300 1322 330',4);fio('M938 392C1010 440 1090 380 1160 420S1290 440 1318 408',4);
/* água: faixas onduladas, com o reflexo da lua */
const onda=(y,a,l,ph)=>Array.from({length:13},(_,i)=>[-30+i*133,y+Math.sin(i*133/l+ph)*a+Math.sin(i*133/l*2.3+ph*2)*a*.35]);
[[742,12,150,.2,3],[778,13,130,1.6,16],[820,15,150,3,15],[868,16,170,4.4,16],[922,17,160,.8,15],[976,16,190,2.4,16]].forEach(([y,a,l,p,m],i)=>{const q=onda(y,a,l,p);vid(curva(q)+'L1580 1050L-30 1050Z',m,i?5:7);
  const g=[86,120,150,130,96,70][i],x=1120+(i%2?26:-22),yy=X=>{const t=(X+30)/133,k=Math.min(11,Math.floor(t));return q[k][1]+(q[k+1][1]-q[k][1])*(t-k)};
  if(i>0)vid(`M${x-g} ${f(yy(x-g))}Q${x-g/2} ${f(yy(x-g/2)-1)} ${x} ${f(yy(x))}T${x+g} ${f(yy(x+g))}Q${x+g*.6} ${f(yy(x)+34)} ${x} ${f(yy(x)+32)}T${x-g} ${f(yy(x-g))}Z`,i%2?18:17,4.5);
  for(let k=0;k<4;k++){const X=(i*173+k*402+60)%1500;if(Math.abs(X-1120)>190)emenda(q,X,70,4)}});
const chicote=(q,w0,w1,m)=>{const n=90,pts=[];for(let i=0;i<=n;i++){const t=i/n*(q.length-1),k=Math.min(q.length-2,Math.floor(t)),a=q[k-1]||q[k],b=q[k],c=q[k+1],e=q[k+2]||c;pts.push(B([b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6],c],t-k))}
  const L=[],R=[];pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],k=Math.hypot(dx,dy)||1,t=i/n,g=(w0+(w1-w0)*t)*Math.sin(Math.PI*Math.min(1,.12+t*.9))**.6;L.push([p[0]-dy/k*g,p[1]+dx/k*g]);R.unshift([p[0]+dy/k*g,p[1]-dx/k*g])});vid(curva(L)+'L'+curva(R).slice(1)+'Z',m,5)};
vid(curva([[30,742],[70,640],[160,574],[262,572],[340,622],[362,700],[322,770],[250,792],[150,800],[60,790],[30,742]])+'Z',3,5);
vid(curva([[150,690],[190,636],[262,630],[300,674],[286,726],[236,738],[180,740],[150,690]])+'Z',17,5);
chicote([[1010,840],[830,896],[620,944],[400,956],[180,900],[62,780],[80,650],[180,572],[296,590],[348,680],[310,764],[226,770],[196,706],[238,664],[272,696]],19,5,17);
chicote([[900,1060],[640,1040],[420,1010],[200,1000],[60,930],[-30,820]],15,8,18);
chicote([[980,770],[780,800],[640,838],[520,850],[430,826],[404,762],[446,724],[486,752],[468,784]],11,4,4);
/* folhas em lâmina: duas metades com a dobra no meio */
const lamina=(p,w,m1,m2,volta=0)=>{const n=26,L=[],R=[],C=[];for(let i=0;i<=n;i++){const t=i/n,a=B(p,t),b=B(p,Math.min(1,t+.01)),c=B(p,Math.max(0,t-.01)),dx=b[0]-c[0],dy=b[1]-c[1],k=Math.hypot(dx,dy)||1,g=w*Math.pow(1-t,.62)*(1-.35*Math.pow(1-t,3));L.push([a[0]-dy/k*g,a[1]+dx/k*g]);R.push([a[0]+dy/k*g,a[1]-dx/k*g]);C.push(a)}
  const j=q=>curva(q);vid(j(L)+'L'+j([...C].reverse()).slice(1)+'Z',m1,5);vid(j(R)+'L'+j([...C].reverse()).slice(1)+'Z',m2,5);
  for(const k of [.35,.68])for(const [Q,s] of [[L,1],[R,1]])veia(curva(C.map((c,i)=>[c[0]+(Q[i][0]-c[0])*k,c[1]+(Q[i][1]-c[1])*k]).slice(1,-4)),1.3)};
const haste=(p,w=9)=>{const n=20,L=[],R=[];for(let i=0;i<=n;i++){const t=i/n,a=B(p,t),b=B(p,Math.min(1,t+.01)),c=B(p,Math.max(0,t-.01)),dx=b[0]-c[0],dy=b[1]-c[1],k=Math.hypot(dx,dy),g=w*(1-.35*t);L.push([a[0]-dy/k*g,a[1]+dx/k*g]);R.unshift([a[0]+dy/k*g,a[1]-dx/k*g])}vid(curva(L)+'L'+curva(R).slice(1)+'Z',9,5)};
/* íris */
const IR={fundo:['M0 12C-40 -30 -56 -96 -12 -146C-3 -156 10 -152 16 -140C54 -94 40 -30 0 12Z'],pe:['M-6 10C-40 -2 -84 -34 -96 -78C-102 -98 -92 -112 -98 -130C-88 -150 -62 -146 -48 -124C-44 -110 -34 -108 -30 -92C-20 -62 -10 -30 -6 10Z','M6 10C40 -2 84 -34 96 -78C102 -98 92 -112 98 -130C88 -150 62 -146 48 -124C44 -110 34 -108 30 -92C20 -62 10 -30 6 10Z'],cai:['M-8 4C-34 -22 -86 -34 -122 -10C-138 0 -142 14 -158 24C-178 44 -170 72 -180 92C-184 116 -160 134 -140 120C-128 112 -124 96 -110 92C-96 84 -98 68 -84 60C-56 44 -26 34 -8 4Z','M8 4C34 -22 86 -34 122 -10C138 0 142 14 158 24C178 44 170 72 180 92C184 116 160 134 140 120C128 112 124 96 110 92C96 84 98 68 84 60C56 44 26 34 8 4Z'],meio:'M-10 6C-30 28 -46 52 -52 78C-54 92 -64 98 -62 114C-60 130 -46 134 -38 146C-22 166 -10 158 0 164C10 158 22 166 38 146C46 134 60 130 62 114C64 98 54 92 52 78C46 52 30 28 10 6Z'};
const T=(d,x,y,s,r)=>{const c=Math.cos(r)*s,z=Math.sin(r)*s;let i=0,b;return d.replace(/-?\d+(\.\d+)?/g,v=>{if(i++%2===0){b=+v;return '@'}const n=+v;return `${f(x+b*c-n*z)} ${f(y+b*z+n*c)}`}).replace(/@ ?/g,'')};
const iris=(x,y,s,r)=>{const t=d=>T(d,x,y,s,r),v=(d,m)=>vid(t(d),m,5.5),e=(d,w)=>veia(t(d),w);
  v(IR.fundo[0],12);e('M0 0C-10 -50 -12 -90 0 -130',2);e('M-3 -10C-28 -50 -30 -90 -14 -122');e('M3 -10C28 -50 28 -90 16 -118');
  IR.pe.forEach((d,i)=>{v(d,i?11:10);const q=i?1:-1;e(`M${8*q} 2C${44*q} -24 ${82*q} -66 ${80*q} -112`,2);e(`M${8*q} 0C${34*q} -34 ${60*q} -70 ${64*q} -106`);e(`M${10*q} 2C${54*q} -12 ${94*q} -56 ${90*q} -96`)});
  IR.cai.forEach((d,i)=>{v(d,i?10:12);const q=i?1:-1;e(`M${14*q} 4C${70*q} -10 ${132*q} 14 ${152*q} 96`,2);e(`M${20*q} -2C${80*q} -26 ${132*q} 0 ${164*q} 84`);e(`M${18*q} 8C${64*q} 14 ${104*q} 24 ${134*q} 92`)});
  v(IR.meio,11);for(const k of [-26,-13,0,13,26])e(`M${k*.2} 44C${k*.9} 80 ${k*1.5} 104 ${k*1.4} 146`,k?1.6:2.2);
  v('M-7 14C-20 40 -20 66 0 88C20 66 20 40 7 14Z',13);v('M-13 2C-30 -6 -52 -4 -66 10C-50 20 -28 18 -13 2Z',13);v('M13 2C30 -6 52 -4 66 10C50 20 28 18 13 2Z',13);
  v('M0 16C-20 8 -26 -16 -12 -30C-4 -22 4 -22 12 -30C26 -16 20 8 0 16Z',11)};
const botao=(x,y,s,r)=>{const t=d=>T(d,x,y,s,r);vid(t('M0 40C-26 20 -24 -40 6 -92C22 -50 26 14 0 40Z'),12);vid(t('M0 40C10 0 20 -30 6 -92C30 -56 34 14 0 40Z'),10);vid(t('M-12 64C-36 30 -22 0 -14 -14C-10 10 4 26 12 34C16 14 22 4 26 -2C34 24 26 54 12 64Z'),8)};
/* touceira: de trás para a frente */
lamina([[1210,1060],[1300,900],[1440,760],[1552,470]],30,8,7);
lamina([[1000,1060],[900,900],[850,640],[700,430]],30,7,8);
lamina([[1260,1060],[1390,960],[1480,930],[1570,760]],26,7,8);
haste([[1150,1060],[1160,860],[1090,640],[1124,420]],10);
haste([[1210,1060],[1260,900],[1360,800],[1338,640]],9);
haste([[1040,1060],[1000,960],[950,880],[958,760]],9);
haste([[1100,1060],[1100,900],[1220,640],[1290,250]],7);
lamina([[1090,1070],[1110,800],[1230,700],[1236,430]],32,9,8);
iris(1124,300,1.06,.04);
iris(1338,560,.92,.2);
iris(952,668,.86,-.16);
botao(1296,212,.86,.16);
lamina([[1060,1080],[1040,940],[1040,760],[900,900]],30,9,8);
lamina([[1170,1080],[1190,930],[1260,820],[1400,900]],34,8,9);
lamina([[1110,1090],[1120,960],[1090,840],[1140,690]],28,7,9);
lamina([[960,1080],[880,1000],[800,930],[690,960]],26,8,7);
const svg=(b,c)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${b}"/>${c}</svg>`;
fs.mkdirSync(out,{recursive:true});const E=2;
const sal=(n,s,r)=>fs.writeFileSync(out+'/'+n,new Resvg(s,{fitTo:{mode:'width',value:W*E}}).render().asPng());
sal('ids.png',svg(P(1),cor.join('')).replace('<svg ','<svg shape-rendering="crispEdges" '));sal('chumbo.png',svg('#000',ch.join('')));sal('pintura.png',svg('#000',pin.join('')));
