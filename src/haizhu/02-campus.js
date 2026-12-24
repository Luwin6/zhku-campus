function solid(x,y,z,w,h,d,c,t=0){box(x,y,z,w,h,d,c,t);block(x,z,w,d)}
function sign(text,bg='#196c64',fg='#fffbed',w=368,h=80,style='bold',sub=''){
 let key=[text,bg,fg,w,h,style,sub].join('|')
 return mats[key]||(mats[key]=sticker(w,h,(g,W,H)=>{
 if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=1.3;g.strokeRect(5,5,W-10,H-10)}
 g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle'
 let font=style==='kai'?'"STXingkai","KaiTi",serif':'"Microsoft YaHei",sans-serif'
 g.font='bold '+floor(min(H*(sub?.54:.68),(W-21)/text.length))+'px '+font;g.fillText(text,W/2,H*(sub?.395:.517),W-15)
 if(sub){g.font='600 '+floor(H*.17)+'px Arial';g.fillText(sub,W/2,H*.802,W-18)}
 }))
}
function wallSign(x,y,z,w,h,text,bg,fg,a=0,sub=''){
 panel(x,y,z,w,h,sign(text,bg,fg,400,sub?108:80,'bold',sub),a)
}
let sprays=[]
function bougainvillea(){
 for(let i=0;i<6;i++)sprays.push(sticker(360,330,(g,w,h)=>{
  const rnd=randomBetween
  for(let n=0;n<137;n++){
   let angle=sample()*TAU,r=sqrt(sample()),x=w*.5+cos(angle)*r*136,y=180+sin(angle)*r*109
   let length=rnd(24,48)
   g.save();g.translate(x,y);g.rotate(angle+rnd(-.82,.82))
   g.beginPath();g.moveTo(-length*.61,0)
   g.bezierCurveTo(-.34*length,-length*.47,.49*length,-length*.38,length*.73,0)
   g.bezierCurveTo(length*.4,length*.42,-.5*length,length*.38,-length*.61,0)
   g.fillStyle=artistColor(['#45642b','#3c5a25','#526f21','#708a39','#28441c','#375126','#547232'])
   g.fill();g.strokeStyle='#bfca7357';g.beginPath();g.moveTo(-length*.61,0);g.lineTo(length*.56,0);g.stroke();g.restore()
  }
  for(let m=0;m<24;m++){
   let a=sample()*TAU,t=sample()**.47,x=177+t*cos(a)*118,y=120+t*sin(a)*83
   let col=i===5?['#fff2c4','#fffbe6','#e4cfb6','#f9eecd']:i===4?['#e26755','#d64043','#b83730','#fc8371']:['#a92458','#c2235c','#e93276','#ef578d','#f87eab','#b92264']
   for(let j=0;j<4;j++){
    g.save();g.translate(x,y);g.rotate(a+j*TAU/4+.2)
    let r=rnd(13,33)
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.68,-r*.94,r,-r*.01);g.quadraticCurveTo(r*.7,r*.58,0,0);g.fillStyle=artistColor(col);g.fill()
    g.strokeStyle='#ffd9cd54';g.beginPath();g.moveTo(1,0);g.lineTo(r*.83,-r*.07);g.stroke();g.restore()
   }
   if(sample()<.73){g.fillStyle='#ffe7ab';g.beginPath();g.arc(x,y,2.65,0,TAU);g.fill()}
  }
 }))
}
function flowers(x,y,z,w,d,count,col=pink){
 for(let j=0;j<count;j++)for(let m=0;m<(j%3===0?6:5);m++)rng()
 let dim=max(w,d),n=Math.ceil(dim/.31)
 for(let i=0;i<n;i++){
  let u=((i+.5)/n-.5)*dim,X=x+(w>d?u:randomBetween(-.11,.11)),Z=z+(d>=w?u:randomBetween(-.11,.11))
  for(let j=0;j<3;j++){
   let a=i*.52+j*2.1,size=randomBetween(.29,.445),H=y+randomBetween(-.083,.112)
   let U=size*cos(a),V=size*sin(a),q=sin(j*.77),b=.346*cos(j*.77)
   let pt=(t,h)=>[X+U*t+V*h*q,H+b*h,Z-V*t+U*h*q]
   let color=col===0xd4413d?4:floor(4*sample())
   quad(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1),0xffffff,11,[sin(a)*.55,.836,cos(a)*.55],sprays[color])
  }
 }
}
function petals(s,z){
 let x=s*range(.94,1.46),q=z+range(-.62,.62),a=sample()*TAU
 let p=(u,v,m=0)=>[x+cos(a)*u+sin(a)*v,5.817+m,q-sin(a)*u+cos(a)*v]
 quad(p(-.038,0),p(.007,.03,.009),p(.043,0,.018),p(0,-.018),artistColor([0xab4963,0xbb5975,0xe57798]),0,[0,1,0])
}
function pot(x,z,w,d,col=pink){
 solid(x,.245,z,w,.49,d,0xe0ad84);box(x,.48,z,w+.1,.09,d+.1,stone)
 for(let i=-w/2+.23;i<w/2;i+=.4)ball(x+i,.59,z,.4,.27,d*.54,0x398c46,5)
 flowers(x,.79,z,w,d*.83,floor(w*d*11),col)
}
function bench(x,z,s=1){
 for(let i=0;i<4;i++)box(x,.47,z+.14*i-.21,2.45,.078,.12,wood)
 for(let i=0;i<3;i++)box(x,.7+i*.135,z-.27*s,2.45,.115,.075,wood)
 for(let k of [-.92,.92]){box(x+k,.49,z-.26*s,.087,1,.085,metal);box(x+k,.22,z+.19*s,.09,.44,.09,metal);box(x+k,.37,z,.12,.105,.68,metal)}
 block(x,z,2.42,.6)
}
function bike(x,z,c){
 for(let s of [-1,1]){
 let a=x+s*.568
 ring(a,.373,z,.363,.055,ink,20,true)
 for(let j=0;j<4;j++)rod([a+.34*cos(j*.785),.373+.34*sin(j*.785),z],[a-.34*cos(j*.785),.373-.34*sin(j*.785),z],.008,metal,4)
 rod([a,.372,z],[x,.372,z],.027,c,5)
 rod([a,.372,z],[x-.14,.817,z],.031,c,5)
 }
 rod([x,.37,z],[x-.2,.944,z],.033,c);rod([x+.568,.37,z],[x+.43,1.073,z],.028,c)
 rod([x+.43,1.06,z-.22],[x+.43,1.06,z+.22],.028,ink)
 box(x-.18,.95,z,.337,.084,.173,ink);block(x,z,1.68,.37)
}

