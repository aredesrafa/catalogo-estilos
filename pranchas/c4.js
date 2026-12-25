const {t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play}=require('./lib.js');
const S={};const noise=(id,f,o,k,seed=5,al='0 0 0 1.2 -.55')=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="${o}" seed="${seed}"/><feColorMatrix values="0 0 0 0 ${k[0]} 0 0 0 0 ${k[1]} 0 0 0 0 ${k[2]} ${al}"/></filter>`;
S['quiet-luxury']=P=>{const K='#282622',C='#f5f0e7',T='#49362d',N='#c9bdaf',A='#a38f72',F=(x,y,v,o={})=>t(x,y,v,{f:'Cormorant Garamond',s:65,w:500,c:T,...o}),M=(x,y,v,o={})=>t(x,y,v,{f:'Arimo',s:22,w:400,c:K,...o});return r(0,0,800,1000,C)+F(52,113,'oitava',{s:90})+M(52,144,'RÁDIO 105.8',{s:17,ls:4})+l(52,171,748,171,A,1)+r(52,205,696,425,N)+p('M216 484V368C216 211 584 211 584 368V484','none',{stroke:T,'stroke-width':32,'stroke-linecap':'round'})+p('M216 484V368C216 211 584 211 584 368V484','none',{stroke:A,'stroke-width':2,'stroke-dasharray':'2 7','stroke-linecap':'round'})+g({transform:'rotate(-14 262 485)'},r(215,417,97,151,T,{rx:42})+r(222,427,83,131,'none',{rx:35,stroke:A,'stroke-width':1.5,'stroke-dasharray':'4 4'}))+g({transform:'rotate(14 538 485)'},r(490,417,97,151,T,{rx:42})+r(502,434,73,116,A,{rx:34})+r(511,444,55,96,'none',{rx:28,stroke:C,'stroke-width':1}))+M(65,608,'ESTUDO / MATÉRIA E ACABAMENTO',{s:17,ls:2})+F(50,746,'A arte de escutar.',{s:89})+M(54,799,'Concerto para a madrugada.',{s:26})+l(52,849,748,849,A,1)+F(52,909,'Sábado / 23h',{s:46})+M(748,912,'105.8 FM',{a:'e',s:23,ls:2})+l(52,940,748,940,A,1)};
S['scandinavian']=P=>{const B='#1f3a4d',Y='#f0b43c',W='#fbfaf7',O='#e4694a',L='#b9d3dc',D='#d9a86c',J=(x,y,s,o)=>t(x,y,s,{f:'Jost',c:B,...o});
 const tree=(x,y,h,k)=>p(`M${x} ${y-h}C${x+h*.34} ${y-h*.5} ${x+h*.3} ${y-h*.1} ${x} ${y-h*.1}C${x-h*.3} ${y-h*.1} ${x-h*.34} ${y-h*.5} ${x} ${y-h}Z`,k)+l(x,y,x,y-h*.7,W,5,{'stroke-linecap':'round'})+[.25,.42].map(q=>l(x,y-h*q,x-h*.11,y-h*(q+.13),W,4,{'stroke-linecap':'round'})+l(x,y-h*q,x+h*.11,y-h*(q+.13),W,4,{'stroke-linecap':'round'})).join('');
 const bird=(x,y,k,d)=>g({transform:`translate(${x} ${y}) scale(${d} 1)`},p('M-46 0A46 46 0 0 0 46 0L74 -16L46 -20A30 30 0 0 0 -8 -26Z',k),c(28,-20,4.5,W),p('M-20 2A24 24 0 0 0 24 2Z',W),l(-6,44,-6,64,B,4),l(10,44,10,64,B,4));
 return r(0,0,800,1000,W)+c(590,190,84,Y)+p('M0 480Q200 380 420 450T800 410V620H0Z',L)+
 tree(110,520,210,B)+tree(214,520,150,'#5f8f8a')+tree(690,520,240,'#5f8f8a')+tree(596,520,140,O)+mv('float',400,250,0,bird(330,276,O,1))+bird(150,216,B,1)+
 r(0,520,800,120,W)+
 // rádio de bétula
 r(240,412,320,196,D,{rx:26})+r(256,428,288,164,W,{rx:16})+n(6,i=>n(5,j=>c(284+j*24,456+i*22,6,B)))+c(470,486,40,Y)+l(470,486,470,454,B,5,{'stroke-linecap':'round'})+l(428,560,518,560,L,8,{'stroke-linecap':'round'})+c(488,560,9,O)+l(280,608,264,652,D,14,{'stroke-linecap':'round'})+l(520,608,536,652,D,14,{'stroke-linecap':'round'})+l(90,656,710,656,B,4,{'stroke-linecap':'round'})+
 J(400,800,'oitava',{s:112,w:500,a:'m',ls:-3})+J(400,852,'Concerto para a madrugada',{s:33,a:'m'})+J(400,930,'Sábado, 23h',{s:27,w:500,a:'m'})+J(400,962,'105.8 FM',{s:27,a:'m'})};

S['japandi']=P=>{const M='Shippori Mincho',K='#2a2622';
 return `<defs>${noise(P+'n','.02 .6',3,[.1,.07,.04],8,'0 0 0 1.5 -.7')}${noise(P+'m','.8',2,[.3,.24,.18],3)}${rg(P+'c',[[0,'#7b5b48'],[.6,'#5a4135'],[1,'#38281f']],.36,.3,.8)}${lg(P+'l',[[0,'#fff6e4',.75],[1,'#fff6e4',0]],1,.3)}${blur(P+'b',14)}${lg(P+'w',[[0,'#d6cab8'],[1,'#c5b7a3']])}</defs>`+
 r(0,0,800,1000,`url(#${P}w)`)+r(0,0,800,1000,'#fff',{filter:`url(#${P}m)`,opacity:.18})+
 n(13,i=>r(520+i*22,0,9,640,K))+r(506,0,8,640,K)+p('M0 170L520 40V420L0 640Z',`url(#${P}l)`)+
 r(0,640,800,58,'#3a2b22')+r(0,640,800,58,'#fff',{filter:`url(#${P}n)`,opacity:.7})+r(0,698,800,10,'#231913')+
 e(300,642,150,12,'#1d140e',{opacity:.55,filter:`url(#${P}b)`})+p('M186 540C186 470 236 430 300 430S414 470 414 540C414 600 380 640 300 640S186 600 186 540Z',`url(#${P}c)`)+c(300,540,62,'#1f1712')+n(5,i=>c(300,540,54-i*11,'none',{stroke:'#8b6a55','stroke-width':1.6}))+
 r(436,596,54,44,'#ece3d3',{rx:3})+p('M462 596C456 500 470 420 430 330C414 292 400 250 408 190M452 440C480 400 500 380 498 330M436 350C400 330 380 300 372 262','none',{stroke:K,'stroke-width':4.5,'stroke-linecap':'round'})+[[408,186],[498,326],[371,258],[420,300],[476,384],[404,236]].map(([x,y],i)=>e(x,y,12,8,'#e9ddd0',{transform:`rotate(${i*50} ${x} ${y})`})+e(x+9,y-7,9,6,'#cfa792',{transform:`rotate(${i*70} ${x} ${y})`})).join('')+
 t(64,808,'Oitava',{f:M,fb:'serif',s:62,c:K})+t(64,876,'Concerto para a madrugada',{f:M,fb:'serif',s:27,c:K})+t(64,914,'Sábado, 23h',{f:M,fb:'serif',s:27,c:'#5b4d41'})+r(700,770,36,36,'#8f3f2c')+t(736,914,'105.8',{f:M,fb:'serif',s:27,c:K,a:'e'})};

