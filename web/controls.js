/* SPDX-License-Identifier: GPL-2.0-or-later */
(function(){
const E=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function spec(key,type){let k=key.toLowerCase(),min=-1e6,max=1e6,step=.01,range=null;if(['fac','factor','roughness','detail roughness','randomness','alpha','hue','position'].includes(k)||(k==='offset'&&type==='Brick')){min=0;max=1;range=[0,1]}if(k==='saturation'||(k==='value'&&type==='HSV')){min=0;max=2;range=[0,2]}if(k==='detail'){min=0;max=15;step=.1;range=[0,15]}if(k==='depth'){min=0;max=10;step=1;range=[0,10]}if(k.includes('frequency')||['steps','pixels'].includes(k)){min=1;max=4096;step=1}if(k==='bias'){min=-1;max=1;range=[-1,1]}if(k==='mortar smooth'||(k==='strength'&&type==='Vignette')){min=0;max=1;range=[0,1]}let custom=Core.catalog[type]?.inputs.find(s=>s.id===key&&Number.isFinite(s.min));if(custom){min=custom.min;max=custom.max;step=custom.step;range=[min,max]}let d=Core.declaration(type,key);if(d){if(d.min!==null)min=d.min;if(d.max!==null)max=d.max;if(d.subtype==='PROP_FACTOR'&&d.min!==null&&d.max!==null)range=[min,max];else if(range)range=[min,max];if(d.type==='Int')step=1}return {min,max,step,range}}
function number(value,o,ev){
 let v=Number(value)||0,w=E('div','numeric-widget'),fill=E('div','numeric-fill'),i=E('input','numeric-entry'),drag=null,editing=false,started=false;
 i.type='text';i.inputMode='decimal';i.setAttribute('aria-label',o.label||'Value');i.title='Drag horizontally; Shift for fine adjustment; click to type';w.append(fill,i);
 function paint(){i.value=String(Number(v.toFixed(4)));fill.style.width=o.range?clamp((v-o.range[0])/(o.range[1]-o.range[0])*100,0,100)+'%':'0%'}
 function set(n){if(!Number.isFinite(n))return;n=clamp(n,o.min,o.max);if(o.step===1)n=Math.round(n);else if(o.step>0)n=Number((Math.round(n/o.step)*o.step).toFixed(6));n=clamp(n,o.min,o.max);if(n===v)return;if(!started){started=true;ev.begin()}v=n;paint();ev.update(v)}
 function end(){if(started){started=false;ev.end()}}
 function commit(){if(!editing)return;editing=false;let n=Number(i.value);if(i.value.trim()&&Number.isFinite(n))set(n);paint();end()}
 i.onpointerdown=e=>{if(e.button!==0||editing)return;e.preventDefault();e.stopPropagation();drag={id:e.pointerId,x:e.clientX,v,moved:false};i.setPointerCapture(e.pointerId)};
 i.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x;if(Math.abs(dx)>3)drag.moved=true;if(!drag.moved)return;let rate=o.range?(o.range[1]-o.range[0])/Math.max(30,i.getBoundingClientRect().width):Math.max(o.step,Math.abs(drag.v)*.005);set(drag.v+dx*rate*(e.shiftKey ? .1 : 1))};
 i.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;let moved=drag.moved;drag=null;if(moved)end();else{editing=true;i.focus({preventScroll:true});i.select()}};
 i.onpointercancel=()=>{drag=null;end()};i.onlostpointercapture=()=>{if(drag){drag=null;end()}};i.onblur=commit;i.onfocus=()=>{if(!drag)editing=true};i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();commit();i.blur()}else if(e.key==='Escape'){e.preventDefault();editing=false;paint();i.blur()}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();set(v+(e.key==='ArrowUp'?1:-1)*o.step);end()}};
 paint();return {element:w,set(n){v=Number(n)||0;if(!editing&&!drag)paint()}};
}
function toHSV(c){let [r,g,b]=c,m=Math.max(r,g,b),n=Math.min(r,g,b),d=m-n,h=0;if(d){h=m===r?((g-b)/d+6)%6:m===g?(b-r)/d+2:(r-g)/d+4;h/=6}return [h,m?d/m:0,m]}
function toRGB([h,s,v]){let f=n=>{let k=(n+h*6)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return [f(5),f(3),f(1)]}
const hex=c=>c.slice(0,3).map(x=>Math.round(clamp(x,0,1)*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const rgba=c=>'rgba('+c.slice(0,3).map(x=>Math.round(clamp(x,0,1)*255)).join(',')+','+clamp(c[3],0,1)+')';
let opened=null;
function color(value,ev){
 let c=[...value],button=E('button','color-swatch'),chip=E('span','swatch-color');button.type='button';button.title='Open color picker';button.setAttribute('aria-label','Color picker');button.append(chip);const swatch=()=>chip.style.background=rgba(c);swatch();
 button.onclick=e=>{
  e.stopPropagation();if(opened){let same=opened.anchor===button;opened.close();if(same)return}
  let pop=E('div','blender-color-popup'),wheelRow=E('div','wheel-row'),wheel=E('div','hsv-wheel'),shade=E('div','wheel-shade'),mark=E('span','wheel-marker'),bar=E('div','value-track'),bm=E('span','value-marker'),tabs=E('div','color-tabs'),rows=E('div','color-channels'),ar=E('div','color-channel'),hr=E('label','hex-row','Hex'),hi=E('input','hex-entry'),sample=E('div','picker-sample');
  pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Color picker');wheel.append(shade,mark);bar.append(bm);wheelRow.append(wheel,bar);hr.append(hi);pop.append(wheelRow,tabs,rows,ar,hr,sample);document.body.append(pop);
  let hsv=toHSV(c),tab='HSV',fields=[],active=false;
  function begin(){if(!active){active=true;ev.begin()}}
  function end(){if(active){active=false;ev.end()}}
  function emit(){begin();c=toRGB(hsv).concat(c[3]);swatch();ev.update([...c]);paint()}
  function paint(){let a=hsv[0]*Math.PI*2-Math.PI/2;mark.style.left=(50+Math.cos(a)*hsv[1]*50)+'%';mark.style.top=(50+Math.sin(a)*hsv[1]*50)+'%';shade.style.opacity=1-clamp(hsv[2],0,1);bar.style.background='linear-gradient(to bottom,'+rgba(toRGB([hsv[0],hsv[1],1]).concat(1))+',black)';bm.style.top=(100-clamp(hsv[2],0,1)*100)+'%';if(document.activeElement!==hi)hi.value='#'+hex(c);sample.style.background=rgba(c);fields.forEach((f,i)=>f.set((tab==='RGB'?c:hsv)[i]));alpha.set(c[3])}
  function pointer(target,update){let id=null;target.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();id=e.pointerId;target.setPointerCapture(id);update(e)};target.onpointermove=e=>{if(id===e.pointerId)update(e)};target.onpointerup=target.onpointercancel=target.onlostpointercapture=()=>{if(id!==null){id=null;end()}}}
  pointer(wheel,e=>{let r=wheel.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;hsv[0]=((Math.atan2(y,x)+Math.PI/2)/(Math.PI*2)+1)%1;hsv[1]=clamp(Math.hypot(x,y),0,1);emit()});
  pointer(bar,e=>{let r=bar.getBoundingClientRect();hsv[2]=clamp(1-(e.clientY-r.top)/r.height,0,1);emit()});
  function channels(){tabs.replaceChildren();rows.replaceChildren();fields=[];for(let t of ['RGB','HSV']){let b=E('button',t===tab?'active':'',t);b.onclick=()=>{tab=t;channels();paint()};tabs.append(b)}let names=tab==='RGB'?['R','G','B']:['H','S','V'];names.forEach((k,j)=>{let row=E('div','color-channel'),f=number((tab==='RGB'?c:hsv)[j],{min:0,max:1,step:.01,range:[0,1],label:k},{begin,update:v=>{if(tab==='RGB'){c[j]=v;hsv=toHSV(c)}else hsv[j]=v;emit()},end});fields.push(f);row.append(E('span','',k),f.element);rows.append(row)})}
  let alpha=number(c[3],{min:0,max:1,step:.01,range:[0,1],label:'Alpha'},{begin,update:v=>{c[3]=v;emit()},end});ar.append(E('span','','A'),alpha.element);
  hi.onchange=()=>{let h=hi.value.replace(/^#/,'');if(/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(h)){c=[0,2,4].map(j=>parseInt(h.slice(j,j+2),16)/255).concat(h.length===8?parseInt(h.slice(6,8),16)/255:c[3]);hsv=toHSV(c);emit();end()}hi.value='#'+hex(c)};
  channels();paint();let r=button.getBoundingClientRect(),pr=pop.getBoundingClientRect();pop.style.left=clamp(r.left,6,Math.max(6,innerWidth-pr.width-6))+'px';pop.style.top=clamp(r.bottom+5,6,Math.max(6,innerHeight-pr.height-6))+'px';
  const outside=e=>{if(!pop.contains(e.target)&&!button.contains(e.target))close()},key=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
  function close(){end();pop.remove();document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',key,true);window.removeEventListener('resize',close);opened=null}
  opened={anchor:button,close};document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',key,true);window.addEventListener('resize',close);
 };return button
}
window.NodeControls={number,color,spec,rgba,closeColor:()=>opened?.close()};
})();