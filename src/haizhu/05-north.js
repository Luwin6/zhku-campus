function skin(x,z,w,d,h,c,t=23){
 solid(x,h*.5,z,w,h,d,c,t);plot(x,z,w,d)
 box(x,h+.07,z,w+.32,.2,d+.32,0xb8b4aa,24)
}
function inset(x,y,z,w,h,n=3,c=0x3b4c4c,frame=railAl,bar=false){
 box(x,y,z,w+.1,h+.12,.066,0x242724)
 box(x,y,z+.043,w,h,.031,c,25)
 for(let j=0;j<=n;j++)box(x-w/2+j*w/n,y,z+.095,.054,h,.085,frame)
 for(let j of [-.5,.5,.252])box(x,y+j*h,z+.102,w,.055,.082,frame)
 if(bar)for(let j=1;j<9;j++)box(x+w*(j/9-.5),y,z+.144,.019,h,.028,0x81817a)
}
function casement(x,y,z,w,h,c,base=milk,n=3,bars=false){
 inset(x,y,z,w,h,n,c,0xa6ada8,bars)
 for(let s of [-1,1])box(x+s*(w/2+.106),y,z+.108,.212,h+.11,.26,base,23)
 box(x,y-h/2-.08,z+.18,w+.53,.148,.49,0xcac9c1,24)
 box(x,y+h/2+.075,z+.132,w+.44,.18,.31,base,23)
}
function cooler(x,y,z){
 box(x,y,z,.77,.58,.36,0xd3cfc1,24)
 box(x+.264,y,z+.185,.164,.48,.032,0x696763)
 rod([x-.083,y,z+.17],[x-.083,y,z+.212],.226,0x494b4a,11)
 for(let j=-3;j<=3;j++){
  let w=2*sqrt(.225**2-(.059*j)**2)
  box(x-.083,y+.059*j,z+.222,w,.016,.009,0xcbc9c1)
  box(x-.083+j*.059,y,z+.218,.015,w,.011,0xb6b3ae)
 }
 for(let s of [-1,1])box(x+.259*s,y-.326,z,.043,.054,.53,0x696759)
}
function steps(x,z,y,w,n,d,c=0xc6c2bd){
 for(let j=0;j<n;j++){
 let H=y*(n-j)/n
 box(x,H/2,z+(j+.5)*d,w,H,d+.003,c,24)
 box(x,H-.012,z+(j+.5)*d+.02,w+.05,.03,d+.04,0xebe6dd,24)
 box(x,H-.042,z+(j+1)*d+.003,w,.027,.012,0x635e56)
 }
}
function raised(text,x,y,z,w,h,color='#503836',vertical=false,style='kai',sub=''){
 if(['仲恺农业工程学院','行政楼','英東樓','煦苑','北区食堂','仲恺科技孵化园','何香凝艺术设计学院'].includes(text.replaceAll(' ',''))){
  const glyphs=[...text.replaceAll(' ','')],l=glyphs.length
  for(let i=0;i<l;i++){
   let mid=(i+.5)/l-.5
   let gw=vertical?w*.879:w*.81/l,gh=vertical?h*.842/l:h*(sub?.681:.86)
   const ink=parseInt(color.slice(1),16)
   castGlyph(glyphs[i],vertical?x:x+w*mid,vertical?y-h*mid:y+(sub?h*.09:0),z+.089,gw,gh,ink,26,.087)
  }
  if(sub)panel(x,y-h*.366,z+.022,w,.214,sign(sub,null,color,588,31))
  return
 }
 const a=[...text],n=a.length,sz=vertical?66:Math.min(72,Math.round(800/n)),W=vertical?sz:sz*n,H=vertical?sz*n:Math.min(128,Math.ceil(W*h/w)),key='face'+text+color+style+sub
 const t=mats[key]||(mats[key]=sticker(W,H,(g,U,V)=>{
 g.textAlign='center';g.textBaseline='middle'
 const f=style==='kai'?'"KaiTi",serif':'"Microsoft YaHei",sans-serif'
 let l=vertical?V/n:V*(sub?.75:1)
 for(let i=0;i<n;i++){
 let a1=vertical?U/2:U*(i+.5)/n,b=vertical?l*(i+.5):l*.5
 g.font='bold '+floor(.91*l)+'px '+f
 for(let [dx,dy,co] of [[1,2,'#342920'],[0,0,color]]){
 g.fillStyle=co;g.fillText(a[i],a1+dx,b+dy,sz*.94)
 }
 }
 if(sub){g.font='bold '+floor(V*.17)+'px Arial';g.fillText(sub,U/2,V*.846,U*.96)}
 }))
 panel(x,y,z+.008,w,h,t);panel(x,y,z+.049,w,h,t)
}
function bud(x,y,z,sz=1){
 rod([x,y+.45*sz,z],[x,y+.69*sz,z],.012,graphite)
 smoothOval(x,y,z,.54*sz,.39*sz,.54*sz,0xc91922,12,26)
 for(let j=0;j<14;j++){
 let a=TAU*j/14
 let P=t=>[x+.542*sz*cos(a)*sin(t),y+.39*sz*cos(t),z+.542*sz*sin(a)*sin(t)]
 for(let i=1;i<6;i++)rod(P(i*PI/7),P((i+1)*PI/7),.008*sz,0xf55432,3)
 }
 for(let s of [-1,1])pole(x,y+s*.355*sz-.038,z,.216*sz,.077*sz,0xe5b546,12)
 for(let j=-2;j<=2;j++)pole(x+j*.032*sz,y-.64*sz,z,.018*sz,.24*sz,0xe8b032,4)
}
function autoPark(x,z,a,c){
 at(x,z,a,()=>{car(0,0,c);block(0,0,4.1,1.76)})
}
function turf(x,z,w,d){
 flat(x,.045,z,w,d,0x91b554,22);grounds.push([polyrect(x,z,w,d),'#94b572'])
 for(let j of [-1,1]){
 box(x+w/2*j,.075,z,.155,.16,d,0xc6c8bb,24)
 box(x,.075,z+d/2*j,w,.16,.16,0xbfc1b8,24)
 }
}
function pedestal(x,z,r=1){
 pole(x,0,z,.49*r,.16,0x8e8171,14);pole(x,.151,z,.33*r,.42,0xc3b7a4,14,.57*r)
 pole(x,.57,z,.56*r,.27,0xbab3a4,18,.94*r)
 pole(x,.82,z,.96*r,.128,0xd3cdbc,18,.94*r)
 for(let i=0;i<11;i++){
 let a=i*2.4,R=sqrt(i/11)*r*.762
 smoothOval(x+R*sin(a),.932,z+R*cos(a),.34,.236,.32,0x41552b,6,20)
 }
 flowers(x,1.105,z,r*1.65,r*1.56,11,0xdd6374)
}
function plank(x,y,z,w,h,c,label,ink='#fff6d7',style='kai'){
 box(x,y,z,w,h,.119,c,24);raised(label,x,y,z+.063,w*.927,h*.91,ink,false,style)
}
function glassEntry(w,base,z,h,open=false){
 for(let s of [-1,1]){
 let left=open?1.35:.026,side=(w/2-left)
 inset(s*(left+side/2),base+h*.5,z,side,h,Math.max(1,Math.round(side/1.33)),0x1f3032,0x4f4d47)
 box(s*(left+side/2),base+h*.426,z+.163,side,.105,.022,0xc8d4cc)
 pole(s*(left+.135),base+.637,z+.236,.022,1.21,0xe7ddd1)
 }
 if(open)box(0,base+h-.28,z,2.7,.56,.09,0x293333,25)
}
function shades(x,y,z,w,d){
 box(x,y,z+d*.5,w,.084,d,0xacb6af,24)
 for(let j=0;j<=Math.ceil(w/1.28);j++){
 let dx=x+w*(j/Math.ceil(w/1.28)-.5)
 box(dx,y-.05,z+d*.5,.063,.096,d,graphite)
 if(j%3===0)rod([dx,y+.867,z],[dx,y+.036,z+d-.12],.028,0x393932)
 }
 box(x,y,z+d,w,.16,.112,graphite)
}
function graniteStuds(x,z,n,step){
 for(let i=0;i<n;i++){let X=x+i*step
 pole(X,0,z,.107,.655,0xb3b0a5,9)
 for(let a of [.422,.527])pole(X,a,z,.11,.045,0xd6ae2f,9)
 }
}
function groundStop(u,v,w,d,h,s){return abs(u)<w/2&&v> -d&&v<s?h*clamp(1-v/s,0,1):0}
function nearPlace(x,z,X,Z,a){return [(x-X)*cos(a)-(z-Z)*sin(a),(x-X)*sin(a)+(z-Z)*cos(a)]}


