function parked(x,z,yaw,type){
 at(x,z,yaw,()=>{
 let c=bikePaint[type],r=type===1?.338:.236,h=r+.082
 flat(0,.091,0,2.4,.85,0x272833,8)
 for(let s of [-1,1]){
 let X=s*.589
 ring(X,h,.005,r,type===1?.052:.091,0x243339,16,true)
 ring(X,h,.008,r-.046,.022,0xc0cfcb,16,true)
 if(type===1)for(let j=0;j<5;j++)rod([X+.28*cos(.628*j),h+.28*sin(.628*j),0],[X-.28*cos(.628*j),h-.28*sin(.628*j),0],.007,metal,3)
 else rod([X,h,-.051],[X,h,.051],.128,metal,8)
 }
 if(type===1){
 for(let p of [[-.16,.383,0],[-.233,.924,0]]){
 rod([-.59,h,0],p,.034,c,5);rod(p,[.44,.775,0],.028,c,6)
 }
 rod([-.156,.368,0],[-.246,1,0],.032,c)
 ring(-.155,.383,.035,.117,.035,ink,12,true)
 box(-.25,1.01,0,.342,.083,.178,ink)
 box(.7,.965,0,.32,.23,.38,c)
 for(let j=-1;j<=1;j++)box(.69,1+.05*j,0,.353,.017,.399,0x85532a)
 }else{
 box(0,.321,0,1.03,.125,.368,c)
 box(-.31,.55,0,.568,.405,.39,c);ball(-.432,.699,0,.49,.21,.222,c,7)
 box(-.34,.846,0,.762,.135,.385,0x293944)
 box(.46,.667,0,.217,.537,.391,c)
 box(-.827,.722,0,.052,.12,.241,0xeb4425,6)
 rod([.43,1.01,0],[.59,1.01,0],.123,c,9)
 rod([.592,1.01,0],[.605,1.01,0],.098,0xfff7cd,9,.096,6)
 }
 rod([.589,h,0],[.425,1.157,0],.044,c,6)
 rod([.422,1.132,-.33],[.422,1.132,.33],.039,metal)
 for(let s of [-1,1])rod([.422,1.132,s*.214],[.422,1.132,s*.342],.049,ink,5)
 rod([-.23,.37,.05],[-.32,.07,.23],.018,metal,4)
 })
}
const stands=[
 ['主校门',440,-66,0.50],['铜像广场',486,-6,.51],['德新楼',614,365,.51],['图书馆',720,325,.53],['教学楼①',670,445,.5],
 ['学院楼',732,551,.49],['茶花园',684,657,.06],['青葵园',812,671,.06],['鸣蝉居',608,733,.14],['体育馆',407,728,.49],
 ['罗定桥',832,763,.6],['东一门',967,1016,.19],['甘萄园',960,1050,.26],['澳门桥',933,1341,.32],['教学楼②',990,1437,.35],
 ['东二门',1141,1449,.4],['南运动场',1180,1526,.43],['农场',1142,1797,.05],['南海桥',1244,1733,.46]
]
function makeStations(){
 for(let [name,u,v,a] of stands){
 const [x,z]=P(u,v)
 if(!free(x,z)){console.warn('station occupied',name);continue}
 stops.push({name,x,z,a})
 at(x,z,a,()=>{
 flat(0,.083,0,3.28,6.5,0x447b79,3)
 for(let i=-2;i<=2;i++)flat(0,.084,i*1.44,2.59,.054,white)
 for(let s of [-1,1]){
 flat(s*1.31,.084,0,.056,5.82,white)
 for(let j=0;j<2;j++)parked(0,s*(.76+1.44*j),-.33,s===1?1:2)
 }
 pole(1.45,0,0,.045,2.33,metal)
 for(let s of [-1,1]){
 panel(1.45,2.31,s*.062,2.21,.64,sign('P　校园骑行','#006961','#fff7c0',248,76),s>0?0:PI)
 panel(1.45,1.812,s*.06,2.14,.341,sign('单车  ·  电动车','#fffbe6','#135e52',226,48),s>0?0:PI)
 }
 });finishBlock()
 }
 for(let [p,w,small] of paths2)along(p,(x,z,X,Z,L)=>{
 if(L<42||small)return
 for(let j=0;j<(L>76?2:1);j++){
 let off=(j===0?1:-1)*w*.28,u=off*(Z-z)/L,v=off*(x-X)/L
 if(clearLine(x+u,z+v,X+u,Z+v))walkers.push([x+u,z+v,X+u,Z+v,L,range(0,2),floor(range(0,6))])
 }
 })
}
function animateWorld(t){
 if(typeof extraScene==="function")extraScene()
 for(let [x,z,X,Z,len,b,k] of walkers){
 let q=(b+t*1.25/len)%2,a=q>1?2-q:q,u=x+(X-x)*a,v=z+(Z-z)*a
 if(hypot(player.x-u,player.z-v)<70)student(u,.077,v,atan2(X-x,Z-z)+(q>1?PI:0),sin(5.7*t+12*b),k)
 }
 if(hereBy(...catPos)<94)cat(...catPos,t)
 let v=state.park
 if(v&&hypot(player.x-v.x,player.z-v.z)<94)parked(v.x,v.z,PI/2-v.yaw,v.type)
 if(state.ride&&!clean&&!flight)cockpit(t)
}
function cockpit(t){
 // Build a small view-space 3D foreground so the brake levers and hands follow steering.
 let e=state.ride===2,c=bikePaint[state.ride],k=fov[1]/.68,scale=min(1,fov[0]/.88)
 let bob=(e?.002:.006)*sin(t*(4+speed))*min(1,speed/3),tilt=lean*.105
 let offset=idx
 for(let s of [-1,1]){
 let X=.353*s
 rod([.03*s,-.325,.84],[X,-.268,.735],.019,e?ink:0xb8c9c9,8)
 rod([.298*s,-.27,.736],[.506*s,-.27,.736],.03,0x243339,10)
 for(let j=0;j<5;j++)rod([s*(.313+j*.046),-.27,.736],[s*(.32+j*.046),-.27,.736],.031,0x455151,8)
 rod([.31*s,-.279,.745],[.455*s,-.235,.831],.011,metal,6)
 rod([.29*s,-.26,.736],[.285*s,-.334,.91],.009,ink,5)
 rod([.285*s,-.334,.91],[.057*s,-.57,.867],.008,ink,5)
 let skin=0xe9a777
 rod([.42*s,-.524,.487],[.392*s,-.315,.69],.077,0xfdf7e6,10,.058)
 rod([.393*s,-.327,.678],[.39*s,-.277,.737],.055,skin,9,.063)
 ball(.39*s,-.262,.741,.074,.053,.061,skin,9)
 for(let j=0;j<4;j++)ball((.347+.029*j)*s,-.25,.767,.018,.035,.043,0xffc598,7)
 ball(.326*s,-.275,.715,.033,.024,.043,0xf8bc8b)
 }
 if(e){
 ball(0,-.431,.809,.32,.147,.158,c,16)
 ball(0,-.36,.768,.198,.116,.126,0x243538,18)
 box(0,-.326,.644,.184,.082,.011,0x102222)
 for(let j=0;j<5;j++)box(j*.025-.059,-.338,.633,.021,.011,.006,0x52fff1,6)
 box(0,-.3,.631,.084,.005,.006,0xc6fecd,6)
 }else{
 rod([0,-.62,.77],[0,-.313,.84],.046,c,9)
 rod([-.068,-.318,.836],[.068,-.318,.836],.027,metal,7)
 ball(.262,-.231,.762,.038,.031,.041,0xf8ba3d,9)
 for(let j=-5;j<=5;j++)rod([j*.05,-.577,1.01],[j*.056,-.384,1.085],.005,0x38484a,4)
 rod([-.285,-.385,1.08],[.285,-.385,1.08],.014,c,6)
 }
 for(let i=offset;i<idx;i+=12)for(let m=0;m<=3;m+=3){
 let x=verts[i+m],y=verts[i+m+1],z=verts[i+m+2]
 let a=(x*cos(tilt)+y*sin(tilt))*scale,b=(y*cos(tilt)-x*sin(tilt))*k+(m?0:bob)
 for(let j=0;j<3;j++)verts[i+m+j]=(m?0:eye[j])+a*rt[j]+b*up[j]+z*fw[j]
 }
}
function rideStep(dt,drive,turn){
 let elec=state.ride===2
 let fast=keys.ShiftLeft||keys.ShiftRight
 let maxV=elec?(fast?11.2:8.4):(fast?7.1:5.45)
 let old=speed
 let brake=keys.Space||drive<-.14
 if(brake)speed=max(0,speed-dt*(keys.Space?13:8))
 else if(drive>.08)speed+=(maxV*drive-speed)*min(1,dt*(elec?1.35:.96))
 else speed=max(0,speed-dt*(.73+speed*.154))
 lean+=(turn-lean)*min(1,dt*7)
 player.yaw+=turn*dt*(2.2-.07*speed)
 let d=.5*(speed+old)*dt
 let moved=walkBy(sin(player.yaw)*d,-cos(player.yaw)*d)
 state.meters+=moved
 if(d>.02&&moved<d*.21)speed=0
}

// Viewpoints face the selected destination. Do not route through buildings.
const hereBy=(x,z)=>hypot(x-player.x,z-player.z)
const bearing=(x,z,a,b)=>atan2(a-x,z-b)
