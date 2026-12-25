# Maquete de uma casa de planos que correm uns pelos outros, desenho próprio, com um piano aceso no andar de cima. E três objetos de sarrafo e plano.
# Uso: python3 stijl-casa.py saida.png amostras hero|passo0..3|radio|celular|caixa [escala%]
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
out,sam,modo=sys.argv[1],int(sys.argv[2]),sys.argv[3];esc=int(sys.argv[4]) if len(sys.argv)>4 else 100
from solidos import *
def ciclorama(m,y=16,r=9,z=26):# mesa que sobe em curva: sem linha de horizonte
    pf=[(-60,0)]+[(y-r+r*math.sin(a*pi/48),r-r*math.cos(a*pi/48)) for a in range(25)]+[(y,z)];n=len(pf);v=[(x,a,b) for x in(-70,70) for a,b in pf]
    malha(v,[(i,i+1,n+i+1,n+i) for i in range(n-1)],m,0,liso=True)
casa=modo=='hero' or modo.startswith('passo');et=int(modo[-1]) if modo.startswith('passo') else 9
prepara(1536 if casa else 720,1024 if casa else 720,sam,esc,'e3e7ec',.34 if casa else .6)
W=fosco('branco','f1f0eb',.8,.10,40);G1=fosco('cinza claro','c3c5c6',.8,.10,40);G2=fosco('cinza','85898c',.8,.10,40);G3=fosco('cinza escuro','4a4d50',.8,.1,40)
K=tinta('preto','161616',.4,0,.12);R=tinta('vermelho','d0281c',.45,.02,.15);A=tinta('azul','1f479c',.45,.02,.15);Y=tinta('amarelo','f3c016',.45,.02,.15)
if et<2:R=A=Y=W;G1=G2=G3=W
if casa:
    ciclorama(fosco('mesa','a3a6a8',.92,.05,40))
    q=lambda *a,**k:caixa(*a,**{'ch':.008,**k})
    # lajes: três planos horizontais que passam das paredes
    q(-3.3,3.0,-2.0,2.3,0,.10,G2);q(-2.94,2.3,-2.35,2.06,2.0,2.12,W);q(-2.4,3.5,-1.9,2.5,4.02,4.14,W);q(1.2,3.9,-2.6,-.9,1.97,2.105,G1)
    # paredes: cada plano é mais alto ou mais largo do que precisa
    q(-3.0,-2.88,-1.2,2.0,.1,4.6,W);q(-2.88,-.9,-1.55,-1.43,.1,2.0,G1);q(.55,2.1,-1.72,-1.60,.1,2.9,W);q(2.55,2.67,-1.2,2.2,.1,4.02,G2);q(-3.0,2.6,2.0,2.12,.1,4.02,W)
    q(-1.9,-.55,-2.42,-2.30,1.55,2.85,W);q(1.7,3.9,-2.68,-2.56,2.0,2.75,G1);q(-.6,.4,.3,.42,4.14,4.75,G2);q(.55,.67,-1.6,.2,.1,2.0,G3)
    q(-2.0,-1.88,-1.9,-.2,2.12,4.02,G3) if et!=9 or True else 0
    if et>=1:
        # linhas: montantes e vigas que não param no encontro
        s=.045
        for x,y,z0,z1,m in((-2.35,-2.2,0,4.3,K),(3.3,-2.45,0,4.5,Y),(1.15,-1.86,2.1,4.4,K),(-.55,-1.86,2.1,4.02,K),(2.2,-1.86,2.1,4.02,K),(-3.12,-1.3,0,5.1,R)):q(x-s,x+s,y-s,y+s,z0,z1,m)
        for x0,x1,y,z,m in((-2.7,3.75,-1.92,3.94,K),(1.0,4.3,-2.62,3.05,K),(1.0,4.1,-2.62,2.9,K),(-2.8,.9,-2.28,1.9,A)):q(x0,x1,y-s,y+s,z-s,z+s,m)
        for x,y0,y1,z,m in((3.42,-3.0,1.2,4.24,R),(-2.62,-2.9,.6,2.2,K)):q(x-s,x+s,y0,y1,z-s,z+s,m)
        q(-1.88,-1.0,-1.62,-1.56,.1,2.0,A);q(2.7,2.76,-.9,.3,.1,2.0,R);q(-.55,.53,-1.70,-1.66,.1,.7,Y)
    if et>=3:
        # dentro: parede ao fundo, piano de planos, luz
        fundo=luz_mat('luz','ffd9a0',1.);q(-1.8,2.5,1.5,1.56,2.12,4.02,W);q(.9,1.02,.0,1.5,2.12,4.02,R,ch=.004)
        q(-.9,.2,.15,.75,2.42,2.58,K);q(-.9,.2,.70,.78,2.12,3.15,K);q(-.88,.18,.05,.15,2.55,2.60,W);q(-.8,-.72,.1,.18,2.12,2.42,K);q(.02,.10,.1,.18,2.12,2.42,K);q(-.55,-.15,-.55,-.25,2.12,2.36,Y)
        for p,f in(((-.3,.4,3.9),46),((1.7,.2,3.9),30),((-2.45,.2,3.9),16),((-.2,-.2,1.9),24)):
            l=area(p,(p[0],p[1],0),.6,f,'ffcf8f')
        vid=bpy.data.materials.new('vidro');vid.use_nodes=True;b=vid.node_tree.nodes['Principled BSDF'];b.inputs['Transmission Weight'].default_value=1;b.inputs['Roughness'].default_value=.02;b.inputs['IOR'].default_value=1.12
        q(-1.88,2.5,-1.88,-1.87,2.12,3.92,vid,ch=0)
    area((-7,-9,9),(0,0,1.5),4,1250 if et>=3 else 2000,'f2f4f8');area((9,-3,4),(0,0,2),5,130 if et>=3 else 260,'dfe6f0')
    camera((-8.6,-16.5,6.2),(-1.15,0,2.05),48,-.065,0)
