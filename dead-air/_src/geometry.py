# CPU geometry recipe for WebGL, shared with the Blender export script
import os,math,json
from math import pi,sin,cos
from pathlib import Path
class Vector(tuple):
 def __add__(s,o):return Vector(x+y for x,y in zip(s,o))
 def __mul__(s,k):return Vector(x*k for x in s)
 __rmul__=__mul__
 def normalized(s):return s*(1/math.hypot(*s))
 def cross(s,v):
  x,y,z=s;a,b,c=v
  return Vector((y*c-z*b,z*a-x*c,x*b-y*a))
parts=[];models={}
coal,snow,ochre,zinc,light,led=range(6)
def cube(*args):parts.append(['cube',*args])
def pipe(*args):parts.append(['pipe',*args])
def collect(title):models[title]=parts.copy();parts.clear()
body=Path('relay.py').read_text().split('# Exterior')[1].split('\n',1)[1].split('bpy.ops.wm')[0]
body=body[:body.index('mesh=bpy')]+"""parts.append(['dish',snow,verts,faces])
"""+body[body.index('for i in range(40):pipe'):]
exec(body)
Path('models.json').write_text(json.dumps(models,separators=(',',':')))
