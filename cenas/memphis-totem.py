# Totem-rádio de laminado, desenho próprio: base, dois pés que não combinam, caixa forrada, teclado, régua de sintonia, pilha de volume e um disco no alto.
# Uso: python3 memphis-totem.py saida.png amostras modo pasta-das-estampas [escala%]
# modos: hero | passo0..2 | base (player sem as peças móveis) | mdf (o mesmo, sem laminado) | bola | toca | v0..v9 | radio | celular | caixa | mapa (só escreve as posições)
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
out,sam,modo,EST=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4]+'/';esc=int(sys.argv[5]) if len(sys.argv)>5 else 100
from solidos import *
from bpy_extras.object_utils import world_to_camera_view
passo=int(modo[-1]) if modo.startswith('passo') else 9
cena=modo=='hero' or passo<9;objeto=modo in('radio','celular','caixa');mdf=modo=='mdf' or passo==0
W_,H_=(1536,1024) if cena else (720,720) if objeto else (1100,1320)
prepara(W_,H_,sam,esc,'eef0f6',.55)
def liso(n,cor,ru=.32,brilho=.4):# laminado liso ou laca: cor chapada, pele levemente ondulada
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;N=t.nodes.new;L=t.links.new;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*hx(cor),1);b.inputs['Roughness'].default_value=ru;b.inputs['Specular IOR Level'].default_value=brilho
    g=N('ShaderNodeTexCoord');n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=55;n.inputs['Detail'].default_value=3;L(g.outputs['Object'],n.inputs['Vector']);bp=N('ShaderNodeBump');bp.inputs['Strength'].default_value=.035;bp.inputs['Distance'].default_value=.01;L(n.outputs[0],bp.inputs['Height']);L(bp.outputs[0],b.inputs['Normal']);return m
def folha(n,arq,tam):# laminado estampado: a imagem cai em cada face pela posição no mundo, tam = lado do azulejo
    m=liso(n,'ffffff',.34);t=m.node_tree;N=t.nodes.new;L=t.links.new;g=N('ShaderNodeNewGeometry');mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1/tam,)*3;L(g.outputs['Position'],mp.inputs[0]);sp=N('ShaderNodeSeparateXYZ');L(mp.outputs[0],sp.inputs[0]);nm=N('ShaderNodeSeparateXYZ');L(g.outputs['True Normal'],nm.inputs[0])
    im=bpy.data.images.load(os.path.abspath(EST+arq+'.png'));cor=[]
    for a,b in((1,2),(0,2),(0,1)):# faces x, y, z
        c=N('ShaderNodeCombineXYZ');L(sp.outputs[a],c.inputs[0]);L(sp.outputs[b],c.inputs[1]);i=N('ShaderNodeTexImage');i.image=im;i.interpolation='Cubic';L(c.outputs[0],i.inputs[0]);cor.append(i.outputs[0])
    ab=[]
    for k in(0,2):
        q=N('ShaderNodeMath');q.operation='ABSOLUTE';L(nm.outputs[k],q.inputs[0]);w=N('ShaderNodeMath');w.operation='GREATER_THAN';w.inputs[1].default_value=.7;L(q.outputs[0],w.inputs[0]);ab.append(w.outputs[0])
    m1=N('ShaderNodeMix');m1.data_type='RGBA';L(ab[0],m1.inputs[0]);L(cor[1],m1.inputs[6]);L(cor[0],m1.inputs[7]);m2=N('ShaderNodeMix');m2.data_type='RGBA';L(ab[1],m2.inputs[0]);L(m1.outputs[2],m2.inputs[6]);L(cor[2],m2.inputs[7]);L(m2.outputs[2],t.nodes['Principled BSDF'].inputs['Base Color']);return m
def faixas(n,c1,c2,eixo,passo_):# listra pintada em código, na direção do eixo
    m=liso(n,c1);t=m.node_tree;N=t.nodes.new;L=t.links.new;g=N('ShaderNodeNewGeometry');s=N('ShaderNodeSeparateXYZ');L(g.outputs['Position'],s.inputs[0]);q=N('ShaderNodeMath');q.operation='PINGPONG';q.inputs[1].default_value=passo_;L(s.outputs[eixo],q.inputs[0]);w=N('ShaderNodeMath');w.operation='GREATER_THAN';w.inputs[1].default_value=passo_/2;L(q.outputs[0],w.inputs[0]);x=N('ShaderNodeMix');x.data_type='RGBA';x.inputs[6].default_value=(*hx(c1),1);x.inputs[7].default_value=(*hx(c2),1);L(w.outputs[0],x.inputs[0]);L(x.outputs[2],t.nodes['Principled BSDF'].inputs['Base Color']);return m
