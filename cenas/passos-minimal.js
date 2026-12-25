const sharp=require('sharp'),{Resvg}=require('@resvg/resvg-js'),path=require('path'),dir=path.join(__dirname,'../fonte/passos');
const B='#f6f5f0',I='#161716',A='#2447d3',L='#d5d6cf';
const box=x=>'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600"><rect width="960" height="600" fill="'+B+'"/>'+x+'</svg>';
const line=(x1,y1,x2,y2,c=L)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="1.5"/>';
const tx=(x,y,s,size,c=I,anchor='start')=>'<text x="'+x+'" y="'+y+'" font-family="Inter Tight" font-size="'+size+'" fill="'+c+'" text-anchor="'+anchor+'">'+s+'</text>';
const axis=line(110,385,850,385);
const track=axis+line(110,385,363,385,I)+'<circle cx="363" cy="385" r="11" fill="'+A+'"/>'+tx(110,427,'23h',25,'#686b65')+tx(480,427,'0h',25,'#686b65','middle')+tx(850,427,'1h',25,'#686b65','end');
(async()=>{const a=[box(line(110,70,110,530)+line(850,70,850,530)+axis),box(track),box(tx(110,191,'Horário do programa',24,'#686b65')+tx(104,325,'23:41',124)+track)];for(let i=0;i<a.length;i++)await sharp(new Resvg(a[i],{font:{fontFiles:[path.join(__dirname,'../fonte/letras/InterTight-400.ttf')],loadSystemFonts:false,defaultFontFamily:'Inter Tight'}}).render().asPng()).webp({quality:86}).toFile(path.join(dir,'minimal-'+i+'.webp'));await sharp(path.join(__dirname,'../herois/minimalism.webp')).resize(960,600,{fit:'contain',background:B}).webp({quality:85}).toFile(path.join(dir,'minimal-3.webp'))})();