function court(x,z,hoops=true){
 flat(x,.052,z,20.66,32.3,0xbc7567)
 flat(x,.059,z,16,28,0x458e80)
 for(let s of [-1,1]){
 let Z=z+14*s
 flat(x,.067,Z,16,.101,white);flat(x+8*s,.067,z,.101,28,white)
 flat(x,.068,Z-2.9*s,5.3,5.8,0x689c9a)
 for(let a of [-1,1])flat(x+a*2.65,.078,Z-2.9*s,.09,5.8,white)
 flat(x,.079,Z-5.8*s,5.31,.08,white);ring(x,.08,Z-5.8*s,1.85,.08,white)
 if(!hoops)continue;pole(x,0,Z+1.2*s,.17,3.57,0x148ab2);block(x,Z+1.2*s,.45,.45)
 rod([x,3.48,Z+1.2*s],[x,3.5,Z-1.2*s],.111,0x148ab2)
 box(x,3.49,Z-1.2*s,2.09,1.32,.146,white)
 box(x,3.39,Z-1.29*s,.94,.72,.044,brick)
 box(x,3.39,Z-1.325*s,.821,.611,.036,white)
 let b=Z-1.67*s
 for(let i=0;i<14;i++){
 let P=(j,y=3.05,r=.339)=>[x+r*cos(TAU*j/14),y,b+r*sin(TAU*j/14)]
 rod(P(i),P(i+1),.031,0xec481c,5)
 rod(P(i),P(i+1,2.57,.215),.012,white,4)
 rod(P(i),P(i-1,2.57,.215),.012,white,4)
 }
 }
 flat(x,.078,z,16,.12,white);ring(x,.085,z,2.42,.1,white)
 
}
function garden(){
 for(let i=0;i<3;i++){
 let x=78+i*4.7
 solid(x,.231,-44,3.56,.45,8,wood)
 flat(x,.465,-44,3.24,7.7,0x885237,3)
 for(let j=-3;j<=3;j++)for(let s of [-1,1]){
 let a=x+s*.79,b=-44+j
 pole(a,.45,b,.031,.53,green,5)
 for(let o of [-1,1])ball(a+o*.174,.731,b,.22,.096,.152,0x549d32,5)
 if(i>0)ball(a,.999,b,.176,.165,.175,i==1?yellow:0xff6b43,6)
 }
 }
 
}

