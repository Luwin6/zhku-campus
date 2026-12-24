// Run with Node.js from a trusted checkout. Use the same scene generation,
// movement, save migration and routing functions as the browser.
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir=new URL('../src/baiyun/',import.meta.url)
const code=readFileSync(new URL('../flight.js',dir),'utf8')+'\n'+readdirSync(dir).filter(p=>/^\d\d-.+\.js$/.test(p)).sort()
 .map(p=>readFileSync(new URL(p,dir),'utf8')).join('\n')
const start=code.indexOf("$('hud').classList.add('byhud')")
assert(start>0,'Missing browser bootstrap')
const simulate=new Function('document','matchMedia','localStorage','assert',code.slice(0,start)+'\n'+`
sticker=()=>[0,0,1,1]
upload=mesh=bake=()=>{}
world()
assert.equal(stops.length,19)
assert.equal(crossings.length,6)
assert.equal(spots.filter(v=>!v.station).length,64)
assert(clearLine(...raceStart,...raceEnd),'Track obstructed')
assert.equal(state.meters,125)
assert.deepEqual(state.stamps,[0,1])
assert.equal(state.ride,0)
assert.equal(state.target,-1)
assert.equal(state.park,null)
assert.deepEqual([player.x,player.z],[spots[0].x,spots[0].z])
const seen=new Set([0])
let count=0
for(const i of seen){
 const {x,z,r}=graph[i]
 for(const [j,length] of r){
  seen.add(j)
  if(i>=j)continue
  count++
  const dx=graph[j].x-x,dz=graph[j].z-z,n=Math.ceil(length/.3)
  for(const off of [-1.4,0,1.4])for(let k=0;k<=n;k++){
   const u=x+dx*k/n+dz*off/length,v=z+dz*k/n-dx*off/length
   assert(free(u,v),'Road blocked '+i+' → '+j+' at '+u+', '+v)
  }
 }
}
assert.equal(seen.size,graph.length,'Disconnected road graph')
const gate=spots[0]
for(const [i,v] of spots.entries()){
 assert(free(v.x,v.z),v.name+' spawn')
 const path=itinerary(gate.x,gate.z,v.x,v.z)
 assert(path.length,v.name+' unreachable')
 for(let j=1;j<path.length;j++)assert(clearLine(...path[j-1],...path[j]),v.name+' blocked leg '+j)
 visit(i)
 if(v.station)assert.equal(closest()?.kind,'bikes',v.name)
 else if(v.action)assert.equal(closest()?.v,i,v.name)
}
const bridge=crossings[1]
assert.equal(deckLift(bridge.x,bridge.z),rise)
assert.equal(deckLift(...bridge.a),0)
for(const [id,plan] of Object.entries(tourPlans)){
 startTour(id)
 for(const i of plan.stops.slice(1)){
  assert.equal(state.target,i,id+' waypoint')
  assert(route.length>1,id+' empty leg to '+i)
  for(let j=1;j<route.length;j++)assert(clearLine(...route[j-1],...route[j]),id+' blocked leg to '+i)
  const dest=spots[i]
  Object.assign(player,{x:dest.x,z:dest.z})
  updateRoute()
 }
 assert.equal(state.tour,null)
 assert.equal(state.target,-1)
 assert.equal(route.length,0)
 console.log(plan.title,plan.stops.length-1,'legs OK')
}
startTour('runroute')
visit(0)
assert.equal(state.tour,null)
// Run each route in real movement increments. Recompute the navigation
// regularly, including on the return leg of the out-and-back crossing.
keys.KeyW=keys.ShiftLeft=true
for(const [id,plan] of Object.entries(tourPlans)){
 startTour(id)
 const passed=[]
 for(let frame=0;state.tour&&frame<26000;frame++){
  if(frame%13===0)updateRoute()
  if(!state.tour)break
  if(state.tour.next>passed.length)passed.push(state.target)
  assert(route[1],id+' lost route to '+state.target)
  player.yaw=bearing(player.x,player.z,...route[1])
  step(1/30)
 }
 assert.deepEqual(passed,plan.stops.slice(1),id+' waypoint order')
 assert(!state.tour,id+' ended early at '+state.target)
 console.log('Walk OK',id)
}
keys.KeyW=keys.ShiftLeft=false
let passed=0
keys.KeyW=true
for(const {name,a,b} of crossings)for(const [from,to] of [[a,b],[b,a]])for(const ride of [0,1,2]){
 Object.assign(player,{x:from[0],z:from[1],yaw:bearing(...from,...to),pitch:0})
 state.ride=ride
 speed=0
 for(let i=0;i<1800&&hereBy(...to)>1;i++)step(1/60)
 assert(hereBy(...to)<=1,name+' crossing mode '+ride)
 passed++
}
console.log('Baiyun OK:',count,'segments,',spots.length,'destinations,',passed,'crossings. Legacy progress carried over.')
`)
const old={player:{x:0,z:0},stamps:[0,1],meters:125,ride:2,park:{x:4,z:8},target:7}
simulate({getElementById:()=>({})},()=>({matches:false}),{
 getItem(k){return k==='zy-baiyun-v1'?JSON.stringify(old):null}
},assert)
