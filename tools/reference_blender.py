"""Generate linear RGB reference fixtures with an actual Blender build.
Run: blender -b --factory-startup --python tools/reference_blender.py -- reference.json
Development/test-only dependency; never shipped as a runtime requirement.
"""
import bpy, json, os, sys, tempfile
from mathutils import Vector
from pathlib import Path
args=sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
dest=Path(args[0] if args else "reference.json").resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
bpy.ops.mesh.primitive_plane_add(size=2)
plane=bpy.context.object
bpy.ops.object.camera_add(location=(0,0,3))
cam=bpy.context.object
cam.rotation_euler=(0,0,0)
cam.data.type="ORTHO";cam.data.ortho_scale=2;scene.camera=cam
scene.render.engine="CYCLES";scene.cycles.samples=1
scene.render.resolution_x=8;scene.render.resolution_y=8;scene.render.resolution_percentage=100
scene.render.image_settings.file_format="OPEN_EXR";scene.render.image_settings.color_mode="RGBA";scene.render.image_settings.color_depth="32"
scene.view_settings.view_transform="Standard";scene.render.film_transparent=True
mat=bpy.data.materials.new("Reference");mat.use_nodes=True;plane.data.materials.append(mat)
tree=mat.node_tree
cases=[]
def fixture(name,typ,inputs,props,output,web,vector=None):
    tree.nodes.clear()
    n=tree.nodes.new(typ)
    for key,val in props.items():setattr(n,key,val)
    for key,val in inputs.items():n.inputs[key].default_value=val
    if vector is not None:
        v=tree.nodes.new("ShaderNodeCombineXYZ")
        for i,x in enumerate(vector):v.inputs[i].default_value=x
        tree.links.new(v.outputs[0],n.inputs["Vector"])
    if typ=="ShaderNodeRGB":n.outputs[0].default_value=(.2,.4,.6,1)
    e=tree.nodes.new("ShaderNodeEmission")
    o=tree.nodes.new("ShaderNodeOutputMaterial")
    if typ=="ShaderNodeMapping":
        split=tree.nodes.new("ShaderNodeSeparateXYZ")
        tree.links.new(n.outputs[output],split.inputs[0]);tree.links.new(split.outputs[0],e.inputs["Color"])
    else:tree.links.new(n.outputs[output],e.inputs["Color"])
    tree.links.new(e.outputs[0],o.inputs["Surface"])
    with tempfile.TemporaryDirectory() as td:
        scene.render.filepath=os.path.join(td,"reference.exr")
        bpy.ops.render.render(write_still=True)
        im=bpy.data.images.load(scene.render.filepath,check_existing=False)
        idx=(4*8+4)*4;rgb=list(im.pixels[idx:idx+3]);bpy.data.images.remove(im)
    cases.append({"name":name,"graph":web,"expectedLinearRGB":rgb})
def g(nodes,links):return {"version":1,"mode":"web","nodes":nodes,"links":links}
def node(id,t,values=None,props=None):return {"id":id,"type":t,"x":0,"y":0,"values":values or {},"props":props or {}}
def link(a,o,b,i):return {"from":a,"out":o,"to":b,"input":i}
def constant_case(name,typ,inputs,props,output,webtype,webvalues,webprops,webout,vector=None,split=False):
    nodes=[node("n",webtype,webvalues,webprops),node("out","Output")];links=[]
    if vector is not None:
        nodes.append(node("v","CombineXYZ",dict(zip(("X","Y","Z"),vector))))
        links.append(link("v","Vector","n","Vector"))
    if split:
        nodes.append(node("split","SeparateXYZ"))
        links.extend([link("n",webout,"split","Vector"),link("split","X","out","Surface")])
    else:links.append(link("n",webout,"out","Surface"))
    fixture(name,typ,inputs,props,output,g(nodes,links),vector)
constant_case("RGB constant","ShaderNodeRGB",{},{},"Color","RGB",{},{"color":[.2,.4,.6,1]},"Color")
constant_case("Gamma","ShaderNodeGamma",{"Color":(.2,.4,.6,1),"Gamma":2},{},"Color","Gamma",{"Color":[.2,.4,.6,1],"Gamma":2},{},"Color")
constant_case("Invert","ShaderNodeInvert",{"Color":(.2,.4,.6,1),"Fac":.25},{},"Color","Invert",{"Color":[.2,.4,.6,1],"Fac":.25},{},"Color")
for dims,co in [("2D",(.24,.61,0)),("3D",(.24,.61,.17)),("4D",(.24,.61,.17))]:
    inp={"Scale":3,"Detail":2,"Roughness":.5,"Lacunarity":2,"Distortion":.1}
    if dims=="4D":inp["W"]=.37
    constant_case("Noise "+dims,"ShaderNodeTexNoise",inp,{"noise_dimensions":dims,"noise_type":"FBM","normalize":True},"Fac","Noise",inp,{"dimensions":dims,"fractal":"fBM","normalize":True},"Fac",co)
for mode in ["POINT","TEXTURE","VECTOR"]:
    inp={"Location":(.1,.2,.3),"Rotation":(.2,.4,.6),"Scale":(.5,.8,1)}
    constant_case("Mapping "+mode,"ShaderNodeMapping",inp,{"vector_type":mode},"Vector","Mapping",inp,{"vector_type":mode.title()},"Vector",(.3,.2,.1),True)
dest.write_text(json.dumps({"blenderVersion":bpy.app.version_string,"blenderBuildHash":bpy.app.build_hash.decode() if isinstance(bpy.app.build_hash,bytes) else str(bpy.app.build_hash),"cases":cases},indent=2))
print("Wrote",dest)
