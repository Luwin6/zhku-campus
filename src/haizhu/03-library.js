function libLocal(x,z){
 let a=x-libCentre[0],b=z-libCentre[1]
 return [a*cos(libAngle)-b*sin(libAngle),a*sin(libAngle)+b*cos(libAngle)]
}
function libHeight(x,z){
 let [u,v]=libLocal(x,z)
 if(abs(u)>7.74||v>2.97||v< -12.55)return 0
 return .78*clamp((2.96-v)/1.83,0,1)
}
const libViews=[
 ['图书馆 · 草坪',-10.9,30.5,.199,.308,.535],
 ['图书馆 · 侧前',-23.24,11.04,1.002,.259,.397],
 ['图书馆 · 门前',-.07,8.2,.004,.23,.65],
 ['图书馆 · 借阅处',0,-3.48,0,.016,.65]
]
function libPose(i){
 let [title,x,z,a,p]=libViews[i];return [title,...libWorld(x,z),a-libAngle,p]
}
let libView=-1
function toLibrary(i){
 let [name,x,z,yaw,pitch]=libPose(i)
 cancelSpecial();stop()
 Object.assign(player,{x,z,yaw,pitch})
 libView=i;state.target=-1;route=[];state.brass=i===0;refresh();save()
}
function library(){
 at(...libCentre,libAngle,()=>{
  readingHall();frontBlock();bookStack();entranceCourt();libraryGarden()
 })
 finishBlock()
 building(57,-131,11,18,5,'old',ang,{label:'科 学 楼'})
 finishBlock()
}

