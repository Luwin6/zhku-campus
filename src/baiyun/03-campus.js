function distLine(x,z,a,b,c,d){
 let u=c-a,v=d-b,k=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
 return hypot(x-a-u*k,z-b-v*k)
}
function mapPoly(x,z,w,d,col,ang=0){geo.push([polyrect(x,z,w,d,ang),col])}
function node(x,z){let n=graph.findIndex(v=>hypot(v.x-x,v.z-z)<.1);if(n>=0)return n;graph.push({x,z,r:[]});return graph.length-1}
function path(list,w=9,small=false){
 paths2.push([list,w,small])
 along(list,(x,z,X,Z,L,a)=>{
 let from=node(x,z),to=node(X,Z);graph[from].r.push([to,L]);graph[to].r.push([from,L])
 at((x+X)/2,(z+Z)/2,a,()=>{
 let edge=w/2
 flat(0,.039,0,w+3.5,L+2.9,0xdac9b2,2)
 flat(0,small?.073:.064,0,w,L+1.6,small?0xd8c5a5:0x777e80,small?2:3)
 if(!small){
 for(let s of [-1,1]){
 flat((edge-.36)*s,.078,0,.095,L,0xf4f2de)
 if(w>8)flat((edge-1.07)*s,.066,0,1.25,L,0x718d82,3)
 }
 for(let j=3;j<L-4;j+=6.4)flat(0,.081,j-L/2,.13,2.56,0xffedac)
 }
 });finishBlock()
 })
}
function laneBank(arr,width,color,y,typ){
 for(let i=1;i<arr.length;i++){
 let l=arr[i-1],r=arr[i]
 function bank(j,s){let [x,z]=arr[j],p=arr[max(j-1,0)],q=arr[min(j+1,arr.length-1)],a=atan2(q[0]-p[0],q[1]-p[1]);return [x+s*cos(a)*width,y,z-s*sin(a)*width]}
 quad(bank(i-1,1),bank(i,1),bank(i,-1),bank(i-1,-1),color,typ,[0,1,0])
 }
}
// Use the same profile for the bridge mesh, the eye and the route chevrons.
const rise=.54,run=2.16
function deckLift(x,z){
 const b=crossings[1],dx=x-b.x,dz=z-b.z
 const t=abs(dx*cos(b.angle)-dz*sin(b.angle))-b.half
 const lateral=abs(dx*sin(b.angle)+dz*cos(b.angle))
 return lateral>b.w/2+.2?0:rise*clamp(1-t/run,0,1)
}
function stream(){
 function shore(i,side,extra=0){
  let [x,z]=water[i],p=water[max(i-1,0)],q=water[min(i+1,water.length-1)]
  let a=atan2(q[0]-p[0],q[1]-p[1]),off=side*(riverPlan[i][2]*UNIT+extra)
  return [x+off*cos(a),z-off*sin(a)]
 }
 for(let i=0;i<water.length-1;i++){
  const strip=[shore(i,1),shore(i+1,1),shore(i+1,-1),shore(i,-1)]
  pondBounds(strip)
  quad(...strip.map(([x,z])=>[x,.02,z]),0x478986,10,[0,1,0])
  for(const side of [1,-1]){
   const [x,z]=shore(i,side),[X,Z]=shore(i+1,side),L=hypot(X-x,Z-z)
   const cut=j=>{const b=crossings.find(b=>b.index===j);return b?b.w/2+4:0}
   const start=cut(i),end=L-cut(i+1)
   seg(x,z,X,Z,1.6,.03,0xbcb79a,2,.5)
   if(end<=start)continue
   const angle=atan2(X-x,Z-z)
   at(x,z,angle,()=>{
    for(let y of [.42,1.02])box(0,y,(start+end)/2,.093,.095,end-start,0x596e66)
    for(let j=start;j<=end;j+=4.5)box(0,.52,j,.18,1.1,.18,0xc6bca6)
   })
  }
  finishBlock()
 }
 for(let {name,x,z,a,b,w,half,angle} of crossings){
  path([a,[x,z],b],w,w<7)
  at(x,z,angle,()=>{
   if(name==='罗定桥'){
    box(0,rise/2,0,half*2,rise+.16,w,0x96887c,2)
    for(const s of [-1,1]){
     const z=s*(w*.5+.19),r=.65,tread=run/4
     solid(0,rise+.13,z,2*half,.26,.35,0x4e4940)
     for(let i=0;i<=20;i++)box(-half+2*half*i/20,rise+.68,z,.12,1.3,.12,0x302e2b)
     for(const y of [.32,.73,1.27])box(0,rise+y,z,2*half+.16,.097,.14,0x382f28)
     for(const end of [-1,1]){
      const x=end*half
      solid(x,1.01,z,.66,2.02,.66,0x928c85,2)
      box(x,2.02,z,.77,.14,.77,0xbdb6a8)
      pole(x,2.1,z,.19,.16,0x292928,8,.1)
      ball(x,2.48,z,.254,.264,.254,0x33312f,9)
      for(let j=0;j<4;j++){
       const h=.08+rise*(4-j)/4
       box(x+end*(j+.5)*tread,h/2,s*(w/4+r/2),tread,h,w/2-r,0xbcb6aa,2)
      }
     }
     const start=s*half,end=start+s*run
     quad([start,rise+.084,-r],[start,rise+.084,r],[end,.084,r],[end,.084,-r],0x88867d,3,[s*.24,.97,0])
     panel(0,rise+.87,z-s*.12,3.83,.74,sign(name,'#8f3b30','#f8deab',265,72,'kai'),s>0?PI:0)
    }
    return
   }
   flat(0,.091,0,half*2,w,0xd0c4b3,2)
   for(let s of [-1,1]){
    let p=s*(w/2+.28)
    solid(0,.155,p,2*half,.32,.44,0xb4a68b)
    box(0,1.17,p,2*half,.17,.36,0xe9e0ca)
    for(let i=-half;i<half;i+=2){
     box(i,.7,p,.35,1.31,.33,0xe7dbca);box(i,1.34,p,.46,.11,.46,white)
     if(i+2<half)box(i+1,.67,p,1.68,.45,.13,0x987e65)
    }
    for(let t of [-1,1]){
     solid(t*half,.83,p,.96,1.65,.9,0x986054)
     box(t*half,1.69,p,1.08,.11,1.04,stone)
     wallSign(t*(half+.49),1.08,p,.85,.42,name,'#954639','#ffecb0',t*PI/2)
    }
    panel(0,.81,p-.34*s,3.7,.94,sign(name,'#965641','#fff7d5',265,72,'kai'),s===1?PI:0)
   }
  });finishBlock()
 }
}
function streets(){
 // The entrance faces Guangcong Road. The two lanes straddle the garden.
 lane([[412,-100],[426,-75],[434,-62]],14,true)
 lane([[434,-62],[425,-47],[443,-17],[452,0],[467,27],[482,51],[503,85]],8)
 lane([[434,-62],[451,-62],[471,-30],[481,-12],[494,10],[508,35],[534,68]],8)
 lane([[503,85],[518,77],[534,68],[566,50]],9)
 lane([[452,0],[466,-8],[481,-12]],3.5,true)
 lane([[467,27],[481,18],[494,10]],3.5,true)
 for(const [u,v,U,V] of [[449,71,479,52],[486,48,504,37],[513,31,560,1]]){
  const a=P(u,v),b=P(U,V)
  seg(...a,...b,9,.023,0x4f9288,10)
  at((a[0]+b[0])/2,(a[1]+b[1])/2,atan2(b[0]-a[0],b[1]-a[1]),()=>block(0,0,8.9,hypot(a[0]-b[0],a[1]-b[1])))
 }
 // North plaza, split carriageway and cross aisles between six colleges.
 lane([[503,85],[469,104],[462,123],[490,174],[514,234],[530,321],[530,354],[547,413],[578,465],[611,518],[640,568],[655,616],[660,634],[659,659]],10)
 lane([[534,68],[572,133],[612,203],[631,239],[669,301],[713,279],[750,261],[786,329],[779,372],[779,429],[817,509],[814,562],[757,590],[697,620],[660,634]],9)
 lane([[518,77],[555,145],[588,206],[631,239]],5,true)
 lane([[530,321],[576,297],[631,267],[650,311],[669,301]],7)
 lane([[530,354],[552,382],[578,389],[611,372],[632,360],[650,350],[703,322],[759,293]],7)
 lane([[632,360],[651,400],[667,430],[681,456],[693,480],[707,508],[723,539],[757,590]],13)
 lane([[681,456],[703,444],[741,423],[779,403],[779,372]],6,true)
 lane([[655,616],[697,620]],6)
 lane([[547,413],[565,400],[611,372]],6,true)
 lane([[578,465],[597,454],[624,438],[651,400]],4,true)
 lane([[611,518],[630,506],[659,498],[681,456]],4,true)
 lane([[640,568],[662,561],[686,548],[723,539]],4,true)
 lane([[723,539],[750,512],[780,495],[803,479],[817,509]],4,true)
 // A narrow paved approach enters the new dining hall forecourt.
 const approach=grid([[659,659],[701,652],[736,647],[770,646],[796,647],[810,654],[820,657]])
 path(approach,3.45,true)
 along(approach.slice(0,6),(x,z,X,Z,L,a)=>at((x+X)/2,(z+Z)/2,a,()=>{
  flat(0,.088,0,3.94,L+.4,0xd7d2c9,2)
  flat(0,.092,0,3.51,L+.46,0x885551,3)
  for(let s of [-1,1]){
   box(s*1.93,.105,0,.16,.147,L,0xdddcd0)
   if(L>25)for(let t=-L/2+6;t<L/2-4;t+=10){
    const j=3.87*s
    pole(j,0,t,.094,4.05,wood)
    for(let r of [-1,1])rod([j+.68*r,0,t],[j,1.85,t],.039,wood,5)
    ball(j,4.1,t,1.25,1.76,1.31,0x668e46,6)
    ball(j+.38,5.16,t,.93,1.37,1.17,0x86ac51,6)
   }
  }
 }))
 lane([[820,657],[814,668],[817,678],[841,674],[896,665],[920,670]],4,true)
 // Crossing at the western end of Luoding Bridge.
 for(const [u,v,a,w] of [[659,659,.07,13],[822,758,.79,9.5],[695,709,-1.5,9.5],[941,1036,.17,8]]){
  atSite(u,v,a,()=>{
   for(let j=-4;j<=4;j++)flat(j*w/9,.098,0,w/16,3.38,0xf8f4dc)
  })
 }
 lane([[659,659],[710,665],[754,669],[796,679],[808,698],[835,712],[856,724],[860,743],[865,753],[879,782],[901,816],[916,899],[928,958],[941,1036]],3.85,true)
 // The dormitory terraces meet the sports precinct on the west of the bend.
 lane([[655,704],[624,722],[549,728],[493,728],[460,739],[428,761],[387,757],[315,751],[269,767],[228,758]],8)
 lane([[493,728],[487,706],[472,672],[453,647],[425,650],[380,630],[319,625],[265,651],[228,697],[228,758]],7)
 lane([[425,650],[367,655],[388,709],[419,759],[428,761]],5.7,true)
 lane([[315,751],[299,727],[271,668],[265,651]],5,true)
 lane([[549,728],[548,776],[550,816],[625,814],[636,773],[624,722]],5.5)
 lane([[493,728],[477,737],[477,775],[483,816],[550,816]],6)
 lane([[636,773],[697,773],[709,773]],4,true)
 lane([[655,704],[706,708],[767,714],[806,738],[822,758],[843,790],[862,839],[875,889],[887,960],[901,1042]],9.5)
 lane([[706,708],[709,773],[699,783],[700,810],[753,834],[781,865],[834,859],[862,839]],5,true)
 lane([[806,738],[784,765],[759,804],[745,832],[753,834]],4,true)
 lane([[843,790],[834,819],[834,859]],4,true)
 lane([[875,889],[851,894],[834,859]],5,true)
 lane([[757,590],[796,647],[814,668],[796,679]],8)
 lane([[814,562],[845,581],[890,613],[920,670],[935,711],[949,766],[956,819],[963,921],[971,1000],[978,1030],[995,1025]],8)
 lane([[901,816],[956,819]],6)
 lane([[928,958],[963,921]],5,true)
 // The old campus follows the river, dormitories to the east, laboratories west.
 lane([[941,1036],[978,1030],[1001,1082],[1029,1164],[1058,1242],[1092,1328],[1121,1393],[1152,1451],[1167,1445]],8)
 lane([[941,1036],[946,1057],[981,1049],[978,1030]],5.6,true)
 lane([[901,1042],[908,1092],[912,1156],[924,1216],[929,1268],[932,1304],[941,1332],[967,1376],[995,1420],[1019,1471],[1029,1504],[1048,1554],[1073,1616],[1103,1670],[1131,1685],[1162,1720],[1202,1751],[1222,1796],[1233,1883],[1252,1981],[1257,2014]],10)
 lane([[941,1332],[923,1338],[851,1362]],4,true)
 lane([[924,1216],[921,1177],[850,1202]],4,true)
 lane([[995,1314],[1013,1309],[1080,1285]],6)
 lane([[1080,1285],[1092,1328]],5,true)
 lane([[908,1092],[842,1110],[841,1193],[850,1202],[841,1307],[851,1362],[882,1429],[912,1453],[926,1490],[982,1522],[1015,1522],[1029,1504]],6,true)
 lane([[1087,1482],[1104,1476],[1141,1457],[1152,1451]],8)
 lane([[1141,1457],[1163,1477],[1186,1517],[1203,1554],[1229,1603],[1251,1665],[1288,1683],[1299,1713],[1334,1760],[1393,1862],[1443,1947],[1316,1990]],8)
 lane([[1087,1482],[1122,1563],[1160,1636],[1208,1712],[1238,1725]],5,true)
 lane([[1160,1636],[1229,1603]],4,true)
 lane([[1103,1670],[1084,1709],[1066,1772],[1082,1763],[1124,1766],[1136,1774],[1162,1720]],7)
 lane([[1136,1774],[1137,1828],[1117,1912],[1042,1952],[1012,2014],[1034,2070],[1167,2025],[1257,2014]],6.5)
 lane([[1136,1774],[1183,1770],[1202,1751]],4,true)
 lane([[1251,1665],[1242,1693],[1251,1749],[1260,1776]],6.5)
 lane([[1238,1725],[1251,1749]],4,true)
 lane([[1233,1883],[1218,1885],[1194,1888]],3.7,true)
 lane([[1238,1725],[1260,1776],[1286,1828],[1306,1886],[1331,1968],[1316,1990]],5,true)
 stream()
 roadsideBY()
 for(let list of [guangxin,outsideRoad])laneBank(list,10,0x7b8185,.007,3)
 finishBlock()
}
const scarlet=0xb6472b,sand=0xe9cba6,china=0xffedcc,bglass=0x30485b
function letters(x,y,z,msg,size,c='#244c66',a=0){
 let n=[...msg].length
 panel(x,y,z,size*n*1.09,size*1.38,sign(msg,null,c,min(820,max(156,65*n)),87,'kai'),a)
}
function glazed(x,y,z,w,h,n,glassColor=bglass){
 box(x,y,z,w,h,.17,glassColor,5)
 for(let j=0;j<=n;j++)box(x-w/2+w*j/n,y,z+.119,.079,h,.08,0x46606a)
}
function tiles(x,y,z,w,d,h,style=scarlet){
 let X=w/2,Z=d/2
 for(let s of [-1,1]){
 let p=[x-X+.96,y+h,z],q=[x+X-.96,y+h,z]
 quad([x-X,y,z+s*Z],[x+X,y,z+s*Z],q,p,style,0,[0,.8,s*.6])
 tri([x+s*X,y,z-Z],[x+s*X,y,z+Z],[x+s*(X-.95),y+h,z],style,0,[s*.65,.72,0])
 box(x,y-.04,z+Z*s,w,.26,.26,china)
 }
 box(x,y+h+.06,z,w-1.54,.17,.26,0xe3c8a9)
}
function rock(x,z,size,title,col=0xb2a392,fg='#ffcf60'){
 at(x,z,PI,()=>{
 block(0,0,size*1.87,size*.68)
 ball(0,size*.31,0,size,size*.43,size*.38,col,10)
 ball(size*.32,size*.32,-size*.075,size*.57,size*.49,size*.31,col,8)
 box(0,size*.33,0,size*1.64,size*.48,size*.72,col);letters(0,size*.38,size*.369,title,size*(title.length>5?.15:.32),fg)
 })
}
function mainGate(){
 at(0,0,PI,()=>{
 for(let s of [-1,1]){
 for(let [i,h] of [[9.6,10.8],[18.8,8.36],[27.8,7.7]]){
 solid(s*i,h/2,0,2.25,h,2.46,0xd8ae76)
 box(s*i,.53,0,2.57,1.05,2.77,0x927458)
 for(let j=1.19;j<h-1.35;j+=.607)box(s*i,j,0,2.27,.023,2.48,0xaa835d)
 for(let j=0;j<3;j++)box(s*i,h-1.19+j*.38,0,2.49+j*.31,.41,2.87+j*.26,china)
 }
 for(let [i,h] of [[14,7.87],[23.4,7.42]]){
 box(i*s,h-.68,0,9.6,1.7,3,sand);tiles(i*s,h+.13,0,10.6,4.6,1.64)
 }
 for(let j=0;j<3;j++)box(s*(7.4+j*.42),9.75-j*.14,1.22,.21,1.44,.64,0x8c472a)
 for(let i=0;i<4;i++)box(s*(8.9-i*.23),6.74+.35*i,0,1.36,.36,2.33,china)

 }
 box(0,8.89,0,19,3.1,2.59,0xb17c4c)
 for(let s of [-1,1]){
 box(0,8.53,1.36*s,13.1,2.22,.44,0xfbe4b7)
 for(let i of [7.36,9.69,9.99,10.48])box(0,i,0,i<10?13.33:24.3,.19,3.39,china)
 panel(0,8.49,s*1.61,13.36,2.32,sign('仲恺农业工程学院',null,'#9b311f',780,126,'kai'),s<0?PI:0)
 }
 tiles(0,10.55,0,24.9,5,2.1)
 tiles(0,11.72,0,16.36,3.75,1.82)
 for(let s of [-1,1])for(let j=0;j<3;j++)box(s*(11+j*.96),11.96+j*.114,0,1.46,.29,.36,china)
 for(let i=-56;i<=56;i++)for(let s of [-1,1])rod([i*.21,10.6,2.5*s],[i*.195,12.7,0],.049,0xd35635,4)
 });finishBlock()
}
function monument(x,z,name,angle=PI){
 at(x,z,angle,()=>{
 for(let j=0;j<4;j++)box(0,.14+.18*j,0,8-j,.2,7-j,0xcebfad)
 solid(0,2.15,0,2.96,3.32,2.7,0xa66453)
 box(0,3.86,0,3.35,.21,2.96,0x694335)
 letters(0,2.16,1.376,name,.66,'#ffe2a0')
 let c=0x584539
 for(let s of [-1,1]){
 rod([s*.37,3.9,0],[s*.31,5.84,0],.31,c,7,.41)
 rod([s*.7,7.46,0],[s*.93,6.62,-.14],.28,c,7,.21)
 rod([s*.93,6.62,-.14],[s*.7,5.84,.25],.22,c,6,.15)
 }
 rod([0,5.13,0],[0,7.52,0],.82,c,10,.71)
 ball(0,7.5,0,.85,.43,.46,c)
 ball(0,8.23,.03,.44,.61,.5,c,10)
 ball(0,8.54,-.05,.49,.42,.48,0x46372e)
 ball(0,8.21,.48,.092,.16,.116,c)
 for(let i=-3;i<=3;i++)flowers(i,.48,3.53,1,.8,11,0xe04337)
 block(0,0,7,6)
 });finishBlock()
}
function gateway(){
 const A=.50
 atSite(426,-75,A,()=>{
  mainGate()
  flat(0,.011,1,124,82,0xd5c9b6,2)
  flat(0,.016,69,60,94,0xe3d5bd,2)
  flat(0,.017,66,31,55,0x91b65e,7)
  for(let s of [-1,1]){
   for(let j=0;j<4;j++)at(s*(29+j*5),-Math.pow(j,2)*.4,0,()=>{
    box(0,4.64,0,5.3,.43,1.36,china)
    if(j===3){solid(s*2,3.11,0,2.55,6.2,2.45,0xbe8050);tiles(s*2,6.27,0,3.31,3.35,1.21)}
    if(j)solid(2.2*s,2.45,0,.84,4.87,.87,sand)
    tiles(0,4.98,0,5.64,1.61,.64)
   })
   for(let j of [6,16,26])elm(s*28,j,.9,1)
   for(let j=0;j<5;j++){
    streetLamp(s*26,6+j*19)
    elm(s*32,39+14*j,.88,j%3===0?1:0)
   }
  }
  for(let j=-4;j<=4;j++){
   pole(j*2.04,7.49,-1.61,.033,.67,0x4d4439)
   ball(j*2.04,7.16,-1.61,.51,.52,.51,0xcc3024,9)
   pole(j*2.04,6.34,-1.61,.065,.33,0xd7a54e)
  }
  for(let s of [-1,1])pot(s*15,-4,6,1.4,0xdd5445)
  finishBlock()
 })
 atSite(444,-45,A,()=>rock(0,0,4.5,'注重实践　扶助农工',0xbe8457,'#823728'))
 atSite(469,-3,A,()=>{
  flat(0,.034,0,31,34,0xd9cdb8,2)
  monument(0,0,'廖仲恺',PI)
 })
 for(let [u,v,a,txt] of [[990,1027,1.43,'东一门'],[1161,1447,1.18,'东二门']]){
  atSite(u,v,a,()=>{
   for(let s of [-1,1])solid(s*7.74,2.29,0,1.3,4.58,1.58,sand)
   box(0,4.86,0,17.5,1.17,2.3,china);tiles(0,5.43,0,17.8,3.1,.82)
   for(let s of [-1,1])panel(0,4.86,s*1.16,11,.97,sign('仲恺农业工程学院 · '+txt,null,'#ad3023',540,63,'kai'),s>0?0:PI)
  });finishBlock()
 }
}
// The portico faces the avenue between the academic courts. The east end
// of the library has a recessed glazed link, the stair looks onto the pool.
function administration(){
 atSite(594,341,.51,()=>{
  field(0,30,128,34,0xd7c6ab)
  for(let s of [-1,1]){
   for(let j=0;j<13;j++)ball(s*(16+2*j),.63,15.56,1.54,.77,1.11,0x6c974c,7)
   for(let j=0;j<3;j++)streetLamp(s*(19+j*9),18.6)
  }
  solid(0,15,0,88,30,24,0xe2cba6);plot(0,0,88,24,'#d19b75')
  for(let a of [0,PI])at(0,0,a,()=>{
   box(0,2.2,12,89,4.4,.45,0x584d46)
   for(let i=-9;i<=9;i++){
    let x=i*4.43
    if(abs(i)>2){
     box(x,16,12.07,3.73,22,.33,0x3e5051,5)
     for(let k=0;k<6;k++)box(x,6.1+k*3.7,12.38,3.93,.76,.36,0x55473b)
     box(x+2.15,15,12.68,.94,24,1.66,0xedd6b1)
     box(x,28.2,12.08,2,1.95,.4,0x394554)
     arch(x,1.95,12.49,1.54,.26,0xa79272)
     box(x,1.2,12.34,2.68,2.6,.19,0x283839,5)
    }
   }
   glazed(0,14.4,12.48,20,26.3,10)
   for(let k=0;k<8;k++)box(0,7+k*2.87,12.7,20,.13,.3,0x485353)
   for(let s of [-1,1]){
    box(10.45*s,16.2,12.88,1.15,23.8,2,0xe9d2ac)
    solid(s*10.48,3.22,15.83,1.44,6.44,1.44,0xe7d4b8)
   }
   box(0,6.6,14.6,29,1.22,7,0xf1ddbe)
   letters(0,6.55,18.13,'德 新 楼',.81,'#4b4a45')
   box(0,26.24,12.6,89,.76,3.24,0xedd6b1)
   for(let j=0;j<3;j++)letters(42,24-2.5*j,12.54,'德新楼'[j],1.56,'#164b77')
  })
  for(let s of [-1,1])at(44*s,0,s*PI/2,()=>{
   for(let i of [-6,3])glazed(i,15,.15,5.6,23,3)
   for(let k=0;k<6;k++)box(-1.5,5.5+3.61*k,.4,15,.83,.38,0x9e8976)
  })
  tiles(0,30.07,0,91,26,2.3,0x9d4c38)
  box(0,31.7,0,38,2.65,18,0xdac9ad);tiles(0,33,0,40,19,1.75)
  finishBlock()
 })
}
function libraryBY(){
 atSite(701,384,.505,()=>{
  const whiteTile=0xf4f5ef
  field(0,-14,116,155,0xd7c6ab)
  solid(0,4,0,91,8,68,0x384957,5);plot(0,0,91,68,'#71a2ad')
  box(0,7.5,0,94,2.1,71,whiteTile)
  for(const s of [-1,1])at(0,0,s>0?0:PI,()=>{
   box(0,23,19,90,29,30,whiteTile)
   for(let i=-7;i<=7;i++)pole(i*6,0,35.7,.49,8.2,whiteTile)
   glazed(0,2,34.1,90,4,48)
   // Small changes in depth reproduce the recessed curved sun screen.
   for(let j=0;j<22;j++){
    let x=(j-10.5)*4.05
    at(x,34+.00155*x*x,-.0031*x,()=>{
     box(0,22.7,.18,4.28,26,.79,0x364b57,5)
     box(0,37.24,.8,4.35,2.8,4.71,whiteTile)
     for(let i=0;i<=7;i++)box(0,9.95+i*3.69,1.08,4.26,.38,3.27,whiteTile)
     for(let t of [-1,1])box(1.01*t,22.86,1.55,.61,25.77,2.82,whiteTile)
    })
   }
   for(let t of [-1,1]){
    box(44.98*t,24,35.4,1.58,29,8.9,whiteTile)
    box(44.98*t,22,19,.32,25,31,whiteTile)
    for(let j=0;j<8;j++)for(let k=0;k<3;k++)box(t*45.23,13.7+k*7.57,6.5+3.6*j,.1,5.44,.53,0x354652)
   }
   at(44.5,0,PI/2,()=>glazed(0,22,.41,9,27,4))
  })
  // The ceremonial stair faces the plaza between the library and Dexin.
  // The two basins stop short of the central pedestrian approach.
  at(0,0,PI,()=>{
   for(let i=0;i<18;i++)box(0,.074+i*.177,46.6-.585*i,26,.189,.63,0xb5b2ab)
   block(0,41.5,26,10.6)
   for(const s of [-1,1]){
    for(const x of [s*12.89,s*6.44]){
     rod([x,1.12,46.66],[x,4.06,36.61],.055,0x666c69,6)
     for(let i=0;i<9;i++)pole(x,.15+.346*i,46.44-i*1.17,.045,1,metal)
    }
    box(s*14,1.54,40.9,1.74,3.12,10.73,whiteTile)
    box(s*30,1.64,37.8,29.7,3.28,5.2,0x525554,5)
    box(s*30,3.39,37.8,30.1,.37,5.6,whiteTile)
    const x=s*31
    flat(x,.061,50.1,30,15.8,0x385657,10)
    mapPoly(x,50.1,30,15.8,'#6798a6')
    block(x,50.1,30,15.8)
    for(const t of [-1,1]){
     box(x,.146,50.1+t*7.96,30.45,.308,.32,0x343438)
     box(x+t*15.1,.146,50.1,.3,.308,16.11,0x343438)
    }
    for(let j=-3;j<=3;j++)pole(x+j*4,.06,55.37,.095,.32,0x9ea2a6,6)
   }
   at(26.3,53,PI,()=>rock(0,0,4.25,'圖書館',0x726751,'#f9d579'))
  })
  at(52,-21,0,()=>{
   solid(0,10,0,12,20,28,0xeaece6)
   plot(0,0,12,28,'#71a2ad')
   for(let i=0;i<4;i++)box(6,3.1+4.3*i,0,.35,1.66,19,0x435769,5)
   box(.2,20.5,-2,13,1.03,25,white)
  })
  finishBlock()
 })
}
// Two teaching bars with a linked end surround an open court.
// The distinctive gabled glass fronts face the central promenade.
function college(u,v,side,title,h=6){
 atSite(u,v,.503,()=>{
  for(let s of [-1,1])hall(-3*side,s*20,55,13,h,'',s>0?0:PI)
  hall(29*side,0,53,14,h,title,side*PI/2)
 })
}
function sportsCentre(){
 atSite(436,697,.49-PI/2,()=>{
  const shell=0xf5f5ed
  solid(0,8,5,72,16,86,shell);plot(0,5,72,86,'#acc1bc')
  flat(0,.028,67,84,39,0xd7cfc0,2)
  box(0,17,5,67,2.3,81,0x9bafb2)
  glazed(0,9.55,48.2,59,19.1,18)
  for(let j=-5;j<=5;j++)box(5*j,9.5,48.37,.37,19,.52,0x1a3343)
  for(let j=1;j<6;j++)box(0,j*3.18,48.33,59,.12,.18,0x202f3c)
  glazed(0,4,52.8,27,7.8,14)
  for(let j=-3;j<=3;j++)box(j*3,2,53.18,.127,4,.11,0xefe6d9)
  for(let j=0;j<6;j++){
   const w=60+j*1.37,h=18+j*.67
   for(let s of [-1,1])box(s*w/2,h*.5,48.64+j*.5,1,h,.8,0x733b2d)
   box(0,h,48.64+j*.5,w+1,.92,.83,0x793f34)
  }
  for(let t of [-1,1]){
   box(t*35,11,51.4,4,22,7,shell)
   for(let j=-5;j<7;j++)box(t*36.15,9,7*j,.63,8.24,3,0x375061,5)
   box(t*11,3,53,.74,6,.88,shell)
  }
  box(0,22.4,51.4,74,2.3,7.5,shell)
  box(0,8.5,53,29,1.1,1.46,shell)
  for(let s of [-1,1]){
   box(s*14.1,4.4,53,1.06,8.8,1.48,shell)
   pole(s*19,0,61,.145,6.8,metal)
   for(let j=-1;j<2;j++){
    let h=j?6.4:7.33
    rod([s*19,5,61],[s*19+j*.7,h-.21,61],.062,metal,5)
    ball(s*19+j*.7,h,61,.39,.43,.39,white,8)
   }
  }
  letters(0,10.2,51.8,'霍英东体育馆',1.9,'#ffe7a7')
  for(let i=0;i<5;i++)box(0,.09+i*.17,57-i*.63,40,.17,.74,0xc5bfaf)
  finishBlock()
 })
 // A kinked facade follows the inside of the access road.
 for(let [u,v,a,w] of [[493,672,-.94,39],[523,697,-.32,49],[561,704,-.08,44]]){
  atSite(u,v,a,()=>{
   solid(0,8.4,0,w,16.8,19,0xeae5d8);plot(0,0,w,19,'#bbad97')
   for(let s of [-1,1])at(0,0,s===1?0:PI,()=>{
    glazed(0,2,9.71,w-1,4,10)
    for(let y of [5.8,10,14.2]){
     glazed(0,y,9.58,w-1,3,12)
     box(0,y-1.76,9.73,w,.83,.53,0x99765a)
    }
    for(let j=-4;j<=4;j++)box(j*w/9,10,10,.72,13,1.07,white)
   })
   if(u===523)wallSign(0,4.37,10.59,16.7,1.1,'霍英东文化活动中心','#874831','#fffad3')
  });finishBlock()
 }
 atSite(272,722,.46,()=>{
  field(0,0,72,48,0xd7c6ab);mapPoly(0,0,50,27,'#47aabd')
  flat(0,.037,0,50,27,0x389ebb,10);block(0,0,50,27)
  for(let i=-4;i<=4;i++)box(0,.1,2.65*i,50,.078,.095,0xf7e780)
  for(let s of [-1,1])box(s*27,2,0,3,4,32,white)
  finishBlock()
 })
 atSite(348,699,.48,()=>{
  box(-54,1.53,0,9,3.1,78,0xe3d9c3)
  for(let j=0;j<8;j++)box(-50-j*.74,3.25+j*.31,0,.87,.37,73,j%2?0x9a5541:0x388780)
  for(let j=-3;j<=3;j++){
   box(-49.47,1.32,j*10,1,2.62,3.4,0x33424a)
   box(-49.46,2.94,j*10,1.1,.33,4.24,white)
  }
  box(-55,6,0,6,3.8,14,0xb06148)
  box(-51.8,6.79,0,.43,1.64,12,0x364a5b,5)
  box(-53,8,0,13,.43,25,0xf3eee6);block(-54,0,9,78)
  for(let j=-2;j<=2;j++)box(-56,4,j*9,.26,8,.3,white)
  finishBlock()
 })
}
function arch(x,y,z,R,d,c){
 for(let i=0;i<18;i++){
 let p=(j,r)=>[x+cos(j*PI/18)*r,y+sin(j*PI/18)*r,z]
 quad(p(i,R),p(i+1,R),p(i+1,R-d),p(i,R-d),c,0,[0,0,1])
 }
}
function hall(x,z,w,d,n,title='',a=0,kind='college'){
 const home=kind==='dorm',classic=kind==='college'||kind==='admin',dine=kind==='dine',lab=kind==='lab',h=n*(home?3.15:3.95)+.66,front=d/2
 let clr=home?0xf7eee0:classic?0xefd2a8:lab?0xe4dfd2:0xf3ebe1
 at(x,z,a,()=>{
 solid(0,h*.5,0,w,h,d,clr)
 plot(0,0,w,d,home?'#d88763':dine?'#eab466':classic?'#d3a377':'#b9aaa1')
 box(0,.59,0,w+.28,1.16,d+.31,0x83776c)
 box(0,h,0,w+1,.39,d+1,white)
 if(classic)tiles(0,h+.24,0,w+1.47,d+1.52,2.32)
 for(let j=0;j<4;j++){
 let side=j%2,W=side?d:w,D=(side?w:d)/2
 at(0,0,j*PI*.5,()=>{
 let num=max(2,Math.round(W/(home?3.65:4.45))),dx=W/num
 for(let k=0;k<n;k++){
 let Y=(k+.54)*(h-.4)/n+.29
 box(0,Y,D+.027,W-.87,home?1.84:2.55,.125,home?0x455763:lab?0x31676a:0x334c62,5)
 if(!side&&(home||classic||dine)){
 box(0,Y-1.1,D+.37,W,.19,.91,0xf7efe5)
 if(home)box(0,Y-.64,D+.73,W,.82,.13,0xa8b1b4)
 }
 }
 for(let k=0;k<=num;k++){
 let u=-W/2+k*dx
 box(u,h/2,D+.186,k===0||k===num?.63:home?.81:classic?1.42:.92,h,.53,clr)
 if(k<num&&!side)box(u+dx*.51,h/2,D+.123,.14,h,.14,0xdad8cb)
 }
 if(home)box(-W*.38,h*.52,D+.45,3.18,h,.73,0xdf804b)
 if(side&&home)panel(0,min(10,h-.7),D+.56,4.7,2.21,sign(title,'#984722','#fff5d2',148,84))
 })
 }
 if(classic&&w>=30){
 let R=min(5,w/9),top=h-7.3
 glazed(0,h*.5,front+.8,2*R+4,h,7)
 tri([-R-2,h,front+1],[R+2,h,front+1],[0,h+4.6,front+1],bglass,5,[0,0,1])
 for(let s of [-1,1]){
 rod([0,h+4.63,front+1.18],[s*(R+2.4),h-.05,front+1.18],.29,china,5)
 box(s*R,top/2,front+1.2,1.12,top,.73,china)
 }
 arch(0,top,front+1.57,R+.55,1.15,china)
 arch(0,top,front+1.62,R+.11,.14,0xc9af81)
 }
 if(title){
 const gong=title==='甘萄园',qk=title==='青葵园'
 let signW=clamp(title.length*1.52,7,w*.88)
 box(0,2.11,front+.53,signW+1.63,4.18,1.48,bglass,5)
 for(let m=-2;m<=2;m++)box(m*signW/5,2,front+1.32,.089,3.9,.1,0xc4ccbe)
 box(0,4.22,front+1.27,signW+2.84,.49,3.35,dine?0x704425:0xe8d7ba)
 if(gong){
 wallSign(0,4.5,front+2.96,7,1.15,'第 一 食 堂','#603d29','#ffdc51')
 letters(0,6.2,front+2.96,'甘萄园',1.83,'#ac3024')
 }else if(qk){letters(0,h-1.09,front+1.2,'青葵园',1.97,'#197245')
 wallSign(0,4.39,front+2.96,8,1,'学生第三、四食堂','#62694a','#ffec9e')}
 else if(title==='19 栋')wallSign(0,4.91,front+3,11,1.68,'鸣 蝉 居','#7f3028','#ffe9bb')
 else wallSign(0,4.66,front+2.99,signW,1.34,title,home?'#8a4333':'#145b59','#fff4da')
 if(!home&&!dine){
 for(let [i,ch] of [...title].entries())letters(w/2-1.68,min(h-2,6.2+title.length*1.35)-i*1.35,front+.72,ch,1.15,'#173958')
 }
 for(let s of [-1,1])box(s*(signW/2+.9),2.1,front+2.27,.23,4.3,.26,0xe3daae)
 block(0,front+.63,signW+1.7,1.43)
 }
 });finishBlock()
}

