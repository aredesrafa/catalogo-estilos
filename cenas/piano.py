# Dentro do piano: cena com três luzes, uma imagem por luz (o board soma as três ao vivo).
# Uso: python3 piano.py <pasta> <amostras> <escala%> <luzes: abc|t> [camera]
import bpy,bmesh,sys,math,random
from mathutils import Vector
O,sam,pct,luz=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];random.seed(4);U=random.uniform;pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;S.render.engine='CYCLES';C=S.cycles;C.samples=sam;C.use_denoising=True;C.device='CPU';C.max_bounces=5;C.sample_clamp_indirect=5
S.render.resolution_x,S.render.resolution_y=2000,2000;S.render.resolution_percentage=pct;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Punchy';S.view_settings.exposure=.35
S.render.image_settings.file_format='PNG'
def mat(n,c,m=0,r=.4,**k):
    M=bpy.data.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=m;b.inputs['Roughness'].default_value=r
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return M
def bump(M,esc,f,det=4):
    t=M.node_tree;g=t.nodes.new('ShaderNodeNewGeometry');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=esc;n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=1;n.inputs['Detail'].default_value=det
    t.links.new(g.outputs['Position'],mp.inputs[0]);t.links.new(mp.outputs[0],n.inputs['Vector']);u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=f;u.inputs['Distance'].default_value=.02;t.links.new(n.outputs[0],u.inputs['Height']);t.links.new(u.outputs[0],t.nodes['Principled BSDF'].inputs['Normal']);return n
