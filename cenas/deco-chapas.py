# Chapas de madeira que se repetem sem emenda, para o fundo dos painéis. Uso: python3 -I deco-chapas.py pasta_saida/
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G,map_coordinates as mc
O=sys.argv[1]+'/';rng=np.random.default_rng(3);S=1024;yy,xx=np.mgrid[0:S,0:S].astype('f4');T=2*np.pi/S
def ru(a,b):
    r=G(rng.standard_normal((S,S)),(b,a),mode='wrap');return (r-r.mean())/r.std()
am=lambda t,u,v:mc(t,[np.mod(v,S),np.mod(u,S)],order=1,mode='wrap')
hx=lambda h:(np.array([int(h[i:i+2],16) for i in(0,2,4)])/255)**2.2
mix=lambda a,b,t:a+(b-a)*np.clip(t,0,1)[...,None]
def veio():
    o=ru(22,130);f=ru(1.2,70);w=am(o,xx,yy);return np.sin(xx*T*11+w*3.0),am(f,xx+w*16,yy)
def sal(n,A,q=78):Image.fromarray((np.clip(A,0,1)**(1/2.2)*255).astype('u1')).resize((640,640),Image.LANCZOS).save(O+n,quality=q)
a,f=veio();sal('ebano.webp',mix(hx('120a08'),hx('241511'),.35+.22*f+.14*a))
a,f=veio();sal('mogno.webp',mix(hx('4c1410'),hx('842c1e'),.45+.22*a+.20*f))
a,f=veio();sal('bordo.webp',mix(hx('e2bd84'),hx('f6dfb4'),.55+.16*a+.18*f))
bx,by=ru(16,16),ru(16,16);r=am(ru(7,7),xx+bx*42,yy+by*42);g=am(ru(2.2,2.2),xx+by*30,yy+bx*30);sal('raiz.webp',mix(hx('b0641c'),hx('e8a245'),.52+.24*np.sin(r*5+bx*2)+.15*g))
