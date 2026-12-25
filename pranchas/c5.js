const {t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play}=require('./lib.js');
const S={};
S['swiss-modernism']=P=>{const K='#0c0c0c',O='#ff4a1c',W='#fff',M=(x,y,s,o)=>t(x,y,s,{s:21,w:500,c:K,...o});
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

S['neo-skeuomorphism']=P=>`<defs>${lg(P+'b',[[0,'#fbfbfc'],[1,'#e4e6ea']])}${lg(P+'k',[[0,'#ff9a5c'],[.5,'#ff6a2b'],[1,'#e64a0c']],.4,1)}${rg(P+'t',[[0,'#ffb27f'],[.6,'#ff7437'],[1,'#f0540f']],.4,.28,.8)}${lg(P+'e',[[0,'#fff',.9],[.4,'#fff',0],[1,'#7a1f00',.5]])}${sh(P+'s',[[0,6,5,'#8a2d06',.35],[0,46,38,'#b04a1c',.38]],.6)}${ish(P+'i',[[0,5,6,'#9aa1ad',.7],[0,-3,3,'#ffffff',1]])}${sh(P+'p',[[0,2,2,'#8b92a0',.45],[0,18,18,'#8b92a0',.3]],.6)}${blur(P+'u',9)}${rg(P+'g',[[0,'#c8ff6a'],[1,'#5fc400']])}</defs>`+
 r(0,0,800,1000,`url(#${P}b)`)+t(72,104,'Oitava',{s:40,w:700,c:'#1c1e22',ls:-1})+t(728,104,'105.8 FM',{s:27,w:600,c:'#5b616c',a:'e'})+
 c(400,410,246,'#e2e5ea',{filter:`url(#${P}i)`})+n(49,i=>{const a=135+i*5.625,[x,y]=pol(400,410,222,a);return c(x,y,i%6?3:5.5,i<31?'#ff6a2b':'#aab0bb')})+
 c(400,410,184,`url(#${P}k)`,{filter:`url(#${P}s)`})+n(72,i=>{const[a,b]=pol(400,410,171,i*5),[A,B]=pol(400,410,184,i*5);return l(a,b,A,B,'#b8380a',2.6,{opacity:.55})})+c(400,410,168,`url(#${P}t)`)+c(400,410,166,'none',{stroke:`url(#${P}e)`,'stroke-width':4})+
 e(360,316,96,40,'#fff',{opacity:.42,filter:`url(#${P}u)`,transform:'rotate(-16 360 316)'})+mv('tune',400,410,0,g({transform:'rotate(40 400 410)'},r(391,262,18,62,'#fff',{rx:9}),r(391,262,18,62,'none',{rx:9,stroke:'#d1460f','stroke-width':1.5})))+
 t(72,760,'Concerto para',{s:58,w:700,c:'#1c1e22',ls:-2})+t(72,820,'a madrugada',{s:58,w:700,c:'#1c1e22',ls:-2})+t(72,898,'Sábado, 23h',{s:29,w:600,c:'#5b616c'})+
 r(508,846,220,86,'#e2e5ea',{rx:43,filter:`url(#${P}i)`})+r(616,853,106,72,'#fff',{rx:36,filter:`url(#${P}p)`})+play(672,889,26,'#1c1e22')+c(556,889,17,'#7ee000',{filter:`url(#${P}u)`,opacity:.8})+c(556,889,10,`url(#${P}g)`);

S['data-driven-aesthetic']=P=>{const D=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],K='#13213c',X=rnd(19),cx=400,cy=404;const M=(x,y,s,o)=>t(x,y,s,{s:19,w:500,c:K,...o});
 const v=(d,h)=>Math.max(.05,(.18+.55*Math.exp(-((h-8)**2)/9)+.4*Math.exp(-((h-18)**2)/8)+(h>=22||h<5?(d===5&&h>=22?1.05:d===6&&h<5?.8:d===4&&h>=22?.5:.2):0))*(.72+X()*.4));const V=Array.from({length:7},(_,d)=>Array.from({length:24},(_,h)=>d===5&&h===23?1.12:Math.min(1.02,v(d,h))));
 const col=q=>q>.82?'#ff3d2e':q>.6?'#ff8f3f':q>.4?'#ffc56b':q>.22?'#7fb7c9':'#c4dbe2';
 return r(0,0,800,1000,'#fbfcfc')+n(7,d=>n(24,h=>{const a=-90+h*15,q=V[d][h],R0=92+d*30;return p(arc(cx,cy,R0,a+1.2,a+13.8),undefined,{stroke:col(q),'stroke-width':(5+q*20).toFixed(1)})}))+
 [0,3,6,9,12,15,18,21].map(h=>{const[x,y]=pol(cx,cy,320,-90+h*15);return M(x,y+7,h+'h',{a:'m',c:h===0?K:'#5b6780'})}).join('')+
 t(cx,cy+3,'105.8',{s:46,w:700,c:K,a:'m',ls:-1.5})+M(cx,cy+30,'segunda no centro',{a:'m',s:16})+
 p('M368 164L290 60H60','none',{stroke:K,'stroke-width':1.6})+c(368,164,6,K,{stroke:'#fbfcfc','stroke-width':2})+M(60,48,'Sábado, 23h: o pico da semana',{w:700,s:21})+
 t(60,806,'Oitava',{s:62,w:700,c:K,ls:-2.5})+t(60,848,'Concerto para a madrugada',{s:29,w:500,c:K})+t(60,884,'Sábado, 23h',{s:29,w:500,c:'#d62a1c'})+
 M(740,790,'ouvintes por hora',{a:'e'})+['#c4dbe2','#7fb7c9','#ffc56b','#ff8f3f','#ff3d2e'].map((k,i)=>r(560+i*36,808,36,8+i*7,k)).join('')+M(560,868,'0',{s:17})+M(740,868,'12 mil',{a:'e',s:17})+
 p('M60 938'+n(168,i=>{const q=V[i/24|0][i%24];return `M${60+i*4.05} 950V${(950-q*36).toFixed(0)}`}),undefined,{stroke:K,'stroke-width':2.2})+M(60,980,'Dados fictícios, gerados para este exemplo',{s:17,c:'#5b6780'})};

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
