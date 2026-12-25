# Transforma o desenho da porta em marchetaria: cor, rugosidade e relevo. Uso: python3 -I deco-madeira.py pasta/
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,map_coordinates as mc,distance_transform_edt as D
P=sys.argv[1]+'/';rng=np.random.default_rng(12)
ids=np.array(Image.open(P+'ids.png').convert('RGB'))[...,0]//20;ids=np.clip(ids,0,4)
ang=np.radians(np.array(Image.open(P+'dir.png').convert('RGB'))[...,0].astype('f4'))
met=np.array(Image.open(P+'metal.png').convert('L')).astype('f4')/255
H,W=ids.shape;yy,xx=np.mgrid[0:H,0:W].astype('f4')
S=1024
def ruido(sx,sy):
    a=G(rng.standard_normal((S,S)),(sy,sx),mode='wrap');return (a-a.mean())/a.std()
def amostra(t,u,v):return mc(t,[np.mod(v,S),np.mod(u,S)],order=1,mode='wrap')
def veio(u,v,semente):# u ao longo do veio, v através
    o=ruido(120,18);f=ruido(60,1.1);p=ruido(26,.7);w=amostra(o,u*.7,v*.7)
    anel=np.sin(v*.035+w*3.2+semente);return anel,amostra(f,u,v+w*14),amostra(p,u*1.6,v*1.6)
u=xx*np.cos(ang)+yy*np.sin(ang);v=-xx*np.sin(ang)+yy*np.cos(ang)
an,fi,po=veio(u,v,.7)
# raiz: nós e redemoinhos
b1,b2=ruido(16,16),ruido(16,16);bx,by=amostra(b1,xx*.8,yy*.8),amostra(b2,xx*.8,yy*.8)
fino=ruido(2.2,2.2);raiz=amostra(ruido(7,7),xx+bx*42,yy+by*42);risco=np.sin(raiz*5+bx*2);gr=amostra(fino,xx+by*30,yy+bx*30)
def cor(h):return (np.array([int(h[i:i+2],16) for i in (0,2,4)])/255)**2.2
mix=lambda a,b,t:a+(b-a)*np.clip(t,0,1)[...,None]
M=[mix(cor('140b09'),cor('2c1a14'),.35+.22*fi+.12*an),
   mix(cor('571410'),cor('9a3322'),.45+.24*an+.20*fi-.10*po),
   mix(cor('a85a17'),cor('eba645'),.52+.26*risco+.17*gr),
   mix(cor('cf9f5c'),cor('f3d59e'),.55+.16*an+.20*fi),
   mix(cor('2f150d'),cor('6b3a22'),.42+.34*an+.18*fi)]
A=np.zeros((H,W,3),'f4')
for i in range(5):A[ids==i]=M[i][ids==i]
# cada peça de madeira tem um tom próprio, e uma junta escura de cola
from scipy.ndimage import label
borda=np.zeros((H,W),bool);borda[:,1:]|=ids[:,1:]!=ids[:,:-1];borda[1:]|=ids[1:]!=ids[:-1]
tot=0
for i in range(5):
    l,n=label((ids==i)&(met<.5));t=1+rng.normal(0,.10,n+1);t[0]=1;A*=np.where(l>0,t[l],1)[...,None];tot+=n
esc=W/2000;d=D(met<.5)/esc;A*=(1-.42*np.exp(-d/3.2))[...,None]
met2=met[...,None];risc=ruido(40,.6);A=A*(1-met2)+(cor('dcd8cc')*(1+.05*amostra(risc,yy,xx))[...,None])*met2
Image.fromarray((np.clip(A,0,1)**(1/2.2)*255).astype('u1')).save(P+'porta-cor.png')
ru=np.where(met>.5,.26,.20+.03*fi);Image.fromarray((np.clip(ru,0,1)*255).astype('u1')).save(P+'porta-rug.png')
Image.fromarray((np.clip(met,0,1)*255).astype('u1')).save(P+'porta-met.png')
dm=D(met>.5);rel=np.clip(dm/6,0,1)*.75+.02*fi*(met<.5);Image.fromarray((np.clip(rel+.1,0,1)*65535).astype('u2')).save(P+'porta-rel.png');print('peças',tot)
