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
function stream(){
 laneBank(water,16,0xe9d5af,.013,2);laneBank(water,13.5,0x558f88,.025,10)
 along(water,(x,z,X,Z,L,a)=>{
 let sZ=(z+Z)*.5,atStart=crossings.some(p=>p[1]===z)?6:0,atEnd=crossings.some(p=>p[1]===Z)?6:0
 let len=L-atStart-atEnd
 at((x+X)/2,(z+Z)/2,a,()=>{
 let center=(atEnd-atStart)/2
 block(0,center,27.7,len)
 for(let s of [-1,1]){
 box(s*13.8,.136,center,.58,.28,len,0xc9b997)
 for(let h of [.55,1.04])box(s*13.8,h,center,.095,.086,len,0x7a6450)
 for(let j=atStart;j<=L-atEnd;j+=4.4)box(s*13.8,.55,j-L/2,.18,1.15,.18,0xb7a486)
 }
 });finishBlock()
 })
 for(let [name,z] of crossings){
 let x=riverX(z)
 path([[x-28,z],[x,z],[x+28,z]],10)
 for(let s of [-1,1]){
 let p=z+5.32*s
 solid(x,.154,p,36,.32,.5,0xb1ac9d)
 box(x,1.17,p,36,.171,.36,0xefe1cc)
 for(let i=-18;i<=18;i+=2){
 box(x+i,.68,p,.35,1.32,.33,0xe7dbca);box(x+i,1.34,p,.45,.11,.46,white)
 if(i<18)box(x+i+1,.67,p,1.7,.45,.12,0x9a7363)
 }
 for(let d of [-1,1]){
 solid(x+d*18,.8,p,1.22,1.61,.91,0x9b5c50);box(x+d*18,1.64,p,1.34,.16,1.04,stone)
 wallSign(x+18.625*d,.98,p,1.01,.47,name,'#954639','#ffecb0',d*PI/2)
 }
 panel(x,.8,p-.35*s,4,1.05,sign(name,'#955447','#fff1bc',284,82,'kai'),s===1?PI:0)
 }
 finishBlock()
 }
}
function streets(){
 // Keep intersections as shared vertices for both the 3D roads and route finder.
 path(spine,10);path(rightBank,6.5);path(east,9)
 path([[0,-22],[0,0],[0,18]],15)
 for(let s of [-1,1]){
 path([[0,18],[s*12,37],[s*12,63],[s*12,86],[s*29,121],[s*29,154],[s*29,182],[s*29,238],[s*29,263],[0,263]],10)
 path([[s*29,121],[s*29,93],[s*29,63],[s*29,37],[s*12,37]],4,true)
 }
 path([[-29,121],[-115,121],[-133,196],[-130,263],[-119,354],[-103,443],[-89,514],[-38,569],[18,617],[63,674],[78,730]],10)
 path([[-130,263],[-78,263],[-29,263]],8)
 path([[29,182],[71,182],[89,263],[105,365],[105,469]],9)
 path([[29,263],[89,263]],7)
 path([[-29,263],[-50,281],[-50,309],[-50,352],[-29,354],[-29,394],[-29,443],[-21,503],[-18,541],[-38,569]],9)
 path([[-21,503],[36,503],[105,469]],10)
 path([[-103,443],[-29,443],[36,443],[105,469]],6)
 path([[-119,354],[-29,354]],5,true)
 path([[18,617],[100,598],[184,638]],9)
 path([[78,730],[122,730],[199,730]],8)
 path([[116,850],[160,850],[206,850]],7)
 path([[143,1020],[185,1020],[221,1020],[244,1020]],10.4)
 path([[183,1280],[224,1280],[269,1280]],5,true)
 path([[268,1510],[320,1510],[354,1510],[400,1510]],10)
 path([[350,1860],[410,1860],[464,1860]],7)
 path([[22,730],[-62,730],[-160,730],[-251,718],[-334,690],[-419,682],[-490,671]],9.8)
 path([[60,850],[-24,850],[-100,838],[-201,827],[-241,775],[-251,718]],7)
 path([[-62,730],[-64,780],[-60,825],[-100,838]],5,true)
 path([[-160,730],[-160,668],[-168,651],[-242,646],[-285,643],[-399,630],[-490,671]],7)
 path([[-334,690],[-333,811],[-201,827]],6)
 path([[-62,730],[-62,647],[-160,668]],5)
 path([[87,1020],[20,1020],[12,956],[-24,850]],6.5)
 path([[96,1122],[-25,1122],[-44,1210],[-29,1280],[-30,1385],[4,1510],[59,1590],[175,1607],[246,1607]],7)
 path([[127,1280],[54,1280],[-29,1280]],5.4,true)
 path([[212,1510],[159,1510]],6.2)
 path([[279,1729],[176,1729],[61,1729],[-27,1729]],8.4)
 path([[294,1860],[271,1860],[242,1938],[100,1940],[88,1897],[97,1781],[176,1729]],6)
 path([[397,1607],[375,1615]],4,true)
 path([[464,1860],[446,1930],[350,1940]],5)
 // Central plaza, paved promenades and the left irrigation canal.
 flat(0,.008,141,82,116,0xdacbbc,2)
 flat(-7,.008,251,211,38,0xe2d3c0,2)
 flat(9,.015,274,100,48,0xd8d4cb,2)
 flat(0,.006,10,88,66,0xdacebc,2)
 for(let s of [-1,1]){
 flat(s*7.8,.015,100,4,45,0xf0d3af,2)
 flat(s*12,.012,42,19,45,0xdacdba,2)
 }
 for(let [a,b] of [[-137,-32],[-26,-19],[-5,5],[19,26],[32,92]]){
 flat((a+b)/2,.034,63,b-a,9,0x519e9a,10);block((a+b)/2,63,b-a,9)
 for(let s of [-1,1])box((a+b)/2,.28,63+4.5*s,b-a,.56,.31,putty)
 }
 finishBlock();stream()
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
 for(let i=0;i<6;i++)box(s*(32+i*3),1.3,0,2.98,2.6,.51,0xcdbea2)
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
 rock(0,39,5.6,'注重实践　扶助农工',0xd99842,'#8d3520')
 for(let s of [-1,1]){
 for(let z of [8,19,31,46,56,78,93]){
 at(19*s,z,0,()=>elm(0,0,.85,1))
 }
 for(let z of [6,17,28,45,53])hedge(s*20,z,2.1,6)
 pot(15*s,-4,6,1.4,0xe94747);pot(22*s,-6,6,1.4,0xff669d);pot(6*s,34,3,.9);pot(16*s,3,4,.9,0xee482f)
 for(let j=0;j<6;j++)streetLamp(s*17.8,9+15.7*j)
 finishBlock()
 }
 for(let [x,z,txt] of [[244,1020,'东一门'],[400,1510,'东二门']]){
 at(x-5,z,PI/2,()=>{
 for(let s of [-1,1])solid(s*6.83,2.25,0,1.38,4.5,1.52,sand)
 box(0,4.78,0,16,1.09,2.3,china);tiles(0,5.35,0,16.52,3.12,.81)
 for(let s of [-1,1])panel(0,4.78,s*1.16,10,.97,sign('仲恺农业工程学院 · '+txt,null,'#ac3021',556,62,'kai'),s>0?0:PI)
 });finishBlock()
 }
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
function libraryBY(){
 let tone=0xf7f9f6
 at(0,314,PI,()=>{
 solid(0,15,0,85,30,36,0xe0e8e6)
 mapPoly(0,0,85,36,'#76a0a8')
 box(0,30.45,0,87,1.41,37,tone)
 box(0,31.84,-3,64,1.75,21,0x67828a)
 box(0,32.86,-3,67,.53,23,tone)
 for(let s of [-1,1])at(0,0,s>0?0:PI,()=>{
 for(let j=0;j<16;j++){
 let x=(j-7.5)*5.25,curve=.00195*x*x
 at(x,18+curve,-.0039*x,()=>{
 box(0,18,0,5.46,23,.62,0x253c50,5)
 for(let k=0;k<=6;k++)box(0,6.12+k*3.77,1.12,5.44,.39,2.96,tone)
 for(let k=0;k<2;k++)box(-2.6+k*2.625,17.58,1,1.01,22.81,2.8,tone)
 box(0,29.82,1.12,5.46,1.84,3.1,tone)
 box(0,5.88,1,5.46,1,3.2,tone)
 })
 }
 glazed(0,2.8,18.19,80,5.54,44)
 for(let i=-7;i<=7;i++)pole(i*5.52,0,20.7,.48,5.88,tone)
 for(let i of [-1,1])box(i*42.37,18.29,19.6,1.37,25,8.8,tone)
 })
 for(let s of [-1,1])for(let j=0;j<6;j++)box(s*42.6,8+j*3.74,0,.25,2.4,34,0x355669,5)
 for(let i=0;i<10;i++)box(0,.12+i*.175,25.82-i*.59,47,.22,.66,tone)
 block(0,22,47,8)
 letters(0,4.4,21.65,'图 书 馆',1.21,'#ffebac')
 for(let s of [-1,1]){
 flat(s*31,.044,29,12,12,0x5ea9a5,10)
 block(s*31,29,12,12)
 for(let i=0;i<6;i++)pole(s*(26.8+i*1.62),.08,29,.065,1.5+sin(i)*.45,0xd4f3fb,5,.021,6)
 }
 });rock(9,276,4.3,'图书馆',0x908a7d,'#ffdb81');finishBlock()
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
 else wallSign(0,4.66,front+2.99,signW,1.34,title,home?'#8a4333':'#145b59','#fff4da')
 if(!home&&!dine){
 for(let [i,ch] of [...title].entries())letters(w/2-1.68,min(h-2,6.2+title.length*1.35)-i*1.35,front+.72,ch,1.15,'#173958')
 }
 for(let s of [-1,1])box(s*(signW/2+.9),2.1,front+2.27,.23,4.3,.26,0xe3daae)
 block(0,front+.63,signW+1.7,1.43)
 }
 });finishBlock()
}

