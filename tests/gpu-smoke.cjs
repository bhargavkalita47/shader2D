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
 const canvas=document.createElement('canvas'),renderer=new GPU.Renderer(canvas);
 let count=0,failures=[];
 async function check(n,o,label){try{await renderer.draw({nodes:[n],links:[]},{id:n.id,out:o},8);let gl=renderer.gl,px=new Uint8Array(4);gl.readPixels(3,3,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL error');count++;}catch(e){failures.push(label+': '+e.message)}}
 for(const [type,s] of Object.entries(Core.catalog)){const n=Core.node(type,0,0);for(const o of s.outputs)await check(n,o.id,type+'/'+o.id)}
 for(const dimensions of ['1D','2D','3D','4D'])for(const fractal of ['fBM','Multifractal','Hetero Terrain','Hybrid Multifractal','Ridged Multifractal']){const n=Core.node('Noise',0,0);Object.assign(n.props,{dimensions,fractal});await check(n,'Color',dimensions+'/'+fractal)}
 return {count,failures};
 })()`);
 console.log(JSON.stringify(result,null,2));app.exit(result.failures.length?1:0);
 }catch(e){console.error(e);app.exit(1)}
});
setTimeout(()=>{console.error('GPU smoke test timed out');app.exit(1)},180000).unref();
