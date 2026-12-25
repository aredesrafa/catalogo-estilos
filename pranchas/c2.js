const {t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play}=require('./lib.js');
const S={};
const star=(x,y,R,q,k,f,a0=0)=>p('M'+Array.from({length:k*2},(_,i)=>pol(x,y,i%2?q:R,a0+i*180/k).join(' ')).join('L')+'Z',f);

S['retrofuturism']=P=>{const o='#e4572e',T='#0f6e73',Y='#f4b942',B='#f6ead2',N='#17323a';
 return `<defs>${lg(P+'s',[[0,'#0f6e73'],[.62,'#4fa79a'],[1,'#f4c97a']])}</defs>`+r(0,0,800,1000,`url(#${P}s)`)+
 n(26,i=>{const R=rnd(i*77+5);const x=R()*800,y=R()*430;return star(x,y,5+R()*7,1.6,4,B,0)})+
 c(590,250,120,Y)+g({'clip-path':`url(#${P}c)`},r(460,200,260,16,o),r(460,238,260,30,'#f7d58a'),r(460,296,260,12,o))+`<clipPath id="${P}c">${c(590,250,120,'#000')}</clipPath>`+
 g({transform:'rotate(-18 590 250)'},p('M400 250A190 42 0 0 0 780 250A190 26 0 0 1 400 250Z',B),p('M472 226A190 42 0 0 0 400 250A190 26 0 0 0 480 268Z',B))+
 p('M0 760Q200 700 400 742T800 720V1000H0Z',N)+p('M0 800Q240 748 460 790T800 770V1000H0Z',o)+
 // torre foguete
 p('M250 760C224 640 224 430 288 250C352 430 352 640 326 760Z',B)+p('M288 250C352 430 352 640 326 760H288Z','#dccba4')+p('M254 366Q288 350 322 366L330 404Q288 388 246 404Z',o)+
 p('M238 600C190 640 170 720 168 800L252 740Z',T)+p('M338 600C386 640 406 720 408 800L324 740Z','#0b565a')+c(288,470,27,T)+c(288,470,16,Y)+c(288,560,19,T)+c(288,560,10,Y)+l(288,250,288,150,B,6)+
 mv('pulse',288,150,0,[34,62,90].map((q,i)=>p(arc(288,150,q,-50,50)+arc(288,150,q,130,230),undefined,{stroke:B,'stroke-width':7-i*1.5,'stroke-linecap':'round'})).join(''),c(288,150,13,o))+
 // cidade
 p('M470 780V650H500V780M520 780V600Q548 560 576 600V780M600 780V680H640V780','#17323a')+e(548,602,56,13,Y)+e(620,682,44,10,Y)+l(548,570,548,520,'#17323a',5)+
 p('M430 790Q600 700 800 742','none',{stroke:B,'stroke-width':7})+r(690,712,66,24,B,{rx:12})+r(700,717,34,10,T,{rx:5})+
 g({transform:'rotate(-6 300 880)'},t(48,912,'Oitava',{f:'Yellowtail',fb:'cursive',s:150,c:B}))+star(690,872,74,26,7,Y,-90)+t(690,882,'105.8',{f:'Jost',s:32,w:700,c:N,a:'m'})+
 t(56,968,'Concerto para a madrugada. Sábado, 23h',{f:'Jost',s:28,w:500,c:B})};

S['futurism']=P=>{const F=(x,y,s,z,a,k='#12110f',f='Bodoni Moda',w=900)=>g({transform:`translate(${x} ${y}) rotate(${a})`},t(0,0,s,{f,fb:'serif',s:z,w,c:k}));
 return r(0,0,800,1000,'#e9d9b4')+
 n(15,i=>p(`M800 ${-60+i*24}L${-100+i*22} ${1000}L${-40+i*36} 1000Z`,['#c8321f','#e9d9b4','#1d4a5e','#e9d9b4','#e08a1e'][i%5],{opacity:.9}))+
 n(9,i=>c(250+i*34,640-i*46,190-i*14,'none',{stroke:'#12110f','stroke-width':9-i*.8,'stroke-dasharray':`${150-i*9} ${40+i*10}`,opacity:1-i*.06}))+
 p('M60 690L250 640L440 560L700 330L470 640L262 700Z','#12110f')+p('M250 640L700 330L300 560Z','#c8321f')+
 F(24,250,'zzz',84,-14)+F(140,228,'ZZZ',112,-18)+F(330,212,'UUU',118,-20,'#c8321f')+F(590,150,'M',170,-24)+
 F(40,420,'TA',130,8,'#1d4a5e')+F(196,440,'TA',92,4)+F(306,444,'ta',74,0)+F(376,444,'ta',50,-6)+F(424,438,'ta',32,-12)+
 F(486,770,'+ + +',84,-34,'#c8321f','Oswald',700)+F(560,832,'105.8',92,-34,'#12110f','Oswald',700)+
 r(0,846,800,154,'#12110f')+g({transform:'skewX(-16)'},t(290,962,'OITAVA',{f:'Oswald',s:128,w:700,c:'#e9d9b4',ls:2}))+t(790,884,'sábado 23h',{f:'Oswald',s:30,w:500,c:'#e08a1e',a:'e'})+F(490,846,'',1,0)+t(794,980,'concerto = madrugada + velocidade',{f:'Oswald',s:17.5,w:500,c:'#e9d9b4',a:'e'})};

