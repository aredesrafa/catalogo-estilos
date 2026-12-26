const {t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play}=require('./lib.js');
const S={};
S['swiss-modernism']=P=>{const K='#17212b',O='#0058c8',W='#f8faf9',M=(x,y,s,o)=>t(x,y,s,{s:21,w:500,c:K,...o});
 return r(0,0,800,1000,W)+n(13,i=>l(32+i*61.33,0,32+i*61.33,1000,K,1,{opacity:.13}))+
 M(32,52,'Oitava 105.8')+M(338.7,52,'Ao vivo')+M(461,52,'Arquivo')+M(768,52,'Menu',{a:'e'})+l(32,72,768,72,K,2)+
 g({transform:'translate(18 344)'},t(0,0,'Oit',{s:330,w:600,c:K,ls:-22}))+r(522,96,246,248,O)+mv('spin',645,220,0,c(645,220,84,W),r(641,136,8,84,O))+
 g({transform:'translate(14 602)'},t(0,0,'ava',{s:330,w:600,c:K,ls:-20}))+
 l(32,656,768,656,K,2)+t(32,712,'Concerto para',{s:50,w:600,c:K,ls:-1.8})+t(32,762,'a madrugada',{s:50,w:600,c:K,ls:-1.8})+M(461,700,'Sábado')+M(461,730,'23h às 7h')+M(768,700,'(58)',{a:'e'})+
 [['01','Abertura','4:12'],['02','Marés','6:03'],['03','Vento de sul','8:20']].map(([a,b,d],i)=>l(32,806+i*56,768,806+i*56,K,1.4)+M(32,841+i*56,a,{c:i==1?O:K,w:i==1?700:500})+M(154.6,841+i*56,b,{c:i==1?O:K,w:i==1?700:500})+M(768,841+i*56,d,{a:'e',c:i==1?O:K,w:i==1?700:500})).join('')+l(32,974,768,974,K,1.4)};

S['editorial-minimalism']=P=>{const F='Instrument Serif',K='#1a1917';
 return `<defs>${lg(P+'w',[[0,'#eceae6'],[1,'#d6d3cd']],1,1)}${rg(P+'v',[[0,'#fbfaf8'],[.7,'#cfcbc4'],[1,'#a6a199']],.32,.35,.8)}${blur(P+'b',12)}${lg(P+'s',[[0,'#fff',.95],[1,'#fff',0]],1,.4)}<clipPath id="${P}c">${r(232,196,504,520,'#000')}</clipPath></defs>`+r(0,0,800,1000,'#fff')+
 t(64,94,'Oitava',{f:F,fb:'serif',s:34,c:K})+t(736,94,'105.8',{f:F,fb:'serif',s:26,i:1,c:K,a:'e'})+
 g({'clip-path':`url(#${P}c)`},r(232,196,504,520,`url(#${P}w)`),p('M232 280L560 196H736V330L232 560Z',`url(#${P}s)`),r(232,610,504,106,'#c9c5be'),e(560,648,150,16,'#7d776d',{opacity:.55,filter:`url(#${P}b)`}),p('M452 640C420 600 418 520 452 486C466 472 468 456 466 430H506C504 456 506 472 520 486C554 520 552 600 520 640Z',`url(#${P}v)`),e(486,430,20,6,'#8f8a81'),p('M488 430C492 370 520 330 560 300M490 400C480 350 470 330 452 306','none',{stroke:'#6f6a60','stroke-width':3}),[[566,294,40],[540,318,10],[446,298,-30],[466,330,-60]].map(([x,y,a])=>e(x,y,17,8,'#7f7a6e',{transform:`rotate(${a} ${x} ${y})`})).join(''))+
 t(64,214,'nº 58',{f:'Inter Tight',s:19,c:'#6a665f'})+t(232,746,'Natureza-morta com sinal fraco',{f:'Inter Tight',s:19,c:'#6a665f'})+
 t(62,858,'Concerto para',{f:F,fb:'serif',s:92,c:K,ls:-2})+t(62,940,'a madrugada',{f:F,fb:'serif',s:92,i:1,c:K,ls:-2})+t(736,940,'Sábado, 23h',{f:'Inter Tight',s:21,c:K,a:'e'})};

