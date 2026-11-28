(function(root){
const glsl=`#version 300 es
precision highp float;
precision highp int;
in vec2 uv; out vec4 frag;
uniform vec2 res;
${globalThis.BlenderKernels}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
vec3 vor(vec2 p,float r){vec2 i=floor(p),f=fract(p),best=vec2(0);float dist=1e10;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),j=vec2(hash(i+o),hash(i+o+18.1))*r;float d=length(o+j-f);if(d<dist){dist=d;best=i+o+j;}}return vec3(best,dist);}
vec3 rgbhsv(vec3 c){vec4 K=vec4(0.,-1./3.,2./3.,-1.);vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));float d=q.x-min(q.w,q.y);return vec3(abs(q.z+(q.w-q.y)/(6.*d+1e-10)),d/(q.x+1e-10),q.x);}
vec3 hsvrgb(vec3 c){vec3 p=abs(fract(c.xxx+vec3(0.,2./3.,1./3.))*6.-3.);return c.z*mix(vec3(1.),clamp(p-1.,0.,1.),c.y);}
vec4 gray(float a){return vec4(a,a,a,1.);}
vec2 rot(vec2 p,float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c)*p;}
float safe(float x){return abs(x)<.000001?(x<0.?-.000001:.000001):x;}
`;
const num=x=>Number.isFinite(+x)?(+x).toFixed(7):'0.0';
const literal=(v,type)=>Array.isArray(v)?'vec4('+[v[0],v[1],v[2],v[3]??1].map(num).join(',')+')': 'gray('+num(v)+')';
function compile(g,preview){const cat=Core.catalog;Core.validate(g,cat);let defs=[],images=[],built=new Map(),params=[];const num=x=>{let i=params.length;params.push(Number.isFinite(+x)?+x:0);return 'uP['+i+']'};const literal=(v,type)=>Array.isArray(v)?'vec4('+[v[0],v[1],v[2],v[3]??1].map(num).join(',')+')':'gray('+num(v)+')';const nodes=g.nodes,find=id=>nodes.find(n=>n.id===id);
function fn(n,o){let k=n.id+':'+o;if(built.has(k))return built.get(k);let name='f'+built.size;built.set(k,name);let s=cat[n.type],p={...Object.fromEntries(s.props.map(p=>[p.key,p.value])),...n.props},input=(id,q='p')=>{let l=g.links.find(l=>l.to===n.id&&l.input===id);if(l)return fn(find(l.from),l.out)+'('+q+')';let z=s.inputs.find(i=>i.id===id);if(id==='Vector'&&['Image','Noise','Voronoi','Wave','Gradient','WhiteNoise','Checker','Brick','Magic','Mapping'].includes(n.type))return 'vec4('+q+',0.,1.)';return literal(n.values?.[id]??z?.value,z?.type)};
const I=id=>input(id),F=id=>'('+I(id)+').x',V=id=>'('+I(id)+').xyz',G=x=>'gray('+x+')',P=x=>'vec4('+x+',1.)',uv=()=> '('+I('Vector')+').xy';
let e='vec4(0.,0.,0.,1.)',a,b,c,t;
if(n.muted&&s.inputs.length)e=I(s.inputs[0].id);
else switch(n.type){
case'Output':e=I('Surface');break;
case'RGB':e=literal(p.color);break;case'Value':e=G(num(p.value));break;case'UV':e='vec4(p,0.,1.)';break;
case'Image':{let index=images.findIndex(i=>i.id===n.id);if(index<0){index=images.length;images.push({id:n.id,data:n.asset})}e='texture(tex'+index+','+uv()+')';if(o==='Alpha')e=G(e+'.a');break}
case'Noise':{let dim=parseInt(p.dimensions)||3,q=dim===1?F('W'):dim===2?uv():dim===3?V('Vector'):'vec4('+V('Vector')+','+F('W')+')',kind=Math.max(0,['fBM','Multifractal','Hetero Terrain','Hybrid Multifractal','Ridged Multifractal'].indexOf(p.fractal));a='bnoise_color'+dim+'('+['('+q+'*'+F('Scale')+')',F('Detail'),F('Roughness'),F('Lacunarity'),F('Offset'),F('Gain'),p.normalize?'true':'false',String(kind),F('Distortion')].join(',')+')';e=o==='Color'?a:G(a+'.r');break}
case'WhiteNoise':e='bwhite('+V('Vector')+','+F('W')+','+(parseInt(p.dimensions)||3)+','+(o!=='Color')+')';break;
case'Voronoi':{a='vor('+uv()+'*'+F('Scale')+','+F('Randomness')+')';e=o==='Position'?'vec4('+a+'.xy/max(abs('+F('Scale')+'),.001),0.,1.)':o==='Color'?P('vec3(hash('+a+'.xy),hash('+a+'.xy+13.),hash('+a+'.xy+27.))'):G(a+'.z');break}
case'Wave':e='bwave('+[V('Vector'),F('Scale'),F('Distortion'),F('Detail'),F('Detail Scale'),F('Detail Roughness'),F('Phase Offset'),p.type==='Rings'?1:0,Math.max(0,['X','Y','Z','Diagonal'].indexOf(p.bands)),Math.max(0,['X','Y','Z','Spherical'].indexOf(p.rings)),Math.max(0,['Sine','Saw','Triangle'].indexOf(p.profile))].join(',')+')';break;
case'Gradient':e='bgradient('+V('Vector')+','+Math.max(0,['Linear','Quadratic','Easing','Diagonal','Radial','Quadratic Sphere','Spherical'].indexOf(p.type))+')';break;
case'Checker':e='bchecker('+[V('Vector'),I('Color 1'),I('Color 2'),F('Scale'),o==='Fac'].join(',')+')';break;
case'Brick':e='bbrick('+[V('Vector'),I('Color 1'),I('Color 2'),I('Mortar'),F('Scale'),F('Mortar Size'),F('Mortar Smooth'),F('Bias'),F('Brick Width'),F('Row Height'),num(p.offset),num(p.offset_frequency),num(p.squash),num(p.squash_frequency),o==='Fac'].join(',')+')';break;
case'Magic':e='bmagic('+[V('Vector'),F('Scale'),F('Distortion'),num(p.depth),o==='Fac'].join(',')+')';break;
case'Mapping':e='vec4(rot(('+I('Vector')+').xy*('+I('Scale')+').xy,('+I('Rotation')+').z)+('+I('Location')+').xy,0.,1.)';break;
case'VectorMath':a=V('Vector');b=V('Vector 2');t=p.operation; if(o==='Value')e=G(t==='DOT_PRODUCT'?'dot('+a+','+b+')':t==='DISTANCE'?'distance('+a+','+b+')':'length('+a+')');else e=P(({ADD:a+'+'+b,SUBTRACT:a+'-'+b,MULTIPLY:a+'*'+b,DIVIDE:a+'/max(abs('+b+'),vec3(.000001))',SCALE:a+'*'+F('Scale'),NORMALIZE:'normalize('+a+')',CROSS_PRODUCT:'cross('+a+','+b+')'})[t]||a);break;
case'SeparateXYZ':e=G(V('Vector')+'.'+({X:'x',Y:'y',Z:'z'}[o]||'x'));break;
case'CombineXYZ':e='vec4('+F('X')+','+F('Y')+','+F('Z')+',1.)';break;
case'Math':a=F('Value');b=F('Value 2');c=F('Value 3');e=G(({ADD:a+'+'+b,SUBTRACT:a+'-'+b,MULTIPLY:a+'*'+b,DIVIDE:a+'/safe('+b+')',POWER:'pow(max('+a+',0.),'+b+')',MINIMUM:'min('+a+','+b+')',MAXIMUM:'max('+a+','+b+')',LESS_THAN:'float('+a+'<'+b+')',GREATER_THAN:'float('+a+'>'+b+')',SINE:'sin('+a+')',COSINE:'cos('+a+')',ABSOLUTE:'abs('+a+')',FLOOR:'floor('+a+')',CEIL:'ceil('+a+')',FRACT:'fract('+a+')',MODULO:'mod('+a+',safe('+b+'))',SQRT:'sqrt(max('+a+',0.))',MULTIPLY_ADD:a+'*'+b+'+'+c,SMOOTH_MIN:'min('+a+','+b+')-pow(max('+c+'-abs('+a+'-'+b+'),0.),2.)/(4.*max('+c+',.00001))'})[p.operation]||a);break;
case'Clamp':e=G('clamp('+F('Value')+','+F('Min')+','+F('Max')+')');break;
case'MapRange':a='('+F('Value')+'-'+F('From Min')+')/safe('+F('From Max')+'-'+F('From Min')+')';if(p.clamp)a='clamp('+a+',0.,1.)';e=G('mix('+F('To Min')+','+F('To Max')+','+a+')');break;
case'Ramp':{let stops=[...(n.ramp||[])].sort((a,b)=>a.position-b.position);if(!stops.length)stops=[{position:0,color:[0,0,0,1]}];e=literal(stops[0].color);for(let j=1;j<stops.length;j++){let lo=stops[j-1],hi=stops[j],t=p.interpolation==='Constant'?'step('+num(hi.position)+','+F('Fac')+')':'clamp(('+F('Fac')+'-'+num(lo.position)+')/max('+num(hi.position-lo.position)+',.000001),0.,1.)';if(p.interpolation==='Ease')t='smoothstep(0.,1.,'+t+')';e='mix('+e+','+literal(hi.color)+','+t+')'}if(o==='Alpha')e=G('('+e+').a');break}
case'Mix':a=p.clamp_factor?'clamp('+F('Factor')+',0.,1.)':F('Factor');e='bmix('+[a,I('A'),I('B'),Math.max(0,['Mix','Multiply','Screen','Overlay','Add','Subtract','Difference','Darken','Lighten','Divide','Exclusion'].indexOf(p.blend))].join(',')+')';if(p.clamp_result)e='clamp('+e+',0.,1.)';break;
case'Invert':e='binvert('+F('Fac')+','+I('Color')+')';break;
case'Gamma':e='bgamma('+I('Color')+','+F('Gamma')+')';break;
case'Brightness':e='bbright('+[I('Color'),F('Bright'),F('Contrast')].join(',')+')';break;
case'HSV':a=I('Color');b='rgbhsv('+a+'.rgb)';e='vec4(mix('+a+'.rgb,hsvrgb(vec3(fract('+b+'.x+'+F('Hue')+'-.5),clamp('+b+'.y*'+F('Saturation')+',0.,1.),'+b+'.z*'+F('Value')+')),'+F('Fac')+'),'+a+'.a)';break;
case'BW':e=G('dot('+I('Color')+'.rgb,vec3(.2126,.7152,.0722))');break;
case'Separate':e=G(I('Color')+'.'+({Red:'r',Green:'g',Blue:'b'}[o]||'r'));break;
case'Combine':e='vec4('+F('Red')+','+F('Green')+','+F('Blue')+',1.)';break;
case'Alpha':e='vec4('+I('Color')+'.rgb,'+F('Alpha')+')';break;
case'Emission':e='vec4('+I('Color')+'.rgb*'+F('Strength')+','+I('Color')+'.a)';break;
case'Vignette':e='vec4('+I('Color')+'.rgb*(1.-'+F('Strength')+'*smoothstep(0.,max(.001,'+F('Radius')+'),length(p-.5))),'+I('Color')+'.a)';break;
case'Posterize':a='max(2.,'+F('Steps')+')';e='vec4(floor('+I('Color')+'.rgb*('+a+'-1.)+.5)/('+a+'-1.),'+I('Color')+'.a)';break;
case'Pixelate':a='max(1.,'+F('Pixels')+')';e=input('Color','(floor(p*'+a+')+.5)/'+a);break;
case'Blur':a='('+F('Radius')+'/res)';e='('+I('Color')+'*4.'+['vec2(1,0)','vec2(-1,0)','vec2(0,1)','vec2(0,-1)'].map(v=>'+'+input('Color','p+'+v+'*'+a)).join('')+')/8.';break;
case'Reroute':e=I('Input');break;
}defs.push('vec4 '+name+'(vec2 p){return '+e+';}');return name}
let n=preview?find(preview.id):nodes.find(n=>n.type==='Output');if(!n)throw Error('Add Material Output');let name=fn(n,preview?.out||'');return {source:glsl+(params.length?'\nuniform float uP['+params.length+'];\n':'')+images.map((_,i)=>'uniform sampler2D tex'+i+';').join('\n')+'\n'+defs.join('\n')+'\nvoid main(){frag=clamp('+name+'(uv),0.,1.);}',images,params};
}
class Renderer{
constructor(canvas){this.canvas=canvas;this.gl=canvas.getContext('webgl2',{preserveDrawingBuffer:true,alpha:true,premultipliedAlpha:false});if(!this.gl)throw Error('WebGL2 is required. Enable browser hardware acceleration.');this.generation=0;this.program=null;this.source=null;this.textures=new Map();this.compileCount=0;this.uniformCount=0}
shader(type,src){let gl=this.gl,s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){let msg=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(msg||'Shader compilation failed')}return s}
use(source){let gl=this.gl;if(this.source===source&&this.program)return;let vs,fs,pr;try{vs=this.shader(gl.VERTEX_SHADER,'#version 300 es\nout vec2 uv;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}');fs=this.shader(gl.FRAGMENT_SHADER,source);pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr)||'Shader link failed');if(this.program)gl.deleteProgram(this.program);this.program=pr;this.source=source;this.compileCount++;this.uniformCount=0;for(let i=0;i<gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i++){let u=gl.getActiveUniform(pr,i);if(u?.name==='uP[0]')this.uniformCount=u.size}pr=null}finally{if(pr)gl.deleteProgram(pr);if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs)}}
async draw(g,p,w){let generation=++this.generation,gl=this.gl,{source,images,params}=compile(g,p);if(images.length>gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS))throw Error('Too many image textures');
let decoded=await Promise.all(images.map(i=>{let cached=this.textures.get(i.id);if(cached&&cached.data===i.data)return null;if(!i.data)return null;return new Promise((ok,fail)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(Error('Invalid image'));im.src=i.data})}));if(generation!==this.generation)return false;
this.use(source);let [width,height]=Core.dimensions(g,w);if(this.canvas.width!==width)this.canvas.width=width;if(this.canvas.height!==height)this.canvas.height=height;gl.viewport(0,0,width,height);let pr=this.program;gl.useProgram(pr);gl.uniform2f(gl.getUniformLocation(pr,'res'),width,height);if(this.uniformCount){let loc=gl.getUniformLocation(pr,'uP[0]');if(loc!==null)gl.uniform1fv(loc,new Float32Array(params.slice(0,this.uniformCount)))}
let ids=new Set(images.map(i=>i.id));for(let [id,t] of this.textures)if(!ids.has(id)){gl.deleteTexture(t.texture);this.textures.delete(id)}
images.forEach((i,index)=>{let cached=this.textures.get(i.id);gl.activeTexture(gl.TEXTURE0+index);if(!cached||cached.data!==i.data){if(cached)gl.deleteTexture(cached.texture);let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);let im=decoded[index];if(im)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));cached={data:i.data,texture:t};this.textures.set(i.id,cached)}else gl.bindTexture(gl.TEXTURE_2D,cached.texture);gl.uniform1i(gl.getUniformLocation(pr,'tex'+index),index)});gl.drawArrays(gl.TRIANGLES,0,3);return true}
}
root.GPU={compile,Renderer};
})(globalThis);