S['wabi-sabi']=P=>{const M='Shippori Mincho';
 return `<defs>${noise(P+'n','.012 .02',5,[.22,.17,.12],12,'0 0 0 2.2 -1.05')}${noise(P+'m','.7',3,[.12,.09,.06],3)}<filter id="${P}r" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="3" seed="6"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter><filter id="${P}q" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="2"/><feDisplacementMap in="SourceGraphic" scale="13"/></filter>${lg(P+'b',[[0,'#8b8272'],[.5,'#635a4c'],[1,'#3d352b']],.5,1)}${blur(P+'u',18)}<clipPath id="${P}c">${p('M214 452C220 640 300 742 420 742S610 640 612 446Z','#000')}</clipPath></defs>`+
 r(0,0,800,1000,'#b9ad99')+r(0,0,800,1000,'#fff',{filter:`url(#${P}n)`,opacity:.26})+r(0,0,800,1000,'#fff',{filter:`url(#${P}m)`,opacity:.35})+
 e(440,748,220,20,'#2a231b',{opacity:.5,filter:`url(#${P}u)`})+
 g({filter:`url(#${P}r)`},p('M214 452C220 640 300 742 420 742S610 640 612 446Z',`url(#${P}b)`),r(356,734,130,22,'#3a3228'),e(413,450,199,44,'#2c261f'),e(413,450,199,44,'none',{stroke:'#a99c86','stroke-width':9}))+
 g({'clip-path':`url(#${P}c)`},r(180,430,460,330,'#fff',{filter:`url(#${P}m)`,opacity:.7}),r(180,430,460,330,'#fff',{filter:`url(#${P}n)`,opacity:.5}))+
 g({filter:`url(#${P}q)`},p('M300 486C330 540 300 580 350 630C370 660 356 700 380 740M340 610C390 600 420 560 470 566C510 570 540 540 600 520','none',{stroke:'#d3a34d','stroke-width':5}))+
 t(96,176,'oitava',{f:M,fb:'serif',s:40,c:'#2b241c'})+t(96,222,'105.8',{f:M,fb:'serif',s:24,c:'#3f372d'})+
 g({transform:'rotate(-1.2 560 880)'},t(704,868,'concerto para a madrugada',{f:M,fb:'serif',s:26,c:'#2b241c',a:'e'}),t(704,904,'sábado, 23h',{f:M,fb:'serif',s:24,c:'#3f372d',a:'e'}))};

