const path=require('path'),{Resvg}=require('@resvg/resvg-js'),sharp=require('sharp');
const root=path.join(__dirname,'..'),ink='#16394a',teal='#087d78',light='#f8f7f2',orange='#f8a445',soft='#c2ded8';
const R=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
const P=(d,f,s='none',sw=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round"/>';
const T=(x,y,s,n=34,c=ink)=>'<text x="'+x+'" y="'+y+'" font-family="Outfit" font-weight="700" font-size="'+n+'" fill="'+c+'">'+s+'</text>';
const hero=R(0,0,1536,1024,ink)+C(1100,264,204,orange)+P('M0 706L408 506L716 664L1100 472L1536 682V1024H0Z',teal)+P('M0 850L506 632L738 774L1134 660L1536 825V1024H0Z',soft)+R(0,876,1536,148,teal)+
R(118,675,134,349,ink)+R(252,788,120,236,ink)+R(424,601,147,423,ink)+R(965,750,128,274,ink)+R(1093,658,167,366,ink)+R(1310,803,125,221,ink)+
[[118,675,134,349],[252,788,120,236],[424,601,147,423],[965,750,128,274],[1093,658,167,366],[1310,803,125,221]].map(([x,y,w,h],j)=>Array.from({length:Math.floor((h-65)/52)},(_,i)=>Array.from({length:2},(_,k)=>R(x+25+k*46,y+35+i*52,23,21,(i+k+j)%3?light:orange)).join('')).join('')).join('')+
P('M664 1024L768 444L872 1024Z',ink)+P('M715 1024L768 673L821 1024Z',light)+C(768,446,33,orange)+
P('M688 398A93 93 0 0 1 848 398M640 341A166 166 0 0 1 896 341M585 280A239 239 0 0 1 951 280','none',light,19)+
C(135,184,8,light)+C(380,256,6,light)+C(1160,485,6,light)+C(1400,125,9,light)+C(273,380,9,orange);
const f=path.join(root,'fonte/letras/Outfit-700.ttf');
const render=async(w,h,s,out)=>{const png=new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>',{font:{fontFiles:[f],loadSystemFonts:false,defaultFontFamily:'Outfit'}}).render().asPng();await sharp(png).webp({quality:90}).toFile(out)};
(async()=>{await render(1536,1024,hero,path.join(root,'herois/flat-design.webp'));
const b=R(0,0,960,600,light);
const step1=b+T(50,73,'01 / A COR TEM FUNÇÃO',37)+R(50,150,273,340,teal)+R(344,150,273,340,ink)+R(638,150,272,340,orange)+T(74,210,'Ação',42,light)+T(370,210,'Informação',37,light)+T(665,210,'Destaque',37);
const step2=b+T(50,73,'02 / GEOMETRIA SEM VOLUME',37)+C(228,316,123,orange)+P('M384 478L500 165L616 478Z',teal)+P('M708 434V191H910V434Z',ink);
const step3=b+T(50,73,'03 / 100 UNIDADES DE DADO',37)+Array.from({length:100},(_,i)=>R(50+(i%20)*43,150+Math.floor(i/20)*61,37,52,i<38?teal:i<59?ink:i<73?orange:soft)).join('')+T(50,540,'38% + 21% + 14% + 27% = 100%',37);
for (const [i,s] of [step1,step2,step3].entries())await render(960,600,s,path.join(root,'fonte/passos/flat-color-'+i+'.webp'));
await sharp(path.join(root,'herois/flat-design.webp')).resize(960,600,{fit:'contain',background:ink}).webp({quality:88}).toFile(path.join(root,'fonte/passos/flat-color-3.webp'));})();
