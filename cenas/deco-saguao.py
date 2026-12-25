# Saguão com elevador, desenho próprio, para o Art Deco. Uso: python3 deco-saguao.py pasta_texturas saida.png amostras hero|portal|folhas|passo0..3 [escala%]
import sys,math;P,out,sam,modo=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4];esc=int(sys.argv[5]) if len(sys.argv)>5 else 100
import bpy
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;pi=math.pi
S.render.engine='CYCLES';S.cycles.samples=sam;S.cycles.use_denoising=True;S.cycles.max_bounces=7;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.02;S.cycles.sample_clamp_indirect=6
S.view_settings.view_transform='AgX' if False else 'Khronos PBR Neutral';S.render.resolution_percentage=esc
S.world=bpy.data.worlds.new('w');S.world.use_nodes=True;bg=S.world.node_tree.nodes['Background'];bg.inputs[0].default_value=(1,.80,.58,1);bg.inputs[1].default_value=.16
def hx(h):return tuple(((int(h[i:i+2],16)/255)+.0)**2.2 for i in (0,2,4))
def mat(n,cor,me=0,ru=.4,em=None,f=0,**k):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*cor,1);b.inputs['Metallic'].default_value=me;b.inputs['Roughness'].default_value=ru
    if em:b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=f
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m
def malha(v,f,m,uv=None,liso=False):
    me=bpy.data.meshes.new('m');me.from_pydata(v,[],f);me.materials.append(m)
    if uv:
        l=me.uv_layers.new();[setattr(l.data[i],'uv',uv[me.loops[i].vertex_index]) for i in range(len(me.loops))]
    if liso:
        for p in me.polygons:p.use_smooth=True
    o=bpy.data.objects.new('o',me);S.collection.objects.link(o);return o
def caixa(x0,x1,y0,y1,z0,z1,m,ch=.006):
    v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)];o=malha(v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m)
    if ch:b=o.modifiers.new('b','BEVEL');b.width=ch;b.segments=3;b.limit_method='ANGLE'
    return o
def arco(cx,cz,r0,r1,y0,y1,m,a0=0,a1=pi,n=96,ch=.005):# coroa de meia-lua, de frente
    v=[];f=[]
    for i in range(n+1):
        a=a0+(a1-a0)*i/n;c,s=math.cos(a),math.sin(a);v+=[(cx+c*r0,y0,cz+s*r0),(cx+c*r1,y0,cz+s*r1),(cx+c*r1,y1,cz+s*r1),(cx+c*r0,y1,cz+s*r0)]
    for i in range(n):
        k=i*4;f+=[(k,k+4,k+5,k+1),(k+1,k+5,k+6,k+2),(k+3,k+2,k+6,k+7),(k,k+3,k+7,k+4)]
    f+=[(0,1,2,3),(n*4,n*4+3,n*4+2,n*4+1)];o=malha(v,f,m);o.data.validate()
    bm=o.modifiers.new('b','BEVEL');bm.width=ch;bm.segments=2;bm.limit_method='ANGLE';return o