// Glazed stair towers mark the ends of the curved west bank groups.
// Taller blocks 16–18 have deep red cores and turn in two linked wings.
function riverDorm(u,v,id,a){
 const tall=id>=16,red=tall||id>=10&&id<=12,accent=red?0xc3544b:0xdcb477
 const floors=tall?11:6,H=3.12*floors+.8,span=({16:96,17:73,18:68})[id]||61
 atSite(u,v,a,()=>{
  const wing=(length,side)=>{
   const edge=length/2
   solid(0,H/2,0,length,H,14,0xf2eee1)
   plot(0,0,length,14,red?'#d07b6e':'#dab774')
   box(0,H+.17,0,length+.57,.36,14.8,white)
   for(const face of [-1,1])at(0,0,face<0?PI:0,()=>{
    for(let i=0;i<floors;i++){
     const y=1.79+i*3.12
     box(0,y,7.06,length-.27,2.62,.12,0x475f6a,5)
     box(0,y-1.23,7.62,length,.23,1.44,0xf2ebe0)
     box(0,y-.64,8.22,length,.89,.16,i%3===1?accent:0xe4dace)
     box(0,y-.12,8.21,length,.064,.17,metal)
    }
    const count=Math.round(length/4)
    for(let x=1;x<count;x++)box(-edge+x*length/count,H*.49,7.77,.44,H*.97,1.16,x%5===1?accent:0xeae3d3)
   })
   for(let t of (side?[side]:[-1,1])){
    let x=t*(edge-2.15)
    box(x,H*.5,0,4.7,H+1.21,15.62,accent)
    if(!tall)for(let s of [-1,1]){
     box(x,H/2,s*7.93,3.74,H-.81,.22,0x637781,5)
     for(let i=0;i<floors*2;i++)box(x,1.2+i*1.56,s*8.09,3.84,.14,.15,0xe1dfd4)
     for(let p=-1;p<=1;p++)box(x+p*.97,H/2,s*8.09,.071,H-.67,.12,white)
    }
    at(t*(edge+.26),0,t*PI/2,()=>{
     if(tall)for(let j=0;j<3;j++)for(let k=1;k<floors;k++)
      box(j*.61-1.1,k*3.04,.05,.36,.75,.09,0x783e36)
     wallSign(0,5.2,.19,4,1.63,id+' 栋','#843931','#fff5d6')
    })
   }
  }
  if(tall)for(const s of [-1,1]){
   const bend=id===18?.31:.139
   at(s*span*.25,0,s*bend,()=>wing(span/2+.77,s))
  }else wing(span,0)
  for(const s of [-1,1])at(0,0,s<0?PI:0,()=>{
   box(0,2.01,8.36,5.52,4.02,.23,0x27393e,5)
   box(0,4.26,8.67,6.5,.38,2.4,0xdbd3c2)
   wallSign(0,4.56,9.91,4.88,1.22,id+' 栋','#893b32','#fffbe4')
  })
 });finishBlock()
}
function dormSteps(){
 // Low terraces with a ramp on each side, kept clear for the cycle route.
 atSite(706,708,.05,()=>{
  for(let j=0;j<2;j++){
   const z=7+j*10
   for(let i=0;i<6;i++){
    box(0,.074+.044*i,z+i*.61,7,.11,.645,0xc0b6aa)
    box(0,.074+.044*i,z+6.72-i*.61,7,.11,.645,0xc0b6aa)
   }
   for(let s of [-1,1]){
    box(s*3.96,.3,z+3.36,.59,.52,7.46,white)
    box(s*5.16,.215,z+3.36,1.78,.43,7.4,0xccc5b8)
    for(let k=0;k<4;k++)ball(s*5.19,.66,z+.48+k*1.75,.93,.72,1.01,0x688742,6)
   }
  }
  for(let s of [-1,1])elm(s*6.7,6.2,.68,1)
 });finishBlock()
}
// The west colonnade, the broad plaza and the side entrance are visible
// from different directions in the student footage. The dorms are south.
function canteenBY(){
 atSite(865,652,.18-PI/2,()=>{
  const tile=0xe5d3b9, cream=0xf2e8d2
  solid(0,6.72,-2,34,13.44,49,tile)
  plot(0,-2,34,49,'#daaa77')
  box(0,13.64,-2,35,.49,50,cream)
  solid(12,7.2,-19,15,14.4,14,tile)
  for(let k=0;k<3;k++){
   glazed(-2.6,k*4.36+2.55,22.74,26.7,3.22,12,0x425661)
   box(-3,k*4.36+.36,24.72,29,.43,5.14,cream)
   for(let x of [-16,-9,-2,5,11])box(x,k*4.36+2.44,26.65,.62,4.56,.65,cream)
   if(k>0){
    for(let x=-16;x<11;x+=.46)box(x,k*4.36+1.08,26.6,.048,1.07,.058,metal)
    box(-2.5,k*4.36+1.57,26.61,27,.082,.075,metal)
   }
   for(let x of [12,14.7])box(x,k*4.36+1.6,26.68,.81,1.1,.18,0x37404a,5)
  }
  box(13.52,6.75,25.7,6.98,13.5,1.73,tile)
  box(0,13.05,26,34.8,2.37,1.66,tile)
  letters(-2.4,13.08,26.89,'学生第四食堂（二楼）',1.01,'#ae3528')
  letters(1.1,4.23,27.36,'第三食堂',.7,'#633224')
  for(let j=0;j<4;j++)box(0,.062+.114*j,28.48-j*.4,27,.14,.49,0xc3b498)
  for(let s of [-1,1])at(s*17,0,s*PI/2,()=>{
   for(let j=0;j<3;j++){
    glazed(0,2.34+4.45*j,.23,43,3.08,19,0x395363)
    for(let x=-21;x<=21;x+=7)box(x,2.35+4.44*j,.49,.85,4.54,1.14,cream)
   }
   if(s===1){
    box(-4,3.99,1.3,16,.37,3.88,0x745340)
    letters(-4,4.76,2.97,'第四食堂',1.18,'#ad2c23')
    for(let i=0;i<3;i++)box(-4,.085+i*.14,2.4-.51*i,17,.18,.54,0xcac1b6)
   }
  })
  letters(0,10.43,-26.68,'青葵园',1.63,'#376249',PI)
  // Fine tiling in the forecourt, aligned with the colonnade.
  flat(0,.027,45,47,33,0xc39a81,2)
  for(let x=-21;x<=21;x+=3)for(let z=31;z<=60;z+=3)
   flat(x,.031,z,2.78,2.78,0xd6c6b4,2)
  for(let side of [-1,1]){
   box(side*14,.36,30,5,.7,1.76,cream)
   for(let j of [-1.45,0,1.45])ball(side*14+j,1.17,30,1.22,.95,.89,0x508049,7)
  }
 })
 finishBlock()
}
// Galleries use mostly flat strips to keep the cost of parallel wings low.
function bar(x,z,w,d,h,dorm){
 const trim=dorm?0xe1d5c1:0xd3c9b6
 solid(x,h/2,z,w,h,d,trim)
 plot(x,z,w,d,dorm?'#d89472':'#d5b795')
 box(x,h,z,w+.64,.36,d+.84,0xd8d9d5)
 for(let side of [-1,1]){
  let v=z+side*(d/2+.06)
  for(let y=1.1;y<h-1.1;y+=dorm?3.16:3.94){
   box(x,y+1,v,w-.63,1.97,.22,0x45616a,5)
   box(x,y-.06,v+side*.34,w,.4,.87,white)
  }
  for(let j=-w/2+3;j<w/2;j+=4)box(x+j,h*.5,v+side*.2,.53,h,.42,trim)
 }
}
// Open railings let the track and rows of crops stay visible from the road.
function wireFence(n,h){
 const c=0x386050
 solid(0,.11,0,.23,.22,n,0xb2aa98)
 const bays=Math.ceil(n/3)
 for(let i=0;i<=bays*4;i++){
  const w=i%4===0?.09:.024
  box(0,h/2,n*i/(4*bays)-n/2,w,h,w,c)
 }
 for(let i=1;i<=7;i++)box(0,i*h/7,0,.042,i===7?.072:.026,n,c)
}
function roadsideBY(){
 // West bank, looking downstream. Parking bays follow the river side.
 for(const [u,v,U,V] of [[708,708,760,713],[843,790,862,839],[914,1166,923,1210],[932,1304,941,1332],[945,1339,967,1376],[967,1376,995,1420]]){
  const L=UNIT*hypot(U-u,V-v)
  atSite((u+U)/2,(v+V)/2,atan2(U-u,V-v),()=>{
   flat(4.12,.089,0,2.04,L-5,0x767d7b,3)
   for(let i=-L/2+3;i<=L/2-8;i+=5.7){
    flat(4.05,.097,i,1.92,.105,0xffcb51)
    flat(3.1,.098,i+2.84,.096,5.68,0xffcb51)
    flat(5,.098,i+2.84,.096,5.68,0xffcb51)
    flat(4.05,.097,i+5.67,1.92,.105,0xffcb51)
   }
  })
 }
 for(const [u,v,a] of [[765,714,1.46],[921,1200,.19],[967,1376,.54],[1097,1478,-1.09],[1151,1466,.82]]){
  atSite(u,v,a,()=>{
   for(let j=-5;j<=5;j++)flat(j*.79,.11,0,.42,3.8,0xf6f2e5)
   for(let i=-9;i<=9;i++)box(.435*i,.103,-4.3,.43,.064,.44,i%2?0xf5be39:0x262e2c)
  })
 }
 atSite(1148,1545,.434,()=>{
  at(48,0,0,()=>wireFence(123,3.08))
  for(let i=-2;i<=2;i++){
   const z=i*26
   pole(47,0,z,.14,11,0x797f80)
   box(47,11,z,.7,1.3,2.5,0x596363)
   for(let t of [-1,0,1])box(46.6,11,z+t*.77,.11,.97,.67,0xfffae9)
  }
 })
 // The field has a narrower concrete frontage, with no traffic markings.
 along(grid([[1163,1477],[1186,1517],[1203,1554],[1229,1603],[1251,1665]]),
  (x,z,X,Z,L)=>seg(x,z,X,Z,8.24,.096,0xa29e95,3,.98))
 for(const [u,v] of [[1178,1516],[1184,1529],[1190,1542],[1196,1555],[1202,1568]]){
  atSite(u,v,.434,()=>{
   pole(0,0,0,.192,4.6,0x65583e,7,.13)
   pole(0,0,0,.2,1.38,0xe8e4db)
   for(let s of [-1,1]){
    rod([0,2.7,0],[1.22*s,4.9,.6*s],.117,0x6e5846,6,.062)
    ball(1.23*s,5.71,s*.88,2.03,2.11,2.1,s>0?0x4a8040:0x638c45,7)
   }
   ball(.58,7.06,.26,2.16,2.32,2.89,0x598a44,7)
  })
 }
 atSite(1106,1463,-1.14,()=>{
  flat(0,.089,0,6.2,12.5,0x658247,7)
  for(let i=-2;i<=2;i++)ball(0,.71,i*2.2,2.35,.83,1.52,0x48743e,7)
  streetLamp(-1.65,4)
 })
 // The east-side pavement is pink. Leave an actual break in the fence.
 for(const [u,v,U,V] of [[1222,1796,1233,1883],[1233,1883,1252,1981]]){
  const L=UNIT*hypot(U-u,V-v)
  atSite((u+U)/2,(v+V)/2,atan2(U-u,V-v),()=>{
   flat(6.24,.093,0,2.56,L,0xce9488,2)
   box(5.05,.102,0,.17,.146,L,0xc2c0b3)
   for(let j=8;j<L;j+=18)streetLamp(7.1,j-L/2)
   at(-5.87,0,0,()=>wireFence(L-7.6,1.87))
  })
 }
 atSite(1233,1883,.144,()=>{
  for(let t of [-1,1])solid(-5.89,1.1,3.59*t,.68,2.2,.68,0xb3997d,2)
  wallSign(-5.53,1.55,-3.59,.62,.49,'农场','#255843','#f4efd2',PI/2)
 })
 // Ground landmarks near the fork west of the river.
 atSite(1090,1680,.51,()=>{
  flat(0,.046,0,17,18,0xe6dbbe,2)
  pole(0,0,0,4.12,.55,0x9a9684,24)
  pole(0,.55,0,3.78,.02,0x459a9a,24,3.78,10)
  pole(0,.57,0,.32,1.7,0xaaa08e,12,.19)
  pole(0,2.1,0,.23,.42,0xdbd1b6,16,1.46)
  for(let i=0;i<12;i++)ball(6.27*cos(i*.524),.72,6.27*sin(i*.524),.9,.84,.9,0x538644,7)
 })
 finishBlock()
}
function southCourt(u,v,w,d,h,name,side,dorm=false){
 atSite(u,v,.347,()=>{
  const H=h*(dorm?3.15:3.88),gap=d/2-5.6
  for(let s of [-1,1])bar(0,s*gap,w,11.2,H,dorm)
  bar(-side*(w/2-5),0,10,d-22.1,H,dorm)
  if(dorm){
   box(side*5,H*.54,0,6,H*.89,d-22,0xded6c5)
   for(let k=0;k<h;k++)box(side*5,k*3.16+1.5,0,6.2,1.4,d-22,0x678189,5)
  }
  if(!dorm&&side===1){
   // Blue characters on the gable facing the riverside road.
   at(w/2+.14,-gap,PI/2,()=>{
    box(0,H/2,0,11,H,.29,0xf1e9d8)
    for(let k=0;k<h;k++)glazed(-2.8,2.1+k*3.88,.18,3.56,2.58,3)
    const short=name.split(' ')[0]
    for(const [i,ch] of [...short].entries())letters(2.1,H-2.2-i*1.92,.205,ch,1.58,'#155897')
   })
   // Courtyard paths, planted strips and suspended galleries between bars.
   flat(0,.049,0,w,4.3,0xdecdbb,2)
   for(const side of [-1,1]){
    for(let j=0;j<9;j++)ball(w/2-8-j*2,.79,side*4,1.47,1.01,1.18,0x568347,7)
    streetLamp(w/2-9,side*5.8)
   }
   if(name.startsWith('何鸿燊')){
    for(let y=3.88;y<H-.2;y+=3.88){
     box(5,y,0,5,.36,d-21.8,0xe9e6dd)
     for(const t of [-1,1])box(5+t*2.39,y+.56,0,.24,1.09,d-21.8,0xeee9de)
    }
    for(const t of [-1,1])box(5+t*2,H/2,0,.56,H,.67,0xddd5c8)
   }
  }
  if(!dorm&&name.startsWith('生命科学')){
   at(-w/2,0,-PI/2,()=>{
    const width=d-22.4
    flat(0,.055,8,width,18,0xd3cabd,2)
    solid(0,H/2,-4.45,width,H,8,0xebdfc9,2)
    box(0,2.35,-.31,width,4.7,.35,0x474846,2)
    for(let k=1;k<h;k++){
     glazed(0,2.5+3.88*k,-.21,width-2.5,2.24,22)
     for(let i=-4;i<=4;i++)box(i*(width-3)/9,2.5+3.88*k,-.03,.58,2.7,.56,0xece1cb)
    }
    for(let t of [-1,1]){
     for(let j=-3;j<=3;j++)ball(t*(width/2-1.35),.65,6.1+j*1.23,1.17,.84,1,0x547845,6)
     streetLamp(t*14.6,7)
    }
    glazed(0,2.1,.06,16.2,4.13,10,0x28434a)
    for(const t of [-1,1]){
     box(t*4.1,1.84,.19,.08,3.56,.22,0x1c2728)
     for(let j=1;j<=3;j++)solid(t*3.86*j,2.31,3.1,.72,4.62,.76,0xbfb3a2,2)
    }
    box(0,4.67,2.23,26,.58,5.69,0x585752,2)
    box(0,5.12,2.23,26.51,.35,5.89,0xd6caae)
    letters(0,5.91,5.08,name,1.19,'#8c3528')
    if(name.includes('A 座'))wallSign(9.64,2.25,-.064,2.56,.7,'农业与生物学院','#295949','#fff0ca')
   })
  }
  for(let s of [-1,1]){
   if(!name)continue
   const signWidth=name.length>5?10:6
   at(s*(w/2+.12),gap,PI*s/2,()=>{
    box(0,6,.13,10.8,9,.32,dorm?0xd8bfaa:0xeee5d4)
    wallSign(0,7,.31,signWidth,1.8,name,dorm?'#934329':'#166058','#fffbed')
   })
  }
 });finishBlock()
}
function groundsBY(){
 gateway();administration();libraryBY()
 // Rows face each other across the teaching mall.
 college(592,424,1,'管理学院 · 经贸学院')
 college(624,478,1,'教学楼①',7)
 college(655,531,1,'自动化学院')
 college(687,584,1,'机电工程学院')
 college(741,482,-1,'轻工食品学院')
 college(771,535,-1,'数学与数据科学学院')
 for(const [u,v,a,w,d] of [[630,348,.504,196,36],[681,441,.50,36,187],[787,607,.52,104,43]])
  field(...P(u,v),w,d,0xd7c6ab,a)
 for(const [u,v,a,w,d] of [[828,655,.16,48,54],[587,735,.09,54,16],[951,1059,.346,45,22],[574,775,0,84,21]])field(...P(u,v),w,d,0xd7c6ab,a)
 sportsCentre()
 for(let [u,v,a,s] of tracks)trackBY(...P(u,v),0,a,s)
 for(let [u,v,a] of [[936,851,.18],[941,881,.18],[869,956,.16],[1189,1648,.434],[1210,1639,.434],[1227,1670,.434]])court(...P(u,v),a)
 // In the bend the three rows fan out, instead of lying on a rectangular grid.
 const residences=[
  [672,724,13,.02],[672,756,14,.02],[672,790,15,.02],
  [752,736,10,-.39],[741,766,11,-.41],[729,800,12,-.42],
  [815,778,7,-.82],[796,807,8,-.82],[774,835,9,-.83],
  [515,750,21,-.1],[590,750,19,.09],[515,799,22,-.1],[590,800,20,.08],
  [864,690,16,.155],[894,731,17,.21],[911,770,18,.49]
 ]
 for(const [u,v,id,a] of residences){
  if(id<19){riverDorm(u,v,id,a);continue}
  const front=v<780?PI:0
  hall(...P(u,v),71,22,12,id+' 栋',a+front,'dorm')

 }
 dormSteps();canteenBY()
 monument(...P(817,631),'何香凝',PI+.48)
 hall(...P(962,1085),42,50,2,'甘萄园',PI+.346,'dine')
 for(let [n,u,v,w,d] of [[6,976,1143,55,45],[5,990,1182,56,45],[4,1006,1228,63,46],[3,1021,1277,65,55],[2,1042,1329,67,50],[1,1064,1379,66,49],[23,1096,1441,58,45]]){
  southCourt(u,v,w,d,n===23?12:6,n+' 栋',-1,true)
 }
 for(let [u,v,w,d,n,label] of [
  [877,1155,55,50,6,'何鸿燊实验楼 B 栋'],[886,1216,60,47,6,'何鸿燊实验楼 A 栋'],
  [886,1260,65,46,6,'曾宪梓楼'],[886,1323,69,52,6,'杨钊杨勋楼'],
  [907,1379,71,53,6,'刘宇新楼'],[949,1421,59,43,7,'教学楼②']
 ])southCourt(u,v,w,d,n,label,1)
 // The southern teaching block has a broad base and an auditorium
 // projecting to the south-east towards the turning circle at the bridge.
 atSite(964,1468,.35,()=>{
  bar(0,-11,67,18,21.6,false)
  bar(-23,7,21,18,21.6,false)
  bar(21,5,25,14,21.6,false)
  box(0,20.9,0,68,.81,29,white)
  glazed(1,10.8,-1.82,25,20,11)
  wallSign(0,6,-1.64,14,1.53,'教学楼②','#145b59','#fff4da')
 })
 atSite(999,1497,.35,()=>{
  const oval=[]
  for(let k=0;k<32;k++){
   let a=k*TAU/32,x=13*sin(a),z=18*cos(a)
   oval.push(coord(x,z))
   at(x,z,atan2(18*sin(a),13*cos(a)),()=>{
    solid(0,5,0,3.74,10,.73,0xe7dec9)
    box(0,6.47,.4,3.25,3.51,.24,0x3d5762,5)
    box(0,4.56,.51,3.72,.28,.73,white)
   })
  }
  geo.push([oval,'#d2a47d'])
  for(let i=-5;i<=5;i++){
   const w=26*sqrt(1-i*i/36)
   box(0,10.2,i*3,w+.78,.67,3.32,white)
   box(0,10.7,i*3,w-.42,.31,3.22,0x857c71)
  }
  glazed(0,2,18.4,10,4,7)
  box(0,4.36,19.5,12,.49,3.27,white)
  wallSign(0,4.53,21.16,7.5,1.41,'小礼堂','#883426','#ffecc8')
 });finishBlock()
 hall(...P(1046,1762),49,31,5,'城乡建设学院实训楼',1.19,'lab')
 southCourt(1277,1732,46,70,9,'生命科学大楼 B 座',-1)
 southCourt(1332,1853,59,61,9,'生命科学大楼 A 座',-1)
 southCourt(1360,1927,87,57,6,'',-1)
}
function gardenBY(){
 // Long lake on the wooded side of the trial fields.
 pondBounds(lake);geo.push([lake,'#5c9ead'])
 for(let i=0;i<4;i++){
  let p=[lake[i],lake[i+1],lake[lake.length-i-2],lake[lake.length-i-1]]
  quad(...p.map(([x,z])=>[x,.027,z]),0x468983,10,[0,1,0])
 }
 tri(...lake.slice(4,7).map(([x,z])=>[x,.027,z]),0x468983,10,[0,1,0])
 // Use independent strips for the tapered south farm and its two paths.
 for(let i=0;i<22;i++){
  const v=1785+i*9,u=1181+.128*(v-1785)
  for(let side of [-1,1]){
   if(i===11&&side===1)continue
   const w=side===1?min(31+i*.96,(1216+.172*(v-1796)-u)*UNIT):31+i*.96
   const x=u+side*(.5+w*.5)/UNIT
   atSite(x,v,.2,()=>{
    flat(0,.04,0,w,9,pick([0x94a74f,0x799344,0xb3965d]),7)
    for(let j=-2;j<=2;j++)box(0,.17,j*1.76,w,.4,.81,pick([0x6d903a,0x969f3b,0x8c763e]))
    mapPoly(0,0,w,9,'#c8aa69')
   })
  }
 }
 for(let [u,v] of [[1084,2072],[1140,2054]]){
  atSite(u,v,.31,()=>{
   solid(0,2.4,0,58,4.8,23,0xabc5c4,5);plot(0,0,58,23)
   tiles(0,4.9,0,59,24,2.5,0xa9c3c8)
   for(let i=-7;i<=7;i++)box(i*3.92,2.56,-11.52,.16,5,.22,white)
  })
 }
 rock(...P(1177,1774),3,'农场');rock(...P(1116,1780),3,'双清湖')
 for(let i=0;i<67;i++){
  let [x,z]=P(1079+range(-12,12),1630+range(-14,14))
  pole(x,0,z,.085,7,0x648642,4)
  ball(x,6.1,z,1.21,1.84,1.42,0x689845,5)
 }
 rock(...P(1089,1657),2.6,'竹园');finishBlock()
}
function trackBY(x,z,id,a,s){
 at(x,z,a,()=>{
 let r=45*s,h=42*s

 flat(0,.014,0,r*2,h*2,0xbb5945,3)
 for(let q of [-1,1]){
 pole(0,0,q*h,r,.014,0xc05f4d,44,r,3)
 for(let j=1;j<=8;j++)ring(0,.041,h*q,r-j*1.12,.106,0xffeee1,64)
 let f=r-9.6
 pole(0,.023,q*h,f,.012,0x559f59,48,f,7)
 }
 flat(0,.044,0,(r-9.6)*2,h*2,0x599b53,7)
 for(let i=0;i<10;i++)flat(0,.045,-h+i*h/5+h/10,(r-9.6)*2,h/5,i%2?0x629f57:0x65a95c,7)
 for(let q of [-1,1]){
 for(let j=1;j<=8;j++)flat(q*(r-1.12*j),.046,0,.106,h*2,0xfcead4)
 flat(q*30*s,.052,0,.17,100*s,white)
 flat(0,.052,50*s*q,60*s,.17,white)
 for(let b of [-1,1])box(b*3.5,1.26,50*s*q,.12,2.5,.12,white)
 box(0,2.55,50*s*q,7.12,.13,.12,white)
 }
 ring(0,.055,0,8,.135,white,40);flat(0,.053,0,60*s,.17,white)
 });finishBlock()
}
function court(x,z,a){
 at(x,z,a,()=>{
 flat(0,.025,0,15.7,30.8,0xc66d50,3);flat(0,.03,0,14,28,0x4b9981,3)
 mapPoly(0,0,15,30,'#c57a54')
 ring(0,.056,0,1.84,.102,white)
 flat(0,.045,0,14,.098,white)
 for(let s of [-1,1]){
 flat(0,.041,s*11.2,5.2,5.5,0xc5724b,3)
 flat(0,.05,s*14,14,.11,white);flat(7*s,.05,0,.11,28,white)
 ring(0,.058,s*8.5,1.78,.095,white)
 solid(0,1.67,14.5*s,.18,3.34,.21,teal)
 box(0,3.1,s*13.52,.105,.14,2.08,teal)
 box(0,3.5,s*12.9,1.82,1.07,.12,white)
 ring(0,3.08,s*12.6,.29,.045,0xe04925,14)
 }
 });finishBlock()
}
function leafTree(x,z,k,flower=false){
 // modest mesh for long stretches; taller palms have individual leaves
 treesHere.push([x,z]);let h=k*5.56
 box(x,h*.49,z,k*.46,h,k*.46,0x7c624c);box(x,.58,z,k*.49,1.18,k*.48,0xeee8cf)
 block(x,z,k*.51,k*.51)
 let c=pick([0x3e7746,0x3b814e,0x387646,0x4f823b])
 ball(x,h,z,k*3.35,k*2.48,k*3.52,c,6)
 ball(x+k*1.1,h+1.48*k,z+.69*k,k*2.8,k*2.41,k*2.73,flower?0xec8fa0:pick([0x73a840,0x629844,0x579535]),5)
 ball(x-1.6*k,h+k*1.31,z-.35*k,k*2.71,k*2.27,k*2.76,flower?0xd16882:0x578942,5)
 flat(x,.017,z,k*8,k*8,0x142525,8)
}
function landscape(){
 // Reserve clear sight lines in the main entrance garden and at bridges.
 const keepClear=(p,q)=>{
  const u=p/UNIT+800,v=q/UNIT-75
  if(u>1234&&u<1268&&v>1725&&v<1754||u>1284&&u<1318&&v>1840&&v<1883)return true
   if(u>639&&u<727&&v>304&&v<376||u>779&&u<848&&v>629&&v<679||u>698&&u<722&&v>708&&v<755)return true
  if(tracks.some(([u,v,a,s])=>{
   const [x,z]=P(u,v),dx=p-x,dz=q-z
   return hypot(dx*cos(a)-dz*sin(a),max(0,abs(dx*sin(a)+dz*cos(a))-42*s))<46*s+2
  }))return true
  if(!free(p,q)||spots.some(s=>distLine(p,q,s.x,s.z,s.tx,s.tz)<5.6)||stops.some(s=>hypot(p-s.x,q-s.z)<6))return true
  if(paths2.some(([L,w])=>L.some(([a,b],i)=>i>0&&distLine(p,q,a,b,...L[i-1])<w*.5+1.4)))return true
  if(crossings.some(t=>hypot(p-t.x,q-t.z)<t.half+5))return true
  return false
 }
 for(const [L,w,lite] of paths2)along(L,(x,z,X,Z,len,a)=>{
  if(len<26||Math.max(z,Z)<200||lite&&len<73)return
  let u=(X-x)/len,v=(Z-z)/len
  for(const s of [-1,1])for(let j=9,i=0;j<len-6;j+=lite?18:13,i++){
   let offset=w/2+2.46
   let p=x+u*j+s*v*offset,q=z+v*j-s*u*offset
   if(keepClear(p,q))continue
   if(i%5===1&&s===1)streetLamp(p,q)
   else if(i===0&&s===1&&len>58&&z<875)elm(p,q,1,1)
   else if(i%5===2&&z<860)elm(p,q,.96,0)
   else leafTree(p,q,range(.88,1.31),i%6===2&&z<1070)
  }
  finishBlock()
 })
 for(let [x,z,a,b,num] of [[468,15,58,49,56],[581,142,82,91,83],[673,209,47,38,25],[805,512,46,69,34],[813,605,34,26,16],[922,881,20,49,17],[578,801,96,18,18],[1154,1641,29,47,21]]){
  for(let i=0;i<num;i++){
   const [X,Z]=P(x+range(-a,a),z+range(-b,b))
   if(keepClear(X,Z)||x===468&&abs((X-P(426,-75)[0])*.877-(Z-P(426,-75)[1])*.48)<35)continue
   leafTree(X,Z,range(.85,1.23),i%5===0)
  }
  finishBlock()
 }
 for(const [u,v,a,l] of [
  [451,-45,PI+.5,['廖仲恺铜像　↑','校训石　→']],
  [663,417,.5,['德新楼　↑','图书馆　→']],
  [667,640,.06,['校友桥　↑','体育馆　↗']],
  [838,713,-.68,['罗定桥　↑','宿舍 7–15 栋']],
  [948,1042,.15,['东一门　→','乐昌桥　←']],
  [1038,1492,.38,['中山桥　→','教学楼②　←']],
  [1156,1725,PI+.76,['南海桥　←','农场　↑']]
 ]){let p=P(u,v);if(!keepClear(...p))board(...p,l,a)}
 finishBlock()
 // Green belts and low roof lines beyond the entrance, outside playable space.
 atSite(426,-75,.50,()=>{
  flat(0,.01,-53,290,19,0x888883,3)
  for(let k=-17;k<=17;k++)flat(k*7,.018,-53,4,.14,0xffeed3)
  for(let k=-9;k<=9;k++){
   let x=k*13,z=-69-abs(k%3)*2
   pole(x,0,z,.23,6.6,wood,7,.14)
   ball(x,6,z,4.7,3.6,4.4,0x397846,8)
   ball(x-1.2,7.4,z,3.4,3.1,4.2,0x639741,7)
   if(k%2===0)streetLamp(x,-65)
  }
  for(let i=-6;i<=6;i++){
   const x=i*20,h=range(7,19),z=range(-130,-103)
   box(x,h*.5,z,16,h,18,0xe0d5c1)
   for(let y=2;y<h-1;y+=3.2)box(x,y,z+9.1,14,1.28,.33,0x65787e,5)
   tiles(x,h,z,17,19,1.73,i%3===0?0xa36d54:0x606f74)
  }
 })
 finishBlock()
 // Close the valley with ridges outside the campus boundary.
 for(const [u,v,w,d,h] of [[313,160,120,210,42],[411,393,110,189,46],[696,1054,195,222,148],[647,1290,217,200,125],[858,1633,196,222,162],[791,1905,170,241,124],[1095,608,181,247,118],[1155,875,178,230,116],[1360,1130,236,290,149],[1492,1480,226,312,142],[1529,1760,108,140,79]]){
  const [x,z]=P(u,v)
  for(let j=0;j<6;j++)ball(x+range(-23,23),-31,z+range(-26,26),w*range(.88,1.03),h*range(.73,1.17),d*range(.83,1.09),pick([0x426b53,0x4c7954,0x3e6248,0x547851]),12)
  finishBlock()
 }
 for(let [p,q] of [[[328,555],[578,575]],[[442,55],[507,306]],[[549,988],[796,945]],[[912,907],[950,1054]],[[1007,1020],[1191,1415]],[[1193,1460],[1327,1712]]]){
  for(let i=0;i<9;i++){
   let a=i/9,x=p[0]+a*(q[0]-p[0]),z=p[1]+a*(q[1]-p[1])
   if(inside(...P(x,z),campus))continue
   const [u,v]=P(x,z)
   box(u,5.6,v,13,11.2,11,0xdec9ac);tiles(u,11.3,v,14,12,1.52,0x6b7679)
  }
  finishBlock()
 }
}
function world(){
 flat(0,-.12,1220,5400,6200,0x799562,7);flat(0,0,1290,2260,3490,0x91af6b,7);finishBlock()
 streets();groundsBY();gardenBY();makeStations();makePlaces();landscape();finishBlock()
 remapBounds()
 console.info('BY mesh',idx/36,'triangles',ay+ah,'labels',walls.length,'walls',chunks.length,'chunks')
 upload();staticMesh=mesh();dynMesh=mesh(true);verts=new Float32Array(600000);bake()
}
const bikeNames=['步行','单车','电动车'],bikePaint=[0,0xffb625,0x0aab9a]
