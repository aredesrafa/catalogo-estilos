# Janela com chuva à noite, cidade fora de foco. Uso: python3 vidro.py saida.png [amostras] [escala%]
import bpy,sys,math,random
from mathutils import Vector,noise
out=sys.argv[1];sam=int(sys.argv[2]) if len(sys.argv)>2 else 32;pct=int(sys.argv[3]) if len(sys.argv)>3 else 50
random.seed(11);R=random.random;U=random.uniform
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;S.render.engine='CYCLES';C=S.cycles;C.samples=sam;C.use_denoising=True;C.device='CPU'
C.max_bounces=8;C.transmission_bounces=8;C.sample_clamp_indirect=0;C.caustics_refractive=True;C.caustics_reflective=False
S.render.resolution_x,S.render.resolution_y=1600,2000;S.render.resolution_percentage=pct
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=0.0
S.render.image_settings.file_format='PNG';S.render.filepath=out
def emi(n,c,f):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.clear()
    e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);e.inputs[1].default_value=f
    o=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(e.outputs[0],o.inputs[0]);return m
def obj(me,m,loc=(0,0,0)):
    o=bpy.data.objects.new(me.name,me);S.collection.objects.link(o);o.location=loc
    if m:me.materials.append(m)
    return o
def quad(x,y,z,w,h,m):
    me=bpy.data.meshes.new('q');me.from_pydata([(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)],[],[(0,1,2,3)]);return obj(me,m,(x,y,z))
# céu: azul-petróleo com brilho urbano no horizonte
W=bpy.data.worlds.new('W');S.world=W;W.use_nodes=True;t=W.node_tree;N=t.nodes;bg=N['Background']
tc=N.new('ShaderNodeTexCoord');sep=N.new('ShaderNodeSeparateXYZ');ramp=N.new('ShaderNodeValToRGB')
t.links.new(tc.outputs['Generated'],sep.inputs[0]);t.links.new(sep.outputs[2],ramp.inputs[0]);t.links.new(ramp.outputs[0],bg.inputs[0])
el=ramp.color_ramp.elements;el[0].position=0;el[0].color=(.055,.04,.035,1);el[1].position=.30;el[1].color=(.004,.010,.016,1)
e=el.new(.06);e.color=(.038,.040,.046,1);e=el.new(.14);e.color=(.010,.022,.030,1);bg.inputs[1].default_value=1
# câmera olhando para +Y, vidro em y=0, câmera a 0.6 m (unidade: metro)
cd=bpy.data.cameras.new('c');cam=obj_c=bpy.data.objects.new('c',cd);S.collection.objects.link(cam);S.camera=cam
cam.location=(0,-.62,0);cam.rotation_euler=(math.radians(90),0,0);cd.lens=62;cd.sensor_fit='VERTICAL';cd.sensor_height=36
cd.dof.use_dof=True;cd.dof.focus_distance=.62;cd.dof.aperture_fstop=2.1;cd.dof.aperture_blades=9;cd.dof.aperture_rotation=.3
cd.clip_start=.01;cd.clip_end=2000
# chão molhado
m=bpy.data.materials.new('chao');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.012,.014,.017,1);b.inputs['Roughness'].default_value=.22
me=bpy.data.meshes.new('chao');me.from_pydata([(-200,4,0),(200,4,0),(200,600,0),(-200,600,0)],[],[(0,1,2,3)]);H=-13;obj(me,m,(0,0,H))
# prédios
esc=bpy.data.materials.new('pred');esc.use_nodes=True;b=esc.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.02,.024,.03,1);b.inputs['Roughness'].default_value=.8
quente=[emi(f'q{i}',c,f) for i,(c,f) in enumerate([((1,.42,.12),5),((1,.52,.20),3.6),((1,.62,.32),3),((.95,.78,.55),2.4),((.35,.62,1),2)])]
for i in range(26):
    y=U(70,260);x=U(-.42,.42)*y;w=U(9,20);h=U(10,34) if abs(x)>12 else U(6,16)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,H+h/2),scale=(w,10,h));bpy.context.object.data.materials.append(esc)
    base=random.choice(quente)
    for a in range(int(w/2.4)):
        for b_ in range(int(h/3.1)):
            if R()<.26:quad(x-w/2+1.4+a*2.4,y-5.2,H+2+b_*3.1,1.5,1.7,base if R()<.7 else random.choice(quente))
