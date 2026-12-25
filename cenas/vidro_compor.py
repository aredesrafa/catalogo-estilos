# Vidro calculado sobre a foto: desfoque, saturação, tinta, borda e ruído. Uso: python3 vidro_compor.py foto.png saida/
import sys,json,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,map_coordinates
O=sys.argv[2];im=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)/255;H,W=im.shape[:2];K=W/800
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);srg=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
luma=lambda a:(a*np.array([.2126,.7152,.0722],np.float32)).sum(-1,keepdims=True)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)/K
def sdf(x,y,w,h,r):
    qx=np.abs(xx-x-w/2)-w/2+r;qy=np.abs(yy-y-h/2)-h/2+r
    return np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-r
PEC=[(36,556,728,404,46),(36,72,60,60,30),(704,72,60,60,30)]
def ruido(s=5):return np.random.default_rng(s).normal(size=(H,W,1)).astype(np.float32)
def vidro(foto,etapa=9,solido=False,sig=32,tinta=.52):
    out=foto.copy();L=lin(foto);bl=np.stack([G(L[...,i],sig*K,mode='nearest') for i in range(3)],-1);bl=srg(bl)
    leve=np.stack([G(L[...,i],2.2*K,mode='nearest') for i in range(3)],-1);leve=srg(leve)
    for n,p in enumerate(PEC):
        d=sdf(*p)[...,None];m=np.clip(.5-d*K,0,1)
        if etapa>=4 and not solido:
            s=np.clip(1-G((d[...,0]<0).astype(np.float32),(16*K,16*K)),0,1)[...,None];sb=np.roll(1-s,int(9*K),0);out=out*(1-.42*sb*(d>0))
        if solido:g=np.ones_like(out)*np.array([.110,.122,.140],np.float32)
        else:
            g=bl
            if etapa>=2:g=np.clip(luma(g)+(g-luma(g))*1.55,0,1)                         # saturação
            if etapa>=3:
                t=np.array([.055,.068,.085],np.float32);a=tinta;Y=luma(g);g=g*(np.minimum(Y,.62)/np.maximum(Y,1e-3))**.8;g=g*(1-a)+t*a+(.055 if n else .016)  # limita o claro e tinge
            if etapa>=4:
                gy,gx=np.gradient(d[...,0]);k=np.hypot(gx,gy)+1e-6;nx,ny=(gx/k),(gy/k)
                e=np.clip(1+d[...,0]/11,0,1)**2.2                                       # a beirada curva puxa a imagem de fora
                px,py=(xx+nx*e*30)*K,(yy+ny*e*30)*K;rf=np.stack([map_coordinates(leve[...,i],[py,px],order=1,mode='nearest') for i in range(3)],-1)
                g=g*(1-e[...,None]*.55)+rf*.85*e[...,None]*.55
                fio=np.exp(-((d+1.0)/.75)**2);lz=np.clip(-ny*.75-nx*.45,0,1)[...,None]*.62+np.clip(ny*.6+nx*.5,0,1)[...,None]*.26+.07
                viva=srg(np.stack([G(L[...,i],14*K) for i in range(3)],-1))
                g=g+fio*lz*(.62+.9*viva);g=g+np.clip(1-(yy-p[1])/150,0,1)[...,None]*.022
                g=g+ruido()*.011
        out=out*(1-m)+g*m
    return np.clip(out,0,1)
def salva(a,n,w=1200,q=86):
    i=Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8')).resize((w,w*5//4),Image.LANCZOS);i.save(O+'/'+n,quality=q,**({'optimize':True,'progressive':True} if n.endswith('jpg') else {'method':6}))
if __name__=='__main__':
    foto=np.clip(im+ruido(2)*.006,0,1);salva(foto,'vidro-0.jpg',q=84)
    for e in (1,2,3,4):salva(vidro(foto,e),f'vidro-{e}.jpg')
    salva(vidro(foto,solido=True),'vidro-solido.jpg',q=84)
