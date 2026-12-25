"""Campo de alturas contínuo original; render Lambertiano e oclusão aproximada.
O hero não representa um rádio físico. É um estudo matemático de emboss/deboss.
Requer numpy + scipy + Pillow (apenas para regeneração da imagem)."""
import numpy as np
from scipy.ndimage import gaussian_filter,shift
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
D=Path(__file__).resolve().parents[1]
W,H=1536,1024
y,x=np.mgrid[0:H,0:W].astype(np.float32)
def ease(z):
 z=np.clip(z,0,1); return z*z*(3-2*z)
def disk(cx,cy,r,feather):
 return ease((r-np.hypot(x-cx,y-cy))/feather+.5)
def rr(cx,cy,a,b,r,f):
 qx=np.abs(x-cx)-(a-r);qy=np.abs(y-cy)-(b-r)
 sd=np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-r
 return ease(-sd/f+.5)
r=np.hypot(x-768,y-505)
outline=rr(768,512,594,367,95,62)
ring=np.exp(-((r-234)/28)**6)*outline
core=disk(768,505,175,52)*outline
z0=17*outline-22*ring+30*core
# A escultura de onda é formada por sete traços com pequenas diferenças de amplitude.
wave=np.zeros_like(z0)
for i,h in enumerate([72,121,184,250,184,121,72]):
 wave+=rr(768+(i-3)*39,505,11,h/2,11,15)
z=z0+13*wave*core
base=np.array([220,227,235],np.float32)
def render(Z,ang=45):
 gy,gx=np.gradient(Z)
 a=np.deg2rad(ang);L=np.array([-np.cos(a)*.65,-np.sin(a)*.65,.76])
 n=np.sqrt(1+gx*gx+gy*gy); diff=(-gx*L[0]-gy*L[1]+L[2])/n
 blur=gaussian_filter(Z,17)
 ao=np.maximum(0,blur-Z)*.68
 cast=np.maximum(0,shift(blur,(np.sin(a)*15,np.cos(a)*15),order=1,mode='nearest')-Z)*.48
 value=np.clip((diff-L[2])*75-ao-cast,-65,35)
 rgb=np.clip(base[None,None,:]+value[:,:,None]*np.array([1.05,.91,.75]),0,255).astype('uint8')
 return Image.fromarray(rgb)
im=render(z)
im.save(D/'herois/neumorphism.webp',quality=92,method=6)
font=ImageFont.truetype(str(D/'fonte/letras/InterTight-600.ttf'),40)
small=ImageFont.truetype(str(D/'fonte/letras/InterTight-400.ttf'),24)
def step(z,title,subtitle,i):
 a=render(z).resize((960,640),Image.Resampling.LANCZOS)
 d=ImageDraw.Draw(a);d.rounded_rectangle((24,28,936,112),radius=14,fill='#dce3eb')
 d.text((43,35),title,font=font,fill='#21354e');d.text((43,80),subtitle,font=small,fill='#344962')
 a.save(D/f'fonte/passos/neumorphic-{i}.webp',quality=88)
step(17*outline,'01 / Uma superfície','Mesma cor base, plano contínuo',0)
step(z0,'02 / Escavar e elevar','O sinal nasce da depressão e do ressalto',1)
step(z,'03 / Uma única luz','Normais calculadas a partir das alturas',2)
im.resize((960,640),Image.Resampling.LANCZOS).save(D/'fonte/passos/neumorphic-3.webp',quality=89)