MDF=fosco('mdf','b99a78',.85,.3,90)
def M(m):return MDF if mdf else m
K=M(liso('preto','17151a'));W=M(liso('branco','f7f3ea'));V=M(liso('vermelho','e5412d'));Y=M(liso('gema','f7c325'));T=M(liso('verde','18a08f'));R=M(liso('rosa','f5a3b5'));A=M(liso('azul','3d78d8'));Li=M(liso('lilas','b7a6ea'))
LK=M(faixas('listra','f7f3ea','17151a',2,.22));LV=M(faixas('listra2','f7c325','17151a',0,.26));LA=M(folha('lasca','lasca',1.5));MA=M(folha('martelo','martelo',1.75));BO=M(folha('boia','boia',1.6));CO=M(folha('contra','contra',1.6));PR=M(folha('prosa','prosa',1.5))
if passo==1:# só as cores lisas
    LK=W;LV=Y;LA=W;MA=W;BO=A;CO=Y;PR=T
FIO=M(liso('fio','3b2a2c',.6))
def cx(x0,x1,y0,y1,z0,z1,frente,topo=None,lado=None):# caixa com um laminado por face e o fio escuro do miolo na quina
    e=.012;o=caixa(x0,x1,y0,y1,z0,z1,FIO,.006);topo=topo or frente;lado=lado or topo
    for v,m in(([(x0+e,y0-.004,z0+e),(x1-e,y0-.004,z0+e),(x1-e,y0-.004,z1-e),(x0+e,y0-.004,z1-e)],frente),([(x0+e,y0+e,z1+.004),(x1-e,y0+e,z1+.004),(x1-e,y1-e,z1+.004),(x0+e,y1-e,z1+.004)],topo),([(x1+.004,y0+e,z0+e),(x1+.004,y1-e,z0+e),(x1+.004,y1-e,z1-e),(x1+.004,y0+e,z1-e)],lado),([(x0-.004,y1-e,z0+e),(x0-.004,y0+e,z0+e),(x0-.004,y0+e,z1-e),(x0-.004,y1-e,z1-e)],lado)):
        malha(v,[(0,1,2,3)],m,0)
def disco(x,z,r,y0,y1,m,arrisca=None):# disco de frente
    o=prisma(arco(0,0,r,0,2*pi*(1-1/160),159),0,y1-y0,m,.02);o.rotation_euler=(pi/2,0,0);o.location=(x,(y0+y1)/2,z);return o
def perfil(pts,y0,y1,m):# contorno no plano xz, com espessura em y
    n=len(pts);return malha([(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts],[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)],m,.012)
def tronco(x,y,z0,z1,r0,r1,m):
    bpy.ops.mesh.primitive_cone_add(vertices=160,radius1=r0,radius2=r1,depth=z1-z0,location=(x,y,(z0+z1)/2));o=bpy.context.object;o.data.materials.append(m)
    b=o.modifiers.new('b','BEVEL');b.width=.015;b.segments=3;b.limit_method='ANGLE';bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40));return o
VX,VY=2.42,-.25;ZV=.47;PASSO=.36
def volume(i):# dez peças que se empilham no mastro
    z0=ZV+i*PASSO;z1=z0+PASSO-.012;k=i%10
    if k==0:cx(VX-.5,VX+.5,VY-.5,VY+.5,z0,z1,V,V,V)
    elif k==1:cilindro(VX,VY,z0,z1,.5,K,.02)
    elif k==2:tronco(VX,VY,z0,z1,.5,.24,Y)
    elif k==3:tronco(VX,VY,z0,z1,.24,.5,T)
    elif k==4:cx(VX-.42,VX+.42,VY-.42,VY+.42,z0,z1,W,W,W)
    elif k==5:cilindro(VX,VY,z0,z1,.54,R,.05)
    elif k==6:tronco(VX,VY,z0,z1,.42,.22,A)
    elif k==7:cx(VX-.3,VX+.3,VY-.3,VY+.3,z0,z1,LV,Y,Y)
    elif k==8:tronco(VX,VY,z0,z1,.2,.46,V)
    elif k==9:o=esfera(VX,VY,z0+.19,.2,K)