S['organic-modernism']=P=>{const K='#26211b',O='#cf5a28',Y='#d9a32c',G='#7f8f4e',T='#2f6f73',W='#f1e8d6';
 return `<defs>${lg(P+'w',[[0,'#b4753f'],[.5,'#8f5428'],[1,'#a8683a']],1,.25)}${noise(P+'n','.008 .16',4,[.25,.11,.03],4,'0 0 0 1.6 -.7')}<clipPath id="${P}c">${p('M196 470C180 360 280 300 400 318C520 336 640 300 640 430C640 560 540 590 420 576C310 562 214 590 196 470Z','#000')}</clipPath></defs>`+r(0,0,800,1000,W)+
 mv('float',300,250,0,p('M90 250C60 120 190 50 310 90C400 120 470 50 570 90C680 136 700 290 590 330C480 370 420 280 330 330C230 384 116 370 90 250Z',Y))+
 p('M430 420C520 340 700 330 740 470C776 600 660 700 560 670C470 640 340 520 430 420Z',G)+p('M60 600C40 500 150 440 230 500C300 552 250 700 170 710C100 716 70 670 60 600Z',T)+
 p('M196 470C180 360 280 300 400 318C520 336 640 300 640 430C640 560 540 590 420 576C310 562 214 590 196 470Z',`url(#${P}w)`)+g({'clip-path':`url(#${P}c)`},r(170,290,490,310,'#fff',{filter:`url(#${P}n)`,opacity:.8}))+
 p('M236 456C230 394 284 366 338 374C394 382 420 420 410 470C400 520 352 536 304 526C262 518 240 498 236 456Z',W)+n(9,i=>l(262+i*16,404+Math.abs(i-4)*3,262+i*16,500-Math.abs(i-4)*4,K,4,{'stroke-linecap':'round'}))+
 e(530,436,70,52,W,{transform:'rotate(-8 530 436)'})+n(11,i=>{const[x,y]=pol(530,440,42,180+i*18),[X,Y1]=pol(530,440,34,180+i*18);return l(x,y,X,Y1,K,2.5)})+l(530,446,560,412,O,4,{'stroke-linecap':'round'})+c(530,446,7,K)+
 [[290,572,250,716],[540,568,590,716],[420,578,428,706]].map(a=>l(...a,K,9,{'stroke-linecap':'round'})).join('')+
 p('M600 120L700 60M600 120L720 150M600 120L560 30','none',{stroke:K,'stroke-width':4})+c(700,60,17,O)+c(720,150,13,T)+c(560,30,15,K)+c(600,120,8,K)+
 p('M640 640C700 600 760 640 744 700C720 760 640 720 640 640Z',O)+
 t(56,846,'Oitava',{f:'Jost',s:104,w:500,c:K,ls:-2})+t(60,900,'Concerto para a madrugada',{f:'Jost',s:32,c:K})+t(60,942,'Sábado, 23h',{f:'Jost',s:32,c:O,w:500})+p('M600 860C590 820 640 800 680 806C740 812 760 850 744 890C726 930 660 934 630 916C606 902 606 886 600 860Z',K)+t(676,884,'105.8',{f:'Jost',s:42,w:500,c:W,a:'m'})};

