const {t,r,c,e,l,p,g,n,mv,lg,rg,blur,sh,ish,grain,rnd,pol,arc,play}=require('./lib.js');
const S={};
S['swiss-design']=P=>{const A='#e30613';let x=48,s='';for(let i=0;i<8;i++){const w=2.9*Math.pow(2,i*.86);s+=`<g class="a-bar" style="transform-origin:0 0;animation-delay:${i*.12}s">${r(x.toFixed(1),0,w.toFixed(1),(150+i*70),i===5?A:'#111')}</g>`;x+=w+14+i*1.5}
 return r(0,0,800,1000,'#f4f3ef')+s+
 t(44,816,'oitava',{s:176,w:700,c:'#111',ls:-9})+
 t(48,876,'Concerto',{s:25,w:500,c:'#111'})+t(48,906,'para a madrugada',{s:25,w:500,c:'#111'})+t(330,876,'Sábado',{s:25,w:500,c:'#111'})+t(330,906,'23h',{s:25,w:500,c:'#111'})+t(612,876,'105.8 FM',{s:25,w:500,c:'#111'})+t(612,906,'Rádio',{s:25,w:500,c:'#111'})+t(48,960,'Oito barras: cada uma é 1,8 vez mais larga que a anterior',{s:19,c:'#111'})};

S['bauhaus']=P=>{const R='#d8311f',B='#1c4b9c',Y='#f0b81c',K='#161412',C='#efe6d2';
 return r(0,0,800,1000,C)+r(0,0,250,1000,K)+
 c(480,330,250,R)+p('M250 330L480 80V580Z',Y)+r(480,330,250,250,B)+c(480,330,92,C)+mv('spin',480,330,0,p(arc(480,330,92,-90,90)+'Z',K),c(480,330,30,R))+
 r(250,626,550,22,K)+r(250,662,370,12,R)+r(250,686,240,6,K)+
 g({transform:'translate(200 958) rotate(-90)'},t(0,0,'oitava',{f:'Jost',s:262,w:700,c:C,ls:-10}))+
 t(286,776,'concerto',{f:'Jost',s:74,w:700,c:K,ls:-2})+t(286,838,'para a',{f:'Jost',s:74,w:700,c:K,ls:-2})+t(286,900,'madrugada',{f:'Jost',s:74,w:700,c:R,ls:-2})+
 t(288,956,'sábado 23h',{f:'Jost',s:32,w:500,c:K})+t(764,956,'105.8',{f:'Jost',s:32,w:700,c:K,a:'e'})+r(720,686,80,80,Y)};

S['constructivism']=P=>{const R='#c4281b',K='#15120f',C='#ead9b8';
 return `<filter id="${P}g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .92 0 0 0 0 .85 0 0 0 0 .72 0 0 0 1.4 -.75"/></filter>`+r(0,0,800,1000,C)+
 p('M0 1000V560L800 120V640L180 1000Z',R)+p('M0 560L800 120V170L0 610Z',K)+
 // torre treliçada
 g({transform:'rotate(-6 250 500)'},n(7,i=>{const y=860-i*112,w=130-i*17,W=130-(i+1)*17,Y=y-112;return p(`M${250-w} ${y}L${250-W} ${Y}H${250+W}L${250+w} ${y}ZM${250-w} ${y}L${250+W} ${Y}M${250+w} ${y}L${250-W} ${Y}`,undefined,{stroke:K,'stroke-width':10-i*.7,'stroke-linejoin':'miter'})}),l(250,80,250,20,K,8))+
 mv('pulse',216,56,0,[70,120,170].map((q,i)=>p(arc(216,56,q,-12,62),undefined,{stroke:i%2?K:R,'stroke-width':20})).join(''))+
 // corneta
 g({transform:'rotate(-29 470 420)'},p('M392 392L640 300V540L392 448Z',K)+r(330,392,70,56,C,{stroke:K,'stroke-width':9})+r(640,284,30,272,C,{stroke:K,'stroke-width':9})+[0,1,2].map(i=>p(`M700 ${340+i*70}L${800+i*30} ${316+i*70}V${352+i*70}L700 ${364+i*70}Z`,i%2?R:K)).join(''))+
 g({transform:'rotate(-29 400 720)'},t(96,780,'OITAVA',{f:'Oswald',s:216,w:700,c:C,ls:-3})+r(96,806,640,14,K)+t(98,868,'CONCERTO PARA A MADRUGADA',{f:'Oswald',s:45,w:700,c:K}))+
 r(520,860,280,140,K)+t(544,924,'SÁBADO',{f:'Oswald',s:52,w:700,c:C})+t(544,976,'23 HORAS',{f:'Oswald',s:36,w:700,c:R})+t(780,976,'105.8',{f:'Oswald',s:30,w:700,c:C,a:'e'})+c(752,906,17,R)+r(0,0,800,1000,'#fff',{filter:`url(#${P}g)`,opacity:.4})};

