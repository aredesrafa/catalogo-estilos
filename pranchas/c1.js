const {t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play}=require('./lib.js');
const S={};
S['minimalism']=P=>r(0,0,800,1000,'#fbfbfa')+
 t(72,112,'Oitava',{s:40,w:500,c:'#111',ls:-1})+
 l(72,640,728,640,'#111',1.5)+mv('float',600,640,0,c(601,640,13,'#111'))+
 t(601,600,'105.8',{s:22,w:500,c:'#111',a:'m'})+
 t(72,904,'Concerto para a madrugada',{s:22,c:'#111'})+t(72,936,'Sábado, 23h',{s:22,c:'#767676'})+
 c(700,908,28,'#111')+play(700,908,17,'#fbfbfa');

S['brutalism']=P=>{const T=(x,y,s,o)=>t(x,y,s,{f:'Tinos',fb:'serif',s:26,...o}),B='#0000ee',u={'text-decoration':'underline',c:B};
 const td=(y,a,b)=>r(24,y,300,48,'none',{stroke:'#808080','stroke-width':2})+r(324,y,452,48,'none',{stroke:'#808080','stroke-width':2})+T(36,y+33,a,{w:700})+T(336,y+33,b);
 return r(0,0,800,1000,'#fff')+T(24,46,'index',u)+T(100,46,'|')+T(122,46,'programa',u)+T(236,46,'|')+T(258,46,'arquivo',u)+T(352,46,'|')+T(374,46,'contato',u)+
 l(24,68,776,68,'#808080',2)+l(24,70,776,70,'#dcdcdc',2)+
 T(10,246,'OITAVA',{s:216,w:700,ls:-9})+
 T(24,306,'Rádio. 105.8 FM. Transmitindo desde sempre, sem logotipo.',{s:28})+
 td(338,'Programa','Concerto para a madrugada')+td(386,'Quando','Sábado, 23h')+td(434,'Formato','audio/mpeg, 128 kbps')+td(482,'Última edição','ontem')+
 r(24,560,220,56,'#efefef',{stroke:'#555','stroke-width':3})+T(134,597,'Tocar agora',{a:'m'})+T(262,597,'(abre em outra janela)',{c:'#555'})+
 l(24,652,776,652,'#808080',2)+T(24,700,'Lista de músicas',{s:38,w:700})+
 ['Abertura, 4:12','Marés, 6:03','Sem título, 3:47','Vento de sul, 8:20'].map((s,i)=>c(48,734+i*40,5,'#000')+T(66,743+i*40,s,u)).join('')+
 t(24,934,'404 locutor não encontrado',{f:'Space Mono',fb:'monospace',s:24,c:'#f00'})+T(24,974,'Voltar ao topo',u)};

S['neobrutalism']=P=>{const K='#111',bx=(x,y,w,h,f,q=0,d=14)=>r(x+d,y+d,w,h,K,{rx:q})+r(x,y,w,h,f,{rx:q,stroke:K,'stroke-width':6});const A=(x,y,s,o)=>t(x,y,s,{f:'Archivo Black',c:K,...o});
 return r(0,0,800,1000,'#ffd93d')+n(9,i=>n(12,j=>c(40+i*90,40+j*90,3,'#111',{opacity:.25})))+
 bx(48,52,540,150,'#fff')+A(74,160,'OITAVA',{s:104,ls:-3})+
 g({transform:'rotate(7 666 138)'},bx(610,92,140,88,'#ff6b9d',44,8)+A(680,148,'105.8',{s:34,a:'m'}))+
 bx(48,256,690,440,'#6c8cff',28)+
 bx(84,292,618,190,'#fff',14,0)+g({},n(17,i=>{const h=[50,90,140,70,110,150,60,100,130,80,150,60,110,140,70,95,45][i];return `<g class="a-bar" style="transform-origin:0 462px;animation-delay:${-i*.13}s">${r(108+i*34,462-h,24,h,i%3?K:'#ff6b9d')}</g>`}))+
 bx(84,520,200,136,'#b8ff5c',68,10)+play(184,588,60,K)+
 A(320,574,'Concerto para',{s:42,c:'#fff',ls:-1})+A(320,622,'a madrugada',{s:42,c:'#fff',ls:-1})+
 bx(48,752,330,182,'#ff8a3d')+A(76,820,'Sábado',{s:52,ls:-1})+A(76,894,'23h',{s:78,ls:-2})+
 bx(424,752,314,182,'#fff')+t(452,806,'Lembrete',{s:30,w:700,c:K})+r(452,836,120,62,'#b8ff5c',{rx:31,stroke:K,'stroke-width':6})+c(541,867,22,K)+t(592,877,'Ligado',{s:30,w:700,c:K})};

