function ying(){labWing();twinPools()}
function artSchool(){
 academy()
 // Stationary white marble memorial, on the north side of the building.
 at(-138,-264,PI+.03,()=>{
 const m=0xfffdf1,d=0xeee9d9,shade=0xd2cfc2
 solid(0,.344,0,4.01,.65,3.86,0xaea499)
 box(0,.4,0,4.22,.17,3.73,0xe4dccc)
 box(0,.62,0,3.36,.32,2.78,0x93887e)
 box(0,1.43,0,3.04,1.43,2.47,0x786053,24)
 box(0,2.19,0,3.35,.19,2.74,0xcbbca9)
 panel(0,1.43,1.25,2.85,.66,sign('伟大革命者何香凝先生像',null,'#ffe2a3',480,82,'kai'))
 box(0,2.73,-.35,1.54,.95,1.33,d)
 box(0,3.34,-.83,1.43,1.86,.37,d)
 for(let s of [-1,1]){
 box(.75*s,2.98,-.24,.23,1.19,1.25,d)
 box(.75*s,3.6,-.21,.27,.135,1.38,m)
 }
 rod([0,3.16,-.14],[0,4.22,-.26],.63,m,13,.537)
 smoothOval(0,4.24,-.25,.67,.318,.43,m,14)
 pole(0,4.36,-.22,.195,.39,d,12)
 smoothOval(0,4.91,-.235,.376,.477,.383,m,14)
 smoothOval(0,5.04,-.34,.4,.42,.371,d,15)
 smoothOval(0,4.92,-.689,.22,.231,.2,d,12)
 smoothOval(0,4.9,.104,.065,.1,.083,m,8)
 for(let s of [-1,1]){
  smoothOval(.156*s,4.951,.119,.074,.039,.043,d,9)
  smoothOval(.147*s,4.99,.117,.103,.021,.039,d,9)
  smoothOval(.352*s,4.889,-.205,.043,.102,.062,d,8)
  rod([.012*s,4.778,.116],[.092*s,4.789,.101],.013,shade,6)
 }
 for(let i=0;i<5;i++)smoothOval(0,3.34+i*.17,.41-i*.011,.039,.034,.029,d,7)
 for(let s of [-1,1]){
 rod([s*.495,4.271,-.24],[s*.681,3.719,-.053],.215,m,10,.176)
 rod([s*.681,3.76,-.057],[s*.234,3.566,.351],.164,m,10,.122)
 smoothOval(.141*s,3.554,.389,.189,.104,.144,d,10)
 rod([s*.31,3.192,-.186],[s*.322,3.206,.58],.335,m,10,.319)
 rod([s*.322,3.236,.575],[s*.35,2.44,.774],.293,m,12,.32)
 smoothOval(.35*s,2.38,.904,.216,.149,.372,d,12)
 rod([s*.185,4.449,.03],[0,4.26,.17],.025,shade,6)
 }
 for(let j=-2;j<=2;j++)rod([j*.235,3.214,.775-abs(j)*.026],[j*.257,2.48,1.032-abs(j)*.034],.118,d,8,.142)
 for(let s of [-1,1])for(let j=-3;j<=3;j++){
 let x=1.98*s,z=j*.417
 smoothOval(x,.68,z,.43,.318,.46,j%2?0x507944:0x365b39,7)
 for(let i=0;i<3;i++)smoothOval(x+.147*cos(i*2),.928,z+.136*sin(i*2),.096,.088,.091,i===2?0xffcc61:0xdb5250,6)
 }
 })
 finishBlock()
}
function sculpture(x,z){
 let c=0x4b4740
 solid(x,.19,z,3.51,.38,3.51,0xcdbda2);box(x,1.27,z,1.65,2.27,1.61,0x985c4c)
 panel(x,1.22,z+.818,1.42,.53,sign('廖仲恺','#914837','#ffdfa2',183,72,'kai'))
 pole(x,2.4,z,.49,1.85,c,9,.57);ball(x,4.61,z,.41,.51,.422,c,9)
 for(let s of [-1,1])rod([x+s*.49,4.12,z],[x+s*.56,3.01,z+.16],.157,c)
}
function gate(){stoneGate()}
function crossing(){
 flat(0,.004,0,770,22.14,0x515962,3)
 for(let s of [-1,1]){
 flat(0,.035,4.73*s,760,.115,W)
 for(let i=-48;i<49;i++)flat(i*5,.033,7.81*s,2.67,.124,W)
 for(let z of [1.1,5.09,10.74])flat(0,.031,s*z,760,.135,W)
 box(0,.29,0,740,.61,.73,0xc4b8a3)
 box(0,.27,s*4.78,740,.54,.33,0xbab6ae)
 for(let j=-80;j<82;j++)box(j*3,.725,4.78*s,.069,.49,.11,W)
 box(0,.91,4.78*s,726,.12,.108,W)
 flat(69,.033,s*14.6,237,7.02,0xc3bbb1,9)
 box(69,.088,s*11.04,237,.18,.2,0xd1c8ba)
 for(let i=0;i<4;i++)flat(67,.049,s*(16.07+i*.085),234,.044,0xe4b957)
 // Stairs turn onto the bridge from the east on both curbs.
 box(0,5.61,12*s,3.31,.38,3.54,putty)
 box(9.65,2.76,12*s,1.3,.32,3.32,putty)
 for(let i=0;i<34;i++){
 let u=floor(i/17),x=17.65-u*8.65-(i%17+.5)*7.35/17,h=2.9*(i+1)/17
 box(x,h/2,s*12,.438,h,3.28,0x7e8d78)
 box(x,h-.087,s*12,.441,.171,3.29,0xb0aa9c)
 box(x+.185,h-.02,s*12,.061,.041,3.31,0xe6d7ad)
 }
 pole(0,0,s*11.69,.52,5.69,putty)
 for(let k of [-1,1]){
 let z=12*s+1.566*k
 for(let [x,X,y,Y] of [[1.65,9,5.8,2.9],[9,10.3,2.9,2.9],[10.3,17.65,2.9,0],...(s===k?[[-1.64,1.65,5.8,5.8]]:[])]){
 rod([x,y+1.14,z],[X,Y+1.14,z],.073,0x77b7bf)
 rod([x,y+.16,z],[X,Y+.16,z],.058,0x8bada6)
 let n=Math.ceil((X-x)/.246)
 for(let j=0;j<n;j++)pole(x+j*(X-x)/n,y+j*(Y-y)/n+.07,z,j%6?.022:.05,1.067,0x527d86,4)
 for(let j=0;j<X-x;j+=1.22){
 let h=y+j/(X-x)*(Y-y)
 box(x+j,h+.72,z+k*.23,1.13,.428,.43,0x79634b)
 flowers(x+j,h+1.023,z+k*.227,1.25,.681,12,0xcf3a89)
 }
 }
 }
 }
 box(0,5.5,0,3.31,.59,20.61,putty);flat(0,5.811,0,3.3,20.48,0xc6bbae,9)
 for(let s of [-1,1]){
 let x=s*1.57
 box(x,5.85,0,.14,.198,20.6,W)
 for(let y of [6,6.89])box(x,y,s<0?0:0,.093,.102,s<0?27.1:20.9,0x80b8bf)
 for(let j=0;j<(s<0?119:91);j++)pole(x,5.83,(s<0?-13.59:-10.38)+j*.229,.026,1.066,0x658a8c,4)
 for(let z=-9.8;z<10.5;z+=1.21){
 box(s*1.85,6.485,z,.54,.413,1.17,0x736656)
 flowers(s*1.88,6.833,z,.689,1.29,18,0xd43a87)
 for(let j=0;j<4;j++)petals(s,z)
 }
 }
 pole(-1.51,5.78,0,.076,4.2,metal);box(-1.51,9.95,0,1.55,.12,.18,metal)
 finishBlock()
}
function shops(){
 let names=['图文快印','桂林米粉','凉茶铺','早餐店','糖水铺','便利店','水果店','面包房','肠粉店']
 for(let s of [-1,1]){
 let end=s<0?23:13
 for(let i=0;i<10;i++){
 let w=8.7,x=end-4.36-i*w,z=18.82*s
 building(x,26*s,8.65,14,3+i%4,'housing',s>0?PI:0)
 at(x,z,s>0?PI:0,()=>{
 let tone=['#0e7659','#95402b','#9b3725','#116789','#824831'][i%5]
 box(0,1.59,0,8.4,3.24,.28,0x304554,5)
 for(let j=-3;j<=3;j++)box(j*1.16,1.56,.18,.049,3.12,.08,putty)
 panel(0,3.53,.19,8.53,1.216,sign(names[(i+(s>0?5:0))%9],tone,'#fffad9',324,61))
 box(0,2.874,.683,8.52,.14,1.54,i%2?0xbd4933:0x53716d)
 })
 }
 for(let x of (s<0?[27,37,73,88]:[27,42,79,94]))elm(x,17.14*s,.81)
 }
 // Keep both gate approaches clear of trunks.
 finishBlock()
}
function southCampus(){
 for(let x of [35,54,78,97]){
 court(x,41)
 grounds.push([polyrect(x,41,18.7,31),'#74ac9e'])
 }
 for(let x of [116,134]){
 flat(x,.05,41,17,33,0x5b9382)
 flat(x,.065,41,11.2,24.3,0x417f9d)
 for(let j of [-1,1]){
 flat(x+j*5.6,.074,41,.099,24.35,W);flat(x,.074,41+j*12.1,11.3,.099,W)
 flat(x,.08,41+j*6.44,10.9,.082,W)
 }
 box(x,.99,41,12.71,.085,.066,white);block(x,41,12.6,.09)
 for(let j=0;j<7;j++)box(x,.127+j*.12,41,12,.031,.022,metal)
 grounds.push([polyrect(x,41,17,33),'#80acba'])
 }
 for(let [x,X] of [[24,64],[68,144]]){
 guard([[x,59],[x,23],[X,23],[X,59]],3.31)
 for(let a=x;a<X-6;a+=10)elm(a+1,20.5,.7)
 }
 for(let x of [25,58,77,91,110,129,147,170])elm(x,59.5,.75)
 finishBlock()
 road([[66,18],[66,61],[72,68],[74,79],[73,124],[75,142]],6)
 road([[17,66],[64,66],[82,67],[146,67],[196,68]],7)
 road([[153,19],[152,66],[138,76],[137,120]],5)
 road([[21,70],[20,138],[73,141],[130,141],[135,123]],5.5)
 road([[40,113],[73,114],[124,114],[137,107],[195,106]],4.2,true)
 road([[108,68],[110,112]],4,true)
 field(47,107,37,38);field(105,91,53,35)
 field(54,76,53,12,0xd7c6ab)
 building(46,85,46,12,13,'dorm',PI)
 building(29,107.5,12,34,13,'dorm',PI*.5)
 building(46,130,46,12,13,'dorm',0,{num:'D'})
 for(let i=0;i<6;i++){
 let x=26.75+7.57*i
 box(x,47.93,79.5,3.92,3.89,.117,0x948570)
 panel(x,48.13,79.404,3.91,3.81,sign('寓公生学恺仲'[i],null,'#77262b',125,126,'kai'),PI)
 }
 for(let [x,name] of [[37,'瑞苑南区食堂'],[52,'校园超市'],[62,'菜鸟驿站']]){
 let w=x===37?18:9.2
 box(x,1.48,78.87,w,3,.33,0x334944,5)
 box(x,3.22,78.26,w,.26,1.76,putty)
 panel(x,3.99,78.428,w-.54,1.29,sign(name,x===37?'#98362b':x===52?'#21745d':'#196a94','#fffbe4',334,63),PI)
 for(let j=0;j<5;j++)box(x+w*(j/5-.4),1.53,78.6,.09,3.05,.121,W)
 }
 // Counter and steam baskets under D's ground floor canopy
 solid(37,.501,77.75,5.35,1.02,1.25,wood)
 box(37,1.05,77.75,5.57,.135,1.37,stone)
 for(let i=-2;i<=2;i++){
 pole(37+i,1.119,77.54,.416,.146,0xeabb69,12)
 for(let j=0;j<4;j++)ball(37+i+.209*cos(j*PI*.5),1.297,77.54+.219*sin(j*PI*.5),.122,.119,.122,white,5)
 }
 for(let i=0;i<4;i++)box(60+i, .54,77.86,.977,1.11,1.43,0xc59b61)
 block(61.5,77.86,4,1.43)
 building(42,140,40,4.6,2,'housing',0,{num:'E'})
 building(103,130,50,12,7,'old',PI,{num:'C'})
 building(168,85,45,12.4,7,'old',PI,{num:'A'})
 building(168,114.7,45,12,7,'old',PI,{num:'B'})
 for(let i of [0,1])building(164+i*19,43,11.5,38.6,7,'old',-PI/2,{num:'F'+(i+1)})
 row(79,72,132,72,9,.86);row(81,120,127,120,7,.92);row(38,96,38,120,4,.79)
 row(93,87,95,105,4,1.02);row(146,98,190,99,7,.91)
 for(let i=0;i<10;i++)bike(90+i*2.1,76,i%2?0x349088:0xe7b835)
 for(let s of [-1,1])bench(49+6*s,95)
 board(70.41,61,['↑　仲恺路 · 天桥','网球场　→','←　篮球场'])

 for(let x of [54,63,70])solid(x,1.98,18,.82,3.97,1.39,rose)
 box(61.8,4.58,18,17.88,.293,2.21,stone)
 box(58.6,2.99,18.19,9.14,1.93,.29,stone)
 for(let s of [-1,1])panel(58.6,3.12,18.19+s*.166,8.64,1.14,sign('仲恺学生公寓','#f2e6ce','#8b3121',436,71,'kai'),s<0?PI:0)
 for(let x of [55.92,57.9,60.1,62.2,64.4,67.4,69.2])solid(x,.49,18,.4,.96,1.62,metal)
 for(let i=0;i<11;i++)bike(24+i*2,62.02,i%2?yellow:teal)
 finishBlock()
}
function track(){
 let x=-88,z=-155,H=28
 field(x,z,65,116,0x6c975c)
 let capsule=(r,c,h)=>{
 flat(x,h,z,r*2,H*2,c,3)
 for(let s of [-1,1])for(let j=0;j<36;j++){
 let pt=i=>[x+s*r*cos(i*PI/36),h,z+s*(H+r*sin(i*PI/36))]
 tri([x,h,z+s*H],pt(j),pt(j+1),c,0,[0,1,0])
 }
 }
 capsule(31,0xb55841,.033)
 for(let j=0;j<6;j++){capsule(30.63-j*.98,0xecc9a5,.034+j*.0016);capsule(30.53-j*.98,0xb65745,.0347+j*.0016)}
 capsule(24.75,0x588646,.046)
 for(let j=0;j<12;j++)flat(x,.047,z-36.3+6.6*j,47,6.61,j%2?0x559d5d:0x649f58,7)
 for(let s of [-1,1]){
 flat(x+s*23.3,.058,z,.126,79,W)
 flat(x,.058,z+s*39.4,46.6,.11,W)
 for(let a of [-1,1]){
 flat(x+13*a,.058,z+s*33.8,.123,11.1,W)
 pole(x+3.54*a,0,z+s*39.4,.073,2.52,W)
 }
 box(x,2.51,z+s*39.4,7.18,.128,.123,W)
 for(let i=0;i<24;i++)box(x-3.45+i*.3,1.22,z+s*41,.023,2.44,.025,stone)
 flat(x,.058,z+s*28.3,26.13,.107,W)
 }
 ring(x,.064,z,6.61,.123,W,38)
 flat(x,.058,z,46.53,.117,W)
 guard([[-54,-109],[-54,-156]],3.45)
 guard([[-54,-163],[-54,-201],[-107,-213],[-121,-200]],3.45)
 guard([[-121,-194],[-121,-119],[-110,-104],[-62,-101]],2.6)
 for(let j=0;j<4;j++)box(-123.8-j,.211+j*.31,-155,.96,.42+j*.621,62,0xd0aa78)
 flat(-140,.037,-165,20,54,0x49888c)
 for(let z of [-181,-165,-149])for(let k of [-1,1]){
 flat(-140+k*7.16,.054,z,.08,11.9,W)
 flat(-140,.054,z+k*5.93,14.35,.091,W)
 flat(-140+k*3.5,.054,z,.08,11.9,W)
 pole(-140,0,z+k*6.05,.078,1.67,teal)
 box(-140,.87,z+k*3.33,.055,1.65,.072,W)
 }
 for(let z of [-181,-165,-149])for(let j=0;j<8;j++)box(-140,1.03+j*.078,z,.034,.018,12.18,W)
 block(-140,-165,1,44)
 
 for(let j of [-1,1])for(let s of [-1,1])pole(-140+s*9.36,0,-165+j*25,.21,9.73,metal)
 for(let j=-4;j<=4;j++)for(let s of [-1,1])pole(-140+s*9.36,0,-165+j*5.5,.119,9.4,0x374b5e)
 for(let j=-8;j<=8;j++)box(-140+j*1.36,10-.13*abs(j),-165,1.43,.26,54,0x4586aa)
 panel(-140,7.86,-137.82,15,1.46,sign('风 雨 球 场'))
 plot(-140,-165,22,54,'#83a7ad')
 building(-142,-117,13,18,2,'old')
 finishBlock()
}
function xuyuan(){diningHall()}
function oldTown(){
 galleries()
 building(-59,-231,10,14,7,'dorm',0,{num:'8 栋'})
 building(-89,-238,61,9,7,'dorm',0,{num:'7 栋'})
 building(-140,-220,34,8,6,'old',0,{num:'30栋'})
 artSchool()
 xuyuan()
 building(-204,-234,11,24,3,'housing')
 historyMuseum();historicSchool();memorialStone()
 building(-186,-322,35,8,5,'housing')
 building(-167,-343,43,9,6,'housing')
 building(-206,-343,10,13,4,'old')
 for(let i=0;i<3;i++){
 building(-73,-280-i*14,27,7.75,6,'housing',-.065)
 building(-48,-278-i*14,11,7.8,6,'housing')
 }
 building(-82,-327,23,19,9,'housing')
 building(-161,-329,13,7.93,4,'old')
 for(let j=0;j<4;j++)building(-205,-261-j*16,10,8.5,5,'housing',0,{num:(24-j)+'栋'})
 for(let x of [-118.4,-99.6]){
 court(x,-293);grounds.push([polyrect(x,-293,18,31),'#76a99d'])
 }
 
 for(let j=0;j<9;j++){
 let z=-277-j*7.52,x=-133.371+max(0,-z-310)*.225+min(0,-z-310)*.125
 at(x+5.65,z,.146,()=>{flat(0,.062,0,3.296,7.62,0x85a34d,22);box(-1.662,.097,0,.148,.207,7.57,0xc6c4b9,24)})
 if(j>0)elm(x+5.43,z,j<3?1.31:1.076,j<3?1:0)
 flat(x-.431,.046,z,.15,2.91,0xe4ddc9,24)
 }
 graniteStuds(-144,-296,4,.957)
 for(let k=0;k<4;k++)autoPark(-93.968-k*5.661,-212.453,.035,[0x85392b,0xe9e8df,0x969590,0x393b40][k])
 for(let k=0;k<6;k++)bike(-132.029+k*1.813,-235,0x343c40)
 turf(-141,-230.4,17.99,7.385)
 for(let x of [-147,-142,-135]){elm(x,-229,.78,1);topiary(x+1.21,.09,-231.8,.888)}
 board(-131.585,-229.184,['←　30 栋','雅思机考','雅思纸笔'],PI)

 secondGate()
 row(-142.8,-279,-138.3,-312,6,1.081,0)
 row(-137.9,-317,-131,-343,4,1.213,0)
 row(-92,-316,-92,-343,5,.8)
 row(-199,-266,-199,-344,9,.86)
 
 row(-107,-254,-63,-251,6,.8,1)
 row(-50,-270,-51,-246,4,.8)
 row(-197,-251,-204,-254,2,.87)
 row(-167,-273,-167,-315,6,.79)
 row(-117,-229,-58,-229,8,.75)
 row(-149,-237,-149,-226,3,.73,1)
}