S['industrial']=P=>{const M='Saira Stencil One';
 return `<defs>${noise(P+'n','.02',5,[.1,.1,.1],3,'0 0 0 1.8 -.85')}${noise(P+'m','.8',2,[0,0,0],3)}${noise(P+'r','.03',4,[.55,.24,.08],9,'0 0 0 3 -1.7')}<pattern id="${P}c" width="34" height="34" patternUnits="userSpaceOnUse">${r(0,0,34,34,'#8d9294')}${r(0,0,9,34,'#6b7073')}${r(9,0,5,34,'#7d8285')}${r(20,0,9,34,'#b1b6b7')}</pattern>${lg(P+'p',[[0,'#2c2f31'],[.3,'#9da2a4'],[.5,'#5e6365'],[1,'#1c1e1f']])}${lg(P+'v',[[0,'#2c2f31'],[.3,'#9da2a4'],[.5,'#5e6365'],[1,'#1c1e1f']],1,0)}${rg(P+'g',[[0,'#fff3c4'],[.3,'#ffc45a',.75],[1,'#ff9a2a',0]])}${sh(P+'s',[[0,10,9,'#000',.6]],.3)}</defs>`+
 // parede de tijolo pintado
 r(0,0,800,1000,'#55514c')+n(26,i=>n(9,j=>r(j*100-(i%2?50:0)+2,i*40+2,95,35,['#7b746c','#746d65','#827a71','#6d665f'][(i*3+j*5)%4])))+r(0,0,800,1000,'#fff',{filter:`url(#${P}n)`,opacity:.65})+
 r(0,96,800,34,`url(#${P}p)`)+r(642,-10,34,120,`url(#${P}v)`)+[[620,86,78,54],[180,86,30,54],[430,86,30,54]].map(a=>r(...a,'#3a3d3f',{rx:4,stroke:'#14161700','stroke-width':0})).join('')+
 // lâmpada
 l(330,130,330,216,'#17191a',7)+r(306,210,48,44,'#26292b',{rx:4})+mv('pulse',330,320,0,c(330,322,190,`url(#${P}g)`))+p('M308 254H352C366 290 382 306 382 332A52 52 0 0 1 278 332C278 306 294 290 308 254Z','#ffe9b0',{opacity:.9})+p('M318 256L310 330L322 300L330 334L338 300L350 330L342 256','none',{stroke:'#ff7a1a','stroke-width':3})+p('M292 254L262 330Q330 440 398 330L368 254M262 330H398M330 254V396','none',{stroke:'#17191a','stroke-width':6})+
 g({filter:`url(#${P}s)`},r(40,470,720,300,`url(#${P}c)`))+r(40,470,720,300,'#fff',{filter:`url(#${P}r)`,opacity:.75})+r(40,470,720,22,'#3a3d3f')+r(40,748,720,22,'#3a3d3f')+n(8,i=>c(70+i*94,481,6,'#a3a8aa')+c(70+i*94,759,6,'#a3a8aa'))+
 t(400,672,'OITAVA',{f:M,s:186,c:'#1b1c1d',a:'m',ls:2})+t(400,726,'FREQUÊNCIA 105.8',{f:M,s:38,c:'#1b1c1d',a:'m',ls:4})+
 r(0,830,800,170,'#232527')+r(0,830,800,170,'#fff',{filter:`url(#${P}m)`,opacity:.4})+r(0,830,800,12,`url(#${P}p)`)+t(48,902,'CONCERTO PARA A MADRUGADA',{f:M,s:36,c:'#e3e0da',ls:1})+t(48,954,'SÁBADO 23H',{f:M,s:36,c:'#f0a030',ls:1})+t(752,954,'GALPÃO 08',{f:M,s:28,c:'#a7abac',a:'e'})};

