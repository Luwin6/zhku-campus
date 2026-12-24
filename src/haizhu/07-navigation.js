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
for(let e of document.querySelectorAll('#hud [data-icon]')){e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon));if(e.title)e.setAttribute('aria-label',e.title)}

const tasks=[
 ['南区早餐','D 栋 · 瑞苑食堂',37,76.25,'买一份早餐',3.5],
 ['花桥留影','仲恺路天桥',0,0,'拍摄桥上明信片',11.99],
 ['第一堂课','教学楼 · 一层',4.9,-136.15,'参加园艺课',4.3],
 ['书页之间','图书馆 · 借阅处',...libWorld(0,-6.33),'借一本书',3.4],
 ['开花日记','紫荆园 · 园艺角',78,-38.8,'给向日葵浇水',3.5],
 ['空心入网','南区篮球场 · 北篮架',54,34.06,'挑战定点投篮',3.66],
 ['快递驿站','南区 D 栋',62,76.3,'取快递',3],
 ['小橘','北区长椅',-4,-162,'摸摸小橘',3],
 ['煦苑食堂','北区',-178.78,-242.69,'去煦苑点餐',3.4],
 ['纪念馆','北区',-153,-270.55,'看看纪念馆铭牌',3.42],
 ...[[43,94],[55,94],[-47,-136.9],[-47,-119.9],[-47,-167.9],[-47,-183.9],[-7,-162.3],[-2,-162.3]].map(([x,z])=>['长椅',z<0?'北区':'南区',x,z,'坐一会儿',2.4])
]
const startPos=()=>({x:65.7,z:74.1,yaw:-.24,pitch:.07})
const vistas=[
 ['北区正门',46.8,-11.49,.656,.341],['林荫校道',52,-30,-.33,.079],
 ['行政楼前',17.21,-85.933,-.121,.376],['教学楼',-4.875,-160.666,2.789,.355],
 libPose(0),['英东楼',3.746,-177.759,-.355,.491],
 ['田径场',-73,-115,-.564,.056],['风雨球场',-127,-205,-2.762,.136],
 ['艺设楼与雕塑',-133.507,-276.67,-2.647,.255],['纪念馆',-152.784,-262.896,-.007,.251],
 ['北门',-124.2,-350.1,PI+.19,.072],['仲恺路天桥',0,9,.016,.055],
 ['南区入口',66,21.35,-2.97,.147],['D 栋公寓',65.7,64.7,-2.37,.325],
 ['南区球场',66,59,-.86,.024],['南区宿舍路',78,67,1.596,.14]
]
const tourStops=[vistas[0],['科技楼 · 孵化园',142.69,-64.91,2.038,.224],vistas[2],vistas[3],vistas[5],['煦苑 · 门前',-161.21,-230.69,-.785,.29],['煦苑 · 餐厅',-173.635,-242.76,-1.455,.023],vistas[8],vistas[9],vistas[10]]
tourStops.push(['乐干楼',-183.61,-265.069,-.018,.215],['廖仲恺纪念碑',-141.278,-307.31,-1.566,.13],['北门外',-119.748,-361.479,-2.711,.309],['学生宿舍',-82.19,-208.459,1.046,.374],['北区球场',-135.68,-278.177,.58,.059],['图书馆门前',...libWorld(-21,10),.915-libAngle,.262],['英东楼前水池',-2.811,-159.882,-.024,.223],['师生办事大厅',26.534,-134.062,-1.94,.128],['煦苑与雕塑',-141.019,-269.016,-2.141,.161],['正门林荫道',51.28,-30.227,-.304,.046])
for(let i of [1,17,13,5,6,10,11,14,12,16,18])vistas.push(tourStops[i])
const landmarkStart=tasks.length
for(let [name,x,z] of vistas)tasks.push([name,'海珠校区',x,z,'',0])
function zone(){
 const u=player.x,v=player.z
 if(u< -130&&u>-144&&v>=-279&&v< -258)return "北区 · 何香凝雕塑"; if(u< -141&&u>-166&&v<-261&&v>-299)return "北区 · 廖仲恺何香凝纪念馆";if(u< -167&&v<-263&&v>-310)return '北区 · 乐干楼'
 if(u< -139&&u>-162&&v<-299&&v>-318)return '北区 · 廖仲恺先生纪念碑'
 if(u< -160&&v<-227&&v> -262)return '北区 · 煦苑食堂'
 if(u< -89&&u>-133&&v<-274&&v>-312)return '北区 · 篮球场'
 if(u>-23&&u<18&&v<-173&&v>-196)return '北区 · 英东楼前'
 if(u>20&&u<30&&v<-128&&v>-140)return "北区 · 办事大厅"; if(u< -50&&u>-117&&v<-207&&v>-227)return "北区 · 学生宿舍"; if(u>13&&u<36&&v< -78&&v>-108)return '北区 · 行政楼前'
 if(u>42&&u<69&&v> -28&&v< -10)return '海珠校区 · 正门'
 if(player.x>130&&player.z< -22&&player.z> -74)return '北区 · 仲恺科技孵化园'
 let [libX,libZ]=libLocal(player.x,player.z);if(libX> -19&&libX<17&&libZ> -13.5&&libZ<12.6)return libZ< -2.83?'图书馆 · 借阅厅':libZ<1.6?'图书馆 · 门廊':'图书馆 · 馆前';if(libX>=-19&&libX<6.45&&libZ>=12.6&&libZ<35)return '图书馆 · 草坪'
 let {x,z}=player
 if(abs(z)<18.5)return abs(z)<13.7&&x<17.75?'仲恺路天桥':'仲恺路'
 if(z>0){
 if(z<24&&abs(x-66)<10)return '南区 · 学生公寓入口'
 if(z<65)return x<107?'南区 · 篮球场':x<151?'南区 · 网球场':'南区 · F 栋'
 if(x<71&&z>73)return z<79&&x<49?'南区 · 瑞苑食堂':'南区 · D 栋'
 return '南区 · 学生公寓'
 }
 if(z> -84)return x>66?'北区 · 紫荆园':z> -30?'海珠校区 · 正门':'北区 · 林荫校道'
 if(z< -326)return '北区 · 北门'
 if(x> -143.3&&x< -130&&z>= -277&&z< -259)return '北区 · 何香凝雕塑'
 if(x> -143.3&&x< -128&&z< -277)return '北区 · 北门校道'
 if(z< -264)return x< -140&&x> -170&&z> -295?'廖仲恺何香凝纪念馆':'北区 · 东沙街一带'
 if(x< -50){
 if(z> -208)return x< -121?'北区 · 风雨球场':'北区 · 田径场'
 if(x< -166)return '北区 · 煦苑食堂'
 if(x< -109&&z< -231)return '北区 · 何香凝艺术设计学院'
 return '北区 · 学生宿舍'
 }
 if(z< -189)return '北区 · 英东楼'
 if(x>35&&z< -142)return '北区 · 图书馆'
 if(x>43&&z< -112)return '北区 · 科学楼'
 if(z> -108)return '北区 · 行政楼前'
 if(x< -35)return '北区 · 田径场东侧'
 if(z< -162)return '北区 · 教学楼后园'
 return z< -128-.387*(x-8)?'北区 · 教学楼':'北区 · 行政楼'
}

