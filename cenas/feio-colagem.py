# Colagem do Anti-Design: recortes, cópias em 1 bit e risco de marcador. Uso: python3 feio-colagem.py saida.png
import sys,math,random
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import numpy as np
def corta(im):return im.crop(im.getbbox())
boca=Image.open('boca.png').convert('RGBA');a=np.array(boca)
# sobra de tecla preta fora do lábio
h,w=a.shape[:2];yy,xx=np.mgrid[:h,:w];esc=(a[...,:3].astype(int).max(2)-a[...,:3].astype(int).min(2)<70)&(a[...,0]<190)&(yy<h*.21);a[esc]=0;boca=corta(Image.fromarray(a));ovo=corta(Image.open('ovo.png').convert('RGBA'))
AZ,LI,MA,AM,PR,BR=(0,0,255),(61,255,0),(255,0,200),(255,242,0),(0,0,0),(255,255,255)
def umbit(im,larg,k,cor,esticax=1,limiar=0):
    s=im.resize((larg,max(1,round(larg/esticax*im.height/im.width))),Image.LANCZOS);g=Image.new('RGB',s.size,(255,255,255));g.paste(s,(0,0),s);l=g.convert('L').point(lambda v:max(0,min(255,(v-90)*1.7+limiar)))
    d=np.array(l.convert('1'));al=np.array(s)[...,3]>128;o=np.zeros((*d.shape,4),'u1');o[(~d)&al]=(*cor,255);return Image.fromarray(o).resize((s.width*k,s.height*k),Image.NEAREST)
def adesivo(im,e=9,cor=BR):
    p=Image.new('RGBA',(im.width+6*e,im.height+6*e),(0,)*4);p.paste(im,(3*e,3*e),im);al=p.split()[3].point(lambda v:255*(v>40)).filter(ImageFilter.MaxFilter(2*e+1)).filter(ImageFilter.GaussianBlur(e*.5)).point(lambda v:255 if v>120 else 0).filter(ImageFilter.GaussianBlur(.8))
    f=Image.new('RGBA',p.size,(*cor,255));f.putalpha(al);f.alpha_composite(p);return f
def risco(im,pts,larg,cor,sem=1):
    # marcador chanfrado: carimba um traço inclinado ao longo da curva
    random.seed(sem);k=2;L=Image.new('L',(im.width*k,im.height*k),0);d=ImageDraw.Draw(L);P=[]
    n=len(pts)
    for i in range(n-1):
        p0,p1,p2,p3=pts[max(i-1,0)],pts[i],pts[i+1],pts[min(i+2,n-1)]
        for t in np.linspace(0,1,60,endpoint=False):
            P.append([.5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t*t+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t**3) for c in(0,1)])
    q=larg*k/2;ux,uy=math.cos(-.9)*q,math.sin(-.9)*q
    for (x,y),(X,Y) in zip(P,P[1:]):
        x,y,X,Y=[v*k for v in(x,y,X,Y)];d.polygon([(x-ux,y-uy),(x+ux,y+uy),(X+ux,Y+uy),(X-ux,Y-uy)],fill=255);d.ellipse([x-q*.35,y-q*.35,x+q*.35,y+q*.35],fill=255)
    im.paste(Image.new('RGB',im.size,cor),(0,0),L.resize(im.size,Image.LANCZOS))
if __name__=='__main__':
    H=Image.new('RGB',(1536,1024),AZ);d=ImageDraw.Draw(H)
    # retalho amarelo e xadrez de fundo transparente, o que todo mundo apaga
    d.polygon([(640,0),(1536,0),(1536,610),(705,640)],fill=MA)
    for y in range(0,300,30):
        for x in range(0,540,30):
            if 0<=y<270:d.rectangle([1536-540+x,1024-270+y,1536-540+x+29,1024-270+y+29],fill=BR if (x+y)//30%2 else (204,204,204))
    b=umbit(boca,150,6,PR,1.0,30)
    for i in range(5):H.paste(b.resize((b.width*2//3,b.height*2//3),Image.NEAREST),(560+i*215,-190+i*18),b.resize((b.width*2//3,b.height*2//3),Image.NEAREST))
    larga=umbit(boca,260,6,LI,3.4,20);H.paste(larga,(-250,770),larga)
    risco(H,[(40,470),(230,330),(470,420),(330,610),(200,520),(430,360),(700,300),(860,150),(1010,250),(850,420),(760,250),(1060,90),(1330,60),(1480,190),(1400,330),(1290,220),(1420,90),(1600,60)],64,LI,3)
    e=adesivo(ovo.resize((500,round(500*ovo.height/ovo.width)),Image.LANCZOS),8).rotate(-14,Image.BICUBIC,expand=True);H.paste(e,(1010,-40),e)
    B=boca.resize((860,round(860*boca.height/boca.width)),Image.LANCZOS)
    B=adesivo(B,10).rotate(7,Image.BICUBIC,expand=True);H.paste(B,(610,275),B)
    risco(H,[(560,980),(700,900),(820,985),(960,890),(1080,990),(1220,900),(1330,1000),(1460,915),(1580,1000)],30,AM,5)
    H.save(sys.argv[1])