S['neumorphism']=P=>{const B='#e3e8ef',T='#5b6678',o=`filter:url(#${P}o)`;
 return `<defs>${sh(P+'o',[[-14,-14,16,'#ffffff',1],[14,14,18,'#a9b4c6',.75]],.6)}${ish(P+'i',[[9,9,8,'#a3afc2',.85],[-9,-9,8,'#ffffff',1]])}${sh(P+'s',[[-7,-7,8,'#ffffff',1],[7,7,9,'#a9b4c6',.8]],.7)}${lg(P+'g',[[0,'#eef2f7'],[1,'#d6dce6']],1,1)}</defs>`+
 r(0,0,800,1000,B)+r(90,80,620,840,B,{rx:72,filter:`url(#${P}o)`})+
 t(400,168,'Oitava',{s:38,w:700,c:T,a:'m',ls:.5})+t(400,204,'105.8 FM',{s:24,w:500,c:'#6c788b',a:'m'})+
 c(400,410,160,B,{filter:`url(#${P}o)`})+c(400,410,124,'#dfe5ed',{filter:`url(#${P}i)`})+c(400,410,78,`url(#${P}g)`,{filter:`url(#${P}s)`})+
 mv('sweep',400,410,0,c(400,352,8,'#5a7be8'))+
 t(400,636,'Concerto para a madrugada',{s:28,w:600,c:T,a:'m'})+t(400,672,'Sábado, 23h',{s:23,w:500,c:'#6c788b',a:'m'})+
 r(160,704,480,22,B,{rx:11,filter:`url(#${P}i)`})+r(163,707,290,16,'#5a7be8',{rx:8})+c(453,715,19,B,{filter:`url(#${P}s)`})+
 c(400,820,54,B,{filter:`url(#${P}s)`})+play(402,820,32,'#5a7be8')+
 c(250,820,38,B,{filter:`url(#${P}s)`})+c(550,820,38,B,{filter:`url(#${P}s)`})+
 p('M262 804L240 820L262 836ZM236 804V836',T,{stroke:T,'stroke-width':4,'stroke-linejoin':'round'})+p('M538 804L560 820L538 836ZM564 804V836',T,{stroke:T,'stroke-width':4,'stroke-linejoin':'round'})};

S['glassmorphism']=P=>`<image href="fotos/vidro-0.jpg" width="800" height="1000"/>`+mv('fade',400,500,.7,`<image href="fotos/vidro-4.jpg" width="800" height="1000"/>`);

S['skeuomorphism']=P=>`<image href="fotos/aparelho-0.jpg" width="800" height="1000"/>`+mv('fade',400,500,.7,`<image href="fotos/aparelho-1.jpg" width="800" height="1000"/>`);
S['flat-design']=P=>r(0,0,800,1000,'#1abc9c')+c(400,430,300,'#16a085')+
 r(170,300,460,300,'#ecf0f1',{rx:18})+r(170,300,460,36,'#bdc3c7',{rx:18})+r(170,318,460,18,'#ecf0f1')+
 l(560,302,640,150,'#34495e',12,{'stroke-linecap':'round'})+c(640,150,16,'#e74c3c')+
 c(300,450,104,'#34495e')+c(300,450,72,'#2c3e50')+mv('pulse',300,450,0,c(300,450,34,'#e74c3c'))+
 r(436,346,164,76,'#f1c40f',{rx:8})+n(6,i=>l(456+i*25,366,456+i*25,i%2?386:396,'#2c3e50',5))+r(534,354,6,60,'#e74c3c')+
 c(476,488,34,'#e67e22')+r(473,458,6,24,'#ecf0f1',{rx:3})+c(562,488,34,'#3498db')+r(559,458,6,24,'#ecf0f1',{rx:3})+
 r(436,542,164,14,'#bdc3c7',{rx:7})+r(436,542,96,14,'#e74c3c',{rx:7})+r(214,600,60,22,'#34495e',{rx:4})+r(526,600,60,22,'#34495e',{rx:4})+
 r(0,760,800,240,'#2c3e50')+t(60,846,'Oitava 105.8',{f:'Open Sans',s:56,w:700,c:'#fff',ls:-1})+t(60,896,'Concerto para a madrugada',{f:'Open Sans',s:28,c:'#fff'})+t(60,936,'Sábado, 23h',{f:'Open Sans',s:28,c:'#bdc3c7'})+
 c(676,876,56,'#e74c3c')+play(680,876,38,'#fff');

