# Peças do aparelho vistas de cima, uma imagem por peça, todas sob a mesma lâmpada (alto, um pouco à esquerda).
# Fundo transparente: a sombra sai no canal alfa e assenta em qualquer chapa. Uso: python3 aparelho-pecas.py <pasta> <amostras> peça [peça...]
# 1 unidade = 100 px de tela; a imagem sai em 3x.
import bpy,sys,math,os
from mathutils import Matrix
pasta,sam,nomes=sys.argv[1],int(sys.argv[2]),sys.argv[3:];pi=math.pi
S=None
def cena(w,h,esc=3,exp=.0):
    global S
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';c=S.cycles
    c.samples=sam;c.use_denoising=True;c.device='CPU';c.max_bounces=8;c.sample_clamp_indirect=5;S.render.film_transparent=True
    S.render.resolution_x,S.render.resolution_y=round(w*esc),round(h*esc);S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=exp
    S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA'
    k=bpy.data.cameras.new('c');k.type='ORTHO';k.ortho_scale=max(w,h)/100;o=bpy.data.objects.new('c',k);o.location=(0,0,20);S.collection.objects.link(o);S.camera=o
    W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.93,.95,1,1);W.node_tree.nodes['Background'].inputs[1].default_value=.42
    def lamp(p,tam,en,cor=(1,1,1),tx=None):
        l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE' if tx else 'DISK';l.size=tam
        if tx:l.size_y=tx
        l.energy=en;l.color=cor;q=bpy.data.objects.new('l',l);q.location=p;from mathutils import Vector;q.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(q)
    lamp((-2.6,7.2,8.2),1.7,1750,(1,.955,.89))
    lamp((5,-6,6),5,70,(.80,.89,1))
    # mesa: só recebe sombra
    chao(((-20,-20),(20,20)))
def chao(b,z=0):
    (a,c),(d,e)=b;me=bpy.data.meshes.new('chao');me.from_pydata([(a,c,z),(d,c,z),(d,e,z),(a,e,z)],[],[(0,1,2,3)]);o=bpy.data.objects.new('chao',me);S.collection.objects.link(o);o.is_shadow_catcher=True
