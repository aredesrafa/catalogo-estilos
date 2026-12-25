# Etapas "Como se constrói" e imagens das pranchas. Uso: python3 -I passos-deco-nouveau.py deco3d/ nouv/ ../fonte/
import sys,numpy as np
from PIL import Image
D,N,F=[a+'/' for a in sys.argv[1:4]];o=lambda p,m='RGB':Image.open(p).convert(m)
def sal(im,n):im.resize((1200,750),Image.LANCZOS).save(F+'passos/'+n+'.webp',quality=86)
hx=lambda s:np.array([[int(c[k:k+2],16) for k in(0,2,4)] for c in s.split()],'f4')
i=np.array(o(D+'ids.png'))[...,0]//20;m=np.array(o(D+'metal.png','L')).astype('f4')[...,None]/255
cx=(0,420,2000,1670)
eixo=np.ones(i.shape+(3,),'f4')*np.array([240,211,160]);l=m*1;eixo=eixo*(1-l)+np.array([28,15,11])*l;meio=eixo.copy();meio[:,1000:]=meio[:,1000:]*.28+np.array([240,211,160])*.72;meio[:,995:1005]=[14,106,85]
sal(Image.fromarray(meio.astype('u1')).crop(cx),'deco-0')
c=hx('1c0f0b 7a2318 dd9438 f0d3a0 4a2618')[np.clip(i,0,4)];sal(Image.fromarray((c*(1-m)+np.array([207,200,184])*m).astype('u1')).crop(cx),'deco-1')
sal(o(D+'porta-cor.png').crop(cx),'deco-2');sal(o(D+'folhas.png').crop((150,576,750,951)),'deco-3');sal(o(D+'hero.png').crop((0,32,1536,992)),'deco-4')
j=np.array(o(N+'ids.png'))[...,0]//8;h=np.array(o(N+'chumbo.png','L')).astype('f4')[...,None]/255;q=(1160,40,3072,1235)
b=np.ones(j.shape+(3,),'f4')*np.array([223,230,210]);T=np.array([23,48,44]);sal(Image.fromarray((b*(1-h)+T*h).astype('u1')).crop(q),'nouveau-0')
P=hx('12302f 184542 1f5a55 3d857a a9c9ae f3dfa2 e6c06e 6d7a33 4f7a3c 8fa850 8d76b8 c9b8dd 5e4a94 e0a030 b2532a 17474a 2a6d6c 6fb0a0 f0cf80')[np.clip(j,0,18)];sal(Image.fromarray((P*(1-h)+T*h).astype('u1')).crop(q),'nouveau-1')
sal(o(N+'vidro.png').crop(q),'nouveau-2')
v=np.array(o(N+'vidro.png')).astype('f4');li=np.array(o(N+'linha.png','RGBA')).astype('f4');a=li[...,3:]/255;sal(Image.fromarray((v*.42*(1-a)+li[...,:3]*a).astype('u1')).crop(q),'nouveau-3');sal(o(N+'vitral.png').crop(q),'nouveau-4')
o(D+'folhas.png').crop((0,30,900,1155)).resize((800,1000),Image.LANCZOS).save(F+'fotos/deco.jpg',quality=84)
o(N+'vitral.png').crop((1434,0,3072,2048)).resize((800,1000),Image.LANCZOS).save(F+'fotos/nouveau.jpg',quality=84)
