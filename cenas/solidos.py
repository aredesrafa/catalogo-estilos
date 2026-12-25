# Sólidos pintados sob uma lâmpada, comuns às cenas do Bauhaus e do De Stijl. Não se roda sozinho.
import bpy,math
from mathutils import Vector
pi=math.pi;bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def hx(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)];return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)
def prepara(w,h,sam,esc=100,ceu='e9eef5',forca=.35):
    S.render.engine='CYCLES';S.cycles.samples=sam;S.cycles.use_denoising=True;S.cycles.max_bounces=7;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.015;S.cycles.sample_clamp_indirect=6
    S.view_settings.view_transform='Khronos PBR Neutral';S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=esc;S.render.image_settings.file_format='PNG'
    S.world=bpy.data.worlds.new('w');S.world.use_nodes=True;b=S.world.node_tree.nodes['Background'];b.inputs[0].default_value=(*hx(ceu),1);b.inputs[1].default_value=forca
def tinta(nome,cor,ru=.42,veio=.05,gasto=.35,poro=1.):# esmalte sobre madeira: veio quase apagado, quina clareada pelo uso
    m=bpy.data.materials.new(nome);m.use_nodes=True;t=m.node_tree;N=t.nodes.new;L=t.links.new;b=t.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=ru;c=hx(cor)
    g=N('ShaderNodeTexCoord');mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.2,14,14);L(g.outputs['Object'],mp.inputs[0])
    n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=9;L(mp.outputs[0],n.inputs['Vector'])
    n2=N('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=3.1;n2.inputs['Detail'].default_value=5;L(g.outputs['Object'],n2.inputs['Vector'])
    r=N('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.3;r.color_ramp.elements[0].color=(*[max(0,x*(1-veio*3)) for x in c],1);r.color_ramp.elements[1].position=.7;r.color_ramp.elements[1].color=(*[min(1,x*(1+veio*1.5)) for x in c],1);L(n.outputs['Fac'],r.inputs[0])
    bv=N('ShaderNodeBevel');bv.inputs['Radius'].default_value=.02;bv.samples=6;ge=N('ShaderNodeNewGeometry');d=N('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';L(bv.outputs[0],d.inputs[0]);L(ge.outputs['Normal'],d.inputs[1])
    q=N('ShaderNodeMapRange');q.inputs[1].default_value=.995;q.inputs[2].default_value=.90;q.inputs[3].default_value=0;q.inputs[4].default_value=gasto;L(d.outputs['Value'],q.inputs[0])
    k=N('ShaderNodeMath');k.operation='MULTIPLY';L(q.outputs[0],k.inputs[0]);L(n2.outputs['Fac'],k.inputs[1])
    mx=N('ShaderNodeMix');mx.data_type='RGBA';L(k.outputs[0],mx.inputs[0]);L(r.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(*[min(1,x*.45+.42) for x in c],1);L(mx.outputs[2],b.inputs['Base Color'])
    bp=N('ShaderNodeBump');bp.inputs['Strength'].default_value=.09*poro;bp.inputs['Distance'].default_value=.01;L(n.outputs['Fac'],bp.inputs['Height']);L(bv.outputs[0],bp.inputs['Normal']);L(bp.outputs[0],b.inputs['Normal'])
    rr=N('ShaderNodeMapRange');rr.inputs[3].default_value=ru-.06;rr.inputs[4].default_value=ru+.10;L(n2.outputs['Fac'],rr.inputs[0]);L(rr.outputs[0],b.inputs['Roughness']);return m
def fosco(nome,cor,ru=.9,grao=.25,escala=60):# papel, gesso ou cartão
    m=bpy.data.materials.new(nome);m.use_nodes=True;t=m.node_tree;N=t.nodes.new;L=t.links.new;b=t.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=ru;b.inputs['Base Color'].default_value=(*hx(cor),1);b.inputs['Specular IOR Level'].default_value=.25
    g=N('ShaderNodeTexCoord');n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=escala;n.inputs['Detail'].default_value=8;L(g.outputs['Object'],n.inputs['Vector']);bp=N('ShaderNodeBump');bp.inputs['Strength'].default_value=grao;bp.inputs['Distance'].default_value=.004;L(n.outputs['Fac'],bp.inputs['Height']);L(bp.outputs[0],b.inputs['Normal']);return m
def luz_mat(nome,cor,f):
    m=bpy.data.materials.new(nome);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(*hx(cor),1);b.inputs['Emission Strength'].default_value=f;b.inputs['Base Color'].default_value=(*hx(cor),1);return m
def malha(v,f,m,ch=.012,seg=3,liso=False):
    me=bpy.data.meshes.new('m');me.from_pydata(v,[],f);me.materials.append(m);me.validate();o=bpy.data.objects.new('o',me);S.collection.objects.link(o)
    import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    if ch:
        b=o.modifiers.new('b','BEVEL');b.width=ch;b.segments=seg;b.limit_method='ANGLE';b.angle_limit=math.radians(40)
    if liso:
        for p in me.polygons:p.use_smooth=True
        e=o.modifiers.new('e','EDGE_SPLIT') if False else None
    return o
def caixa(x0,x1,y0,y1,z0,z1,m,ch=.012):
    cx,cy,cz=(x0+x1)/2,(y0+y1)/2,(z0+z1)/2;v=[(x-cx,y-cy,z-cz) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)];o=malha(v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,ch);o.location=(cx,cy,cz);return o
def prisma(pts,z0,z1,m,ch=.012):# contorno no plano xy, erguido em z
    n=len(pts);cx=sum(p[0] for p in pts)/n;cy=sum(p[1] for p in pts)/n;h=(z1-z0)/2;v=[(x-cx,y-cy,-h) for x,y in pts]+[(x-cx,y-cy,h) for x,y in pts]
    o=malha(v,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m,ch);o.location=(cx,cy,(z0+z1)/2);return o
def arco(cx,cy,r,a0,a1,n=64):return [(cx+r*math.cos(a0+(a1-a0)*i/n),cy+r*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
def cilindro(x,y,z0,z1,r,m,ch=.012):return prisma(arco(x,y,r,0,2*pi*(1-1/128),127),z0,z1,m,ch)
def esfera(x,y,z,r,m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128,ring_count=64,radius=r,location=(x,y,z));o=bpy.context.object;o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def cone(x,y,z0,r,h,m):
    bpy.ops.mesh.primitive_cone_add(vertices=160,radius1=r,radius2=.01,depth=h,location=(x,y,z0+h/2));o=bpy.context.object;o.data.materials.append(m);bpy.ops.object.shade_smooth_by_angle(angle=math.radians(50)) if hasattr(bpy.ops.object,'shade_smooth_by_angle') else None;return o
def sol(dirv,f,ang=2.,cor='fff1dc'):# dirv: para onde a luz vai
    l=bpy.data.lights.new('s','SUN');l.energy=f;l.angle=math.radians(ang);l.color=hx(cor);o=bpy.data.objects.new('s',l);o.rotation_euler=Vector(dirv).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);return o
def area(p,alvo,tam,f,cor='ffffff'):
    l=bpy.data.lights.new('a','AREA');l.energy=f;l.size=tam;l.color=hx(cor);o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);return o
def camera(p,alvo,lente=50,sx=0,sy=0,foco=None,f=5.6):
    c=bpy.data.cameras.new('c');c.lens=lente;c.shift_x=sx;c.shift_y=sy;o=bpy.data.objects.new('c',c);o.location=p;o.rotation_euler=(Vector(alvo)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);S.camera=o
    if foco:c.dof.use_dof=True;c.dof.focus_distance=(Vector(foco)-Vector(p)).length;c.dof.aperture_fstop=f
    return o
def foto(saida):S.render.filepath=saida;bpy.ops.render.render(write_still=True)