const initial=()=>({stamps:[],target:0,minute:490,grown:false,meal:'',book:'',basket:0,cat:0,parcel:false,visited:false,extra:false,food:'',player:startPos()})
let state=initial(),saveId='zy-haizhu-north-v1',hasSave=false
try{let s=JSON.parse(localStorage.getItem(saveId));if(s&&Array.isArray(s.stamps)&&s.player){state=s;hasSave=true}}catch{}
if(hasSave&&state.player){
 const p=state.player
 for(const [id,x,z,yaw,pitch] of [[10,-127,-339,.218,.142],[8,-123,-226,-.786,.349],[8,-135.8,-275,-3.043,.244]]){
 if(p.x===x&&p.z===z&&p.yaw===yaw&&p.pitch===pitch){
 const [,a,b,c,d]=vistas[id]
 Object.assign(p,{x:a,z:b,yaw:c,pitch:d})
 }
 }
}
let player=state.player,mode='home',ready=false,shot=null,shooting=false,shotTime=0,aim=0,keys={},move=[0,0],cursor=null,touch='ontouchstart' in window&&matchMedia('(pointer:coarse)').matches,near=-1,route=[],tracked=-1,distances,stepTime=0,walk=0,seat=null,playtime=0,ending=false,saveOK=true
let soundOn=false,volumeCtx,wind,windGain,nextBird=4,notes=0

