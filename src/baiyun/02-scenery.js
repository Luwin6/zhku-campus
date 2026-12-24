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
function flowers(x,y,z,w,d,count,col=pink){
 for(let i=0;i<count;i++){
 let a=x+range(-w,w)*.5,b=z+range(-d,d)*.5,h=y+range(-.085,.12),r=range(.068,.148)
 if(i%3===0)ball(a,h-.11,b,.235,.177,.225,pick([0x2a894e,0x51ab48,0x539e36]),4)
 let color=pick([col,col,col,col===pink?0xff85b3:0xffea9a])
 ball(a,h,b,r,r*.78,r*.85,color,4)
 }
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

const tilt=.249, ang=.369, W=0xf2f0e6, putty=0xe3d7bf, roof=0x47725a, asphalt=0x858683, aqua=0x5b827e,rose=0xc78068
const chunks=[],mapBlocks=[],grounds=[],paths2=[],fences=[],bins=new Map()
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
 let show=flight?hypot(dx,dz)<r+min(2210,640+flight.y*3.3):hypot(dx,dz)<r+477&&(d>-r-13&&abs(dx*cos(player.yaw)+dz*sin(player.yaw))<max(0,d)*fov[0]+r*2.1+25+abs(player.pitch)*100||abs(player.pitch)>1)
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
function elm(x,z,k=1,kind=0){
 let [u,v]=coord(x,z);trees.push([u,v,k,kind]);block(x,z,.59*k,.59*k)
 let h=(kind===1?9.55:5.86)*k
 pole(x,0,z,.352*k,h,0x756049,7,.178*k);pole(x,0,z,.363*k,1.02,W,7,.327*k)
 if(kind===1){
 for(let i=0;i<16;i++){
 let a=i*2.39,l=range(2.7,4)*k,b=range(-2.2,1.9)*k,clr=pick([0x286445,0x307d45,0x478442,0x769633])
 let p=(j,m)=>[x+l*j*cos(a)+m*sin(a),h+1.14*k*sin(PI*j)+b*j-m*m,z+l*j*sin(a)-m*cos(a)]
 for(let j=0;j<5;j++)for(let s of [-1,1]){
 let t=j*.2;quad(p(t,0),p(t+.2,0),p(t+.21,s*(.04+.51*k*sin((t+.2)*PI))),p(t+.046,s*(.04+.51*k*sin(t*PI))),clr,0,[.41*s*sin(a),.89,.41*s*cos(a)])
 }
 }
 }else{
 let tones=kind===2?[0x4d7544,0x8f7a59,0xcd7382,0xff99a8]:pick([[0x205c46,0x327949,0x498c44,0x6d9f43],[0x346847,0x407a3b,0x689946,0x8dbd4c],[0x205b43,0x256b48,0x36834e,0x68a848]])
 for(let j=0;j<6;j++){
 let a=j*2.4,r=range(1.65,3.4)*k,l=range(2.63,3.7)*k,X=x+r*cos(a),Z=z+r*sin(a),Y=h+range(-.65,1.65)*k
 if(j<4)rod([x,h*.45,z],[X,Y,Z],.19*k,0x79614e,5,.066*k)
 ball(X,Y,Z,l,l*.74,l,tones[j%2],6)
 ball(X+.48*k,Y+l*.5,Z,l*.82,l*.59,l*.86,tones[2+j%2],6)
 }
 ball(x,h+2.46*k,z,3.5*k,2.5*k,3.6*k,tones[2],7)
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
function hedge(x,z,w,d){
 solid(x,.414,z,w,.83,d,0x457d3b)
 for(let i=0;i<max(w,d);i+=1.9){
 let r=i-max(w,d)/2+.72;ball(x+(w>d?r:0),.829,z+(w>d?0:r),w>d?1.2:w*.68,.51,d>w?1.2:d*.68,0x639541,5)
 }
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

function student(x,y,z,angle,step,k){
 let side=sin(angle),front=cos(angle),K=k%2?.966:1
 let pt=(dx,h,dz)=>[x+(dx*front+dz*side)*K,y+h*K+abs(step)*.041,z+(-dx*side+dz*front)*K]
 let cloth=[0xfff8eb,0xfff3dc,0x9dd5ef,0xffcf47,0x4eab96,0xdf7552][k],pants=[0x54779e,0x38618a,0x314463,0xfff5df,0x455069,0x364561][k],hair=k===3?0x784032:k===0?0x432e28:0x292639,skin=0xffc297
 flat(x,y+.016,z,1.28,1.13,0x36274c,8)
 let near=hypot(x-player.x,z-player.z)<21
 let shirtY=pt(0,.83,0)
 rod(shirtY,pt(0,1.31,0),.214,cloth,7,.233)
 if(k===3)rod(pt(0,.52,0),pt(0,.932,0),.323,pants,9,.194)
 for(let s of [-1,1]){
 let a=step*s,leg=(k==3?skin:pants)
 let hip=pt(s*.107,.86,0),knee=pt(s*.113,.47,a*.177+.053),foot=pt(s*.117,.107+max(0,-a)*.109,a*.257)
 foot[1]-=abs(step)*.041
 rod(hip,knee,.106,leg,5,.081);rod(knee,foot,.083,leg,5,.062)
 ball(foot[0]+side*.037,foot[1],foot[2]+front*.037,.11,.106,.138,white,6)
 let sh=pt(s*.2,1.252,0),el=pt(s*.27,.999,-a*.086),hand=pt(s*.266,.76,-a*.212+.07)
 rod(sh,el,.1,cloth,6,.084);rod(el,hand,.068,skin,5,.054)
 if(near)ball(...hand,.067,.081,.064,skin,5)
 if(k<4)rod(pt(s*.164,1.303,.099),pt(s*.164,.97,.119),.032,navy,5)
 }
 if(k<4){ball(...pt(0,1.072,-.203),.243,.306,.163,k==3?wood:navy,7);ball(...pt(0,.993,-.315),.197,.139,.081,k==3?0xefac64:0x406987,6)}
 ball(...pt(0,1.322,0),.13,.172,.122,skin,6)
 ball(...pt(0,1.552,.016),.237,.264,.237,skin,9)
 ball(...pt(0,1.683,-.028),.26,.214,.252,hair,9)
 ball(...pt(0,1.56,-.081),.234,.244,.215,hair,7)
 if(k%2){
 ball(...pt(0,1.422,-.172),.256,.301,.188,hair)
 ball(...pt(.093,1.55,-.224),.134,.146,.134,hair)
 }
 if(near){
 for(let s of [-1,1]){
 ball(...pt(.083*s,1.523,.212),.021,.031,.021,0x262332,5)
 ball(...pt(.131*s,1.484,.182),.038,.018,.024,0xfc9378,5)
 ball(...pt(.198*s,1.64,.073),.057,.139,.106,hair,6)
 }
 rod(pt(-.03,1.45,.214),pt(.03,1.45,.214),.008,0x9d5b50,4)
 for(let j=-1;j<=1;j++)ball(...pt(j*.103,1.692,.165),.095,.091+.017*j,.073,hair,5)
 }
}
function cat(x,z,t){
 let c=0xf99739,m=0xfff3ce,h=.579+sin(t*2)*.018
 flat(x,.125,z,1.15,1.17,0x302335,8)
 ball(x,.347,z,.226,.296,.232,c);ball(x,.306,z+.145,.146,.231,.091,m)
 ball(x,h,z+.069,.257,.216,.211,c,9)
 ball(x,h-.076,z+.199,.175,.096,.092,m)
 for(let s of [-1,1]){
 ball(x+s*.117,.154,z+.171,.093,.084,.101,m)
 rod([x+s*.138,h+.079,z+.077],[x+s*.188,h+.293,z+.035],.111,c,5,.014)
 tri([x+s*.09,h+.15,z+.17],[x+s*.195,h+.142,z+.153],[x+s*.179,h+.261,z+.086],0xfe9291,0,[0,0,1])
 ball(x+s*.095,h+.004,z+.243,.032,.031,.021,ink,6)
 }
 ball(x,h-.036,z+.286,.029,.022,.019,0xa14639,5)
 let a=[x+.111,.196,z-.14],b=[x+.358,.237,z-.238],e=[x+.491,.41,z+sin(t*3)*.177]
 rod(a,b,.069,c);rod(b,e,.068,c);rod(e,[x+.491,.508,e[2]],.069,m)
}

const paths={
 play:'<path fill="currentColor" stroke="none" d="M3 3Q3 0 6 2L21 10Q24 12 21 14L6 22Q3 24 3 21Z"/>',
 book:'<path d="M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21M5 9L9 10M5 13L9 14"/>',
 full:'<path d="M3 9V4H9M15 4h6v5M21 15v5h-6M9 20H3v-5"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0Z"/><circle cx="12" cy="10" r="3"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2Z"/><circle cx="12" cy="13" r="4"/>',
 map:'<path d="M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
 stamp:'<path d="M6 12h2c3 0 0-4 0-6a4 4 0 018 0c0 2-3 6 0 6h2a3 3 0 013 3v3H3v-3a3 3 0 013-3ZM5 22h14"/>',
 mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
 x:'<path d="M5 5l14 14M19 5 5 19"/>',tick:'<path d="M4 12l5 5L20 6"/>',leaf:'<path d="M5 19Q-1 3 21 3Q22 22 5 19ZM3 22 15 9"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>'
}
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>'}

function toggleAudio(){
 if(!volumeCtx){
 try{
 volumeCtx=new (window.AudioContext||window.webkitAudioContext)()
 let a=volumeCtx,b=a.createBuffer(1,a.sampleRate*3,a.sampleRate),ar=b.getChannelData(0),v=0
 for(let i=0;i<ar.length;i++){v=(v+.02*(Math.random()*2-1))/1.025;ar[i]=v}
 wind=a.createBufferSource();wind.buffer=b;wind.loop=true;windGain=a.createGain();windGain.gain.value=.128
 wind.connect(windGain);windGain.connect(a.destination);wind.start()
 }catch{return}
 }
 soundOn=!soundOn
 if(soundOn)volumeCtx.resume().catch(()=>{});else volumeCtx.suspend().catch(()=>{})
 $('sound').innerHTML=icon(soundOn?'volume':'mute');$('sound').title=soundOn?'关闭音效':'开启音效'
}
function tone(a,b,d,v=.055,delay=0,type='sine'){
 if(!soundOn||!volumeCtx)return
 let ctx=volumeCtx,o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay
 o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d+.02)
}
function chime(){[523,659,784,1046].forEach((k,i)=>tone(k,k,.45,.068,i*.074))}
function full(){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}catch{}}

// All game camera input is consumed once, before walking and rendering. No
// angle queue survives a frame, even if the browser sends a large batch.
const DEG=PI/180, inputLimit=22*DEG, frameLimit=18*DEG
let turnX=0,turnY=0,turnSize=0,turnPending=null,turnSource=''
let frameDX=0,frameDY=0,frameRejected=false,turnLast=-Infinity
function clearFrameTurn(){
 frameDX=frameDY=0;frameRejected=false;turnPending=null
}
function resetTurn(){
 clearFrameTurn();turnX=turnY=turnSize=0;turnLast=-Infinity;turnSource=''
}
function queueDelta(x,y){
 frameDX+=x;frameDY+=y
 if(hypot(frameDX,frameDY)>52*DEG)frameRejected=true
}
function mouseTurn(dx,dy,stamp,source){
 if(mode!=='play'||shooting||!Number.isFinite(dx)||!Number.isFinite(dy))return
 if(source!=='touch'&&(state.lookMode==='keys'||(source==='locked'&&state.lookMode==='drag')))return
 if(!Number.isFinite(stamp))stamp=performance.now()
 if(source!==turnSource||stamp<turnLast||stamp-turnLast>100)resetTurn()
 turnSource=source;turnLast=stamp
 const gain=source==='locked'?.00244:source==='touch'?.005:.004
 const x=dx*gain,y=-dy*gain,n=hypot(x,y)
 if(!n||frameRejected)return
 // Never combine oversized samples, including two consecutive deltas that
 // point the same way. A fallback drag can also jump when the window moves.
 if(n>inputLimit){turnPending=null;return}
 if(state.turnGuard!==false&&source!=='touch'){
 const p=turnPending
 turnPending=null
 let confirmed=false
 if(p&&stamp-p.time<=36){
 const agreement=(x*p.x+y*p.y)/(n*p.size)
 if(agreement<-.96&&p.size>9*DEG&&abs(p.size-n)<p.size*.18)return
 if(agreement>.56&&n>=p.size*.19&&n<=p.size*4.2){
 queueDelta(p.x,p.y);confirmed=true
 }
 }
 const direction=(x*turnX+y*turnY)/n
 const flip=direction<-.45&&n>max(2.2*DEG,min(7.5*DEG,turnSize*.66))
 const surge=turnSize>0&&n>max(9*DEG,turnSize*4.6+DEG)
 if(!confirmed&&(flip||surge)){
 turnPending={x,y,size:n,time:stamp}
 // Remember only the direction on the next frame. Never carry a delayed
 // displacement forward if a second event hasn't confirmed it in this one.
 turnX=x/n;turnY=y/n;turnSize=n
 return
 }
 }
 queueDelta(x,y)
 turnX=x/n;turnY=y/n;turnSize=max(n,turnSize*.72)
}
function flushTurn(dt){
 let dx=frameRejected?0:frameDX,dy=frameRejected?0:frameDY
 if(frameRejected)resetTurn()
 else clearFrameTurn()
 if(mode!=='play'||shooting)return
 dx+=(Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft))*dt*1.965
 dy+=(Number(!!keys.ArrowUp)-Number(!!keys.ArrowDown))*dt*1.44
 const amount=hypot(dx,dy)
 if(!Number.isFinite(amount)||amount===0)return
 const k=min(1,frameLimit/amount,max(.035,dt*16.75)/amount)
 look(dx*k,dy*k)
}
async function lock(){
 if(touch||state.lookMode==='drag'||state.lookMode==='keys'||document.pointerLockElement||!screen3d.requestPointerLock)return
 resetTurn()
 try{
 if(state.turnGuard!==false){
 try{await screen3d.requestPointerLock({unadjustedMovement:true});return}
 catch(err){
 if(err.name!=='NotSupportedError'&&err.name!=='TypeError')return
 if(document.pointerLockElement||!['play','loading'].includes(mode))return
 }
 }
 await screen3d.requestPointerLock()
 }catch{/* Drag-to-look and arrow keys stay available without pointer lock. */}
}

// Local plan grid, east right and south down. One grid interval ≈ 1.24 m.
// Sources, limitations and control points are documented in docs/BAIYUN.md.
// World, map, spawn positions, and routing share this one coordinate transform.
const UNIT=1.236
const P=(u,v)=>[(u-800)*UNIT,(v+75)*UNIT]
const grid=chain=>chain.map(p=>P(...p))
const atSite=(u,v,a,fn)=>at(...P(u,v),a,fn)
const lane=(points,width,walk=false)=>path(grid(points),width,walk)
const campus=grid([[357,-95],[451,-146],[537,-30],[600,25],[678,161],[789,301],[854,340],[891,478],[926,594],[967,761],[986,922],[1001,1020],[1052,1174],[1110,1310],[1177,1452],[1236,1580],[1311,1682],[1368,1778],[1430,1860],[1487,1945],[1360,1994],[1230,2037],[1105,2088],[1008,2110],[952,2049],[966,1946],[1009,1830],[1020,1737],[1068,1682],[1030,1581],[994,1534],[903,1503],[856,1432],[818,1320],[827,1200],[826,1104],[866,1052],[861,944],[828,912],[772,875],[696,821],[622,838],[549,823],[495,833],[436,781],[323,766],[248,819],[194,792],[207,696],[252,640],[377,586],[481,617],[551,625],[571,641],[633,612],[569,479],[528,421],[515,333],[496,203],[446,125],[445,85],[400,14]])
// Bank edges and road junctions. The west end first runs east, turning
// southeast and finally south. Bridge endpoints meet the actual road graph.
const riverPlan=[[432,599,7],[518,655,7],[586,672,8],[632,680,8],[657,683,8],[713,689,8],[750,693,8],[785,701,8],[817,718,8],[839,741,8],[855,763,8],[870,792,8],[883,829,8],[895,885,8],[905,943,8],[915,1003,8],[921,1039,8],[929,1102,9],[935,1156,10],[950,1210,11],[960,1260,13],[963,1295,14],[968,1323,15],[987,1358,16],[1018,1405,16],[1041,1450,16],[1058,1493,16],[1080,1538,13],[1101,1598,12],[1124,1651,11],[1161,1693,10],[1220,1738,9],[1243,1782,9],[1266,1870,9],[1294,1964,9],[1312,2014,9],[1342,2085,9]]
const water=grid(riverPlan),canal=grid([[449,71],[482,50],[509,33],[560,1]])
const lake=grid([[1085,1775],[1120,1780],[1117,1822],[1092,1873],[1049,1908],[1005,1950],[986,2039],[952,2048],[977,1949],[1003,1887],[1058,1821]])
const tracks=[[348,699,.48,1.04],[1148,1545,.434,.995]]
const outsideRoad=grid([[346,-59],[471,-126],[572,-179]])
const guangxin=grid([[476,-143],[532,-30],[665,130],[779,262],[862,330],[930,587],[977,794],[995,965],[1011,1040],[1080,1226],[1181,1447],[1280,1656],[1346,1774],[1443,1907],[1517,1965]])
const bridgeData=[
 ['校友桥',4,[659,659],[655,704],12],
 ['罗定桥',9,[822,758],[856,724],5.6],
 ['乐昌桥',16,[901,1042],[941,1036],12],
 ['澳门桥',22,[941,1332],[995,1314],6],
 ['中山桥',26,[1029,1504],[1087,1482],13],
 ['南海桥',31,[1202,1751],[1238,1725],5.5]
]
const crossings=bridgeData.map(([name,index,p,q,w])=>{
 const [x,z]=water[index],a=P(...p),b=P(...q),angle=atan2(a[1]-b[1],b[0]-a[0])
 return {name,index,x,z,a,b,angle,w,half:riverPlan[index][2]*UNIT+3}
})
const isBridge=(x,z,o,extra=0)=>abs((x-o.x)*sin(o.angle)+(z-o.z)*cos(o.angle))<=o.w/2-.28+extra&&abs((x-o.x)*cos(o.angle)-(z-o.z)*sin(o.angle))<=o.half+1+extra
const spots=[],stops=[],extras=[],blocks=[],geo=[],graph=[],pinSet=[],treesHere=[],walkers=[]
const wet=[]
function free(x,z){
 if(!inside(x,z,campus))return false
 for(let [x0,x1,z0,z1,p] of wet)if(x>=x0&&x<=x1&&z>=z0&&z<=z1&&inside(x,z,p)&&!crossings.some(c=>isBridge(x,z,c)))return false
 const group=bins.get(floor(x/8)*1024+floor(z/8))
 if(group)for(let [u,v,X,Z,c,s] of group){
 const a=x-u,b=z-v;if(abs(a*c-b*s)<X&&abs(a*s+b*c)<Z)return false
 }
 return true
}
function pondBounds(p){
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
 wet.push([min(...xs),max(...xs),min(...zs),max(...zs),p])
}
const raceStart=P(1120,1485),raceEnd=P(1176,1605)
const catPos=P(455,8), gardenStart=P(1183,1770)
