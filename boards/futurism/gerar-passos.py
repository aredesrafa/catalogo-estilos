from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math
root=Path(__file__).resolve().parents[2]; d=root/'fonte/passos'; d.mkdir(exist_ok=True)
paper='#f3ead7'; ink='#1d201f'; red='#c8321f'; bronze='#745844'
def font(typ,sz):
    return ImageFont.truetype(str(root/'fonte/letras'/typ),sz)
def start(n,title,desc):
    im=Image.new('RGB',(1200,750),paper); dr=ImageDraw.Draw(im)
    dr.rectangle((0,0,1200,72),fill=ink)
    dr.text((31,18),f'{n}   /   {title.upper()}',font=font('Oswald-700.ttf',33),fill=paper)
    dr.text((1158,34),'OITAVA 105.8',font=font('InterTight-600.ttf',19),anchor='rm',fill=paper)
    dr.line((32,681,1168,681),fill=ink,width=2)
    dr.text((32,705),desc,font=font('InterTight-600.ttf',22),fill=ink)
    return im,dr
def trace(u,t,k):
    lag=(10-k)/10; theta=2*math.pi*(u*1.16+t*.84-lag*.25)
    return 82+u*1036, 580-410*u+math.sin(theta)*(58+80*t)*math.sin(math.pi*u)+lag*(20+76*math.sin(math.pi*u))
def grid(dr):
    for x in range(80,1150,130):dr.line((x,110,x,650),fill='#d7cab2',width=1)
    for y in range(110,651,90):dr.line((80,y,1118,y),fill='#d7cab2',width=1)
im,dr=start('01','VETOR','A composição acompanha uma linha de força ascendente.');grid(dr)
dr.line((82,580,1118,170),fill=bronze,width=3)
pts=[trace(i/100,.34,10) for i in range(101)]
dr.line(pts,fill=red,width=11,joint='curve')
for i in range(0,101,20):
    x,y=pts[i];dr.ellipse((x-8,y-8,x+8,y+8),fill=paper,outline=ink,width=3)
dr.text((90,115),'t0',font=font('Oswald-700.ttf',84),fill=ink);dr.text((1000,85),'t1',font=font('Oswald-700.ttf',84),fill=red)
im.save(d/'futur-0.webp',quality=88)
im,dr=start('02','RASTRO','A mesma trajetória em 11 estados deixa um gesto visível.');grid(dr)
for k in range(11):
    pts=[trace(i/100,.55,k) for i in range(101)]
    color=tuple(round(a+(b-a)*(.15+k*.084)) for a,b in zip((243,234,215),(200,50,31)))
    dr.line(pts,fill=color,width=2+k,joint='curve')
x,y=trace(.55,.55,10);dr.ellipse((x-18,y-18,x+18,y+18),fill=paper,outline=red,width=4);dr.ellipse((x-5,y-5,x+5,y+5),fill=red)
dr.text((83,100),'t = 0,55',font=font('Oswald-700.ttf',49),fill=ink)
im.save(d/'futur-1.webp',quality=88)
im,dr=start('03','PALAVRA','O contraste de escala carrega energia; os rótulos preservam precisão.')
dr.text((65,110),'O SOM',font=font('Oswald-700.ttf',185),fill=ink)
dr.text((65,290),'TEM',font=font('Oswald-700.ttf',177),fill=red)
dr.text((65,455),'PESO.',font=font('Oswald-700.ttf',175),fill=ink)
dr.line((670,115,670,652),fill=ink,width=2)
dr.text((715,140),'105.8',font=font('Oswald-700.ttf',105),fill=red)
dr.text((720,280),'FREQUÊNCIA FM',font=font('InterTight-600.ttf',23),fill=ink)
dr.rectangle((719,349,1120,408),fill=ink)
dr.text((740,363),'OUVIR AGORA',font=font('InterTight-600.ttf',23),fill=paper)
dr.line((1081,390,1104,367),fill=paper,width=3);dr.line((1090,367,1104,367,1104,381),fill=paper,width=3)
dr.text((719,455),'A FORMA ACELERA.',font=font('InterTight-600.ttf',28),fill=ink)
dr.text((719,518),'O CONTROLE FICA.',font=font('InterTight-600.ttf',28),fill=ink)
im.save(d/'futur-2.webp',quality=88)
im=Image.open(root/'herois/futurism.webp').convert('RGB').resize((1200,800)); im=im.crop((0,25,1200,775));im.save(d/'futur-3.webp',quality=87)
