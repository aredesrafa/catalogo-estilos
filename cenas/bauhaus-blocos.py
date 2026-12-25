# Brinquedo de blocos pintados, desenho próprio: um piano de cauda montado com quadrado, círculo e triângulo, e três objetos para "Onde ouvir".
# Uso: python3 bauhaus-blocos.py saida.png amostras hero|barro|forma|radio|celular|caixa [escala%]
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
out,sam,modo=sys.argv[1],int(sys.argv[2]),sys.argv[3];esc=int(sys.argv[4]) if len(sys.argv)>4 else 100
from solidos import *
import random;random.seed(3)
hero=modo in('hero','barro','forma');prepara(1536 if hero else 720,1024 if hero else 720,sam,esc,'dfe6f2',.42)
V=tinta('vermelho','c9301c');A=tinta('azul','2255ad');Y=tinta('amarelo','f2b51d');K=tinta('preto','1b1a18',.36);W=tinta('branco','f3eee2',.45)
if modo in('barro','forma'):V=A=Y=K=W=fosco('gesso','e9e3d6',.8,.08)
papel=fosco('papel','ebe6dc',.92,.22,90)
caixa(-30,30,-30,30,-1,0,papel,0)
if modo=='forma':pass
if hero:
    # planta do piano: quadrado vermelho na frente, quarto de círculo azul atrás; teclas de blocos soltos
    z0,z1=.95,1.55
    for x,y in((.35,.35),(3.05,.35),(.75,3.9)):cilindro(x,y,0,z0,.17,W)
    caixa(0,3.4,0,1.7,z0,z1,V)
    prisma([(0,1.72)]+arco(0,1.72,3.4,0,pi/2),z0,z1,A)
    caixa(-.0,3.4,-.86,-.02,z0,z0+.2,K)
    w=3.4/10
    for i in range(10):caixa(i*w+.012,(i+1)*w-.012,-.80,-.03,z0+.2,z0+.40+random.uniform(-.004,.004),W,.014)
    for i in(0,1,3,4,5,7,8):caixa((i+1)*w-.095,(i+1)*w+.095,-.48,-.03,z0+.40,z0+.56,K,.014)
    caixa(.0,.10,-.86,-.02,z0+.2,z0+.62,V);caixa(3.3,3.4,-.86,-.02,z0+.2,z0+.62,V)
    # tampa: um triângulo amarelo erguido por uma vareta
    t=prisma([(0,0),(3.3,0),(0,3.5)],-.05,.05,Y,.014);t.location=(0,0,0);o=t
    import mathutils
    ang=math.radians(38);cx,cy=3.3/3,3.5/3;piv=mathutils.Matrix.Translation((.02,1.55,z1+.06));R=mathutils.Matrix.Rotation(-ang,4,'Y');o.matrix_world=piv@R@mathutils.Matrix.Translation((cx,cy,0))
    # vareta do canto livre
    px,py=1.95,2.05;zt=z1+.06+math.tan(ang)*(px-.02)
    caixa(px-.05,px+.05,py-.05,py+.05,z1,zt,W,.01)
    # banco, esfera e cone
    cilindro(1.6,-2.35,0,.62,.52,K);cilindro(1.6,-2.35,.62,.80,.62,Y)
    esfera(4.75,-1.35,.52,.52,A);cone(5.6,1.35,0,.55,1.5,V)
    caixa(-2.0,-1.2,-1.7,-.9,0,.8,W)
    sol((.86,-.40,-.52),4.4,1.1,'fff0da')
    camera((-4.3,-15.0,9.6),(.55,.45,1.05),58,-.045,.01)
else:
    if modo=='radio':
        caixa(-1.35,1.35,-.42,.42,.12,1.62,V);caixa(-1.1,-.7,-.42,.42,0,.12,K);caixa(.7,1.1,-.42,.42,0,.12,K)
        o=cilindro(0,0,-.11,.11,.50,K);o.rotation_euler=(pi/2,0,0);o.location=(-.62,-.50,.87)
        o=cilindro(0,0,-.05,.05,.20,W);o.rotation_euler=(pi/2,0,0);o.location=(-.62,-.64,.87)
        for i in range(5):caixa(.2,1.1,-.50,-.40,.50+i*.18,.59+i*.18,W,.01)
        o=caixa(-.045,.045,-.045,.045,0,2.0,Y,.01);o.location=(1.05,.1,2.45);o.rotation_euler=(0,math.radians(18),0)
    if modo=='celular':
        o=caixa(-.72,.72,-.09,.09,0,2.55,K);o.location=(0,.18,1.34);o.rotation_euler=(math.radians(-17),0,0)
        import mathutils
        M=mathutils.Matrix.Translation((0,.18,1.34))@mathutils.Matrix.Rotation(math.radians(-17),4,'X')
        def cola(o,p):o.matrix_world=M@mathutils.Matrix.Translation(p)
        cola(caixa(-.6,.6,-.03,.03,0,2.2,W,.006),(0,-.10,0));c=cilindro(0,0,-.05,.05,.40,A);c.matrix_world=M@mathutils.Matrix.Translation((0,-.17,.42))@mathutils.Matrix.Rotation(pi/2,4,'X')
        cola(caixa(-.4,.4,-.05,.05,0,.14,V,.008),(0,-.15,-.42));cola(caixa(-.25,.25,-.05,.05,0,.14,Y,.008),(-.15,-.15,-.72))
        p=prisma([(0,0),(1.15,0),(0,1.55)],-.35,.35,Y);p.rotation_euler=(pi/2,0,pi/2);p.location=(0,.95,.52)
    if modo=='caixa':
        caixa(-.85,.85,-.8,.8,0,2.3,W)
        for z,r,m in((.78,.60,A),(1.78,.32,K)):
            o=cilindro(0,0,-.09,.09,r,m);o.rotation_euler=(pi/2,0,0);o.location=(0,-.88,z)
        o=cone(0,0,0,.26,.4,Y);o.rotation_euler=(pi/2,0,0);o.location=(0,-1.15,.78)
        caixa(1.15,1.75,-.6,0,0,.6,V)
    sol((.86,-.34,-.58),4.4,1.1,'fff0da');camera((-3.4,-9.4,5.0),(.42,0,1.18),80)
foto(out)
