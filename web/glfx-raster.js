/* MIT-derived CPU adaptations of glfx.js by Evan Wallace.
 * Pinned source: 86ae72acfffcd50774507eb7b69887ba2493dc35. See web/third-party-notices.txt.
 * Triangle blur: normalized separable triangular weights and premultiplied alpha.
 * Unsharp: mix(blurred, original, 1 + strength).
 * Dot screen: upstream rotated sine pattern and tone mapping.
 */
(function(root){
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function triangleBlur(a,w,h,r){r=Math.min(200,Math.max(0,Math.round(r)));if(!r)return new Uint8ClampedArray(a);let src=new Float32Array(a.length),temp=new Float32Array(a.length),out=new Uint8ClampedArray(a.length);
for(let i=0;i<a.length;i+=4){let A=a[i+3]/255;src[i]=a[i]*A;src[i+1]=a[i+1]*A;src[i+2]=a[i+2]*A;src[i+3]=a[i+3]}
const total=(r+1)*(r+1);
function pass(input,output,vertical){let lines=vertical?w:h,len=vertical?h:w;const loc=(line,i,c)=>vertical?(i*w+line)*4+c:(line*w+i)*4+c;
for(let line=0;line<lines;line++)for(let c=0;c<4;c++){let get=i=>input[loc(line,clamp(i,0,len-1),c)],sum=0,left=0,right=0;for(let k=-r;k<=r;k++)sum+=get(k)*(r+1-Math.abs(k));for(let k=-r;k<=0;k++)left+=get(k);for(let k=1;k<=r+1;k++)right+=get(k);for(let i=0;i<len;i++){output[loc(line,i,c)]=sum/total;sum+=right-left;left+=get(i+1)-get(i-r);right+=get(i+r+2)-get(i+1)}}}
pass(src,temp,false);pass(temp,src,true);
for(let i=0;i<a.length;i+=4){let A=src[i+3];out[i+3]=A;for(let c=0;c<3;c++)out[i+c]=A>1e-5?src[i+c]*255/A:0}return out}
function unsharp(a,w,h,r,strength,threshold=0){let b=triangleBlur(a,w,h,r),out=new Uint8ClampedArray(a);for(let i=0;i<a.length;i+=4)for(let c=0;c<3;c++){let d=a[i+c]-b[i+c];out[i+c]=Math.abs(d)>=threshold*255?a[i+c]+d*strength:a[i+c]}return out}
function dotScreen(r,g,b,x,y,angle,size){let s=Math.sin(angle),c=Math.cos(angle),u=(c*x-s*y)*Math.PI/Math.max(.5,size),v=(s*x+c*y)*Math.PI/Math.max(.5,size);return clamp(((r+g+b)/(3*255))*10-5+Math.sin(u)*Math.sin(v)*4,0,1)}
root.GLFXRaster={triangleBlur,unsharp,dotScreen};if(typeof module!=='undefined')module.exports=root.GLFXRaster;
})(globalThis);