S['de-stijl']=P=>{const K='#141414',R='#d9281c',B='#1d3f94',Y='#f5c710',W='#f6f4ec';const b=(x,y,w,h,f=K)=>r(x,y,w,h,f);
 // letras só com retângulos ortogonais
 const Lt={O:(x,y)=>b(x,y,90,24)+b(x,y+106,90,24)+b(x,y,24,130)+b(x+66,y,24,130),I:(x,y)=>b(x,y,26,130),T:(x,y)=>b(x,y,90,24)+b(x+33,y,24,130),A:(x,y)=>b(x,y,90,24)+b(x,y,24,130)+b(x+66,y,24,130)+b(x,y+62,90,20),V:(x,y)=>b(x,y,24,62)+b(x+66,y,24,62)+b(x+13,y+56,24,46)+b(x+53,y+56,24,46)+b(x+28,y+96,34,34)};
 const G=(x1,y1,x2,y2,w=16)=>x1===x2?r(x1-w/2,y1,w,y2-y1,K):r(x1,y1-w/2,x2-x1,w,K);
 return r(0,0,800,1000,W)+r(0,0,176,250,Y)+r(520,0,280,420,R)+r(176,620,250,170,'#dcdad2')+r(0,790,176,210,B)+r(690,620,110,170,Y)+r(520,420,170,80,K)+r(426,790,94,210,R)+
 G(176,0,176,1000)+G(0,250,520,250)+G(520,0,520,1000,20)+G(520,420,800,420)+G(0,500,800,500)+G(0,620,800,620,22)+G(690,420,690,790)+G(0,790,800,790)+G(426,620,426,1000)+G(176,130,520,130,10)+
 Lt.O(210,286)+Lt.I(326,286)+Lt.T(378,286)+g({transform:'translate(0 0)'},'')+
 Lt.A(26,286)+''+ // o A inicial é apoio, sobrescrito abaixo
 r(18,262,150,230,W)+t(32,300,'rádio',{f:'Jost',s:32,w:700,c:K})+t(32,336,'105.8',{f:'Jost',s:32,w:700,c:K})+
 g({transform:'translate(0 0)'},Lt.A(200,640),Lt.V(312,640))+Lt.A(544,640)+
 t(200,554,'concerto para',{f:'Jost',s:36,w:700,c:K})+t(200,592,'a madrugada',{f:'Jost',s:36,w:700,c:K})+t(24,850,'sábado',{f:'Jost',s:38,w:700,c:W})+t(24,892,'23h',{f:'Jost',s:38,w:700,c:W})};

