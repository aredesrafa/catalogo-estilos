# Objetos do Anti-Design: boca com dentes de piano e ovo frito. Luz de flash, cor demais, fundo transparente. Uso: python3 feio-boca-ovo.py boca|ovo saida.png largura amostras
import bpy,sys,math,random
from mathutils import Vector
q,saida,larg,sam=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=sam;S.cycles.use_denoising=True;S.cycles.device='CPU';S.render.film_transparent=True
S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA'
def tinta(cor,rug=.3,**k):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*cor,1);b.inputs['Roughness'].default_value=rug
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m
def add(me,m,n='o'):
    o=bpy.data.objects.new(n,me);S.collection.objects.link(o);me.materials.append(m);return o
def luz(p,tam,en,cor=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.shape='DISK';l.size=tam;l.energy=en;l.color=cor;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);W.node_tree.nodes['Background'].inputs[1].default_value=.38
k=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',k);S.collection.objects.link(c);S.camera=c
def caixa(p,d,m,bev=.03):
    me=bpy.data.meshes.new('b');x,y,z=[v/2 for v in d];me.from_pydata([(a*x,b*y,e*z) for a in(-1,1) for b in(-1,1) for e in(-1,1)],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
    o=add(me,m);o.location=p;b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=5
    for f in me.polygons:f.use_smooth=True
    return o
if q=='boca':
    S.render.resolution_x=larg;S.render.resolution_y=round(larg*.84);k.type='PERSP';k.lens=70;c.location=(0,-15,.45);c.rotation_euler=(math.radians(88),0,0)
    lab=tinta((.80,.0,.02),.14,Coat_Weight=1,Coat_Roughness=.05);dentro=tinta((.05,.0,.01),.7);geng=tinta((.75,.06,.16),.25,Coat_Weight=.6);br=tinta((.86,.85,.80),.12,Coat_Weight=1);pr=tinta((.008,.008,.01),.1,Coat_Weight=1);ling=tinta((.9,.12,.22),.35,Coat_Weight=.5)
    # contorno: cantos finos, lábio de baixo cheio, arco no de cima
    N=96;pts=[]
    for i in range(N):
        t=2*pi*i/N;x=2.9*math.cos(t);s=math.sin(t)
        if s>=0:z=1.85*s**.9-.34*math.exp(-(x/.55)**2);r=.28+.30*s**.8-.05*math.exp(-(x/.3)**2)
        else:z=-2.05*(-s)**.85;r=.28+.46*(-s)**.8
        y=.62*(x/2.9)**2-.1;pts.append((x,y,z,r))
    cu=bpy.data.curves.new('l','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=12;sp=cu.splines.new('NURBS');sp.points.add(N-1);sp.use_cyclic_u=True;sp.order_u=4;sp.resolution_u=6
    for p,(x,y,z,r) in zip(sp.points,pts):p.co=(x,y,z,1);p.radius=r
    add(cu,lab)
    me=bpy.data.meshes.new('f');me.from_pydata([(x*1.0,y+1.6,z*1.0) for x,y,z,r in pts],[],[list(range(N))]);add(me,dentro)
    # teclas: brancas viram dentes, pretas entram pela gengiva
    n=11;w=.485
    for li,(z,h,sg) in enumerate([(1.05,1.75,1),(-1.35,1.3,-1)]):
        for i in range(n):
            x=(i-(n-1)/2)*w;y=.42+.10*x*x*.55
            if abs(x)>2.45:continue
            hh=h*(1 if abs(x)<1.9 else .8)
            o=caixa((x,y,z+(.10 if li==0 else 0)-abs(x)*.05*sg-sg*(h-hh)/2),(w*.95,.5,hh),br,.06);o.rotation_euler=(0,0,.11*x)
        for i in range(n-1):
            if i%7 in(2,6) or i in(0,n-2):continue
            x=(i-(n-1)/2+.5)*w;y=.42+.10*x*x*.55-.22
            o=caixa((x,y,z+sg*h*.13+(.10 if li==0 else 0)),(w*.58,.40,h*.86),pr,.05);o.rotation_euler=(0,0,.11*x)
    me=bpy.data.meshes.new('t');bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=(0,1.75,-1.0),scale=(1.6,.8,.75));o=bpy.context.object;o.data.materials.append(ling)
    for f in o.data.polygons:f.use_smooth=True
    luz((-2.2,-9,5.5),1.2,620);luz((6,-5,-3),3,260,(.35,.5,1));luz((-7,-3,-2),3,160,(1,.4,.9))
else:
    S.render.resolution_x=larg;S.render.resolution_y=round(larg*.9);k.type='PERSP';k.lens=60;c.location=(0,-5.4,9.2);c.rotation_euler=(math.radians(30),0,0)
    random.seed(4);cl=tinta((.86,.87,.88),.12,Coat_Weight=1,Subsurface_Weight=.25);ge=tinta((1,.36,.0),.08,Coat_Weight=1,Subsurface_Weight=.15)
    ph=[(random.uniform(.05,.17)/(1+j*.18),random.uniform(0,2*pi),j) for j in range(2,9)]
    ro=lambda a:2.5*(1+sum(A*math.cos(j*a+f) for A,f,j in ph))
    R,A=40,160;v=[(0,0,.42)];
    for i in range(1,R+1):
        u=i/R
        for j in range(A):
            a=2*pi*j/A;rr=ro(a)*u;h=.42*math.exp(-(rr/1.25)**2)+.16*(1-u**7)+.03*math.sin(6*a+5*u)*u*(1-u**6);v.append((rr*math.cos(a),rr*math.sin(a),max(h,0)))
    f=[(0,1+j,1+(j+1)%A) for j in range(A)]+[(1+(i-1)*A+j,1+i*A+j,1+i*A+(j+1)%A,1+(i-1)*A+(j+1)%A) for i in range(1,R) for j in range(A)]
    me=bpy.data.meshes.new('c');me.from_pydata(v,[],f);add(me,cl)
    for p in me.polygons:p.use_smooth=True
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=40,location=(-.15,.1,.42),scale=(1.05,1.05,.72));o=bpy.context.object;o.data.materials.append(ge)
    for p in o.data.polygons:p.use_smooth=True
    luz((-6,1.5,5),1.0,420);luz((6,3,4),2,220,(.5,.6,1))
S.render.filepath=saida;bpy.ops.render.render(write_still=True)