const porcelain=0xf8f8f4,alum=0x3a3933
// A panel is built as a solid between six planes. All facade details are in local metres.
function stoneBay(x,X,y,Y,z,Z,c=porcelain,t=15){
 box((x+X)/2,(y+Y)/2,(z+Z)/2,X-x,Y-y,Z-z,c,t)
}
function diagonal(x,y,X,Y,z,depth,width,c,t=15){
 let dx=X-x,dy=Y-y,k=width*.5/hypot(dx,dy),a=-dy*k,b=dx*k
 let A=[x+a,y+b,z],B=[x-a,y-b,z],C=[X-a,Y-b,z],D=[X+a,Y+b,z],p=[A,B,C,D],q=p.map(v=>[v[0],v[1],z-depth])
 quad(A,B,C,D,c,t,[0,0,1]);quad(q[3],q[2],q[1],q[0],c,t,[0,0,-1])
 for(let i=0;i<4;i++)quad(p[i],q[i],q[(i+1)%4],p[(i+1)%4],c,t)
}
function libraryWindows(x,X,y,Y,z,n,inside=false){
 let d=(X-x)/n
 stoneBay(x,X,y,Y,z-.14,z-.083,0x1e2829)
 for(let j=0;j<n;j++){
  let a=x+j*d
  stoneBay(a+.017,a+d-.012,y+.022,Y-.023,z-.06,z,inside?0x202725:artistColor([0x3d5056,0x4f616a,0x394c53,0x48585b]),16)
  box(a,(y+Y)/2,z+.021,.062,Y-y,.087,alum)
  if(!inside&&j%5===3){
   box(a+d*.5,Y-.236,z+.051,d-.076,.446,.022,0x98a0a1,16)
   box(a+d*.5,Y-.451,z+.066,d-.05,.04,.077,0x262926)
  }
 }
 for(let h of [y,Y-.58,Y])box((x+X)*.5,h,z+.038,X-x+.07,.065,.09,alum)
 box(X,(y+Y)/2,z+.024,.068,Y-y,.11,alum)
}
function frontBlock(){
 let H=20.34
 plot(-4.96,-7.19,24.98,14.38,'#e6e2d9')
 block(-12.51,-7.4,9.6,14.8);block(12.76,-7.38,10.13,14.75)
 // Massive north end with a covered arcade on the return.
 stoneBay(-17.44,-7.69,0,4.39,-2.28,0)
 stoneBay(-16.02,-7.67,0,4.39,-14.8,-2.27,0xc3beb0)
 for(let x of [-17.23,-14.19])for(let i=0;i<4;i++)box(x,2.22,-3-i*3.84,.47,4.44,.56,porcelain,15)
 stoneBay(-17.44,7.74,4.38,10.48,-14.8,0)
 stoneBay(-17.44,-6.59,10.47,H,-14.8,0)
 stoneBay(6.29,7.74,10.47,H,-14.8,0)
 stoneBay(-6.61,6.31,10.46,H,-14.8,-2.55,0x343a35)
 // Four deep mural bays per tier, open to the sky in front of the recessed glazing.
 const left=-6.59,right=6.29,unit=(right-left)/4
 for(let j=0;j<3;j++){
  let y=10.48+3.185*j,Y=y+2.067
  stoneBay(left,right,Y,Y+(j===2?H-Y:1.119),-2.6,0)
  stoneBay(left-.1,right+.1,y-.1,y+.027,-.23,.139,0xe1ded3)
  stoneBay(left,right,y+.027,y+.179,-1.29,.117,0x948e79)
  stoneBay(left,right,y+.014,y+.196,-.015,.146,0xc4c4ae)
  libraryWindows(left,right,y+.05,Y,-.363,12,true)
  for(let i=0;i<5;i++){
   let x=left+i*unit
   stoneBay(x-.153,x+.153,y,Y,-.375,.004)
   if(i<4)diagonal(x+.066,i%2?y:Y,x+unit-.063,i%2?Y:y,.008,.212,.371,porcelain)
  }
  vines(left,right,y+.136,j)
 }
 // Tile returns, thin coping and lightning protection.
 stoneBay(-17.55,7.82,H,H+.086,-14.89,.027,0xdadad4)
 for(let y of [10.45,13.64,16.82])box(-11.78,y,-.008,9.6,.012,.011,0xe6e6de)
 for(let i=0;i<5;i++){
  let y=1.36+3.73*i
  at(-17.465,-8.91,-PI/2,()=>libraryWindows(-5.13,5.66,y,y+2.07,i?0:-1.42,9))
 }
 // Offset vertical inscription wall, noticeably recessed relative to the braced block.
 plot(12.74,-7.78,9.93,14.51,'#dfdad0')
 stoneBay(7.701,17.79,.006,19.85,-15.28,-.98,0xfafaf8)
 stoneBay(7.7,17.8,19.84,19.97,-15.28,-.946,0xe7e8df)
 stoneBay(7.69,8.02,0,4.39,-2.5,.001)
 for(let i=0;i<=8;i++)pole(7.76+i*1.24,19.98,-.65,.018,i===8?.42:.178,0x798078,5)
 rod([7.75,20.12,-.65],[17.7,20.12,-.65],.02,0x8d9389)
 acUnit(-7.04,10.858,.23)
 inscriptions()
}
function acUnit(x,y,z){
 box(x,y,z,1.01,.695,.412,0xccc8b7)
 for(let i=0;i<12;i++)box(x+.315,y-.24+i*.044,z+.213,.217,.019,.02,0x5b6158)
 rod([x-.137,y,z+.204],[x-.137,y,z+.22],.28,0x47493d,17)
 for(let j=0;j<8;j++)ring(x-.137,y,z+.238,.041+j*.031,.011,0xd4cec2,28,true)
 for(let i of [-1,1])box(x+.35*i,y-.373,z,.058,.062,.56,alum)
}
function bookStack(){
 // Recessed, open stair landings connect the taller stack wing.
 plot(22.25,-6.99,8.94,15.64,'#d3cebf')
 block(22.27,-6.76,8.89,15.59)
 stoneBay(17.79,19.78,0,20.67,-14.5,-5.57,0x817e76)
 stoneBay(17.79,19.85,0,18.98,-5.57,-.689,0x4e5351,16)
 stoneBay(18.92,25.85,0,22.08,-14.29,-3.12)
 for(let i=0;i<3;i++)stoneBay(20.18+i*1.59,20.73+i*1.59,20.57,21.33,-3.12,-3.06,0x303632,16)
 stoneBay(19.71,26.87,0,19.38,-14.56,.71)
 for(let i=0;i<5;i++){
  let y=3.83*i
  stoneBay(17.79,20.03,y,y+1.02,-5.59,-.54)
  stoneBay(17.79,20.03,y+1.021,y+1.097,-5.61,-.51,0xd5d4ce)
  libraryWindows(21.34,26.62,y+.915,y+2.962,.758,7)
  stoneBay(21.16,26.87,y+.73,y+.9,.68,.848)
  for(let j=0;j<=7;j++)box(21.33+j*.758,y+1.92,.829,.038,2.019,.065,0xc5c6c0)
  stoneBay(21.16,26.87,y+2.986,y+3.825,.67,.863)
  stoneBay(20.06,20.49,y+1.65,y+2.48,1.23,1.253,0x696b69,16)
  at(26.91,-6.885,PI/2,()=>libraryWindows(-7.23,7.23,y+.93,y+2.936,0,10))
 }
 stoneBay(18.67,19.78,17.66,20.68,-5.85,.94)
 stoneBay(19.72,21.22,0,20.64,-5.77,1.236)
 stoneBay(26.56,26.93,0,19.38,-4.75,.919)
 // Shaded glazing wrapping the back of the reading rooms.
 at(-.4,-14.833,PI,()=>{
  for(let i=0;i<5;i++)libraryWindows(-7.21,16.77,1.2+i*3.71,3.14+i*3.71,.018,21)
 })
}
// Extrude outlined lettering into closed low-relief solids, with holes.
// Generate relief letters in the browser. No font binaries or stored glyph outlines.
// Each contour follows occupied cells clockwise; inside contours wind the other way.
const letterShapes = new Map()
function letterOutline(letter) {
  if (letterShapes.has(letter)) return letterShapes.get(letter)
  const canvas=document.createElement('canvas')
  const side=88
  canvas.width=canvas.height=side
  const g=canvas.getContext('2d',{willReadFrequently:true})
  g.font='bold 72px "KaiTi","STKaiti","Noto Serif CJK SC",serif'
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillText(letter,side/2,side/2)
  const pixels=g.getImageData(0,0,side,side).data
  const ink=i=>pixels[i*4+3]>108
  const links=new Map(), loops=[]
  function edge(p,q){
    if(!links.has(p))links.set(p,[])
    links.get(p).push(q)
  }
  for(let i=side+1;i<side*(side-1);i++){
    if(!ink(i))continue
    if(!ink(i-side))edge(i,i+1)
    if(!ink(i+1))edge(i+1,i+1+side)
    if(!ink(i+side))edge(i+side+1,i+side)
    if(!ink(i-1))edge(i+side,i)
  }
  function simplify(p,a,b,out){
    let [x,y]=p[a],dx=p[b][0]-x,dy=p[b][1]-y,d=dx*dx+dy*dy||1,j=-1,f=.91
    for(let i=a+1;i<b;i++){
      const X=p[i][0]-x,Y=p[i][1]-y,s=clamp((X*dx+Y*dy)/d,0,1)
      const err=(X-s*dx)**2+(Y-s*dy)**2
      if(err>f){f=err;j=i}
    }
    if(j<0)out.push(x,y)
    else {simplify(p,a,j,out);simplify(p,j,b,out)}
  }
  while(links.size){
    const start=links.keys().next().value,points=[]
    let p=start
    do {
      points.push([p%side,Math.floor(p/side)])
      let adj=links.get(p),q=adj.pop()
      if(adj.length===0)links.delete(p)
      p=q
    }while(p!==start)
    points.push(points[0])
    let out=[]
    simplify(points,0,points.length-1,out)
    if(out.length>=6)loops.push(out)
  }
  letterShapes.set(letter,loops)
  return loops
}
function castGlyph(index,cx,cy,z,w,h,metal,t,depth){
 let chains=letterOutline(typeof index==='string'?index:'为中华之崛起而读书圖書館'[index]),arr=[],levels=[],l=1e4,r=0,b=1e4,u=0
 for(let outline of chains)for(let i=0;i<outline.length;i+=2){
  let x=outline[i],y=outline[i+1],X=outline[(i+2)%outline.length],Y=outline[(i+3)%outline.length]
  if(y!==Y)arr.push([x,y,X,Y])
  l=min(l,x);b=min(b,y);u=max(u,y);r=max(r,x);levels.push(y)
 }
 let point=(x,y,d=z)=>[cx+((x-l)/(r-l)-.5)*w,cy+(.5-(y-b)/(u-b))*h,d]
 let lv=[...new Set(levels)].sort((a,b)=>a-b)
 for(let i=1;i<lv.length;i++){
  let a=lv[i-1],e=lv[i],mid=(a+e)*.5
  let cuts=arr.filter(([x,y,X,Y])=>min(y,Y)<mid&&max(y,Y)>mid).map(([x,y,X,Y])=>{
   let q=(X-x)/(Y-y);return [x+(a-y)*q,x+(e-y)*q]
  }).sort((a,b)=>a[0]+a[1]-b[0]-b[1])
  for(let j=1;j<cuts.length;j+=2){
   let L=cuts[j-1],R=cuts[j]
   quad(point(L[1],e),point(R[1],e),point(R[0],a),point(L[0],a),metal,t,[0,0,1])
  }
 }
 for(let o of chains)for(let i=0;i<o.length;i+=2){
  let x=o[i],y=o[i+1],X=o[(i+2)%o.length],Y=o[(i+3)%o.length]
  if(x===X&&y===Y)continue
  quad(point(x,y),point(X,Y),point(X,Y,z-depth),point(x,y,z-depth),t===18?0x672619:0x463c2d,0)
 }
}
function inscriptions(){
 // Nine individually cast characters: 为中华之崛起而读书
 for(let i=0;i<9;i++)castGlyph(i,(i-4)*1.38,5.952,.043,[.89,.86,1.02,1.07,1.04,1.02,1.01,1.0,.88][i],i===3?.837:1.012,0xac2d24,18,.042)
 for(let j=0;j<3;j++)castGlyph(9+j,12.17,15.22-j*2.762,-.884,1.86,1.961,0x856337,19,.096)
}
function readingHall(){
 let y=.78
 // Open portico, two tiled square columns and dark folding doors.
 stoneBay(-7.69,7.69,0,.779,-13.16,1.12,0xb6b2a8,17)
 stoneBay(-7.693,7.693,4.325,4.382,-12.91,.024,0xdedfd6,15)
 box(0,4.382,.034,15.44,.066,.096,0x978c7b)
 for(let s of [-1,1]){
  let x=3.1*s
  solid(x,2.55,-1.38,.45,3.55,.5,porcelain,15)
  for(let X of [2.08,6.2])pole(X*s,4.279,-1.14,.168,.044,0xe2d9be,12,.172,6)
  solid(s*7.69,2.55,-7.88,.19,3.55,10.4,0xd8d5c9,15)
  libraryWindows(s<0?-7.6:1.52,s<0?-1.52:7.6,.8,4.32,-2.9,6,true)
  block(s*4.595,-2.89,6.119,.132)
  box(s*1.54,2.55,-2.784,.109,3.47,.163,0x413e33)
  box(s*1.97,1.82,-2.673,.043,.57,.054,0xc6b78f)
  for(let i=0;i<4;i++)box(s*(2.3+i*1.41),1.86,-2.798,1.387,.052,.019,0x84794b)
  panel(s*2.91,2.32,-2.76,.35,.4,sign('开放时间','#efeee0','#28272b',105,66))
 }
 libraryWindows(-1.54,1.54,3.479,4.319,-2.902,3,true)
 box(0,3.48,-2.79,3.12,.077,.16,0x4b493e)
 stoneBay(-7.5,7.5,.75,4.34,-13.45,-12.14,0xbcb4a0)
 block(0,-12.79,15.52,1.31)
 for(let i=0;i<4;i++)for(let j of [-1,0,1])box(j*4.61,4.241,-4.29-i*2.13,1.82,.044,.226,0xffedcb,6)
 // Retain the lending interaction and stock it with books.
 for(let s of [-1,1])for(let x of [4.36,6.71]){
  solid(x*s,2.03,-8.33,.77,2.49,5.996,0x664331)
  for(let i=0;i<6;i++){
   box(x*s,.91+.391*i,-8.33,1.016,.042,6.044,0x9b6844)
   for(let j=0;j<38;j++)box(x*s,.932+.391*i+.152,-11.177+j*.153,.925,randomBetween(.253,.341),.148,artistColor([0x894d33,0xad7c45,0xa9a991,0x325653,0x985844,0x69736e,0xb8b29a,0x404b54]))
  }
 }
 solid(0,1.314,-7.94,4.22,1.088,1.31,0x925d37,14)
 box(0,1.894,-7.94,4.39,.101,1.46,0xd9c9ad)
 panel(0,1.377,-7.255,2.08,.556,sign('借 阅 处','#205348','#f8f2da',322,88,'kai'))
 for(let i=0;i<4;i++)box(-1.16,1.973+i*.06,-7.77,.46,.059,.359,[stone,teal,navy,stone][i])
 box(.85,2.36,-7.94,.72,.457,.08,ink);box(.85,2.08,-7.94,.086,.326,.075,ink)
}
function entranceCourt(){
 // Raised landing, stair nosings and the ramp on the left of the planter.
 for(let i=0;i<5;i++){
  let y=.78-.15*i,z=1.111+i*.367
  stoneBay(-5.47,5.47,.026,y,z,z+.371,0xb1aca0,17)
  box(0,y-.023,z+.358,10.97,.049,.06,0xd3ccbb)
  for(let j=-3;j<=3;j++)box(j*1.49,y+.001,z+.186,.009,.005,.348,0x948c82)
 }
 quad([-7.735,.056,2.974],[-6.82,.056,2.974],[-6.82,.78,1.091],[-7.735,.78,1.091],0xbeb9a9,17)
 for(let g of [-7.736,-6.812])tri([g,.056,2.975],[g,.78,1.091],[g,.032,1.091],0xb9b3a7,17,[1,0,0]);
 for(let s of [-1,1]){
  let x=s*6.166
  box(x,.466,2.03,1.409,.876,2.94,0xece9e2,15);block(x,2.03,1.42,2.96)
  box(x,.894,2.03,1.456,.09,2.968,0xf5f2ea,15)
  box(x,.941,2.043,1.26,.02,2.77,0x584632)
  for(let j=0;j<3;j++)topiary(x,.946,1.01+j*1.033, .919-.047*j)
  if(s===1){box(7.344,.376,1.6,.983,.75,2.188,porcelain,15);block(7.314,1.6,.97,2.206)}
 }
 flat(.6,.043,2.68,38,6.61,0xc4c1b7,17)
 for(let k of [-1,1])for(let j=0;j<3;j++)flat(0,.047,4.85+k*j*.07,21.92,.022,0xa49d89)
 for(let q of [-8.66,9]){
  pole(q,.04,.31,.091,.75,0x766858,9)
  rod([q,.73,.31],[q,.73,.59],.075,0x7e745c,9)
  pole(q,.813,.32,.134,.069,0x974839,9)
 }
 box(7.673,2.12,-1.36,.096,.501,1.13,0xbbb9a6)
 for(let i=-10;i<=10;i++)box(7.621,2.12,-1.36+i*.051,.057,.437,.024,0x8f9080)
}
function vines(l,r,y,row){
 for(let i=0;i<56;i++){
  let x=l+(r-l)*(i+sample())/56
  for(let j=0;j<2;j++)foliage(x,y+.02+sample()*.072,.146,.549,.241+sample()*.19,randomBetween(-.7,.7),randomBetween(-.6,.6),leafPad[i%3])
 }
 for(let i=0;i<18;i++){
  let x=l+(r-l)*sample(),a=randomBetween(-1.33,1.33),height=randomBetween(.28,1.37),d=i%5===0?-.69:1
  let pre=[x,y,.22]
  for(let j=1;j<=11;j++){
   let t=j/11
   let end=[x+sin(a)*t*.846+sin(t*7)*.056,y+height*d*t+.076*sin(t*3),.225+sin(PI*t)*.205]
   rod(pre,end,.011,0x55663d,3)
   let size=.175*(1.18-.55*t)
   foliage(end[0]+(j%2?1:-1)*size*.26,end[1],end[2],size,size*1.12,a,.12*t,leafPad[i%3])
   pre=end
  }
 }
}
function topiary(x,y,z,r){
 let cy=y+r*.59
 pole(x,y,z,r*.098,r*.73,0x4d3f29)
 smoothOval(x,cy,z,r*.81,r*.689,r*.81,0x243c1d,11,20)
 for(let i=0;i<94;i++){
  let t=(i+.5)/94*1.88-.88,a=2.399*i,L=sqrt(1-t*t),s=.82*L*r
  let X=x+s*sin(a),Z=z+s*cos(a),Y=cy+t*.688*r
  foliage(X,Y,Z,r*.446,r*.442,a,-Math.asin(t),leafPad[i%3],artistColor([0xe2e6bf,0xced7c6,0xd3e2ad,0xf2f6df]),[L*sin(a),t,L*cos(a)])
 }
}
function campusLantern(x,z){
 let dk=0x292822,br=0xcf8326
 block(x,z,.146,.145)
 pole(x,.04,z,.128,.917,dk,10,.101);pole(x,.918,z,.071,4.18,dk,10,.056)
 for(let h of [.18,.92,3.03,3.57,4.06,4.58,4.97])pole(x,h,z,h<1?.154:.096,.077,br)
 for(let k of [-1,1]){
  let h=k<0?3.59:4.75
  let p=[x,h,z]
  for(let j=1;j<=8;j++){
   let a=j/8*1.57,q=[x+k*(1.-cos(a))*.82,h+sin(a)*.846,z]
   rod(p,q,.035,dk,6);p=q
  }
  let X=x+k*.834,Y=h+.81
  rod(p,[X,Y-.22,z],.029,dk)
  smoothOval(X,Y-.395,z,.274,.178,.274,0xdedbce,12,6)
  pole(X,Y-.358,z,.307,.07,br,17,.29)
  pole(X,Y-.288,z,.292,.116,br,17,.107)
  pole(X,Y-.174,z,.103,.087,br,12,.051)
  for(let n=0;n<14;n++)rod([X+.27*sin(n*.45),Y-.29,z+.27*cos(n*.45)],[X+.1*sin(n*.45),Y-.183,z+.1*cos(n*.45)],.009,0xd69838,4)
 }
}
function libraryGarden(){
 flat(-5.98,.062,24.87,26.67,24.37,0x789338,22)
 grounds.push([polyrect(-5.98,24.87,26.67,24.37),'#8fb371'])
 // Low concrete stools and planted strip edging the lawn.
 for(let i=0;i<8;i++){
  let x=-16.5+i*3.21
  if(i===5)continue
  box(x,.446,12.865,1.85,.126,.455,0xcbc6b6,17)
  for(let s of [-1,1])box(x+s*.69,.239,12.865,.191,.377,.361,0xc5bfb0)
  block(x,12.865,1.83,.437)
 }
 for(let i=0;i<3900;i++){
  let x=randomBetween(-19.14,7.22),z=randomBetween(12.91,36.82),a=sample()*PI
  let c=artistColor([0x97a33c,0x95a644,0xaab54d,0x97b259,0x8f9943])
  for(let n=-1;n<=1;n++){
   let X=x+.072*n,Z=z+.052*n
   tri([X,.062,Z],[X+.014*cos(a),.062,Z+.014*sin(a)],[X+.028,.068+.055*sample(),Z+.026],c,0,[0,1,0])
  }
 }
 for(let [x,z] of [[-17.66,1.89],[-13.64,1.17],[13.73,1.92],[17.76,1.402]]){
  box(x,.084,z,2.28,.156,2.122,0xc4c1ac)
  flat(x,.17,z,2.15,1.996,0x504b2a,7)
 }
 norfolk(-17.66,1.89,14.18,3.11);norfolk(-13.64,1.17,11.65,2.67)
 norfolk(13.73,1.92,11.26,2.98);norfolk(17.76,1.4,10.61,2.37)
 campusLantern(-13.81,2.96);campusLantern(19.46,3.44)
 laceTree(-17.96,22.42,13.8,4.73)
 laceTree(-24.47,.71,9.38,4.73,true)
 laceTree(8.77,16.82,13.68,4.53,true)
 laceTree(12.05,13.6,8.38,2.96,false)
 laceTree(-10.72,13.96,4.03,1.21,true)
 laceTree(.23,13.65,3.41,1.44,false)
 for(let j=0;j<5;j++)topiary(-2.71+j*.66,.094,20.42+sin(j)*.26,.397)
 frameCourt()
}
function frameCourt(){
 // Street trees, double-ended lantern and small planters outside the covered arcade.
 for(let j=0;j<3;j++)laceTree(-22.6-j*3.28,-7-j*4.2,9.4+j*.78,3.5,j%2===1)
 for(let j=0;j<5;j++)topiary(-19+j*.71,.117,1.12,.719)
 for(let i=0;i<4;i++)laceTree(-17.9-i*.03,15.7+i*2.24,9.9+i*.91,3.13,i%2)
 for(let x of [10.85,15.56,21.175])laceTree(x,14.64,11.82,3.22,x===21.175)
 laceTree(-17.45,13.41,8.37,2.86)
 laceTree(23.56,3.29,10.31,3.38,true)
 laceTree(27.4,5.015,9.98,3.49)
 at(23.37,5.52,PI+.056,()=>{car(0,0,0xecece5);block(0,0,4.33,1.82)})
 at(18.13,4.32,-.104,()=>{car(0,0,0x535e63);block(0,0,4.33,1.82)})
 for(let s of [-1,1]){
  flat(s*6.251,.051,2.12,2.66,4.57,0x3d352a,8)
  for(let j=0;j<3;j++){
   let w=1.04-j*.117
   for(let m=0;m<21;m++){
    let a=m*2.4,r=w*sqrt(sample()),k=.315*sample()+.162
    foliage(s*6.22+r*sin(a),1.626+(.553-j*.039)*sqrt(1-(r/w)**2),1.13+j*.967+r*cos(a),k,k,a,.8,leafPad[j],0xe2edc6)
   }
  }
 }
 flat(.45,.047,8.717,36.7,7.43,0xc1bfb8,17)
 for(let j=0;j<14;j++)box(-18.2+j*2.765,.076,12.518,2.734,.074,.148,0xb1af9f,17)
 for(let i=0;i<240;i++){
  let x=randomBetween(-16.29,23.31),z=sample()<.6?randomBetween(11.6,12.55):randomBetween(3.4,6.5)
  let a=sample()*PI,t=sample()*.062+.042
  quad([x-.023*sin(a),.056,z-.023*cos(a)],[x+t*cos(a),.058,z-t*sin(a)],[x+.023*sin(a),.063,z+.023*cos(a)],[x-t*cos(a),.052,z+t*sin(a)],artistColor([0x746743,0xa09a62,0xb89f64]),0,[0,1,0])
 }
}
const libBough=[],broadleaf=[],leafPad=[]
function plantTextures(){
 function stroke(g,x,y,X,Y,t,c){
  g.strokeStyle=c;g.lineWidth=t;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 }
 for(let j=0;j<3;j++)libBough.push(sticker(632,366,(g,w,h)=>{
  function needles(x,y,X,Y,span){
   let hue=artistColor(['#344829','#303e25','#374032','#284427','#384e2a','#546033','#35432e'])
   stroke(g,x,y,X,Y,2.2,'#4a4830')
   let dx=X-x,dy=Y-y,d=hypot(dx,dy),a=atan2(dy,dx)
   for(let i=0;i<d*.72;i++){
    let s=i/(.72*d),t=(.4+sample()*.69)*(1-.36*s)*span
    let b=a+(i%2?-1:1)*randomBetween(.43,1.47)
    stroke(g,x+s*dx,y+s*dy,x+s*dx+cos(b)*t,y+s*dy+sin(b)*t+4,randomBetween(1.22,2.68),i%4?hue:artistColor(['#14291c','#546440','#475433','#364834']))
   }
  }
  let rib=t=>[22+t*586,182+sin(t*TAU+j)*9+t*5]
  let pre=rib(0)
  for(let i=1;i<=62;i++){
   let t=i/62,[x,y]=rib(t)
   stroke(g,...pre,x,y,7*(1-t)+2,'#403a29');pre=[x,y]
   if(i===62)continue
   let side=i%2?1:-1,len=randomBetween(65,141)*(.12+.88*sin(PI*(.92*t+.08))**.61)
   let X=x+len*randomBetween(.22,.66),Y=y+side*len
   needles(x,y,X,Y,19)
   for(let u=0;u<3;u++){
    let f=randomBetween(.13,.87),a=x+(X-x)*f,b=y+(Y-y)*f
    needles(a,b,a+randomBetween(-12,21),b+side*randomBetween(8,31),12)
   }
  }
 }))
 for(let i=0;i<3;i++)leafPad.push(sticker(272,255,(g,w,h)=>{
  for(let k=0;k<350;k++){
   let a=sample()*TAU,r=sqrt(sample()),x=135+cos(a)*r*108,y=124+sin(a)*r*98
   g.beginPath();g.ellipse(x,y,randomBetween(6,17),randomBetween(3,9),a+sample(),0,TAU)
   g.fillStyle=artistColor(['#2c461e','#294215','#485d24','#304a16','#33582a','#375e20','#72853b','#617831']);g.fill()
  }
 }))
 for(let i=0;i<2;i++)broadleaf.push(sticker(461,421,(g,w,h)=>{
  for(let k=0;k<31;k++){
   let a=k*2.4,t=sqrt(sample()),x=232+cos(a)*t*176,y=204+sin(a)*t*138
   stroke(g,226,307,x,y,2,'#3f402c')
   for(let m=0;m<44;m++){
    let d=sample()*TAU,r=sample()*39,X=x+cos(d)*r,Y=y+sin(d)*r
    g.fillStyle=artistColor(i?['#729235','#a2bf54','#8bad53','#587b22','#5d823c']:['#172e17','#174526','#39602a','#4d712a','#3c7325'])
    g.beginPath();g.ellipse(X,Y,randomBetween(7,14),randomBetween(3.4,6),d,0,TAU);g.fill()
   }
  }
 }))
}
function foliage(cx,cy,cz,w,h,a,tilt,pic,tint=0xffffff,N){
 let X=w*.5*cos(a),Z=-w*.5*sin(a),Y=h*.5*cos(tilt),v=h*.5*sin(tilt)
 let at=(u,t)=>[cx+X*u+sin(a)*v*t,cy+Y*t,cz+Z*u+cos(a)*v*t]
 quad(at(-1,-1),at(1,-1),at(1,1),at(-1,1),tint,11,N||[.69*sin(a),.73,.69*cos(a)],pic)
}
function norfolk(x,z,H,r){
 trees.push([...coord(x,z),.81,0]);block(x,z,.398,.398)
 let lean=randomBetween(-.34,.34)
 let tip=y=>[x+lean*(y/H)**1.6,y,z+.054*sin(y*.77)]
 for(let m=0;m<6;m++)rod(tip(m*H/6),tip((m+1)*H/6),.193-.029*m,0x655a48,8,.164-.029*m,14)
 for(let j=0;j<17;j++){
  let t=j/17,h=H*(.183+.79*t)+randomBetween(-.089,.084)
  let origin=tip(h)
  for(let k=0;k<7;k++){
   let a=j*2.39+k*.897+randomBetween(-.146,.16),l=r*(.91-.78*t**1.22)*randomBetween(.72,1.1)
   let dx=cos(a)*l,dz=sin(a)*l,T=l*randomBetween(.17,.395)
   let v1=[origin[0]+dx*.56,h+T*.28,origin[2]+dz*.56],v2=[origin[0]+dx,h+T*(.61+t*.41)-l*.28,origin[2]+dz]
   if(t<.87)rod(origin,v1,.046*(1-t*.68),0x594d3c,4,.033,14)
   let tone=artistColor([0xa8b39a,0xcacabb,0xf4edce,0xeff5f0,0xe1e4d5])
   for(let i=0;i<2;i++){
    let angle=(i===1?.16:1.03)+randomBetween(-.22,.22)
    let p=(s,q)=>{
     let y=h+T*sin(s*PI*.73)-l*s*s*(.33-.27*t)
     return [origin[0]+dx*s-dz*q*cos(angle),y+q*l*sin(angle),origin[2]+dz*s+dx*q*cos(angle)]
    }
    quad(p(-.08,-.203),p(1.05,-.203),p(1.05,.203),p(-.08,.203),tone,11,[cos(a)*.56,.82,sin(a)*.56],libBough[(i+j+k)%3])
   }
  }
 }
}
function laceTree(x,z,h,r,light=false){
 let C=0x5d5042
 trees.push([...coord(x,z),h/8,0]);block(x,z,.35,.35)
 rod([x,.07,z],[x+.18,h*.355,z-.05],.019*h,C,9,.012*h,14)
 for(let i=0;i<8;i++){
  let a=2.4*i,L=r*randomBetween(.51,1.07)
  let tip=[x+L*cos(a),h*randomBetween(.645,.97),z+L*sin(a)]
  let elbow=[x+.15+L*.44*cos(a),h*randomBetween(.48,.64),z+L*.39*sin(a)]
  rod([x+.18,h*.355,z-.05],elbow,.009*h,C,6,.0065*h,14)
  rod(elbow,tip,h*.01,C,5,h*.004,14)
  for(let j=0;j<6;j++){
   let b=j*2.4,rad=r*randomBetween(.19,.52)
   let t=[tip[0]+cos(b)*rad,tip[1]+r*randomBetween(-.25,.29),tip[2]+sin(b)*rad]
   rod(elbow,t,.0036*h,C,4,.013)
   for(let f=0;f<2;f++)foliage(...t,r*.84,r*.744,b+f*1.44,randomBetween(-1.2,1.4),broadleaf[light?1:0],artistColor([0xbccf99,0xd2d7cc,0xfcffef,0xe3edc6]))
  }
 }
}