S['art-deco']=P=>{const D=require('../boards/art-deco/board.js'),K='#1a0f0c',I='#fbecca',N='#cfc8b8';
 const lt=(s,x,y,h,c)=>{const v=D.letreiro(s,'',K),w=+v.match(/viewBox="0 0 (\S+)/)[1]*h/100;return `<svg x="${(x-w/2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" color="${c}" ${v.match(/viewBox="[^"]+"/)[0]}>${v.replace(/^<svg[^>]*>/,'')}`};
 return `<image href="fotos/deco.jpg" width="800" height="1000"/>`+r(0,706,800,294,K)+r(0,706,800,5,N)+r(0,716,800,2,N)+lt('OITAVA',400,752,128,I)+t(400,936,'Concerto para a madrugada',{f:'Josefin Sans',s:40,w:700,c:I,a:'m'})+t(400,978,'Sábado, 23h',{f:'Josefin Sans',s:29,w:600,c:'#dd9438',a:'m'})};

S['art-nouveau']=P=>{const {chicote}=require('../boards/art-nouveau/linha.js'),K='#17302c',C='#f3efd3';
 return `<image href="fotos/nouveau.jpg" width="800" height="1000"/>`+p('M0 772C150 700 250 806 420 764S690 700 800 742V1000H0Z','#123a3a')+p(chicote([[-20,780],[150,722],[300,770],[440,764],[620,722],[820,744]],[4,9,4]),K)+
 t(44,886,'Oitava',{f:'Amarante',fb:'serif',s:142,c:C})+t(48,944,'Concerto para a madrugada',{f:'Overlock',s:39,w:700,c:C})+t(48,982,'Sábado, 23h',{f:'Overlock',s:30,w:700,c:'#e8b04e'})+p(chicote([[560,900],[640,912],[716,890],[744,836],[706,806],[668,828],[680,862],[708,856]],[1,6,1.4]),'#e8b04e')};

S['memphis-design']=P=>{const K='#141414',Pk='#ff7bac',T='#24c3bd',Y='#ffd21e',R='#ff4b33',L='#b69cf2';const R0=rnd(21);
 const sq=(x,y,a,k,w=11)=>g({transform:`translate(${x} ${y}) rotate(${a})`},p('M0 0q12 -26 24 0t24 0t24 0t24 0',undefined,{stroke:k,'stroke-width':w,'stroke-linecap':'round'}));
 return `<defs><pattern id="${P}d" width="26" height="26" patternUnits="userSpaceOnUse">${r(0,0,26,26,'#fff')}${c(7,7,4,K)}${c(20,20,4,K)}</pattern><pattern id="${P}s" width="22" height="22" patternUnits="userSpaceOnUse">${r(0,0,22,22,'#fff')}${r(0,0,11,22,K)}</pattern><pattern id="${P}q" width="34" height="34" patternUnits="userSpaceOnUse">${r(0,0,34,34,Y)}${p('M4 10l12 8M22 6l6 14M8 28l14 -4',undefined,{stroke:K,'stroke-width':4,'stroke-linecap':'round'})}</pattern></defs>`+
 r(0,0,800,1000,'#ffd9e4')+p('M0 700H800V1000H0Z',T)+n(8,i=>p(`M${i*100} 700h50v24h-50Z`,K))+n(16,i=>r((30+R0()*730).toFixed(0),(30+R0()*640).toFixed(0),20,7,[K,R,T,L][i%4],{transform:`rotate(${(R0()*50).toFixed(0)} 400 400)`}))+
 // totem-rádio de peças empilhadas
 r(170,640,460,60,`url(#${P}s)`,{stroke:K,'stroke-width':6})+p('M210 640L250 520H550L590 640Z',R,{stroke:K,'stroke-width':6})+r(230,300,340,220,`url(#${P}d)`,{stroke:K,'stroke-width':6})+c(322,410,74,Y,{stroke:K,'stroke-width':6})+mv('spin',322,410,0,c(322,410,40,Pk,{stroke:K,'stroke-width':6}),r(318,372,8,38,K))+r(420,340,126,56,'#fff',{stroke:K,'stroke-width':6})+t(483,380,'105.8',{f:'Jost',s:36,w:700,a:'m',c:K})+c(450,454,25,T,{stroke:K,'stroke-width':6})+p('M500 478L524 432L548 478Z',R,{stroke:K,'stroke-width':6})+
 p('M196 300H604L548 236H252Z',L,{stroke:K,'stroke-width':6})+p('M300 236A100 100 0 0 1 500 236Z',`url(#${P}q)`,{stroke:K,'stroke-width':6})+l(400,136,400,70,K,8)+c(400,58,24,R,{stroke:K,'stroke-width':6})+
 p('M570 330H650V480H570','none',{stroke:K,'stroke-width':26})+p('M570 330H650V480H570','none',{stroke:Y,'stroke-width':15})+
 sq(56,120,-20,K)+sq(640,180,24,R)+sq(52,520,64,T)+sq(660,590,-30,K)+p('M80 250L140 220L132 290Z',T,{stroke:K,'stroke-width':5})+c(690,90,34,`url(#${P}s)`,{stroke:K,'stroke-width':5})+r(66,370,58,58,Y,{stroke:K,'stroke-width':5,transform:'rotate(18 95 399)'})+
 ['O','I','T','A','V','A'].map((s,i)=>t(106+i*118+(i>1?-8:0),850+[0,-14,8,-6,12,-4][i],s,{f:'Bowlby One',s:142,c:[K,'#fff',K,Y,K,'#fff'][i],a:'m',stroke:K,'stroke-width':4,transform:`rotate(${[-6,4,-3,6,-5,5][i]} ${106+i*118} 800)`})).join('')+
 r(40,896,500,70,'#fff',{stroke:K,'stroke-width':6})+t(62,942,'Concerto para a madrugada',{f:'Jost',s:35,w:700,c:K})+r(560,896,200,70,Pk,{stroke:K,'stroke-width':6})+t(660,942,'Sáb 23h',{f:'Jost',s:38,w:700,c:K,a:'m'})};

S['pop-art']=P=>{const K='#111',pal=[['#ffe11a','#e6194b','#1da1e0'],['#1da1e0','#ffe11a','#e6194b'],['#ff5fa8','#1da1e0','#ffe11a'],['#e6194b','#fff','#ffe11a']];
 const rad=(x,y,[b,q,z],i)=>g({transform:`translate(${x} ${y})`},r(0,0,400,400,b)+r(0,0,400,400,`url(#${P}d${i})`)+g({transform:'translate(9 7)'},r(70,140,260,170,q,{rx:16}),c(144,226,58,z),r(220,164,92,44,z))+l(270,140,326,62,K,9)+c(328,58,11,K)+r(70,140,260,170,'none',{rx:16,stroke:K,'stroke-width':9})+c(144,226,58,'none',{stroke:K,'stroke-width':9})+c(144,226,24,K)+r(220,164,92,44,'none',{stroke:K,'stroke-width':8})+l(284,166,284,206,K,7)+c(240,254,16,K)+c(290,254,16,K)+r(98,310,34,20,K)+r(268,310,34,20,K)+p('M86 152h50M86 164h28',undefined,{stroke:'#fff','stroke-width':6,'stroke-linecap':'round'}));
 const dot=(i,k)=>`<pattern id="${P}d${i}" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">${c(10,10,5.4,k)}</pattern>`;
 const burst=(x,y,R,q,k,f,o)=>p('M'+Array.from({length:k*2},(_,i)=>pol(x,y,(i%2?q:R)*(1+.12*Math.sin(i*2.3)),i*180/k).join(' ')).join('L')+'Z',f,o);
 return `<defs>${dot(0,'#ffb300')}${dot(1,'#7ed2f7')}${dot(2,'#ffb3d6')}${dot(3,'#ff6f8f')}<pattern id="${P}e" width="18" height="18" patternUnits="userSpaceOnUse">${c(9,9,5,'#e6194b')}</pattern></defs>`+rad(0,0,pal[0],0)+rad(400,0,pal[1],1)+rad(0,400,pal[2],2)+rad(400,400,pal[3],3)+r(396,0,8,800,K)+r(0,396,800,8,K)+
 mv('pulse',400,400,0,g({transform:'translate(400 400) scale(1.45 .82) translate(-400 -400)'},burst(400,400,206,146,15,K),burst(400,400,192,138,15,'#fff')))+g({transform:'rotate(-7 400 400)'},t(400,452,'OITAVA!',{f:'Bangers',s:158,c:'#e6194b',a:'m',stroke:K,'stroke-width':16,'stroke-linejoin':'round'}),t(394,446,'OITAVA!',{f:'Bangers',s:158,c:'#ffe11a',a:'m',stroke:K,'stroke-width':5}))+
 r(0,800,800,200,'#fff')+r(0,800,800,200,`url(#${P}e)`,{opacity:.28})+r(0,796,800,8,K)+r(40,832,470,132,'#ffe11a',{stroke:K,'stroke-width':7})+t(62,888,'CONCERTO PARA',{f:'Bangers',s:52,c:K,ls:1})+t(62,944,'A MADRUGADA',{f:'Bangers',s:52,c:K,ls:1})+
 r(536,832,224,132,'#1da1e0',{stroke:K,'stroke-width':7})+t(648,884,'SÁBADO',{f:'Bangers',s:46,c:'#fff',a:'m',ls:1})+t(648,944,'23h!',{f:'Bangers',s:58,c:'#fff',a:'m',ls:1})};

S['postmodernism']=P=>{const K='#14121a';const T=(x,y,s,o)=>t(x,y,s,o);
 return `<defs>${lg(P+'a',[[0,'#ffb8a1'],[1,'#8fd7d2']],1,1)}${lg(P+'h',[[0,'#000'],[1,'#fff']],1,0)}<pattern id="${P}l" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">${r(0,0,9,3.4,K)}</pattern><pattern id="${P}g" width="36" height="36" patternUnits="userSpaceOnUse">${p('M0 .5H36M.5 0V36',undefined,{stroke:K,'stroke-width':1.4})}</pattern>${lg(P+'c',[[0,'#fff6e8'],[.5,'#f2c7c0'],[1,'#8a6fb0']],1,0)}</defs>`+r(0,0,800,1000,'#f3efe6')+
 p('M0 0H800V360L0 640Z',`url(#${P}a)`)+g({transform:'rotate(-24 400 500)'},r(-100,360,560,300,`url(#${P}g)`,{opacity:.75}))+
 // retícula crescente
 n(11,i=>n(22,j=>{const q=1+j*.42;return c((420+j*17.5).toFixed(0),(60+i*17.5).toFixed(0),(q*.92).toFixed(1),K)}))+
 // coluna citada, cortada
 r(118,300,200,26,'#fff6e8',{stroke:K,'stroke-width':3})+r(138,326,160,18,'#e8a13c',{stroke:K,'stroke-width':3})+n(6,i=>r(144+i*25,344,23,330-i*34,`url(#${P}c)`,{stroke:K,'stroke-width':2.4}))+
 // escada
 p('M800 760H700V700H600V640H500V580H400V820H800Z','#e2553d')+p('M800 760H700V700H600V640H500V580H400L372 552H472V612H572V672H672V732H800Z',`url(#${P}l)`)+c(620,440,96,'#2f5fd0')+c(620,440,96,`url(#${P}l)`,{opacity:.35})+mv('spin',620,440,0,p(arc(620,440,128,200,320),undefined,{stroke:'#e2553d','stroke-width':15}))+
 r(604,280,150,30,K)+T(679,302,'105.8 FM',{s:21,w:700,c:'#fff',ls:2,a:'m'})+
 T(40,246,'O',{f:'Bodoni Moda',fb:'serif',s:290,w:900,c:K})+T(286,180,'i t a',{s:66,w:800,c:K,ls:10})+T(330,268,'VA',{s:128,w:900,c:'#fff',stroke:K,'stroke-width':3,ls:20})+
 g({transform:'rotate(-24 60 860)'},r(30,800,470,56,K),T(46,840,'c o n c e r t o'.replace(/ /g,''),{s:42,w:800,c:'#f3efe6',ls:16}),T(236,896,'para a',{f:'Bodoni Moda',fb:'serif',s:42,w:700,c:K}))+
 T(330,900,'madru',{s:92,w:900,c:K,ls:-3})+T(566,934,'gada',{f:'Bodoni Moda',fb:'serif',s:90,w:700,c:'#2f5fd0',ls:0})+r(330,944,210,8,'#e2553d')+T(330,980,'s á b a d o'.replace(/ /g,''),{s:24,w:700,c:K,ls:9})+T(500,980,'23h',{s:24,w:900,c:'#e2553d'})};

S['expressionism']=P=>{const K='#0d0b09',W='#efe6d0',Y='#e9b21a',R='#b3271a';const X=rnd(14);
 const win=(x,y,s,a)=>p(`M${x} ${y}l${22*s} ${-6*s}l${4*s} ${34*s}l${-20*s} ${8*s}Z`,Y,{transform:`rotate(${a} ${x} ${y})`});
 const cut=(k,q)=>n(q,()=>{const x=X()*800,y=X()*760,a=X()*60-80,L=20+X()*70;const[A,B]=pol(x,y,L,a),[C,D]=pol(x,y,L*.5,a+5);return p(`M${x.toFixed(0)} ${y.toFixed(0)}L${C.toFixed(0)} ${D.toFixed(0)}L${A.toFixed(0)} ${B.toFixed(0)}Z`,k)});
 const lt=(d,k=W)=>p(d,k);
 return r(0,0,800,1000,K)+cut(W,120)+
 p('M560 70L640 52L706 98L720 176L676 240L596 252L534 206L526 126Z',Y)+n(18,i=>{const[a,b]=pol(622,152,118,i*20),[A,B]=pol(622,152,190+(i%3)*50,i*20+4),[C,D]=pol(622,152,122,i*20+5);return p(`M${a} ${b}L${A} ${B}L${C} ${D}Z`,i%2?Y:W)})+
 // casas tortas
 p('M-10 720L30 300L96 214L150 330L170 720Z',W)+p('M16 720L52 316L96 246L132 340L146 720Z',K)+p('M140 720L214 250L300 130L340 300L330 720Z',W)+p('M170 720L236 270L296 168L318 306L306 720Z',K)+p('M640 720L604 330L690 260L742 380L790 720Z',W)+p('M664 720L630 344L686 292L720 388L762 720Z',K)+
 win(70,340,1.5,-6)+win(74,440,1.6,3)+win(64,560,1.5,-8)+win(240,320,1.7,8)+win(232,440,1.8,-7)+win(238,570,1.6,5)+win(664,400,1.5,10)+win(682,520,1.6,-6)+win(700,610,1.4,4)+
 // antena e grito
 p('M430 720L468 250L480 120L494 250L540 720L484 470Z',W)+p('M452 700L480 330L512 700L484 520Z',R)+p('M396 300L480 268L570 312L480 286ZM410 390L480 352L560 400L480 372Z',W)+
 mv('glitch',480,120,0,p('M480 120L402 70L452 60L410 10L470 40L480 -10L500 40L556 14L516 62L560 84Z',R))+
 p('M0 720L160 672L330 716L500 668L660 712L800 660V780H0Z',W)+p('M0 740L180 700L340 742L520 694L680 736L800 690V1000H0Z',K)+
 // letras entalhadas
 lt('M40 790L128 768L142 900L48 916ZM70 808L78 892L116 884L106 794Z',W).replace('<path','<path fill-rule="evenodd"')+lt('M168 780L200 770L212 904L178 912Z')+lt('M222 776L338 762L336 796L298 800L304 908L268 902L266 804L224 810Z')+
 lt('M388 764L420 768L464 912L428 910L418 876L378 872L364 916L332 906ZM402 806L386 846L412 848Z').replace('<path','<path fill-rule="evenodd"')+lt('M452 770L488 762L518 858L548 758L586 770L532 918L502 912Z')+lt('M634 756L668 762L718 916L680 908L668 870L626 868L610 912L576 906ZM648 800L632 842L660 844Z').replace('<path','<path fill-rule="evenodd"')+
 p('M728 780L764 772L748 866L732 866ZM728 880L752 876L752 902L730 906Z',R)+
 t(40,968,'concerto para a madrugada',{f:'Londrina Solid',s:42,c:Y})+t(760,968,'sábado 23h',{f:'Londrina Solid',s:42,c:W,a:'e'})};

// o mesmo painel do board, com o disco girado vinte graus, e a frequência escrita em módulos
S['abstract-geometric']=P=>{const {PAINEL,mod,ALG}=require('../boards/abstract-geometric/board.js'),pn=PAINEL.map(m=>mod(m,100)).join('');
 const num=(s,x,y,u,k)=>[...s].map(ch=>{let o='';if(ch===','){o=`<path fill="${k}" d="M${x} ${y+4*u}h${u}a${u} ${u} 0 0 1 ${-u} ${u}Z"/>`;x+=u*1.6;return o}
  [...ALG[ch]].forEach((f,i)=>{const X=x+(i%3)*u-(ch==='1'?u:0),Y=y+(i/3|0)*u;if(f==='z')return;const d={f:`M${X} ${Y}h${u}v${u}h${-u}Z`,a:`M${X} ${Y+u}a${u} ${u} 0 0 1 ${u} ${-u}v${u}Z`,b:`M${X} ${Y}a${u} ${u} 0 0 1 ${u} ${u}h${-u}Z`,c:`M${X} ${Y}h${u}a${u} ${u} 0 0 1 ${-u} ${u}Z`,d:`M${X} ${Y}h${u}v${u}a${u} ${u} 0 0 1 ${-u} ${-u}Z`}[f];o+=`<path fill="${k}" stroke="${k}" stroke-width=".8" d="${d}"/>`});x+=u*(ch==='1'?2.6:3.6);return o}).join('');
 return `<defs><clipPath id="${P}d"><circle cx="400" cy="400" r="350"/></clipPath></defs>${pn}<g transform="rotate(200 400 400)"><g clip-path="url(#${P}d)">${pn}</g></g>`+r(0,800,800,200,'#0f1f1a')+num('105,8',40,835,26,'#fffdf7')+t(760,868,'Rádio Oitava',{f:'Jost',s:34,w:700,c:'#fffdf7',a:'e',ls:-1})+t(760,912,'Concerto para a madrugada',{f:'Jost',s:25,w:500,c:'#ffb7ce',a:'e'})+t(760,948,'Sábado, 23h',{f:'Jost',s:25,w:500,c:'#ffb7ce',a:'e'})};

S['maximalism']=P=>{const G=`url(#${P}g)`,W='#fff1dc',R0=rnd(33);
 const fl=(x,y,s,a,b,k=8)=>g({transform:`translate(${x} ${y}) scale(${s}) rotate(${(x*7)%60})`},n(k,i=>e(0,-46,24,42,i%2?a:b,{transform:`rotate(${i*360/k})`,stroke:'#2a0a2e','stroke-width':3})),n(k,i=>e(0,-24,11,24,W,{transform:`rotate(${i*360/k+22})`,opacity:.7})),c(0,0,20,G,{stroke:'#2a0a2e','stroke-width':3}),n(6,i=>{const[u,v]=pol(0,0,11,i*60);return c(u,v,3,'#2a0a2e')}));
 const lf=(x,y,s,a,k)=>g({transform:`translate(${x} ${y}) rotate(${a}) scale(${s})`},p('M0 0C34 -34 34 -92 0 -140C-34 -92 -34 -34 0 0Z',k,{stroke:'#2a0a2e','stroke-width':3}),n(5,i=>p(`M0 ${-20-i*22}L16 ${-34-i*22}M0 ${-20-i*22}L-16 ${-34-i*22}`,undefined,{stroke:W,'stroke-width':2.4,opacity:.7})),l(0,0,0,-130,W,2.4));
 return `<defs>${lg(P+'g',[[0,'#fff0a8'],[.5,'#d9982a'],[1,'#ffe28a']],1,1)}<pattern id="${P}s" width="40" height="40" patternUnits="userSpaceOnUse">${r(0,0,40,40,'#c2185b')}${r(0,0,20,40,'#7a0f4d')}</pattern><pattern id="${P}l" width="70" height="60" patternUnits="userSpaceOnUse">${r(0,0,70,60,'#f0a63a')}${[[18,16,12],[52,36,14],[16,48,9],[56,6,8]].map(([x,y,q])=>e(x,y,q,q*.74,'#3a1608')+e(x+2,y,q*.5,q*.34,'#c9701c')).join('')}</pattern><pattern id="${P}h" width="36" height="36" patternUnits="userSpaceOnUse">${r(0,0,36,36,'#fff1dc')}${r(0,0,18,18,'#101a4a')}${r(18,18,18,18,'#101a4a')}</pattern></defs>`+
 r(0,0,800,1000,`url(#${P}s)`)+r(0,0,800,250,`url(#${P}l)`)+r(0,780,800,220,`url(#${P}h)`)+r(0,238,800,18,G)+r(0,770,800,18,G)+
 [[60,320,1.4,-60],[70,520,1.3,-90],[110,730,1.5,-130],[740,300,1.4,60],[730,500,1.3,96],[700,740,1.5,130],[220,180,1.2,-30],[580,180,1.2,30],[400,120,1.2,4]].map((a,i)=>lf(...a,['#0f8f7a','#0b5f8a','#3f9a3a'][i%3])).join('')+
 [[90,120,1.5,'#ff4f7d','#ff9a3c'],[710,120,1.5,'#ffd23f','#ff6b35'],[70,430,1.15,'#6a4cff','#ff7ad1'],[736,420,1.15,'#00b3a4','#ffd23f'],[80,860,1.6,'#ff4f7d','#ffd23f'],[720,866,1.6,'#6a4cff','#ff7ad1'],[250,90,.9,'#00b3a4','#fff1dc'],[550,86,.9,'#ff4f7d','#fff1dc'],[400,60,1.1,'#ff9a3c','#c2185b']].map(a=>mv('sway',a[0],a[1],0,fl(...a))).join('')+
 e(400,480,296,270,G)+e(400,480,280,254,'#101a4a')+n(48,i=>{const a=i*7.5*Math.PI/180;return c((400+288*Math.cos(a)).toFixed(1),(480+262*Math.sin(a)).toFixed(1),6,W)})+e(400,480,262,236,'none',{stroke:G,'stroke-width':3})+
 p('M400 268l12 30 32 2 -25 20 9 32 -28 -18 -28 18 9 -32 -25 -20 32 -2Z',G)+p('M196 470q-14 -90 60 -130M604 470q14 -90 -60 -130M212 540q10 90 90 120M588 540q-10 90 -90 120',undefined,{stroke:G,'stroke-width':6,'stroke-linecap':'round'})+
 t(400,500,'Oitava',{f:'Abril Fatface',fb:'serif',s:156,c:'#7a0f4d',a:'m',transform:'translate(7 8)'})+t(400,500,'Oitava',{f:'Abril Fatface',fb:'serif',s:156,c:G,a:'m',stroke:'#2a0a2e','stroke-width':3})+
 t(400,566,'Concerto para',{f:'Shrikhand',fb:'serif',s:46,c:'#ff7ad1',a:'m'})+t(400,622,'a madrugada',{f:'Shrikhand',fb:'serif',s:46,c:'#ffd23f',a:'m'})+t(400,676,'105.8 FM',{f:'Bodoni Moda',fb:'serif',s:32,w:900,c:W,a:'m'})+
 r(190,846,420,104,'#c2185b',{stroke:G,'stroke-width':8})+r(204,860,392,76,'none',{stroke:W,'stroke-width':2.5,'stroke-dasharray':'3 8','stroke-linecap':'round'})+t(400,916,'Sábado, 23h!',{f:'Shrikhand',fb:'serif',s:56,c:W,a:'m'})};
module.exports=S;