S['claymorphism']=P=>{const F=`url(#${P}c)`,b=(x,y,w,h,f,q)=>r(x,y,w,h,f,{rx:q,filter:F});
 return `<defs><filter id="${P}c" x="-40%" y="-40%" width="180%" height="190%"><feOffset in="SourceAlpha" dx="-14" dy="-16"/><feGaussianBlur stdDeviation="13" result="a"/><feComposite in="SourceAlpha" in2="a" operator="out" result="A"/><feFlood flood-color="#3b1a78" flood-opacity=".34"/><feComposite in2="A" operator="in" result="dk"/><feOffset in="SourceAlpha" dx="12" dy="14"/><feGaussianBlur stdDeviation="9" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="B"/><feFlood flood-color="#fff" flood-opacity=".75"/><feComposite in2="B" operator="in" result="lt"/><feGaussianBlur in="SourceAlpha" stdDeviation="22"/><feOffset dx="0" dy="28" result="d"/><feFlood flood-color="#7a4bc4" flood-opacity=".42"/><feComposite in2="d" operator="in" result="dr"/><feMerge><feMergeNode in="dr"/><feMergeNode in="SourceGraphic"/><feMergeNode in="dk"/><feMergeNode in="lt"/></feMerge></filter>${lg(P+'g',[[0,'#d9c6ff'],[1,'#b79bff']])}</defs>`+
 r(0,0,800,1000,`url(#${P}g)`)+
 g({transform:'rotate(24 560 200)'},b(542,90,36,190,'#ffb3d1',18))+c(604,96,38,'#ff7eb3',{filter:F})+
 b(120,240,560,390,'#ff9ecb',130)+c(290,436,124,'#fff3b8',{filter:F})+c(290,436,62,'#ffce4a',{filter:F})+
 b(446,318,180,92,'#fff',46)+t(536,378,'105.8',{f:'Baloo 2',s:46,w:800,c:'#5b2aa8',a:'m'})+
 c(490,500,46,'#7fe3d4',{filter:F})+c(590,500,46,'#8fb8ff',{filter:F})+b(190,612,96,62,'#ff7eb3',30)+b(514,612,96,62,'#ff7eb3',30)+
 t(400,794,'Oitava',{f:'Baloo 2',s:104,w:800,c:'#4a1f91',a:'m',ls:-2})+t(400,842,'Concerto para a madrugada',{f:'Baloo 2',s:34,w:700,c:'#4a1f91',a:'m'})+
 b(276,868,248,82,'#fff',41)+t(400,922,'Sábado, 23h',{f:'Baloo 2',s:32,w:800,c:'#4a1f91',a:'m'})};

S['soft-ui']=P=>`<defs>${lg(P+'b',[[0,'#fdf1f4'],[.5,'#f0eefd'],[1,'#e6f4fb']],1,1)}${sh(P+'s',[[0,34,34,'#8f86d8',.26]],.4)}${sh(P+'c',[[0,16,16,'#6d5ce0',.45]],.6)}${lg(P+'a',[[0,'#ffc2d4'],[1,'#a99cff']],1,1)}${lg(P+'v',[[0,'#8f7ff7'],[1,'#6d5ce0']])}${blur(P+'u',30)}</defs>`+
 r(0,0,800,1000,`url(#${P}b)`)+t(72,116,'Bom dia, coruja',{s:46,w:700,c:'#2e2a4f',ls:-1})+t(72,158,'Oitava 105.8 FM',{s:27,w:500,c:'#625d86'})+c(698,116,36,`url(#${P}a)`)+
 r(72,206,656,470,'#fff',{rx:48,filter:`url(#${P}s)`})+`<clipPath id="${P}k">${r(104,238,592,270,'#000',{rx:32})}</clipPath>`+g({'clip-path':`url(#${P}k)`},r(104,238,592,270,`url(#${P}a)`),c(560,330,60,'#fff',{opacity:.85}),g({filter:`url(#${P}u)`},e(260,520,240,90,'#fff',{opacity:.8}),e(560,530,220,70,'#fff',{opacity:.7})))+
 t(108,568,'Concerto para a madrugada',{s:35,w:700,c:'#2e2a4f',ls:-.8})+t(108,612,'Sábado, 23h',{s:27,w:500,c:'#625d86'})+c(646,594,42,`url(#${P}v)`,{filter:`url(#${P}c)`})+play(649,594,28,'#fff')+
 [['Marés','6:03','#ffd9e3'],['Vento de sul','8:20','#d8ecfb']].map(([a,b,k],i)=>r(72,724+i*124,656,100,'#fff',{rx:32,filter:`url(#${P}s)`})+r(92,742+i*124,64,64,k,{rx:22})+t(182,784+i*124,a,{s:29,w:600,c:'#2e2a4f'})+t(694,784+i*124,b,{s:26,w:500,c:'#625d86',a:'e'})).join('');