$('spot').value=arrival
function save(){
 if(!ready)return
 try{localStorage.setItem(saveId,JSON.stringify(state));saveOK=true}catch{saveOK=false}
}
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
$('sound').onclick=toggleAudio;$('full').onclick=full

function clockText(){
 let m=floor(state.minute)%1440
 return String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
}
const stride=440,nGrid=440*520,grid=new Uint8Array(nGrid),adj=new Uint8Array(nGrid),costGrid=new Uint8Array(nGrid),delta=[1,-1,stride,-stride]
function idFor(x,z){return (Math.round(z)+365)*stride+Math.round(x)+225}
function cell(i){return [i%stride-225,floor(i/stride)-365]}
let navReady=false
function makeWalkGraph(){
 costGrid.fill(6)
 function markStreet(x,z,X,Z,w){
 let l=hypot(X-x,Z-z),steps=Math.ceil(l*1.3)
 for(let i=0;i<=steps;i++){
 let u=x+(X-x)*i/steps,v=z+(Z-z)*i/steps
 for(let m=Math.ceil(u-w);m<=u+w;m++)for(let n=Math.ceil(v-w);n<=v+w;n++){
 if((m-u)**2+(n-v)**2<w*w)costGrid[idFor(m,n)]=2
 }
 }
 }
 for(let [p,w] of paths2)along(p,(x,z,X,Z)=>markStreet(x,z,X,Z,w*.4))
 for(let d of [-1,1]){
 markStreet(18,d*12,0,d*12,1.18)
 markStreet(18,d*12,19,d*15,1.64)
 markStreet(19,d*15,92,d*15,1.56)
 markStreet(56*(d===1?1:.98)+(d>0?10:0),15*d,d>0?66:55,21*d,1.89)
 }
 markStreet(0,12,0,-12,1.2)
 markStreet(2,-155,5,-136,1.47)
 markStreet(-2,-153,5,-136,1.4)
 for(let i=0;i<nGrid;i++)if(grid[i]){
 let [x,z]=cell(i)
 if(grid[i+1]&&free(x+.5,z)&&free(x+.25,z)&&free(x+.75,z)){adj[i]|=1;adj[i+1]|=2}
 if(grid[i+stride]&&free(x,z+.5)&&free(x,z+.25)&&free(x,z+.75)){adj[i]|=4;adj[i+stride]|=8}
 }
 navReady=true
}
function nearest(x,z){
 let q=idFor(x,z),best=Infinity,rtn=q
 for(let r=0;r<=4;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
 if(max(abs(i),abs(j))!==r)continue
 let k=q+i+j*stride
 if(!adj[k])continue
 let [a,b]=cell(k),d=hypot(a-x,b-z)
 if(d<best&&clearLine([x,z],[a,b])){best=d;rtn=k;if(d<.71)return k}
 }
 return rtn
}
function findRoute(){
 let ix=state.target
 if(ix<0){route=[];return}
 if(!navReady)makeWalkGraph()
 let [,,tx,tz]=tasks[ix],goal=nearest(tx,tz)
 if(tracked!==ix){
 tracked=ix;distances=new Int32Array(nGrid);distances.fill(99999)
 let buckets=[[goal]];distances[goal]=0
 for(let d=0;d<buckets.length;d++){
 let b=buckets[d];if(!b)continue
 for(let q of b){
 if(distances[q]!==d)continue
 let val=d+costGrid[q]
 for(let j=0;j<4;j++)if(adj[q]&(1<<j)){
 let n=q+delta[j]
 if(distances[n]>val){
 distances[n]=val
 if(!buckets[val])buckets[val]=[]
 buckets[val].push(n)
 }
 }
 }
 }
 }
 let x=player.x,z=player.z,i=nearest(x,z),raw=[[x,z]],budget=[0]
 if(distances[i]===99999){route=clearLine([x,z],[tx,tz])?[[x,z],[tx,tz]]:[];return}
 raw.push(cell(i));budget.push(hypot(x-raw[1][0],z-raw[1][1])*costGrid[i])
 while(distances[i]>0){
 let opt=Infinity,k=i
 for(let j=0;j<4;j++)if(adj[i]&(1<<j)){
 let n=i+delta[j];if(distances[n]+costGrid[n]!==distances[i])continue
 let [a,b]=cell(n),v=hypot(a-tx,b-tz)
 if(v<opt){opt=v;k=n}
 }
 if(k===i)break
 i=k;raw.push(cell(i));budget.push(budget.at(-1)+costGrid[i])
 }
 raw.push([tx,tz]);budget.push(budget.at(-1)+3);route=[raw[0]]
 let k=0
 while(k<raw.length-1){
 let j=min(raw.length-1,k+54)
 while(j>k+1&&!clearLine(raw[k],raw[j],(budget[j]-budget[k])*1.18+4))j--
 route.push(raw[j]);k=j
 }
}
function clearLine([x,z],[a,b],budget=Infinity){
 let dx=a-x,dz=b-z,d=hypot(dx,dz),n=Math.ceil(d*8.4)
 let cost=0
 for(let i=1;i<n;i++){
 let u=x+dx*i/n,v=z+dz*i/n
 if(!free(u,v))return false
 if(i%6===0&&(cost+=costGrid[idFor(u,v)]*6*d/n)>budget)return false
 }
 return true
}

