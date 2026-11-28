/* Independent Blender-style image editor camera. No changes to graph or pixels. */
(function(){
 const area=document.getElementById('imagearea'),stage=document.getElementById('imageStage'),canvas=document.getElementById('canvas'),label=document.getElementById('imageZoomLabel');
 let camera={x:0,y:0,scale:1},w=0,h=0,fitted=true,gesture=null,tool='pan',pointers=new Map(),pinch=null;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function paint(){stage.style.transform='translate('+camera.x+'px,'+camera.y+'px) scale('+camera.scale+')';label.textContent=Math.round(camera.scale*100)+'%'}
 function fit(){if(!w||!h||!area.clientWidth||!area.clientHeight)return;camera.scale=clamp(Math.min((area.clientWidth-48)/w,(area.clientHeight-38)/h),.015,16);camera.x=(area.clientWidth-w*camera.scale)/2;camera.y=(area.clientHeight-h*camera.scale)/2;fitted=true;paint()}
 function zoom(factor,x=area.clientWidth/2,y=area.clientHeight/2){if(!Number.isFinite(factor)||factor<=0)return;let old=camera.scale,next=clamp(old*factor,.015,32);camera.x=x-(x-camera.x)*next/old;camera.y=y-(y-camera.y)*next/old;camera.scale=next;fitted=false;paint()}
 function actual(){zoom(1/camera.scale)}
 function sync(){let current=document.getElementById("photoCanvas");let target=current&&!current.hidden?current:canvas;let nw=target.width,nh=target.height;if(!nw||!nh)return;let changed=nw!==w||nh!==h;if(changed){let oldW=w,oldH=h;w=nw;h=nh;stage.style.width=w+'px';stage.style.height=h+'px';if(!oldW||!oldH||fitted||Math.abs(oldW/oldH-w/h)>.001)fit();else{camera.scale=clamp(camera.scale*oldW/w,.015,32);paint()}}}
 function local(x,y){let r=area.getBoundingClientRect();return {x:x-r.left,y:y-r.top}}
 function wheel(e){e.preventDefault();let p=local(e.clientX,e.clientY),delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?area.clientHeight:1);zoom(Math.exp(-delta*.0015),p.x,p.y)}
 area.addEventListener('wheel',wheel,{passive:false});
 area.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(e.pointerType!=='touch'&&![0,1].includes(e.button))return;e.preventDefault();area.focus({preventScroll:true});area.setPointerCapture(e.pointerId);let p=local(e.clientX,e.clientY);pointers.set(e.pointerId,p);if(pointers.size===2){let [a,b]=[...pointers.values()];pinch={distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};gesture=null;return}gesture={id:e.pointerId,x:e.clientX,y:e.clientY,mode:e.button===1?'pan':tool};area.classList.add('dragging')});
 area.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;let p=local(e.clientX,e.clientY);pointers.set(e.pointerId,p);if(pinch&&pointers.size===2){let [a,b]=[...pointers.values()],x=(a.x+b.x)/2,y=(a.y+b.y)/2,d=Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));camera.x+=x-pinch.x;camera.y+=y-pinch.y;zoom(d/pinch.distance,x,y);pinch={distance:d,x,y};return}if(!gesture||gesture.id!==e.pointerId)return;let dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(gesture.mode==='zoom')zoom(Math.exp(-dy*.008),p.x,p.y);else{camera.x+=dx;camera.y+=dy;fitted=false;paint()}gesture.x=e.clientX;gesture.y=e.clientY});
 function stop(e){pointers.delete(e.pointerId);if(pinch){pinch=null;gesture=null}if(gesture?.id===e.pointerId)gesture=null;if(!pointers.size)area.classList.remove('dragging')}
 for(let k of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(k,stop);area.addEventListener('dblclick',e=>{if(!e.target.closest('button'))fit()});area.addEventListener('auxclick',e=>e.preventDefault());
 new ResizeObserver(()=>{if(fitted)fit()}).observe(area);
 const bind=(ids,fn)=>ids.forEach(id=>document.getElementById(id).onclick=fn);
 bind(['imageFit','imageFitQuick'],fit);bind(['imageActual','imageActualQuick'],actual);bind(['imageZoomIn','imagePlus'],()=>zoom(1.25));bind(['imageZoomOut','imageMinus'],()=>zoom(.8));
 function setTool(t){tool=t;area.classList.toggle('zoom-tool',t==='zoom');document.getElementById('panTool').classList.toggle('active',t==='pan');document.getElementById('zoomTool').classList.toggle('active',t==='zoom')}
 bind(['panTool'],()=>setTool('pan'));bind(['zoomTool'],()=>setTool('zoom'));
 window.ImageView={fit,zoom,actual,sync,state:()=>({...camera,width:w,height:h}),pan:(x,y)=>{camera.x+=x;camera.y+=y;fitted=false;paint()}};
})();