ZR=4.98;XR=(-2.42,1.22);YR=-.55
def bola(f):esfera(XR[0]+(XR[1]-XR[0])*f,YR,ZR,.27,V)
def toca():
    disco(-1.05,6.62,.86,-.62,-.30,V);disco(-1.05,6.62,.70,-.66,-.60,V)
def totem():
    cx(-3.0,3.0,-1.25,1.2,0,.45,LA)
    tronco(-1.75,0,.45,1.72,.36,.86,Y)# pé cônico
    perfil([(-.25,.45),(1.45,.45),(1.45,.87),(1.05,.87),(1.05,1.29),(.65,1.29),(.65,1.72),(-.25,1.72)][::-1],-.8,.8,T)# pé em escada
    cx(-2.85,1.68,-1.12,1.12,1.72,1.94,V)
    cx(-2.45,1.28,-1.0,1.0,1.94,4.2,W if modo in('base','mdf') else MA,W,LK)# a caixa: a frente é o laminado da estação
    # teclado: uma prateleira rasa na frente
    cx(-2.45,1.28,-1.86,-1.0,1.94,2.12,K)
    n=14;w=(1.28+2.45-.08)/n
    for i in range(n):
        x=-2.41+i*w;caixa(x+.012,x+w-.012,-1.90,-1.02,2.12,2.21,W,.012)
        if i%7 in(0,1,3,4,5) and i<n-1:caixa(x+w-.075,x+w+.075,-1.62,-1.02,2.21,2.32,K,.012)
    cx(-3.05,1.86,-1.15,1.15,4.2,4.42,R,R,R)
    # régua: haste preta entre dois apoios que não combinam, uma peça para cada estação
    h=cilindro(0,0,-(XR[1]-XR[0]+.5)/2,(XR[1]-XR[0]+.5)/2,.05,K,.004);h.rotation_euler=(0,pi/2,0);h.location=((XR[0]+XR[1])/2,YR,ZR)
    cx(-3.0,-2.55,-.95,.9,4.42,5.55,LK,W,K);perfil([(1.35,4.42),(1.8,4.42),(1.8,5.55),(1.35,5.55),(1.58,4.98)][::-1],-.95,.9,A)
    for f,m in((.14,A),(.39,Y),(.64,T),(.89,K)):
        x=XR[0]+(XR[1]-XR[0])*f;tronco(x,YR,4.42,4.62,.13,.02,m)
    cx(-3.3,2.15,-1.1,1.1,5.55,5.76,Y,Y,Y)
    # no alto: apoio do disco e meia-lua
    cx(-1.45,-.65,-.75,.1,5.76,6.0,K);perfil(arco(1.05,5.76,.82,0,pi,64)[::-1],-.55,-.1,PR);perfil([(1.05,6.58),(1.33,7.06),(.77,7.06)][::-1],-.5,-.15,W)
    cilindro(VX,VY,.45,4.32,.055,K,.004)
def vista(p,alvo,lente,sx=0,sy=0):return camera(p,alvo,lente,sx,sy)
def ciclorama(m,y=15,r=9,z=30):
    pf=[(-70,0)]+[(y-r+r*math.sin(a*pi/48),r-r*math.cos(a*pi/48)) for a in range(25)]+[(y,z)];n=len(pf);v=[(x,a,b) for x in(-80,80) for a,b in pf];malha(v,[(i,i+1,n+i+1,n+i) for i in range(n-1)],m,0,liso=True)
if cena:
    ciclorama(fosco('parede','b9a9ea',.95,.04,40))
    totem()
    if passo==9 or passo==2:bola(.89);toca();[volume(i) for i in range(7)]
    else:bola(.89);toca();[volume(i) for i in range(7)]
    sol((.62,.72,-.62),3.3,1.2,'fff0dc');area((-9,-9,9),(0,0,3),7,650,'dfe4ff')
    vista((-7.6,-24,7.4),(-2.75,0,3.72),62)
