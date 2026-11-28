/* SPDX-License-Identifier: GPL-2.0-or-later */
(function(root){
const C=root.Core,S=(id,value=0,min=0,max=1,step=.01)=>({id,name:id,type:'VALUE',value,min,max,step}),K=(id,value=[0,0,0,1])=>({id,name:id,type:'RGBA',value}),P=(key,value,options)=>({key,value,options}),N=(name,category,inputs,props=[],outputs=[K('Color')])=>({name,category,inputs,props,outputs});
const ink=K('Ink',[.04,.04,.04,1]),paper=K('Paper',[.96,.95,.9,1]),image=K('Color',[0,0,0,0]),amount=S('Amount',1);
const nodes={
PhotoSolid:N('Solid Color','Sources',[],[P('color',[.95,.95,.95,1])]),
PhotoGradient:N('Gradient','Sources',[K('Color A',[.08,.08,.08,1]),K('Color B',[.95,.95,.95,1]),S('Angle',0,-180,180,1)]),
PhotoNoise:N('Procedural Grain','Sources',[S('Scale',3,1,128,1),S('Seed',1,0,65535,1),S('Contrast',1,0,3,.01)],[P('kind','Grain',['Grain','Smooth'])]),
PhotoInput:N('Below Layers','Sources',[]),
Dither:N('Dither','Print & Pixel',[image,S('Pixel Size',3,1,32,1),S('Levels',2,2,16,1),S('Strength',1,0,2,.01),S('Tone Contrast',1,.25,3,.01),S('Tone Gamma',1,.2,3,.01),S('Seed',1,0,65535,1),ink,paper],[P('algorithm','Floyd–Steinberg',['Floyd–Steinberg','Atkinson','Jarvis–Judice–Ninke','Stucki','Sierra','Burkes','Bayer 2×2','Bayer 4×4','Bayer 8×8','Random']),P('color_mode','Duotone',['Duotone','RGB']),P('serpentine',true)]),
Threshold:N('Threshold','Print & Pixel',[image,S('Threshold',.5),ink,paper]),
ASCII:N('ASCII Art','Print & Pixel',[image,S('Cell Size',12,5,100,1),S('Contrast',1,0,3,.01),S('Invert',0,0,1,1),ink,paper],[P('characters','Standard',['Standard','Blocks','Numbers']),P('color_mode','Duotone',['Duotone','RGB'])]),
Halftone:N('Halftone','Print & Pixel',[image,S('Cell Size',12,2,120,1),S('Angle',45,-180,180,1),S('Gain',1,0,2,.01),S('Edge Softness',.8,0,3,.05),S('Dot Aspect',1,.3,3,.01),ink,paper],[P('shape','Dots',['Dots','Lines','Squares','Diamonds','Ellipses','Sine screen'])]),
CMYK:N('CMYK Halftone','Print & Pixel',[image,S('Cell Size',9,2,100,1),S('Gain',1,0,2,.01),S('Black',.8),S('Misregister',0,0,20,.1)]),
Hatch:N('Crosshatch','Print & Pixel',[image,S('Spacing',8,2,80,1),S('Angle',45,-180,180,1),S('Thickness',1.3,.2,12,.1),S('Density',.75),S('Edge Softness',.75,0,3,.05),ink,paper],[P('pattern','Crosshatch',['Hatching','Crosshatch','Four directions'])]),
Stipple:N('Stipple','Print & Pixel',[image,S('Spacing',5,1,40,1),S('Size',1.5,.2,20,.1),S('Density',1,0,2,.01),S('Edge Softness',.65,0,3,.05),S('Seed',1,0,65535,1),ink,paper]),
Duotone:N('Duotone','Adjustments',[image,ink,paper,amount]),
Levels:N('Levels','Adjustments',[image,S('Black Point',0),S('White Point',1),S('Midtone',1,.1,5,.01)]),
Exposure:N('Exposure','Adjustments',[image,S('EV',0,-5,5,.01),S('Offset',0,-.5,.5,.01)]),
Curves:N('Tone Curve','Adjustments',[image,S('Shadows',.25),S('Midtones',.5),S('Highlights',.75)]),
Temperature:N('Temperature / Tint','Adjustments',[image,S('Temperature',0,-1,1,.01),S('Tint',0,-1,1,.01)]),
PhotoGrayscale:N('Grayscale','Adjustments',[image,amount]),
PhotoGrain:N('Film Grain','Texture & Distortion',[image,S('Amount',.15),S('Pixel Size',1,1,20,1),S('Seed',1,0,65535,1)],[P('colored',false)]),
Scanlines:N('Scanlines','Texture & Distortion',[image,S('Spacing',5,2,50,1),S('Amount',.35),S('Angle',0,-180,180,1)]),
Chromatic:N('Chromatic Offset','Texture & Distortion',[image,S('Distance',5,0,80,.1),S('Angle',0,-180,180,1)]),
Glitch:N('Slice Glitch','Texture & Distortion',[image,S('Distance',20,0,200,1),S('Spacing',12,1,100,1),S('Chance',.2),S('Seed',1,0,65535,1)]),
Sobel:N('Edge Detect','Detail',[image,S('Strength',1,0,5,.01),ink,paper]),
Sharpen:N('Unsharp Mask','Detail',[image,S('Amount',.6,0,3,.01),S('Radius',2,0,80,.1),S('Threshold',0,0,.5,.005)]),
SoftBlur:N('Triangle Blur','Detail',[image,S('Radius',6,0,100,.1)]),
PhotoTransform:N('Transform','Transform',[image,S('X',0,-2,2,.005),S('Y',0,-2,2,.005),S('Zoom',1,.05,8,.01),S('Angle',0,-180,180,1)],[P('sampling','Bilinear',['Bilinear','Nearest'])]),
PhotoCrop:N('Crop / Frame','Transform',[image,S('Left',0),S('Top',0),S('Right',1),S('Bottom',1)]),
LumaMask:N('Luminance Mask','Masks',[image,S('Low',.15),S('High',.8)],[P('invert',false)]),
RadialMask:N('Radial Mask','Masks',[S('X',.5),S('Y',.5),S('Radius',.4,.01,1.5,.01),S('Feather',.2,0,1,.01)],[P('invert',false)]),
PhotoMask:N('Apply Mask','Masks',[image,K('Mask',[1,1,1,1])]),
PhotoBlend:N('Blend Images','Compositing',[K('A',[0,0,0,0]),K('B',[0,0,0,0]),S('Opacity',1)],[P('mode','Normal',['Normal','Multiply','Screen','Overlay','Soft Light','Hard Light','Darken','Lighten','Difference','Exclusion','Add','Subtract'])])
};
Object.assign(C.catalog,nodes);
const supported=new Set([...Object.keys(nodes),'Output','Image','RGB','Value','Brightness','Gamma','HSV','Invert','Posterize','Pixelate','Blur','Vignette','Mix','Ramp','Alpha','Reroute','Noise','WhiteNoise','Gradient','Checker','Wave','Brick','Magic','Voronoi','Mapping','UV','Math','VectorMath','SeparateXYZ','CombineXYZ','Clamp','MapRange','BW','Separate','Combine','Emission']);
const cpuSupported=new Set([...Object.keys(nodes),'Output','Image','RGB','Value','Brightness','Gamma','HSV','Invert','Posterize','Pixelate','Blur','Vignette','Mix','Ramp','Alpha','Reroute','BW','Separate','Combine','Clamp','MapRange','Math','Emission']);
const effects=Object.keys(nodes).filter(t=>nodes[t].inputs.some(s=>s.id==='Color')&&!['PhotoMask'].includes(t));
const blends=nodes.PhotoBlend.props[0].options;
function project(){return {version:2,mode:'web',photo:true,canvas:{width:1200,height:800},nodes:[],links:[],layers:[]}}
function getLayer(g,id){return g.layers.find(l=>l.id===id)}
function addLayer(g,type='PhotoSolid',info={}){if(!g.photo)throw Error('Use a photo project');let y=g.layers.length*320,src=C.node(type,0,y),out=C.node('Output',520,y);g.nodes.push(src,out);let port=C.catalog[type].outputs[0]?.id;if(!port)throw Error('Invalid layer source');C.connect(g,C.catalog,src.id,port,out.id,'Surface');if(info.asset){Object.assign(src,{asset:info.asset,assetName:info.name,assetWidth:info.width,assetHeight:info.height});if(!g.layers.length)g.canvas={width:info.width,height:info.height}}
let l={id:root.crypto.randomUUID(),name:info.name|| (type==='PhotoInput'?'Adjustment':C.catalog[type].name),source:src.id,output:out.id,visible:true,opacity:1,blend:'Normal',mask:null,adjustment:type==='PhotoInput'};g.layers.push(l);return l}
function insert(g,id,type){let l=getLayer(g,id);if(!l)throw Error('Select a layer');let o=g.nodes.find(n=>n.id===l.output),def=C.catalog[type],input=['Color','Input','A','Fac'].map(k=>def?.inputs.find(s=>s.id===k)).find(Boolean);if(!o||!input||!def.outputs.length)throw Error('Effect needs an image input');let old=g.links.find(x=>x.to===o.id&&x.input==='Surface'),n=C.node(type,o.x,o.y);o.x+=260;g.nodes.push(n);if(old)C.connect(g,C.catalog,old.from,old.out,n.id,input.id);C.connect(g,C.catalog,n.id,def.outputs[0].id,o.id,'Surface');return n}
function layerNodes(g,l){let ids=new Set(),walk=id=>{if(ids.has(id))return;ids.add(id);for(let x of g.links)if(x.to===id)walk(x.from)};walk(l.output);if(l.mask)walk(l.mask.id);return ids}
function removeLayer(g,id){let l=getLayer(g,id);if(!l)return;let ids=layerNodes(g,l);g.layers=g.layers.filter(x=>x.id!==id);let retained=new Set(g.layers.flatMap(x=>[...layerNodes(g,x)]));let remove=new Set([...ids].filter(x=>!retained.has(x)&&!g.links.some(a=>a.from===x&&!ids.has(a.to))));g.nodes=g.nodes.filter(n=>!remove.has(n.id));g.links=g.links.filter(x=>!remove.has(x.from)&&!remove.has(x.to))}
function duplicateLayer(g,id){let l=getLayer(g,id);if(!l)return;let ids=layerNodes(g,l),m=new Map();for(let n of g.nodes.filter(n=>ids.has(n.id))){let a=C.clone(n);a.id=root.crypto.randomUUID();a.y+=320;m.set(n.id,a.id);g.nodes.push(a)}for(let x of [...g.links])if(m.has(x.to)&&m.has(x.from))g.links.push({...x,from:m.get(x.from),to:m.get(x.to)});let copy={...C.clone(l),id:root.crypto.randomUUID(),name:l.name+' copy',source:m.get(l.source),output:m.get(l.output),mask:l.mask?{...l.mask,id:m.get(l.mask.id)}:null};g.layers.splice(g.layers.indexOf(l)+1,0,copy);return copy}
function validate(g){let q=C.validate(g,C.catalog);if(!q.photo)return q;if(!Array.isArray(q.layers)||q.layers.length>32)throw Error('Invalid layer stack');let ids=new Set(),nodeIds=new Set(q.nodes.map(n=>n.id));for(let l of q.layers){if(ids.has(l.id)||!nodeIds.has(l.output)||!nodeIds.has(l.source)||q.nodes.find(n=>n.id===l.output)?.type!=='Output'||!blends.includes(l.blend)||!Number.isFinite(l.opacity)||l.mask&&!nodeIds.has(l.mask.id))throw Error('Invalid layer');ids.add(l.id);l.opacity=Math.max(0,Math.min(1,l.opacity))}return q}
function migrate(g){let q=C.clone(g);if(q.photo)return validate(q);let out=q.nodes.find(n=>n.type==='Output');if(!out){out=C.node('Output',520,0);q.nodes.push(out)}q.photo=true;q.version=2;q.canvas=q.canvas||{width:1024,height:1024};let src=q.nodes.find(n=>n.type==='Image')||q.nodes.find(n=>n.id!==out.id)||out;q.layers=[{id:root.crypto.randomUUID(),name:'Imported graph',source:src.id,output:out.id,visible:true,opacity:1,blend:'Normal',mask:null,adjustment:false}];return validate(q)}
root.PhotoCore={nodes,supported,cpuSupported,effects,blends,project,addLayer,insert,getLayer,removeLayer,duplicateLayer,layerNodes,validate,migrate};if(typeof module!=='undefined')module.exports=root.PhotoCore;
})(globalThis);