function network(){
 for(let P of [north,south]){
 let a=P===north
 wall([...(a?P.slice(15):P.slice(1)),P[0]],a?1.92:2.21)
 if(a)wall(P.slice(1,15),2)
 }
 wall([[-210,-359],[-131,-352]],2);wall([[-117,-351],[-59,-346]],2)
 wall([[25,-18],[43,-18]],1.76);wall([[67,-18],[196,-18]],1.76)
 wall([[16,18],[54,18]],2);wall([[71,18],[198,18]],2)
 // Paved axes and lawns. Sidewalks follow the grounds rather than a rectangular town grid.
 field(52,-48,46,56,asphalt)
 field(21,-99,46,25,0xd7c6ab,ang)
 field(122,-51,95,58)
 field(-14,-168,63,28,0x7da359,ang)
 field(-43,-151,12,87)
 field(46,-109,13,28)
 field(-170,-287,62,39)
 field(-108,-275,35,24)
 field(-137,-260,25,16,0xd7c6ab)
 road([[55,-18],[52,-27],[42,-59],[32,-88],[24,-106],[17,-111]],9.4)
 road([[44,-45],[69,-42],[73,-37],[92,-37],[95,-45],[149,-46],[176,-56]],4.2,true)
 road([[29,-92],[-3,-96],[-32,-103],[-44,-109],[-43,-159],[-44,-192],[-43,-233],[-46,-251]],8.4)
 road([[32,-90],[48,-114],[47,-124],[31,-165],[27,-175],[13,-199],[26,-211],[24,-225],[-14,-244],[-46,-251],[-167,-260],[-211,-263]],6.3)
 road([[-44,-178],[-9,-189],[18,-197]],6.22)
 road([[-44,-155],[0,-164],[25,-174],[31,-165]],3.64,true)
 road([[0,-164],[3,-152]],5.3,true)
 road([[-41,-139],[-32,-143],[1,-155],[29,-166]],5.6,true)
 road([[4,-165],[-1,-188]],3.7,true)
 road([[-40,-112],[-18,-101],[-2,-98],[23,-108],[46,-116]],4.38,true)
 road([[-53,-208],[-110,-211],[-159,-212]],4.3,true)
 road([[-44,-194],[-60,-211]],5.52)
 road([[-44,-231],[-49,-229],[-92,-230],[-134,-231],[-168,-223],[-209,-222]],5.21)
 road([[-124,-211],[-121,-231],[-109,-231],[-109,-255]],4.23,true)
 road([[-164,-223],[-164,-262],[-164,-316]],4,true)
 // The northern approach leads to the sculpture forecourt. Leave the centre open.
 road([[-124,-357],[-124,-351],[-132.9,-312],[-137.8,-275],[-138,-268]],6.42)
 for(let s of [-1,1])road([[-138,-268],[-138+4.7*s,-266],[-138+4.7*s,-261],[-138,-256],[-138,-252]],3.2,true)
 road([[-195,-262],[-198,-344],[-122,-351]],4,true)
 road([[-205,-272],[-162,-269],[-136,-268],[-86,-266],[-65,-264]],4.24,true)
 road([[-86,-266],[-87,-314],[-133,-315],[-198,-314]],4.38,true)
 road([[-121,-338],[-99,-337],[-95,-311]],4,true)
 road([[-87,-300],[-41,-297]],4.5,true)
 road([[32,-89],[23,-99],[13,-103]],4,true)
 finishBlock()
}
function courtyard(){
 road([[92,-37],[117,-43],[132,-50],[152,-49],[161.1,-49]],3.51,true)
 for(let x of [86,103,120]){
 turf(x,-56,13.6,14.72);turf(x,-30,12.77,10.2)
 }
 for(let x of [91,111,132])elm(x,-51.28,1.382)
 for(let z of [-60.759,-38.848])laceTree(136.169,z,11.752,5.8)
 for(let i=0;i<5;i++){
 let x=48.94+i*1.967
 flat(x,.038,-19.561,.69,1.862,0xe1dfd9,24)
 }

 // Gate parking bays and a tree-lined split at the sculpture plaza
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
 let x=59+i*2.69-j*2.82,z=-33-j*12.28
 flat(x,.039,z,.103,5.24,0xeae2cd)
 if(i<5&&(i+j)%4!==2)at(x+1.34,z,PI/2,()=>{
 car(0,0,[0xf0f2ed,0x515052,0xad4140,0x3b5375,0xc9d1cb][(i+2*j)%5]);block(0,0,4.42,1.9)
 })
 }
 for(let i=0;i<4;i++){
 let x=42-3*i,z=-32-i*10
 at(x,z,.33,()=>bench(0,0))
 streetLamp(x+2,z)
 }
 for(let i=0;i<9;i++)bike(42+i*1.86,-74,i%2?yellow:teal)
 for(let x of [37,46,62])streetLamp(x,-26)
 statuePlaza()
 board(37,-86,['↖　行政楼','←　田径场 · 教学楼','图书馆　→'],.28)
 board(-39,-120,['↑　英东楼 · 艺设楼','教学楼　→','←　田径场'])
 board(-48,-205,['←　学生宿舍','←　煦苑食堂','北门　↖'])
 board(...libWorld(-22.5,15.33),['图书馆　→','←　教学楼','↖　英东楼'],PI)
 board(24,-24,['南区天桥　→','←　校门'],PI)
 finishBlock()
 row(39,-29,24,-71,7,.98);row(74,-29,61,-76,8,1.2)
 row(56,-78,53,-105,4,1.12,2)
 row(33,-28,30,-69,6,1.09)
 row(-50,-106,-51,-203,15,1.16)
 row(-37,-119,-37,-133,3,.9,1)
 row(-37,-150,-37,-171,4,.89,1)
 row(-37,-184,-39,-229,7,1)
 row(-27,-152,-9,-159,4,.9,1)
 // trees on the library lawn follow the photographs
 row(-32,-167,-16,-177,4,1.05)
 row(16,-188,22,-185,2,.917,2)
 row(-93,-86,-19,-87,10,.93)
 row(-148,-130,-148,-187,8,1.05)
 row(-9,-94,6,-91,4,.89,1)
 // conifers at the library
 row(64,-185,64,-114,10,1.2)
 for(let x of [87,106,124])row(x,-27,x,-68,6,1.31,x===106?2:0)
 for(let z of [-121,-138,-169,-185]){bench(-47,z);streetLamp(-47,z-2)}
 for(let x of [-114,-106,-96,-86,-75,-65])elm(x,-202,.76)
 for(let i=0;i<10;i++)bike(-30+i*2.02,-110-i*.6,teal)
 for(let i=0;i<2;i++)bench(-7+i*5,-163.2)
 garden()
 incubator()
 finishBlock()
}
function outskirts(){
 // City blocks outside the playable boundaries
 for(let i=0;i<32;i++){
 let x=range(-290,243),z=i%2?-403:189
 box(x,12,z,range(16,29),24,18,0xc6c3b4)
 }
 for(let i=0;i<14;i++){
 let x=-16-i*11,z=-34-i%2*4
 building(x,z,10,13,3+i%4,'housing')
 building(x,-62,10,20,4+i%3,'housing')
 }
 for(let x of [-245,232])for(let i=0;i<9;i++){
 let z=-60-i*32,h=range(22,68)
 box(x,h/2,z,19,h,23,0xb8bdbe)
 for(let j=2;j<h;j+=3.4)box(x,j,z,19.118,1.56,23.143,0x718e99)
 }
 for(let i=0;i<10;i++)building(85+i*12,-137,11,21,5+i%4,'old')
 for(let i=0;i<8;i++)building(-200+i*16,54,15,25,9,'housing')
 for(let i=0;i<7;i++)building(23+i*27,166,21,16,11,'housing')
 for(let i=0;i<6;i++)building(-26-i*22,71,15,18,5,'housing')
 for(let i=0;i<4;i++)building(-284+i*28,-156,25,19,10,'housing')
 finishBlock()
}
// Campus details in local metres. The front normal points along local +Z.
const milk=0xf6f4ea,graphite=0x343537,railAl=0xa9aaa4,brickRed=0xa85142,copper=0x744638,schoolRed=0xa52137
