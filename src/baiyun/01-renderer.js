'use strict'
const $=s=>document.getElementById(s), screen3d=$('scene'), PI=Math.PI, TAU=2*PI,{cos,sin,abs,hypot,min,max,floor,sqrt,atan2}=Math,clamp=(x,a,b)=>max(a,min(b,x))
let seed=1927
function rng(){seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
const range=(a,b)=>a+(b-a)*rng(),pick=a=>a[floor(rng()*a.length)]
const vec=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{let l=hypot(...a)||1;return a.map(v=>v/l)}
let gl,program,shadowProg,skyProg,staticMesh,dynMesh,atlas,ac,texture,shadow,shadowRes,aniso
const shadowMath=`
const vec3 sun=normalize(vec3(.62,1.,.46));
vec3 shadowCoords(vec3 p){
p.z-=1320.;
vec3 u=normalize(cross(vec3(0,0,1),sun));
return vec3(dot(u,p)/760.,dot(cross(sun,u),p)/1460.,-dot(p,sun)/1760.);
}`
const vertex=`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec3 uv;
uniform vec3 eye,fw,rt,up;
uniform vec2 fov;
out vec3 world,tint,tex,nor,lightPos;
`+shadowMath+`
void main(){
vec3 p=pos-eye;
float z=dot(p,fw);
gl_Position=vec4(dot(p,rt)/fov.x,dot(p,up)/fov.y,(eye.y>9.?z*1.00077-1.92:z*1.000258-.17304),z);
world=pos;tint=color;tex=uv;nor=normal;
lightPos=shadowCoords(pos+normal*.083)*.5+.5;
}`
const fragment=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 world,tint,tex,nor,lightPos;
out vec4 col;
uniform sampler2D atlas;
uniform sampler2DShadow sm;
uniform vec3 eye;
uniform float dusk,time;
`+shadowMath+`
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float gap(vec2 v,float size){
vec2 df=fwidth(v);
vec2 edge=min(fract(v),1.-fract(v));
vec2 l=1.-smoothstep(vec2(0),df+size,edge);
return max(l.x*size/(size+df.x),l.y*size/(size+df.y));}
void main(){
int typ=int(tex.z+.5);
float dist=length(world-eye);
vec3 c=tint;
vec2 p=world.xz;
float alpha=1.;
if(typ==1){vec4 a=texture(atlas,tex.xy);if(a.a<.32) discard;c*=a.rgb;}
if(typ==2 || typ==9){
 vec2 t=p*vec2(1.15,1.85);if(typ==9)t*=1.65;
 t.x+=mod(floor(t.y),2.)*.5;
 c*=.96+.065*hash(floor(t))-.23*gap(t,.018);
}
if(typ==3||typ==7||typ==2||typ==9){
float gr=hash(floor(p*65.));
c*=.965+.07*gr;
if(typ==7)c*=.94+.12*hash(floor(p*3.));}
if(typ==4){
vec2 t=vec2((abs(nor.x)>.5?world.z:world.x)*2.65,world.y*6.);
t.x+=mod(floor(t.y),2.)*.5;
c=c*(.94+.095*hash(floor(t)))+.135*gap(t,.06);}
if(typ==5){
vec3 r=reflect(normalize(world-eye),nor);
c=mix(c,vec3(.68,.89,1.),smoothstep(-.24,.84,r.y)*.87);
c+=.065*step(.975,fract((r.x+r.z+r.y)*4.));}
if(typ==10){vec3 r=reflect(normalize(world-eye),nor);float f=sin(world.z*6.+time*1.5+3.*sin(world.x*1.7+time))+cos(world.x*9.+time*1.2);c=mix(vec3(.18,.49,.46),vec3(.59,.87,.94),clamp(r.y*1.5+.24+f*.10,0.,1.));c+=.11*smoothstep(1.76,2.,f);}
if(typ==8){alpha=.38*max(0.,1.-length(tex.xy*2.-1.));}
vec3 light=vec3(1.);
if(typ!=6 && typ!=8){
float nd=dot(nor,sun);
float sh=1.;
if(nd>0. && max(abs(lightPos.x-.5),abs(lightPos.y-.5))<.498){
 vec3 loc=lightPos;loc.z-=.000055;
 vec2 d=vec2(.000102,0.);
 sh=.25*(texture(sm,loc+d.xyy)+texture(sm,loc-d.xyy)+texture(sm,loc+d.yxy)+texture(sm,loc-d.yxy));
}
float hemi=nor.y*.098;
light=vec3(.706,.775,.865)+hemi+nor.z*.034+nor.x*.021;
light+=vec3(.435,.37,.228)*(max(nd,0.)*.79+.21)*sh*step(.001,nd);
if(typ==5)light=mix(light,vec3(1.),.54);
light*=mix(vec3(1.),vec3(1.04,.78,.76)+vec3(.09,.045,-.01)*nd,dusk);
}
c*=light;
float airScale=1.+max(0.,eye.y-9.)*.009;
 float fogDist=dist/airScale;
 float haze=1.-exp(-.0000058*fogDist*fogDist-.00063*fogDist);
c=mix(c,mix(vec3(.8,.926,1.),vec3(1.,.787,.685),dusk),min(.945,haze));
col=vec4(c,alpha);}`
const skyFrag=`#version 300 es
precision highp float;
uniform vec3 fw,rt,up;
uniform vec2 fov;
uniform float time,dusk;
in vec2 coord;
out vec4 col;
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
vec3 v=normalize(fw+rt*coord.x*fov.x+up*coord.y*fov.y);
float y=max(v.y,0.);
vec3 c=mix(mix(vec3(.88,.959,1.),vec3(1.,.751,.562),dusk),mix(vec3(.179,.538,.969),vec3(.375,.424,.84),dusk),1.-exp(-4.0*y));
vec2 p=v.xz/(.075+y)*1.45+vec2(time*.008,0.);
float a=noise(p)*.58+noise(2.9*p)*.26+noise(p*6.9)*.1+noise(p*15.)*.06;
vec3 cloud=mix(mix(vec3(.7,.844,.978),vec3(.93,.643,.646),dusk),mix(vec3(1.,1.,1.),vec3(1.,.928,.718),dusk),smoothstep(.5,.69,a));
c=mix(c,cloud,smoothstep(.507,.595,a)*smoothstep(.0,.145,y)*.98);
float l=max(0.,dot(v,normalize(vec3(.62,1.-.65*dusk,.46))));
c+=vec3(1.,.92,.696)*(.21*pow(l,8.)+.54*pow(l,92.)+.69*pow(l,1800.));
col=vec4(c,1.);}`
function link(v,f){
 let prog=gl.createProgram()
 for(let [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
 gl.attachShader(prog,sh)}
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 return prog
}
function initGL(){
 gl=screen3d.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:false})
 if(!gl)throw Error('当前浏览器未启用 WebGL 2，请在 Edge 或 Chrome 中开启图形加速，再重新打开。')
 program=link(vertex,fragment)
 shadowProg=link('#version 300 es\nlayout(location=0) in vec3 pos;\n'+shadowMath+'\nvoid main(){gl_Position=vec4(shadowCoords(pos),1.);}', '#version 300 es\nprecision highp float;void main(){}')
 skyProg=link('#version 300 es\nout vec2 coord;void main(){coord=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(coord,1.,1.);}',skyFrag)
 gl.useProgram(program);gl.uniform1i(gl.getUniformLocation(program,'atlas'),0);gl.uniform1i(gl.getUniformLocation(program,'sm'),1)
 atlas=document.createElement('canvas');atlas.width=atlas.height=4096;ac=atlas.getContext('2d')
}
let ax=2,ay=2,ah=0
function sticker(w,h,draw){
 if(ax+w>4094){ax=2;ay+=ah+6;ah=0}
 if(ay+h>4094)throw Error('招牌图集已满')
 ac.save();ac.translate(ax,ay);ac.beginPath();ac.rect(0,0,w,h);ac.clip();draw(ac,w,h);ac.restore()
 let r=[(ax+1)/4096,(ay+1)/4096,(ax+w-1)/4096,(ay+h-1)/4096];ax+=w+6;ah=max(ah,h);return r
}
function upload(){
 gl.activeTexture(gl.TEXTURE0);texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
 gl.generateMipmap(gl.TEXTURE_2D)
 aniso=gl.getExtension('EXT_texture_filter_anisotropic');if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4)
 atlas.width=atlas.height=1
}
let verts=new Float32Array(1200000),idx=0
function room(count){
 if(idx+count>verts.length){let n=new Float32Array(floor(verts.length*1.6));n.set(verts);verts=n}
}
function vertexAt(a,n,c,t,u=0,v=0){
 verts[idx++]=a[0];verts[idx++]=a[1];verts[idx++]=a[2]
 verts[idx++]=n[0];verts[idx++]=n[1];verts[idx++]=n[2]
 verts[idx++]=(c>>16&255)/255;verts[idx++]=(c>>8&255)/255;verts[idx++]=(c&255)/255
 verts[idx++]=u;verts[idx++]=v;verts[idx++]=t
}
function tri(a,b,d,c,t=0,n){
 n=n||norm(cross(vec(b,a),vec(d,a)));room(36)
 vertexAt(a,n,c,t);vertexAt(b,n,c,t);vertexAt(d,n,c,t)
}
function quad(a,b,d,e,c,t=0,n,r=[0,0,1,1]){
 n=n||norm(cross(vec(b,a),vec(d,a)));room(72)
 vertexAt(a,n,c,t,r[0],r[3]);vertexAt(b,n,c,t,r[2],r[3]);vertexAt(d,n,c,t,r[2],r[1])
 vertexAt(d,n,c,t,r[2],r[1]);vertexAt(e,n,c,t,r[0],r[1]);vertexAt(a,n,c,t,r[0],r[3])
}
function box(x,y,z,w,h,l,c,t=0){
 let a=x-w/2,b=x+w/2,d=y-h/2,e=y+h/2,f=z-l/2,g=z+l/2
 let A=[a,d,g],B=[b,d,g],C=[b,e,g],D=[a,e,g],E=[a,d,f],F=[b,d,f],G=[b,e,f],H=[a,e,f]
 quad(A,B,C,D,c,t,[0,0,1]);quad(F,E,H,G,c,t,[0,0,-1]);quad(B,F,G,C,c,t,[1,0,0]);quad(E,A,D,H,c,t,[-1,0,0]);quad(D,C,G,H,c,t,[0,1,0]);if(d>0)quad(A,E,F,B,c,t,[0,-1,0])
}
function flat(x,y,z,w,h,c,t=0){quad([x-w/2,y,z+h/2],[x+w/2,y,z+h/2],[x+w/2,y,z-h/2],[x-w/2,y,z-h/2],c,t,[0,1,0])}
function panel(x,y,z,w,h,r,a=0){
 let X=cos(a)*w/2,Z=-sin(a)*w/2
 quad([x-X,y-h/2,z-Z],[x+X,y-h/2,z+Z],[x+X,y+h/2,z+Z],[x-X,y+h/2,z-Z],0xffffff,1,[sin(a),0,cos(a)],r)
}
function rod(a,b,r,c,s=6,rb=r,t=0){
 let dir=norm(vec(b,a)),u=norm(cross(dir,abs(dir[1])>.95?[1,0,0]:[0,1,0])),v=cross(dir,u)
 let A,B
 for(let i=0;i<=s;i++){
 let C=cos(TAU*i/s),S=sin(TAU*i/s),dx=C*u[0]+S*v[0],dy=C*u[1]+S*v[1],dz=C*u[2]+S*v[2]
 let D=[a[0]+dx*r,a[1]+dy*r,a[2]+dz*r],E=[b[0]+dx*rb,b[1]+dy*rb,b[2]+dz*rb]
 if(i){quad(A,D,E,B,c,t);if(rb>0)tri(b,B,E,c,t,dir);if(a[1]>.01)tri(a,D,A,c,t,dir.map(k=>-k))}
 A=D;B=E}
}
function pole(x,y,z,r,h,c,s=8,rb=r,t=0){rod([x,y,z],[x,y+h,z],r,c,s,rb,t)}
function ball(x,y,z,w,h,l,c,s=7,t=0){
 let a=[x,y+h,z],b=[x,y-h,z],p,q
 for(let i=0;i<=s;i++){
 let u=cos(TAU*i/s)*w,v=sin(TAU*i/s)*l,r=[x+u*.83,y+h*.46,z+v*.83],d=[x+u*.92,y-h*.37,z+v*.92]
 if(i){tri(a,r,p,c,t);quad(p,r,d,q,c,t);tri(b,q,d,c,t)}
 p=r;q=d}
}
function ring(x,y,z,r,th,c,s=32,tilt=false){
 for(let i=0;i<s;i++){
 function pt(k,b){return [x+cos(k*TAU/s)*b,y+(tilt?sin(k*TAU/s)*b:0),z+(tilt?0:sin(k*TAU/s)*b)]}
 quad(pt(i,r),pt(i+1,r),pt(i+1,r-th),pt(i,r-th),c,0,tilt?[0,0,1]:[0,1,0])}
}
function mesh(dyn=false){
 if(!dyn)bakeRoofs()
 let vao=gl.createVertexArray(),buf=gl.createBuffer()
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,48,i*12)}
 let n=idx/12
 if(!dyn)gl.bufferData(gl.ARRAY_BUFFER,verts.subarray(0,idx),gl.STATIC_DRAW)
 idx=0;gl.bindVertexArray(null);return {vao,buf,n}
}
function bake(){
 shadowRes=min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE))
 gl.activeTexture(gl.TEXTURE1)
 shadow=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadow)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,shadowRes,shadowRes,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null)
 for(let [p,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,p,v)
 let fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadow,0)
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.viewport(0,0,shadowRes,shadowRes)
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,2)
 gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(shadowProg);gl.bindVertexArray(staticMesh.vao);gl.drawArrays(gl.TRIANGLES,0,staticMesh.n)
 gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fb)
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
}
let eye=[0,1.62,39],fw,rt,up,fov,viewTime=0,dusk=0,quality=1
function resize(){
 let d=min(devicePixelRatio,1.5,1920/innerWidth,1240/innerHeight)*quality
 screen3d.width=floor(innerWidth*d);screen3d.height=floor(innerHeight*d)
}
function project(x,y,z){
 let d=vec([x,y,z],eye),dot=a=>d[0]*a[0]+d[1]*a[1]+d[2]*a[2],depth=dot(fw)
 return [(dot(rt)/(fov[0]*depth)+1)*innerWidth/2,(1-dot(up)/(fov[1]*depth))*innerHeight/2,depth]
}
function render(){
 let yaw=player.yaw,pitch=player.pitch
 fw=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)];rt=[cos(yaw),0,sin(yaw)];up=cross(rt,fw)
 let a=screen3d.width/screen3d.height,b=clamp(.92/sqrt(a),.60,.96);fov=[a*b,b]
 gl.viewport(0,0,screen3d.width,screen3d.height);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST)
 gl.bindVertexArray(null)
 for(let prog of [skyProg,program]){
 gl.useProgram(prog)
 for(let [k,v] of Object.entries({eye,fw,rt,up,fov,time:viewTime,dusk})){
 let loc=gl.getUniformLocation(prog,k)
 if(typeof v=='number')gl.uniform1f(loc,v);else gl['uniform'+v.length+'fv'](loc,v)}
 if(prog===skyProg)gl.drawArrays(gl.TRIANGLES,0,3)
 }
 gl.enable(gl.DEPTH_TEST);gl.bindVertexArray(staticMesh.vao);visibleDraw()
 idx=0;animateWorld(viewTime)
 gl.bindVertexArray(dynMesh.vao);gl.bindBuffer(gl.ARRAY_BUFFER,dynMesh.buf)
 gl.bufferData(gl.ARRAY_BUFFER,verts.subarray(0,idx),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,idx/12)
}

const stone=0xf6e9d3,white=0xfffdf2,brick=0xce694a,teal=0x176f6a,navy=0x254259,wood=0xb96c3b,ink=0x203b44,glass=0x347997,metal=0x425569,green=0x71ad46,pink=0xfe4495,yellow=0xffc449
let walls=[],buildings=[],trees=[],shrubs=[],roads=[],beds=[],lamps=[],mats={}