S['cyberpunk']=P=>{const Y='#f7ee2a',M='#ff1f6b',C='#1fe5e8',K='#07080d',R=rnd(42);
 const win=(x,y,w,h,k)=>{let s=r(x,y,w,h,k);for(let a=y+16;a<Math.min(y+h,760);a+=18)for(let b=x+10;b<x+w-10;b+=16)if(R()>.72)s+=r(b,a,8,9,[M,C,Y,'#ff9b3d'][R()*4|0],{opacity:(.35+R()*.6).toFixed(2)});return s};
 const cut=(x,y,w,h,f,q=26,o)=>p(`M${x} ${y}H${x+w-q}L${x+w} ${y+q}V${y+h}H${x+q}L${x} ${y+h-q}Z`,f,o);
 return `<defs>${lg(P+'s',[[0,'#07080d'],[.6,'#2a0b3d'],[1,'#a01257']])}${blur(P+'b',22)}<clipPath id="${P}1">${r(0,540,800,40,'#000')}</clipPath><clipPath id="${P}2">${r(0,610,800,22,'#000')}</clipPath></defs>`+r(0,0,800,1000,`url(#${P}s)`)+
 win(0,220,130,600,'#0d0f1a')+win(150,120,110,700,'#0a0c15')+win(560,170,120,640,'#0d0f1a')+win(700,60,110,760,'#0a0c15')+win(280,300,90,520,'#10121f')+win(430,240,100,600,'#0b0d17')+
 g({filter:`url(#${P}b)`},r(596,196,64,280,M,{opacity:.8}),r(60,300,56,190,C,{opacity:.6}))+r(596,196,64,280,'#1a0512',{stroke:M,'stroke-width':4})+['深','夜','放','送'].map((s,i)=>t(628,254+i*64,s,{f:'Shippori Mincho',fb:'serif',s:52,w:600,c:'#ffd6e4',a:'m'})).join('')+
 r(60,300,56,190,'#04191c',{stroke:C,'stroke-width':3})+['電','波'].map((s,i)=>t(88,370+i*70,s,{f:'Shippori Mincho',fb:'serif',s:46,w:600,c:'#d5ffff',a:'m'})).join('')+
 n(70,i=>{const x=R()*800,y=R()*820;return l(x.toFixed(0),y.toFixed(0),(x-7).toFixed(0),(y+34).toFixed(0),'#bfefff',1.4,{opacity:.3})})+
 cut(36,520,728,176,Y,34)+t(62,688,'OITAVA',{f:'Chakra Petch',s:216,w:700,c:K,ls:-6})+
 mv('glitch',0,0,0,g({'clip-path':`url(#${P}1)`},r(36,540,728,40,Y),t(80,688,'OITAVA',{f:'Chakra Petch',s:216,w:700,c:M,ls:-6}),t(72,688,'OITAVA',{f:'Chakra Petch',s:216,w:700,c:K,ls:-6})),g({'clip-path':`url(#${P}2)`},r(20,610,760,22,Y),t(36,688,'OITAVA',{f:'Chakra Petch',s:216,w:700,c:'#0aa9ad',ls:-6}),t(44,688,'OITAVA',{f:'Chakra Petch',s:216,w:700,c:K,ls:-6})))+
 cut(36,716,440,96,K,22,{stroke:C,'stroke-width':3})+t(60,758,'Concerto para a madrugada',{f:'Chakra Petch',s:28,w:700,c:C})+t(60,792,'sinal pirata, 105.8 FM',{f:'Chakra Petch',s:23,w:500,c:'#fff'})+
 cut(496,716,268,96,M,22)+t(630,782,'SÁB 23h',{f:'Chakra Petch',s:52,w:700,c:'#fff',a:'m'})+
 r(0,840,800,160,K)+n(34,i=>r(40+i*9.6,866,[2,5,3,7][i*7%4],70,Y))+t(40,966,'SEM LICENÇA / NÃO RASTREAR',{f:'Chakra Petch',s:22,w:500,c:Y})+n(12,i=>p(`M${470+i*26} 936L${490+i*26} 866H${504+i*26}L${484+i*26} 936Z`,i<7?Y:'#3a3710'))+t(764,966,'v.23',{f:'Chakra Petch',s:22,w:500,c:Y,a:'e'})};

S['solarpunk']=P=>{const G='#1f6b45',D='#123f2c',L='#7cb95a',O='#f2b134',S1='#ffe9a8',W=5,st={stroke:D,'stroke-width':W,'stroke-linejoin':'round'};
 const leaf=(x,y,a,s,f)=>g({transform:`translate(${x} ${y}) rotate(${a}) scale(${s})`},p('M0 0C22 -30 26 -76 0 -110C-26 -76 -22 -30 0 0Z',f,{stroke:D,'stroke-width':W/s}),l(0,0,0,-84,D,3/s));
 return `<defs><clipPath id="${P}a">${p('M60 720V400A340 340 0 0 1 740 400V720Z','#000')}</clipPath></defs>`+r(0,0,800,1000,'#f7edcf')+p('M60 720V400A340 340 0 0 1 740 400V720Z','#bfe3dc')+
 g({'clip-path':`url(#${P}a)`},n(16,i=>{const a=180+i*11.25,[x,y]=pol(400,420,520,a),[X,Y]=pol(400,420,520,a+11.25);return p(`M400 420L${x} ${y}L${X} ${Y}Z`,i%2?'#ffd873':'#ffe9a8',st)}),c(400,420,120,O,st),p('M0 600Q200 500 400 580T800 540V760H0Z',L,st),p('M0 660Q220 580 460 640T800 620V760H0Z',G,st),
  // torres com jardins
  [[170,400,76],[560,350,92]].map(([x,y,w])=>p(`M${x} 700V${y+60}Q${x+w/2} ${y-30} ${x+w} ${y+60}V700Z`,'#fdf6e3',st)+n(4,i=>e(x+w/2,y+90+i*62,w*.72,17,i%2?L:G,st)+r(x+w*.3,y+108+i*62,w*.4,22,'#8fd0d6',{rx:11,stroke:D,'stroke-width':3}))).join(''),
  // painéis solares como pétalas
  g({transform:'translate(395 640)'},l(0,60,0,-150,D,12),n(7,i=>g({transform:`translate(0 -150) rotate(${-90+i*30})`},p('M0 0L-26 -96Q0 -122 26 -96Z','#2b6fa3',{stroke:D,'stroke-width':5}),l(0,0,0,-106,'#bfe3f2',2),l(-15,-54,15,-54,'#bfe3f2',2),l(-22,-84,22,-84,'#bfe3f2',2))),c(0,-150,20,O,st)))+
 p('M60 720V400A340 340 0 0 1 740 400V720Z','none',{stroke:D,'stroke-width':14})+p('M84 720V400A316 316 0 0 1 716 400V720Z','none',{stroke:O,'stroke-width':4})+
 [[30,730,-20,1.25,L],[56,650,24,1.1,G],[24,560,-14,1,L],[58,470,30,.9,G],[770,730,20,1.25,L],[744,650,-24,1.1,G],[776,560,14,1,L],[742,470,-30,.9,G]].map(a=>leaf(...a)).join('')+p('M40 740C20 600 70 520 44 400M760 740C780 600 730 520 756 400','none',{stroke:D,'stroke-width':6})+
 t(400,846,'Oitava',{f:'Federo',fb:'serif',s:132,c:D,a:'m'})+t(400,902,'Concerto para a madrugada',{f:'Federo',fb:'serif',s:40,c:G,a:'m'})+t(400,952,'105.8 FM, movida a sol. Sábado, 23h',{f:'Federo',fb:'serif',s:27,c:D,a:'m'})};