S['neo-bauhaus']=P=>{const C=['#ff5c4d','#3d2bff','#c9b8ff','#ffb81f','#12c9a0','#17132b','#fff3e6'],k=200;
 const G=(id,a,b,x=1,y=1)=>lg(P+id,[[0,a],[1,b]],x,y);
 return `<defs>${G('a','#ff5c4d','#ffb81f')}${G('b','#3d2bff','#c9b8ff')}${G('c','#12c9a0','#3d2bff')}${G('d','#c9b8ff','#ff5c4d',0,1)}<filter id="${P}n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .05 0 0 0 0 .03 0 0 0 0 .15 0 0 0 .9 -.36"/></filter></defs>`+r(0,0,800,1000,C[6])+
 r(0,0,200,200,C[5])+c(100,100,100,`url(#${P}a)`)+r(200,0,400,200,C[2])+p('M200 200A200 200 0 0 1 600 200Z',`url(#${P}b)`)+r(600,0,200,200,C[3])+p('M600 200L800 0V200Z',C[5])+
 r(0,200,400,400,C[0])+mv('spin',200,400,0,p('M200 200A200 200 0 0 1 200 600Z',`url(#${P}d)`),p('M200 200A200 200 0 0 0 200 600Z',C[5]),c(200,400,70,C[6]))+
 r(400,200,200,200,C[4])+p('M400 200A200 200 0 0 1 600 400H400Z',C[6])+r(600,200,200,400,C[1])+c(700,300,100,`url(#${P}c)`)+c(700,500,100,C[2])+c(700,500,46,C[1])+
 r(400,400,200,200,C[6])+[0,1,2,3].map(i=>r(400+i*50,400,25,200,C[5])).join('')+
 r(0,600,800,400,C[6])+r(0,0,800,600,'#fff',{filter:`url(#${P}n)`,opacity:.55})+
 t(36,752,'oitava',{f:'Poppins',s:172,w:700,c:C[5],ls:-10})+t(44,848,'concerto para a madrugada',{f:'Poppins',s:37,w:500,c:C[5],ls:-1})+
 r(44,890,236,68,C[1],{rx:34})+t(162,936,'sábado, 23h',{f:'Poppins',s:29,w:500,c:'#fff',a:'m'})+c(330,924,34,C[0])+play(334,924,24,'#fff')+t(756,936,'105.8',{f:'Poppins',s:37,w:700,c:C[5],a:'e',ls:-1})};

S['techno-industrial']=P=>{const O='#ff5a00',K='#101112',G='#c9cccb',M=(x,y,s,o)=>t(x,y,s,{f:'Saira Condensed',s:22,w:700,c:K,...o}),X=rnd(8);
 const reg=(x,y,k=K)=>c(x,y,11,'none',{stroke:k,'stroke-width':2})+l(x-18,y,x+18,y,k,2)+l(x,y-18,x,y+18,k,2);
 return `<defs><pattern id="${P}h" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">${r(0,0,44,44,O)}${r(0,0,22,44,K)}</pattern>${lg(P+'m',[[0,'#d9dcdb'],[1,'#aeb2b1']])}</defs>`+r(0,0,800,1000,`url(#${P}m)`)+
 r(0,0,800,34,`url(#${P}h)`)+p('M24 60H560L600 100H776V560H720L690 590H24Z',K)+p('M560 60H776V88H588Z',O)+
 t(44,226,'OITAVA',{f:'Saira Condensed',s:204,w:900,c:G,ls:-3})+M(600,81,'UNIDADE DE TRANSMISSÃO',{s:17.5})+
 // rotor
 g({},c(250,410,150,'none',{stroke:G,'stroke-width':3}),mv('spin',250,410,0,n(12,i=>p(arc(250,410,118,i*30,i*30+18),undefined,{stroke:i<8?O:'#3a3d3e','stroke-width':44}))),c(250,410,72,G),n(6,i=>{const[x,y]=pol(250,410,52,i*60);return c(x,y,7,K)}),c(250,410,26,K),c(250,410,8,O))+
 l(250,410,480,300,O,2.5)+l(480,300,748,300,O,2.5)+M(488,290,'ROTOR 08 / 105.8 MHz',{c:G,s:25})+
 M(488,338,'CARGA',{c:'#9a9e9d',s:20})+n(18,i=>r(488+i*14.6,350,10,30,i<13?O:'#3a3d3e'))+M(488,424,'FAIXA',{c:'#9a9e9d',s:20})+t(488,508,'105.8',{f:'Saira Condensed',s:88,w:900,c:O,ls:-1})+M(690,508,'MHz',{c:G,s:28})+M(488,552,'TOL. ±0,2  /  CLASSE N',{c:G,s:20})+
 r(24,612,430,150,O)+M(44,664,'CONCERTO PARA',{s:56,w:900,ls:-.5})+M(44,718,'A MADRUGADA',{s:56,w:900,ls:-.5})+M(44,748,'MANTER LIGADO DURANTE A NOITE',{s:20})+
 r(474,612,302,150,'none',{stroke:K,'stroke-width':4})+p('M548 634L606 736H490Z','none',{stroke:K,'stroke-width':9,'stroke-linejoin':'round'})+r(544,664,8,38,K)+c(548,717,5.5,K)+M(622,668,'SOM',{s:32,w:900})+M(622,700,'CONTÍNUO',{s:32,w:900})+M(622,732,'SEM PAUSA',{s:22})+
 n(58,i=>r(24+i*6.4,790,[1.6,4,2.4,3.2][(i*7+(i>>2))%4],92,K))+M(24,910,'OIT-058-2300-SAB',{s:23,ls:3})+t(776,868,'SÁB 23H',{f:'Saira Condensed',s:112,w:900,c:K,a:'e',ls:-2})+M(776,910,'JANELA DE OPERAÇÃO 23:00 A 07:00',{a:'e',s:21})+
 reg(50,956)+reg(750,956)+l(84,956,716,956,K,2)+n(41,i=>l(84+i*15.8,956,84+i*15.8,i%5?948:940,K,2))+M(400,984,'PEÇA 58 DE 58',{a:'m',s:18})};