// Local metres. X follows Zhongkai Road eastward. The pedestrian overpass is the origin.
// Boundary and axes are interpreted from satellite imagery and the university's plan.
const tilt=.249, ang=.369, W=0xf2f0e6, putty=0xe3d7bf, roof=0x47725a, asphalt=0x858683, aqua=0x5b827e,rose=0xc78068
const north=[[-210,-359],[-59,-346],[-60,-317],[-36,-314],[-39,-265],[-28,-242],[22,-224],[48,-212],[63,-195],[68,-104],[56,-84],[137,-84],[137,-68],[190,-68],[196,-18],[25,-18],[23,-77],[-102,-80],[-121,-91],[-134,-100],[-154,-101],[-157,-207],[-218,-216]]
const south=[[16,18],[198,18],[199,124],[133,124],[133,146],[13,146]]
const zones=[north,south],chunks=[],mapBlocks=[],grounds=[],paths2=[],fences=[],bins=new Map()
let frame2=[0,0,0],firstVert=0
function coord(x,z,A=frame2){return [A[0]+cos(A[2])*x+sin(A[2])*z,A[1]-sin(A[2])*x+cos(A[2])*z]}
function at(x,z,angle,f){
 let old=frame2,base=idx;frame2=[...coord(x,z),old[2]+angle];f();frame2=old
 let c=cos(angle),s=sin(angle)
 for(let i=base;i<idx;i+=12){
 let X=verts[i],Z=verts[i+2],nx=verts[i+3],nz=verts[i+5]
 verts[i]=x+c*X+s*Z;verts[i+2]=z-s*X+c*Z;verts[i+3]=nx*c+nz*s;verts[i+5]=nz*c-nx*s
 }
}
function finishBlock(){
 if(firstVert===idx)return
 let x=1e6,z=1e6,X=-1e6,Z=-1e6
 for(let i=firstVert;i<idx;i+=12){x=min(x,verts[i]);X=max(X,verts[i]);z=min(z,verts[i+2]);Z=max(Z,verts[i+2])}
 chunks.push([(x+X)/2,(z+Z)/2,hypot(X-x,Z-z)/2+1,firstVert/12,(idx-firstVert)/12]);firstVert=idx
}
function remapBounds(){
 for(let item of chunks){
 let x=1e6,z=1e6,X=-1e6,Z=-1e6
 for(let i=item[3]*12,end=(item[3]+item[4])*12;i<end;i+=12){x=min(x,verts[i]);X=max(X,verts[i]);z=min(z,verts[i+2]);Z=max(Z,verts[i+2])}
 item[0]=(x+X)/2;item[1]=(z+Z)/2;item[2]=hypot(X-x,Z-z)/2+1
 }
}
function visibleDraw(){
 let first=-1,n=0
 for(let [x,z,r,start,count] of chunks){
 let dx=x-eye[0],dz=z-eye[2],d=dx*sin(player.yaw)-dz*cos(player.yaw)
 let show=flight?hypot(dx,dz)<r+min(2210,640+flight.y*3.3):hypot(dx,dz)<r+270&&(d>-r-13&&abs(dx*cos(player.yaw)+dz*sin(player.yaw))<max(0,d)*fov[0]+r*2.1+25+abs(player.pitch)*100||abs(player.pitch)>1)
 if(show){if(first<0)first=start;n+=count}
 else if(n){gl.drawArrays(gl.TRIANGLES,first,n);n=0;first=-1}
 }
 if(n)gl.drawArrays(gl.TRIANGLES,first,n)
}
function polyrect(x,z,w,d,a=0){
 let P=[...coord(x,z),frame2[2]+a]
 return [[-w,-d],[w,-d],[w,d],[-w,d]].map(([i,j])=>coord(i*.5,j*.5,P))
}
function plot(x,z,w,d,color='#dac09a'){mapBlocks.push([polyrect(x,z,w,d),color])}
function block(x,z,w,d,a=0){
 let [u,v]=coord(x,z),b=frame2[2]+a,c=cos(b),s=sin(b),X=w*.5+.338,Z=d*.5+.338
 let rx=abs(c)*X+abs(s)*Z,rz=abs(s)*X+abs(c)*Z,wall=[u,v,X,Z,c,s]
 walls.push(wall)
 for(let i=floor((u-rx)/8);i<=floor((u+rx)/8);i++)for(let j=floor((v-rz)/8);j<=floor((v+rz)/8);j++){
 let k=i*1024+j;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(wall)
 }
}
function inside(x,z,a){
 let yes=false
 for(let i=0,j=a.length-1;i<a.length;j=i++){
 let [X,Z]=a[i],[u,v]=a[j]
 if((Z>z)!=(v>z)&&x<(u-X)*(z-Z)/(v-Z)+X)yes=!yes
 }
 return yes
}
function bridgeHeight(x,z){
 if(abs(z)>13.7||x< -1.75||x>18.1)return 0
 if(abs(z)<10.4)return abs(x)<1.75?5.8:0
 return x<=1.65?5.8:x>=17.65?0:x<9?5.8-(x-1.65)*2.9/7.35:x<10.3?2.9:2.9-(x-10.3)*2.9/7.35
}
function ground(x,z){
 if(typeof campusLevel==="function"){let h=campusLevel(x,z);if(h)return h}
 if(x>22&&x<66&&z< -132&&z> -196){let h=libHeight(x,z);if(h>0)return h}
 if(abs(z)<17.98)return bridgeHeight(x,z)
 if(z< -131&&z> -169){
 let u=(x-2.59)*cos(ang)-(z+141.99)*sin(ang),v=-(x-2.59)*sin(ang)-(z+141.99)*cos(ang)
 if(abs(u)<6.1&&v<10&&v> -4)return min(clamp((9.82-v)*.33,0,1.16),clamp((v+4)*.4,0,1.16))
 }
 return 0
}
function free(x,z){
 if(abs(z)<18.5){
 let a=abs(z)
 if(a<10.78)return abs(x)<1.24
 if(a<13.36)return x> -1.24&&x<207
 if(a<14.36&&x<17.95)return false
 if(x< -4.6||x>195)return false
 }else if(!inside(x,z,z<0?north:south)&&!(z>=-363&&z< -349&&abs(x+124)<7.1))return false
 let group=bins.get(floor(x/8)*1024+floor(z/8))
 if(group)for(let [u,v,X,Z,c,s] of group){
 let a=x-u,b=z-v;if(abs(a*c-b*s)<X&&abs(a*s+b*c)<Z)return false
 }
 return true
}
function walkEdge(x,z,X,Z,w,l){
 if(z< -305&&x> -136&&x<-120&&X<-125)return
 if(w<4.5||l<9.4)return
 let a=atan2(X-x,Z-z)
 for(let s of [-1,1])at((x+X)/2,(z+Z)/2,a,()=>{
  let d=(w/2+.077)*s,end=l/2-2.1
  for(let j=-end;j<end;j+=1.48){
   let len=min(1.46,end-j)
   box(d,.056,j+len/2,.171,.097,len,artistColor([0xa6a59e,0xaba99f,0xbab6aa,0xa19e95]),14)
   if(sample()<.078){
    box(d-.216*s,.023,j+len*.5,.258,.009,.617,0x3d4140)
    for(let m=-4;m<5;m++)box(d-.216*s,.03,j+len*.5+m*.069,.249,.012,.027,0x73736d)
   }
   for(let u=0;u<4;u++){
    let p=d-s*(.126+sample()**3*1.36),q=j+sample()*1.39
    let b=sample()*PI,C=.064*cos(b),S=.064*sin(b)
    quad([p-C,.028,q+S],[p-S*.44,.041,q-C*.44],[p+C,.025,q-S],[p+S*.43,.04,q+C*.43],artistColor([0xc49b55,0xa8753f,0x9b8f42,0x675c35,0xc6a960]),0,[0,1,0])
   }
  }
  box(d-.121*s,.0205,0,.131,.004,2*end,0x645e54,3)
 })
}
function frameStyle(g,x,y,w,h,phase,style,j){
 let r=(a,b,c,d,t)=>{g.fillStyle=t;g.fillRect(a,b,c,d)}
 let f=g.createLinearGradient(0,y-4,0,y+h+7)
 f.addColorStop(0,'#1b1817a6');f.addColorStop(.16,'#181f230a');f.addColorStop(.89,'#00040d09');f.addColorStop(1,'#04182263')
 r(x,y,w,h,f)
 if(style!=='dorm'&&style!=='housing'){
  let u=w/(style==='lab'?2:4)
  for(let i=0;i<(style==='lab'?2:4);i++){
   let a=x+i*u,q=sample()
   if(q<.5){
    let l=h*randomBetween(.15,.78)
    r(a+1,y+21,u-4,l,'#ded6bf24')
    for(let m=1;m<l;m+=3.2)r(a+1,y+m+21,u-4,1.23,'#ede4cc51')
   }else for(let m=0;m<u-4;m+=4)r(a+2+m,y+22,2,h-25,artistColor(['#86786920','#fdf5e310','#aaacb310']))
   r(a,y+3,.95,h-2,'#464441ab')
  }
  r(x-2,y+h+5,w+4,2,'#423d3677')
  for(let j=0;j<w;j+=2)r(x+j,y+h+7,2,randomBetween(2,17),artistColor(['#302f2512','#4a3a3015','#665a4f09']))
 }
}
function outdoorUnit(g,x,y){
 g.save();g.translate(x,y)
 g.fillStyle='#35291a87';g.fillRect(-3,4,49,28)
 g.fillStyle='#dddccf';g.fillRect(0,0,46,26)
 g.strokeStyle='#595953';g.lineWidth=1.3
 for(let i=1;i<12;i+=2){g.beginPath();g.arc(15,13,i,0,TAU);g.stroke()}
 for(let i=0;i<7;i++)g.strokeRect(30,3+i*2.9,12,1)
 g.strokeStyle='#958879';g.beginPath();g.moveTo(46,12);g.bezierCurveTo(61,14,46,37,58,50);g.stroke()
 g.restore()
}
function ledges(w,n,style,start,h,k,u){
 let [x,z]=coord(0,0)
 if(x>202||x< -218||z>151||z< -358||!inside(x,z,(z>0?south:north))||style==="housing")return
 let dorm=style==='dorm'||style==='housing'
 for(let j=start;j<n;j++){
  let Y=j*h
  if(dorm){
   box(0,Y+.406,.168,w,.127,.414,0xdad6cd)
   box(0,Y+1.428,.265,w,.066,.074,0xa8a8a0)
  }else{
   let count=(style==='lab'?6:style==='admin'?3:2)
   for(let i=0;i<k*count;i++){
    let x=-w*.5+(i+.5)*u/count
    if(style==='lab'&&i%2===0)continue
    box(x,Y+.869,.124,u/count*.903,.083,.24,0xc8c2af)
   }
  }
 }
 if(!dorm&&style!=='edu'){
  for(let i=0;i<=k;i+=3){
   let a=-w/2+u*i+(i===k?-.148:.137)
   pole(a,start*h+.16,.156,.074,h*(n-start)-.16,0xa9aba0,6)
   for(let j=start;j<n;j+=2)box(a,j*h+1.7,.129,.17,.075,.248,0x7d8076)
  }
 }
 if(!start)box(0,.24,.068,w,.44,.142,0x928778,14)
}
function smoothOval(x,y,z,w,h,l,c,sectors=10,t=0){
 let H=min(11,max(5,floor(sectors*.68)))
 function v(i,j){
  let a=i*TAU/sectors,b=PI*(j/H-.5),u=cos(a)*cos(b),s=sin(b),m=sin(a)*cos(b)
  return [[x+w*u,y+h*s,z+l*m],norm([u/w,s/h,m/l])]
 }
 function push([p,n]){vertexAt(p,n,c,t)}
 room(sectors*H*72)
 for(let j=0;j<H;j++)for(let i=0;i<sectors;i++){
  let a=v(i,j),b=v(i,j+1),d=v(i+1,j+1),e=v(i+1,j)
  push(a);push(b);push(d);push(d);push(e);push(a)
 }
}
function seg(x,z,X,Z,width,h,c,t=0,ext=.02){
 let L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,p=v*width/2,q=u*width/2
 quad([x-p-u*ext,h,z+q-v*ext],[X-p+u*ext,h,Z+q+v*ext],[X+p+u*ext,h,Z-q+v*ext],[x+p-u*ext,h,z-q-v*ext],c,t,[0,1,0])
}
function along(arr,fn){
 for(let i=1;i<arr.length;i++){
 let [x,z]=arr[i-1],[X,Z]=arr[i];fn(x,z,X,Z,hypot(X-x,Z-z),atan2(x-X,z-Z))
 }
}
function road(list,w=6,walk=false){
 paths2.push([list,w,walk])
 along(list,(x,z,X,Z,L)=>{
 if(!walk&&!(x===47&&z===-124&&X===31)&&!(x===31&&z===-165&&X===27))walkEdge(x,z,X,Z,w,L)
 seg(x,z,X,Z,w+1.4,.009,putty,2,.73)
 seg(x,z,X,Z,w,walk?.024:.018,walk?0xd4be9e:asphalt,walk?2:3,.57)
 if(w>=7&&!walk)for(let i=2;i<L-3;i+=5.2){
 let dx=(X-x)/L,dz=(Z-z)/L;seg(x+i*dx,z+i*dz,x+(i+2.3)*dx,z+(i+2.3)*dz,.108,.029,0xf2ecd5)
 }
 })
}
function field(x,z,w,d,c=0x7da359,a=0){
 let p=polyrect(x,z,w,d,a)
 grounds.push([p,c===asphalt?'#d7d7ca':c===0xd7c6ab?'#f0e3cb':'#99c286'])
 at(x,z,a,()=>flat(0,.006,0,w,d,c,c===asphalt?3:c===0xd7c6ab?2:7))
}
function wall(list,h=2,c=0xded5bd){
 fences.push(list)
 along(list,(x,z,X,Z,l,a)=>{
 at((x+X)/2,(z+Z)/2,a,()=>{
 solid(0,h/2,0,.26,h,l,c);box(0,h,0,.36,.14,l,0x778477)
 for(let i=0;i<l;i+=5)box(0,h*.51,i-l/2,.4,h+.12,.42,putty)
 })
 })
}
function guard(list,h=2.1,step=3,clr=0x305c51){
 along(list,(x,z,X,Z,l,a)=>{
 at((x+X)/2,(z+Z)/2,a,()=>{
 block(0,0,.12,l)
 for(let j=0;j<=l;j+=step)box(0,h*.5,j-l/2,.105,h,.105,clr)
 for(let y=.28;y<h;y+=.44)box(0,y,0,.042,.032,l,clr)
 box(0,h,0,.079,.076,l,clr)
 })
 })
}
function streetLamp(x,z){
 pole(x,0,z,.077,4.4,0x415659,6,.051);pole(x,4.37,z,.08,.278,0x1a5956,7,.36);pole(x,4.3,z,.18,.12,0xfff1c6,6,.245,6)
}
let crowns=[],fronds=[]
function drawNursery(){
 for(let n=0;n<4;n++)crowns.push(sticker(736,736,(g,w,h)=>{
  function line(x,y,X,Y,k,hue){
   g.strokeStyle=hue;g.lineCap='round';g.lineWidth=k
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  let branches=[]
  for(let i=0;i<26;i++){
   let a=i*2.399+sample()*.6,r=randomBetween(142,306),x=366+r*cos(a)*.94,y=352+r*sin(a)*.94
   let ox=354+cos(a)*r*.48,oy=410+sin(a)*r*.48
   line(369,579,ox,oy,randomBetween(4,9),'#463c29')
   line(ox,oy,x,y,2.4,'#504730')
   for(let j=0;j<11;j++){
    let X=x+randomBetween(-46,46),Y=y+randomBetween(-36,37)
    line(ox,oy,X,Y,1.8,'#4f5230')
    branches.push([X,Y,i,j])
   }
  }
  for(let pass=0;pass<2;pass++)for(let [x,y,i,j] of branches){
   for(let m=0;m<12;m++){
    let a=sample()*TAU,r=sample()*39,X=x+cos(a)*r,Y=y+sin(a)*r+(pass?0:13)
    let val=clamp((pass?.55:.25)+.39*(1-Y/h)+randomBetween(-.21,.23)+sin(i*9.4)*.086,.23,1.2)
    let tone=n===3&&sample()<.42?[218,135,147]:[[83,127,49],[100,132,58],[124,151,69],[79,115,53]][n]
    g.fillStyle='rgb('+tone.map(v=>floor(v*val)).join(',')+')'
    let len=randomBetween(5,14)
    g.beginPath();g.ellipse(X,Y,len,len*randomBetween(.27,.61),a,0,TAU);g.fill()
   }
  }
 }))
 for(let n=0;n<2;n++)fronds.push(sticker(436,736,(g,w,h)=>{
  let spine=w*.5
  for(let s of [-1,1])for(let i=0;i<85;i++){
   let base=.035+i*.0107,t=base*PI,k=randomBetween(.78,1.08),ext=s*w*.48*sin(t)**.65*k
   let Y=(1-base)*h,dy=h*min(.21,1-base)*randomBetween(.53,.91),l=sample()*11+3
   let val=randomBetween(.61,1.2)
   g.fillStyle='rgb('+[81+38*base,118+20*base,40+10*base].map(v=>floor(v*val)).join(',')+')'
   g.beginPath();g.moveTo(spine,Y);g.quadraticCurveTo(spine+ext*.69,Y-dy*.35,spine+ext,Y-dy)
   g.quadraticCurveTo(spine+ext*.58,Y-dy*.32+l,spine-s*4,Y+l);g.fill()
  }
  g.fillStyle='#9c9e54';g.beginPath();g.moveTo(spine-8,h);g.lineTo(spine,0);g.lineTo(spine+8,h);g.fill()
 }))
}
function leavesAt(x,y,z,w,h,angle,slope,kind,col=0xffffff){
 let c=cos(angle)*w/2,s=sin(angle)*w/2,q=cos(slope)*h/2,R=sin(slope)*h/2
 let p=(a,b)=>[x+c*a+sin(angle)*R*b,y+q*b,z-s*a+cos(angle)*R*b]
 quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),col,11,[sin(angle)*.7,.715,cos(angle)*.7],crowns[kind])
}
function elm(x,z,k=1,kind=0){
 let [u,v]=coord(x,z);trees.push([u,v,k,kind]);block(x,z,.59*k,.59*k)
 let palm=kind===1,rand=randomBetween
 for(let i=0;i<(palm?48:kind===2?18:19);i++)rng()
 let h=(palm?9.55:5.86)*k
 let lean=rand(-.52,.52)*k
 let stem=(a)=>[x+lean*a*a,h*a,z+sin(a*PI)*.14]
 for(let i=0;i<4;i++){
  let a=i/4,b=(i+1)/4
  rod(stem(a),stem(b),(.325-.157*a)*k,palm?0x837361:0x675948,11,(.325-.157*b)*k,10)
 }
 rod(stem(0),stem(1/h),.341*k,0xe3dfd0,12,.312*k,10)
 if(palm){
  let X=x+lean
  pole(X,h-.83*k,z,.206*k,1.22*k,0x756931,10,.26*k,10)
  for(let i=0;i<22;i++){
   let a=i*2.399,r=i/22,sep=rand(.85,1.12),l=(2.37+1.62*sin(r*PI))*k*sep
   let end=(r*5.48-2.82)*k,drop=rand(.8,1.7)*k
   let [x1,y1,x2,y2]=fronds[i%2]
   let col=artistColor(r<.23?[0xb6a270,0x98895c,0xc2bf94]:[0xeeeecc,0xedf9df,0xf7ecc7,0xcbd9b4])
   let pt=(t,m)=>[X+l*t*cos(a)+m*sin(a),h+end*t+drop*4*t*(1-t)-.67*abs(m),z+l*t*sin(a)-m*cos(a)]
   for(let j=0;j<6;j++){
    let t=j/6,T=(j+1)/6,w=.73*k
    for(let s of [-1,1]){
     let f=s<0?-w:0,b=s<0?0:w
     let N=norm([s*sin(a)*.55-(end+drop*4*(1-2*t))/l*cos(a),1,-s*cos(a)*.55-(end+drop*4*(1-2*t))/l*sin(a)])
     quad(pt(t,f),pt(t,b),pt(T,b),pt(T,f),col,12,N,[s<0?x1:(x1+x2)/2,y2+(y1-y2)*T,s<0?(x1+x2)/2:x2,y2+(y1-y2)*t])
    }
   }
  }
 }else{
  for(let j=0;j<7;j++){
   let a=j*2.399,R=rand(1.56,3.47)*k
   let tip=[x+R*cos(a),h+rand(-.56,1.85)*k,z+R*sin(a)]
   let knee=[x+R*.48*cos(a),h*rand(.58,.77),z+R*.49*sin(a)]
   rod(stem(.42),knee,.17*k,0x625340,7,.105*k,10)
   rod(knee,tip,.109*k,0x695744,6,.042*k,10)
   for(let m=0;m<3;m++){
    let A=a+2.399*m,L=rand(1,2.14)*k
    let b=[tip[0]+cos(A)*L,tip[1]+rand(-.81,1.84)*k,tip[2]+sin(A)*L]
    rod(knee,b,.066*k,0x655241,4,.019*k,10)
    let size=rand(3.4,5.56)*k
    let color=m===0?0xb3be99:0xfcfada,kind2=kind===2&&sample()<.64?3:floor(sample()*3)
    leavesAt(...b,size,size*.86,A,rand(-1.18,1.18),kind2,color)
    leavesAt(...b,size*.94,size*.79,A+PI*.5,rand(-1.49,1.49),kind2,color)
   }
  }
  for(let j=0;j<6;j++)leavesAt(x+lean,h+2.7*k,z,6.28*k,5.2*k,j*1.2,rand(-1.48,1.4),kind===2?3:j%3)
 }
}
function hedge(x,z,w,d){
 solid(x,.331,z,w,.68,d,0x3d5e29)
 for(let i=0;i<max(w,d);i+=.84){
  let a=i-max(w,d)/2+.43
  for(let j=0;j<3;j++)leavesAt(x+(w>d?a:0),.719,z+(w>d?0:a),1.91,1.05,j*1.21,.59,j)
 }
}
function row(x,z,X,Z,n,k=1,t=0){
 for(let i=0;i<n;i++){
 let f=i/(n-1)
 elm(x+(X-x)*f,z+(Z-z)*f,k*range(.86,1.14),t)
 if(i%6===5)finishBlock()
 }
 finishBlock()
}
function board(x,z,lines,a=0){
 at(x,z,a,()=>{
 for(let s of [-1,1])pole(s*1.28,0,0,.06,3.04,0x375451)
 block(0,0,2.75,.1)
 lines.forEach((m,i)=>{
 box(0,2.7-i*.53,0,3.15,.5,.08,teal)
 panel(0,2.7-i*.53,.054,3.12,.485,sign(m,'#0c6558','#fffde9',306,54))
 })
 })
}

