# Contraste do texto branco sobre a receita de vidro do board, simulando backdrop-filter pixel a pixel. Uso: python3 contraste.py foto.png
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
f=np.asarray(Image.open(sys.argv[1]).convert('RGB').resize((400,500),Image.LANCZOS)).astype(float)/255
rg=np.random.default_rng(3).normal(size=(500,400));n=G(rg,16);dia=np.clip(.84+.10*(n/n.std())[...,None]+np.array([-.02,0,.03]),.5,1)
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);Y=lambda c:(lin(c)*np.array([.2126,.7152,.0722])).sum(-1)
M=np.array([[.213,.715,.072]]*3)
def vidro(a,blur=26,sat=1.6,bri=.8,al=.52,cor=(16,21,27)):
    b=np.stack([G(a[...,i],blur,mode='mirror') for i in range(3)],-1);lu=(b@M.T);b=np.clip(lu+(b-lu)*sat,0,1)*bri;return b*(1-al)+np.array(cor)/255*al
def pior(a,o=.86):
    a=a[270:470,20:380];t=a*(1-o)+o;return round(float(np.percentile((Y(t)+.05)/(Y(a)+.05),.5)),1)
for nome,a in(('noite',f),('claro',dia)):
    for m,p in(('sem painel',a),('só desfoque',vidro(a,sat=1,bri=1,al=0)),('desfoque + tinta .25',vidro(a,bri=1,al=.25)),('board',vidro(a)),('sólido',np.ones_like(a)*np.array([27,34,42])/255)):print(nome,m,'principal',pior(p,1),'apoio',pior(p))