S['liquid-design']=P=>{const sc=n(9,i=>p(`M-60 ${-40+i*130}C180 ${-160+i*130} 420 ${140+i*130} 860 ${-60+i*130}V${70+i*130}C420 ${270+i*130} 180 ${-30+i*130} -60 ${90+i*130}Z`,['#ff5a36','#ffb199','#0b57ff','#ffd8c4','#ff8a1f','#0a2a8a','#ffc7dd','#ff5a36','#0b57ff'][i]));
 const gl=(id,shape,cx,cy,k,edge)=>`<clipPath id="${P}${id}">${shape('#000')}</clipPath>`+g({filter:`url(#${P}d)`},shape('#fff',{opacity:.01}))+g({'clip-path':`url(#${P}${id})`},`<use href="#${P}S" xlink:href="#${P}S" transform="translate(${cx} ${cy}) scale(${k} ${-k*.72}) translate(${-cx} ${-cy})"/>`,g({filter:`url(#${P}b)`},shape('none',{stroke:'#fff','stroke-width':22,opacity:.7})),shape('#fff',{opacity:.16}))+shape('none',{stroke:`url(#${P}e)`,'stroke-width':3.5});
 const pill=(x,y,w,h)=>(f,o)=>r(x,y,w,h,f,{rx:h/2,...o}),blob=(f,o)=>p('M128 610C150 560 250 566 330 582C400 596 440 600 520 578C610 552 690 570 690 660C690 752 604 764 516 742C440 722 396 724 320 742C226 764 110 740 128 610Z',f,o);
 return `<defs><g id="${P}S">${r(0,0,800,1000,'#ffd8c4')}${sc}</g>${blur(P+'b',9)}<filter id="${P}d" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="16"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 .15 0 0 0 40 0"/><feOffset dy="16"/></filter>${lg(P+'e',[[0,'#fff',1],[.45,'#fff',.15],[1,'#fff',.9]],1,1)}</defs><use href="#${P}S" xlink:href="#${P}S"/>`+
 gl('a',pill(60,64,470,104),295,116,1.25)+t(100,132,'Oitava 105.8',{s:46,w:700,c:'#0a1f66',ls:-1})+gl('b',(f,o)=>c(684,116,52,f,o),684,116,1.4)+p('M664 104H704M664 116H704M664 128H704',undefined,{stroke:'#0a1f66','stroke-width':5,'stroke-linecap':'round'})+
 g({},gl('c',blob,410,660,1.3)+play(228,658,56,'#fff')+t(300,652,'Concerto para',{s:44,w:700,c:'#fff',ls:-1})+t(300,700,'a madrugada',{s:44,w:700,c:'#fff',ls:-1}))+
 gl('g',pill(230,846,340,88),400,890,1.3)+t(400,903,'Sábado, 23h',{s:36,w:700,c:'#0a1f66',a:'m'})};

