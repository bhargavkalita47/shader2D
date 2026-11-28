// Real WebGL2 compilation/render smoke test. Software ANGLE is enabled for CI.
const {app,BrowserWindow}=require('electron');
const path=require('node:path');
app.commandLine.appendSwitch('use-angle','swiftshader');
app.commandLine.appendSwitch('enable-unsafe-swiftshader');
app.whenReady().then(async()=>{
 const win=new BrowserWindow({show:false,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
 try{
 await win.loadFile(path.resolve(__dirname,'../web/index.html'));
 const result=await win.webContents.executeJavaScript(`(async()=>{
 await mode('web',Core.starter());let canvas=document.createElement('canvas'),renderer=new GPU.Renderer(canvas);function fresh(){renderer.dispose();canvas=document.createElement('canvas');renderer=new GPU.Renderer(canvas)}
 let count=0,failures=[];
 async function check(n,o,label){try{await renderer.draw({nodes:[n],links:[]},{id:n.id,out:o},8);let gl=renderer.gl,px=new Uint8Array(4);gl.readPixels(3,3,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL error');count++;}catch(e){failures.push(label+': '+e.message)}}
 for(const [type,s] of Object.entries(Core.catalog)){if(PhotoCore.nodes[type])continue;const n=Core.node(type,0,0);for(const o of s.outputs)await check(n,o.id,type+'/'+o.id)}
 for(const dimensions of ['1D','2D','3D','4D'])for(const fractal of ['fBM','Multifractal','Hetero Terrain','Hybrid Multifractal','Ridged Multifractal']){if(dimensions==='4D'||renderer.gl.isContextLost())fresh();const n=Core.node('Noise',0,0);Object.assign(n.props,{dimensions,fractal});await check(n,'Color',dimensions+'/'+fractal)}
 fresh();try{let c=document.createElement('canvas');c.width=16;c.height=8;let ctx=c.getContext('2d');ctx.fillStyle='#ff0000';ctx.fillRect(0,0,16,8);let file=await new Promise(ok=>c.toBlob(b=>ok(new File([b],'sample.png',{type:'image/png'}))));let n=await importImageFile(file);if(!n.asset||graph.canvas.width!==16||graph.canvas.height!==8)throw Error('Import did not preserve dimensions');let mix=graph.nodes.find(n=>n.type==='Mix');if(!mix||!graph.links.some(l=>l.from===n.id&&l.to===mix.id))throw Error('Import did not link image');await renderer.draw(graph,null,16);if(canvas.width!==16||canvas.height!==8)throw Error('Incorrect aspect ratio');let before=graph.links.length;selected=new Set([n.id]);detachSelected();if(graph.links.length>=before||!graph.nodes.includes(n))throw Error('Detach did not preserve node');undo();if(graph.links.length!==before)throw Error('Undo detach failed');count++;}catch(e){failures.push('Image import/detach: '+e.message)}
 try{ImageView.sync();ImageView.fit();let a=ImageView.state();ImageView.zoom(1.25,40,40);let b=ImageView.state();if(!(b.scale>a.scale))throw Error('Image zoom did not increase');ImageView.pan(27,-12);let c=ImageView.state();if(c.x!==b.x+27||c.y!==b.y-12)throw Error('Image pan did not move');ImageView.fit();count++}catch(e){failures.push('Image view: '+e.message)}
 fresh();try{let n=Core.node('RGB',0,0);n.props.color=[1,0,0,1];let g={nodes:[n],links:[]};await renderer.draw(g,{id:n.id,out:'Color'},8);let countBefore=renderer.compileCount,px=new Uint8Array(4),gl=renderer.gl;gl.readPixels(3,3,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(px[0]<250||px[1]>5)throw Error('Initial color incorrect');n.props.color=[0,1,0,1];await renderer.draw(g,{id:n.id,out:'Color'},8);gl.readPixels(3,3,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(px[1]<250||px[0]>5||renderer.compileCount!==countBefore)throw Error('Live uniform update failed');count++}catch(e){failures.push('Live GPU: '+e.message)}
 try{let sw=document.querySelector('.color-swatch');if(!sw)throw Error('No color swatch');sw.click();if(!document.querySelector('.hsv-wheel'))throw Error('HSV picker did not open');NodeControls.closeColor();if(!document.querySelector('.numeric-entry'))throw Error('Numeric controls missing');count++}catch(e){failures.push('Node controls: '+e.message)}
 return {count,failures};
 })()`);
 console.log(JSON.stringify(result,null,2));app.exit(result.failures.length?1:0);
 }catch(e){console.error(e);app.exit(1)}
});
setTimeout(()=>{console.error('GPU smoke test timed out');app.exit(1)},180000).unref();
