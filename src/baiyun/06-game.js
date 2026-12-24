function visit(i){
 let v=spots[i]
 if(state.ride)parkRide()
 Object.assign(player,{x:v.x,z:v.z,pitch:v.pitch,yaw:v.yaw})
 state.tour=null;state.target=-1;speed=0;route=[];resetTurn();race=0
}

const empty=()=>({player:{x:P(412,-100)[0],z:P(412,-100)[1],yaw:PI-.51,pitch:.161},stamps:[],meters:0,target:-1,ride:0,park:null,minute:505,book:'',food:'',lookMode:'mouse',turnGuard:true})
const saveId='zy-baiyun-v3'
let state=empty(),saveOK=true
try{let o=JSON.parse(localStorage.getItem(saveId));if(o&&o.player&&Array.isArray(o.stamps))state={...state,...o}}catch{}
// Only carry across progress. Previous coordinates, targets and parked bikes
// belong to the old, straightened map. Leave the original save untouched.
try{
 if(!localStorage.getItem(saveId)){
  const old=JSON.parse(localStorage.getItem('zy-baiyun-v2')||localStorage.getItem('zy-baiyun-v1'))
  if(Array.isArray(old?.stamps))for(const k of ['meters','stamps','food','book','minute','lookMode','turnGuard']){
   if(old[k]!=null)state[k]=old[k]
  }
 }
}catch{}
let player=state.player,ready=false,mode='home',clean=false,keys={},move=[0,0],cursor=null,touch=matchMedia('(pointer:coarse)').matches,shooting=false,speed=0,lean=0,route=[],last=0,note=0,nextSave=0,lastRoute=-1,nextHud=0,steps=0,near=null,race=0,racetime=0
let soundOn=false,volumeCtx,wind,windGain,nextBird=0
const distText=d=>d>999?(d/1000).toFixed(2)+' km':Math.round(d)+' m'
const btn=(id,title,cls='light')=>'<button id="'+id+'" class="'+cls+'">'+title+'</button>'
function save(){
 if(!ready)return
 try{localStorage.setItem(saveId,JSON.stringify(state));saveOK=true}catch{saveOK=false}
}
function notice(t,d=3.2){note=viewTime+d;$('note').textContent=t;$('note').hidden=false}
function look(x,y){player.yaw+=x;player.pitch=clamp(player.pitch+y,flight?-PI/2:state.ride?-.75:-1.38,flight?.65:state.ride?.85:1.38)}
function stop(){releaseLift();
 resetTurn();keys={};speed=0;lean=0;move=[0,0];cursor=null;$('thumb').style.transform=''
}
function modal(html,kind='info',cls=''){
 mode=kind;stop();save()
 if(document.pointerLockElement)document.exitPointerLock()
 $('overlay').hidden=false
 $('dialog').className=cls
 $('dialog').innerHTML='<button class="close" id="dismiss" title="关闭">'+icon('x')+'</button>'+html
 $('dialog').scrollTop=0
 $('dismiss').onclick=resume
}
function resume(){
 $('overlay').hidden=true;mode='play';last=performance.now();nextHud=lastRoute=0;stop();save();lock()
}
function pause(){
 if(flight){flightMap(true);return}
 if(mode!=='play')return
 modal('<div class="byHeader">白云校区　·　'+areaName()+'</div><h2>歇一会儿</h2><small class="tips">'+(saveOK?'已保存本校区进度':'浏览器未开放本地存储')+'　·　已骑行 '+distText(state.meters)+'</small>'+
 btn('back',icon('play')+'继续漫游','action')+btn('home',icon('map')+'返回首页，切换校区')+
 '<div class="byRow">'+btn('how','游玩指南')+btn('resetpos','回到主校门')+'</div><div class="byRow">'+btn('audio',soundOn?'关闭音效':'开启音效')+btn('maxed','切换全屏')+'</div>'+
 btn('ctrl','视角控制　'+({drag:'按住拖动',keys:'仅方向键',mouse:'跟随鼠标'})[state.lookMode])+btn('level','画质　'+(quality===1?'清晰':'流畅')+'　·　点击切换')+
 '<details class="references"><summary>地图与实景参考</summary><p>白云校区参考学校总平面与卫星影像搭建，结合学生跑步、骑行、去大棚浇水的第一视角和航拍局部校对。地形、部分楼号和小路为近似值。车站和集章为游戏设置。</p>'+linksBy+'</details>','pause')
 $('back').onclick=resume;$('home').onclick=()=>{save();location.reload()}
 $('how').onclick=helpBY;$('resetpos').onclick=()=>{visit(0);resume()}
 $('audio').onclick=()=>{toggleAudio();$('audio').textContent=soundOn?'关闭音效':'开启音效'}
 $('maxed').onclick=full
 $('ctrl').onclick=()=>{state.lookMode={mouse:'drag',drag:'keys',keys:'mouse'}[state.lookMode];mode='play';pause()}
 $('level').onclick=()=>{quality=quality===1?.69:1;resize();render();$('level').textContent='画质　'+(quality===1?'清晰':'流畅')+'　·　点击切换'}
}
function helpBY(){
 modal('<div class="byHeader">白云校区　·　游玩指南</div><h2>从主校门出发</h2><p>门内左侧是第一个骑行点。靠近车架按 E 选车，按 B 或 E 下车。停车后走近可再骑。</p><p>步行用 WASD，Shift 加速。骑行用 W 加速、A / D 转向、S 或空格刹车，Q 按铃。鼠标和方向键也能转向。</p><p>首页选「跟着视频走」可按段导航，到点自动切换目标。按 M 可退出跟走。</p><p>按 M 选地标或骑行点，跟随地面箭头前进。按 R 起飞或返航，空格上升，C 下降，E 落地。按 P 拍照，按 Esc 或右上角暂停可切换校区。触屏用左侧摇杆移动、右侧滑动转向。</p>'+btn('ok','继续漫游','action'))
 $('ok').onclick=resume
}
function closest(){
 let best=null
 let near=(x,z,r,kind,v,title)=>{
 let d=hereBy(x,z)
 if(d<r&&(!best||best.d>d)&&clearLine(player.x,player.z,x,z))best={d,kind,v,title,x,z}
 }
 if(state.ride)return {kind:'ride',title:'停车下车'}
 if(state.park){let p=state.park;near(p.x,p.z,3,'pickup',p,'继续骑'+bikeNames[p.type])}
 for(let p of stops)near(p.x,p.z,6.1,'bikes',p,'解锁单车 / 电动车')
 for(let [i,p] of spots.entries())if(p.action)near(p.x,p.z,i===0?4.3:i===14?3.25:6.8,'place',i,p.action)
 return best
}
function parkRide(){
 let x=player.x,z=player.z
 for(let k of [PI/2,-PI/2,PI,0]){
 let a=player.yaw+k,X=x+sin(a)*1.61,Z=z-cos(a)*1.61
 if(free(X,Z)&&clearLine(x,z,X,Z)&&free(X+.8*sin(player.yaw),Z-.8*cos(player.yaw))&&free(X-.8*sin(player.yaw),Z+.8*cos(player.yaw))){x=X;z=Z;break}
 }
 state.park={x,z,yaw:player.yaw,type:state.ride}
 state.ride=0;stop();tone(600,390,.19);save();notice('已停车　·　走近按 E 可以继续骑')
}
function mount(r){
 state.ride=r;state.park=null;race=0
 player.pitch=clamp(player.pitch,-.13,.07);speed=lean=0
 resume();tone(720,920,.16);tone(1140,1140,.22,.05,.11)
 notice(touch?'已解锁'+bikeNames[r]+'　·　向前推摇杆加速':'已解锁'+bikeNames[r]+'　·　W 加速，A / D 转向，S 刹车，B 下车',4)
}
function bikeMenu(v){
 modal('<div class="byHeader">校园骑行　/　'+v.name+'站</div><h2>选择一辆车</h2><p>免费骑行，随时停车。下车后可以在原地继续骑。</p>'+
 [1,2].map(i=>'<button class="byUnlock" id="get'+i+'">'+bikeIcon(i)+'<span><strong>解锁'+bikeNames[i]+'</strong><small>'+(i===1?'轻快灵活 · 约 20 km/h':'加速更快 · 约 30 km/h')+'</small></span>'+icon('play')+'</button>').join('')+'<small class="tips">车辆与停车点仅用于模拟器。</small>','bike')
 $('get1').onclick=()=>mount(1);$('get2').onclick=()=>mount(2)
}
function stamp(i){
 if(i>=12||state.stamps.includes(i))return
 state.stamps.push(i);chime();save()
}
function activity(i){
 let v=spots[i]
 let options=v.options.length?v.options:['继续漫游']
 modal('<div class="byHeader">'+(i<12?'白云集章册　/　'+(state.stamps.includes(i)?'已集章':(i+1)+' of 12'):'校园漫游')+'</div><h2>'+v.name+'</h2><p>'+v.desc+'</p>'+options.map((o,j)=>btn('op'+j,o,options.length===1?'action':'light')).join(''))
 options.forEach((o,j)=>$('op'+j).onclick=()=>{
 if(i>=24&&i<30){photo();return}
 if(i===4&&j!==1||i===9&&j!==2){$('dialog').querySelector('p').textContent='再想一想。'+(i===4?'这种气体由碳和氧组成。':'枝条不用接到另一株植物上，也没有用到花粉。');return}
 if(i===10){race=1;racetime=0;state.tour=null;state.target=-1;route=[];resume();notice('跑向南侧光圈，再折返起点');return}
 if(i===3)state.book=o
 if([5,6,8].includes(i))state.food=o
 stamp(i);resume()
 notice(i===3?'已借阅《'+o+'》':i===11?'浇水成功，田里的幼苗长高了':i===14?'喵～':i===0?'第一站完成　·　穿过校门，左侧可以租车':i<12?v.name+'　·　'+(state.stamps.length===12?'12 枚印章已集齐！':'已集章　'+state.stamps.length+' / 12'):v.name+'　·　打卡成功')
 })
}
function use(){
 if(mode!=='play')return
 let n=closest()
 if(!n){notice('靠近路边 P 牌解锁车辆，或按 M 查找目的地');return}
 if(n.kind==='ride')parkRide()
 else if(n.kind==='pickup')mount(n.v.type)
 else if(n.kind==='bikes')bikeMenu(n.v)
 else activity(n.v)
}
function photo(){
 clean=true;render()
 let snap=document.createElement('canvas')
 snap.width=screen3d.width;snap.height=screen3d.height+Math.round(snap.width*.063)
 let g=snap.getContext('2d')
 g.fillStyle='#fff9e9';g.fillRect(0,0,snap.width,snap.height);g.drawImage(screen3d,0,0)
 g.fillStyle='#174b41';g.font='bold '+Math.floor(snap.width*.024)+'px KaiTi,serif';g.fillText('仲园漫游   /   白云校区   ·   '+areaName(),snap.width*.033,snap.height-snap.width*.023)
 let uri=snap.toDataURL('image/png');clean=false
 modal('<img style="width:100%;display:block;border-radius:14px" src="'+uri+'"><a class="action" download="白云校区-'+areaName()+'.png" href="'+uri+'">'+icon('save')+' 保存明信片</a>','picture','photo')
 savePostcard(document.querySelector('#overlay a[download]'))
}
function walkBy(x,z){
 let n=max(1,Math.ceil(hypot(x,z)/.18)),a=player.x,b=player.z
 for(let j=0;j<n;j++){
 if(free(player.x+x/n,player.z))player.x+=x/n
 if(free(player.x,player.z+z/n))player.z+=z/n
 }
 return hypot(player.x-a,player.z-b)
}
function step(dt){
 flushTurn(dt)
 let drive=+!!keys.KeyW-!!keys.KeyS-move[1],side=+!!keys.KeyD-!!keys.KeyA+move[0],r=player.yaw
 if(state.ride)rideStep(dt,clamp(drive,-1,1),clamp(side,-1,1))
 else{
 let d=dt*(keys.ShiftLeft||keys.ShiftRight||touch&&hypot(...move)>.94?5.9:3.35)/max(1,hypot(side,drive))
 let moved=walkBy((sin(r)*drive+cos(r)*side)*d,(-cos(r)*drive+sin(r)*side)*d)
 steps+=moved;speed=moved/dt
 }
 eye=[player.x,deckLift(player.x,player.z)+(state.ride===1?1.69:state.ride===2?1.57:1.7)+(state.ride?0:.026*sin(steps*4.21)*min(1,speed)),player.z]
 if(race){
 racetime+=dt
 if(race===1&&hereBy(...raceEnd)<6){race=2;notice('折返！回到起点')}
 if(race===2&&hereBy(...raceStart)<6){race=0;stamp(10);notice('折返完成　·　'+racetime.toFixed(1)+' 秒　已集章')}
 }
}
function extraScene(){
 if(flight)return
 arrows()
 if(state.stamps.includes(11)&&hereBy(...gardenStart)<85)for(let i=0;i<13;i++){
 let x=gardenStart[0]-8+i*1.35
 pole(x,.47,gardenStart[1]+13,.043,1.11,0x69a12f,4)
 ball(x,1.25,gardenStart[1]+13,.31,.122,.18,0x7ab535,5)
 ball(x,1.67,gardenStart[1]+13,.233,.22,.14,0xffc136,7)
 }
 if(clean)return
 for(let [i,p] of spots.entries()){
 if(i>=12||state.stamps.includes(i)||hereBy(p.x,p.z)>52||hereBy(p.x,p.z)<4)continue
 ring(p.x,.13,p.z,1.42,.123,0xffca25,32)
 ball(p.x,1.89+.16*sin(viewTime*2),p.z,.2,.34,.2,0xffc236,4,6)
 }
 if(race){
 let [x,z]=race===1?raceEnd:raceStart
 ring(x,.132,z,4,.33,0xffca20,36)
 pole(x,.15,z,.153,6,0xffd040,6,.14,6)
 }
}
function syncHUD(){
 let v=state.ride,goal=spots[state.target]
 const tour=state.tour,plan=tour&&tourPlans[tour.id]
 const lead=plan?tour.next+'/'+(plan.stops.length-1)+' · ':'前往 '
 $('hour').textContent=String(floor(state.minute/60)).padStart(2,'0')+':'+String(floor(state.minute%60)).padStart(2,'0')
 $('area').textContent=areaName()
 $('count').textContent=state.stamps.length+' / 12'
 $('goal').textContent=race?'折返跑　'+racetime.toFixed(1)+' s':goal?(route.length?lead+goal.name+'　'+distText(hereBy(goal.x,goal.z)):'请回到附近道路，导航将自动继续'):v?bikeNames[v]+'　'+Math.round(speed*3.6)+' km/h':'白云校区 · 自由漫游'
 $('quest').lastElementChild.textContent=race?'朝金色光柱移动':plan&&!v?plan.title+' · 跟随黄箭头':v?'已骑行 '+distText(state.meters)+'　·　'+(touch?'点下车停车':'按 B 停车'):'地图 · 地标 / 骑行点 / 集章'
 near=closest()
 let hint=near?.title||''
 if(!near&&!v){
 let s=stops.find(s=>hereBy(s.x,s.z)<40)
 if(s)hint='P　'+s.name+'骑行点　'+distText(hereBy(s.x,s.z))
 }
 $('hint').hidden=!hint||!!v&&!touch;$('hint').innerHTML=(near&&!touch?'<kbd>E</kbd> ':'')+hint
 $('use').textContent=v?'下车':'互动'
 let txt=v?'R 起飞　 W 加速　 A / D 转向　 S 刹车　 Shift 加速骑行　 Q 按铃　 B 下车　 M 地图':'W A S D 移动　 R 起飞　 Shift 跑步　 E 互动 / 解锁　 M 地图　 P 拍照　 Esc 暂停'
 if($('keys').textContent!==txt)$('keys').textContent=txt
 $('note').hidden=viewTime>note
 let target=race?(race===1?raceEnd:raceStart):route[1]
 $('direction').hidden=!target
 if(target){
 let [x,z]=target,angle=bearing(player.x,player.z,x,z)-player.yaw
 $('direction').innerHTML='<i style="transform:rotate('+angle+'rad)">↑</i> '+distText(hereBy(x,z))
 }
 drawBY($('small'),true)
}
function tick(dt){
 if(flight){
  viewTime+=dt
  
  stepFlight(dt);return
 }
 viewTime+=dt;state.minute+=dt*.4;if(state.minute>1110)state.minute=470
 dusk=clamp((state.minute-977)/110,0,1)
 step(dt)
 if(viewTime>=lastRoute){lastRoute=viewTime+.41;updateRoute()}
 if(viewTime>=nextHud){nextHud=viewTime+.08;syncHUD()}
 if(viewTime>nextSave){save();nextSave=viewTime+3}
 if(soundOn&&windGain)windGain.gain.value=.068+.018*speed
 if(soundOn&&viewTime>nextBird){nextBird=viewTime+range(6,13);tone(1750,2400,.19,.024);tone(2110,1570,.23,.02,.22)}
 render()
}
function frame(t){
 requestAnimationFrame(frame)
 if(mode!=='play'||document.hidden)return
 let dt=clamp((t-last)/1000,.001,.092);last=t;tick(dt)
}

