"""Run inside a locally installed Blender. No external Python packages."""
import bpy, sys, json, os, tempfile, base64, math
from mathutils import Vector
action, request, result = sys.argv[sys.argv.index('--')+1:]
data=json.load(open(request,encoding='utf8'))
EXCLUDE={'ShaderNodeBump','ShaderNodeNormal','ShaderNodeNormalMap','ShaderNodeDisplacement','ShaderNodeVectorDisplacement','ShaderNodeBevel','ShaderNodeScript','ShaderNodeGroup','ShaderNodeOutputWorld','ShaderNodeOutputLight','ShaderNodeOutputAOV','ShaderNodeTexIES'}
def allowed(t):
    return t.startswith('ShaderNode') and t not in EXCLUDE and 'Normal' not in t and 'Displacement' not in t
def serial(v):
    if isinstance(v,(str,int,float,bool)) or v is None:return v
    try:return [float(x) for x in v]
    except:return None
def sockets(seq):
    return [{'id':s.identifier,'name':s.name,'type':s.type,'value':serial(getattr(s,'default_value',None))} for s in seq if s.enabled and not s.hide and 'normal' not in s.name.lower() and 'displacement' not in s.name.lower()]
def category(t):
    if t.startswith('ShaderNodeTex') and t!='ShaderNodeTexCoord':return 'Texture'
    if 'Bsdf' in t or 'Volume' in t or t in {'ShaderNodeEmission','ShaderNodeMixShader','ShaderNodeAddShader','ShaderNodeHoldout','ShaderNodeSubsurfaceScattering'}:return 'Shader'
    if t.startswith('ShaderNodeOutput'):return 'Output'
    if any(x in t for x in ['Vector','Mapping','XYZ']):return 'Vector'
    if any(x in t for x in ['RGB','Hue','Gamma','Invert','Bright','Mix','Color']):return 'Color'
    if any(x in t for x in ['Math','Clamp','Range','Curve','Ramp']):return 'Converter'
    return 'Input'
def props(n):
    out=[]
    for p in n.bl_rna.properties:
        if p.is_readonly or p.identifier in {'name','label','location','width','height','dimensions','select','show_options','show_preview','show_texture','hide','mute','use_custom_color','color','parent','active_texture','rna_type','type'}:continue
        if p.type not in {'ENUM','FLOAT','INT','BOOLEAN'} or getattr(p,'is_array',False):continue
        try:
            v=serial(getattr(n,p.identifier))
            opts=[x.identifier for x in p.enum_items] if p.type=='ENUM' else None
            if v is not None:out.append({'key':p.identifier,'value':v,'options':opts})
        except:pass
    if n.bl_idname in {'ShaderNodeRGB','ShaderNodeValue'}:
        out.append({'key':'output_value','value':serial(n.outputs[0].default_value)})
    return out
def catalog():
    m=bpy.data.materials.new('Catalog');m.use_nodes=True;ns=m.node_tree.nodes;ns.clear();out={}
    for t in dir(bpy.types):
        if not allowed(t):continue
        try:
            n=ns.new(t)
            s={'name':n.bl_label or n.name,'category':category(t),'inputs':sockets(n.inputs),'outputs':sockets(n.outputs),'props':props(n)}
            if t=='ShaderNodeValToRGB':
                s['ramp']=[{'position':e.position,'color':list(e.color)} for e in n.color_ramp.elements]
            out[t]=s;ns.remove(n)
        except:pass
    return out
