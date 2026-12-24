function makePlaces(){
 const add=(name,x,z,tx,tz,pitch,action,desc,options=[])=>{
 let a={name,x,z,yaw:bearing(x,z,tx,tz),pitch,action,desc,options,tx,tz}
 if(!free(x,z))console.warn('occupied place',name)
 spots.push(a)
 }
 const point=(name,u,v,U,V,...rest)=>add(name,...P(u,v),...P(U,V),...rest)
 point('主校门',412,-100,426,-75,.161,'领取集章册','穿过牌楼，向左前方看，第一处车架就在入口旁。',['盖下第一枚章'])
 point('铜像广场',463,-13,469,-3,.23,'读铜像铭牌','沿两侧林荫道跨过左干渠，可以骑往教学区。',['在广场打卡'])
 point('德新楼',616,380,594,341,.248,'查看校园公告','德新楼面向学院楼间的校道，从楼前广场往东南可到图书馆。',['记下路线'])
 point('图书馆',669,326,701,384,.224,'借阅图书','从两座水池中间走向图书馆，挑一本书放进今天的书包。',['岭南花木图鉴','昆虫记','园林植物学'])
 point('教学楼①',663,455,624,478,.29,'参加植物学小测','植物进行光合作用时会吸收空气中的哪种气体？',['氧气','二氧化碳','氮气'])
 point('青葵园',820,657,865,653,.106,'去新饭点餐','从广场看向食堂，右侧是 16 栋方向。今天想吃什么？',['北方面点','烤肉饭','汤粉'])
 point('鸣蝉居',588,730,590,750,.17,'去第六食堂吃饭','鸣蝉居一楼是第六食堂。今天想吃哪一样？',['自选水饺','麻辣烫','鸡肉汉堡'])
 point('霍英东体育馆',382,748,436,697,.187,'运动打卡','看过体育馆的红色门框，再沿着看台去新田径场。',['完成热身'])
 point('甘萄园',948,1054,962,1085,.122,'去旧饭点餐','从乐昌桥过来，沿 6 栋旁的甘萄园选一份晚餐。',['广式烧腊','潮汕汤饭','柳州螺蛳粉'])
 point('教学楼②',986,1413,949,1421,.245,'参加园艺课','取一截带芽的枝条插入湿润基质中让它生根，这叫什么？',['嫁接','压条','扦插'])
 point('南运动场',1120,1485,1148,1545,.035,'开始跑步挑战','沿球场向南跑到光圈，再折返回来。',['开始挑战'])
 point('农场',1183,1770,1184,1787,-.07,'给试验田浇水','试试给田里的幼苗浇水，看看它们的变化。',['提起水壶'])
 point('校训石',440,-52,444,-45,.045,'读校训','注重实践，扶助农工。')
 point('何香凝铜像',806,612,817,631,.23,'读铜像铭牌','从这里可往青葵园、罗定桥和 16 至 18 栋。')
 point('广场小猫',455,6,455,8,-.42,'摸摸小猫','小橘蹭了蹭你的手，把爪子藏在肚子底下。')
 point('管理学院 · 经贸学院',630,402,592,424,.23)
 point('文化活动中心',516,719,523,697,.22)
 point('北运动场',320,648,348,699,.045)
 point('东一门',978,1030,990,1027,.135)
 point('东二门',1152,1451,1161,1447,.115)
 point('小礼堂',1006,1517,999,1497,.15)
 point('竹园',1103,1670,1089,1657,.05)
 point('双清湖',1094,1768,1099,1818,-.05)
 point('生命科学大楼 B 座',1249,1740,1277,1732,.255)
 for(const t of crossings)add(t.name,t.x,t.z,...t.b,.018,'桥上留影','沿桥头看向对岸，拍一张校园明信片。',['打开相机'])
 for(const args of [
  ['自动化学院',691,510,655,531,.21],['机电工程学院',726,562,687,584,.21],
  ['轻工食品学院',698,493,741,482,.21],['数学与数据科学学院',734,554,771,535,.24],
  ['室外游泳池',299,727,272,722,.05],['7–15 栋',707,711,707,748,.153],['16–18 栋',852,714,883,689,.269],
  ['19–22 栋',548,776,590,750,.28],['1–6 栋',1013,1309,1042,1329,.28],['23 栋',1104,1476,1096,1441,.26],
  ['何鸿燊实验楼 B 栋',912,1156,877,1155,.18],['何鸿燊实验楼 A 栋',924,1216,886,1216,.18],
  ['曾宪梓楼',929,1268,886,1260,.24],['杨钊杨勋楼',941,1332,886,1323,.21],['刘宇新楼',967,1376,907,1379,.19],
  ['城乡建设学院实训楼',1066,1772,1046,1762,.19],['生命科学大楼 A 座',1296,1861,1332,1853,.214],
  ['学院楼群',687,456,655,531,.18],['左干渠',482,51,508,35,.016],
  // Ground-level viewpoints. Entry order matches the route presets on the cover.
  ['青葵园前小径',736,647,798,649,.024],['青葵园侧门',868,675,862,664,.095],
  ['图书馆石',658,347,673,367,.116],['罗定桥西岸',815,750,861,730,.081],
  ['实验楼间校道',929,1294,891,1294,.122],['校友桥南岸',655,704,715,711,.043],
  ['罗定桥东口',856,724,836,744,.035],['乐昌桥西口',901,1042,907,1102,.025],
  ['东二门内岔路',1141,1457,1163,1477,.025],['南运动场东侧',1203,1554,1277,1732,.04],
  ['中山桥西口',1029,1504,1087,1482,.018],['试验田东入口',1233,1883,1217,1887,.012],
  ['农场沿河路',1222,1796,1226,1860,.015],['试验田垄间',1194,1888,1164,1895,-.078],
  ['青葵园前弯道',796,647,841,658,.086]
 ])point(...args)
 for(const s of stops){
  const [x,z]=coord(0,4.65,[s.x,s.z,s.a])
  spots.push({name:s.name+'站',x,z,yaw:bearing(x,z,s.x,s.z),pitch:-.24,station:true,tx:s.x,tz:s.z})
 }
}
function areaName(){
 const {x,z}=player
 if(z<24)return '主校门'
 for(const b of crossings)if(isBridge(x,z,b,1))return b.name
 let near=spots.filter(v=>!v.station).reduce((prev,v)=>{
  const d=min(hypot(x-v.x,z-v.z),hypot(x-v.tx,z-v.tz))
  return d<prev.d?{d,name:v.name}:prev
 },{d:31})
 if(near.name)return near.name
 const u=x/UNIT+800,v=z/UNIT-75
 if(v<65)return v< -25?'主校门':'铜像广场 · 左干渠'
 if(v<290)return '主校门校道'
 if(v<418)return u>658?'图书馆广场':'德新楼 · 学院楼'
 if(v<597)return '教学区 · 学院楼群'
 if(u<474)return '新田径场 · 体育馆'
 if(u<636)return v<716?'文化活动中心':'19–22 栋'
 if(v<687)return '茶花园 · 青葵园'
 if(v<900)return u<840?'学生公寓 · 河湾':'16–18 栋'
 if(v>1690)return u>1240?'生命科学大楼':u>1138?'农场':'双清湖'
 if(v>1484)return u>1100?'南运动场':'竹园 · 日新广场'
 return u<922+max(0,v-1100)*.3?'仲恺路':'香凝路'
}
function clearLine(x,z,a,b){
 const n=Math.ceil(hypot(a-x,b-z)/.38)
 for(let i=1;i<n;i++)if(!free(x+(a-x)*i/n,z+(b-z)*i/n))return false
 return true
}
function connectors(x,z){
 let good=[],candidates=[]
 for(let i=0;i<graph.length;i++){
 let {x:a,z:b,r}=graph[i]
 for(let [j,L] of r){
 if(i>j)continue
 let u=graph[j].x-a,v=graph[j].z-b,f=clamp(((x-a)*u+(z-b)*v)/(L*L),0,1),X=a+u*f,Z=b+v*f
 candidates.push({i,j,f,L,X,Z,d:hypot(X-x,Z-z)})
 }
 }
 candidates.sort((a,b)=>a.d-b.d)
 for(let p of candidates){
 if(good.length>=8||good.length&&p.d>good[0].d+26)break
 if(clearLine(x,z,p.X,p.Z))good.push(p)
 }
 return good
}
function itinerary(x,z,a,b){
 if(hypot(x-a,z-b)<45&&clearLine(x,z,a,b))return [[x,z],[a,b]]
 let start=connectors(x,z),end=connectors(a,b),n=graph.length
 let dist=Array(n).fill(Infinity),prev=Array(n).fill(-1),org=[],used=[]
 let best=Infinity,route=[]
 for(let p of start){
 for(let q of end)if(p.i===q.i&&p.j===q.j){
 let d=(p.d+q.d)*1.48+abs(p.f-q.f)*p.L
 if(d<best){best=d;route=[[p.X,p.Z],[q.X,q.Z]]}
 }
 for(let k of [p.i,p.j]){
 let d=p.d*1.48+(k===p.i?p.f:1-p.f)*p.L
 if(d<dist[k]){dist[k]=d;org[k]=p}
 }
 }
 for(let j=0;j<n;j++){
 let k=-1
 for(let i=0;i<n;i++)if(!used[i]&&dist[i]<best&&(k===-1||dist[i]<dist[k]))k=i
 if(k<0)break
 used[k]=true
 for(let [i,d] of graph[k].r)if(dist[i]>dist[k]+d){dist[i]=dist[k]+d;prev[i]=k}
 }
 for(let p of end)for(let k of [p.i,p.j]){
 let d=dist[k]+(k===p.i?p.f:1-p.f)*p.L+p.d*1.48
 if(d>=best)continue
 best=d;let i=k
 route=[[p.X,p.Z]]
 while(i>=0){
 route.push([graph[i].x,graph[i].z])
 if(prev[i]===-1)route.push([org[i].X,org[i].Z])
 i=prev[i]
 }
 route.reverse()
 }
 if(!route.length)return []
 return [[x,z],...route,[a,b]].filter(([u,v],i,l)=>i===0||hypot(u-l[i-1][0],v-l[i-1][1])>.06)
}
// Repeated points on the first tour deliberately preserve the filmed U-turn.
// The presets use actual graph paths between anchors. Players steer throughout.
const tourPlans={
 runroute:{title:'第六食堂到农生楼',stops:[6,54,52,25,55,36,55,25,52,56,43,59,28,57,58,23,46],
  cues:{5:'像视频里一样，原路折返罗定桥',8:'向南沿西岸走，河在左侧',11:'左转过中山桥',13:'校门前右转，运动场留在右手边',15:'绕过这栋楼，继续去 A 座'}},
 farmroute:{title:'沿河去试验田',stops:[56,43,59,21,61,60,62],
  cues:{2:'不走中山桥，继续沿西岸向南',3:'在岔路走左侧，沿河前进',4:'沿围网走，试验田在右侧',5:'从围网缺口右转进田'}},
 dineroute:{title:'红色小径到青葵园',stops:[49,63,5],cues:{1:'食堂在左前方，右侧是宿舍'}}
}
function startTour(id){
 const plan=tourPlans[id]
 visit(plan.stops[0])
 state.tour={id,next:1}
 state.target=plan.stops[1]
 updateRoute()
 if(route.length>1)player.yaw=bearing(player.x,player.z,...route[1])
 player.pitch=.024
 notice(plan.title+' · 跟着地面箭头走',4)
}
function updateRoute(){
 let goal=spots[state.target]
 if(!goal){route=[];return}
 const tour=state.tour,plan=tour&&tourPlans[tour.id]
 if(hereBy(goal.x,goal.z)<(plan?6:4.6)){
  if(!plan||tour.next>=plan.stops.length-1){
   route=[];state.target=-1;state.tour=null
   notice(plan?'已走完 · '+plan.title:'已到达 · '+goal.name)
   return
  }
  const cue=plan.cues[tour.next]
  state.target=plan.stops[++tour.next]
  goal=spots[state.target]
  if(cue)notice(cue,4)
 }
 route=itinerary(player.x,player.z,goal.x,goal.z)
 while(route.length>2&&hereBy(...route[1])<6&&clearLine(player.x,player.z,...route[2]))route.splice(1,1)
}
function arrows(){
 if(clean||!route.length)return
 let start=1.5+(viewTime*2)%3.2
 for(let i=1;i<route.length&&i<6;i++){
 let [x,z]=route[i-1],[a,b]=route[i],len=hypot(a-x,b-z)
 if(!len)continue
 let u=(a-x)/len,v=(b-z)/len
 for(;start<len;start+=3.2){
 let X=x+u*start,Z=z+v*start
 if(hereBy(X,Z)>50)return
 for(let s of [-1,1])seg(X-s*.55*v,Z+s*.55*u,X+.6*u,Z+.6*v,.22,.134+deckLift(X,Z),0xffce42,6)
 }
 start-=len
 }
}

