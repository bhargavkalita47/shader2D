(function(root){
const S=(id,type='VALUE',value=0)=>({id,name:id,type,value});
const V=(id,value=[0,0,0])=>S(id,'VECTOR',value), C=(id,value=[.5,.5,.5,1])=>S(id,'RGBA',value);
const prop=(key,value,options)=>({key,value,options});
const N=(name,category,inputs,outputs,props=[])=>({name,category,inputs,outputs,props});
const catalog={
Output:N('Material Output','Output',[C('Surface',[0,0,0,1])],[]),
RGB:N('RGB','Input',[],[C('Color')],[prop('color',[.5,.5,.5,1])]),
Value:N('Value','Input',[],[S('Value')],[prop('value',.5)]),
UV:N('Texture Coordinate','Input',[],[V('UV'),V('Generated')]),
Image:N('Image Texture','Texture',[V('Vector')],[C('Color'),S('Alpha')]),
Noise:N('Noise Texture','Texture',[V('Vector'),S('W'),S('Scale','VALUE',5),S('Detail','VALUE',2),S('Roughness','VALUE',.5),S('Lacunarity','VALUE',2),S('Offset','VALUE',0),S('Gain','VALUE',1),S('Distortion')],[S('Fac'),C('Color')],[prop('dimensions','3D',['1D','2D','3D','4D']),prop('fractal','fBM',['fBM','Multifractal','Hetero Terrain','Hybrid Multifractal','Ridged Multifractal']),prop('normalize',true)]),
WhiteNoise:N('White Noise Texture','Texture',[V('Vector'),S('W')],[S('Value'),C('Color')],[prop('dimensions','3D',['1D','2D','3D','4D'])]),
Voronoi:N('Voronoi Texture','Texture',[V('Vector'),S('Scale','VALUE',5),S('Randomness','VALUE',1)],[S('Distance'),C('Color'),V('Position')]),
Wave:N('Wave Texture','Texture',[V('Vector'),S('Scale','VALUE',5),S('Distortion'),S('Detail','VALUE',2),S('Detail Scale','VALUE',1),S('Detail Roughness','VALUE',.5),S('Phase Offset')],[C('Color'),S('Fac')],[prop('type','Bands',['Bands','Rings']),prop('bands','X',['X','Y','Z','Diagonal']),prop('rings','X',['X','Y','Z','Spherical']),prop('profile','Sine',['Sine','Saw','Triangle'])]),
Gradient:N('Gradient Texture','Texture',[V('Vector')],[C('Color'),S('Fac')],[prop('type','Linear',['Linear','Quadratic','Easing','Diagonal','Radial','Quadratic Sphere','Spherical'])]),
Checker:N('Checker Texture','Texture',[V('Vector'),C('Color 1',[.1,.1,.1,1]),C('Color 2',[.9,.9,.9,1]),S('Scale','VALUE',5)],[C('Color'),S('Fac')]),
Brick:N('Brick Texture','Texture',[V('Vector'),C('Color 1',[.4,.12,.06,1]),C('Color 2',[.7,.3,.12,1]),C('Mortar',[.05,.05,.05,1]),S('Scale','VALUE',5),S('Mortar Size','VALUE',.02),S('Mortar Smooth'),S('Bias'),S('Brick Width','VALUE',.5),S('Row Height','VALUE',.25)],[C('Color'),S('Fac')],[prop('offset',.5),prop('offset_frequency',2),prop('squash',1),prop('squash_frequency',2)]),
Magic:N('Magic Texture','Texture',[V('Vector'),S('Scale','VALUE',5),S('Distortion','VALUE',1)],[C('Color'),S('Fac')],[prop('depth',2)]),
Mapping:N('Mapping','Vector',[V('Vector'),V('Location'),V('Rotation'),V('Scale',[1,1,1])],[V('Vector')],[prop('vector_type','Point',['Point','Texture','Vector'])]),
VectorMath:N('Vector Math','Vector',[V('Vector'),V('Vector 2'),S('Scale','VALUE',1)],[V('Vector'),S('Value')],[prop('operation','ADD',['ADD','SUBTRACT','MULTIPLY','DIVIDE','SCALE','NORMALIZE','DOT_PRODUCT','DISTANCE','LENGTH','CROSS_PRODUCT'])]),
SeparateXYZ:N('Separate XYZ','Converter',[V('Vector')],[S('X'),S('Y'),S('Z')]),
CombineXYZ:N('Combine XYZ','Converter',[S('X'),S('Y'),S('Z')],[V('Vector')]),
Math:N('Math','Converter',[S('Value','VALUE',.5),S('Value 2','VALUE',.5),S('Value 3','VALUE',.5)],[S('Value')],[prop('operation','ADD',['ADD','SUBTRACT','MULTIPLY','DIVIDE','POWER','MINIMUM','MAXIMUM','LESS_THAN','GREATER_THAN','SINE','COSINE','ABSOLUTE','FLOOR','CEIL','FRACT','MODULO','SQRT','MULTIPLY_ADD','SMOOTH_MIN'])]),
Clamp:N('Clamp','Converter',[S('Value','VALUE',.5),S('Min'),S('Max','VALUE',1)],[S('Result')]),
MapRange:N('Map Range','Converter',[S('Value','VALUE',.5),S('From Min'),S('From Max','VALUE',1),S('To Min'),S('To Max','VALUE',1)],[S('Result')],[prop('clamp',true)]),
Ramp:N('Color Ramp','Converter',[S('Fac','VALUE',.5)],[C('Color'),S('Alpha')],[prop('interpolation','Linear',['Linear','Constant','Ease'])]),
Mix:N('Mix Color','Color',[S('Factor','VALUE',.5),C('A'),C('B')],[C('Result')],[prop('blend','Mix',['Mix','Multiply','Screen','Overlay','Add','Subtract','Difference','Darken','Lighten','Divide','Exclusion']),prop('clamp_factor',true),prop('clamp_result',false)]),
Invert:N('Invert Color','Color',[S('Fac','VALUE',1),C('Color')],[C('Color')]),
Gamma:N('Gamma','Color',[C('Color'),S('Gamma','VALUE',1)],[C('Color')]),
Brightness:N('Brightness/Contrast','Color',[C('Color'),S('Bright'),S('Contrast')],[C('Color')]),
HSV:N('Hue/Saturation/Value','Color',[S('Hue','VALUE',.5),S('Saturation','VALUE',1),S('Value','VALUE',1),S('Fac','VALUE',1),C('Color')],[C('Color')]),
BW:N('RGB to BW','Converter',[C('Color')],[S('Val')]),
Separate:N('Separate Color','Converter',[C('Color')],[S('Red'),S('Green'),S('Blue')]),
Combine:N('Combine Color','Converter',[S('Red'),S('Green'),S('Blue')],[C('Color')]),
Alpha:N('Set Alpha','Color',[C('Color'),S('Alpha','VALUE',1)],[C('Color')]),
Emission:N('Emission','Shader',[C('Color'),S('Strength','VALUE',1)],[C('Emission')]),
Vignette:N('Vignette','2D Effects',[C('Color'),S('Strength','VALUE',.6),S('Radius','VALUE',.7)],[C('Color')]),
Posterize:N('Posterize','2D Effects',[C('Color'),S('Steps','VALUE',5)],[C('Color')]),
Pixelate:N('Pixelate','2D Effects',[C('Color'),S('Pixels','VALUE',64)],[C('Color')]),
Blur:N('Blur','2D Effects',[C('Color'),S('Radius','VALUE',4)],[C('Color')]),
Reroute:N('Reroute','Layout',[C('Input')],[C('Output')])
};
const clone=x=>JSON.parse(JSON.stringify(x));
// Keep stable project socket IDs, map original Blender identifiers to UI labels.
function declaration(type,id){let key=type==='Brick'?({'Color 1':'Color1','Color 2':'Color2'}[id]||id):id;return root.BlenderDeclarations?.[type]?.sockets.find(s=>s.direction==='input'&&(s.identifier===key||s.name===key))}
for(let [type,n] of Object.entries(catalog)){for(let s of n.inputs){let d=declaration(type,s.id);if(!d)continue;s.name=d.name;s.blender=d;if(d.default!==null)s.value=clone(d.default)}for(let s of n.outputs){let d=root.BlenderDeclarations?.[type]?.sockets.find(d=>d.direction==='output'&&d.identifier===s.id);if(d)s.name=d.name}}
function socketVisible(n,id){let p=n.props||{};if(['Noise','WhiteNoise'].includes(n.type)){let dim=p.dimensions||'3D';if(id==='Vector')return dim!=='1D';if(id==='W')return dim==='1D'||dim==='4D';if(id==='Offset')return !['fBM','Multifractal'].includes(p.fractal||'fBM');if(id==='Gain')return ['Hybrid Multifractal','Ridged Multifractal'].includes(p.fractal)}if(n.type==='Mapping'&&id==='Location')return (p.vector_type||'Point')!=='Vector';return true}
function propertyVisible(n,key){let p=n.props||{};if(n.type==='Noise'&&key==='normalize')return (p.fractal||'fBM')==='fBM';if(n.type==='Wave'&&key==='bands')return (p.type||'Bands')==='Bands';if(n.type==='Wave'&&key==='rings')return p.type==='Rings';return true}

function node(type,x,y,cat=catalog,id){let s=cat[type];if(!s)throw Error('Unknown node '+type);return {id:id||globalThis.crypto.randomUUID(),type,x,y,values:Object.fromEntries(s.inputs.map(i=>[i.id,clone(i.value)])),props:Object.fromEntries(s.props.map(p=>[p.key,clone(p.value)])),ramp:s.ramp?clone(s.ramp):[{position:0,color:[0,0,0,1]},{position:1,color:[1,1,1,1]}]}}
function connect(g,cat,from,out,to,input){let a=g.nodes.find(n=>n.id===from),b=g.nodes.find(n=>n.id===to);if(!a||!b||!cat[a.type]?.outputs.some(s=>s.id===out)||!cat[b.type]?.inputs.some(s=>s.id===input))return false;let seen=new Set();function reaches(id){if(id===from)return true;if(seen.has(id))return false;seen.add(id);return g.links.filter(l=>l.from===id).some(l=>reaches(l.to))}if(reaches(to))return false;g.links=g.links.filter(l=>!(l.to===to&&l.input===input));g.links.push({from,out,to,input});return true}
function validate(g,cat){if(!g||!Array.isArray(g.nodes)||!Array.isArray(g.links)||g.nodes.length>512||g.links.length>4096)throw Error('Invalid project');let ids=new Set();for(let n of g.nodes){if(ids.has(n.id)||!cat[n.type]||!Number.isFinite(n.x)||!Number.isFinite(n.y))throw Error('Invalid node');ids.add(n.id)}let out={...g,links:[]};for(let l of g.links)if(!connect(out,cat,l.from,l.out,l.to,l.input))throw Error('Invalid link or cycle');return out}
function starter(cat=catalog,mode='web'){let g={version:1,mode,nodes:[],links:[]};let a=node(mode==='native'?'ShaderNodeRGB':'Noise',0,0,cat),b=node(mode==='native'?'ShaderNodeOutputMaterial':'Ramp',270,0,cat);g.nodes.push(a,b);if(mode==='native'){connect(g,cat,a.id,cat[a.type].outputs[0].id,b.id,cat[b.type].inputs.find(s=>s.name==='Surface').id)}else{b.ramp=[{position:0,color:[.025,.035,.065,1]},{position:.5,color:[.18,.29,.44,1]},{position:1,color:[.95,.66,.35,1]}];let c=node('Output',540,0,cat);g.nodes.push(c);connect(g,cat,a.id,'Fac',b.id,'Fac');connect(g,cat,b.id,'Color',c.id,'Surface')}return g}
function attachImage(g,asset,info,cat=catalog){
 let out=g.nodes.find(n=>n.type==='Output');if(!out){out=node('Output',540,0,cat);g.nodes.push(out)}
 let existing=g.links.find(l=>l.to===out.id&&l.input==='Surface');
 let img=node('Image',out.x-520,out.y+230,cat);img.asset=asset;img.assetName=info.name;img.assetWidth=info.width;img.assetHeight=info.height;g.nodes.push(img);
 if(existing){let blend=node('Mix',out.x-250,out.y+130,cat);blend.props.blend='Overlay';blend.values.Factor=.35;g.nodes.push(blend);connect(g,cat,img.id,'Color',blend.id,'A');connect(g,cat,existing.from,existing.out,blend.id,'B');connect(g,cat,blend.id,'Result',out.id,'Surface')}
 else connect(g,cat,img.id,'Color',out.id,'Surface');
 g.canvas={width:info.width,height:info.height};return img;
}
function detachLinks(g,ids){let set=new Set(ids),before=g.links.length;g.links=g.links.filter(l=>!set.has(l.from)&&!set.has(l.to));return before-g.links.length}
function dimensions(g,max){let width=Number(g.canvas?.width)||1,height=Number(g.canvas?.height)||1;if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0){width=height=1}let longest=Math.max(width,height);let edge=max==='original'?(g.canvas?Math.min(4096,longest):1024):Math.max(1,Math.min(4096,Number(max)||1024));return [Math.max(1,Math.round(width/longest*edge)),Math.max(1,Math.round(height/longest*edge))]}
function varyNoiseCoordinates(g,id,offset){
 const n=g.nodes.find(x=>x.id===id);if(!n||n.type!=='Noise')throw Error('Select a Noise Texture');
 if(!Array.isArray(offset)||offset.length!==3||!offset.every(Number.isFinite))throw Error('Invalid coordinate offset');
 const dim=n.props?.dimensions||'3D',wLink=g.links.find(l=>l.to===id&&l.input==='W');
 if(dim==='1D'||dim==='4D'&&!wLink){if(wLink)throw Error('W is linked; adjust the upstream value');n.values.W=offset[2];return n}
 const old=g.links.find(l=>l.to===id&&l.input==='Vector');
 let m=old&&g.nodes.find(x=>x.id===old.from&&x.type==='Mapping'&&x.coordinateVariationFor===id);
 if(!m){m=node('Mapping',n.x-250,n.y);m.coordinateVariationFor=id;g.nodes.push(m);if(old)connect(g,catalog,old.from,old.out,m.id,'Vector');connect(g,catalog,m.id,'Vector',id,'Vector')}
 m.values.Location=offset.slice();return m
}
root.Core={varyNoiseCoordinates,catalog,clone,node,connect,validate,starter,attachImage,detachLinks,dimensions,declaration,socketVisible,propertyVisible};if(typeof module!=='undefined')module.exports=root.Core;
})(globalThis);