def marmore(n,base,veia,ru,esc=1.1,forca=.5,coat=.6):
    m=mat(n,base,0,ru,Coat_Weight=coat,Coat_Roughness=.04);t=m.node_tree;N=t.nodes.new;L=t.links.new
    g=N('ShaderNodeTexCoord');w=N('ShaderNodeTexNoise');w.inputs['Scale'].default_value=esc;w.inputs['Detail'].default_value=12;w.inputs['Distortion'].default_value=1.4;L(g.outputs['Object'],w.inputs['Vector'])
    ma=N('ShaderNodeMath');ma.operation='SUBTRACT';ma.inputs[1].default_value=.5;L(w.outputs['Fac'],ma.inputs[0]);ab=N('ShaderNodeMath');ab.operation='ABSOLUTE';L(ma.outputs[0],ab.inputs[0])
    r=N('ShaderNodeValToRGB');r.color_ramp.elements[0].position=0;r.color_ramp.elements[0].color=(*veia,1);r.color_ramp.elements[1].position=.022;r.color_ramp.elements[1].color=(*base,1);e=r.color_ramp.elements.new(.006);e.color=(*[a*forca+b*(1-forca) for a,b in zip(veia,base)],1);L(ab.outputs[0],r.inputs[0])
    n2=N('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=esc*2.3;n2.inputs['Detail'].default_value=6;L(g.outputs['Object'],n2.inputs['Vector']);mx=N('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=.8;L(r.outputs[0],mx.inputs[6]);r2=N('ShaderNodeValToRGB');r2.color_ramp.elements[0].position=.35;r2.color_ramp.elements[0].color=(.35,.30,.30,1);r2.color_ramp.elements[1].position=.68;r2.color_ramp.elements[1].color=(1.25,1.2,1.15,1);L(n2.outputs['Fac'],r2.inputs[0]);L(r2.outputs[0],mx.inputs[7]);L(mx.outputs[2],t.nodes['Principled BSDF'].inputs['Base Color']);return m
NI=mat('niquel',(.80,.76,.68),1,.19);NF=mat('niquel escovado',(.62,.58,.51),1,.34)
EB=mat('laca',hx('120b0a'),0,.16,Coat_Weight=1,Coat_Roughness=.03)
VM=marmore('marmore vinho',hx('4a1512'),hx('74503f'),.42,.55,.28,0);PR=marmore('marmore preto',hx('14100f'),hx('b9a58c'),.09,.8,.35)
MF=mat('marfim aceso',hx('f2dfb8'),0,.4,(1,.70,.36),.85)
def folha():# marchetaria com cor, metal, brilho e relevo próprios
    m=mat('porta',(1,1,1),0,.2,Coat_Weight=.55,Coat_Roughness=.05);t=m.node_tree;b=t.nodes['Principled BSDF']
    def im(a,nc=True):
        i=t.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(f'{P}/porta-{a}.png');i.extension='EXTEND'
        if nc:i.image.colorspace_settings.name='Non-Color'
        return i.outputs[0]
    t.links.new(im('cor',False),b.inputs['Base Color']);t.links.new(im('met'),b.inputs['Metallic']);t.links.new(im('rug'),b.inputs['Roughness']);bu=t.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.55;bu.inputs['Distance'].default_value=.004;t.links.new(im('rel'),bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal']);return m
def portas(fresta):
    m=folha()
    for s in(0,1):
        x0=-1+s+(fresta if s else -fresta);x1=x0+1;v=[(x0,.0,0),(x1,.0,0),(x1,.0,2.5),(x0,.0,2.5)];malha(v,[(0,1,2,3)],m,[(s*.5,0),(s*.5+.5,0),(s*.5+.5,1),(s*.5,1)]);caixa(x0,x1,.002,.05,0,2.5,NF,0)
def luz(p,alvo,en,sx,sy,cor,gl=True):
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=en;l.color=cor;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);o.visible_glossy=gl;return o
def portal(fresta=None,cabine=True):
    # moldura em degraus: cada volta sai mais para a frente
    for i,(a,b,y,m) in enumerate([(1.0,1.05,-.05,NI),(1.05,1.15,-.09,EB),(1.15,1.18,-.12,NI),(1.18,1.32,-.16,EB),(1.32,1.36,-.19,NI)]):
        t=2.5+(a-1);t2=2.5+(b-1)
        for s in(-1,1):caixa(min(s*a,s*b),max(s*a,s*b),y,.2,0,t2,m,.004)
        caixa(-a,a,y,.2,t,t2,m,.004)
    # mostrador em meia-lua
    cz=2.90;caixa(-1.36,1.36,-.19,.2,2.86,cz,EB,.004)
    arco(0,cz,.0,.74,-.10,.2,MF,ch=0);
    for r0,r1,y,m in[(.74,.77,-.17,NI),(.77,.86,-.15,EB),(.86,.89,-.19,NI),(.89,1.00,-.17,EB),(1.0,1.03,-.21,NI)]:arco(0,cz,r0,r1,y,.2,m)
    caixa(-1.03,1.03,-.21,.2,cz-.03,cz,NI,.003)
    if fresta is not None:portas(fresta)
    if cabine:
        for s in(-1,1):caixa(min(s*1.0,s*1.1),max(s*1.0,s*1.1),.2,1.5,0,2.6,EB,0)
        caixa(-1.1,1.1,1.5,1.6,0,2.6,mat('fundo',hx('c98a3a'),0,.3,Coat_Weight=.5),0);caixa(-1.1,1.1,.2,1.6,2.5,2.6,mat('teto',(1,1,1),0,.5,(1,.70,.36),7),0);caixa(-1.1,1.1,.05,1.5,-.05,0,PR,0)
def parede():
    M=VM
    caixa(-9,-1.36,0,.3,0,6,M,0);caixa(1.36,9,0,.3,0,6,M,0);caixa(-1.36,1.36,0,.3,2.52,6,M,0)
    caixa(-9,-1.36,-.05,.1,0,.22,PR,.004);caixa(1.36,9,-.05,.1,0,.22,PR,.004)
    for z in(.22,):
        for s in(-1,1):caixa(min(s*1.36,s*9),max(s*1.36,s*9),-.06,.1,z,z+.025,NI,.003)
def arandela(x,z):# leque de vidro leitoso, aceso por dentro
    n=11;g=mat('leite',hx('fff0d2'),0,.35,(1,.60,.27),.72)
    for i in range(n):
        a0=pi*(.06+.88*i/n)+.012;a1=pi*(.06+.88*(i+1)/n)-.012;h=.80+.14*(1-abs(i-(n-1)/2)/((n-1)/2))
        arco(x,z,.13,h*.80,-.16,-.06,g,a0,a1,10,.008);arco(x,z,h*.80,h*.80+.022,-.175,-.05,NI,a0-.01,a1+.01,10,.003)
    arco(x,z,.0,.13,-.22,.02,NI,0,pi,40);
    for k,w in enumerate([.30,.20,.10]):caixa(x-w/2-.05,x+w/2+.05,-.22+.03*k,.02,z-.05*(k+1),z-.05*k,[NI,EB,NI][k],.004)
    luz((x,-.5,z+.95),(x,.05,z+1.7),13,.7,.3,(1,.74,.46),False)
def pilastra(x,w=.62):
    caixa(x-w/2,x+w/2,-.10,.1,.0,6,EB,.005)
    for i in range(5):
        k=x-w/2+w*(i+.5)/5;caixa(k-.022,k+.022,-.125,0,.36,6,NI if i in(0,4) else NF,.008)
    caixa(x-w/2-.04,x+w/2+.04,-.16,.1,0,.30,PR,.006);caixa(x-w/2-.04,x+w/2+.04,-.165,.1,.30,.33,NI,.004)
def cam(p,alvo,mm=None,orto=None,w=1536,h=1024,shift=0):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;o.location=p;o.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler();c.shift_y=shift
    if orto:c.type='ORTHO';c.ortho_scale=orto
    else:c.lens=mm
    S.render.resolution_x=w;S.render.resolution_y=h
def ponteiro(f=105.8):
    a=pi-(f-88)/20*pi;cz=2.90;pt=mat('ponteiro',hx('1a0f0c'),0,.3);d=(math.cos(a),math.sin(a));n=(-d[1],d[0]);v=[(d[0]*r+n[0]*w,-.135,cz+d[1]*r+n[1]*w) for r,w in((.0,.03),(.60,.006),(.60,-.006),(.0,-.03))];malha(v,[(0,1,2,3)],pt);arco(0,cz,0,.09,-.16,-.1,NI)
    for i in range(41):
        b=pi-pi*i/40;g=i%10==0;r0=.60 if g else .655;w=.010 if g else .004;d=(math.cos(b),math.sin(b));n=(-d[1],d[0])
        if 0<i<40:malha([(d[0]*r+n[0]*w*k,-.112,cz+d[1]*r+n[1]*w*k) for r,k in((r0,1),(.70,1),(.70,-1),(r0,-1))],[(0,1,2,3)],pt)
if modo=='hero':
    portal(.012);parede();ponteiro()
    for s in(-1,1):pilastra(s*3.05);arandela(s*2.05,1.85);pilastra(s*4.75)
    # piso polido com faixas que convergem para a porta
    malha([(-12,-14,0),(12,-14,0),(12,0,0),(-12,0,0)],[(0,1,2,3)],PR);mf=marmore('marfim piso',hx('d9b98a'),hx('8a5a34'),.10,1.6,.3)
    for a,b,m in[(1.36,1.44,NF),(1.62,1.80,mf),(3.4,3.5,mf)]:
        for s in(-1,1):malha([(s*a,-14,.001),(s*b,-14,.001),(s*b,-.3,.001),(s*a,-.3,.001)],[(0,1,2,3) if s>0 else (3,2,1,0)],m)
    luz((0,-6.5,7.5),(0,0,1.5),520,5,2,(1,.86,.68));luz((0,-1.7,6.4),(0,0,1.3),130,2.2,.4,(1,.80,.55),False)
    for s in(-1,1):luz((s*7,-6,4),(s*1.5,0,1.5),190,1.2,5,(1,.82,.62))
    cam((0,-11.2,1.75),(0,0,1.75),56,shift=.018);S.view_settings.exposure=.25
else:
    portal(None if modo=='portal' else 0,modo=='portal');parede()
    luz((0,-6.5,7.0),(0,0,1.6),470,4,2,(1,.86,.68));luz((-5,-5,3),(0,0,1.5),130,1,4,(1,.86,.70));luz((5,-5,3),(0,0,1.5),130,1,4,(1,.86,.70))
    if modo=='portal':luz((0,.9,2.4),(0,.9,0),26,1.6,.9,(1,.70,.36),False)
    cam((0,-20,2.0),(0,0,2.0),orto=4.0,w=900,h=1200)
S.render.filepath=out;bpy.ops.render.render(write_still=True)
