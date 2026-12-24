// Common flight camera. The ground player stays in the save object until landing.
let flight=null,skyBY=false,skyGrid=null,skyViews=[]
const flightBounds=()=>skyBY?[-639,850,-90,2670]:[-269,254,-412,200]
const skyHeld=new Set()
function bakeRoofs(){
 // A conservative 2 m height field for the camera only. Keep the collision
 // mesh for walking unchanged, including passages underneath elevated decks.
 const x0=-850,z0=-500,width=875,depth=1650
 const cells=new Float32Array(width*depth)
 for(let i=0;i<idx;i+=36){
  const y=max(verts[i+1],verts[i+13],verts[i+25])
  if(y<7)continue
  const a=verts[i],b=verts[i+12],c=verts[i+24],d=verts[i+2],e=verts[i+14],f=verts[i+26]
  const left=max(0,floor((min(a,b,c)-x0)/2)),right=min(width-1,floor((max(a,b,c)-x0)/2))
  const top=max(0,floor((min(d,e,f)-z0)/2)),bottom=min(depth-1,floor((max(d,e,f)-z0)/2))
  for(let j=top;j<=bottom;j++)for(let u=j*width+left,end=j*width+right;u<=end;u++)if(y>cells[u])cells[u]=y
 }
 skyGrid=(x,z)=>cells[floor((z-z0)/2)*width+floor((x-x0)/2)]||0
}
function flightFloor(x,z){return max(10,2.5+(skyGrid?.(x,z)||0))}
function releaseLift(){
 skyHeld.clear()
}
function wireFlight(by){
 skyBY=by
 skyViews=by?[
  ['河湾与宿舍',...P(822,662),112,...P(728,737),-.71,52],
  ['图书馆广场',...P(619,251),94,...P(702,383),-.48,3],
  ['南运动场',...P(1089,1413),142,...P(1166,1566),-.65,10]
 ]:[
  ['海珠北区',-64,-95,117,-115,-248,-.64,6],
  ['图书馆',-26,-113,63,32,-166,-.64,4],
  ['跨路天桥',-68,49,52,1,-12,-.51,0]
 ]
 $('launchSky').onclick=()=>toggleSky()
 $('touchDown').onclick=()=>endFlight(true)
 $('skyTilt').onclick=togglePitch
 for(const id of ['riseSky','sinkSky']){
  const b=$(id)
  b.onpointerdown=e=>{
   if(!flight||mode!=='play')return
   e.preventDefault()
   b.setPointerCapture(e.pointerId)
   skyHeld.add(id)
  }
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>skyHeld.delete(id)
 }
 for(const id of ['map','quest','radar']){
  const original=$(id).onclick
  $(id).onclick=e=>flight?flightMap():original(e)
 }
}
function skyNotify(text){if(skyBY)notice(text,2.4);else toast(text,2.4)}
function toggleSky(){
 if(mode!=='play')return
 if(flight)endFlight(false)
 else beginFlight()
}
function beginFlight(index=-1,fromHome=false){
 if(skyBY&&race){skyNotify('折返跑结束后可以起飞');return}
 if(!skyBY&&shooting){skyNotify('结束投篮后可以起飞');return}
 const preset=skyViews[index]
 if(!flight){
  if(!skyBY)cancelSpecial()
  if(fromHome&&preset){
   if(skyBY)visit(preset[7])
   else{
    const [,x,z,yaw,pitch]=vistas[preset[7]]
    Object.assign(state.player,{x,z,yaw,pitch})
    state.target=-1;route=[];libView=-1
   }
  }
  player={...state.player}
 }
 stop()
 const p=player
 let height=skyBY?79:63
 if(preset){
  const [,x,z,h,tx,tz,pitch]=preset
  Object.assign(p,{x,z,pitch,yaw:atan2(tx-x,z-tz)})
  height=h
 }
 const limit=skyBY?720:350
 height=min(limit,max(height,flightFloor(p.x,p.z)+14))
 flight={y:preset?height:max(eye[1],2),target:height,limit,initial:preset?0:1,
  vx:0,vz:0,vy:0,refresh:0,previous:-.68,blocked:0,fromPitch:p.pitch}
 $('hud').hidden=false
 $('hud').classList.add('inSky')
 $('launchSky').textContent='返航'
 $('launchSky').title='回到起飞处 (R)'
 $('launchSky').setAttribute('aria-pressed','true')
 $('note').hidden=true
 if(skyBY)note=-1
 else notes=-1
 if(preset)skyNotify(preset[0]+' · 空中视角')
 eye=[p.x,flight.y,p.z]
 save()
}
function togglePitch(){
 if(!flight)return
 if(player.pitch< -1.53)player.pitch=flight.previous
 else{flight.previous=player.pitch;player.pitch=-PI/2}
 flight.initial=0
 flight.refresh=0
}
function canLand(x,z){
 if(!free(x,z))return false
 // Require an open exit, including on footbridges and narrow walkways.
 for(let i=0;i<8;i++){
  const dx=cos(i*PI/4),dz=sin(i*PI/4)
  if(free(x+dx*.55,z+dz*.55)&&free(x+dx,z+dz)&&free(x+dx*1.55,z+dz*1.55))return true
 }
 return false
}
function endFlight(land){
 if(!flight)return
 if(land&&!canLand(player.x,player.z)){
  skyNotify('下方无法落地，请移到道路或空地上方')
  return
 }
 if(land){
  Object.assign(state.player,{x:player.x,z:player.z,yaw:player.yaw,pitch:-.055})
  if(!skyBY)libView=-1
 }
 player=state.player
 flight=null
 stop()
 $('hud').hidden=false
 $('hud').classList.remove('inSky')
 $('launchSky').textContent='起飞'
 $('launchSky').title='起飞 (R)'
 $('launchSky').setAttribute('aria-pressed','false')
 if(skyBY){
  nextHud=lastRoute=-1
  step(0);syncHUD()
 }else{
  refresh();movePlayer(0);updateUI()
 }
 skyNotify(land?'已落地':'已回到起飞处')
 save()
}
function skyInput(k){
 if(k==='KeyR'){toggleSky();return true}
 if(!flight)return false
 if(k==='KeyX')togglePitch()
 if(k==='KeyE')endFlight(true)
 if(k==='KeyM'||k==='KeyH')flightMap()
 if(k==='KeyP')photo()
 if(k==='KeyF')full()
 if(k==='KeyV')$('hud').hidden=!$('hud').hidden
 return true
}
function stepFlight(dt){
 const f=flight,p=player
 const oldPitch=p.pitch
 flushTurn(dt)
 if(oldPitch!==p.pitch)f.initial=0
 const vertical=+!!(keys.Space||skyHeld.has('riseSky'))-!!(keys.KeyC||skyHeld.has('sinkSky'))
 const forward=+!!keys.KeyW-!!keys.KeyS-move[1],right=+!!keys.KeyD-!!keys.KeyA+move[0]
 const n=hypot(forward,right),fast=keys.ShiftLeft||keys.ShiftRight||hypot(...move)>.94
 const pace=(skyBY?min(55,12+f.y*.24):min(33,8+f.y*.19))*(fast?2.15:1)/max(1,n)
 const easing=1-Math.exp(-dt*8)
 f.vx+=((forward*sin(p.yaw)+right*cos(p.yaw))*pace-f.vx)*easing
 f.vz+=((-forward*cos(p.yaw)+right*sin(p.yaw))*pace-f.vz)*easing
 if(f.initial){
  f.initial=max(0,f.initial-dt/1.3)
  const t=1-f.initial
  p.pitch=f.fromPitch+(-.68-f.fromPitch)*t*t*(3-2*t)
 }
 if(vertical){
  f.initial=0
  f.vy+=(vertical*min(105,15+f.y*.33)*(fast?1.7:1)-f.vy)*easing
  f.target=f.y+f.vy*dt
 }else{
  f.vy*=Math.exp(-dt*11)
  if(abs(f.vy)>.05)f.target=f.y+f.vy*dt
 }
 f.target=clamp(f.target,flightFloor(p.x,p.z),f.limit)
 f.y=vertical||abs(f.vy)>.05?f.target:f.y+(f.target-f.y)*(1-Math.exp(-dt*3.65))
 const bounds=flightBounds()
 const steps=max(1,Math.ceil(dt*hypot(f.vx,f.vz)))
 for(let j=0;j<steps;j++){
  const x=clamp(p.x+f.vx*dt/steps,bounds[0],bounds[1]),z=clamp(p.z+f.vz*dt/steps,bounds[2],bounds[3])
  if(flightFloor(x,z)<=f.y+.01){p.x=x;p.z=z}
  else if(n>.1){
   if(flightFloor(x,p.z)<=f.y+.01)p.x=x
   else if(flightFloor(p.x,z)<=f.y+.01)p.z=z
   f.blocked=viewTime+.6
  }
 }
 eye=[p.x,f.y,p.z]
 if(viewTime>=f.refresh){
  f.refresh=viewTime+.09
  const az=(Math.round((p.yaw+(skyBY?0:tilt))*180/PI)%360+360)%360
  $('heightSky').textContent=Math.round(f.y)+' m'
  $('bearingSky').textContent='北 东北 东 东南 南 西南 西 西北'.split(' ')[Math.round(az/45)%8]+'  '+String(az).padStart(3,'0')+'°'
  const clear=canLand(p.x,p.z)
  $('touchDown').classList.toggle('clear',clear)
  $('touchDown').textContent=f.blocked>viewTime?'请升高':clear?'在此落地':'下方不可降落'
  $('skyTilt').textContent=p.pitch< -1.53?'斜视':'俯视'
  $('area').textContent=skyBY?areaName():zone()
  $('note').hidden=skyBY?viewTime>note:playtime>notes
  if(skyBY)drawBY($('small'),true)
  else drawMap($('small'),true)
 }
 render()
}
function flightMap(pauseMenu=false){
 if(mode!=='play')return
 $('hud').hidden=false
 const html='<div class="byHeader">空中漫游　·　'+(skyBY?'白云':'海珠')+'校区</div>'+
  '<div class="airMapBody"><canvas id="airMap" width="870" height="'+(skyBY?1452:1296)+'"></canvas><div>'+
  '<button class="action" id="skyResume">继续飞行</button>'+
  skyViews.map(([name],i)=>'<button class="light" id="skyStop'+i+'">'+name+'上空</button>').join('')+
  '<button class="light" id="returnSky">回起飞处　R</button><button class="light" id="skyHome">回到首页</button></div></div>'+
  '<small class="tips">点地图可以飞到对应位置上空。WASD 飞行，Shift 加速，空格上升，C 下降，X 切换俯视，E 在空地落下，P 拍照。进度保存在地面位置。</small>'
 const kind=pauseMenu?'pause':'map'
 if(skyBY)modal(html,kind,'airPanel')
 else dialog(html,'airPanel',kind)
 if(skyBY)drawBY($('airMap'))
 else drawMap($('airMap'),false)
 const chart=$('airMap')
 chart.title='点选要俯瞰的位置'
 chart.onclick=e=>{
  const r=chart.getBoundingClientRect()
  const k=min(r.width/chart.width,r.height/chart.height)
  const tx=.5+(e.clientX-r.left-r.width/2)/(k*chart.width)
  const tz=.5+(e.clientY-r.top-r.height/2)/(k*chart.height)
  if(tx<0||tx>1||tz<0||tz>1)return
  let x,z
  if(skyBY){
   x=(tx-.5)*mapsize
   z=(tz-.5)*chart.height*mapsize/chart.width+mapHeight/2-baseZ
  }else{
   const u=(tx-.5)*planW/scalePlan+12,v=(tz-.5)*planH/scalePlan-110
   x=u*cos(tilt)+v*sin(tilt);z=-u*sin(tilt)+v*cos(tilt)
  }
  const [x0,x1,z0,z1]=flightBounds()
  x=clamp(x,x0,x1);z=clamp(z,z0,z1)
  const h=max(flight.y,flightFloor(x,z)+15,skyBY?80:60)
  player.x=x;player.z=z
  if(player.pitch> -1.53)flight.previous=player.pitch
  player.pitch=-PI/2
  Object.assign(flight,{y:h,target:h,initial:0,vx:0,vy:0,vz:0,refresh:0,blocked:0})
  eye=[x,h,z];resume();skyNotify('已到上空 · 可以切换斜视')
 }
 $('skyResume').onclick=resume
 $('skyHome').onclick=()=>{save();location.reload()}
 $('returnSky').onclick=()=>{resume();endFlight(false)}
 skyViews.forEach((_,i)=>$('skyStop'+i).onclick=()=>{resume();beginFlight(i)})
}