else:
    ciclorama(fosco('mesa','d4d5d4',.92,.05,40),12,7);q=lambda *a,**k:caixa(*a,**{'ch':.01,**k});s=.06
    def sar(p,e,a,b,m=K,pt=Y):# sarrafo no eixo e, de a até b, com a ponta pintada
        d=[[p[0]-s,p[0]+s],[p[1]-s,p[1]+s],[p[2]-s,p[2]+s]];d[e]=[a,b];q(*d[0],*d[1],*d[2],m)
        for x0,x1 in((a-.012,a),(b,b+.012)):
            d[e]=[x0,x1];q(*d[0],*d[1],*d[2],pt,ch=.002)
    if modo=='radio':
        q(-1.3,1.05,-.25,-.15,.35,1.75,A);q(-.2,1.45,-.42,-.32,.15,1.15,W);q(-1.05,-.45,-.40,-.30,.95,1.50,R);q(-1.0,1.3,-.15,.45,.62,.70,G2)
        sar((-1.12,.02,0),2,0,1.35);sar((1.22,.02,0),2,0,2.75);sar((0,.16,.50),0,-1.5,1.6);sar((1.10,0,.62),1,-.7,.8)
        for i in range(4):q(.05,1.2,-.48,-.42,.35+i*.19,.42+i*.19,K,ch=.004)
    if modo=='celular':
        q(-.62,.62,.0,.10,.25,2.55,K);q(-.52,.52,-.07,.0,.35,2.45,W);q(-.52,.05,-.11,-.07,1.45,2.45,R,ch=.004);q(.12,.52,-.11,-.07,.35,.95,A,ch=.004);q(-.52,-.2,-.11,-.07,.35,.62,Y,ch=.004);q(-.52,.52,-.13,-.07,1.36,1.42,K,ch=.002);q(.055,.115,-.13,-.07,.35,2.45,K,ch=.002)
        sar((-.35,.22,0),2,0,1.5);sar((.0,.10+.24,.18),0,-1.1,1.1);sar((.45,0,.31),1,-.7,.9)
    if modo=='caixa':
        q(-.85,.75,-.45,-.35,.3,2.5,W);q(-1.0,.35,-.62,-.52,.5,1.55,G3);q(-.15,.95,-.62,-.52,1.75,2.3,R);q(.75,.85,-.6,.7,.15,2.2,A);q(-.7,-.1,-.70,-.62,.72,1.32,K)
        q(-.85,.75,-.35,.6,.42,.5,G2);sar((-.95,-.2,0),2,0,2.8);sar((.95,.1,0),2,0,1.2);sar((0,-.05,.28),0,-1.4,1.4)
    area((-5,-6,8),(0,0,.8),2.2,1000,'fffaf2');area((7,-3,4),(0,0,1),4,120,'c8d6ee');camera((-4.6,-9.4,4.2),(.05,0,1.28),84)
foto(out)
