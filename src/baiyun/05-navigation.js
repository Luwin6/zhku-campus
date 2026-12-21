function makePlaces(){
 const add=(name,x,z,tx,tz,pitch,action,desc,options=[])=>{
 let a={name,x,z,yaw:bearing(x,z,tx,tz),pitch,action,desc,options,tx,tz}
 if(!free(x,z))console.warn('occupied place',name)
 spots.push(a)
 }
 add('主校门',0,-22,0,0,.202,'领取集章册','从红瓦门楼出发，穿过校训石旁的小路。朝左前方看，路边的黄单车和绿电动车都可以借用。',['盖下第一枚章'])
 add('铜像广场',1,132,0,142,.234,'读铜像铭牌','从这里回望主校门，沿两侧校道继续往南，就能到德新楼和图书馆。',['在广场打卡'])
 add('德新楼',-78,176,-78,214,.21,'查看校园公告','图书馆在德新楼的东南边。走过楼前广场，可以去找刻着金字的图书馆石。',['记下路线'])
 add('图书馆',1,269,0,313,.235,'借阅图书','在白云校区图书馆选一本书，放进今天的书包。',['岭南花木图鉴','昆虫记','园林植物学'])
 add('教学楼①',-80,353,-83,332,.33,'参加植物学小测','日照充足时，植物通过光合作用从空气中吸收哪种气体？',['氧气','二氧化碳','氮气'])
 add('青葵园',141,720,144,697,.16,'去新饭点餐','青葵园在 16 栋对面。今天想吃什么？',['北方面点','土耳其烤肉饭','汤粉'])
 add('鸣蝉居',-111,650,-111,632,.27,'去 19 栋吃饭','沿宿舍楼找到一楼的鸣蝉居。挑一份午餐吧。',['自选水饺','麻辣烫','鸡肉汉堡'])
 add('霍英东体育馆',-391,694,-392,747,.15,'运动打卡','体育馆旁还有田径场。沿校道往东，可以回到宿舍和校友桥。',['完成热身'])
 add('甘萄园',181,1030,186,1056,.147,'去旧饭点餐','从乐昌桥过来就是 6 栋旁的甘萄园。选一份晚餐。',['广式烧腊','潮汕汤饭','柳州螺蛳粉'])
 add('教学楼②',159,1506,145,1481,.31,'参加园艺课','课堂练习 · 取一截带芽的枝条，插进湿润的基质中让它生根。这叫什么？',['嫁接','授粉','扦插'])
 add('南运动场',303,1538,339,1611,.03,'开始跑步挑战','沿田径场向南跑到球门方向的光圈，再折返回来。',['开始挑战'])
 add('农场',165,1757,165,1783,-.03,'给试验田浇水','试试从根部浇水，看看幼苗的变化。',['提起水壶'])
 add('校训石',0,29,0,39,.06,'读校训','注重实践，扶助农工。')
 add('何香凝铜像',111,658,112,648,.24,'读铜像铭牌','沿河向南走，可以看到 16 至 18 栋和青葵园。')
 add('广场小猫',24,135,22,133,-.42,'摸摸小猫','小橘蹭了蹭你的手，把爪子藏在肚子底下。')
 add('管理学院 · 经贸学院',-87,270,-86,296,.27)
 add('文化活动中心',-294,801,-293,769,.24)
 add('北运动场',-373,660,-411,628,.03)
 add('东一门',228,1020,244,1020,.13)
 add('东二门',382,1510,400,1510,.13)
 add('小礼堂',157,1581,134,1544,.14)
 add('竹园',136,1712,135,1685,.03)
 add('双清湖',88,1761,24,1793,.02)
 add('生命科学大楼',365,1873,356,1899,.22)
 for(let [name,z] of crossings){
 let x=riverX(z)
 add(name,x,z,x+27,z,.014,'桥上留影','沿河看向两岸，拍一张属于自己的校园明信片。',['打开相机'])
 }
 for(let s of stops)spots.push({name:s.name+'站',x:s.x,z:s.z+3.9,yaw:0,pitch:-.24,station:true,tx:s.x,tz:s.z})
}
function areaName(){
 let {x,z}=player
 for(let [name,b] of crossings)if(abs(z-b)<7&&abs(x-riverX(b))<20)return name
 let j=spots.slice(0,24).find(v=>hereBy(v.x,v.z)<15)
 if(j)return j.name
 if(z<90)return '主校门'
 if(z<205)return '铜像广场'
 if(z<360)return x> -47?'图书馆广场':'德新楼 · 教学楼①'
 if(z<535)return '学院楼群'
 if(x< -334)return '体育馆片区'
 if(x< -245)return '文化活动中心'
 if(z<640)return x>0?'茶花园附近':'学生公寓'
 if(z<970&&x<riverX(z)-49)return z<731?'19–22 栋':'7–15 栋'
 if(z<970&&x>riverX(z)+43)return z<738?'青葵园':z<860?'16–18 栋':'篮球场'
 if(z>1748&&x<273)return x>90?'农场':'双清湖'
 if(z>1530&&x<riverX(z)-47)return '竹园 · 日新广场'
 if(z>1530&&x>riverX(z)+20)return z<1710?'南运动场':'生命科学大楼'
 if(z>1110&&x<riverX(z)-43)return '教学实验区'
 if(z>1042&&z<1500&&x>riverX(z)+41&&x<riverX(z)+97)return '学生公寓'
 return x>riverX(z)?'香凝路':'仲恺路'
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
function updateRoute(){
 let goal=spots[state.target]
 if(!goal){route=[];return}
 if(hereBy(goal.x,goal.z)<4.6){route=[];state.target=-1;notice('已到达 · '+goal.name);return}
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
 for(let s of [-1,1])seg(X-s*.55*v,Z+s*.55*u,X+.6*u,Z+.6*v,.22,.118,0xffce42,6)
 }
 start-=len
 }
}