let basePlan=null,guideTab=0,onFoot=false
const planW=800,planH=1192,scalePlan=1.91
function mapXY(x,z){
 return [planW/2+scalePlan*(x*cos(tilt)-z*sin(tilt)-12),planH/2+scalePlan*(x*sin(tilt)+z*cos(tilt)+110)]
}
function makePlan(){
 let c=document.createElement('canvas'),k=2
 c.width=planW*k;c.height=planH*k
 let g=c.getContext('2d')
 g.scale(k,k)
 g.fillStyle='#eae8dd';g.fillRect(0,0,planW,planH)
 g.lineJoin='round';g.lineCap='round'
 function path(P,fill,edge,w=1){
 g.beginPath();for(let [x,z] of P)g.lineTo(...mapXY(x,z))
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke()}
 }
 function disk(x,z,r,c){g.beginPath();g.arc(...mapXY(x,z),r,0,TAU);g.fillStyle=c;g.fill()}
 function rect(x,z,w,d,fill,edge='#fffbea',s=1.4){path(polyrect(x,z,w,d),fill,edge,s)}
 const road=(P,c,w)=>path(P,null,c,w*scalePlan)
 for(let i=-5;i<6;i++)road([[i*55,-500],[i*55,300]],'#f4f3e9',2.8)
 for(let i=-11;i<7;i++)road([[-360,i*42],[360,i*42]],'#f4f3e9',2.8)
 for(let [p] of mapBlocks)path(p,'#dcdacf','#eae8db',1.7)
 for(let p of zones)path(p,'#e7efcf','#82a98f',4)
 g.save();g.beginPath()
 for(let p of zones){g.moveTo(...mapXY(...p[0]));for(let pt of p)g.lineTo(...mapXY(...pt));g.closePath()}
 g.clip()
 for(let [p,c] of grounds)path(p,c,'#fcfae9',1)
 for(let [a,w,b] of paths2)road(a,'#d4d3bf',w+1.54)
 for(let [a,w,b] of paths2)road(a,b?'#fff7e0':'#fffef5',w)
 for(let i=0;i<6;i++){
 let x=[35,54,78,97,116,134][i]
 rect(x,41,14,26,'#ffffff08');road([[x-7,41],[x+7,41]],'#eef6eb',.55)
 }
 for(let [r,col] of [[31,'#c47457'],[29.1,'#f5c7af'],[28.6,'#bf7259'],[26.7,'#ecc19f'],[26.1,'#b46c52'],[24.8,'#8eb775']])road([[-88,-183],[-88,-127]],col,r*2)
 rect(-88,-155,45.5,78,'#75a86f')
 road([[-111,-155],[-65,-155]],'#fffcea',.66)
 for(let z of [-188,-122])rect(-88,z,26,11,'#78ad71')
 for(let [p,c] of mapBlocks)path(p,c,'#fff8e9',1.8)
 for(let [x,z,k,t] of trees)disk(x,z,(t===1?3.8:5.9)*k,t===2?'#e89f96c9':'#609e68b9')
 disk(23,-99,10,'#709858');disk(23,-99,5,'#f6e6b4')
 disk(-138,-264,9,'#89533e');disk(-138,-264,5,'#fffdf1')
 g.restore()
 for(let p of fences)road(p,'#80978b',.98)
 road([[-310,0],[290,0]],'#fffcf1',33)
 road([[-310,0],[290,0]],'#b9c0be',22)
 for(let z of [-5,0,5])road([[-310,z],[290,z]],'#fffff7',.72)
 let over=[[17.7,12],[0,12],[0,-12],[17.7,-12]]
 for(let [c,w] of [['#fffdfa',7.5],['#925a37',5.4],['#f5b647',3.3]])road(over,c,w)
 for(let [x,z] of [[55,-18],[66,18],[-124,-351]])rect(x,z,12,3.4,'#215d58')
 return c
}
const labels=[
 [-124,-352,'北门',26],[-184,-289,'乐干楼'],[-149,-307,'纪念碑',17],[160,-49,'科技楼',22],[-153,-277,'纪念馆'],[-68,-300,'教工住宅',20],[-112,-289,'球场',18],
 [-182,-242,'煦苑'],[-137,-247,'艺设楼'],[-138,-220,'30栋',19],[-85,-228,'学生宿舍'],[-6,-207,'英东楼',24],
 [-140,-163,'风雨球场'],[-88,-155,'田径场',24],[1,-141,'教学楼'],[16,-115,'行政楼'],[51,-162,'图书馆'],[59,-132,'科学楼',19],
 [25,-98,'铜像',18],[96,-50,'紫荆园'],[55,-24,'正门',24],[-19,1,'天桥'],[65,18,'南区入口',18],
 [46,41,'篮球场',19],[125,41,'网球场',19],[174,42,'F 栋'],[46,85,'瑞苑食堂',19],[44,114,'D 栋',24],[43,141,'E 栋',18],[105,130,'C 栋'],[169,85,'A 栋'],[169,114,'B 栋']
]
function drawMap(canvas,mini,printMode=false){
 let g=canvas.getContext('2d'),w=canvas.width,h=canvas.height,S=mini?2.2:w/planW,[u,v]=mapXY(player.x,player.z)
 if(!basePlan)basePlan=makePlan()
 g.save()
 if(mini)g.translate(w/2-u*S,h/2-v*S)
 g.scale(S,S)
 g.fillStyle='#eae8dd';g.fillRect(-120,-120,planW+240,planH+240)
 g.drawImage(basePlan,0,0,planW,planH)
 g.textAlign='center';g.textBaseline='middle';g.lineJoin=g.lineCap='round'
 let dot=(x,y,r,col,border)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=col;g.fill();if(border){g.strokeStyle=border;g.lineWidth=2.7;g.stroke()}}
 let label=(x,y,t,sz,col='#24483e',border='#fffdf1')=>{
 g.font='bold '+sz+'px "Microsoft YaHei", sans-serif';g.lineWidth=sz*.231;g.strokeStyle=border
 if(border)g.strokeText(t,x,y)
 g.fillStyle=col;g.fillText(t,x,y)
 }
 if(!mini){
 if(flight||guideTab===0||printMode){
 for(let [x,z,name,size] of labels)label(...mapXY(x,z),name,size||21)
 let [ax,ay]=mapXY(-138,-264)
 label(ax+53,ay+1,'何香凝像',18,'#85482c')
 }
 else for(let [x,z,name,size] of labels)if(['正门','北门','田径场','英东楼','D 栋','艺设楼','南区入口','行政楼','风雨球场','学生宿舍','网球场'].includes(name))label(...mapXY(x,z),name,size||20)
 label(638,246,'北 区',42,'#467769');label(166,982,'南 区',42,'#467769')
 g.save();g.translate(...mapXY(-98,0));g.rotate(tilt);label(0,0,'仲  恺  路',25,'#495c60');g.restore()
 g.fillStyle='#215c51';g.fillRect(57,1110,50*scalePlan,5);g.fillRect(57,1103,4,12);g.fillRect(57+50*scalePlan,1103,4,12)
 label(104,1081,'约 50 m',22)
 }
 if(!flight&&!printMode&&route.length>1){
 g.beginPath();for(let p of route)g.lineTo(...mapXY(...p))
 g.strokeStyle='#fffdf1';g.lineWidth=mini?5.8:8;g.stroke();g.lineWidth=mini?3.8:5.2;g.strokeStyle='#e88820';g.setLineDash([8,6]);g.stroke();g.setLineDash([])
 }
 if(!printMode)tasks.slice(0,10).forEach(([n,,x,z],i)=>{
 let [a,b]=mapXY(x,z),hit=i===state.target
 if(!mini&&!guideTab){if(hit)dot(a,b,8,'#ef9c28','#fffdf1');return}
 let r=mini?hit?8:6:18
 dot(a,b,r,hit?'#e68d1f':state.stamps.includes(i)?'#288b65':i<6?'#205b51':'#956a49','#fffdf0')
 label(a,b,i<6?String(i+1):['驿','猫','食','馆'][i-6],mini?r*1.36:22,'white',null)
 })
 if(!printMode){
 if(state.target>=landmarkStart){let p=tasks[state.target];dot(...mapXY(p[2],p[3]),mini?7:11,'#ef9120','white')}
 g.save();g.translate(u,v);g.rotate(player.yaw+tilt)
 const r=mini?7.5:12
 g.fillStyle='#116bd533';g.beginPath();g.moveTo(0,0);g.arc(0,0,r*3.3,-2.23,-.91);g.fill()
 dot(0,0,r,'#175db0','white')
 g.beginPath();g.moveTo(0,-r*2.42);g.lineTo(r*.74,-r*.85);g.lineTo(-r*.74,-r*.85);g.closePath();g.fillStyle='#175db0';g.fill()
 g.restore()
 }
 g.restore()
 g.save()
 g.scale(mini?.81:w/planW,mini?.81:w/planW)
 g.translate(mini?210:722,mini?49:90)
 g.fillStyle='#23594e';g.beginPath();g.moveTo(0,-24);g.lineTo(13,19);g.lineTo(0,10);g.lineTo(-13,19);g.closePath();g.fill()
 g.textAlign='center';g.textBaseline='middle';label(0,-38,'N',24,'#164b46')
 g.restore()
}
function mapOpen(){
 if(mode==='map'){resume();return}
 if(mode!=='play')return
 cancelSpecial();findRoute()
 dialog('<div id="mapbody"><canvas id="chart" width="1200" height="1788" aria-label="海珠校区游戏地图"></canvas><div id="tour">'+heading('map','仲恺农业工程学院','海珠校区导览')+'<div id="tabs"><button id="vis">校园地标</button><button id="questlist">集章路线　'+state.stamps.length+'/6</button></div><div id="opts"></div><div class="duo"><button class="light" id="wander">'+(state.target<0?'恢复引导':'自由漫游')+'</button>'+(state.stamps.length===6?'<button class="action" id="end">纪念卡</button>':'')+'</div></div></div>','wide','map')
 let c=$('chart')
 function guideTo(i){state.target=i;resume();toast('步行引导  ·  '+tasks[i][1]+' / '+tasks[i][0])}
 function jump(i){
 let [name,x,z,yaw,pitch]=vistas[i]
 if(onFoot){guideTo(landmarkStart+i);return}
 libView=i===4?0:-1
 Object.assign(player,{x,z,yaw,pitch});state.target=-1
 resume();toast('已到达 · '+name+'　自由漫游')
 }
 function tab(n){
 guideTab=n;drawMap(c,false)
 $('vis').classList.toggle('active',!n);$('questlist').classList.toggle('active',!!n)
 if(!n){
 $('opts').innerHTML='<div class="howgo"><span>前往方式</span><button id="quick" class="'+(onFoot?'':'pick')+'">直接到达</button><button id="byfoot" class="'+(onFoot?'pick':'')+'">步行导航</button></div><div class="stops">'+vistas.map(([name],i)=>'<button data-stop="'+i+'">'+name+'</button>').join('')+'</div>'
 $('quick').onclick=()=>{onFoot=false;tab(0)}
 $('byfoot').onclick=()=>{onFoot=true;tab(0)}
 for(let e of $('opts').querySelectorAll('[data-stop]'))e.onclick=()=>jump(+e.dataset.stop)
 }else{
 $('opts').innerHTML='<small class="tips">选择任务或地图圆标，跟着金色引导步行前往。</small><div id="stamps">'+tasks.slice(0,6).map(([name,place],i)=>'<button class="stamp '+(state.stamps.includes(i)?'done ':'')+(state.target===i?'selected':'')+'" id="task'+i+'"><b>'+(state.stamps.includes(i)?icon('tick'):i+1)+'</b><div><bdi style="font-weight:bold">'+name+'</bdi><small>'+place+'</small></div><strong>'+(state.target===i?'引导中':state.stamps.includes(i)?'已收集':'前往')+'</strong></button>').join('')+'</div>'
 for(let i=0;i<6;i++)$('task'+i).onclick=()=>guideTo(i)
 }
 }
 $('vis').onclick=()=>tab(0);$('questlist').onclick=()=>tab(1);tab(guideTab)
 c.onclick=e=>{
 let rect=c.getBoundingClientRect(),s=min(rect.width/planW,rect.height/planH)
 let x=(e.clientX-rect.x-rect.width/2)/s+planW/2,z=(e.clientY-rect.y-rect.height/2)/s+planH/2
 let best=guideTab?39:55,k=-1
 let list=guideTab?tasks.slice(0,10).map(t=>t.slice(2,4)):[[55,-19],[43,-58],[17,-109],[1,-141],[51,-162],[-6,-207],[-88,-155],[-140,-163],[-137,-247],[-153,-276],[-124,-352],[0,0],[66,18],[45,100],[46,41],[109,80]]
 list.forEach(([u,v],i)=>{let [a,b]=mapXY(u,v),d=hypot(a-x,b-z);if(d<best){best=d;k=i}})
 if(!guideTab){
 let [ax,ay]=mapXY(-138,-264)
 if(x>=ax-8&&x<ax+98&&abs(z-ay)<13)k=8
 }
 if(k>=0)guideTab?guideTo(k):jump(k)
 }
 $('wander').onclick=()=>{state.target=state.target<0?(nextTask()===-1?1:nextTask()):-1;resume()}
 if($('end'))$('end').onclick=finish
}

function stop(){resetTurn();keys={};move=[0,0];cursor=null;$('thumb').style.transform=''}
// All game camera input is consumed once, before walking and rendering. No
// angle queue survives a frame, even if the browser sends a large batch.
const DEG=PI/180, inputLimit=22*DEG, frameLimit=18*DEG
let turnX=0,turnY=0,turnSize=0,turnPending=null,turnSource=''
let frameDX=0,frameDY=0,frameRejected=false,turnLast=-Infinity
