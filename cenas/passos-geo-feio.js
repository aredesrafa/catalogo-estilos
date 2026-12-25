// Etapas "Como se constrói" de Abstract Geometric e Anti-Design, 1200 x 750. Uso: node passos-geo-feio.js <pasta de saída>
const R=__dirname+'/../',fs=require('fs'),sharp=require('sharp'),{Resvg}=require('@resvg/resvg-js');
const G=require(R+'boards/abstract-geometric/board.js'),A=require(R+'boards/anti-design/board.js'),S=process.argv[2];
const sai=(n,svg)=>{sharp(new Resvg(svg,{font:{fontDirs:[R+'fonte/letras'],loadSystemFonts:false,defaultFontFamily:'Tinos'},fitTo:{mode:'width',value:1200}}).render().asPng()).webp({quality:88}).toFile(`${S}/${n}.webp`)};
const caixa=(b,fundo='#fffdf7')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="${fundo}" d="M0 0H320V200H0Z"/>${b}</svg>`;
const Q=f=>Array.from({length:40},(_,i)=>{const x=i%8,y=i/8|0;return G.mod([x,y,1,'q'+f(x,y)+'KW'])}).join('');
sai('geo-0',caixa(Q(()=>0)));sai('geo-1',caixa(Q((x,y)=>(x+2*y)%4)));
const pb=G.PAINEL.map(([x,y,n,s])=>[x,y,n,s[0]+s[1]+(/[WPS]/.test(s[2])?'W':'K')+(/[WPS]/.test(s[2])?'K':'W')]);
const P=l=>`<g transform="translate(0 -60)">${l.map(m=>G.mod(m)).join('')}</g>`;sai('geo-2',caixa(P(pb)));sai('geo-3',caixa(P(G.PAINEL)));
const pn=G.PAINEL.map(m=>G.mod(m)).join('');sai('geo-4',caixa(`<defs><clipPath id="d"><circle cx="160" cy="160" r="140"/></clipPath></defs><g transform="translate(0 -60)">${pn}<g transform="rotate(200 160 160)"><g clip-path="url(#d)">${pn}</g></g></g>`));
// antidesign
const palavra=(s,x,y,w,h,gs,cor,gap=6)=>{const t=gs.reduce((a,b)=>a+b),u=(w-gap*(s.length-1))/t;return [...s].map((c,i)=>{const[v,d]=A.LETRAS(c),[a,b,W,H]=v.split(' ').map(Number),l=gs[i]*u,o=`<path transform="translate(${x} ${y}) scale(${l/W} ${h/H}) translate(${-a} ${-b})" d="${d}" fill="${cor}"/>`;x+=l+gap;return o}).join('')};
const t=(x,y,s,c,k='',f='Tinos')=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="${c}" ${k}`;
const img='data:image/png;base64,'+fs.readFileSync(R+'herois/anti-design.png').toString('base64');
const pag=(b,f='#fff')=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 750"><path fill="${f}" d="M0 0H1200V750H0Z"/>${b}</svg>`;
const T=c=>palavra('CONCERTO',14,14,1172,330,[1.2,.8,1,.7,.6,1.3,.7,1.9],c)+palavra('MADRUGADA',380,356,806,150,[1.8,1,.7,.7,1,1.2,.8,.7,1],c)+t(30,470,96,c,'font-style="italic">')+'para a</text>';
const M=(x,y,w,h,s,tx,r=0)=>`<g transform="rotate(${r} ${x} ${y})"><path fill="#fff200" d="M${x} ${y}h${w}v${h}h${-w}Z"/>${t(x+16,y+h*.76,s,'#000','font-weight="700" letter-spacing="-2">','Arimo')}${tx}</text></g>`;
const inf=c=>t(30,590,40,c,'>')+'Sábado, 23h</text>'+t(30,640,40,c,'>')+'105.8 FM</text>'+t(30,705,40,c,'>')+'Ouvir agora</text>';
sai('feio-0',pag(t(30,90,68,'#000','font-weight="700">')+'Concerto para a madrugada</text>'+t(30,150,40,'#000','>')+'Sábado, 23h</text>'+t(30,205,40,'#000','>')+'105.8 FM</text>'+t(30,280,40,'#0000ee','text-decoration="underline">')+'Ouvir agora</text>'));
sai('feio-1',pag(T('#000')+inf('#000')));
sai('feio-2',pag(T('#ff00c8')+inf('#3dff00')+`<path d="M560 720L700 560L760 730L900 550L960 740L1130 540L1230 700" fill="none" stroke="#3dff00" stroke-width="54" stroke-linejoin="bevel"/>`,'#0000ff'));
const F=`<image xlink:href="${img}" width="1200" height="800" y="-25"/>`,D=`<g style="mix-blend-mode:difference">${T('#fff')}</g>`;
sai('feio-3',pag(F+D+inf('#fff')));
sai('feio-4',pag(F+D+M(-4,560,350,80,58,'Sábado, 23h',-4)+M(364,538,262,80,58,'105.8 FM',-4)+`<ellipse cx="220" cy="712" rx="270" ry="62" fill="#3dff00"/>`+t(70,722,50,'#0000ff','font-style="italic" font-weight="700" text-decoration="underline">')+'Ouvir agora</text>'));