function startBY(){
 mode='loading';$('veil').hidden=false;lock()
 try{
 for(let el of document.querySelectorAll('#hud [data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon))
 $('hud').insertAdjacentHTML('beforeend','<div id="direction" hidden></div>')
 $('quest').firstElementChild.childNodes[1].textContent='白云集章册'
 initGL();world();resize()
 if(Object.hasOwn(tourPlans,arrival))startTour(arrival)
 else if (arrival!=='last') {
   const i=arrival==='bike'?spots.findIndex(p=>p.station):Number(arrival)
   if (spots[i]) visit(i)
 }
 if(!free(player.x,player.z))Object.assign(player,empty().player)
 $('cover').hidden=true;$('hud').hidden=false;$('touch').hidden=!touch;$('keys').hidden=touch
 $('hint').onclick=$('use').onclick=use
 $('radar').onclick=$('map').onclick=()=>mapOpen()
 $('quest').onclick=()=>mapOpen('stamp')
 $('pause').onclick=pause;$('camera').onclick=photo
 if(localStorageSafe('zk-sound')==='yes')toggleAudio()
 mode='play';ready=true;last=performance.now()
 wireFlight(true)
 if(arrival.startsWith('sky'))beginFlight(Number(arrival.slice(3)),true)
 else if(!state.ride&&player.z<1)notice('进门左侧有单车和电动车　·　靠近 P 牌'+(touch?'点互动':'按 E'),5)
 tick(.002);requestAnimationFrame(frame)
 }catch(e){console.error(e.stack);modal('<h2>场景未能启动</h2><p>'+e.message+'</p>'+btn('reload','返回首页','action'));$('reload').onclick=()=>location.reload()}
 $('veil').hidden=true
}
function controls(){
 window.addEventListener('resize',()=>{if(ready){resize();render()}})
 window.addEventListener('pagehide',save)
 window.addEventListener('blur',()=>{stop();save()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(mode==='play')pause();if(soundOn)volumeCtx.suspend()}else if(soundOn)volumeCtx.resume()})
 document.addEventListener('pointerlockchange',()=>{
 resetTurn();cursor=null
 if(!document.pointerLockElement&&mode==='play'&&!touch)pause()
 if(document.pointerLockElement&&mode!=='play'&&mode!=='loading')document.exitPointerLock()
 })
 document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return
 let k=e.code
 if(k==='Escape'&&!e.repeat){e.preventDefault();mode==='play'?pause():resume();return}
 if(k==='KeyM'&&mode==='map'&&!e.repeat){resume();return}
 if(mode!=='play')return
 if(k.startsWith('Arrow')||k==='Space')e.preventDefault()
 if(k==='Space'&&e.target?.tagName==='BUTTON')e.target.blur()
 keys[k]=true
 if(e.repeat)return
 if(skyInput(k))return
 if(k==='KeyM')mapOpen()
 if(k==='KeyE'||k==='KeyB'&&state.ride||k==='Space'&&!state.ride)use()
 if(k==='KeyP')photo()
 if(k==='KeyF')full()
 if(k==='KeyH')helpBY()
 if(k==='KeyQ'&&state.ride){
 if(!soundOn)toggleAudio()
 tone(1210,1130,.39,.08);tone(1760,1650,.35,.07,.084);notice('叮铃！',.72)
 }
 })
 document.addEventListener('keyup',e=>{keys[e.code]=false})
 document.addEventListener('mousemove',e=>{
 if(mode==='play'&&document.pointerLockElement===screen3d)mouseTurn(e.movementX,e.movementY,e.timeStamp,'locked')
 })
 screen3d.onpointerdown=e=>{
 if(mode!=='play'||document.pointerLockElement)return
 if(e.pointerType!=='touch'&&(e.button!==0||state.lookMode==='keys'))return
 if(e.pointerType==='touch'){touch=true;$('touch').hidden=false;$('keys').hidden=true}
 resetTurn();cursor={x:e.clientX,y:e.clientY,id:e.pointerId,drag:false,finger:e.pointerType==='touch'};screen3d.setPointerCapture(e.pointerId)
 }
 screen3d.onpointermove=e=>{
 if(!cursor||cursor.id!==e.pointerId||document.pointerLockElement)return
 if(!cursor.finger&&!(e.buttons&1)){cursor=null;resetTurn();return}
 let dx=e.clientX-cursor.x,dy=e.clientY-cursor.y
 if(hypot(dx,dy)>1)cursor.drag=true
 mouseTurn(dx,dy,e.timeStamp,cursor.finger?'touch':'drag');cursor.x=e.clientX;cursor.y=e.clientY
 }
 screen3d.onpointerup=e=>{if(cursor&&cursor.id===e.pointerId){if(!cursor.drag&&!touch)lock();cursor=null}}
 screen3d.onpointercancel=screen3d.onlostpointercapture=e=>{if(cursor&&cursor.id===e.pointerId){cursor=null;resetTurn()}}
 const stick=$('stick')
 function steer(e){
 let box=stick.getBoundingClientRect(),x=(e.clientX-box.left-box.width/2)/44,y=(e.clientY-box.top-box.height/2)/44,d=max(1,hypot(x,y))
 move=[x/d,y/d];$('thumb').style.transform='translate('+move[0]*40+'px,'+move[1]*40+'px)'
 }
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);steer(e)}
 stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))steer(e)}
 stick.onlostpointercapture=()=>{move=[0,0];$('thumb').style.transform=''}
 window.addEventListener('contextmenu',e=>e.preventDefault())
}


$('hud').classList.add('byhud')
controls()
requestAnimationFrame(()=>requestAnimationFrame(startBY))