S['steampunk']=P=>{const gear=(x,y,R,k,f,o={})=>{let d='';for(let i=0;i<k;i++){const a=i*360/k,w=360/k;d+=[pol(x,y,R*.86,a),pol(x,y,R,a+w*.12),pol(x,y,R,a+w*.42),pol(x,y,R*.86,a+w*.54)].map((q,j)=>(i+j?'L':'M')+q.join(' ')).join('')}
  return g({filter:`url(#${P}s)`},p(d+'Z'+n(6,i=>{const[a,b]=pol(x,y,R*.5,i*60+30),q=R*.17;return `M${a-q} ${b}a${q} ${q} 0 1 0 ${q*2} 0a${q} ${q} 0 1 0 ${-q*2} 0Z`}),f,{'fill-rule':'evenodd',stroke:'#2a1608','stroke-width':2}))+c(x,y,R*.2,`url(#${P}c)`,{stroke:'#2a1608','stroke-width':3})+c(x,y,R*.07,'#2a1608')};
 return `<defs>${lg(P+'b',[[0,'#f0cf85'],[.35,'#a9742a'],[.6,'#dcae5a'],[1,'#6d4214']],1,1)}${lg(P+'c',[[0,'#f2ad84'],[.5,'#9b4a22'],[1,'#5b2410']],1,1)}${rg(P+'w',[[0,'#4a2c17'],[1,'#1b0e06']],.5,.45,.7)}${sh(P+'s',[[0,8,7,'#000',.6]],.2)}${rg(P+'d',[[0,'#fbf0d2'],[.8,'#e9d3a0'],[1,'#b98f4c']])}</defs>`+
 r(0,0,800,1000,`url(#${P}w)`)+n(26,i=>r(0,i*40,800,1.5,'#000',{opacity:.25}))+
 r(-10,560,820,54,`url(#${P}c)`,{stroke:'#2a1608','stroke-width':3})+r(640,-10,50,600,`url(#${P}c)`,{stroke:'#2a1608','stroke-width':3})+[[600,548,24,78],[628,120,74,24],[628,440,74,24],[80,548,24,78]].map(([x,y,w,h])=>r(x,y,w,h,`url(#${P}b)`,{rx:4,stroke:'#2a1608','stroke-width':2})).join('')+
 gear(170,190,150,18,`url(#${P}b)`)+gear(352,92,84,11,`url(#${P}c)`)+gear(700,690,130,16,`url(#${P}b)`)+gear(90,690,100,13,`url(#${P}c)`)+
 g({filter:`url(#${P}s)`},c(420,400,224,`url(#${P}b)`,{stroke:'#2a1608','stroke-width':3}))+n(16,i=>{const[x,y]=pol(420,400,204,i*22.5);return c(x,y,8,'#7a4d18')+c(x-2,y-2,3.5,'#f7e0a8')})+c(420,400,182,`url(#${P}d)`,{stroke:'#2a1608','stroke-width':4})+
 n(41,i=>{const a=150+i*6,[x,y]=pol(420,400,164,a),[X,Y]=pol(420,400,i%5?150:140,a);return l(x,y,X,Y,'#2a1608',i%5?2:4)})+[88,92,96,100,104,108].map((s,i)=>{const[x,y]=pol(420,400,114,150+i*48);return t(x,y+9,s,{f:'Old Standard TT',fb:'serif',s:27,w:700,c:'#2a1608',a:'m'})}).join('')+
 t(420,360,'OITAVA',{f:'Rye',fb:'serif',s:40,c:'#5b2410',a:'m'})+t(420,506,'pressão de onda',{f:'Old Standard TT',fb:'serif',s:21,c:'#2a1608',a:'m'})+mv('tune',420,400,0,g({transform:'rotate(4 420 400)'},p('M400 407L560 400L400 393L372 400Z','#8f1c10')))+c(420,400,17,`url(#${P}b)`,{stroke:'#2a1608','stroke-width':3})+
 g({filter:`url(#${P}s)`},p('M70 800Q400 730 730 800V950Q400 880 70 950Z',`url(#${P}b)`,{stroke:'#2a1608','stroke-width':3}))+`<path id="${P}p" d="M90 868Q400 800 710 868" fill="none"/><path id="${P}q" d="M90 918Q400 850 710 918" fill="none"/>`+
 `<text font-family="Rye,serif" font-size="42" fill="#2a1608" text-anchor="middle"><textPath href="#${P}p" xlink:href="#${P}p" startOffset="50%">Concerto para a Madrugada</textPath></text><text font-family="'Old Standard TT',serif" font-weight="700" font-size="29" fill="#2a1608" text-anchor="middle"><textPath href="#${P}q" xlink:href="#${P}q" startOffset="50%">Sábado às 23 horas, na frequência 105.8</textPath></text>`};

