# O aparelho de frente, em pé: imagem da prancha e das quatro etapas. Uso: python3 aparelho-cartaz.py saida.png amostras barro|cor|0|1 [escala%]
import sys;A=sys.argv[:];sys.argv=['x','.',A[2],'nada']
src=open(__file__.replace('cartaz.py','mesa.py')).read();exec(compile(src[:src.index("if modo=='hero':")],'mesa','exec'))
out,modo,esc=A[1],A[3],int(A[4]) if len(A)>4 else 100
M.cena(1200,1500,1);S=M.S;S.camera.data.ortho_scale=10
for o in list(S.collection.objects):
    if o.type=='MESH':bpy.data.objects.remove(o)
liga=modo=='1';f=1.0 if liga else 0
me=bpy.data.meshes.new('chapa');me.from_pydata([(-9,-9,0),(9,-9,0),(9,9,0),(-9,9,0)],[],[(0,1,2,3)]);add(me,tinta('chapa',(.61,.56,.475),0,.42,.02,60))
visor(0,3.55,6.3,1.45,0,f)
knob(0,-.05,2.05,0,-68)
for i in range(41):
    a=math.radians(-135+270*i/40);r=2.52;pt=torno(0,0,[(.036 if i%10 else .058,.001),(.036 if i%10 else .058,.004)],glow((1,.10,.01),.75 if liga and i<=36 else 0,(.62,.07,.01) if i<=36 else (.20,.17,.13)),20);pt.location=(math.sin(a)*r,-.05+math.cos(a)*r,0)
for i in range(4):botao3(-1.35+i*1.22,-3.42,1.02,.86,0,OSSO,.20 if i else .06);torno(-1.35+i*1.22,-3.22,[(.07,(.20 if i else .06)),(.07,(.22 if i else .08)),(.05,(.24 if i else .10))],glow((1,.22,.03),1.6 if liga and not i else 0,(.25,.05,.02)))
torno(-2.85,-3.42,[(.62,.001),(.62,.002)],tinta('f',(.006,.006,.007),0,.6));z=.07;torno(-2.85,-3.42,[(.58,.002)]+arco(.58,.20,.06,7),tinta('t',LARANJA,0,.36,.04,45))
for x,y in ((-3.62,4.62),(3.62,4.62),(-3.62,-4.62),(3.62,-4.62)):
    torno(x,y,[(.13,0),(.13,.02)]+arco(.13,.05,.02),tinta('p',(.62,.61,.59),1,.27));p=pilha(0,0,[(.19,.034,.004,.0505),(.19,.034,.004,.0508)],tinta('q',(.01,.01,.01),0,.8));p.location=(x,y,0);p.rotation_euler=(0,0,.7+x)
S.render.film_transparent=False
if liga:
    for o in S.collection.objects:
        if o.type=='LIGHT':o.data.energy*=.42
    S.world.node_tree.nodes['Background'].inputs[1].default_value=.17
if modo in('barro','cor'):
    for m in bpy.data.materials:
        b=m.node_tree.nodes['Principled BSDF'];c=tuple(b.inputs['Base Color'].default_value)
        for e in list(m.node_tree.links):
            if e.to_node==b:m.node_tree.links.remove(e)
        b.inputs['Metallic'].default_value=0;b.inputs['Coat Weight'].default_value=0;b.inputs['Anisotropic'].default_value=0
        if modo=='barro':b.inputs['Base Color'].default_value=(.58,.57,.55,1);b.inputs['Roughness'].default_value=.9;b.inputs['Emission Strength'].default_value=0
        else:b.inputs['Base Color'].default_value=(0,0,0,1);b.inputs['Specular IOR Level'].default_value=0;b.inputs['Emission Color'].default_value=c;b.inputs['Emission Strength'].default_value=1
    if modo=='cor':S.view_settings.view_transform='Standard'
S.render.resolution_percentage=esc;S.render.filepath=out;bpy.ops.render.render(write_still=True)