const mapsize=1270,baseZ=75,mapHeight=2120
let tab='spots',choose=0,base,targets=[],hover=-1
const chartLabels=[
 ['主校门',0,0,248,5],['铜像广场',0,142,281,141],['德新楼',-79,214,-311,211],['图书馆',0,314,232,286],
 ['教学楼①',-76,332,-349,340],['学院楼群',-50,421,-274,413],['左干渠',-83,63,-356,67],
 ['茶花园',78,558,283,494],['何香凝铜像',112,648,395,607],
 ['体育馆',-390,747,-481,895],['鸣蝉居',-105,633,-252,513],['北运动场',-412,633,-476,480],['7–15 栋',-134,772,-202,940],['青葵园',147,697,411,725],
 ['16–18 栋',152,801,390,837],['甘萄园',184,1058,415,1117],['东一门',234,1020,425,1010],
 ['1–6 栋',218,1205,432,1225],['教学楼②',145,1481,-194,1466],['小礼堂',134,1544,-214,1561],
 ['东二门',399,1510,513,1442],['南运动场',338,1612,357,1622],
 ['竹园',132,1658,-182,1660],['农场',166,1839,133,1850],['双清湖',13,1797,-209,1809],['生命科学大楼',378,1880,406,1994],
 ['校友桥',50,730,-25,577],['罗定桥',88,850,-12,939],['乐昌桥',115,1020,-136,1050],['澳门桥',155,1280,-190,1280],['中山桥',240,1510,360,1378],['南海桥',322,1860,102,1983]
]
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
 g.fillStyle='#edeadc';g.fillRect(-635,-75,mapsize,mapHeight)
 g.lineJoin='round';g.lineCap='round'
 line2(g,campus,1,'#bcd395',true);line2(g,[...campus,campus[0]],3,'#8ba880')
 line2(g,[[170,77],[257,490],[271,965],[328,1265],[455,1515],[570,1830]],20,'#fffdf4')
 for(let [p,c] of [...mapBlocks,...geo])line2(g,p,1,c,true)
 line2(g,[[-130,63],[103,63]],12,'#64b6c9')
 line2(g,water,29,'#64b6c9')
 for(let [p,w] of paths2)line2(g,p,w+3,'#fffef6')
 for(let [x,z,a,s] of [[-412,629,.06,.77],[337,1612,.33,.96]]){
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
 caption(s,u,v,bridge?37:42,bridge?'#197892':'#1d4a40')
 }
 caption('N',506,114,45,'#155949');line2(g,[[506,11],[478,90],[506,72],[534,90]],1,'#155949',true)
 for(let [t,x,z] of [['广 新 路',521,976],['仲恺路',100,1167],['香凝路',156,1167]]){
 g.save();g.translate(x,z);g.rotate(t.startsWith('广')?1.3:1.44);caption(t,0,0,t.startsWith('广')?31:27,'#657866');g.restore()
 }
 g.fillStyle='#275c52';g.fillRect(-563,1968,100,7);caption('约 100 m',-491,1926,34,'#275c52')
 }else{
 for(let [s,x,z] of chartLabels)if(hereBy(x,z)<100)caption(s,x,z,8,'#214c43')
 }
 function marker(x,z,r,text,c){
 dot2(g,x,z,r+1.66,'#fffdea');dot2(g,x,z,r,c)
 g.font='bold '+(1.24*r)+'px Arial';g.fillStyle='white';g.fillText(text,x,z+.25)
 }
 if(!print){
 if(route.length>1){line2(g,route,mini?4:17,'#fffbe5');line2(g,route,mini?2:10,'#e39115')}
 if(mini||tab==='bike')for(let s of stops)marker(s.x,s.z,mini?6:18,'P','#09766e')
 if(!mini&&tab==='stamp')for(let [i,v] of spots.slice(0,12).entries())if(state.stamps.includes(i))marker(v.x,v.z,17,'✓','#ec782d')
 if(state.park)marker(state.park.x,state.park.z,mini?6:18,'P','#da7530')
 let dest=spots[mini?state.target:choose]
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
 let arr=tab==='bike'?d.filter(v=>v.station).sort((p,q)=>p.dist-q.dist):tab==='stamp'?d.slice(0,12):d.slice(0,30)
 choose=arr.some(v=>v.i===index)?index:arr[0].i
 const head='<div class="byHeader">白云校区　·　校园导览</div>'
 modal(head+'<div class="byAtlas"><canvas id="byChart" width="1270" height="2120"></canvas><div class="byList"><div class="byTabs">'+
 [['spots','地标'],['bike','骑行点'],['stamp','集章 '+state.stamps.length+'/12']].map(([id,t])=>'<button data-tab="'+id+'" class="'+(tab===id?'sel':'')+'">'+t+'</button>').join('')+
 '</div><div id="where">'+arr.map(v=>'<button data-i="'+v.i+'"><b>'+(v.station?'P':state.stamps.includes(v.i)?'✓':v.i<12?'◇':'·')+'</b>'+v.name+'<small>'+distText(v.dist)+'</small></button>').join('')+'</div><div class="bySel"></div><div class="byRow"><button id="guideBy" class="action">沿路导航</button><button id="warpBy" class="light">直接到达</button></div><button id="freely" class="byFlat">'+(state.target>=0?'取消导航':'返回漫游')+'</button></div></div>','map','mapBY')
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
 let list=arr.map(v=>{let tag=chartLabels.find(p=>p[0]===v.name||p[0]==='体育馆'&&v.name==='霍英东体育馆');return [v.i,min(hypot(x-v.x,z-v.z),tag?hypot(x-tag[3],z-tag[4]):1e5)]})
 let [i,dist]=list.sort((a,b)=>a[1]-b[1])[0]
 if(dist<121){choose=i;update()}
 }
 $('guideBy').onclick=()=>{state.target=choose;updateRoute();resume();if(state.target!==-1)notice(route.length?'沿黄色箭头前往 · '+spots[choose].name:'请先回到附近道路，导航将自动继续')}
 $('warpBy').onclick=()=>{visit(choose);resume();notice('已到达 · '+spots[choose].name)}
 $('freely').onclick=()=>{state.target=-1;route=[];resume()};update()
}