function stoneGate(){
 const red=0xb98a80,cap=0xf3efdf
 at(55,-20.8,0,()=>{
 for(let s of [-1,1]){
  let x=s*5.15
  solid(x,3.7,0,1.61,7.4,2.1,red,24)
  for(let j=0;j<6;j++)box(x,1+j*.992,0,1.675,.956,2.18,0xb38a80,24)
  for(let [y,w,h,col] of [[.42,1.85,.84,0x805547],[6.27,1.89,.22,0x90685d],[6.78,2, .8,red],[7.25,2.33,.24,cap],[7.6,2.76,.46,cap]])box(x,y,0,w,h,w+.53,col,24)
  for(let k of [-1,1])for(let j of [-1,1])box(x+k*.83,7.87,j*.86,.46,.4,.98,cap)
  for(let j=0;j<3;j++){
   let y=2.17+j*.987
   box(x,y,1.128,1.39,.85,.063,0xd4cbbb,24)
   for(let p=0;p<3;p++)box(x,y+.16-p*.15,1.166,p===1?.78:1.01,.027,.017,0x92897e)
  }
  for(let j=0;j<6;j++){
   let a=s*(-.26+j*.242),u=s*(7.52+11.65*(sin(abs(j*.242-.26))*Math.sign(j*.242-.26)+sin(.26))),v=11.65*(cos(a)-cos(.26))
   at(u,v,a,()=>{
    box(0,5.61,0,3.21,.6,2.56,cap,24);box(0,5.916,0,3.19,.22,2.5,0x9d625d,24)
    for(let h=-6;h<=6;h++)rod([h*.234,5.98,1.31],[h*.234,6.42,0],.11,0xc98f86,5)
    box(0,6.41,0,3.23,.15,.3,cap)
    box(0,3.63,0,3.13,.82,.58,red,24)
    solid(1.36*s,2.72,0,.56,5.44,.68,red,24)
    if(j>0){
     box(0,.45,0,3.09,.88,1.3,red,24)
     for(let k=-6;k<=6;k++)box(k*.21,1.97,0,.034,2.65,.064,0x343131)
     for(let y of [1,2.76,3.09])box(0,y,0,3.1,.05,.09,graphite)
     for(let k of [-.92,0,.92])smoothOval(k,1.06,.28,.85,.42,.53,0x4d762d,8,20)
    }
   })
  }
 }
 box(0,6.76,0,8.92,2.38,1.81,red,24)
 for(let y of [5.69,7.69,7.92])box(0,y,0,9.36,.19,2.36,cap,24)
 for(let s of [-1,1])at(0,s*1.006,s>0?0:PI,()=>raised('仲恺农业工程学院',0,6.68,0,8.26,1.253,'#802c30'))
 for(let level of [0,1]){
  let L=7.26-level*1.46,R=2.316-level*.748,h=8.19+level*1.01
  box(0,h,0,L*2,.43,R*2,cap,24)
  for(let k of [-1,1])for(let i=-31;i<=31;i++){
   let u=i/31,x=L*u,up=(u**6)*.54
   rod([x,h+.27+up,k*R],[x,h+1.031+up,0],L/62,0xb77c76,6)
   if(abs(i)>18)box(x,h+.04+up,k*(R-.121),L/30,.38,.28,cap)
  }
  for(let s of [-1,1])rod([s*(L-2),h+.073,0],[s*(L+.19),h+.86,0],.264,cap,6)
  box(0,h+1.016,0,L*2+.44,.21,.49,cap)
 }
 for(let x of [-3,-1,1,3])bud(x,4.917,.58,1.17)
 postHut(-6.95,-2.52);safetyRail(-3.9,.49,3);safetyRail(3.78,.49,3)
 panel(-8.824,1.94,.794,.586,.58,sign('501','#245b9d','#fff',92,68))
 for(let s of [-1,1])for(let j=0;j<6;j++)flat(3.5*s,.053,1.43+j*.377,.102,.356,0xd0b254)
 })
 finishBlock()
}
function safetyRail(x,z,n){
 for(let i=0;i<n;i++){
 let u=x+(i-(n-1)*.5)*.726
 for(let k of [-1,1]){
 rod([u+k*.32,.116,z],[u-k*.32,1.076,z],.041,0xf1e2c6)
 rod([u+k*.32,.116,z],[u-k*.32,.2,z],.033,graphite)
 }
 pole(u,.027,z,.086,.094,graphite)
 box(u,1.05,z,.758,.093,.14,0xcca772)
 }
 block(x,z,n*.712,.17)
}
function postHut(x,z){
 solid(x,.44,z,1.91,.88,1.82,0x837e6a,24)
 box(x,1.55,z,1.83,1.39,1.71,0x47615a,25)
 for(let i of [-1,1])for(let j of [-1,0,1])box(x+i*.9,1.58,z+.84*j,.053,1.46,.087,0xd9ded3)
 box(x,2.3,z,2.25,.18,2.14,0xafb2a5,24)
 cooler(x,2.74,z)
}
function secondGate(){
 at(-124,-351,PI,()=>{
 const c=0x996f65
 for(let s of [-1,1]){
 solid(s*5.27,2.55,0,1.67,5.1,2.29,c,24)
 solid(s*11.37,1.729,-.63,10.69,3.45,.61,c,24)
 for(let k=0;k<3;k++)box(s*(7.38+3.2*k),2.1,-.24,3.08,1.18,.105,0xdfddce,24)
 }
 box(-7.35,2.266,.11,5,4.55,1.95,c,24);plank(-7.17,2.54,1.149,3.32,1.46,0xe7e3dc,'仲恺农业工程学院','#36241e')
 box(-2.3,4.95,0,18.53,.711,3.64,0xa37d71,24)
 box(-2.3,4.58,0,18.61,.116,3.72,milk,23)
 for(let i=-5;i<=5;i++)box(i*1.28,6.203,0,.032,1.832,.052,graphite)
 for(let j=0;j<4;j++)box(0,5.824+j*.409,0,13.08,.053,.07,graphite)
 for(let s of [-1,1])at(0,s*.264,s>0?0:PI,()=>raised('仲恺农业工程学院',0,6.548,0,12.67,1.387,'#9e2930'))
 for(let x of [-3,-1,1,3])bud(x,4,.855,1)
 safetyRail(-3.67,1.46,4);postHut(3.57,-.95)
 panel(5.27,1.79,1.161,.86,.58,sign('24','#2e62a4','#fff',86,68))
 for(let j=-5;j<=5;j++)flat(j*.847,.05,4.613,.514,2.42,0xebe6dc,24)
 })
 finishBlock()
}
function incubator(){
 at(164,-49,-PI/2,()=>{
 const red=0xb66a64
 for(let r=0;r<2;r++){
 let z=-r*17.3
 skin(0,z-6,36,12,14.77,red,4)
 for(let j=0;j<4;j++){
  let y=1.944+j*3.55
  for(let k=-5;k<=5;k++){
   let x=2.885*k
   if(abs(k)<1.01)continue
   box(x,y-1.343,z+.05,1.942,.95,.159,milk,23)
   inset(x,y+.24,z+.078,1.84,2.18,2,0x49515a,0x34302e,!j)
   if(j&&(j+Math.abs(k))%3!==1)cooler(x-.95,y-.44,z+.3)
  }
  box(0,y-1.697,z+.094,36,.14,.313,0x934c4b,24)
 }
 box(0,14.64,z-6,36.96,.67,12.79,0xacaeac,24)
 for(let j=-1;j<=1;j++)box(0,14.64+j*.186,z-6,37,.046,12.88,0x646561)
 for(let i=-4;i<=4;i++)box(-16.56+i*.301,7.37,z+.26,.155,14.42,.6,0xba7c77,24)
 raised('仲恺科技孵化园',-16.56,7.962,z+.568,1.11,10.4,'#f7f6ec',true,'plain')
 rod([-16.56,13.78,z+.573],[-16.56,13.78,z+.661],.52,0xe9e5de,20)
 inset(0,9.49,z+.119,4.53,9.72,4,0x263747,0x303639)
 box(0,2.14,z+.18,7.8,4.28,.42,0xd4d2cc,24)
 glassEntry(5.1,.47,z+.413,2.81)
 plank(0,3.794,z+.456,2.541,.916,0x391f1e,'科技楼')
 box(0,4.45,z+1.77,8.33,.319,3.58,0x977354,24)
 for(let s of [-1,1]){
  bud(2.29*s,3.859,z+2.43,.69)
  for(let j=0;j<3;j++)topiary(s*(5+3.957*j),.277,z+1.51,.916)
  box(9.16*s,.171,z+1.03,10.52,.34,1.99,0xbcbab2,24)
 }
 steps(0,z+2,.49,7.63,3,.373)
 box(0,.233,z+1,7.63,.46,2,0xb9b5a9,17);flat(0,.47,z+.978,2.946,1.12,0x922e36)
 }
 flat(0,.041,8.31,38,16.49,0xaea9a3,17)
 for(let j of [-1,1])for(let k=0;k<3;k++)autoPark(j*(8.24+k*2.97),7.54,PI/2+.088,[0xeeeeee,0x283038,0x979e9b][k])
 for(let j=0;j<3;j++)bike(-14.93+j*1.283,2.95,graphite)
 })
 finishBlock()
}
function officeBuilding(){
 at(8,-128,ang,()=>{
 const cream=0xece9dc
 // Broken faceted plan with two swept wings around the centre balcony.
 for(let s of [-1,1]){
 at(14.09*s,11.09,-.243*s,()=>{
 skin(0,-2.42,19.87,9.46,28.21,cream)
 for(let j=0;j<=8;j++)box(0,j*3.484+.238,2.49,20.26,.155,.575,0xe6e3d6,23)
 for(let i=-2;i<=2;i++){
 let x=i*4
 box(x-1.81,14.119,2.349,.36,28.243,.489,milk,23)
 for(let j=0;j<8;j++){
 let y=j*3.484+1.406
 inset(x-.376,y,2.332,2.46,1.987,3,artistColor([0x33665b,0x40745d,0x245747,0x254849]),0xb4bcb3)
 if((i+j)%4!==0)cooler(x+1.313,y-.679,2.74)
 if(j>1&&i*j%11===2)cooler(x+1.313,y-.018,2.74)
 }
 }
 for(let j=0;j<5;j++)box(j*4-8,28.79,2.24,3.94,1.02,.862,cream,23)
 })
 at(s*27,10,0,()=>{
 skin(0,-1.1,9.42,9.5,25.13,milk)
 for(let j=0;j<7;j++)inset(0,1.664+3.51*j,3.68,8.72,1.87,7,0x34584e)
 })
 // Walk-in service counters flank the breezeway.
 at(s*11.82,-.415,s*PI/2,()=>{
 skin(0,-2.91,9.21,5.82,25.06,milk)
 for(let j=1;j<7;j++)inset(0,1.96+j*3.54,0,10.5,1.789,9,0x3c584c)
 glassEntry(7.77,.105,.092,3.008)
 shades(0,4.18,.3,9.16,1.58)
 plank(0,3.559,.312,8.7,.819,0xb83c25,s>0?'师生办事大厅':'24小时师生自助服务厅','#fff','plain')
 })
 }
 skin(0,9.68,11.4,9.8,28.91,cream)
 for(let j=1;j<8;j++){
 let y=1.41+j*3.484
 for(let k=-4;k<=4;k++){
 let a=k*.111
 at(11.12*sin(a),4.73+11.12*cos(a),a,()=>{
 box(0,y+.421,-.62,1.383,3.485,1.275,cream,23)
 inset(0,y,.055,1.22,2.013,1,0x366254,0xb6c7be)
 box(0,y-1.11,.167,1.313,.18,.44,0xe4e6dd,23)
 })
 }
 }
 for(let j=0;j<2;j++)for(let s of [-1,1])inset(s*4,1.74+3.48*j,14.66,2.257,2.176,3,0x325b4e)
 box(0,2.05,14.718,5.68,4.11,.147,0x141d1d)
 for(let s of [-1,1])solid(s*5.53,2,17.28,.43,4,.5,cream,23)
 for(let j=0;j<2;j++){
 let y=4.38+j*3.483,w=j?9.82:13.8
 box(0,y,16.647,w+.75,1.33,3.986,0xe1b3b7,23)
 if(j)raised('行 政 楼',0,y,18.677,6.623,1.339,'#9d293b')
 else plank(0,y,18.681,w,1.31,0xb12430,'为党育人　为国育才')
 }
 pole(0,28.34,8,4.166,2.09,milk,36)
 pole(0,30.336,8,5.25,2.59,0xbebfbd,40,5.26,23)
 pole(0,31.24,8,5.319,1.593,0x2a484e,40,5.32,25)
 pole(0,32.91,8,5.71,1.275,milk,40,5.697,23)
 for(let i=0;i<32;i++)box(5.33*sin(TAU*i/32),32.06,8+5.33*cos(TAU*i/32),.147,1.84,.147,milk)
 // Existing teaching hall and class route stay open on the opposite side.
 for(let s of [-1,1]){
 building(s>0?18.6:-23,-10,s>0?17.2:26,10,8,'edu')
 for(let j=0;j<3;j++){
 let x=s*(18+j*3.4)
 solid(x,1.85,-3.843,.55,3.7,.77,milk,23)
 box(x,3.858,-.23,3.73,.363,8.66,milk,23)
 }
 }
 })
}
function statuePlaza(){
 at(...coord(0,30.38,[8,-128,ang]),ang,()=>{
 flat(0,.052,-2,16.51,25.35,0xbaa799,17)
 for(let s of [-1,1]){
 turf(14.969*s,-3.417,13.32,18.86)
 laceTree(11.56*s,-4.57,12.1,5.526)
 elm(20.08*s,-5.22,1.33)
 for(let k=0;k<4;k++)topiary(s*(10+2.77*k),.116,3.97,1.16)
 pedestal(7.51*s,-6.3,1.39)
 for(let j=0;j<3;j++)smoothOval(s*(3.078+1.66*j),.329,-9.379,.319,.32,.318,0xb6b6ae,9,24)
 }
 solid(0,.15,0,6.21,.277,4.089,0xbeb7a7,24)
 box(0,.338,0,4.96,.23,3.22,0x525c35,20)
 for(let k=0;k<51;k++)box(-2.48+.1*k,.437,1.668,.065,.29,.066,0xf5efe4)
 for(let x=-2;x<3;x++)flowers(x,.52,1.062,1.084,1.13,10,0xd44957)
 const b=0x544942
 box(0,1.576,0,1.74,2.384,1.554,0x9d9995,24)
 for(let k of [-1,1]){box(.749*k,1.564,.798,.029,1.933,.029,0xb1a693);box(0,1.564+.965*k,.8,1.529,.037,.047,0xb1a693)}
 box(0,2.86,0,1.85,.24,1.66,0x90877b,24)
 raised('廖仲恺',0,1.872,.783,1.476,.548,'#dbcc98')
 for(let s of [-1,1]){
 let z=s*.22
 rod([s*.169,4.64,0],[s*.165,3.817,z*.61],.196,b,11,.142)
 rod([s*.165,3.87,z*.61],[s*.208,3.09,z],.157,b,11,.119)
 smoothOval(s*.213,3.053,z+.09,.147,.108,.255,0x43372d,10)
 }
 rod([0,4.303,0],[0,5.605,.015],.401,b,13,.436)
 smoothOval(0,5.575,0,.516,.211,.362,b,12)
 pole(0,5.63,0,.179,.318,b,9)
 smoothOval(0,6.078,.044,.246,.323,.253,b,12)
 smoothOval(0,6.226,-.039,.26,.213,.238,0x423a33,11)
 smoothOval(0,6.042,.282,.05,.072,.054,b,7)
 for(let s of [-1,1]){
 rod([s*.409,5.554,0],[s*.589,5.033,-.026],.166,b,10,.134)
 rod([s*.589,5.033,-.026],[s*.41,4.788,.286-s*.149],.147,b,10,.112)
 smoothOval(s*.398,4.771,.302-s*.149,.105,.14,.116,b,8)
 smoothOval(s*.225,6.062,.084,.049,.086,.051,b,7)
 smoothOval(s*.096,6.12,.267,.059,.019,.026,0x302622,7)
 rod([.012*s,5.956,.287],[.089*s,5.971,.263],.013,0x312924,4)
 for(let k=0;k<3;k++)smoothOval(0,5.02-k*.196,.405,.027,.029,.024,0x7a6852,6)
 rod([s*.246,5.633,.363],[0,5.08,.425],.03,0x786b5c)
 }
 at(10.494,4.618,-.44,()=>{
 box(0,1.84,0,2.31,3.689,.19,0xa01622);box(0,.23,0,2.83,.28,.94,0x930e19)
 for(let s of [-1,1])diagonal(0,4.31,1.17*s,3.579,.109,.22,.174,0xe7be67,0)
 for(let j=0;j<3;j++)raised(['世纪仲恺','家国情长','1927  —  2027'][j],0,2.83-.619*j,.114,1.976,.411,'#ffe1b3')
 })
 })
 finishBlock()
}
function labWing(){
 at(-6,-209,ang,()=>{
 building(0,-9,47,8.8,7,'lab')
 building(0,-.36,8.5,9.2,7,'lab')
 skin(0,7.98,65,8.8,24.96,milk)
 for(let s of [-1,1])for(let k=0;k<6;k++){
 let x=s*(8.81+k*4.236)
 box(x-2.025*s,12.63,12.712,.41,25.26,.739,milk,23)
 for(let j=0;j<7;j++){
 let y=1.78+j*3.45
 casement(x,y,12.49,3.023,1.799,artistColor([0x37434c,0x6c767d,0x656469,0x494e54]),milk,4)
 for(let t of [-1,1])box(x+1.77*t,y,12.76,.5,3.466,.564,milk,23)
 for(let t of [-1,1])box(x,y+1.291*t,12.761,3.1,.913,.568,milk,23)
 }
 box(x,24.57,12.79,3.793,1.15,.31,0x3f6357)
 for(let t=-7;t<=7;t++)box(x+t*.239,24.57,12.964,.049,1.24,.116,0x7b9888)
 }
 skin(0,12.945,13.59,1.415,27.113,milk)
 for(let j=1;j<7;j++)for(let x of [-5.08,-3.857,-2.28,-1.06,1.06,2.28,3.857,5.08]){
 let y=j*3.446+1.699
 inset(x,y,13.673,.867,1.943,1,0x41454a,0x3c3c37)
 for(let s of [-1,1])box(x+s*.534,y,13.841,.162,2.07,.381,milk,23)
 }
 tri([-6.8,27.09,13.656],[6.8,27.09,13.656],[0,29.2,13.656],milk,23)
 for(let s of [-1,1]){
 diagonal(0,29.15,7.26*s,27.039,14.437,2.66,.777,0x315348,24)
 for(let i=0;i<5;i++)elm(s*(7.711+4.179*i),15.697,.93+sample()*.201,1)
 }
 rod([0,27.28,13.654],[0,27.28,13.779],.59,0x646867,20)
 raised('英 東 樓',0,25.064,13.677,10.347,1.912,'#674e47')
 box(0,14.011,14.187,2.346,19.162,.123,schoolRed,24)
 raised('百年传薪火笃行启新程',0,13.935,14.256,1.46,17.272,'#f8efdb',true)
 inset(0,1.82,13.69,6.11,3.65,4,0x141a19,0x252527)
 box(0,3.881,14.997,8.5,.52,2.996,0xb7ada3,24)
 plank(0,4.16,16.544,8.48,1.32,0x784637,'英東實驗大樓')
 steps(0,13.843,.64,6.11,4,.381)
 for(let s of [-1,1]){
 for(let i=0;i<3;i++)topiary(s*(4.27+2.58*i),.07,22.697,.926)
 for(let i=0;i<3;i++)autoPark(s*(9.56+i*5.88),18.09,.019,[0x373538,0xdedcd3,0x792e26][i])
 }
 })
 finishBlock()
}
function twinPools(){
 at(.233,-171.59,ang,()=>{
 for(let s of [-1,1]){
 let x=s*8.7
 for(let i=0;i<44;i++){
 const pt=(j,h,k)=>{let a=j*TAU/44;return [x+6.897*k*cos(a),h,3.653*k*sin(a)*(1+.36*s*cos(a))]}
 const t=i+1
 quad(pt(i,.07,1),pt(t,.07,1),pt(t,.424,1),pt(i,.424,1),0xa55841,24)
 quad(pt(i,.424,.955),pt(t,.424,.955),pt(t,.424,1),pt(i,.424,1),0xc38769,24,[0,1,0])
 tri([x,.341,0],pt(i,.341,.963),pt(t,.341,.963),0x489ca2,25,[0,1,0])
 }
 for(let i=-2;i<=2;i++)block(x+i*2.67,0,2.69,6.79-abs(i)*1.216)
 if(s<0){
 pole(x,.322,0,1.74,.63,0x89887b,21,1.319,24);laceTree(x,0,11.49,4.28)
 }else for(let j=0;j<24;j++){
 const a=j*2.41,t=j/24
 ball(x+sin(a)*(.52-.26*t),.627+j*.092,.477*cos(j*1.312),.453-.199*t,.48-.12*t,.35,artistColor([0x8b9899,0x9da4a0,0xd4d6cb]),6)
 }
 }
 })
 finishBlock()
}
function academy(){
 let c=0xe4d8bd,cl=0x8d989e
 at(-136.75,-246,PI+.03,()=>{
 skin(0,0,45.89,10.92,20.928,c)
 for(let s of [-1,1])at(0,s*5.488,s>0?0:PI,()=>{
 let base=s>0?0xddd1b8:0xe7dfc6
 for(let i=-4;i<5;i++){
 let x=i*4.934
 for(let j=0;j<6;j++){
 if(!j&&abs(i)<2)continue
 let y=2.11+3.409*j
 for(let k of [-1,1])inset(x+k*1.014,y,.024,1.882,1.868,3,artistColor([0x7f8988,0x57686b,0x65757b,0x697779]),cl,!j)
 box(x,y+1.556,.24,4.873,1.298,.719,base,23)
 box(x,y-1.144,.14,4.827,.42,.456,base,23)
 if(s<0&&j>0&&i%2)cooler(x-1.331,y-.882,.719)
 }
 box(x+2.359,10.726,.204,.476,21.369,.861,c,23)
 }
 for(let x of [-7.347,-2.503,2.503,7.347])box(x,12.62,.575,.39,17.84,.462,0xece2c6,23)
 box(0,2,.554,14.21,4.08,.92,base,23)
 glassEntry(7.48,.454,1.072,3.23)
 for(let k of [-1,1]){
 inset(k*5.71,1.981,1.05,3.179,3.055,3,0x3a4142,graphite)
 box(k*3.859,2.35,1.318,.583,3.86,.61,base,23)
 for(let i=0;i<2;i++)topiary(k*(6.047+i),.354,3.49,.863)
 box(k*6.56,.176,3.36,2.404,.373,1.738,0x9c9a90,24)
 for(let j=0;j<4;j++)bike(k*(9.35+j*1.35),2.245,0x313944)
 }
 box(0,4.337,2.379,14.95,.764,4.06,base,23)
 raised('何香凝艺术设计学院',0,4.383,4.422,9.896,.822,'#21212b',false,'plain','HE XIANGNING COLLEGE OF ART AND DESIGN')
 rod([-5.522,4.372,4.42],[-5.522,4.372,4.50],.325,0xba5147,14)
 for(let x=-5;x<6;x+=2)pole(x,3.927,3.684,.154,.036,0xfffce9,9,.154,6)
 box(0,.236,1.965,11.05,.467,3.93,0x8c8a85,24);steps(0,3.937,.468,10.72,3,.348,0x777474)
 if(s>0){
 box(0,12.83,.904,2.17,16.21,.151,0xa91a37,24)
 raised('世纪仲恺家国情长',0,12.811,1,1.217,13.839,'#fff6df',true)
 for(let i of [-1,1]){turf(i*15.39,5.729,13.94,4.24);for(let k=0;k<4;k++)topiary(i*(10.19+k*3.72),.088,5.65,1.16)}
 }else plank(0,6.21,1.18,7.69,1.09,0x98312d,'何香凝艺术设计学院','#ffebd0','plain')
 })
 for(let s of [-1,1])at(s*22.959,0,s*PI/2,()=>{
 for(let i=0;i<6;i++){
  for(let k of [-2.49,2.49]){inset(k,2+i*3.415,.015,2.27,1.74,3,0x505860,railAl,true);if(i%2)cooler(k+1,1.35+i*3.415,.308)}
 }
 pole(-.42,0,.149,.084,21,0x989083)
 })
 })
 // Circular kerb and radial cap around the existing marble sculpture.
 at(-138,-264,PI+.03,()=>{
 for(let [r,y,h,b] of [[4.472,.045,.135,0xb3afa3],[4.105,.178,.299,0xb9b5ab],[3.99,.473,.052,0x658341]])pole(0,y,0,r,h,b,48,r,24)
 for(let i=0;i<29;i++){
 let a=i*TAU/29
 for(let k=0;k<7;k++)foliage(3.854*sin(a+k*.039),.837+sin(k*3.64)*.058,3.854*cos(a+k*.039),1.191,.775,a,-.55+sin(k)*.5,leafPad[i%3],0xedfbda)
 smoothOval(3.36*sin(a),.646,3.36*cos(a),.811,.383,.798,artistColor([0x6b8a34,0x73923d,0x5f8235]),7,20)
 }
 block(0,0,6.301,6.301)
 })
 finishBlock()
}
function diningHall(){
 at(-182,-242.7,PI/2,()=>{
 const width=29.66
 plot(0,0,width,20)
 box(0,8.716,0,width,8.32,20,0xeaece7,23)
 box(0,12.981,0,width+.967,.375,20.89,0x585c5b,24)
 solid(0,2.365,-6.71,width,4.769,6.65,milk,23)
 for(let s of [-1,1]){
 solid(s*14.59,2.54,3.111,.49,5.25,13.774,s<0?0xb45244:milk,s<0?24:23)
 if(s<0)box(-14.743,7.168,0,.433,11.59,20.241,0xb74e3d,24)
 solid(s*8.625,2.394,9.903,12.246,4.67,.16,0x273a3b,25)
 inset(s*8.61,2.51,10.021,12.139,3.838,7,0x364441,graphite)
 for(let j=0;j<2;j++)inset(s<0?-5.329:11.604,6.798+j*3.709,10.045,s<0?16.865:4.121,2.231,s<0?10:3,0x3c484d,graphite)
 for(let j=0;j<4;j++)at(14.959*s,0,s*PI/2,()=>{
 if(j&&s>0)inset(0,2.6+j*3.31,0,16.5,1.847,9,0x364044,graphite)
 })
 }
 box(0,4.76,0,width,.544,20,0xc2c4bb,23)
 box(0,5.113,10.119,width,.797,.348,milk,23)
 box(-13.71,6.29,10.241,2.22,12.59,.667,0xb4543e,24)
 for(let j=0;j<3;j++)cooler(-13.71,1.447+j*3.764,10.828)
 box(6.063,8.034,10.164,5.731,5.783,.411,milk,23)
 raised('煦苑',6.27,8.11,10.405,2.54,4.88,'#30333d',true)
 raised('北区食堂',4.377,7.176,10.418,.87,3.431,'#258641',true,'plain')
 raised('煦苑食堂',-.12,4.15,10.251,5.53,.795,'#843524')
 shades(0,4.977,10.079,width-.72,1.976)
 box(0,4.037,10.071,5.34,1.195,.202,0xe9dcd7,24)
 for(let i=0;i<3;i++){
 const x=i*1.73+8.66
 box(x,2.215,10.297,1.636,3.227,.036,0x22579a)
 raised(['新鲜牛奶','校园小店','每日鲜选'][i],x,2.976,10.327,1.403,.403,'#fff',false,'plain')
 pole(x,.649,10.351,.563,.419,0x9fcdd2,9,.08)
 }
 box(0,.243,2.93,width,.497,17.692,0x888681,17)
 steps(0,11.769,.49,width,3,.337,0x757370)
 for(let k of [-2,-1,1,2])bike(k*3.573,13.579,0x3d4541)
 for(let j=0;j<4;j++)cooler(-14.96,.733,-.533+j*1.63)
 // Interior view at 02:04. Continuous centre aisle, island, windows and tables.
 box(0,4.42,3.19,28.75,.275,13.653,0x35373a)
 for(let i=-5;i<=5;i++){
 let x=i*2.482
 box(x,4.131,3.28,.103,.362,13.81,graphite)
 for(let z of [-1,3,7])box(x,3.939,z,.142,.063,1.578,0xfff9e8,6)
 }
 for(let s of [-1,1])for(let z of [1.24,7.19]){
 solid(4.517*s,2.326,z,.649,3.74,.663,0xfaf2df,23)
 box(4.517*s,2.461,z,.673,1.57,.702,0x72ae99)
 }
 for(let k=-2;k<=2;k++){
 solid(k*5,1.014,-1.79,4.958,1.076,1.15,0xd8cca9)
 plank(k*5,3.194,-1.169,4.787,.84,k%2?0x2e7060:0xb74732,['广式点心','汤粉面','烧腊饭','小炒','糖水'][k+2],'#fffeeb','plain')
 inset(k*5,2.114,-2.466,4.961,1.144,3,0x654839)
 for(let i=-2;i<3;i++)box(k*5+i*.817,1.58,-1.736,.713,.085,.547,[0xcd8035,0xb66243,0x598042,0xe4bf72,0xf0dfaa][i+2])
 }
 for(let x of [-11.6,-7.71,7.61,11.65])for(let z of [1.516,4.617,7.727]){
 solid(x,1.255,z,2.099,.096,.877,0xe8d8bb)
 for(let a of [-1,1]){
 box(x+a*.696,.866,z,.099,.788,.611,0x747774)
 for(let s of [-1,1]){
 let X=x+a*.58,Z=z+s*.829
 box(X,.937,Z,.511,.082,.496,0x779e86);box(X,1.214,Z+s*.224,.512,.491,.073,0x659582)
 pole(X,.496,Z,.065,.433,graphite)
 }
 }
 }
 for(let j=0;j<2;j++){
 inset(j?-1.944:1.944,2.088,9.684,1.017,3.01,1,0x35474a,railAl)
 block(j?-1.944:1.944,9.684,1.014,.24)
 }
 })
 for(let j=0;j<4;j++)autoPark(-162.772,-239.972-j*3.667,0,[0xf2f2ed,0xadb1ae,0x263239,0xededec][j])
 for(let z of [-234.26,-262.847])laceTree(-161.875,z,10.62,4.42)
 finishBlock()
}
function campusLevel(x,z){
 if(x< -168.22&&x> -186&&abs(z+242.7)<14.89)return .496*clamp((-169.195-x)/1.076,0,1)
 if(abs(x+137)<6&&abs(z+246)<10.47)return .461*clamp(10.472-abs(z+246),0,1)
 if(x>160.81&&x<164&&abs(z+49)<3.96)return .473*clamp((x-160.87)/1.136,0,1)
 return 0
}
function historyMuseum(){
 at(-153,-281,0,()=>{
 skin(0,-.68,18.8,12.439,8.93,0xebeadd)
 const concrete=0x999993
 for(let s of [-1,1]){
 for(let i=0;i<2;i++)for(let k of [2.87,5.48,8.044]){
 if(!i&&k<4)continue
 inset(s*k,i*4.014+2.33,5.582,1.366,2.042,3,0xb0babc,0xe6e4d9)
 for(let j=-2;j<=2;j++)box(s*k,i*4.014+2.33+j*.32,5.734,1.36,.056,.088,milk)
 box(s*k,i*4.014+3.477,5.745,1.89,.106,.33,milk)
 }
 box(s*2.765,1.977,5.63,2.155,2.733,.124,0x354344,24)
 for(let x of [1.424,3.988]){
 solid(x*s,2,7.48,.488,4,.544,concrete,24)
 box(x*s,.441,7.48,.562,.882,.601,0x716d69,24)
 }
 for(let i=0;i<19;i++){
 let u=i*1.071-9.65
 rod([u,8.964,6.26*s-.58],[u,10.94,-.58],.117,0x5d544f,5)
 }
 for(let k=0;k<5;k++){
  const y=8.92+k*.427,z=.38+6.5-k*1.311
  box(0,y,-.68,19.83-k*1.56,.49,z*2,0x645950,24)
 }
 }
 box(0,2.104,5.602,2.214,3.936,.215,0x542f28)
 box(0,1.697,5.756,1.441,3.391,.146,0x140f0f)
 for(let s of [-1,1])box(s*.57,1.708,5.856,.328,3.33,.109,0xdedbd1)
 box(0,6.32,5.612,1.297,2.651,.084,0x453f3b)
 box(0,4.121,6.819,9.396,.347,3.05,concrete,24)
 box(0,4.592,7.892,8.536,.719,.36,concrete,24)
 plank(0,4.592,8.098,5.441,.626,0x394640,'廖仲恺何香凝纪念馆','#e0e1da')
 box(0,5.051,7.897,8.863,.142,.591,0x756f6b,24)
 box(0,.087,6.965,8.483,.184,2.884,0x807d77,24)
 flat(0,.061,11.571,8.947,7.64,0xbfb8ae,17)
 for(let s of [-1,1]){
 turf(s*7.654,10.206,5.917,8.813)
 norfolk(s*6.937,7.5,10.087,3.32)
 topiary(s*5.727,.109,12.458,1.391)
 }
 })
 finishBlock()
}
function historicSchool(){
 for(let x of [-195,-173])building(x,-293,5,20,2,'old')
 building(-184,-305,22,5.54,2,'old')
 at(-184,-282,0,()=>{
 const yellowWall=0xffdfa1,woodTrim=0x6d3032
 plot(0,0,24,5.6)
 for(let s of [-1,1]){
 solid(6.462*s,3.997,0,11.076,8,5.636,yellowWall,23)
 box(s*6.474,1.73,2.851,11.137,3.396,.109,0xf3dfc5,23)
 for(let k=0;k<3;k++){
 let x=(k+1)*3.373*s
 for(let j=0;j<2;j++){
 let y=1.962+j*3.665
 inset(x,y,2.949,1.314,1.853,3,0x453535,woodTrim)
 for(let q of [-1,0,1])box(x,y+.427*q,3.064,1.383,.057,.092,woodTrim)
 }
 for(let t of [-1,1])box(x+t*.815,4.298,2.939,1.254,.359,.122,0xf9ebc7)
 }
 for(let k=0;k<4;k++){
 let x=s*(1.651+k*3.379)
 box(x,3.608,2.979,.384,7.376,.287,0xbb7058,4)
 for(let y of [.177,3.033,3.747,7.369])box(x,y,3.04,.563,.111,.401,0xdeceb0,24)
 }
 for(let j=-35;j<=35;j++)rod([j*.352,7.81,s*3.631],[j*.352,9.198,0],.087,0x63554a,5)
 for(let k=0;k<9;k++)box(0,7.754+k*.161,s*(3.379-k*.399),25,.282,.494,0x4a443e)
 }
 box(0,5.696,0,2.715,4.608,5.625,yellowWall,23)
 box(0,3.719,2.966,24.11,.169,.518,0xf6e8c9,23)
 inset(0,5.609,2.889,1.346,1.921,3,0x373435,woodTrim)
 for(let s of [-1,1]){box(s*.824,1.7,2.854,.15,3.41,.22,woodTrim);block(s*.824,2.854,.152,.214)}
 plank(0,2.981,3.151,1.891,.593,0x3e2519,'乐 干 楼','#f4d078')
 box(0,3.171,2.831,1.75,.738,.219,woodTrim);flat(0,.074,0,1.756,6.07,0x8f887a)
 for(let s of [-1,1]){
 turf(s*7.1,8.43,10.841,9.278)
 topiary(s*2.844,.09,8.7,.861)
 for(let x of [4.962,9.217]){
 for(let k of [-1,1])box(s*x+k, .482,4.096,.064,.968,.57,0x656759)
 for(let j=0;j<8;j++)box(s*x,.524+.082*j,3.897,2.512,.054,.052,0xadb3b0,24)
 box(s*x,.49,4.173,2.54,.102,.559,0xbdc2b9,24)
 }
 campusLantern(2.68*s,6.159)
 }
 flat(0,.062,10.843,3.287,15.059,0xb1ada4,17)
 elm(-9.024,9.15,1.624)
 for(let i=0;i<7;i++)rod([-9+sin(i*3)*.8,.086,9+cos(i*3)*.79],[-9.129,3.629,9.073],.201,0x5e554a,7,.069,10)
 })
 finishBlock()
}
function memorialStone(){
 at(-150.52,-307.38,PI/2,()=>{
 let c=0xd3d1c5
 turf(0,0,16.5,16.7);flat(0,.082,4.54,3.52,16.252,0xc3c0b7,17)
 box(0,.095,0,6.34,.163,6.17,0xb5b3aa,24)
 solid(0,1,0,1.19,1.875,1.19,0x9f9587,24)
 for(let i=0;i<3;i++){
 box(0,.239+i*.122,0,3.28-.58*i,.132,3.28-.58*i,c,24)
 box(0,1.745+i*.113,0,1.34+i*.13,.128,1.34+i*.13,0xb6b3a6,24)
 }
 for(let j=0;j<4;j++)at(0,0,PI*j/2,()=>quad([-.627,1.996,.627],[.627,1.996,.627],[.337,5.127,.337],[-.337,5.127,.337],c,24,[0,0,1]))
 box(0,5.137,0,.681,.119,.681,c,24)
 raised('廖仲恺先生纪念碑',0,3.608,.638,.264,2.541,'#49433e',true)
 for(let i=0;i<4;i++)at(0,0,i*PI/2,()=>{
 pole(1.82,.11,1.82,.127,1.061,0x85847f,9)
 for(let j=-7;j<7;j++)rod([j*.26,.56+.009*j*j,1.82],[(j+1)*.26,.56+.009*(j+1)**2,1.82],.027,0x48433e,5)
 })
 for(let i=-2;i<=2;i++)norfolk(i*3.17,-4.85,7.741+sin(i*7.19),2.673)
 for(let s of [-1,1]){topiary(s*4.953,.078,1.872,1.462);topiary(s*6.342,.074,-.716,.898)}
 })
 finishBlock()
}
function galleries(){
 at(-85,-222.678,0,()=>{
 skin(0,-.64,54.3,8.81,22.776,0xcebdaf)
 for(let j=0;j<7;j++){
 let y=j*3.228
 for(let k=-6;k<=6;k++){
  let x=k*4.098
  inset(x,y+1.726,3.794,3.25,2.33,4,0x3a4040,0x595854,!j)
  box(x-2.006,y+1.64,4.63,.174,3.256,1.94,0xd1beb6,23)
  if(j){
   for(let q=-2;q<=2;q++)box(x+q*.691,y+1.228,5.512,.038,.489,.062,0xa7a29c)
   if((k*3+j*5)%7!==0)for(let q=-1;q<2;q++)foliage(x+q*1.177,y+1.267,5.861,1.715,1.02+sample(),0,.08,leafPad[(k+6+j)%3])
  }
 }
 box(0,y+.147,4.859,54.83,.32,2.301,0xdfccc3,23)
 if(j){
 box(0,y+.693,5.554,54.281,.768,.347,0xbf9b8f,23)
 box(0,y+1.481,5.567,54.44,.059,.102,0x938986)
 }
 }
 box(0,22.821,4.856,55.07,.32,2.992,0xb8b5ae,24)
 solid(23.479,11.791,6.377,3.217,23.781,3.65,0xe2e2dc,23)
 for(let j=0;j<7;j++)inset(23.479,j*3.247+1.747,8.209,2.096,1.928,2,0x465960)
 shades(18.767,3.017,5.724,5.625,2.397)
 for(let k=0;k<4;k++)solid(16.527+k*1.438,.496,7.308,.326,1.007,1.213,0x88958e,24)
 plank(18.746,2.521,6.082,4.68,.696,0x1e6263,'北区学生宿舍','#fff','plain')
 })
 finishBlock()
}
