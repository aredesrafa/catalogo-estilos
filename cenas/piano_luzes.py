"""Gradua os três passes de luz do piano e grava luz-a/b/c.webp e cena.webp (a soma, para quem não tem WebGL).
Uso: python3 piano_luzes.py <pasta dos passes> <pasta de saída> [lado]"""
import sys,numpy as np
from PIL import Image
E,S=sys.argv[1:3];L=int(sys.argv[3]) if len(sys.argv)>3 else 1280
RAMPAS={ # sombra, meio, luz, brilho: cada passe vira uma luz de cor limpa, sem perder o metal
 'a':[(0,0,0),(132,10,34),(255,70,62),(255,200,140)],
 'b':[(0,0,0),(0,44,120),(0,142,236),(178,240,250)],
 'c':[(0,0,0),(112,34,6),(255,138,28),(255,232,160)]}
# reflexo suave no verniz do tampo: preenche o vão entre as cordas com a cor do refletor mais próximo
REFLEXO={'a':(.34,[(.10,.80,.26),(.62,.66,.14)]),'b':(.46,[(.80,.92,.34),(.42,.98,.16)]),'c':(.34,[(.50,.60,.17),(.98,.66,.16)])}
GANHO={'a':1.15,'b':1.1,'c':1.0}
soma=0
# queda de luz: cada refletor manda numa região, para a cor variar pela cena inteira e não só no metal
Yy,Xx=np.mgrid[0:L,0:L]/L
g=lambda cx,cy,r:np.exp(-((Xx-cx)**2+(Yy-cy)**2)/r**2)
CAMPO={'a':.55+2.0*g(.22,.72,.34)+.5*g(0,.2,.4),'b':.55+5.0*g(.92,.95,.42)+.5*g(.7,.1,.4),'c':.45+3.2*g(.58,.62,.24)+1.6*g(.05,1,.25)}
for k,r in RAMPAS.items():
    im=np.asarray(Image.open(f'{E}/piano-{k}.png').convert('RGB').resize((L,L),Image.LANCZOS)).astype(float)/255
    lin=im**2;y=np.clip((lin@np.array([.35,.45,.20]))*GANHO[k]*CAMPO[k],0,1.6)**.5;y=y/(1+.18*y*y)   # luminância já em escala de tela
    q,ps=REFLEXO[k];v=sum(g(*c) for c in ps);y=y+q*v*(1-np.clip(y*1.3,0,1))
    r=np.array(r)/255.;p=[0,.34,.70,1]
    cor=np.stack([np.interp(y,p,r[:,i]) for i in range(3)],-1)
    o=np.clip(cor*.84+im*.16*cor.max(-1,keepdims=True),0,1)
    Image.fromarray((o*255+.5).astype('uint8')).save(f'{S}/luz-{k}.webp',quality=84,method=6);soma=soma+o**2*{'a':1,'b':1,'c':.8}[k]
f=np.sqrt(1-np.exp(-soma*1.5));Image.fromarray((np.clip(f,0,1)*255).astype('uint8')).resize((1000,1000),Image.LANCZOS).save(f'{S}/cena.webp',quality=80,method=6)
# versão com desfoque de profundidade, para as peças de trabalho: pequena, porque não tem detalhe a guardar
from PIL import ImageFilter
for k in RAMPAS:
    im=Image.open(f'{S}/luz-{k}.webp').convert('RGB').resize((720,720),Image.LANCZOS).filter(ImageFilter.GaussianBlur(4.2))
    im.resize((560,560),Image.LANCZOS).save(f'{S}/suave-{k}.webp',quality=90,method=6)
