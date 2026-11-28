// Dedicated fresh-process GPU test; no preceding expensive shader tests.
const {app,BrowserWindow}=require('electron'),path=require('node:path');
app.commandLine.appendSwitch('use-angle','swiftshader');app.commandLine.appendSwitch('enable-unsafe-swiftshader');
app.whenReady().then(async()=>{let win=new BrowserWindow({show:false,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});try{
await win.loadFile(path.resolve(__dirname,'../web/index.html'));
let result=await win.webContents.executeJavaScript(`(async()=>{
 const c=document.createElement('canvas'),r=new GPU.Renderer(c),n=Core.node('Noise',0,0),g={nodes:[n],links:[]};
 n.props.dimensions='3D';n.values.Detail=0;n.values.Scale=4;
 async function sample(){await r.draw(g,{id:n.id,out:'Fac'},64);let px=new Uint8Array(64*64*4);r.gl.readPixels(0,0,64,64,r.gl.RGBA,r.gl.UNSIGNED_BYTE,px);if(r.gl.isContextLost()||r.gl.getError()!==0)throw Error('WebGL error');return px}
 function variation(px){let sum=0;for(let y=0;y<64;y++)for(let x=1;x<64;x++)sum+=Math.abs(px[(y*64+x)*4]-px[(y*64+x-1)*4]);return sum/(64*63)}
 function diff(a,b){let sum=0;for(let i=0;i<a.length;i+=4)sum+=Math.abs(a[i]-b[i]);return sum/(a.length/4)}
 let a=await sample(),programs=r.compileCount;n.values.Scale=32;let b=await sample(),low=variation(a),high=variation(b);
 if(!(low>0.1&&high>low*1.5&&diff(a,b)>3))throw Error('Spatial frequency regression: '+JSON.stringify({low,high,delta:diff(a,b)}));
 if(r.compileCount!==programs)throw Error('Scale update recompiled shader');
 let same=await sample();if(diff(b,same)!==0)throw Error('Noise is not deterministic');
 Core.varyNoiseCoordinates(g,n.id,[11.2,22.3,33.4]);let shifted=await sample();if(diff(b,shifted)<3)throw Error('Coordinate variation did not change noise');
 return {low,high,scaleChange:diff(a,b),coordinateChange:diff(b,shifted),deterministic:true}
})()`);console.log(JSON.stringify(result));app.exit(0)}catch(e){console.error(e);app.exit(1)}});
setTimeout(()=>app.exit(1),120000).unref();
