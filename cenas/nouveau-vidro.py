# Vidro opalescente e chumbo a partir do desenho. Uso: python3 -I nouveau-vidro.py pasta/ ; sai vitral.png (aceso), vidro.png (só a cor do vidro, sem luz) e linha.png (chumbo com transparência)
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,label,map_coordinates as mc,distance_transform_edt as D,binary_dilation as BD
P=sys.argv[1]+'/';rng=np.random.default_rng(5)
ids=np.array(Image.open(P+'ids.png').convert('RGB'))[...,0]//8;ch=np.array(Image.open(P+'chumbo.png').convert('L')).astype('f4')/255;pin=np.array(Image.open(P+'pintura.png').convert('L')).astype('f4')/255
H,W=ids.shape;yy,xx=np.mgrid[0:H,0:W].astype('f4')
# cada vidro mistura duas ou três cores, como chapa opalescente
C={0:'0b2430 1c4a5e 123a3a',1:'11373a 2a6b62 1a4a5c',2:'175049 3a8a74 23626b',3:'2f7f70 7dbb9c 3f8f94',4:'9cc7a4 e2ecc4 6fae9c',5:'f3d688 fff3c4 e8a94c',6:'e2b45a f7e0a0 c98a34',7:'5a6a22 a3a94a 38501f',8:'2f6a34 7ba04a 1d4a2c',9:'7ba23c c9d27a 4c7f36',10:'7a5cb0 b9a2dd 5a72b8',11:'b9a2dc f1e4f4 8f8fd6',12:'44308a 8560be 2d4a92',13:'e08a1c ffd05c b8501c',14:'a8401e e08040 7a2618',15:'0f3f4a 2a7476 143052',16:'1d5f66 4fa39a 1f4f74',17:'4c9c92 b6dcc0 3f86a0',18:'e6a94a ffe6a0 a9b86a'}
hx=lambda h:(np.array([int(h[i:i+2],16) for i in(0,2,4)])/255)**2.2
S=1024
def ruido(a,b):
    r=G(rng.standard_normal((S,S)),(b,a),mode='wrap');return ((r-r.mean())/r.std()).astype('f4')
def am(t,u,v):return mc(t,[np.mod(v,S),np.mod(u,S)],order=1,mode='wrap')
lab=np.zeros((H,W),'i4');n=0
for k in np.unique(ids):
    l,m=label((ids==k)&(ch<.45));lab[l>0]=l[l>0]+n;n+=m
# estende o rótulo por baixo do chumbo
i=D(lab==0,return_distances=False,return_indices=True);lab=lab[i[0],i[1]];idk=ids[i[0],i[1]]
kd=np.zeros(n+1,'i4');kd[lab.ravel()]=idk.ravel()
rg=lambda a,b:rng.uniform(a,b,n+1).astype('f4')
an=rg(-.5,.5);an[np.isin(kd,[10,11,12,7,8,9,13])]+=np.pi/2*0.86;du,dv=rg(0,S),rg(0,S);tom=rg(.82,1.2);mist=rg(-.35,.35);esc=rg(.7,1.15)
a,e=an[lab],esc[lab];u=(xx*np.cos(a)+yy*np.sin(a))*e+du[lab];v=(-xx*np.sin(a)+yy*np.cos(a))*e+dv[lab]
nu,fio,gr,ond=ruido(70,20),ruido(60,5),ruido(3,3),ruido(16,16)
w=am(nu,u*.6,v*.6);m1=am(nu,u+w*30,v+w*22+300)*.34+.42+mist[lab]+am(fio,u+w*18,v+w*26)*.17;m2=am(ond,u*.7+w*40,v*.7)*.30-.12+am(nu,v,u)*.12
c0,c1,c2=[np.array([hx(C[k].split()[j]) for k in range(19)],'f4') for j in range(3)]
s=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))[...,None]
cor=c0[idk]+(c1[idk]-c0[idk])*s(m1);cor=cor+(c2[idk]-cor)*s(m2*.85-.04);cor*=(tom[lab]*(1+.05*am(gr,u,v)))[...,None]
# sementes: bolhas miúdas
b=am(ruido(1.6,1.6),xx,yy);cor*=(1+.22*np.clip(b-2.7,0,1))[...,None]
cor*=(1-.72*G(pin,.7)*np.clip(.8+.2*am(gr,xx,yy),0,1))[...,None]
np.save(P+'cor.npy',cor.astype('f2'))
Image.fromarray((np.clip(cor*1.05,0,1)**(1/2.2)*255).astype('u1')).save(P+'vidro.png')
# superfície martelada: brilho leve de frente
h=am(ond,xx*1.3,yy*1.3)*1.2+am(ruido(6,6),xx,yy)*.35;gy,gx=np.gradient(G(h,1.2));esp=np.clip(-(gx*.6+gy*.8)*9,0,1)**2
# luz por trás: a lua acende, a borda cai; o vidro espalha um pouco
lx,ly=(1130*2,352*2) if W>2000 else (W/2,H*.44);r=np.hypot(xx-lx,yy-ly)/W;L=.62+1.05*np.exp(-(r/.17)**2)+.55*np.exp(-(r/.42)**2);L*=1-.30*np.clip((yy/H-.72)/.28,0,1);L*=1+.10*am(ruido(120,120),xx*.5,yy*.5)
luz=cor*L[...,None];d=D(ch<.5);vinh=1-.50*np.exp(-d/5.5)-.10*np.exp(-d/22);luz*=vinh[...,None];luz+=np.array([.55,.68,.80])*(esp*.010)[...,None]
# chumbo: perfil arredondado, luz fria de frente, soldas nas juntas
dc=D(ch>.5);larg=np.maximum(G(dc,3)*1.8,3);per=np.sqrt(np.clip(1-(1-np.clip(dc/7.5,0,1))**2,0,1));gy,gx=np.gradient(G(per*6+am(gr,xx,yy)*.10,1.3));nz=1/np.sqrt(gx**2+gy**2+1);nl=np.clip((-gx*-.45-gy*-.62*-1*-1+nz*.62),0,1)
ref=np.clip((-gx*(-.5)+gy*.0-gy*(-.72)*-1+nz*.5),0,1)**5;lead=hx('1a1f1f')*(.35+.9*nl)[...,None]+np.array([.55,.62,.66])*(ref*.34)[...,None];lead*=(1+.10*am(gr,xx,yy))[...,None]
lead+=G(luz,(9,9,0))*.10
al=np.clip(ch*1.15,0,1)[...,None];im=luz*(1-al)+lead*al
for sg,f in((10,.10),(46,.10),(150,.07)):im+=G(np.clip(luz*(1-al)-.35,0,None),(sg,sg,0))*f
im=im/(1+im*.16)*1.12;out=(np.clip(im,0,1)**(1/2.2)*255+rng.normal(0,1.1,(H,W,1))).clip(0,255).astype('u1')
Image.fromarray(out).save(P+'vitral.png');Image.fromarray(np.dstack([(np.clip(lead,0,1)**(1/2.2)*255).astype('u1'),(al[...,0]*255).astype('u1')])).save(P+'linha.png');print('vidros',n)