# avenida: postes de sódio, carros, semáforos, letreiros
sod=emi('sod',(1,.36,.07),60);led=emi('led',(1,.74,.42),42);tail=emi('tail',(1,.03,.012),34);farol=emi('far',(1,.86,.62),50)
verde=emi('ver',(.02,.8,.42),26);ciano=emi('cia',(.05,.65,.80),16);rosa=emi('ros',(1,.12,.16),14)
def bola(x,y,z,r,m):
    me=bpy.data.meshes.new('b');import bmesh;bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r);bm.to_mesh(me);bm.free();return obj(me,m,(x,y,z))
for i in range(13):
    y=26+i*i*1.25+i*6
    bola(-7.5-.018*y,y,H+8.2,.17,sod);bola(8.5+.02*y,y*1.06,H+8.2,.17,sod if i%3 else led)
for i in range(16):
    y=U(24,150);bola(1.7+U(-.3,.3),y,H+.8,.10,tail);bola(3.1+U(-.3,.3),y,H+.8,.10,tail)
for i in range(12):
    y=U(30,170);bola(-3.6+U(-.3,.3),y,H+.7,.11,farol);bola(-2.3+U(-.3,.3),y,H+.7,.11,farol)
bola(-5.6,44,H+5.6,.17,verde);bola(6.6,61,H+5.8,.17,verde);bola(5.4,96,H+5.8,.17,tail)
quad(-15,62,H+7,4.2,1.1,ciano);quad(13.5,54,H+5.2,3.0,.8,rosa)
# gotas: cúpulas de água na face externa
agua=bpy.data.materials.new('agua');agua.use_nodes=True;t=agua.node_tree;t.nodes.clear()
g=t.nodes.new('ShaderNodeBsdfGlass');g.inputs['IOR'].default_value=1.333;g.inputs['Roughness'].default_value=0;o=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(g.outputs[0],o.inputs[0])
V=[];F=[];ocup=[]
def gota(x,z,r,al=1.0,h=.42):
    b0=len(V);A=28 if r>.0016 else 16;B=8 if r>.0016 else 5;s=U(0,99)
    for j in range(B+1):
        ph=j/B*math.pi/2
        for i in range(A):
            th=i/A*2*math.pi;q=1+.16*noise.noise(Vector((math.cos(th)*1.1+s,math.sin(th)*1.1,s)))
            px=math.cos(th)*math.cos(ph)*r*q;pz=math.sin(th)*math.cos(ph)*r*q
            pz*=al if pz>0 else 1;px*=1-.28*max(0,pz/(r*al+1e-9))*(al-1 if al>1 else 0)
            V.append((x+px,(math.sin(ph))*r*h*(1-.25*pz/(r*al)),z+pz))
    for j in range(B):
        for i in range(A):F.append((b0+j*A+i,b0+j*A+(i+1)%A,b0+(j+1)*A+(i+1)%A,b0+(j+1)*A+i))
    F.append(tuple(b0+i for i in range(A))[::-1])
    ocup.append((x,z,r*max(1,al)))
def livre(x,z,r,f=1.0):return all((x-a)**2+(z-b)**2>(r+q)**2*f for a,b,q in ocup)
HX,HZ=.155,.19
# escorridas: cabeça grande e rastro de gotículas
for x,z in [(-.088,.052),(.061,.112),(.108,-.02),(-.030,-.075),(.022,.030),(-.125,-.12),(.083,-.13)]:
    r=U(.0042,.0062);gota(x,z,r,1.45,.55);zz=z+r*1.9;xx=x
    while zz<HZ:
        q=U(.0004,.0013);xx+=U(-.0007,.0007)
        if livre(xx,zz,q):gota(xx,zz,q,U(1,1.5),.45)
        zz+=U(.0016,.0085)
for r0,r1,k in [(.0026,.0044,46),(.0014,.0026,240),(.0006,.0014,1100),(.00025,.0006,3400)]:
    for _ in range(k):
        x,z,r=U(-HX,HX),U(-HZ,HZ),U(r0,r1)
        # o vidro molha por zonas, não por igual
        if noise.noise(Vector((x*16,z*11,3)))<-.10+R()*.12-.06:continue
        if livre(x,z,r,1.08):gota(x,z,r,U(1,1.22),U(.36,.55))
me=bpy.data.meshes.new('gotas');me.from_pydata(V,[],F);me.polygons.foreach_set('use_smooth',[len(f)==4 for f in F]);obj(me,agua)
print(len(ocup),'gotas')
bpy.ops.render.render(write_still=True)