S['deconstructed-design']=P=>{const K='#0f0f0f',O='#ff4b14',W='#f7f6f2';
 const word=(dx,k)=>t(-20+dx,560,'oitava',{s:356,w:900,c:k,ls:-22});
 const cuts=[[180,250,0],[250,300,46],[300,352,-38],[352,420,18],[420,470,96],[470,520,-14],[520,600,34]];
 return `<defs>${cuts.map(([a,b],i)=>`<clipPath id="${P}${i}">${r(0,a,800,b-a,'#000')}</clipPath>`).join('')}</defs>`+r(0,0,800,1000,W)+p('M430 0H800V620L520 1000H360Z','#e2dfd6')+
 cuts.map(([a,b,d],i)=>(i===4?r(0,a,800,b-a,K):'')+mv(i%2?'slipl':'slipr',0,0,0,g({'clip-path':`url(#${P}${i})`},word(d,i===4?W:i===2?O:K)))).join('')+
 g({transform:'rotate(-90 86 900)'},t(86,900,'concerto para a concerto para a concerto para a',{f:'Space Mono',s:23,c:K}))+
 t(130,112,'(ler)',{f:'Playfair Display',fb:'serif',s:30,i:1,c:K})+t(212,150,'ou',{s:128,w:900,c:'none',stroke:K,'stroke-width':2,ls:-8})+t(414,112,'(ouvir)',{f:'Playfair Display',fb:'serif',s:62,i:1,c:O})+l(212,128,640,128,K,2)+
 t(132,706,'ma',{s:120,w:800,c:K,ls:-6})+t(300,744,'dru',{f:'Playfair Display',fb:'serif',s:150,w:900,c:K,ls:-4})+g({transform:'rotate(90 560 650)'},t(560,650,'gada',{s:140,w:400,c:K,ls:-6}))+r(296,762,250,16,O)+
 [['105','.8 é um número antes de ser um lugar.'],['23h','é tarde para quem?'],['sáb','ado: dia riscado, nota mantida.']].map(([a,b],i)=>t(132+i*74,836+i*40,a,{s:26,w:900,c:O})+t(188+i*74,836+i*40,b,{f:'Space Mono',s:19,c:K})).join('')+
 l(-10,790,560,980,K,2)+t(770,60,'1',{f:'Playfair Display',fb:'serif',s:46,i:1,c:K,a:'e'})+t(770,970,'nota 1: a margem também fala',{f:'Space Mono',s:17,c:K,a:'e'})+c(716,190,60,'none',{stroke:K,'stroke-width':2})+l(656,190,776,190,K,2)};

