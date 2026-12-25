# Papel de parede do Glassmorphism: folhas curvas e largas, poucas arestas nitidas, cor limpa. Uso: python3 petalas.py saida.png largura altura amostras
import bpy,sys,math
from mathutils import Vector
out,W,H,N=sys.argv[-4],int(sys.argv[-3]),int(sys.argv[-2]),int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
S.render.engine='CYCLES';S.cycles.samples=N;S.cycles.use_denoising=True;S.render.resolution_x=W;S.render.resolution_y=H;S.render.filepath=out
S.view_settings.view_transform='Standard';S.view_settings.look='Medium High Contrast';S.view_settings.exposure=-.1;S.cycles.max_bounces=5
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.06,.16,1);w.node_tree.nodes['Background'].inputs[1].default_value=.8
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple(x/12.92 if x<.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
def mat(topo,fundo,al):
    m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF']
    a=t.nodes.new('ShaderNodeAttribute');a.attribute_name='fundura';r=t.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color=lin(topo);r.color_ramp.elements[1].color=lin(fundo);r.color_ramp.elements[1].position=.9;r.color_ramp.interpolation='EASE'
    t.links.new(a.outputs['Fac'],r.inputs[0]);t.links.new(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.42;b.inputs['Sheen Weight'].default_value=.25
    b.inputs['Subsurface Weight'].default_value=0
    return m
def folha(f,z,larg,incl,cores,esp=.028):
    # f(t)->(x,y) borda de cima; o corpo desce e se inclina para o lado
    n,k=240,40;vs=[];fs=[];fu=[]
    P=[Vector((*f(i/(n-1)),0)) for i in range(n)]
    for i in range(n):
        T=(P[min(i+1,n-1)]-P[max(i-1,0)]).normalized();Nn=Vector((T.y,-T.x,0))
        for j in range(k):
            v=j/(k-1);p=P[i]+Nn*(larg*(v**1.25))+Vector((0,0,z-incl*(v**1.7)));vs.append(p);fu.append(v)
    for i in range(n-1):
        for j in range(k-1):a=i*k+j;fs.append((a,a+1,a+k+1,a+k))
    me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);at=me.attributes.new('fundura','FLOAT','POINT');at.data.foreach_set('value',fu)
    for p in me.polygons:p.use_smooth=True
    o=bpy.data.objects.new('f',me);S.collection.objects.link(o);me.materials.append(mat(*cores,1))
    s=o.modifiers.new('s','SOLIDIFY');s.thickness=esp;s.offset=0;b=o.modifiers.new('b','BEVEL');b.width=esp*.45;b.segments=3;b.limit_method='ANGLE'
AMB=('ffb347','e2560f');LAR=('ff7a2b','a81e08');CORAL=('ff5a3c','7d0f22');AZ=('2f7bff','06206e');CEU=('5cc4ff','0b4fc4');NOITE=('1a3fae','050d38');CREME=('ffd3a4','f4743a')
def arco(cx,cy,r,a0,a1,ex=1,onda=0,fr=2,fase=0):
    def f(t):
        a=math.radians(a0+(a1-a0)*t);R=r*(1+onda*math.sin(fr*math.pi*t+fase));return(cx+R*math.cos(a)*ex,cy+R*math.sin(a))
    return f
# folhas que convergem embaixo a esquerda e abrem para a direita: larguras diferentes, poucas arestas por quadro
def bez(a,b,c,d):
    def f(t):
        u=1-t;return tuple(u**3*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t**3*d[i] for i in(0,1))
    return f
folha(bez((-11,7.6),(-3,9.4),(5.5,5.2),(11,6.6)),-3.2,5.2,2.6,AZ)
folha(bez((-11,3.6),(-4.5,8.4),(3.2,5.6),(12,-1.8)),-2.3,8.6,2.6,CEU)
folha(bez((-11,1.2),(-5.5,7.2),(3.6,3.4),(8.6,-9)),-1.4,5.4,2.5,AZ)
folha(bez((-11,-.6),(-6.4,5.4),(.6,3.2),(5.2,-9)),-.5,3.6,2.4,CREME)
folha(bez((-11,-1.9),(-6.6,3.6),(-1.2,1.8),(3.0,-9)),.3,3.8,2.4,AMB)
folha(bez((-11,-4.0),(-6.6,1.2),(-2.8,-1.0),(-.2,-9)),1.0,5.6,2.3,LAR)
folha(bez((-11,-6.4),(-7.6,-2.4),(-4.6,-3.6),(-3.2,-9)),1.7,5.4,2.2,CORAL)
folha(bez((12.5,-3.4),(9.4,-3.2),(7.6,-5.0),(6.6,-9)),.9,-6,2.2,CORAL)
pl=bpy.data.meshes.new('p');pl.from_pydata([(-30,-30,-6),(30,-30,-6),(30,30,-6),(-30,30,-6)],[],[(0,1,2,3)]);o=bpy.data.objects.new('p',pl);S.collection.objects.link(o);pl.materials.append(mat('7fb2ff','7fb2ff',1))
def luz(p,alvo,e,t,cor):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=t;l.color=cor;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler()
luz((9,10,11),(0,0,0),3000,5,(1,.93,.84));luz((-11,6,8),(0,0,0),900,7,(.55,.72,1));luz((-3,-11,9),(-4,-3,1),1500,6,(1,.86,.7))
c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);S.collection.objects.link(co);S.camera=co;co.location=(0,-1.2,17);co.rotation_euler=(Vector((0,0,0))-co.location).to_track_quat('-Z','Y').to_euler();c.lens=38
bpy.ops.render.render(write_still=True)