function tile(style,phase){
 let key='tile'+style+phase;if(mats[key])return mats[key]
 return mats[key]=sticker(464,153,(g,w,h)=>{
 let base=({admin:'#ede9df',edu:'#efeee4',design:'#dbcdb1',old:'#d8ccad',housing:'#c2b79d',dorm:'#e7e2cd',lab:'#f5f4ed',book:'#e0d3be',new:'#e6d4bc'})[style]||'#e3dccb'
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)}
 rect(0,0,w,h,base)
 if(style!=='dorm'&&style!=='housing'){
 for(let i=0;i<w;i+=5)rect(i,0,1,h,'#3b27151a')
 for(let i=0;i<h;i+=8)rect(0,i,w,1,'#3b27151a')
 }
 let dorm=['dorm','housing'].includes(style),long=style==='edu'||style==='book'
 let n=style==='lab'?6:style==='admin'?3:dorm?3:2
 for(let j=0;j<n;j++){
 let d=w/n,a=long?0:dorm?4:style==='lab'?11:16,b=style==='edu'?30:24
 if(dorm)b=6
 let x=j*d+a,l=d-2*a,H=dorm?135:88
 rect(x-3,b-3,l+6,H+8,'#fcf6e3');rect(x,b,l,H,'#5f6c63')
 let panes=style==='lab'?2:dorm?4:4
 for(let k=0;k<panes;k++){
 let u=x+2+k*(l-3)/panes,f=(l-3)/panes-3
 let shader=g.createLinearGradient(0,b,0,b+H)
 shader.addColorStop(0,dorm?'#39434a':style==='edu'?'#3e7474':pick(['#678383','#596e7c','#718a8f','#7c9893']))
 shader.addColorStop(1,dorm?'#6d7274':style==='edu'?'#5e9b8b':'#324c55')
 rect(u,b+3,f,H-6,shader)
 if(rng()<.49)rect(u+1,b+21,f*range(.27,.91),H-27,pick(['#acc1b6','#a1bbae','#71989a','#e4e5cb']))
 rect(u-2,b,2,H,'#e3ebe3')
 }
 frameStyle(g,x,b,l,H,phase,style,j)
 rect(x,b+19,l,3,'#c7d9d7');rect(x,b,l,7,'#1b272e55')
 if(dorm){
 if(phase===0||j===1)for(let i=0;i<4;i++){
 let u=x+10+i*33
 rect(u,b+22,26,range(34,69),pick(['#b6cee3','#735044','#e6d9b9','#fffef1','#f09380','#3a4963']))
 }
 for(let u=x;u<x+l;u+=9)rect(u,91,2,48,'#e1e1dc')
 rect(x,88,l,5,'#fffaf2');rect(x,128,l,14,'#c9c6b8')
 }else{
 rect(x-3,b+H+2,l+6,6,'#918d8066')
 if(style==='admin'||style==='old'||style==='housing')if(rng()<.62){
 rect(x+4,104,47,29,'#787568');rect(x+4,102,46,26,'#e6e3d5')
 outdoorUnit(g,x+4,102)
 }}
 }
 rect(0,0,w,5,'#55453537')
 })
}
function face(w,n,style,start=0,floorH=3.55){
 let k=max(1,Math.round(w/10.3)),u=w/k
 for(let j=start;j<n;j++)for(let i=0;i<k;i++)panel(-w/2+u*(i+.5),floorH*(j+.5),.039,u+.008,floorH+.004,tile(style,(i+j)%3),0,13)
 ledges(w,n,style,start,floorH,k,u)
 if(style==='dorm')for(let i=0;i<=k;i++)box(-w/2+i*u,n*floorH*.5,.105,.27,n*floorH,.27,white)
 for(let i=start+1;i<n;i++)if(style!=='admin'&&style!=='housing')box(0,i*floorH,.044,w,.15,.26,W)
}
function building(x,z,w,d,n,style='old',angle=0,opts={}){
 at(x,z,angle,()=>{
 let h=n*3.55
 plot(0,0,w,d,style==='dorm'?'#d1a585':style==='housing'?'#cebdab':style==='lab'?'#d3b57f':'#d8b895')
 if(opts.open){
 box(0,(h+3.46)/2,0,w,h-3.46,d,putty)
 }else solid(0,h*.5,0,w,h,d,putty)
 for(let a of [0,PI,PI/2,-PI/2]){
 let j=abs(sin(a))>.7
 at(0,0,a,()=>at(0,(j?w:d)/2,0,()=>face(j?d:w,n,style,opts.open?1:0)))
 }
 box(0,h+.12,0,w+.57,.292,d+.58,W)
 box(0,h+.339,0,w-.41,.158,d-.41,0xa39f92)
 for(let a of [-1,1])box(a*w*.334,h+.89,0,min(w*.24,4),1.15,min(4,d-.4),putty)
 if(opts.label){
 let name=opts.label,sz=min(w*.85,opts.width||8)
 box(0,3.49,d/2+.86,sz+.75,.43,2.25,W)
 panel(0,4.61,d/2+1.14,sz,1.38,sign(name,'#fff3d6','#98392a',432,89,'kai'))
 if(!opts.open){box(0,1.62,d/2+.106,sz*.75,3.24,.29,0x3e5656,5)
 for(let i=-1;i<=1;i++)box(i*sz*.2,1.65,d/2+.28,.078,3.21,.12,W)}
 }
 if(opts.num)for(let k of [-1,1]){
 panel(k*(w/2-1.72),h-2.2,d/2+.26,2.4,2.25,sign(opts.num,'#fff8eb','#ae3f32',123,116))
 }
 })
 finishBlock()
}
function roundFacade(x,z,r,n,angle,arc,top=true){
 at(x,z,angle,()=>{
 let N=Math.ceil(arc*r/3),dh=arc/N,l=r*2*Math.tan(dh/2)
 for(let i=0;i<N;i++){
 let a=-arc*.5+dh*(i+.5)
 at(r*sin(a),r*cos(a),a,()=>{
 for(let j=1;j<n;j++){
 box(0,j*3.55+.495,0,l+.09,1.02,.28,W)
 box(0,j*3.55+2.24,0,l+.052,2.45,.22,0x42746e,5)
 for(let k of [-.5,0])box(k*l,j*3.55+2.28,.145,.064,2.47,.086,stone)
 box(0,j*3.55+2.94,.14,l,.074,.13,W)
 }
 box(0,n*3.55+.22,0,l+.03,.57,.37,W)
 if(top)box(0,n*3.55-1.07,.3,.16,3.97,.62,W)
 })
 }
 pole(0,n*3.55,0,r,.25,W,30)
 })
}
function classWing(){
 officeBuilding()
 at(8,-128,ang,()=>{
 building(0,-10,20,10,8,'edu',0,{open:true})
 solid(0,2,-5.16,20,4,.32,W)
 for(let s of [-1,1]){solid(s*9.94,2,-10,.21,4,10,W);solid(s*7.25,2,-14.88,5.5,4,.25,W)}
 flat(0,.056,0,61,31,0xd7cab4,2)
 })
 // Ground floor teaching hall opens towards the garden, independent of administrative entrance.
 let entry=coord(0,-15,[8,-128,ang])
 at(...entry,ang+PI,()=>{
 roundFacade(0,-.85,6.42,8,0,PI*.96,true)
 panel(0,22.06,5.83,5.28,.99,sign('教 学 楼','#faf5e7','#9b352a',320,72,'kai'))
 for(let x of [-4.48,4.48])pole(x,0,3.52,.542,4.15,W,16,.549,23);for(let x of [-4.48,4.48])pole(x,1.16,3.52,.557,.52,graphite,16);plank(0,3.319,.66,8.07,.614,0x87202b,'强农兴农');glassEntry(6.55,1.1,.469,2.01,true)
 pole(0,3.53,-.85,6.6,.31,W,24)
 steps(0,6.167,1.166,11.864,8,.447)
 box(0,.57,2.57,12,1.16,7.4,stone)
 for(let s of [-1,1]){
 solid(6*s,.64,4.78,.25,1.3,9.7,stone)
 block(4.48*s,3.52,.93,.93)
 solid(1.89*s,.62,-2.55,.16,1.22,2.92,stone)
 }
 for(let j=0;j<7;j++)box(0,.08*(7-j),-1.31-j*.392,3.76,.159*(7-j),.45,0xc9baa2)
 // Classroom beyond the covered lobby
 box(0,1.97,-9.52,7.5,2.4,.14,wood)
 panel(0,1.98,-9.426,7.28,2.14,sign('园艺学概论　·　第一课','#24584b','#ffffdf',488,128,'kai'))
 solid(0,.47,-8,2.09,.93,.83,wood)
 for(let x of [-6.74,-3.57,3.57,6.74])for(let z of [-2.3,-4.9,-7.5]){
 solid(x,.78,z,2.73,.114,.78,0xd8a260);box(x,.42,z+.62,2.31,.129,.41,wood)
 for(let j of [-1,1]){box(x+j,.407,z,.07,.8,.07,navy);box(x+j,.23,z+.62,.07,.44,.07,navy)}
 box(x-.36,.873,z,.46,.054,.34,teal)
 }
 })
 finishBlock()
}
// Door centre at the face of the portico. x towards the stacks wing, z into the lawn.
const libAngle=.369-PI/2
const libCentre=coord(-8.45,7.42,[50.8,-159,libAngle])
const libWorld=(x,z)=>coord(x,z,[...libCentre,libAngle])
