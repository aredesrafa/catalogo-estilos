"""Contraste medido nos quadros reais: fundo desenhado pelo shader contra a cor do texto em HTML, onde há texto.
Uso: python3 contraste_vidro.py prefixo [prefixo...]  (prefixos gravados por foto-vidro.js com "sobra")"""
import sys,numpy as np
from PIL import Image
lin=lambda c:np.where(c<=.03928,c/12.92,((c+.055)/1.055)**2.4)
Y=lambda a:lin(a[...,:3].astype(float)/255)@np.array([.2126,.7152,.0722])
for p in sys.argv[1:]:
    b=np.asarray(Image.open(p+'b.png').convert('RGB'));c=np.asarray(Image.open(p+'c.png').convert('RGBA'))
    yb,yc,a=Y(b),Y(c),c[...,3];r=[]
    for n,m in(('tinta',(a>245)&(yc<.012)),('tinta 2',(a>245)&(yc>=.012)&(yc<.06)&(abs(c[...,2].astype(int)-0x46)<8)),('branco',(a>245)&(yc>.9))):
        if m.sum()<300:continue
        # vizinhança do texto: o pixel do fundo sob o próprio traço
        f=yb[m];t=np.median(yc[m]);k=(np.maximum(f,t)+.05)/(np.minimum(f,t)+.05);r.append(f'{n} {np.percentile(k,1):.1f} (mediana {np.median(k):.1f})')
    print(p.split('/')[-1],' | '.join(r))