S['corporate-memphis']=P=>{const V='#5b4be0',SK='#7a5af0',Pch='#ffb59c',Y='#ffc53d',N='#1f1b4d',T='#1fc2a7',C='#ff6f61',W='#fff';
 const leaf=(x,y,a,s,k)=>g({transform:`translate(${x} ${y}) rotate(${a}) scale(${s})`},p('M0 0C56 -40 60 -130 0 -210C-60 -130 -56 -40 0 0Z',k),l(0,0,0,-180,W,3,{opacity:.6}));
 return r(0,0,800,1000,'#eceaff')+p('M70 470C20 250 190 90 400 110C640 130 790 250 740 470C700 650 560 690 400 680C220 670 110 640 70 470Z','#d5cfff')+
 leaf(690,712,18,1.1,T)+leaf(716,712,48,.85,'#148f7c')+leaf(664,712,-12,.8,'#148f7c')+
 // caixa de som
 r(74,520,150,192,N,{rx:16})+c(149,574,26,Y)+c(149,650,40,C)+c(149,650,16,N)+
 // figura: cabeça mínima, membros enormes
 p('M430 440C520 450 590 520 600 590C606 630 570 640 540 664','none',{stroke:N,'stroke-width':74,'stroke-linecap':'round','stroke-linejoin':'round'})+
 p('M380 440C330 520 260 500 250 590C246 632 290 640 322 664','none',{stroke:'#332c7a','stroke-width':74,'stroke-linecap':'round'})+
 p('M282 714V668H356Q360 684 392 688Q412 694 412 714Z',Y)+p('M500 714V668H574Q578 684 610 688Q630 694 630 714Z',Y)+
 mv('sway',420,440,0,p('M352 470C330 360 340 270 430 262C520 258 530 370 474 480C440 500 380 500 352 470Z',C)+p('M470 300C560 290 640 260 640 180C640 150 630 130 622 112','none',{stroke:C,'stroke-width':58,'stroke-linecap':'round'})+c(620,104,30,SK)+p('M604 92L594 60M618 82L618 48M634 88L650 60','none',{stroke:SK,'stroke-width':13,'stroke-linecap':'round'})+
 p('M382 320C300 330 210 300 190 380C180 420 200 440 214 452','none',{stroke:C,'stroke-width':56,'stroke-linecap':'round'})+c(218,462,28,SK)+
 p('M416 270V236','none',{stroke:SK,'stroke-width':30})+e(420,212,35,39,SK)+p('M382 214C370 160 420 146 448 164C478 176 460 206 440 196C420 188 408 200 404 222Z',N)+p('M386 212A36 40 0 0 1 456 208','none',{stroke:Y,'stroke-width':9})+r(374,204,18,34,Y,{rx:8})+r(448,200,18,34,Y,{rx:8}))+
 [[520,170],[560,230],[270,200]].map(([x,y],i)=>mv('float',x,y,i*.3,e(x,y,13,10,V)+l(x+11,y,x+11,y-46,V,5)+p(`M${x+11} ${y-46}q22 4 20 22`,'none',{stroke:V,'stroke-width':5}))).join('')+
 r(60,712,680,8,N,{rx:4})+t(60,812,'Oitava, junto de você',{f:'Poppins',s:52,w:700,c:N,ls:-1.5})+t(60,858,'Concerto para a madrugada, sábado, 23h.',{f:'Poppins',s:27,w:500,c:'#4a4580'})+r(60,890,240,68,V,{rx:14})+t(180,934,'Ouvir 105.8',{f:'Poppins',s:27,w:700,c:W,a:'m'})};