def tinta(n,cor,met=0,rug=.5,grao=0,esc=60,**k):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*cor,1);b.inputs['Metallic'].default_value=met;b.inputs['Roughness'].default_value=rug
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    if grao:
        N,L=t.nodes,t.links;g=N.new('ShaderNodeNewGeometry');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(esc,esc,esc) if not isinstance(esc,tuple) else esc;z=N.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=1;z.inputs['Detail'].default_value=3;u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=grao;u.inputs['Distance'].default_value=.02
        L.new(g.outputs['Position'],mp.inputs[0]);L.new(mp.outputs[0],z.inputs['Vector']);L.new(z.outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    return m
def torneado(cor=(.80,.79,.77),rug=.24):
    m=tinta('torneado',cor,1,rug,Anisotropic=.88,Anisotropic_Rotation=.25);t=m.node_tree;N,L=t.nodes,t.links;b=N['Principled BSDF']
    g=N.new('ShaderNodeTexCoord');l=N.new('ShaderNodeVectorMath');l.operation='LENGTH';sp=N.new('ShaderNodeSeparateXYZ');cx=N.new('ShaderNodeCombineXYZ');cc=N.new('ShaderNodeCombineXYZ')
    L.new(g.outputs['Object'],sp.inputs[0]);L.new(sp.outputs[0],cc.inputs[0]);L.new(sp.outputs[1],cc.inputs[1]);L.new(cc.outputs[0],l.inputs[0]);L.new(l.outputs['Value'],cx.inputs[0])
    z=N.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=170;z.inputs['Detail'].default_value=4;L.new(cx.outputs[0],z.inputs['Vector']);u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=.05;u.inputs['Distance'].default_value=.02;L.new(z.outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.3;r.inputs[2].default_value=.7;r.inputs[3].default_value=rug-.05;r.inputs[4].default_value=rug+.10;L.new(z.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Roughness'])
    tn=N.new('ShaderNodeTangent');tn.direction_type='RADIAL';tn.axis='Z';L.new(tn.outputs[0],b.inputs['Tangent']);return m
OSSO=(.70,.655,.57);LARANJA=(.80,.105,.012);PRETO=(.018,.018,.019)
def add(me,m,suave=30):
    o=bpy.data.objects.new(me.name,me);S.collection.objects.link(o);me.materials.append(m);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.shade_smooth_by_angle(angle=math.radians(suave));o.select_set(False);return o
def contorno(w,h,r,s=14):
    P=[]
    for cx,cy,a in [(w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)]:
        for i in range(s+1):q=math.radians(a+90*i/s);P.append((cx+r*math.cos(q),cy+r*math.sin(q)))
    return P
def pilha(cx,cy,sec,m,tampa=True,suave=30,s=14):
    v=[];f=[]
    for w,h,r,z in sec:
        p=contorno(w,h,max(r,.001),s);k=len(p);v+=[(cx+a,cy+b,z) for a,b in p]
    for j in range(len(sec)-1):
        for i in range(k):f.append((j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i))
    if tampa:f.append(tuple((len(sec)-1)*k+i for i in range(k)))
    me=bpy.data.meshes.new('p');me.from_pydata(v,[],f);return add(me,m,suave)
def filete(w,h,r,z0,z1,b,n=7):
    """bloco com quina arredondada de raio b no alto"""
    q=[(w,h,r,z0)]
    for i in range(n+1):a=pi/2*i/n;d=b*(1-math.cos(a));q.append((w-2*d,h-2*d,max(r-d,.004),z1-b+b*math.sin(a)))
    return q
def torno(cx,cy,per,m,seg=220,dentes=0,prof=0,faixa=(0,0),suave=32,tampa=True):
    v=[];f=[];K=len(per);seg=dentes*4 if dentes else seg
    for j,(r,z) in enumerate(per):
        for i in range(seg):
            q=r-(prof*(.5-.5*math.cos(2*pi*i/4)) if dentes and faixa[0]<=j<=faixa[1] else 0);a=2*pi*i/seg;v.append((q*math.cos(a),q*math.sin(a),z))
    for j in range(K-1):
        for i in range(seg):f.append((j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i))
    if tampa:f.append(tuple((K-1)*seg+i for i in range(seg)))
    me=bpy.data.meshes.new('t');me.from_pydata(v,[],f);o=add(me,m,suave);o.location=(cx,cy,0);return o
def arco(r,z,b,n=6):return [(r-b+b*math.cos(pi/2*i/n),z-b+b*math.sin(pi/2*i/n)) for i in range(n+1)]
# ---------------------------------------------------------------- peças
def botao():  # botão de sintonia: saia preta recartilhada, tampa de alumínio torneado
    cena(360,400);pr=tinta('saia',PRETO,0,.38,Coat_Weight=.25)
    torno(0,.2,[(1.20,0),(1.20,.05)]+arco(1.20,.09,.04),pr)
    torno(0,.2,[(1.13,.09),(1.13,.42)]+arco(1.13,.46,.04),pr,dentes=96,prof=.045,faixa=(0,4))
    al=torneado();torno(0,.2,[(.985,.44),(.985,.56)]+arco(.985,.62,.05)+[(.90,.62),(.885,.607)],al,tampa=False)
    torno(0,.2,[(.885,.607),(.4,.600),(.02,.598)],al)
def tecla(cor,z,rug=.42,b=.07):  # tecla: alvéolo preto e tampa. 9 fatias no CSS
    cena(180,180)
    fu=tinta('fundo',(.006,.006,.007),0,.6);w=1.2
    pilha(0,.1,[(w,w,.16,.001),(w,w,.16,.002)],fu)
    m=tinta('tampa',cor,0,rug,.05,45);pilha(0,.1,filete(w-.05,w-.05,.14,.002,z,min(b,z*.8)),m)
def teclas(cor,nome):
    return {nome:lambda:tecla(cor,.20),nome+'-b':lambda:tecla(cor,.055)}
def redondo(z):
    cena(200,220);torno(0,.1,[(.80,.001),(.80,.002)],tinta('f',(.006,.006,.007),0,.6))
    m=tinta('t',LARANJA,0,.36,.04,45,Coat_Weight=.15);R=2.6;p=[(.77,.002)]+arco(.77,z,.06,7);p+=[(r,z-.0+.045*(1-(r/.71)**2)) for r in [.60,.45,.30,.15,.02]];torno(0,.1,p,m)
def cursor():  # tampa do fader, corre na horizontal
    cena(110,130);m=tinta('c',PRETO,0,.44,.04,60);pilha(0,.1,filete(.46,.72,.06,.05,.34,.05),m)
    for x in (-.15,-.095,.095,.15):pilha(x,.1,[(.022,.60,.01,.338),(.022,.60,.01,.352),(.012,.59,.006,.358)],m)
    pilha(0,.1,[(.035,.66,.004,.338),(.035,.66,.004,.3435)],tinta('l',LARANJA,0,.4))
def chave(on):  # chave de alavanca: porca cromada e haste
    cena(160,160);import mathutils;cr=tinta('cromo',(.82,.81,.80),1,.13)
    torno(0,0,[(.36,0),(.36,.04)]+arco(.36,.06,.02),tinta('arr',(.55,.54,.53),1,.3));torno(0,0,[(.29,.06),(.29,.15)]+arco(.29,.19,.04),cr,seg=6,suave=20)
    torno(0,0,[(.18,.19),(.18,.24)]+arco(.18,.27,.03)+[(.12,.27),(.11,.22)],cr)
    a=math.radians(30)*(1 if on else -1);p=[(.075,0),(.085,.35),(.115,.62)]+[(.115*math.cos(q),.62+.115*math.sin(q)) for q in [pi/2*i/8 for i in range(1,8)]]+[(.004,.735)];o=torno(0,0,p,tinta('haste',(.88,.87,.86),1,.09));o.rotation_euler=(0,a,0);o.location=(0,0,.2)
    for q in S.collection.objects:
        if q.type=='MESH' and not q.is_shadow_catcher:q.location.y+=.12
def _x():pass
def moldura():  # moldura preta de visor, com o vão vazado: a sombra interna sai no alfa
    cena(220,220);m=tinta('m',(.013,.013,.014),0,.33,Coat_Weight=.3);w=1.7
    q=[(w,w,.20,0)]
    for i in range(7):a=pi/2*i/6;q.append((w-.08*(1-math.cos(a)),w-.08*(1-math.cos(a)),.20-.04*(1-math.cos(a)),.10+.04*math.sin(a)))
    q+=[(w-.16,w-.16,.13,.14)];q+=[(w-.22,w-.22,.10,.10),(w-.23,w-.23,.095,-.10)];pilha(0,0,q,m,False)
    for o in list(S.collection.objects):
        if o.is_shadow_catcher:bpy.data.objects.remove(o)
    r=.85;n=40  # chão com o vão rebaixado
    chao(((-r+.12,-r+.12),(r-.12,r-.12)),-.10)
    for b in [((-9,r-.1),(9,9)),((-9,-9),(9,-r+.1)),((-9,-r+.1),(-r+.1,r-.1)),((r-.1,-r+.1),(9,r-.1))]:chao(b)
def parafuso():
    cena(40,40,4);m=tinta('p',(.62,.61,.59),1,.27);torno(0,0,[(.115,0),(.115,.02)]+arco(.115,.045,.02),m)
    pilha(0,0,[(.17,.030,.004,.0455),(.17,.030,.004,.0457)],tinta('f',(.01,.01,.01),0,.8)).rotation_euler=(0,0,math.radians(38))
P={'botao':botao,'cursor':cursor,'chave-1':lambda:chave(1),'chave-0':lambda:chave(0),'moldura':moldura,'parafuso':parafuso,'tocar':lambda:redondo(.22),'tocar-b':lambda:redondo(.07)}
P|=teclas(OSSO,'tecla-osso')|teclas(LARANJA,'tecla-laranja')|teclas((.030,.030,.032),'tecla-preta')
def limpa(f,borda=.09):  # a sombra tem de morrer antes da margem, senao aparece a caixa da imagem
    import numpy as np
    i=bpy.data.images.load(os.path.abspath(f));w,h=i.size;a=np.array(i.pixels[:],dtype=np.float32).reshape(h,w,4);y,x=np.mgrid[0:h,0:w]
    d=np.minimum(np.minimum(x,w-1-x)/w,np.minimum(y,h-1-y)/h);k=np.clip(d/borda,0,1);k=k*k*(3-2*k);al=a[...,3];so=al<.97;base=np.median(np.concatenate([al[2,:],al[-3,:],al[:,2],al[:,-3]]))
    al[so]=np.clip((al[so]-min(base,.25))/(1-min(base,.25)),0,1)*k[so];a[...,3]=al;i.pixels[:]=a.ravel();i.filepath_raw=os.path.abspath(f);i.file_format='PNG';i.save()
if __name__=='__main__':
    for n in nomes or P:P[n]();S.render.filepath=f'{pasta}/{n}.png';bpy.ops.render.render(write_still=True);limpa(S.render.filepath)