S['y2k']=P=>{const blob=(d,o)=>g({filter:`url(#${P}s)`},p(d,`url(#${P}c)`,o));const M=(x,y,s,o)=>t(x,y,s,{f:'Michroma',...o});
 return `<defs>${lg(P+'b',[[0,'#eaf6ff'],[.5,'#a9cdf0'],[1,'#5b8fd0']])}${lg(P+'c',[[0,'#fdfeff'],[.28,'#9fb4cf'],[.42,'#f4f9ff'],[.56,'#5d7597'],[.72,'#c8d8ec'],[1,'#7e97b8']])}${rg(P+'o',[[0,'#fff'],[.35,'#ffb347'],[1,'#f0530a']],.35,.28,.8)}${lg(P+'t',[[0,'#7fe6ff',.85],[1,'#0a7bd8',.8]])}${sh(P+'s',[[0,14,14,'#1d3f77',.4]],.3)}${lg(P+'w',[[0,'#fff',.95],[1,'#fff',.1]])}${rg(P+'f',[[0,'#fff'],[.2,'#fff',.7],[1,'#fff',0]])}</defs>`+
 r(0,0,800,1000,`url(#${P}b)`)+n(22,i=>l(0,i*48,800,i*48,'#fff',1.5,{opacity:.4}))+n(17,i=>l(i*50,0,i*50,1000,'#fff',1.5,{opacity:.4}))+
 mv('spin',400,410,0,g({transform:'rotate(-24 400 410)'},e(400,410,372,120,'none',{stroke:'#fff','stroke-width':16,opacity:.9}),e(400,410,372,120,'none',{stroke:'#4d78b5','stroke-width':3})))+
 blob('M180 300C190 170 330 130 430 160C560 120 670 220 640 340C740 430 670 600 540 600C450 690 290 660 260 570C120 560 90 380 180 300Z')+
 g({filter:`url(#${P}s)`},c(400,390,152,`url(#${P}t)`))+e(400,310,112,56,`url(#${P}w)`)+c(400,390,74,`url(#${P}o)`)+e(382,358,34,20,'#fff',{opacity:.75})+
 r(486,520,190,70,`url(#${P}o)`,{rx:35,filter:`url(#${P}s)`})+r(500,526,162,26,`url(#${P}w)`,{rx:13})+M(581,566,'PLAY',{s:26,c:'#fff',a:'m'})+
 r(74,196,130,130,`url(#${P}t)`,{rx:44,filter:`url(#${P}s)`})+r(88,204,102,48,`url(#${P}w)`,{rx:24})+M(139,284,'FM',{s:36,c:'#fff',a:'m'})+
 M(400,776,'oitava',{s:108,c:'#0b3f86',a:'m',ls:-8})+M(400,772,'oitava',{s:108,c:`url(#${P}c)`,a:'m',ls:-8,stroke:'#0b3f86','stroke-width':2})+
 r(60,812,680,58,'#0b3f86',{rx:29})+M(400,850,'concerto para a madrugada',{s:26,c:'#fff',a:'m',ls:-1})+M(64,934,'105.8',{s:40,c:'#0b3f86',ls:-2})+M(736,934,'sáb.23h',{s:40,c:'#0b3f86',a:'e',ls:-2})+
 c(640,214,120,`url(#${P}f)`)+p('M640 60L645 208L790 214L645 220L640 370L635 220L490 214L635 208Z','#fff')};

