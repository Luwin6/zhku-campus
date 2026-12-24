'use strict'
const $=s=>document.getElementById(s), screen3d=$('scene'), PI=Math.PI, TAU=2*PI,{cos,sin,abs,hypot,min,max,floor,sqrt,atan2}=Math,clamp=(x,a,b)=>max(a,min(b,x))
let seed=1927
function rng(){seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
const range=(a,b)=>a+(b-a)*rng(),pick=a=>a[floor(rng()*a.length)]
const vec=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{let l=hypot(...a)||1;return a.map(v=>v/l)}
let gl,program,shadowProg,skyProg,staticMesh,dynMesh,atlas,ac,texture,shadow,shadowRes,aniso
const shadowMath=`
const vec3 sun=normalize(vec3(.88,1.,.58));
vec3 shadowCoords(vec3 p){
p.z+=107.;p.x+=17.;
vec3 u=normalize(cross(vec3(0,0,1),sun));
return vec3(dot(u,p)/235.,dot(cross(sun,u),p)/345.,-dot(p,sun)/410.);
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
gl_Position=vec4(dot(p,rt)/fov.x,dot(p,up)/fov.y,(eye.y>9.?z*1.00077-1.92:z*1.00034-.17304),z);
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
uniform float dusk;
`+shadowMath+`
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float gap(vec2 v,float size){
vec2 df=fwidth(v);
vec2 edge=min(fract(v),1.-fract(v));
vec2 l=1.-smoothstep(vec2(0),df+size,edge);
return max(l.x*size/(size+df.x),l.y*size/(size+df.y));}
uniform sampler2D grit,ambientField;uniform float brass;
float sat(float a){return clamp(a,0.,1.);}
vec3 earth(vec3 c,float factor){return mix(vec3(dot(c,vec3(.232,.68,.088))),c,factor);}
vec3 surroundings(vec3 v,vec2 local){
 float b=smoothstep(-.08,.19,v.y);
 vec3 sky=mix(vec3(.76,.82,.84),vec3(.30,.49,.65),smoothstep(.0,.75,v.y));
 float s=atan(v.x,v.z);
 float strip=s*9.+local.x*.11;
 float roof=.015+.077*hash(vec2(floor(strip),3.));
 float tower=step(v.y,roof)*step(-.27,v.y);
 float openings=step(.28,fract(strip*6.))*step(.4,fract(v.y*36.));
 vec3 reflected=mix(vec3(.34,.37,.36),sky,b);
 reflected=mix(reflected,vec3(.45,.46,.46)-.17*openings,.88*tower);
 float trees=texture(grit,vec2(s,v.y)*.54+.329).g*.16+texture(grit,vec2(s,v.y)*.146).b*.29-.24;
 float silhouette=smoothstep(-.03,.016,trees-v.y-.012);
 return mix(reflected,vec3(.102,.172,.138)+.18*texture(grit,vec2(s,v.y)*.42).ggg,silhouette);
}
void main(){
 int typ=int(tex.z+.5);
 bool leaves=(typ==11||typ==12);
 float dist=length(world-eye);
 vec3 c=tint,N=normalize(nor);
 vec2 p=world.xz;
 vec2 plane=vec2(dot(world.xz,vec2(N.z,-N.x)),world.y);
 vec2 uv=abs(N.y)>.74?p:plane;
 vec3 fine=texture(grit,uv*.315).rgb;
 vec3 wide=texture(grit,uv*.063).rgb;
 float alpha=1.,reflectivity=0.;
 if(typ==1||leaves||typ==13){
  vec4 a=texture(atlas,tex.xy);
  if(a.a<(leaves?mix(.45,.20,smoothstep(17.,92.,dist)):.32))discard;
  c*=a.rgb;
  if(typ==13){
   float glassMask=step(a.r+.018,a.b)*step(a.r+.012,a.g)*step(a.r,.66);
   reflectivity=glassMask*.81;
   c*=.97+.18*(wide.b-.5)+.09*(fine.g-.5);
  }
 }else if(typ==2 || typ==9){
  vec2 t=p*(typ==9?vec2(2.15,3.9):vec2(1.56,2.9));
  t.x+=mod(floor(t.y),2.)*.5;
  float grain=hash(floor(t));
  c=earth(c,.6)*(.83+.112*grain+.18*(wide.b-.5)+.14*(wide.g-.5)+.19*(fine.g-.5)+.17*(fine.r-.5));
  c*=1.-.35*gap(t,.014);
  c+=.047*gap(t+.023,.019);
 }else if(typ==3){
  float wear=smoothstep(.29,.65,wide.b*.68+fine.b*.32);
  float chips=(fine.r-.5)*.163+(fine.g-.5)*.11+(wide.g-.5)*.10;
  c=earth(c,.83)*(.729+.11*wear+chips+.102*(fine.b-.5));
  c+=.07*max(0.,fine.r-.716);
  c*=1.-.10*smoothstep(.54,.85,texture(grit,p*.18).b);
 }else if(typ==7){
  float moss=.21*(wide.g-.5)+.32*(fine.b-.5)+.42*(fine.g-.5)+.48*(fine.r-.5);
  c=mix(c,vec3(.27,.33,.15),.34+.39*wide.b)*(.77+moss);
 }else if(typ==4){
  vec2 t=vec2(plane.x*3.94,world.y*9.);
  t.x+=mod(floor(t.y),2.)*.5;
  c=earth(c,.79)*(.88+.17*hash(floor(t))+.17*(fine.g-.5))+.135*gap(t,.055);
 }else if(typ==5){reflectivity=.89;}
 else if(typ==8){alpha=.49*max(0.,1.-length(tex.xy*2.-1.));}
 else if(typ==10){
  float line=sin(world.y*61.+wide.g*3.4+fine.g*1.4);
  c*=.85+.23*(fine.r-.5)+.27*(wide.g-.5)+.12*line*(1.-smoothstep(0.,22.,dist));
  c*=1.-.21*step(.89,line);
 }else if(typ==14){
  float ripple=sin(plane.x*4.+texture(grit,plane*vec2(.24,.073)).g*6.);
  c*=.87+.14*(fine.r-.5)+.19*(fine.b-.5)+.09*ripple;
 }else if(typ==0){
  c*=.98+.17*(fine.g-.5)+.12*(wide.g-.5)+.10*(wide.b-.5)+.11*(fine.r-.5);
 }
 // Fired white porcelain with subtle mortar, a damp plinth and streaks below the planters.
if(typ==15){
 vec2 cm=uv*vec2(14.0,17.0);
 float seam=gap(cm,.043);
 vec3 n=texture(grit,uv*.079).rgb;
 vec3 dirt=texture(grit,vec2(uv.x*.185,uv.y*.006)).rgb;
 float patina=(fine.r-.5)*.048+(fine.g-.5)*.045+(n.b-.5)*.039;
 float stain=(1.-smoothstep(.05,.68,world.y))*(.164+.49*(dirt.b-.43));
 c*=clamp(.982-.091*seam+patina-stain,.53,1.03);
 float streaks=0.;
 for(int j=0;j<3;j++){
  float t=10.49+float(j)*3.185-world.y;
  streaks+=step(.0,t)*(1.-smoothstep(.0,1.7,t))*(.017+.054*dirt.g+.038*dirt.b);
 }
 c*=1.-streaks*smoothstep(.39,.7,dirt.g)*smoothstep(.21,.65,wide.b);
}
if(typ==16){reflectivity=.34;c*=.69+fine.g*.18;}
if(typ==17){
 vec2 t=p*vec2(1.11,1.68);
 c*=.94+.044*hash(floor(t))+.128*(wide.b-.5)+.125*(fine.g-.5)+.114*(fine.r-.5)-.19*gap(t,.008);
}
if(typ==18){c=mix(vec3(.735,.104,.071),vec3(.924,.717,.319),brass);}
if(typ==19)c*=.79+fine.g*.23;
if(typ==20)c*=.82+.36*fine.r;
if(typ==21)c*=.895+.23*fine.g;
if(typ==22)c*=.78+.26*wide.g+.38*(fine.r-.5)+.36*(fine.g-.5)+.34*(wide.b-.52);
if(typ==23||typ==24){
 vec2 st=typ==23?uv*vec2(11.,12.):uv*vec2(1.,1.86);
 vec3 dry=texture(grit,uv*vec2(.204,.008)).rgb;
 float rain=.083*smoothstep(.41,.84,dry.b)*(.32+.68*wide.g);
 c*=.994+.10*(fine.r-.5)+.102*(wide.g-.5)+.063*(fine.g-.5)-rain;
 c*=1.-(typ==23?.162:.117)*gap(st,typ==23?.046:.009);
 c*=1.-.14*(1.-smoothstep(.05,.55,world.y));
}
if(typ==25){
 reflectivity=.63;
 c*=.79+.17*wide.r+.083*fine.r;
 float blinds=step(.55,hash(floor(vec2(uv.x*.79,world.y/3.44))));
 c+=vec3(.105,.084,.06)*blinds*(.72+.27*cos(uv.x*52.));
}
if(typ==26)c*=.9+.13*fine.g;

 float ao=texture(ambientField,(p+vec2(282.,364.))/512.).r;
 float low=1.-smoothstep(.08,2.35,world.y);
 if(typ!=6 && typ!=8){
  float nd=dot(N,sun);
  vec3 loc=lightPos;loc.z-=.000051;
  float sh=1.;
  if((nd>0.||leaves)&&max(abs(loc.x-.5),abs(loc.y-.5))<.498){
   vec2 d=vec2(.000149,.000074);
   sh=.25*(texture(sm,loc+vec3(d,0))+texture(sm,loc-vec3(d,0))+texture(sm,loc+vec3(d.y,-d.x,0))+texture(sm,loc+vec3(-d.y,d.x,0)));
  }
  float hemi=N.y*.096;
  vec3 light=vec3(.531,.577,.663)+hemi+N.z*.041+N.x*.027;
  light+=vec3(.609,.534,.426)*(.06+.94*max(nd,0.))*sh*step(.0,nd);
  if(leaves){
   light=vec3(.493,.56,.592)+vec3(.563,.558,.344)*(.50+.50*abs(nd))*sh;
   float s=sat(dot(normalize(world-eye),sun));
   light+=vec3(.41,.34,.032)*sh*pow(s,3.);
   c=earth(c,.90)*(1.096+.16*(fine.b-.5));
  }
  if(typ==13||typ==0||typ==14)c*=1.-low*.24*(.35+wide.g);
  if(typ==15)light=mix(light,vec3(.878,.896,.922)+.049*N.y+.065*max(0.,nd)*sh,.75);
 if(typ==15){
  vec3 here=world-vec3(40.832,0.,-164.205);
  float ld=dot(here.xz,vec2(-.932687,.360683));
  float lx=dot(here.xz,vec2(.360683,.932687));
  light*=.944+.056*sh;
  if(lx>-6.61&&lx<6.32&&world.y>10.47&&world.y<19.01)light*=1.-.65*smoothstep(.0,.41,-ld);
  if(lx>-7.71&&lx<7.71&&world.y<4.41)light*=1.-.32*smoothstep(.0,2.,-ld);
 }
 if(typ==18||typ==19)light=vec3(.827,.843,.841)+.13*max(nd,0.)+.14*N.y;
 if(typ==16)light*=.85;
 if(typ==23||typ==24)light=mix(light,vec3(.863,.871,.869)+.07*N.y+.07*nd*sh,.68);
 if(typ==26)light=max(light,vec3(.954,.8,.786));
 if(world.z< -17. && (typ==0||typ==4||typ==14||typ==1||typ==25))light=mix(light,vec3(.816,.837,.86)+.11*N.y,.353);
 if(typ==25&&world.z< -20.)light=mix(light,vec3(.94),.21); if(world.z< -17.&&leaves)light=mix(light,vec3(.73,.81,.693),.27);
 if(typ==22)light=max(light,vec3(.93,1.,.91));
 if(typ==15)light=mix(light,vec3(.95,.956,.962),.211);
 if(leaves)light=mix(light,vec3(.743,.826,.707),.27*(1.-smoothstep(22.,48.,distance(world.xz,vec2(29.,-165.)))));
 c*=light*(1.-low*(1.-ao)*(typ==15?.52:.95));
  if(reflectivity>.01){
   vec3 v=normalize(world-eye);
   vec3 r=reflect(v,N);
   vec3 env=surroundings(r,plane);
   float fres=pow(max(0.,1.-abs(dot(v,N))),3.);
   c=mix(c,env*vec3(.72,.80,.83),reflectivity*(.26+.52*fres));
   c+=.13*pow(sat(dot(r,sun)),32.);
  }
  if(typ==3||typ==2||typ==9){
   vec3 r=reflect(normalize(world-eye),N);
   c+=pow(sat(dot(r,sun)),10.)*sh*vec3(.13,.112,.09)*(.45+fine.g);
  }
  c*=mix(vec3(1.),vec3(1.065,.791,.677)+vec3(.095,.08,.02)*nd,dusk);
 }
 float airScale=1.+max(0.,eye.y-9.)*.009;
 float fogDist=dist/airScale;
 float edge=max(abs(world.x)/256.,abs(world.z+105.)/304.);
 fogDist+=smoothstep(15.,110.,eye.y)*smoothstep(.87,1.9,edge)*650.;
 float haze=1.-exp(-.000008*fogDist*fogDist-.00143*fogDist);
 c=earth(c,typ==1?1.:.954);
 c=mix(c,mix(vec3(.79,.848,.87),vec3(1.,.787,.685),dusk),min(.954,haze));
 c+=vec3(.015,.009,-.002);
 col=vec4(clamp(c,0.,1.),alpha);
}`
const skyFrag=`#version 300 es
precision highp float;
uniform vec3 fw,rt,up;
uniform vec2 fov;
uniform float time,dusk; uniform vec3 eye;
in vec2 coord;
out vec4 col;
float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
 vec3 v=normalize(fw+rt*coord.x*fov.x+up*coord.y*fov.y);
 float y=max(v.y,0.);
 vec3 h=mix(vec3(.83,.879,.894),vec3(1.,.783,.652),dusk);
 vec3 c=mix(h,mix(vec3(.23,.484,.703),vec3(.352,.376,.522),dusk),1.-exp(-3.54*y));
 vec2 p=v.xz/(.106+y)*1.65+vec2(time*.0031,0.);
 float a=0.,b=.51;
 for(int i=0;i<7;i++){a+=noise(p)*b;p=mat2(1.74,-1.21,1.21,1.74)*p+.66;b*=.51;}
 vec3 cloud=mix(mix(vec3(.69,.749,.786),vec3(.74,.58,.53),dusk),mix(vec3(1.,.987,.959),vec3(1.,.888,.741),dusk),smoothstep(.51,.685,a));
 c=mix(c,cloud,smoothstep(.465,.66,a)*smoothstep(0.,.18,y)*.94);
 float l=max(0.,dot(v,normalize(vec3(.88,1.-.72*dusk,.58))));
 c+=vec3(1.,.921,.741)*(.31*pow(l,7.)+.55*pow(l,92.)+.7*pow(l,2500.));
 c=mix(c, mix(vec3(.869,.926,.987),vec3(.992,.997,1.),smoothstep(.37,.72,a)),(1.-smoothstep(29.,59.,distance(eye.xz,vec2(29.,-165.))))*(1.-dusk)*.888);
col=vec4(c,1.);
}`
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
 shadowProg=link('#version 300 es\nlayout(location=0) in vec3 pos;layout(location=3) in vec3 uv;out vec3 st;\n'+shadowMath+'\nvoid main(){st=uv;gl_Position=vec4(shadowCoords(pos),1.);}', '#version 300 es\nprecision highp float;in vec3 st; uniform sampler2D atlas;void main(){if(st.z>10.5&&st.z<12.5&&texture(atlas,st.xy).a<.39)discard;}')
 skyProg=link('#version 300 es\nout vec2 coord;void main(){coord=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(coord,1.,1.);}',skyFrag)
 gl.useProgram(program);gl.uniform1i(gl.getUniformLocation(program,'atlas'),0);gl.uniform1i(gl.getUniformLocation(program,'sm'),1)
 atlas=document.createElement('canvas');atlas.width=atlas.height=4096;ac=atlas.getContext('2d')
}
let ax=2,ay=2,ah=0;const tops=new Uint16Array(512)
function sticker(w,h,draw){
 let span=Math.ceil((w+6)/8),level=99999,ix=0
 for(let i=0;i<=512-span;i++){
 let top=0;for(let j=i;j<i+span;j++){top=max(top,tops[j]);if(top>=level)break}
 if(top<level){ix=i;level=top}
 }
 ax=3+ix*8;ay=level+3;ah=max(ah,ay+h)
 if(ay+h>4094)throw Error("atlas overflow "+(ay+h))
 tops.fill(ay+h+3,ix,ix+span)
 ac.save();ac.translate(ax,ay);ac.beginPath();ac.rect(0,0,w,h);ac.clip();draw(ac,w,h);ac.restore()
 let r=[(ax+1)/4096,(ay+1)/4096,(ax+w-1)/4096,(ay+h-1)/4096];ax+=w+6;ah=max(ah,h);return r
}
// Three repeatable scales of edge-filtered roughness. No external files.
let artSeed=19750519
function sample(){artSeed=Math.imul(artSeed,1664525)+1013904223|0;return (artSeed>>>0)/4294967296}
function randomBetween(a,b){return a+(b-a)*sample()}
function artistColor(a){return a[floor(a.length*sample())]}
function secondaryTexture(slot,name,src,repeat){
 gl.activeTexture(gl.TEXTURE0+slot)
 let T=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,T)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 gl.generateMipmap(gl.TEXTURE_2D)
 if(aniso&&repeat)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4)
 gl.useProgram(program);gl.uniform1i(gl.getUniformLocation(program,name),slot)
}
function materialMaps(){
 let c=document.createElement('canvas'),s=512
 c.width=c.height=s;let g=c.getContext('2d'),img=g.createImageData(s,s),data=img.data
 let fields=[4,8,16,32,64,128,256].map(n=>Uint8Array.from({length:n*n},()=>sample()*255))
 function value(x,y,i){
  let k=1<<(7-i),m=1<<(i+2),a=floor(x/k),b=floor(y/k),f=x/k-a,t=y/k-b
  f*=f*(3-2*f);t*=t*(3-2*t)
  let u=(a+1)%m,v=(b+1)%m,q=fields[i]
  return (1-t)*((1-f)*q[a+b*m]+f*q[u+b*m])+t*((1-f)*q[a+v*m]+f*q[u+v*m])
 }
 for(let i=0;i<s*s;i++){
  let x=i%s,y=floor(i/s)
  data[4*i]=sample()*175+.32*value(x,y,6)
  data[4*i+1]=.42*value(x,y,3)+.28*value(x,y,4)+.16*value(x,y,5)+.14*value(x,y,6)
  data[4*i+2]=.46*value(x,y,0)+.30*value(x,y,1)+.16*value(x,y,2)+.08*value(x,y,3)
  data[4*i+3]=255
 }
 g.putImageData(img,0,0)
 // Fine fissures and aggregate.
 for(let k=0;k<3;k++){
  let x=sample()*s,y=sample()*s,a=sample()*TAU
  for(let i=0;i<58;i++){
   g.strokeStyle='rgba(33,30,24,'+randomBetween(.05,.48)+')';g.lineWidth=randomBetween(.45,1.35)
   let u=x+cos(a)*5+randomBetween(-2,2),v=y+sin(a)*5+randomBetween(-2,2)
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();x=(u+s)%s;y=(v+s)%s;a+=randomBetween(-.48,.48)
  }
 }
 secondaryTexture(2,'grit',c,true)
 s=2048;c.width=c.height=s
 g.fillStyle='#fff';g.fillRect(0,0,s,s)
 g.scale(4,4);g.translate(282,364)
 for(let [x,z,w,d,C,S] of walls){
  w=max(.08,w-.338);d=max(.08,d-.338)
  g.save();g.translate(x,z);g.rotate(-atan2(S,C))
  let size=min(3.9,sqrt(w*d)*.38+.5)
  for(let j=7;j>=1;j--){
   let off=size*j*j/49
   g.fillStyle='rgba(0,0,0,'+(j<=2?.125:.058)+')'
   g.beginPath();g.roundRect(-w-off,-d-off,2*(w+off),2*(d+off),off);g.fill()
  }
  g.restore()
 }
 for(let [x,z,k,t] of trees){
  let r=k*(t===1?3.1:6.4),rad=g.createRadialGradient(x,z,0,x,z,r)
  rad.addColorStop(0,'#15222164');rad.addColorStop(.28,'#12292033');rad.addColorStop(1,'#15242200')
  g.fillStyle=rad;g.fillRect(x-r,z-r,r*2,r*2)
 }
 secondaryTexture(3,'ambientField',c,false)
 c.width=c.height=1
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
function panel(x,y,z,w,h,r,a=0,type=1){
 let X=cos(a)*w/2,Z=-sin(a)*w/2
 quad([x-X,y-h/2,z-Z],[x+X,y-h/2,z+Z],[x+X,y+h/2,z+Z],[x-X,y+h/2,z-Z],0xffffff,type,[sin(a),0,cos(a)],r)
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
 let a=screen3d.width/screen3d.height,b=clamp(.92/sqrt(a),.60,.96);if(!flight&&libView>=0){
 let ref=libViews[libView],dist=hypot(...libLocal(player.x,player.z).map((n,i)=>n-ref[i+1]))
 let f0=max(ref[5],ref[5]*(libView===1?1.333:1.6)/a)
 b=b+(min(f0,1.14)-b)*(1.-clamp(dist/4,0,1))
 if(dist>=4)libView=-1
 }
 fov=[a*b,b]
 gl.viewport(0,0,screen3d.width,screen3d.height);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST)
 gl.bindVertexArray(null)
 for(let prog of [skyProg,program]){
 gl.useProgram(prog)
 for(let [k,v] of Object.entries({eye,fw,rt,up,fov,time:viewTime,dusk,brass:state.brass?1:0})){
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
