# O aparelho do board em três quartos: hero (rascunho) e os três objetos de "Onde ouvir". Uso: python3 aparelho-mesa.py saida.png amostras hero|radio|fone|caixa [escala%]
import sys,math;AR=sys.argv[:];sys.argv=['x','.',AR[2]]
import bpy
import importlib.util as _iu,os as _os;_s=_iu.spec_from_file_location('pecas',_os.path.join(_os.path.dirname(_os.path.abspath(__file__)),'aparelho-pecas.py'));M=_iu.module_from_spec(_s);_s.loader.exec_module(M);globals().update({k:v for k,v in vars(M).items() if not k.startswith('_')})
from mathutils import Vector,Matrix
out,sam,modo=AR[1],int(AR[2]),AR[3];esc=int(AR[4]) if len(AR)>4 else 100;M.sam=sam
OS=lambda:tinta('osso',OSSO,0,.40,.035,50,Coat_Weight=.12)
def glow(cor,f,base=(.02,.01,.005)):
    m=tinta('g',base,0,.4);b=m.node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(*cor,1);b.inputs['Emission Strength'].default_value=f;return m
def furos(x0,y0,x1,y1,z,p=.115,r=.033,dentro=None):
    v=[];f=[];j=0;y=y0
    while y<=y1+1e-6:
        x=x0+(p/2 if j%2 else 0)
        while x<=x1+1e-6:
            if not dentro or dentro(x,y):
                k=len(v);v+=[(x+r*math.cos(a*pi/7),y+r*math.sin(a*pi/7),z) for a in range(14)];f.append(tuple(range(k,k+14)))
            x+=p
        y+=p*.866;j+=1
    me=bpy.data.meshes.new('furos');me.from_pydata(v,[],f);add(me,tinta('furo',(.008,.007,.006),0,.8),1)
    w=[(a+.006,b-.010,z-.001) for a,b,_ in v];me=bpy.data.meshes.new('luz');me.from_pydata(w,[],f);add(me,tinta('fl',(.95,.90,.80),0,.4),1)
def visor(cx,cy,w,h,z,forca,ag=.7):
    m=tinta('m',(.013,.013,.014),0,.30,Coat_Weight=.3);r=.13
    pilha(cx,cy,[(w+.22,h+.22,r+.05,z),(w+.22,h+.22,r+.05,z+.05),(w+.17,h+.17,r+.03,z+.075),(w+.06,h+.06,r,z+.075),(w,h,r-.02,z+.02),(w,h,r-.02,z-.05)],m,False)
    pilha(cx,cy,[(w+.02,h+.02,r-.02,z-.001),(w+.02,h+.02,r-.02,z+.012)],glow((1,.50,.15),forca))
    pr=tinta('t',(.01,.006,.004),0,.6)
    for i in range(21):
        x=cx+(i/20-.5)*(w-.34);pilha(x,cy+h*.04,[(.020 if i%5 else .032,h*(.26 if i%5 else .46),.004,z+.013),(.020 if i%5 else .032,h*(.26 if i%5 else .46),.004,z+.016)],pr)
    pilha(cx+(ag-.5)*(w-.34),cy,[(.04,h*.84,.01,z+.018),(.04,h*.84,.01,z+.028)],glow((1,.07,.004),.75,(.6,.05,.01)))
def knob(cx,cy,R,z,ang=-60):
    k=R/1.2;pr=tinta('saia',PRETO,0,.38,Coat_Weight=.25);t=lambda p:[(a*k,z+b*k) for a,b in p]
    torno(cx,cy,t([(1.20,0),(1.20,.05)]+arco(1.20,.09,.04)),pr)
    torno(cx,cy,t([(1.13,.09),(1.13,.46)]+arco(1.13,.50,.04)),pr,dentes=84,prof=.05*k,faixa=(0,4))
    al=torneado();torno(cx,cy,t([(.985,.48),(.985,.62)]+arco(.985,.68,.05)+[(.90,.68),(.885,.667)]),al,tampa=False);torno(cx,cy,t([(.885,.667),(.4,.660),(.02,.658)]),al)
    a=math.radians(ang);o=pilha(0,0,[(.07*k,.30*k,.03*k,0),(.07*k,.30*k,.03*k,.006)],tinta('r',LARANJA,0,.4));o.location=(cx-math.sin(a)*.70*k,cy+math.cos(a)*.70*k,z+.662*k);o.rotation_euler=(0,0,a)
def botao3(cx,cy,w,h,z,cor,alt=.13):
    pilha(cx,cy,[(w+.07,h+.07,.11,z+.001),(w+.07,h+.07,.11,z+.003)],tinta('f',(.006,.006,.007),0,.6));pilha(cx,cy,filete(w,h,.09,z,z+alt,.05),tinta('b',cor,0,.42,.05,45))
def corpo(w,h,prof,r=.42,b=.16):
    q=[(w-.5,h-.5,r*.5,-prof),(w-.1,h-.1,r-.03,-prof+.03),(w,h,r,-prof+.16)]+filete(w,h,r,-prof+.2,0,b,10);pilha(0,0,q,OS(),s=20)
def grupo(rot,loc,esc=1):
    e=bpy.data.objects.new('e',None);S=M.S;S.collection.objects.link(e)
    for o in list(S.collection.objects):
        if o.type=='MESH' and not o.is_shadow_catcher and not o.parent and not o.get('fora'):o.parent=e
    e.rotation_euler=rot;e.location=loc;e.scale=(esc,)*3;return e