S['frutiger-aero']=P=>{const R=rnd(11),bub=(x,y,q)=>c(x,y,q,`url(#${P}u)`)+c(x,y,q-1,'none',{stroke:'#fff','stroke-width':1.6,opacity:.75})+e(x-q*.3,y-q*.45,q*.36,q*.2,'#fff',{opacity:.85})+p(arc(x,y,q*.8,25,75),undefined,{stroke:'#fff','stroke-width':q*.07,opacity:.7,'stroke-linecap':'round'});
 return `<defs>${lg(P+'s',[[0,'#0a78d6'],[.5,'#6cc7f7'],[.75,'#e4f8ff']])}${lg(P+'g',[[0,'#b6e84a'],[.5,'#5fb51f'],[1,'#2a7a0c']])}${lg(P+'h',[[0,'#8fd33a'],[1,'#3b9414']])}${rg(P+'u',[[0,'#fff',.05],[.7,'#cdefff',.18],[1,'#fff',.6]])}${lg(P+'p',[[0,'#fff',.85],[.48,'#d9f2ff',.45],[.5,'#8fd0f5',.35],[1,'#e9fbff',.65]])}${lg(P+'b',[[0,'#b8f0ff'],[.48,'#3db4f0'],[.5,'#0a86d8'],[1,'#4fe0ff']])}${lg(P+'w',[[0,'#fff',.95],[1,'#fff',.15]])}${sh(P+'d',[[0,14,14,'#04406f',.4]],.4)}${blur(P+'f',26)}${blur(P+'t',5)}${lg(P+'q',[[0,'#fff'],[1,'#cfe9f7']])}</defs>`+
 r(0,0,800,1000,`url(#${P}s)`)+p('M-40 330C200 60 420 420 860 90V180C480 470 240 170 -40 430Z','#d5ff9e',{opacity:.5,filter:`url(#${P}f)`})+
 g({filter:`url(#${P}t)`,opacity:.95},[[120,170,90,34],[180,146,70,40],[240,176,80,28],[600,250,100,30],[660,226,70,38],[720,256,80,26]].map(([x,y,a,b])=>e(x,y,a,b,'#fff')).join(''))+
 p('M-10 740Q180 600 420 690T810 620V1000H-10Z',`url(#${P}h)`)+p('M-10 830Q240 690 480 780T810 740V1000H-10Z',`url(#${P}g)`)+n(60,i=>{const x=R()*800,y=835+R()*165,h=26+R()*34;return p(`M${x.toFixed(0)} ${y.toFixed(0)}q4 ${-h*.6} ${(R()*14-7).toFixed(0)} ${-h.toFixed(0)}q8 ${h*.5} 3 ${h.toFixed(0)}Z`,R()>.5?'#c6f25e':'#3f9a16',{opacity:.7})})+
 [[90,520,44],[710,470,58],[660,90,34],[60,330,26],[742,640,30],[140,640,22],[350,80,20]].map((a,i)=>mv('float',a[0],a[1],i*.4,bub(...a))).join('')+
 r(120,190,560,430,`url(#${P}p)`,{rx:34,filter:`url(#${P}d)`,stroke:'#fff','stroke-width':3})+
 t(160,262,'Oitava',{f:'Open Sans',s:56,w:600,c:'#064a86'})+t(640,258,'105.8 FM',{f:'Open Sans',s:32,w:600,c:'#064a86',a:'e'})+
 r(160,292,480,120,'#06345c',{rx:16})+r(160,292,480,56,'#fff',{rx:16,opacity:.16})+n(24,i=>{const h=16+Math.abs(Math.sin(i*.8))*70;return `<g class="a-bar" style="transform-origin:0 400px;animation-delay:${-i*.1}s">${r(176+i*19,400-h,13,h,`url(#${P}b)`,{rx:3})}</g>`})+
 t(160,456,'Concerto para a madrugada',{f:'Open Sans',s:30,w:600,c:'#064a86'})+r(160,478,480,18,'#fff',{rx:9,opacity:.75,stroke:'#64b2dd','stroke-width':1.5})+r(162,480,290,14,`url(#${P}b)`,{rx:7})+
 [[270,558,30],[400,558,48],[530,558,30]].map(([x,y,q],i)=>c(x,y,q+4,'#fff',{filter:`url(#${P}d)`})+c(x,y,q,`url(#${P}b)`)+(i==1?play(x+3,y,36,'#fff'):p(i?`M${x-9} ${y-11}L${x+8} ${y}L${x-9} ${y+11}Z`:`M${x+9} ${y-11}L${x-8} ${y}L${x+9} ${y+11}Z`,'#fff'))+e(x,y-q*.45,q*.76,q*.42,`url(#${P}w)`,{opacity:.8})).join('')+
 t(400,940,'Sábado, 23h',{f:'Open Sans',s:54,w:700,c:'#fff',a:'m',filter:`url(#${P}d)`})};

S['vaporwave']=P=>{const T=(x,y,s,o)=>t(x,y,s,{f:'Tinos',fb:'serif',...o});
 const win=(x,y,w,h,s,...k)=>r(x+8,y+8,w,h,'#7b5aa6',{opacity:.35})+r(x,y,w,h,'#d8d2dc',{stroke:'#fff','stroke-width':3})+r(x+4,y+4,w-8,34,'#6b64c8')+T(x+14,y+29,s,{s:22,w:700,c:'#fff'})+r(x+w-36,y+9,24,24,'#d8d2dc')+p(`M${x+w-30} ${y+15}l12 12m0 -12l-12 12`,undefined,{stroke:'#222','stroke-width':3})+k.join('');
 const chess=(()=>{let s='';for(let i=0;i<9;i++){const y=700+300*(Math.pow(i/9,1.7)),Y=700+300*(Math.pow((i+1)/9,1.7));for(let j=-14;j<14;j++)if((i+j)&1){const f=q=>.18+.82*(q-700)/300,X=(a,q)=>400+a*92*f(q);s+=`M${X(j,y).toFixed(0)} ${y.toFixed(0)}H${X(j+1,y).toFixed(0)}L${X(j+1,Y).toFixed(0)} ${Y.toFixed(0)}H${X(j,Y).toFixed(0)}Z`}}return s})();
 const col=(x,y,h)=>r(x-58,y,116,20,'#fff')+p(`M${x-52} ${y+20}Q${x-60} ${y+58} ${x-34} ${y+58}H${x+34}Q${x+60} ${y+58} ${x+52} ${y+20}Z`,'#f3e6f2')+c(x-46,y+42,17,'#fff',{stroke:'#c7a4cf','stroke-width':4})+c(x+46,y+42,17,'#fff',{stroke:'#c7a4cf','stroke-width':4})+c(x-46,y+42,6,'#c7a4cf')+c(x+46,y+42,6,'#c7a4cf')+n(7,i=>r(x-36+i*10.4,y+60,8,h,i<2?'#fff':i<5?'#efdcee':'#cfaed6'))+r(x-52,y+60+h,104,16,'#fff')+r(x-60,y+76+h,120,20,'#e8d3e8');
 return `<defs>${lg(P+'s',[[0,'#8fd3e8'],[.5,'#f7b8dc'],[1,'#ffd9c0']])}${lg(P+'t',[[0,'#5b4fc0'],[1,'#ff7fc0']])}</defs>`+r(0,0,800,1000,`url(#${P}s)`)+c(560,330,190,'#fff3c9',{opacity:.9})+c(560,330,190,'#ff9ecb',{opacity:.35})+
 r(0,700,800,300,'#fbe9f6')+p(chess,'#69c9cf')+r(0,690,800,14,'#fff',{opacity:.7})+
 g({opacity:.45,transform:'translate(-12 0)'},'')+p('M520 700C510 560 548 470 540 400','none',{stroke:'#3f8f96','stroke-width':16})+[-170,-145,-115,-60,-30,0,22].map(a=>{const[x,y]=pol(540,396,150,a),[mx,my]=pol(540,340,92,a);return p(`M540 400Q${mx} ${my-26} ${x} ${y+20}Q${mx} ${my+16} 540 400Z`,'#3f9aa0')}).join('')+
 col(190,330,300)+
 T(400,190,'ＯＩＴＡＶＡ',{s:1,c:'none'})+['O','I','T','A','V','A'].map((s,i)=>T(94+i*122,170,s,{s:128,c:`url(#${P}t)`,a:'m'})).join('')+T(400,232,'concerto para a madrugada',{s:30,ls:12,c:'#5b4fc0',a:'m'})+
 t(726,340,'深',{f:'Shippori Mincho',fb:'serif',s:68,c:'#e0559f',a:'m'})+t(726,412,'夜',{f:'Shippori Mincho',fb:'serif',s:68,c:'#e0559f',a:'m'})+
 win(380,486,340,190,'105.8_fm.exe',T(404,572,'Esta rádio já saiu do ar.',{s:27,c:'#222'}),T(404,602,'Continuar ouvindo?',{s:27,c:'#222'}),r(480,620,140,40,'#d8d2dc',{stroke:'#555','stroke-width':2}),T(550,648,'Sim',{s:25,a:'m'}))+
 win(60,810,330,130,'agenda',T(84,890,'sábado',{s:32,c:'#222'}),T(84,922,'23:00',{s:32,w:700,c:'#6b64c8'}))+
 n(125,i=>r(0,i*8,800,1.5,'#6b64c8',{opacity:.09}))};

S['synthwave']=P=>{const H=640,V='#ff2fb4',C='#27e0ff';
 return `<defs>${lg(P+'s',[[0,'#0a0320'],[.45,'#2d0a5e'],[.64,'#a1127e']])}${lg(P+'u',[[0,'#ffe45c'],[.5,'#ff7a45'],[1,'#ff1f8f']])}${lg(P+'c',[[0,'#2b6bff'],[.42,'#d9f4ff'],[.5,'#fff'],[.52,'#3a0c52'],[.72,'#ff4fb8'],[1,'#ffe6a6']])}${blur(P+'b',12)}${lg(P+'f',[[0,'#1a0540'],[1,'#05010f']])}<clipPath id="${P}k">${c(400,440,230,'#000')}</clipPath></defs>`+r(0,0,800,1000,`url(#${P}s)`)+
 n(60,i=>{const R=rnd(i*31+3);return c((R()*800).toFixed(0),(R()*380).toFixed(0),(R()*1.8+.6).toFixed(1),'#fff',{opacity:(.4+R()*.6).toFixed(2)})})+
 c(400,440,236,V,{opacity:.5,filter:`url(#${P}b)`})+g({'clip-path':`url(#${P}k)`},n(9,i=>{const y=[210,452,488,522,554,584,612,638,660][i],Y=[442,476,508,540,570,598,624,648,670][i];return r(160,y,480,Y-y,`url(#${P}U)`)}))+`<linearGradient id="${P}U" gradientUnits="userSpaceOnUse" x1="0" y1="210" x2="0" y2="670"><stop offset="0" stop-color="#ffe45c"/><stop offset=".5" stop-color="#ff7a45"/><stop offset="1" stop-color="#ff1f8f"/></linearGradient>`+
 p('M0 640L70 560L130 600L220 500L300 596L350 640ZM450 640L520 590L600 480L680 586L730 548L800 620V640Z','#14042e',{stroke:C,'stroke-width':2.5})+p('M220 500L190 640M220 500L250 640M600 480L570 640M600 480L640 640M70 560L60 640M730 548L740 640','none',{stroke:C,'stroke-width':1.5,opacity:.7})+
 r(0,H,800,360,`url(#${P}f)`)+g({filter:`url(#${P}b)`,opacity:.8},r(0,H-3,800,8,V))+n(21,i=>l(400+(i-10)*30,H,400+(i-10)*190,1000,V,2.4))+n(10,i=>l(0,H+360*Math.pow(i/10,2.1),800,H+360*Math.pow(i/10,2.1),V,2.4))+
 // palmeiras
 [[70,1],[730,-1]].map(([x,d])=>p(`M${x} 1000C${x+16*d} 860 ${x+10*d} 720 ${x+44*d} 590`,'none',{stroke:'#05010f','stroke-width':17})+[-168,-140,-108,-72,-38,-8].map(a=>{const X=x+44*d,[ax,ay]=pol(X,590,150,a),[m,q]=pol(X,560,86,a);return p(`M${X} 592Q${m} ${q-34} ${ax} ${ay+34}Q${m} ${q+8} ${X} 592Z`,'#05010f')}).join('')).join('')+
 t(400,300,'OITAVA',{f:'Orbitron',s:146,w:900,c:`url(#${P}c)`,a:'m',ls:-4,stroke:'#fff','stroke-width':2.5})+
 g({transform:'rotate(-7 400 360)'},t(420,380,'madrugada',{f:'Mr Dafoe',fb:'cursive',s:142,c:V,a:'m',filter:`url(#${P}b)`}),t(420,380,'madrugada',{f:'Mr Dafoe',fb:'cursive',s:142,c:'#ffc2ea',a:'m',stroke:V,'stroke-width':2}))+
 t(400,884,'105.8 FM',{f:'Orbitron',s:50,w:900,c:'#fff',a:'m',stroke:C,'stroke-width':1.5})+t(400,936,'SÁBADO 23H',{f:'Orbitron',s:32,w:900,c:C,a:'m',ls:4})};

S['cyber-minimalism']=P=>{const M=(x,y,s,o)=>t(x,y,s,{f:'IBM Plex Mono',fb:'monospace',s:22,c:'#e9ebee',...o});
 return `<defs><linearGradient id="${P}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f1ff"/><stop offset=".35" stop-color="#7aa2ff"/><stop offset=".7" stop-color="#4b2bff" stop-opacity=".5"/><stop offset="1" stop-color="#4b2bff" stop-opacity="0"/></linearGradient>${blur(P+'b',34)}<filter id="${P}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .45 -.17"/></filter></defs>`+
 r(0,0,800,1000,'#060708')+mv('glow',400,456,0,p(arc(400,456,232,150,395),undefined,{stroke:`url(#${P}g)`,'stroke-width':52,filter:`url(#${P}b)`}),p(arc(400,456,232,150,395),undefined,{stroke:`url(#${P}g)`,'stroke-width':7,'stroke-linecap':'round'}))+
 r(0,0,800,1000,'#fff',{filter:`url(#${P}n)`,opacity:.35})+
 t(400,480,'105.8',{s:86,w:500,c:'#fff',a:'m',ls:-3})+M(64,92,'oitava')+M(736,92,'fm',{a:'e'})+
 M(64,884,'concerto para a madrugada')+M(64,920,'sáb 23:00',{c:'#8f959e'})+c(716,896,20,'none',{stroke:'#e9ebee','stroke-width':1.5})+play(718,896,14,'#e9ebee')};

S['terminal-cli-aesthetic']=P=>{const G='#4dff88',D='#1f9c4d';const R=rnd(9);const L=(i,s,o)=>t(44,86+i*35,s.replace(/ /g,'\u00a0'),{f:'VT323',fb:'monospace',s:37,c:G,...o});
 const bars='▁▂▃▄▅▆▇█';const w=['      ##   ## # #   #    ##  ## #  ','  ## ###  #### ##  ###  ### #### ##','#### ####################### #######'];
 return `<defs>${rg(P+'g',[[0,'#0c2415'],[1,'#030806']],.5,.45,.75)}<filter id="${P}b" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`+r(0,0,800,1000,`url(#${P}g)`)+
 g({filter:`url(#${P}b)`},L(0,'oitava@madrugada:~$ sintonizar 105.8'),L(1,'procurando portadora... ok',{c:D}),L(2,'sinal -42 dBm, estéreo',{c:D}),
 g({'xml:space':'preserve'},['   ____  _ __','/ __ \\(_) /____ __   ______ _','/ / / / / __/ __ `/ | / / __ `/','/ /_/ / / /_/ /_/ /| |/ / /_/ /','\\____/_/\\__/\\__,_/ |___/\\__,_/'].map((s,i)=>t(44,250+i*33,s.replace(/ /g,'\u00a0'),{f:'VT323',fb:'monospace',s:47,c:G,'xml:space':'preserve'}))),
 r(44,438,712,232,'none',{stroke:G,'stroke-width':2.5})+r(64,424,206,28,'#07150c')+t(76,449,'tocando agora',{f:'VT323',fb:'monospace',s:37,c:G})+t(70,502,'Concerto para a madrugada',{f:'VT323',fb:'monospace',s:42,c:G})+
 n(40,i=>{const h=1+Math.floor(Math.abs(Math.sin(i*.5)*Math.cos(i*.17))*8);return n(h,k=>r(70+i*16.6,606-k*11,11,8,i<22?G:D))})+t(70,654,'01:42 [===========>        ] 04:12'.replace(/ /g,'\u00a0'),{f:'VT323',fb:'monospace',s:37,c:G}),
 L(18,'oitava@madrugada:~$ crontab -l',{}),L(19,'0 23 * * 6  oitava play --sem-luz'),L(20,'# todo sábado, às 23h',{c:D}),L(22,'[q] sair  [espaço] pausar  [?] ajuda',{c:D}),L(24,'oitava@madrugada:~$ '))+mv('blink',0,0,0,r(342,898,18,32,G))+
 n(250,i=>r(0,i*4,800,1.4,'#000',{opacity:.28}))};

S['hud-fui-design']=P=>{const C='#5fe3ff',D='#1f7f9c',O='#ff8a3c',M=(x,y,s,o)=>t(x,y,s,{f:'Chakra Petch',s:20,w:500,c:C,...o}),k=(x,y,a,b)=>p(`M${x} ${y+b*26}V${y}H${x+a*26}`,undefined,{stroke:C,'stroke-width':4});
 const R=rnd(6),cx=400,cy=430,tick=(q,q2,m,w,o)=>n(m,i=>{const[a,b]=pol(cx,cy,q,i*360/m),[A,B]=pol(cx,cy,q2,i*360/m);return l(a,b,A,B,C,w,o)});
 return `<defs>${rg(P+'g',[[0,'#07344a'],[1,'#020a12']],.5,.43,.6)}</defs>`+r(0,0,800,1000,`url(#${P}g)`)+n(16,i=>l(i*53,0,i*53,1000,C,1,{opacity:.07}))+n(20,i=>l(0,i*53,800,i*53,C,1,{opacity:.07}))+
 k(28,28,1,1)+k(772,28,-1,1)+k(28,972,1,-1)+k(772,972,-1,-1)+
 c(cx,cy,300,'none',{stroke:D,'stroke-width':1.5})+tick(300,286,120,1.5)+tick(300,276,24,3)+mv('spin',cx,cy,0,p(arc(cx,cy,264,-60,40)+arc(cx,cy,264,90,130)+arc(cx,cy,264,170,250),undefined,{stroke:C,'stroke-width':12,opacity:.85}))+
 mv('spinr',cx,cy,0,c(cx,cy,238,'none',{stroke:C,'stroke-width':2,'stroke-dasharray':'3 9'}),p(arc(cx,cy,222,10,70)+arc(cx,cy,222,190,250),undefined,{stroke:C,'stroke-width':4}))+c(cx,cy,196,'none',{stroke:D,'stroke-width':1.5})+
 n(72,i=>{const h=10+R()*62,[a,b]=pol(cx,cy,118,i*5),[A,B]=pol(cx,cy,118+h,i*5);return l(a,b,A,B,i>50&&i<58?O:C,4,{opacity:.85})})+c(cx,cy,106,'#04202f',{stroke:C,'stroke-width':2})+
 M(cx,cy-32,'PORTADORA',{s:17,a:'m'})+M(cx,cy+24,'105.8',{s:62,w:700,a:'m',c:'#eafcff'})+M(cx,cy+56,'MHz TRAVADO',{s:17,a:'m',c:O})+
 l(cx-330,cy,cx-310,cy,C,3)+l(cx+310,cy,cx+330,cy,C,3)+l(cx,cy-330,cx,cy-310,C,3)+
 M(60,74,'OITAVA',{s:42,w:700,c:'#eafcff',ls:5})+M(60,102,'SIS. DE ESCUTA NOTURNA 08')+M(740,74,'23:00:00',{s:34,w:700,a:'e',c:'#eafcff'})+M(740,102,'SÁBADO',{a:'e'})+
 p('M640 246L690 190H756',undefined,{stroke:O,'stroke-width':2.5})+c(640,246,6,O)+M(756,180,'PICO +6 dB',{a:'e',c:O})+
 p('M176 626L120 690H52',undefined,{stroke:C,'stroke-width':2})+c(176,626,5,C)+M(52,680,'AZ 214.6')+
 r(52,764,440,172,'#04202f',{stroke:D,'stroke-width':1.5,opacity:.8})+M(70,794,'FORMA DE ONDA / CANAL A',{s:17})+p('M70 860'+n(100,i=>`L${70+i*4.1} ${(860+Math.sin(i*.5)*Math.sin(i*.09)*32+Math.sin(i*1.7)*5).toFixed(1)}`),undefined,{stroke:C,'stroke-width':2.5})+M(70,926,'CONCERTO PARA A MADRUGADA',{s:19,c:'#eafcff'})+
 r(512,764,236,172,'#04202f',{stroke:D,'stroke-width':1.5,opacity:.8})+['GRV','MED','AGD','RUÍ'].map((s,i)=>M(528,800+i*36,s,{s:18})+n(12,j=>r(576+j*13,786+i*36,9,16,j<[9,7,10,3][i]?(i==3?O:C):'#0d3a4d'))).join('')};

S['techno-organic']=P=>{const tube=(d,w,k=['#0c1210','#34463f','#6f897c','#b9cdbf','#f0f7ee'])=>k.map((q,i)=>p(d,undefined,{stroke:q,'stroke-width':w*[1,.82,.56,.28,.08][i],'stroke-linecap':'round',transform:`translate(${-w*.05*i} ${-w*.06*i})`})).join('');
 return `<defs>${rg(P+'b',[[0,'#5d7468'],[.5,'#26332d'],[1,'#080c0a']],.5,.42,.7)}${rg(P+'e',[[0,'#fff7d1'],[.18,'#ffc94a'],[.45,'#e2571a'],[.8,'#5a1206'],[1,'#120402']])}${blur(P+'u',16)}</defs>`+r(0,0,800,1000,`url(#${P}b)`)+
 n(9,i=>tube(`M${-40} ${70+i*88}C${140} ${40+i*92} ${200-Math.abs(i-4)*14} ${190+i*52} ${262-Math.abs(i-4)*4} ${220+i*48}`,30-Math.abs(i-4)*2)+tube(`M840 ${70+i*88}C660 ${40+i*92} ${600+Math.abs(i-4)*14} ${190+i*52} ${538+Math.abs(i-4)*4} ${220+i*48}`,30-Math.abs(i-4)*2))+
 tube('M400 -20C360 90 440 130 400 230',64)+tube('M400 600C440 700 350 760 400 860',64)+n(6,i=>e(400+Math.sin(i)*12,20+i*36,40,11,'none',{stroke:'#0c1210','stroke-width':6,opacity:.6})+e(400+Math.sin(i+1)*16,640+i*34,40,11,'none',{stroke:'#0c1210','stroke-width':6,opacity:.6}))+
 n(24,i=>{const a=i*15,[x,y]=pol(400,414,206,a),[X,Y]=pol(400,414,120,a+26),[m,q]=pol(400,414,176,a+22);return tube(`M${x} ${y}Q${m} ${q} ${X} ${Y}`,24)})+tube(arc(400,414,214,0,359.9),36)+tube(arc(400,414,122,0,359.9),24)+
 mv('glow',400,414,0,c(400,414,108,'#ff8a2a',{opacity:.6,filter:`url(#${P}u)`}),c(400,414,104,`url(#${P}e)`),n(40,i=>{const[a,b]=pol(400,414,34,i*9),[A,B]=pol(400,414,98,i*9+4);return l(a,b,A,B,'#2a0702',2,{opacity:.55})}),e(400,414,15,46,'#0a0201'))+e(368,370,22,13,'#fff',{opacity:.7,transform:'rotate(-35 368 370)'})+
 n(8,i=>c(150+(i%2)*14,320+i*30,6,'#f0b04a'))+n(8,i=>c(650-(i%2)*14,320+i*30,6,'#f0b04a'))+
 p('M0 846C140 806 260 872 400 846S660 806 800 846V1000H0Z','#080c0a')+t(400,920,'oitava',{f:'Michroma',s:62,c:'#dbe8dc',a:'m',ls:4})+t(400,966,'concerto para a madrugada, sáb 23h, 105.8',{f:'Michroma',s:17.5,c:'#a9bfb0',a:'m'})};
module.exports=S;