const mapsize=1750,baseZ=155,mapHeight=2920
let tab='spots',choose=0,base
// Label leader endpoints are in the same plan grid as the geometry.
const chartLabels=[
 ['主校门',426,-75,675,-61],['铜像广场',469,-3,283,65],['左干渠',500,41,768,31],
 ['德新楼',594,341,376,266],['图书馆',701,384,946,338],
 ['教学楼①',624,478,377,437],['学院楼群',736,490,1000,436],['何香凝铜像',817,631,1051,531],
 ['霍英东体育馆',436,697,281,854],['鸣蝉居',590,750,514,929],['北运动场',348,699,279,529],
 ['文化活动中心',523,697,407,493],['7–15 栋',731,795,715,951],['青葵园',865,652,1131,636],
 ['16–18 栋',907,771,1152,824],['甘萄园',962,1085,1210,1108],['东一门',990,1027,1194,1017],
 ['1–6 栋',1011,1277,1271,1230],['教学楼②',949,1421,744,1408],['小礼堂',999,1497,742,1498],
 ['东二门',1161,1447,1330,1375],['南运动场',1148,1545,1333,1547],
 ['竹园',1079,1630,864,1624],['农场',1190,1880,1019,1982],['双清湖',1098,1833,811,1837],
 ['实验楼群',886,1220,692,1195],['19–22 栋',515,799,289,977],['室外游泳池',272,722,241,610],
 ['生命科学大楼',1332,1853,1363,1990],
 ['校友桥',657,683,600,609],['罗定桥',839,741,1130,730],['乐昌桥',921,1039,721,1048],
 ['澳门桥',968,1323,727,1294],['中山桥',1058,1493,1290,1461],['南海桥',1220,1738,1361,1676]
].map(([t,u,v,U,V])=>[t,...P(u,v),...P(U,V)])
function line2(g,L,w,c,closed=false){
 g.beginPath();for(let [x,z] of L)g.lineTo(x,z)
 if(closed){g.closePath();g.fillStyle=c;g.fill()}
 else{g.lineWidth=w;g.strokeStyle=c;g.stroke()}
}
function dot2(g,x,z,r,c){
 g.beginPath();g.arc(x,z,r,0,TAU);g.fillStyle=c;g.fill()
}
function baseMap(){
 base=document.createElement('canvas');base.width=mapsize*2;base.height=mapHeight*2
 let g=base.getContext('2d');g.scale(2,2);g.translate(mapsize/2,baseZ)
 g.fillStyle='#edeadc';g.fillRect(-mapsize/2,-baseZ,mapsize,mapHeight)
 g.lineJoin='round';g.lineCap='round'
 line2(g,campus,1,'#bcd395',true);line2(g,[...campus,campus[0]],3,'#8ba880')
 for(let line of [guangxin,outsideRoad])line2(g,line,20,'#fffdf4')
 for(let [p,c] of [...grounds,...mapBlocks,...geo])line2(g,p,1,c,true)
 line2(g,canal,10,'#64b6c9')
 for(const [,,,,poly] of wet)line2(g,poly,1,'#64b6c9',true)
 for(let [p,w] of paths2)line2(g,p,w+3,'#fffef6')
 for(const [u,v,a,s] of tracks){let [x,z]=P(u,v)
 g.save();g.translate(x,z);g.rotate(-a);g.scale(s,s);g.lineCap='round'
 for(let [w,c] of [[90,'#d77b61'],[80,'#f7c4ab'],[78,'#d77b61'],[69,'#66ab7c']])line2(g,[[0,-42],[0,42]],w,c)
 g.strokeStyle='#deefc6';g.lineWidth=1.5;g.strokeRect(-25,-48,50,96);line2(g,[[-25,0],[25,0]],1.5,'#deefc6')
 g.restore()
 }
 for(let [x,z] of treesHere)dot2(g,x,z,3,'#82a46a')
 for(let [x,z,k] of trees)dot2(g,x,z,3.5*k,'#689d6b')
}
function drawBY(canvas,mini=false,print=false){
 if(!base)baseMap()
 let g=canvas.getContext('2d'),w=canvas.width,h=canvas.height,k=mini?1.87:w/mapsize
 g.save();g.fillStyle='#edeadc';g.fillRect(0,0,w,h)
 g.translate(w/2,mini?h/2:k*baseZ);g.scale(k,k)
 if(mini)g.translate(-player.x,-player.z)
 g.drawImage(base,-mapsize/2,-baseZ,mapsize,mapHeight)
 g.lineJoin='round';g.lineCap='round';g.textAlign='center';g.textBaseline='middle'
 function caption(txt,x,y,size,col){
 g.font='bold '+size+'px "Microsoft YaHei",sans-serif';g.strokeStyle='#fffdf0';g.lineWidth=size*.21;g.strokeText(txt,x,y);g.fillStyle=col;g.fillText(txt,x,y)
 }
 if(!mini){
 for(let [s,x,z,u,v] of chartLabels){
 let bridge=s.endsWith('桥')
 if(hypot(u-x,v-z)>55){line2(g,[[x,z],[u,v]],2.4,'#476b65');dot2(g,x,z,5,'#255954')}
 caption(s,u,v,bridge?42:48,bridge?'#197892':'#1d4a40')
 }
 caption('N',506,114,45,'#155949');line2(g,[[506,11],[478,90],[506,72],[534,90]],1,'#155949',true)
 g.fillStyle='#275c52';g.fillRect(-730,2615,100,7);caption('约 100 m',-680,2574,39,'#275c52')
 }else{
 for(let [s,x,z] of chartLabels)if(hereBy(x,z)<100)caption(s,x,z,8,'#214c43')
 }
 function marker(x,z,r,text,c){
 dot2(g,x,z,r+1.66,'#fffdea');dot2(g,x,z,r,c)
 g.font='bold '+(1.24*r)+'px Arial';g.fillStyle='white';g.fillText(text,x,z+.25)
 }
 if(!print){
 if(!flight&&route.length>1){line2(g,route,mini?4:17,'#fffbe5');line2(g,route,mini?2:10,'#e39115')}
 if(mini||tab==='bike')for(let s of stops)marker(s.x,s.z,mini?6:18,'P','#09766e')
 if(!mini&&tab==='stamp')for(let [i,v] of spots.slice(0,12).entries())if(state.stamps.includes(i))marker(v.x,v.z,17,'✓','#ec782d')
 if(state.park)marker(state.park.x,state.park.z,mini?6:18,'P','#da7530')
 let dest=!flight&&spots[mini?state.target:choose]
 if(dest)marker(dest.x,dest.z,mini?6:25,'•','#e8512e')
 g.save();g.translate(player.x,player.z);g.rotate(player.yaw)
 let r=mini?8:25
 g.scale(r,r);let pt=[[0,-1.5],[-1,1],[0,.55],[1,1],[0,-1.5]]
 line2(g,pt,.42,'white');line2(g,pt,1,'#1152a1',true);g.restore()
 }
 g.restore()
}
function mapOpen(to='spots',index=state.target){
 tab=to
 let d=spots.map((v,i)=>({...v,i,dist:hereBy(v.x,v.z)}))
 let arr=tab==='bike'?d.filter(v=>v.station).sort((p,q)=>p.dist-q.dist):tab==='stamp'?d.slice(0,12):d.filter(v=>!v.station)
 choose=arr.some(v=>v.i===index)?index:arr[0].i
 const head='<div class="byHeader">白云校区　·　校园导览</div>'
 modal(head+'<div class="byAtlas"><canvas id="byChart" width="1750" height="2920"></canvas><div class="byList"><div class="byTabs">'+
 [['spots','地标'],['bike','骑行点'],['stamp','集章 '+state.stamps.length+'/12']].map(([id,t])=>'<button data-tab="'+id+'" class="'+(tab===id?'sel':'')+'">'+t+'</button>').join('')+
 '</div><div id="where">'+arr.map(v=>'<button data-i="'+v.i+'"><b>'+(v.station?'P':state.stamps.includes(v.i)?'✓':v.i<12?'◇':'·')+'</b>'+v.name+'<small>'+distText(v.dist)+'</small></button>').join('')+'</div><div class="bySel"></div><div class="byRow"><button id="guideBy" class="action">沿路导航</button><button id="warpBy" class="light">直接到达</button></div><button id="freely" class="byFlat">'+(state.tour?'退出跟走路线':state.target>=0?'取消导航':'返回漫游')+'</button></div></div>','map','mapBY')
 let update=()=>{
 for(let b of document.querySelectorAll('#where button'))b.classList.toggle('sel',+b.dataset.i===choose)
 $('where').querySelector('.sel')?.scrollIntoView({block:'nearest'})
 document.querySelector('.bySel').textContent='目的地　'+spots[choose].name
 drawBY($('byChart'))
 }
 for(let b of document.querySelectorAll('[data-tab]'))b.onclick=()=>mapOpen(b.dataset.tab,-1)
 for(let b of document.querySelectorAll('#where button'))b.onclick=()=>{choose=+b.dataset.i;update()}
 $('byChart').onclick=e=>{
 let r=e.currentTarget.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*mapsize,z=(e.clientY-r.top)/r.height*mapHeight-baseZ
 let list=arr.map(v=>{let tag=chartLabels.find(p=>p[0]===v.name||p[0]==='实验楼群'&&v.name==='何鸿燊实验楼 A 栋');return [v.i,min(hypot(x-v.x,z-v.z),tag?hypot(x-tag[3],z-tag[4]):1e5)]})
 let [i,dist]=list.sort((a,b)=>a[1]-b[1])[0]
 if(dist<121){choose=i;update()}
 }
 $('guideBy').onclick=()=>{state.tour=null;state.target=choose;updateRoute();resume();if(state.target!==-1)notice(route.length?'沿黄色箭头前往 · '+spots[choose].name:'请先回到附近道路，导航将自动继续')}
 $('warpBy').onclick=()=>{visit(choose);resume();notice('已到达 · '+spots[choose].name)}
 $('freely').onclick=()=>{state.tour=null;state.target=-1;route=[];resume()};update()
}