S['editorial-ui']=P=>{const N=(x,y,s,o)=>t(x,y,s,{f:'Newsreader',fb:'serif',s:22,c:'#1c1a17',...o}),col=(x,y,L,o)=>L.map((s,i)=>N(x,y+i*30,s,{s:20.5,...o})).join('');
 return `<defs>${lg(P+'s',[[0,'#0d1a2f'],[.55,'#33506d'],[1,'#c98f6a']])}${lg(P+'m',[[0,'#101c2b'],[1,'#05090f']])}<filter id="${P}g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 -.18"/></filter></defs>`+r(0,0,800,1000,'#fff')+
 t(48,52,'Música',{s:20,w:500,c:'#1c1a17'})+t(136,52,'Ensaio',{s:20,w:700,c:'#b3261e'})+t(224,52,'Entrevista',{s:20,w:500,c:'#1c1a17'})+t(752,52,'Edição 58',{s:20,w:500,c:'#1c1a17',a:'e'})+
 t(400,138,'Oitava',{f:'Playfair Display',fb:'serif',s:92,w:900,c:'#1c1a17',a:'m',ls:-2})+l(48,166,752,166,'#1c1a17',4)+l(48,173,752,173,'#1c1a17',1)+
 r(48,196,704,330,`url(#${P}s)`)+c(590,300,34,'#f7e6c8')+p('M48 440Q220 400 380 446T752 430V526H48Z',`url(#${P}m)`)+n(9,i=>r(560+i%3*9-i*1.5,452+i*8,60-i*4,2,'#f7e6c8',{opacity:.6-i*.05}))+p('M196 440L206 330L216 440M199 404H213M201 378H211M206 330V300',undefined,{stroke:'#05090f','stroke-width':4})+r(48,196,704,330,'#fff',{filter:`url(#${P}g)`,opacity:.5})+
 t(48,552,'A antena da Oitava, 105.8 FM, vista do cais. Ilustração.',{s:18,c:'#5c5850'})+
 t(44,640,'Concerto para',{f:'Playfair Display',fb:'serif',s:86,w:700,c:'#1c1a17',ls:-2.5})+t(44,722,'a madrugada',{f:'Playfair Display',fb:'serif',s:86,i:1,c:'#1c1a17',ls:-2})+
 N(48,772,'Todo sábado, às 23h, uma rádio desliga as luzes e deixa a cidade tocar.',{s:22.4,w:600})+l(48,796,752,796,'#1c1a17',1)+
 t(48,886,'A',{f:'Playfair Display',fb:'serif',s:92,w:900,c:'#b3261e'})+col(116,838,['primeira nota chega','quando os ônibus já'])+col(48,898,['pararam. Ninguém fala.','O estúdio tem uma mesa,','duas cadeiras e um piano'])+
 l(292,822,292,970,'#bbb',1)+col(310,838,['que veio de balsa. O','programa nunca repetiu','uma abertura e não avisa','quando vai terminar.','Quem liga é atendido.'])+l(528,822,528,970,'#bbb',1)+
 t(546,850,'“O silêncio',{f:'Playfair Display',fb:'serif',s:33,i:1,c:'#b3261e'})+t(546,888,'também tem',{f:'Playfair Display',fb:'serif',s:33,i:1,c:'#b3261e'})+t(546,926,'programação.”',{f:'Playfair Display',fb:'serif',s:33,i:1,c:'#b3261e'})+t(546,960,'9 min de leitura',{s:18,c:'#5c5850'})};

// a colagem do hero com a palavra esticada por cima, em cor invertida
S['anti-design']=P=>{const {LETRAS}=require('../boards/anti-design/board.js');
 const pal=(s,x,y,w,h,gs)=>{const q=(w-6*(s.length-1))/gs.reduce((a,b)=>a+b);return [...s].map((ch,i)=>{const[v,d]=LETRAS(ch),[a,b,W,H]=v.split(' ').map(Number),k=gs[i]*q,o=p(d,'#fff',{transform:`translate(${x} ${y}) scale(${(k/W).toFixed(3)} ${(h/H).toFixed(3)}) translate(${-a} ${-b})`});x+=k+6;return o}).join('')};
 const A=(x,y,s,o)=>t(x,y,s,{f:'Arimo',fb:'Arial,sans-serif',w:700,c:'#000',ls:-3,...o});
 return `<image href="fotos/feio.jpg" width="800" height="1000"/><g style="mix-blend-mode:difference">${pal('OITAVA',10,12,780,390,[1.5,.5,1.1,1.4,1.2,1.1])}</g>`+
 g({transform:'rotate(-5 0 500)'},r(-20,452,372,104,'#fff200')+A(24,528,'105.8 FM',{s:72}))+
 g({transform:'rotate(3 400 900)'},r(150,846,690,66,'#fff200')+A(172,896,'Concerto para a madrugada',{s:47})+r(150,918,260,54,'#fff200')+A(172,959,'Sábado, 23h',{s:38}))};
module.exports=S;