def make_scene(g,preview,size):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    bpy.ops.mesh.primitive_plane_add(size=2);plane=bpy.context.object
    mat=bpy.data.materials.new('Shader 2D');mat.use_nodes=True;plane.data.materials.append(mat);tree=mat.node_tree;tree.nodes.clear();nodes={}
    for spec in g['nodes']:
        t=spec['type']
        if not allowed(t):raise ValueError('Disallowed node '+t)
        n=tree.nodes.new(t);nodes[spec['id']]=n;n.location=(spec['x'],-spec['y']);n.mute=bool(spec.get('muted',False))
        permitted={p['key'] for p in props(n)}
        for k,v in spec.get('props',{}).items():
            if k not in permitted:continue
            try:
                if k=='output_value':n.outputs[0].default_value=v
                else:setattr(n,k,v)
            except (ValueError,TypeError,AttributeError):pass
        for key,v in spec.get('values',{}).items():
            s=next((s for s in n.inputs if s.identifier==key),None)
            if s is not None and hasattr(s,'default_value') and v is not None and 'normal' not in s.name.lower() and 'displacement' not in s.name.lower():
                try:s.default_value=v
                except (ValueError,TypeError,AttributeError):pass
        if t=='ShaderNodeValToRGB':
            ramp=n.color_ramp;stops=sorted(spec.get('ramp',[]),key=lambda s:s['position'])[:32]
            if len(stops)>=2:
                while len(ramp.elements)>2:ramp.elements.remove(ramp.elements[-1])
                for i,stop in enumerate(stops):
                    e=ramp.elements[i] if i<2 else ramp.elements.new(float(stop['position']))
                    e.position=float(stop['position']);e.color=stop['color']
        if t=='ShaderNodeTexImage' and spec.get('asset'):
            raw=spec['asset'];header,encoded=raw.split(',',1)
            if not header.startswith('data:image/') or ';base64' not in header:raise ValueError('Invalid image asset')
            ext={'image/png':'.png','image/jpeg':'.jpg','image/webp':'.webp','image/tiff':'.tif','image/bmp':'.bmp'}.get(header[5:].split(';')[0])
            if not ext:raise ValueError('Unsupported native image type')
            buf=base64.b64decode(encoded,validate=True)
            if len(buf)>25*1024*1024:raise ValueError('Image too large')
            fd,p=tempfile.mkstemp(suffix=ext,dir=os.path.dirname(result));os.close(fd)
            with open(p,'wb') as f:f.write(buf)
            n.image=bpy.data.images.load(p);n.image.pack()
    for l in g['links']:
        a,b=nodes[l['from']],nodes[l['to']]
        o=next((s for s in a.outputs if s.identifier==l['out']),None)
        i=next((s for s in b.inputs if s.identifier==l['input']),None)
        if o is None or i is None:raise ValueError('Missing socket; property changed layout')
        if 'normal' in i.name.lower() or 'displacement' in i.name.lower():raise ValueError('Excluded socket')
        tree.links.new(o,i)
    if preview:
        n=nodes[preview['id']];o=next(s for s in n.outputs if s.identifier==preview['out'])
        target=tree.nodes.new('ShaderNodeOutputMaterial');target.is_active_output=True
        if o.type=='SHADER':tree.links.new(o,target.inputs['Surface'])
        else:
            em=tree.nodes.new('ShaderNodeEmission');tree.links.new(o,em.inputs['Color']);tree.links.new(em.outputs[0],target.inputs['Surface'])
    bpy.ops.object.camera_add(location=(0,0,3));cam=bpy.context.object;cam.rotation_euler=(0,0,0);cam.data.type='ORTHO';cam.data.ortho_scale=2;scene.camera=cam
    scene.world=bpy.data.worlds.new('Studio');scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.5,.5,.5,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.5
    bpy.ops.object.light_add(type='AREA',location=(1,1,3));light=bpy.context.object;light.rotation_euler=(Vector((0,0,0))-light.location).to_track_quat('-Z','Y').to_euler();light.data.energy=400;light.data.shape='DISK';light.data.size=3
    scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True
    scene.render.resolution_x=scene.render.resolution_y=max(64,min(4096,int(size)));scene.render.resolution_percentage=100;scene.render.film_transparent=True;scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.view_settings.view_transform='Standard'
    path=os.path.join(os.path.dirname(result),'render.png');scene.render.filepath=path;bpy.ops.render.render(write_still=True)
    return {'png':'data:image/png;base64,'+base64.b64encode(open(path,'rb').read()).decode('ascii')}
try:
    if action=='catalog':out=catalog()
    elif action=='render':
        g=data['graph']
        if len(g['nodes'])>512 or len(g['links'])>4096:raise ValueError('Graph too large')
        out=make_scene(g,data.get('preview'),data.get('size',512))
    else:raise ValueError('Unknown action')
except Exception as e:out={'error':str(e)}
with open(result,'w',encoding='utf8') as f:json.dump(out,f)