elif objeto:
    chao=lambda m:ciclorama(m,12,7)
    if modo=='radio':
        chao(fosco('p','f5a3b5',.95,.04,40));cx(-1.5,1.5,-.6,.6,.62,2.1,CO,K,K);tronco(-1.0,0,0,.62,.42,.2,V);cx(.6,1.35,-.4,.4,0,.62,LK,W,W);disco(-.65,1.36,.5,-.78,-.6,K);disco(-.65,1.36,.17,-.86,-.78,Y);cx(.2,1.25,-.68,-.6,1.55,1.85,W);disco(.45,1.05,.17,-.82,-.6,V);disco(1.0,1.05,.17,-.82,-.6,T);tronco(1.0,.1,2.1,2.4,.3,.1,T);cilindro(1.0,.1,2.4,3.5,.035,K,.003);esfera(1.0,.1,3.55,.16,V)
    if modo=='celular':
        chao(fosco('p','f7c325',.95,.04,40));cx(-1.0,1.0,-.7,.7,0,.3,LA);perfil([(-1.0,.3),(.1,.3),(-.45,1.0)][::-1],-.5,.4,V);cilindro(.62,0,.3,.95,.26,T,.02);cx(-.72,.72,-.16,.04,.86,3.35,K,K,R);cx(-.62,.62,-.2,-.16,.98,3.23,BO,W,W);cx(-.5,.5,-.24,-.2,1.12,1.62,W);disco(0,2.5,.34,-.3,-.2,V)
    if modo=='caixa':
        chao(fosco('p','8fd3c0',.95,.04,40));cx(-.95,.95,-.8,.8,0,.28,K);cx(-.8,.8,-.7,.7,.28,1.5,PR,W,LK);tronco(0,0,1.5,1.85,.75,.3,Y);cx(-.62,.62,-.6,.6,1.85,2.95,R,R,V);disco(0,2.4,.43,-.76,-.6,K);disco(0,2.4,.15,-.86,-.76,W);disco(0,.89,.48,-.86,-.7,K);disco(0,.89,.18,-.96,-.86,V);perfil(arco(0,2.95,.5,0,pi,48)[::-1],-.2,.25,A)
    sol((.62,.72,-.62),3.3,1.2,'fff0dc');area((-9,-9,9),(0,0,1),7,500,'dfe4ff');vista((-3.4,-12,4.6),(0,0,1.62),82)
else:
    # player: câmera de frente, com o objeto deslocado no quadro. As faces da frente ficam retas e dá para pôr a estampa viva por cima
    S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA'
    # altura da câmera acima e à direita do centro: aparecem o topo e o lado direito
    CX,CZ,D=.05,3.72,26.;px,pz=5.2,8.2;l=100.;esq=D-1.0
    c=vista((px,-D,pz),(px,0,pz),l);larg=7.35;c.data.sensor_width=36;c.data.sensor_fit='HORIZONTAL';c.data.lens=36*esq/larg;c.data.shift_x=(CX-px)/larg;c.data.shift_y=(CZ-pz)/larg
    sol((.62,.72,-.62),3.3,1.2,'fff0dc');area((-9,-9,9),(0,0,3),7,650,'dfe4ff')
    if modo in('base','mdf','mapa'):
        totem();ch=malha([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],fosco('chao','f2ece6'),0);ch.is_shadow_catcher=True
    else:# peça móvel: só ela e a sombra que deixa no móvel
        if modo=='bola':ap=[caixa(-3.05,1.86,-1.15,1.15,4.2,4.424,W)]
        elif modo=='toca':ap=[caixa(-3.3,2.15,-1.1,1.1,5.55,5.764,W)]
        else:ap=[caixa(-3.0,3.0,-1.25,1.2,0,.454,W)]
        if modo[0]=='v' :ap.append(malha([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],W,0))
        for o in ap:o.is_shadow_catcher=True
        bola(.89) if modo=='bola' else toca() if modo=='toca' else volume(int(modo[1:]))
        if modo[0]=='v':r=S.render;r.use_border=True;r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=.70,1,.08,.62
if modo=='mapa':
    bpy.context.view_layer.update();f=lambda x,y,z:[round(v*100,3) for v in(lambda p:(p.x,1-p.y))(world_to_camera_view(S,S.camera,Vector((x,y,z))))]
    print('MAPA',{'caixa':[f(-2.45,-1.004,4.2),f(1.28,-1.004,2.12)],'caixa_base':f(0,-1.004,1.94),'bola0':f(XR[0],YR,ZR),'bola1':f(XR[1],YR,ZR),'toca':f(-1.05,-.66,6.62),'toca_r':f(-1.05+.86,-.66,6.62),'v0':f(VX,VY-.5,ZV),'v10':f(VX,VY-.5,ZV+10*PASSO),'prat':[f(-3.3,-1.1,5.76),f(2.15,-1.1,5.55)],'rosa':[f(-3.05,-1.15,4.42),f(1.86,-1.15,4.2)]})
else:foto(out)