function groundsBY(){
 mainGate();libraryBY();monument(0,142,'廖仲恺')
 hall(-79,214,74,32,6,'德新楼',PI,'admin')
 hall(-86,296,52,24,5,'管理学院 · 经贸学院',PI)
 hall(-83,332,52,18,6,'教学楼①',0)
 hall(-73,381,59,21,6,'自动化学院')
 hall(-68,417,52,23,6,'机电工程学院')
 hall(26,378,76,23,6,'轻工食品学院',PI)
 hall(29,417,69,21,6,'数学与数据科学学院')
 for(let s of [-1,1]){
 for(let i=0;i<6;i++)at(19*s,117+i*10.6,0,()=>{hedge(0,0,3,6);flowers(0,1.15,0,3,5,13,0xde3950)})
 for(let z=185;z<250;z+=13)elm(s*18,z,1,1)
 finishBlock()
 }
 // The dormitories curve along the outer (west) bank.
 for(let [x,z,id,rot] of [[-39,818,7,.23],[-89,802,8,.23],[-140,799,9,.09],[-36,766,10,.19],[-109,763,11,.08],[-170,761,12,0],[-93,698,13,0],[-133,698,14,0],[-188,697,15,-.09],[-110,632,19,-.1],[-210,672,20,-.01],[-213,617,21,-.07],[-155,620,22,-.06]]){
 let tall=id>=19
 hall(x,z,tall?55:36,17,tall?12:6,id+' 栋',rot,'dorm')
 if(id===19)wallSign(x-1,3.2,z+10.1,9,1.23,'鸣 蝉 居','#914931','#ffe6a9',rot)
 }
 hall(144,697,58,25,3,'青葵园',-.04,'dine')
 for(let i=0;i<3;i++)hall(142+i*6,761+i*32,58,17,7,(16+i)+' 栋',.12,'dorm')
 monument(112,648,'何香凝',-.22)
 hall(186,1056,56,30,3,'甘萄园',PI+.105,'dine')
 for(let [id,z] of [[6,1101],[5,1144],[4,1188],[3,1230],[2,1322],[1,1367],[23,1448]]){
 let x=riverX(z)+65
 hall(x,z,60,21,id===23?13:6,id+' 栋',.25,'dorm')
 if(id===2||id===4)at(x,z,.25,()=>wallSign(14,3.77,11.29,10,1.28,id===2?'校 园 超 市':'快 递 站','#19534c','#fff9ba'))
 }
 for(let [z,name] of [[1165,'何鸿燊实验楼 B 栋'],[1231,'何鸿燊实验楼 A 栋'],[1317,'曾宪梓楼'],[1373,'杨钊杨勋楼'],[1426,'刘宇新楼'],[1481,'教学楼②']]){
 let x=riverX(z)-94
 hall(x,z,z>1400?79:68,z>1400?29:24,z===1481?8:6,name,z>1400?.345:.23,'lab')
 }
 hall(134,1544,55,27,3,'小礼堂',.38,'lab')
 hall(12,1659,57,30,5,'城乡建设学院实训楼',.18,'lab')
 hall(356,1899,39,28,7,'生命科学大楼 A 座',PI,'lab')
 hall(406,1828,57,25,7,'生命科学大楼 B 座',.16,'lab')
 hall(394,1784,61,23,6,'园艺园林学院',.22,'lab')
 hall(501,1845,20,69,6,'动物科技学院',-PI/2,'lab')
 hall(-293,769,55,31,4,'霍英东文化活动中心',.08,'lab')
 field(-390,742,90,88,0xd7c6ab)
 at(-392,747,0,()=>{
 pole(0,0,0,37,16,0xd3cbad,32);pole(0,15.5,0,38,1.6,0x773838,40)
 pole(0,16,0,38,6,0xbd6755,36,22)
 for(let i=0;i<24;i++)at(0,0,i*PI/12,()=>box(0,8.36,36.8,8.25,11,.5,0x446a7c,5))
 for(let a of [0,PI])wallSign(0,7,37.7*cos(a),17,2.5,'霍英东体育馆','#713e32','#ffedbf',a)
 for(let j=0;j<4;j++)block(0,0,68,42,j*PI/4)
 plot(0,0,65,65)
 });finishBlock()
 trackBY(-412,629,1,.06,.77)
 trackBY(337,1612,0,.33,.96)
 for(let [x,z,a] of [[42,979,.14],[165,931,.09],[197,1278,.24],[413,1710,.29]]){
 if(z!==1278)for(let i=-1;i<=1;i++)court(x+16*i,z-i*16*a,a)
 }
}
function trackBY(x,z,id,a,s){
 at(x,z,a,()=>{
 let r=45*s,h=42*s
 mapPoly(0,0,2*r,2*(h+r),'#d7876b');mapPoly(0,0,2*r-17,2*(h+r)-20,'#6aaf80')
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
function gardenBY(){
 field(182,1846,140,144,0xad814d)
 mapPoly(182,1846,140,144,'#ceaa72')
 for(let row=0;row<16;row++){
 let z=1781+row*8.26
 for(let q=0;q<3;q++){
 let x=135+q*47
 flat(x,.017,z,44,6.6,pick([0x96ac56,0x789345,0x81ad53]),7)
 for(let k=-1;k<=1;k++)box(x,.28,z+k*1.93,43.5,.54,1.27,pick([0x7f9c3f,0x56a53d,0xbbbc43]))
 }
 }finishBlock()
 for(let x of [139,201]){
 solid(x,2.4,1966,49,4.8,22,0xb2d1cd,5);plot(x,1966,49,22)
 tiles(x,4.9,1966,50,23,2.7,0xb2cbca)
 for(let i=-6;i<7;i++)box(x+i*3.89,2.5,1954.9,.14,5,.19,white)
 }
 pole(13,.001,1799,55,.022,0x519597,56,55,10);block(13,1799,85,85)
 mapPoly(13,1799,90,85,'#6fb1c4')
 rock(165,1763,3,'农场');rock(86,1756,3,'双清湖')
 for(let i=0;i<50;i++){
 let x=131+range(-24,24),z=1654+range(-17,17)
 pole(x,0,z,.089,7,0x68803e,4)
 ball(x,6.2,z,1.31,1.95,1.57,0x689845,5)
 }
 rock(135,1705,2.3,'竹园')
 finishBlock()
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
 for(let [pts,w,lite] of paths2){
 along(pts,(x,z,X,Z,len,a)=>{
 if(len<38||z<98||lite&&len<79)return
 let u=(X-x)/len,v=(Z-z)/len
 for(let s of [-1,1])for(let j=11,b=0;j<len-9;j+=lite?19:13,b++){
 let offset=w/2+2.36
 let p=x+u*j+s*v*offset,q=z+v*j-s*u*offset
 if(!free(p,q)||paths2.some(([L,W])=>L.some(([a,b],i)=>i>0&&distLine(p,q,a,b,...L[i-1])<W*.5+1.2)))continue
 if(b%5===2&&s===1)streetLamp(p,q)
 else if(s===1&&j===11&&len>75&&z<780)elm(p,q,.86,1)
 else leafTree(p,q,range(.79,1.31),b%6===2&&z<1050)
 }
 finishBlock()
 })
 }
 for(let [x,z,a,b,count] of [[56,137,22,44,17],[-62,144,30,32,14],[54,537,21,39,17],[-43,539,18,15,12],[158,580,19,31,13],[9,703,7,10,5],[10,1366,16,33,10],[-12,1190,12,16,7],[251,1772,8,28,12]]){
 for(let j=0;j<count;j++){
 let X=x+range(-a,a),Z=z+range(-b,b)
 if(free(X,Z)&&!paths2.some(([L,W])=>L.some(([m,n],i)=>i&&distLine(X,Z,m,n,...L[i-1])<W/2+2)))leafTree(X,Z,range(.88,1.4),j%3===2)
 }
 finishBlock()
 }
 for(let sign of [
 [17,24,['↑　图书馆','德新楼　→','校训石　←'],PI],
 [-23,255,['教学楼①　→','图书馆　←','↑　校友桥'],PI],
 [42,497,['→　校友桥','↑　香凝路','东一门　←'],PI],
 [71,720,['→　鸣蝉居','青葵园　←','↑　乐昌桥'],PI],
 [150,1013,['↑　甘萄园','东一门　←','乐昌桥　→'],PI],
 [95,1030,['↑　教学楼②','澳门桥　↑','乐昌桥　←'],PI],
 [218,1499,['中山桥　←','↑　农场','教学楼②　→'],PI],
 [275,1520,['↑　田径场','东二门　←','中山桥　→'],PI],
 [238,1722,['↑　南海桥','农场　→','双清湖　→'],PI]
 ])board(...sign)
 for(let [x,z,a] of [[-19,128,PI/2],[21,131,-PI/2],[-18,253,PI/2],[84,811,-PI/2],[136,1250,PI/2],[270,1701,PI/2],[-39,351,0],[215,1049,0]])at(x,z,a,()=>bench(0,0))
 finishBlock()
 along([...campus,campus[0]],(x,z,X,Z,L,ang)=>{
 at((x+X)/2,(z+Z)/2,ang,()=>{
 if(z!==-34||Z!==-34){
 box(0,.5,0,.44,1,L+.2,0xb4ab92)
 box(0,1.04,0,.54,.13,L+.21,0x778578)
 }
 });finishBlock()
 })
 // forest ridges flanking the long river valley
 for(let j=-2;j<=19;j++){
 let z=j*115
 for(let x of [z<930?-660:z<1560?-180:-198,z<720?308:z<1400?402:645]){
 for(let i=0;i<4;i++)ball(x+range(-35,35),-25,z+range(-70,70),range(98,143),range(71,149),range(108,203),pick([0x447659,0x527952,0x366948,0x4c7850]),10)
 finishBlock()
 }
 }
 for(let j=-2;j<6;j++)ball(-286,-15,j*86,119,136,158,0x426d46,8)
 for(let s of [-1,1])for(let z of [4,29,46,80,115])elm(37*s,z,.9,z===80?2:0)
 finishBlock()
}
function world(){
 flat(0,-.12,925,5200,5200,0x819960,7)
 flat(0,0,940,1780,2630,0x88ae5c,7);finishBlock()
 streets();groundsBY();gardenBY();landscape();makeStations();makePlaces();finishBlock()
 remapBounds()
 console.info('BY mesh',idx/36,'triangles',ay+ah,'labels',walls.length,'walls',chunks.length,'chunks')
 upload();staticMesh=mesh();dynMesh=mesh(true);verts=new Float32Array(600000);bake()
}

const bikeNames=['步行','单车','电动车'],bikePaint=[0,0xffb625,0x0aab9a]
