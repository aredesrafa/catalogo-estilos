"""Etapas originais da superfície. Python com Pillow e NumPy, só para regenerar imagens."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
ROOT=Path(__file__).resolve().parent.parent
W,H=960,600
OUT=ROOT/'fonte/passos'
bg=np.array([7,30,39],float)
ys,xs=np.mgrid[0:H,0:W]
x=(xs-W/2)/(H/2); y=(H/2-ys)/(H/2)
t=.34
d=.16+.40*t
def f(x,y):
    return 1.10*np.exp(-((x+d)/.34)**2-((y+.12-.09*t)/.31)**2)+1.14*np.exp(-((x-d)/.34)**2-((y-.19+.10*t)/.29)**2)+.2*(1-t*.72)*np.exp(-((x-.01)/.29)**2-((y+.025)/.19)**2)
def base(x,y):
    grid=np.maximum(np.abs((x*7+.5)%1-.5)<.011,np.abs((y*7+.5)%1-.5)<.011)
    return bg+np.exp(-((y+.24*x+.13)/.31)**2)[...,None]*np.array([0,16,17])+grid[...,None]*np.array([22,44,42])
v=f(x,y)
def save(a,n):
    Image.fromarray(np.clip(a,0,255).astype('uint8'),'RGB').save(OUT/f'liquid-{n}.webp',quality=88)
a=base(x,y)
for cx,cy in [(-d,-.12+.09*t),(d,.19-.10*t)]:
    dist=np.sqrt((x-cx)**2+(y-cy)**2)
    for r in [.13,.23,.33,.43]:
        a=np.where((abs(dist-r)<.005)[...,None],np.array([132,194,174]),a)
    a=np.where((dist<.035)[...,None],np.array([213,247,106]),a)
save(a,0)
a=base(x,y)+np.clip(v,0,1)[...,None]*np.array([18,96,80])
for z in [.20,.32,.41,.57,.76,.95,1.12]:
    a=np.where((abs(v-z)<.009)[...,None],np.array([213,247,106]) if z==.41 else np.array([107,170,161]),a)
save(a,1)
height=np.sqrt(np.maximum(0,v-.41))*.58
dy,dx=np.gradient(height,2/H,2/H)
norm=np.sqrt(dx*dx+dy*dy+1); nx=-dx/norm; ny=dy/norm; nz=1/norm
lens=base(x-nx*(.27+height*.15),y-ny*(.27+height*.15))*1.7
for L, col, p in [(np.array([-.48,.65,1.62]),np.array([157,242,219]),55),(np.array([.62,.55,1.52]),np.array([204,255,66]),30)]:
    L=L/np.linalg.norm(L)
    lens+=np.maximum(0,nx*L[0]+ny*L[1]+nz*L[2])[...,None]**p*col
lens+=(1-nz)[...,None]**2.6*np.array([26,99,86])
lens+=(1-np.clip((v-.412)/.036,0,1))[...,None]*np.array([100,160,105])
save(np.where((v>.41)[...,None],lens,base(x,y)),2)
im=Image.open(ROOT/'herois/liquid-design.webp')
im.resize((W,H),Image.Resampling.LANCZOS).save(OUT/'liquid-3.webp',quality=87)
