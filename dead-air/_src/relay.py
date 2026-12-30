"""Run with Blender --background --factory-startup --python relay.py"""
import bpy,math,os
from mathutils import Vector
from math import pi,sin,cos
bpy.ops.wm.read_factory_settings(use_empty=True)
def material(label,rgb,glow=0):
 m=bpy.data.materials.new(label);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 c=tuple((int(rgb[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
 p.inputs['Base Color'].default_value=c
 p.inputs['Roughness'].default_value=.52
 if glow:
  p.inputs['Emission Color'].default_value=c
  p.inputs['Emission Strength'].default_value=glow
 return m
coal=material('Blackened steel','263747');snow=material('Rime','e5f2ff');ochre=material('Rescue orange','de5025');zinc=material('Zinc','8393a0');light=material('Tungsten','ffb04f',3);led=material('Signal','37ffe2',2)
def obj(mat):
 a=bpy.context.object;a.data.materials.append(mat);return a
def cube(m,x,y,z,w,d,h,b=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
 a=obj(m)
 for pt in a.data.vertices:
  pt.co.x*=w;pt.co.y*=d;pt.co.z*=h
 if b:
  mod=a.modifiers.new('rolled lip','BEVEL');mod.width=b;mod.segments=2
  bpy.ops.object.modifier_apply(modifier=mod.name)
 return a
def pipe(m,a,b,r,n=10):
 v=Vector(b)-Vector(a)
 bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=v.length,location=Vector(a)+v/2)
 obj(m).rotation_euler=v.to_track_quat('Z','Y').to_euler()
def collect(title):
 bpy.ops.object.select_all(action='DESELECT')
 parts=[o for o in bpy.context.scene.objects if o.name not in ('Relay','Recorder')]
 for o in parts:o.select_set(True)
 bpy.context.view_layer.objects.active=parts[0];bpy.ops.object.join()
 bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
 bpy.context.object.name=title
# Exterior rain screen, lamps and painted number six
for side in [-1,1]:
 for i in range(29):
  y=-4.9+i*.35
  cube(ochre if i<4 or i>24 else coal,side*6.27,y,3.6,.17,.335,7.2)
 for j in range(7):cube(zinc,side*6.38,0,j+1,.08,10,.04)
 for x in [-5.82,-1.85,1.85,5.82]:
  cube(ochre,x,side*5.29,3.6,.27,.2,7.2)
 for y in [side*5.35]:
  cube(coal,0,y,3.05,3.4,1,.15,.05);cube(light,0,y,2.94,1.6,.18,.065)
  cube(ochre,0,y,3.62,12.55,.15,.8)
  for i in range(13):cube(zinc,i-6,y+side*.1,3.62,.06,.04,.79)
  for x in [-4,4]:cube(light,x,y,1.32,.13,.12,.42)
 for j in range(3):
  cube(snow,side*6.39,.1,2.1+j*1.75,.06,2.2,.32)
 for j in [0,1]:cube(snow,side*6.39,1.05*(-1 if side>0 else 1),2.98+j*1.75,.06,.3,1.7)
 cube(snow,side*6.39,1.05*side,2.98,.06,.3,1.7)
cube(coal,0,0,7.25,13,11.3,.33,.085);cube(snow,0,0,7.45,13.12,11.45,.16,.07)
# Offset rotating head, parabolic reflector, rim and four feed stays
pipe(ochre,(0,0,7.5),(0,0,9.7),.37,20)
for a in range(4):pipe(zinc,(1.6*sin(a*pi/2),1.6*cos(a*pi/2),7.55),(0,0,9.5),.093)
axis=Vector((-.79,-.35,.62)).normalized();u=axis.cross(Vector((0,0,1))).normalized();v=axis.cross(u)
center=Vector((0,0,10.25))
def pt(r,i):return center+r*(u*cos(i*pi/20)+v*sin(i*pi/20))+axis*r*r*.126
verts=[pt(.02+j*.54,i) for j in range(6) for i in range(40)]
faces=[(j*40+i,(j+1)*40+i,(j+1)*40+(i+1)%40,j*40+(i+1)%40) for j in range(5) for i in range(40)]
mesh=bpy.data.meshes.new('Dish');mesh.from_pydata(verts,[],faces);mesh.materials.append(snow)
bpy.context.collection.objects.link(bpy.data.objects.new('Reflector',mesh))
for i in range(40):pipe(zinc,pt(2.72,i),pt(2.72,i+1),.05,6)
for i in range(0,40,10):pipe(coal,pt(2.72,i),center+axis*2.1,.046)
pipe(ochre,center+axis*1.96,center+axis*2.44,.24,16)
for x in (-4.9,4.9):
 pipe(coal,(x,2,7.52),(x,2,13),.08)
 pipe(light,(x,2,13),(x,2,13.37),.13)
 for j in range(4):pipe(zinc,(x-.48,2,10+j*.6),(x+.48,2,10+j*.6),.04)
collect('Relay')
cube(coal,0,0,.45,1,.66,.87,.055)
cube(ochre,0,0,.87,1.14,.78,.24,.07)
cube(zinc,0,0,1,1,.68,.07,.024)
for side in [-1,1]:
 for i in range(9):cube(zinc,0,side*.337,.14+i*.046,.77,.032,.018)
 cube(led,0,side*.353,.64,.64,.03,.092)
 for x in [-.43,.43]:cube(ochre,x,side*.34,.39,.07,.04,.72)
for x in [-.22,.22]:
 pipe(coal,(x,0,1.03),(x,0,1.09),.184,24)
 pipe(light,(x,0,1.09),(x,0,1.1),.085,16)
pipe(coal,(.46,.22,1),(.46,.22,1.71),.017)
pipe(led,(.46,.22,1.7),(.46,.22,1.77),.034)
collect('Recorder')
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Relay.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=os.path.abspath('Relay.glb'),export_format='GLB',export_yup=True)