ouro=mat('ouro',(.86,.56,.20),1,.27);bump(ouro,(26,26,26),.10)
aco=mat('aco',(.80,.80,.82),1,.16);cobre=mat('cobre',(.86,.36,.17),1,.24);niquel=mat('niquel',(.86,.86,.88),1,.10)
preto=mat('preto',(.01,.01,.012),0,.10,Coat_Weight=1);feltro=mat('feltro',(.62,.02,.035),0,.95,Sheen_Weight=.6);bump(feltro,(90,90,90),.6);creme=mat('creme',(.80,.72,.58),0,.95);bump(creme,(80,80,80),.5)
tampo=mat('tampo',(.62,.33,.12),0,.20,Coat_Weight=.6,Coat_Roughness=.06);n=bump(tampo,(38,.5,1),.05)
r=tampo.node_tree.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.17,.045,.018,1);r.color_ramp.elements[1].color=(.42,.15,.05,1);r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.7;tampo.node_tree.links.new(n.outputs[0],r.inputs[0]);tampo.node_tree.links.new(r.outputs[0],tampo.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
faia=mat('faia',(.36,.15,.06),0,.3,Coat_Weight=.5)
def novo(v,f,m,suave=None,nome='o'):
    me=bpy.data.meshes.new(nome);me.from_pydata(v,[],f);o=bpy.data.objects.new(nome,me);S.collection.objects.link(o);me.materials.append(m)
    if suave:
        me.polygons.foreach_set('use_smooth',[True]*len(f));bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.shade_smooth_by_angle(angle=math.radians(suave));o.select_set(False)
    return o
def tubo(V,F,a,b,r,k=8):
    a,b=Vector(a),Vector(b);d=(b-a).normalized();u=d.orthogonal().normalized();w=d.cross(u);b0=len(V)
    for p in(a,b):
        for i in range(k):t=2*pi*i/k;V.append(tuple(p+u*math.cos(t)*r+w*math.sin(t)*r))
    for i in range(k):F.append((b0+i,b0+(i+1)%k,b0+k+(i+1)%k,b0+k+i))
    F.append(tuple(b0+k+i for i in range(k)));F.append(tuple(b0+i for i in range(k))[::-1])
def caixa(x,y,z,sx,sy,sz,m,ch=.03,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=(0,0,rot));o=bpy.context.object;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
    b=o.modifiers.new('b','BEVEL');b.width=ch;b.segments=3;b.limit_method='ANGLE';bpy.ops.object.shade_smooth_by_angle(angle=.6);return o
# tampo harmônico
novo([(-14,-12,0),(14,-12,0),(14,16,0),(-14,16,0)],[(0,1,2,3)],tampo)
# chapa de ferro dourada com furos redondos
ch=caixa(0,10.0,.42,26,12.4,.30,ouro,.06)
for i in range(13):
    bpy.ops.mesh.primitive_cylinder_add(radius=.52,depth=2,location=(-9.3+i*1.55,4.62,.4),vertices=64);c=bpy.context.object;c.hide_render=True;b=ch.modifiers.new('f','BOOLEAN');b.object=c;b.operation='DIFFERENCE';b.solver='EXACT'
    bpy.ops.mesh.primitive_torus_add(major_radius=.55,minor_radius=.045,location=(-9.3+i*1.55,4.62,.57),major_segments=72,minor_segments=12);bpy.context.object.data.materials.append(ouro);bpy.ops.object.shade_smooth()
for x in(-6.6,-2.05,2.55,7.1):caixa(x,-1.5,.72,.34,13,.46,ouro,.12,rot=.05)
# cravelhas, cordas de aço em trios
V,F=[],[];Vp,Fp=[],[];Vc,Fc=[],[]
N=76
for i in range(N):
    x=-9.4+i*.25
    if any(abs(x-q-.05*0)<.26 for q in(-6.75,-2.2,2.4,6.95)):continue
    for j in range(3):
        px=x+(j-1)*.066;lin=j;py=6.1+lin*.52+(i%2)*.24;
        tubo(Vp,Fp,(px,py,.5),(px,py,1.06),.052,12);tubo(V,F,(px+.05,py-.02,.80),(px,4.1,.78),.0105)
        for k in range(3):tubo(Vp,Fp,(px,py,.74+k*.035),(px,py,.765+k*.035),.068,12)
        tubo(V,F,(px,4.1,.78),(px+(-.05)*0+.62*(-.1),-9,.72),.0115)
novo(V,F,aco,40,'cordas');novo(Vp,Fp,niquel,40,'cravelhas')
caixa(0,4.02,.70,21,.20,.20,ouro,.06);caixa(0,3.55,.60,21,.42,.12,feltro,.05)
# bordões de cobre cruzando por cima
V,F=[],[]
for i in range(15):
    a=(-9.9+i*.30,5.6,1.02);b=(-9.9+i*.30+6.2+i*.04,-10,1.02);A,B=Vector(a),Vector(b);tubo(V,F,a,b,.045 if i<8 else .036,10)
    L=(B-A).length
o=novo(V,F,cobre,40,'bordoes');bump(cobre,(3,160,3),.5,1)
# abafadores: bloco preto laqueado, feltro creme por baixo
for i in range(N):
    x=-9.4+i*.25
    if any(abs(x-q)<.28 for q in(-6.7,-2.15,2.45,7.0)):continue
    dz=.10 if i in(33,37,40,45,52) else 0
    caixa(x-.03,1.55,1.13+dz,.185,1.05,.30,preto,.035);caixa(x-.03,1.55,.90+dz,.175,.95,.17,creme if i%2 else feltro,.03);
    V,F=[],[];tubo(V,F,(x-.03,1.1,1.25+dz),(x-.03,1.1,2.6+dz),.016,8);novo(V,F,niquel,40)
# cavalete curvo
P=[(-11+i*.5,-5.2-1.6*math.sin((i/44)*pi*.9),.36) for i in range(45)]
for a,b in zip(P,P[1:]):
    d=Vector(b)-Vector(a);caixa(*((Vector(a)+Vector(b))/2),d.length*1.05,.34,.56,faia,.03,rot=math.atan2(d.y,d.x))
# luzes: a coral à esquerda, b ciano à direita, c ouro do alto
def area(loc,alvo,sx,sy,p,c):
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=p;l.color=c;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
LZ={'a':[area((-13,3,5.5),(-1,1,.5),5,9,5200,(1,.13,.30)),area((-6,13,4),(-2,3,.5),7,2,1900,(1,.30,.12))],
    'b':[area((13,1,5.5),(1,1,.5),5,9,5600,(.06,.42,1)),area((7,13,5),(2,3,.5),7,2,1900,(.10,.85,.80))],
    'c':[area((1,10,11),(0,1,0),9,3,1500,(1,.80,.52)),area((0,-12,9),(0,0,0),10,2,420,(1,.90,.78))]}
W=bpy.data.worlds.new('W');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.02,.015,.03,1)
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);S.collection.objects.link(cam);S.camera=cam
cam.location=(-2.6,-4.2,7.0);al=Vector((.1,1.75,.6));cam.rotation_euler=(al-cam.location).to_track_quat('-Z','Y').to_euler();cam.rotation_euler.rotate_axis('Z',math.radians(-9));cd.lens=40;cd.dof.use_dof=True;cd.dof.focus_distance=(Vector((0,1.8,1))-cam.location).length;cd.dof.aperture_fstop=.8
for k in luz:
    for q,ls in LZ.items():
        for l in ls:l.hide_render=not(k=='t' or q==k)
    W.node_tree.nodes['Background'].inputs[1].default_value=1 if k in 'tc' else 0
    S.render.filepath=f'{O}/piano-{k}.png';bpy.ops.render.render(write_still=True)
