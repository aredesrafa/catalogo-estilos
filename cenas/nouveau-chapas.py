# Chapas de vidro opalescente para os painéis. Uso: python3 -I nouveau-chapas.py pasta_saida/
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,map_coordinates as mc
O=sys.argv[1]+'/';rng=np.random.default_rng(21);S=1024;yy,xx=np.mgrid[0:S,0:S].astype('f4')
def ru(a,b):
    r=G(rng.standard_normal((S,S)),(b,a),mode='wrap');return (r-r.mean())/r.std()
am=lambda t,u,v:mc(t,[np.mod(v,S),np.mod(u,S)],order=1,mode='wrap')
hx=lambda h:(np.array([int(h[i:i+2],16) for i in(0,2,4)])/255)**2.2
s=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))[...,None]
def chapa(n,c0,c1,c2,f=1,q=80):
    nu,fi,gr=ru(26,80),ru(6,70),ru(2.5,2.5);w=am(nu,xx,yy);w2=am(ru(60,60),xx,yy);u,v=xx+w*34,yy+w*30+w2*50
    m1=am(nu,u,v)*.26*f+.46+am(fi,u,v)*.15*f;m2=am(nu,v+200,u)*.22*f+.02
    A=hx(c0)+(hx(c1)-hx(c0))*s(m1);A=A+(hx(c2)-A)*s(m2*1.1);A*=(1+.035*gr)[...,None];Image.fromarray((np.clip(A,0,1)**(1/2.2)*255).astype('u1')).resize((800,800),Image.LANCZOS).save(O+n+'.webp',quality=q)
chapa('claro','c4dcc0','eef2d6','aecfc4',.8);chapa('noite','0d2a33','1f5350','173a55');chapa('lilas','a58dd0','ddd0ee','9aa3dc');chapa('ocre','e2a440','f8dc92','d98a34');chapa('mar','4d9b8c','a9d6b8','4a8fa0');chapa('branco','dfe6d2','fbfaec','cfe0da',.8)