S['grunge']=P=>{const K='#14110d',X=rnd(77),EL='Special Elite';
 return `<defs>${noise(P+'n','.018',5,[.08,.06,.04],5,'0 0 0 2.6 -1.25')}${noise(P+'m','.55',3,[.9,.85,.72],3,'0 0 0 2.6 -1.35')}${noise(P+'k','.9',2,[0,0,0],8,'0 0 0 1.8 -.95')}<filter id="${P}e" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="4" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="8" result="d"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 6.7" result="h"/><feComposite in="d" in2="h" operator="in"/></filter></defs>`+
 r(0,0,800,1000,'#a48a57')+r(0,0,800,1000,'#fff',{filter:`url(#${P}n)`})+p('M-10 560L140 548L260 572L420 540L600 566L810 536V820L640 806L480 834L300 804L120 830L-10 812Z',K)+
 g({filter:`url(#${P}e)`},g({transform:'rotate(-5 400 340)'},t(-26,420,'oit',{f:EL,fb:'monospace',s:470,c:K,ls:-46})),g({transform:'rotate(4 500 480)'},t(300,560,'ava',{s:330,w:900,c:'#c23a1b',ls:-26})),g({transform:'rotate(-2 300 700)'},t(40,712,'CONCERTO para',{f:EL,s:74,c:'#e8dcbe'}),t(130,784,'a madrugada',{f:'Permanent Marker',fb:'cursive',s:78,c:'#e8dcbe'})))+
 n(26,()=>{const x=X()*800,y=X()*1000,a=X()*360,L=60+X()*240;const[A,B]=pol(x,y,L,a);return l(x.toFixed(0),y.toFixed(0),A,B,X()>.5?'#e8dcbe':K,(X()*2.2+.4).toFixed(1),{opacity:.7})})+
 g({transform:'rotate(7 590 890)'},r(420,856,340,84,'#d8cda9',{opacity:.92}),t(440,914,'sábado 23h',{f:EL,s:50,c:K}))+g({transform:'rotate(-4 180 900)'},t(40,914,'105.8',{f:'Permanent Marker',fb:'cursive',s:92,c:'#c23a1b'}),p('M34 934C120 920 220 940 300 922M40 946C140 932 210 950 290 936','none',{stroke:K,'stroke-width':6}))+
 [[-10,40,190,46,-24],[650,30,190,46,30]].map(([x,y,w,h,a])=>r(x,y,w,h,'#e6dcb6',{opacity:.72,transform:`rotate(${a} ${x+w/2} ${y+h/2})`})).join('')+
 t(560,60,'nao ajuste o volume',{f:EL,s:21,c:K,transform:'rotate(3 560 60)'})+r(0,0,800,1000,'#fff',{filter:`url(#${P}m)`,opacity:.55})+r(0,0,800,1000,'#fff',{filter:`url(#${P}k)`,opacity:.5})};

S['handcrafted']=P=>{const K='#22302b',C='#e9d8b4',R='#c0432a',X=rnd(50),LS='Londrina Solid';
 const cuts=(x,y,w,h,m,k,a=0)=>n(m,()=>{const X0=x+X()*w,Y0=y+X()*h,L=14+X()*26,b=a+X()*24-12;const[A,B]=pol(X0,Y0,L,b),[D,E]=pol(X0,Y0,L*.5,b+9);return p(`M${X0.toFixed(0)} ${Y0.toFixed(0)}Q${D} ${E} ${A} ${B}Q${pol(X0,Y0,L*.5,b-7).join(' ')} ${X0.toFixed(0)} ${Y0.toFixed(0)}Z`,k)});
 return `<defs>${noise(P+'n','.5',3,[.45,.33,.18],3,'0 0 0 1.4 -.65')}<filter id="${P}e" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 5"/><feComposite in="d" operator="in"/></filter></defs>`+
 r(0,0,800,1000,C)+r(0,0,800,1000,'#fff',{filter:`url(#${P}n)`,opacity:.6})+
 g({filter:`url(#${P}e)`},r(56,56,688,640,K,{rx:10}),c(400,250,140,R,{transform:'translate(9 6)'}),n(24,i=>{const[a,b]=pol(409,256,152,i*15),[A,B]=pol(409,256,196+(i%2)*34,i*15+2),[D,E]=pol(409,256,152,i*15+6);return p(`M${a} ${b}L${A} ${B}L${D} ${E}Z`,C)}),
  cuts(70,70,200,300,46,C,-60),cuts(540,70,190,300,46,C,60),
  // rádio entalhado
  r(180,330,440,270,C,{rx:26}),r(196,346,408,238,K,{rx:18}),c(316,466,86,C),n(6,i=>c(316,466,72-i*13,'none',{stroke:K,'stroke-width':6})),r(430,376,150,64,C,{rx:6}),n(7,i=>l(446+i*20,388,446+i*20,i%2?410:424,K,5)),l(520,382,520,434,R,7),c(464,500,28,C),c(546,500,28,C),l(464,500,474,480,K,6),l(546,500,536,482,K,6),r(440,548,130,14,C),
  p('M560 330L650 150','none',{stroke:C,'stroke-width':12}),c(652,146,15,R),
  // folhas
  [[120,660,-16],[150,672,14],[680,660,16],[650,672,-14]].map(([x,y,a])=>g({transform:`translate(${x} ${y}) rotate(${a})`},p('M0 0C40 -40 36 -120 0 -170C-36 -120 -40 -40 0 0Z',C),n(6,i=>p(`M0 ${-16-i*22}L20 ${-34-i*22}M0 ${-16-i*22}L-20 ${-34-i*22}`,'none',{stroke:K,'stroke-width':5})),l(0,0,0,-150,K,5))).join(''),cuts(190,604,420,70,24,C,0),
  t(396,858,'OITAVA',{f:LS,s:186,w:900,c:R,a:'m',ls:4}),t(56,926,'Concerto para a madrugada',{f:LS,s:47,c:K}),t(56,970,'Sábado, 23h, 105.8',{f:LS,s:36,c:K}))+
 t(744,966,'8/58',{f:'Permanent Marker',fb:'cursive',s:28,c:'#5a4a33',a:'e'})};