S['technical-minimalism']=P=>{const K='#22252a',G='#7b8089',O='#ff5a1f',M=(x,y,s,o)=>t(x,y,s,{f:'IBM Plex Mono',fb:'monospace',s:17,c:G,...o});
 const dim=(x,y,X,Y,s)=>l(x,y,X,Y,G,1.2)+(x===X?l(x-6,y,x+6,y,G,1.2)+l(x-6,Y,x+6,Y,G,1.2)+M(x-10,(y+Y)/2,s,{a:'m',transform:`rotate(-90 ${x-10} ${(y+Y)/2})`}):l(x,y-6,x,y+6,G,1.2)+l(X,y-6,X,y+6,G,1.2)+r((x+X)/2-34,y-12,68,24,'#eceeef')+M((x+X)/2,y+6,s,{a:'m'}));
 return `<defs>${sh(P+'s',[[0,2,2,'#5f656e',.35],[0,16,18,'#5f656e',.2]],.3)}${sh(P+'b',[[0,3,3,'#5f656e',.5]],.6)}</defs>`+r(0,0,800,1000,'#eceeef')+
 dim(150,96,650,96,'500')+dim(104,140,104,700,'560')+
 r(150,140,500,560,'#fafbfb',{rx:22,filter:`url(#${P}s)`})+n(13,i=>n(13,j=>c(202+i*17,192+j*17,4,K)))+
 r(446,184,156,104,'#d3d8cf',{rx:6})+t(590,254,'105.8',{f:'IBM Plex Mono',fb:'monospace',s:46,w:500,c:K,a:'e',ls:-2})+M(460,208,'fm',{s:16,c:K})+
 c(524,376,46,'#fafbfb',{filter:`url(#${P}b)`,stroke:'#d7dade','stroke-width':1.5})+mv('tune',524,376,0,r(522.5,334,3,20,O))+M(524,446,'sintonia',{a:'m',s:16})+
 n(4,i=>r(194+i*106,500,88,88,i===3?O:i===0?K:'#e5e8ea',{rx:10,filter:`url(#${P}b)`}))+play(660-425,544,22,'#fafbfb')+r(330,532,6,24,K)+r(342,532,6,24,K)+p('M438 532h24v24h-24Z',K)+c(556,544,9,'#fafbfb')+['tocar','pausar','parar','gravar'].map((s,i)=>M(238+i*106,618,s,{a:'m',s:16,c:K})).join('')+
 t(194,668,'oitava',{s:25,w:600,c:K,ls:-.5})+M(606,667,'mod. 58',{a:'e',s:16})+
 p('M524 376L700 330V240',undefined,{stroke:O,'stroke-width':1.4})+c(524,376,4,O)+M(700,228,'passo 0,1',{a:'m',c:'#c23c0a'})+
 t(150,800,'Concerto para a madrugada',{s:31,w:500,c:K,ls:-.6})+t(150,840,'Sábado, 23h',{s:31,w:500,c:G,ls:-.6})+l(150,884,650,884,'#c5c9ce',1.2)+[['alimentação','4 × AA'],['peso','620 g']].map(([a,b],i)=>M(150,914+i*30,a)+M(650,914+i*30,b,{a:'e',c:K})).join('')};
module.exports=S;
