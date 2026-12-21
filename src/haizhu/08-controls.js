function clearFrameTurn(){
 frameDX=frameDY=0;frameRejected=false;turnPending=null
}
function resetTurn(){
 clearFrameTurn();turnX=turnY=turnSize=0;turnLast=-Infinity;turnSource=''
}
function queueDelta(x,y){
 frameDX+=x;frameDY+=y
 if(hypot(frameDX,frameDY)>52*DEG)frameRejected=true
}
function mouseTurn(dx,dy,stamp,source){
 if(mode!=='play'||shooting||!Number.isFinite(dx)||!Number.isFinite(dy))return
 if(source!=='touch'&&(state.lookMode==='keys'||(source==='locked'&&state.lookMode==='drag')))return
 if(!Number.isFinite(stamp))stamp=performance.now()
 if(source!==turnSource||stamp<turnLast||stamp-turnLast>100)resetTurn()
 turnSource=source;turnLast=stamp
 const gain=source==='locked'?.00244:source==='touch'?.005:.004
 const x=dx*gain,y=-dy*gain,n=hypot(x,y)
 if(!n||frameRejected)return
 // Never combine oversized samples, including two consecutive deltas that
 // point the same way. A fallback drag can also jump when the window moves.
 if(n>inputLimit){turnPending=null;return}
 if(state.turnGuard!==false&&source!=='touch'){
 const p=turnPending
 turnPending=null
 let confirmed=false
 if(p&&stamp-p.time<=36){
 const agreement=(x*p.x+y*p.y)/(n*p.size)
 if(agreement<-.96&&p.size>9*DEG&&abs(p.size-n)<p.size*.18)return
 if(agreement>.56&&n>=p.size*.19&&n<=p.size*4.2){
 queueDelta(p.x,p.y);confirmed=true
 }
 }
 const direction=(x*turnX+y*turnY)/n
 const flip=direction<-.45&&n>max(2.2*DEG,min(7.5*DEG,turnSize*.66))
 const surge=turnSize>0&&n>max(9*DEG,turnSize*4.6+DEG)
 if(!confirmed&&(flip||surge)){
 turnPending={x,y,size:n,time:stamp}
 // Remember only the direction on the next frame. Never carry a delayed
 // displacement forward if a second event hasn't confirmed it in this one.
 turnX=x/n;turnY=y/n;turnSize=n
 return
 }
 }
 queueDelta(x,y)
 turnX=x/n;turnY=y/n;turnSize=max(n,turnSize*.72)
}
function flushTurn(dt){
 let dx=frameRejected?0:frameDX,dy=frameRejected?0:frameDY
 if(frameRejected)resetTurn()
 else clearFrameTurn()
 if(mode!=='play'||shooting)return
 dx+=(Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft))*dt*1.965
 dy+=(Number(!!keys.ArrowUp)-Number(!!keys.ArrowDown))*dt*1.44
 const amount=hypot(dx,dy)
 if(!Number.isFinite(amount)||amount===0)return
 const k=min(1,frameLimit/amount,max(.035,dt*16.75)/amount)
 look(dx*k,dy*k)
}
async function lock(){
 if(touch||state.lookMode==='drag'||state.lookMode==='keys'||document.pointerLockElement||!screen3d.requestPointerLock)return
 resetTurn()
 try{
 if(state.turnGuard!==false){
 try{await screen3d.requestPointerLock({unadjustedMovement:true});return}
 catch(err){
 if(err.name!=='NotSupportedError'&&err.name!=='TypeError')return
 if(document.pointerLockElement||!['play','loading'].includes(mode))return
 }
 }
 await screen3d.requestPointerLock()
 }catch{/* Drag-to-look and arrow keys stay available without pointer lock. */}
}