def radio(forca=2.4):
    corpo(6.0,3.7,1.7);furos(-2.55,.42,.35,1.42,.002)
    visor(-1.08,-.30,3.0,.62,0,forca);knob(1.62,.22,1.12,0)
    for i,c in enumerate([OSSO,OSSO,OSSO]):botao3(-2.28+i*.72,-1.22,.56,.42,0,c)
    botao3(.02,-1.22,.62,.42,0,LARANJA)
    torno(2.15,-1.35,[(.0,0)]+[(.16,0),(.16,.03)]+arco(.16,.05,.02),tinta('n',(.7,.7,.7),1,.25));o=torno(0,0,[(.035,0),(.055,.32),(.055,.36),(.004,.40)],tinta('h',(.88,.87,.86),1,.1));o.location=(2.15,-1.35,.04);o.rotation_euler=(math.radians(-24),0,0)
def lente(p,alvo,mm):
    k=M.S.camera.data;k.type='PERSP';k.lens=mm;M.S.camera.location=p;M.S.camera.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler()
def luz(p,alvo,en,tam,cor):
    l=bpy.data.lights.new('l','AREA');l.size=tam;l.energy=en;l.color=cor;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler();M.S.collection.objects.link(o)
if modo=='hero':
    M.cena(1536,1024,1);S=M.S;S.render.film_transparent=False
    for o in list(S.collection.objects):
        if o.type in('LIGHT','MESH'):bpy.data.objects.remove(o)
    S.world.node_tree.nodes['Background'].inputs[0].default_value=(1,.86,.70,1);S.world.node_tree.nodes['Background'].inputs[1].default_value=.028
    radio(1.15);grupo((math.radians(90),0,math.radians(-22)),(1.72,0,1.93))
    for x,y in [(-2.4,.35),(2.4,.35),(-2.4,1.35),(2.4,1.35)]:
        q=Matrix.Rotation(math.radians(-22),3,'Z')@Vector((x,y,0));o=torno(q.x+1.72,q.y,[(.2,0),(.2,.10),(.17,.13)],tinta('pe',PRETO,0,.6));o['fora']=1
    # mesa escura, acetinada: recebe o reflexo do visor
    me=bpy.data.meshes.new('mesa');me.from_pydata([(-40,-20,0),(40,-20,0),(40,40,0),(-40,40,0)],[],[(0,1,2,3)]);add(me,tinta('mesa',(.030,.022,.016),0,.26,.05,(3,60,1),Coat_Weight=.2))
    luz((-5.2,-6.5,8.2),(1.6,0,1.6),1250,1.4,(1,.94,.86))
    for a in [((8.5,3.5,5),(2,0,1.8),700,1.6,(1,.60,.30)),((-7,5,3),(1,0,2),200,3,(.62,.76,1))]:luz(*a);S.collection.objects[-1].visible_glossy=False
    luz((-3.5,-13,8.5),(1.7,0,2),420,3.2,(1,.95,.88))
    lente((-1.2,-13.2,3.7),(-.05,0,1.95),46);S.view_settings.exposure=.15
else:
    M.cena(460,460,2);S=M.S
    if modo=='radio':radio(.62);grupo((0,0,0),(0,.16,.72),.62)
    if modo=='fone':
        q=[(1.62,3.2,.30,-.16)]+filete(1.62,3.2,.30,-.14,.0,.06);pilha(0,0,q,OS());pilha(0,0,[(1.50,3.08,.25,.001),(1.50,3.08,.25,.006)],tinta('v',(.012,.009,.007),0,.08))
        am=glow((1,.50,.15),.8)
        for i in range(17):
            h=.10+.62*abs(math.sin(i*1.37+.6))*(.55+.45*math.cos((i-8)/6));pilha(-.56+i*.07,.34,[(.036,h,.012,.007),(.036,h,.012,.010)],am)
        botaoc=torno(0,-.88,[(.30,.007),(.30,.012)],glow((1,.10,.01),.34,(.7,.09,.01)));pilha(0,-.40,[(1.12,.035,.015,.007),(1.12,.035,.015,.010)],tinta('c',(.10,.055,.03),0,.5));pilha(-.21,-.40,[(.70,.035,.015,.011),(.70,.035,.015,.013)],am)
        grupo((0,0,math.radians(-14)),(0,.14,.42),1.02)
    if modo=='caixa':
        q=[(2.9,2.9,.7,-1.0),(3.0,3.0,.75,-.9)]+filete(3.0,3.0,.75,-.8,0,.22,10);pilha(0,0,q,OS(),s=24);pilha(0,0,[(2.62,2.62,.6,.0),(2.62,2.62,.6,.004)],OS());furos(-1.2,-1.2,1.2,1.2,.006,.125,.036,lambda x,y:math.hypot(x,y)<1.18 and math.hypot(x,y)>.42)
        torno(0,0,[(.36,.005),(.36,.05)]+arco(.36,.08,.03),torneado());torno(0,0,[(.045,.081),(.045,.085)],glow((1,.10,.01),.6,(.6,.05,.01)));grupo((0,0,0),(0,.16,.72),1.0)
M.S.render.resolution_percentage=esc;M.S.render.filepath=out;bpy.ops.render.render(write_still=True)
if modo!='hero':limpa(out)
