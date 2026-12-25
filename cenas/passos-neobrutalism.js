const fs=require('fs'),path=require('path'),{Resvg}=require('@resvg/resvg-js'),sharp=require('sharp');
const dir=path.join(__dirname,'..'),ink='#191919',paper='#fff8eb',violet='#b9a5ff',acid='#e5fc52';
const svg=(w,h,b)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+b+'</svg>';
const R=(x,y,w,h,f,s=ink,sw=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
const P=(d,f,s=ink,sw=7)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
const T=(x,y,v,s=50,f=ink)=>'<text x="'+x+'" y="'+y+'" font-family="Archivo Black" font-size="'+s+'" fill="'+f+'" letter-spacing="-2">'+v+'</text>';
const B=(x,y,w,h,f,d=18)=>R(x+d,y+d,w,h,ink,ink,0)+R(x,y,w,h,f);
const burst=(cx,cy,r)=>Array.from({length:32},(_,i)=>{const a=i*Math.PI/16,rr=i%2?r*.72:r;return (i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}).join('')+'Z';
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+ink+'" stroke-width="8"/>';
const wave='M0 0H90V-86H190V99H290V-155H390V51H490V-62H590V0H670';
const hero=R(0,0,1536,1024,paper,paper,0)+P(burst(760,498,428),violet)+P(burst(760,498,307),acid)+
 '<g transform="translate(414 532) rotate(-9)">'+P(wave,'none',ink,95)+P(wave,'none',paper,69)+P(wave,'none',ink,7)+'</g>'+
 '<g transform="translate(319 212) rotate(-12)">'+B(-92,-80,184,160,acid,16)+T(-53,30,'+',106)+'</g>'+
 '<g transform="translate(1211 724) rotate(13)">'+B(-100,-80,200,160,violet,16)+P('M-48 0H48M0 -48V48M-34 -34L34 34M34 -34L-34 34','none',ink,13)+'</g>'+
 '<g transform="translate(1152 208) rotate(11)">'+C(12,12,110,ink)+C(0,0,110,acid)+T(-74,-8,'105.8',50)+T(-36,45,'FM',44)+'</g>'+
 P('M126 671l70 -70m-21 124l74 -34M1312 370l65 -54m-31 112l82 -16','none',ink,15)+
 T(105,894,'SEM RUÍDO VISUAL.',30)+P('M110 912H416','none',ink,5);
const font=path.join(dir,'fonte/letras/ArchivoBlack-400.ttf');
const render=async(w,h,inside,out)=>{let buf=new Resvg(svg(w,h,inside),{font:{fontFiles:[font],loadSystemFonts:false,defaultFontFamily:'Archivo Black'}}).render().asPng();await sharp(buf).webp({quality:89}).toFile(out)};
(async()=>{
 await render(1536,1024,hero,path.join(dir,'herois/neobrutalism.webp'));
 const start=R(0,0,960,600,paper,paper,0)+T(48,75,'01 / TRÊS TINTAS',35)+R(48,125,272,270,paper)+R(344,125,272,270,violet)+R(640,125,272,270,acid)+T(48,475,'#FFF8EB',25)+T(344,475,'#B9A5FF',25)+T(640,475,'#E5FC52',25);
 const step2=R(0,0,960,600,paper,paper,0)+T(48,75,'02 / PRESSÃO',35)+B(95,170,300,220,violet,24)+R(567,194,300,220,acid)+T(154,296,'NORMAL',35)+T(610,317,'ATIVO',42)+T(95,500,'FACE + SOMBRA',23)+T(567,500,'FACE SOBRE SOMBRA',23);
 const data=[18,21,20,26,31,29,36,42,47,45,58,71,78,84];
 const step3=R(0,0,960,600,paper,paper,0)+T(48,75,'03 / OS DADOS VIRAM TECLAS',35)+data.map((v,i)=>{const x=60+i*57,y=430-v*3.4;return i===9?R(x+9,y+9,43,v*3.4,acid):B(x,y,43,v*3.4,violet,7)}).join('')+R(48,470,865,86,acid)+T(70,525,'AMOSTRA 10',30)+T(735,529,'45',49);
 for(const [i,s] of [start,step2,step3].entries())await render(960,600,s,path.join(dir,'fonte/passos/neo-brutal-'+i+'.webp'));
 await sharp(path.join(dir,'herois/neobrutalism.webp')).resize(960,600,{fit:'contain',background:paper}).webp({quality:89}).toFile(path.join(dir,'fonte/passos/neo-brutal-3.webp'));
})();