S['psychedelic']=P=>{const{warp}=require('./warp.js');const A='#ff3d00',B='#2a0fd6',G='#ffc400',M='#ff2e93';
 const ring=n(15,i=>{const q=560-i*36;let d='';for(let k=0;k<=72;k++){const a=k*5,w=q+Math.sin(a*Math.PI/180*6+i*.55)*(12+i*.8);d+=(k?'L':'M')+pol(400,330,w,a).join(' ')}return p(d+'Z',[A,B,M,G][i%4])});
 return r(0,0,800,1000,B)+ring+
 mv('spin',400,330,0,n(8,i=>g({transform:`rotate(${i*45} 400 330)`},p('M400 330C360 270 372 200 400 176C428 200 440 270 400 330Z',i%2?G:'#fff')))) +c(400,330,40,B)+c(400,330,22,G)+
 p('M-10 560C120 500 260 590 400 540S680 500 810 560V1010H-10Z',B)+
 warp('OITAVA','Shrikhand-400',{x:24,w:752,top:u=>574-46*Math.sin(u*Math.PI*2),bot:u=>770+40*Math.sin(u*Math.PI*2+.6)},A)+
 warp('CONCERTO PARA','Shrikhand-400',{x:30,w:740,top:u=>796+40*Math.sin(u*Math.PI*2+.6),bot:u=>868+26*Math.sin(u*Math.PI*2+2)},G)+
 warp('A MADRUGADA','Shrikhand-400',{x:34,w:732,top:u=>884+26*Math.sin(u*Math.PI*2+2),bot:u=>934},M)+t(400,980,'105.8 FM, sábado às 23h',{f:'Shrikhand',fb:'serif',s:36,c:'#fff',a:'m'})};

S['monochromatic']=P=>{const k=['#fff0ec','#ffd3c9','#ffab99','#fb7c63','#ea4f33','#c22f17','#8c1c0b','#4a0c04'];
 return r(0,0,800,1000,k[4])+n(8,i=>r(i*100,0,100,[640,600,560,520,480,440,400,360][i],k[i]))+
 g({transform:'translate(0 20)'},p('M180 300H620V600H180Z',k[5])+p('M620 300L680 260V560L620 600Z',k[7])+p('M180 300L240 260H680L620 300Z',k[3])+c(320,450,108,k[6])+c(320,450,82,k[4])+mv('pulse',320,450,0,c(320,450,42,k[1]))+r(456,340,132,64,k[0])+n(6,i=>l(472+i*20,352,472+i*20,i%2?372:384,k[5],4))+l(548,346,548,398,k[7],6)+c(488,480,26,k[2])+c(558,480,26,k[1])+r(462,540,120,16,k[7]))+
 t(48,768,'Oitava',{s:150,w:800,c:k[0],ls:-7})+t(54,836,'Concerto para a madrugada',{s:36,w:600,c:k[0],ls:-.6})+t(54,884,'Sábado, 23h',{s:36,w:600,c:k[7],ls:-.6})+t(746,884,'105.8',{s:36,w:600,c:k[7],a:'e',ls:-.6})+n(8,i=>r(54+i*30,928,30,24,k[i]))};
module.exports=S;
