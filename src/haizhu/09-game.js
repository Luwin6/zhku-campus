function dialog(html,cls='',kind='normal'){
 mode=kind;stop();save()
 if(document.pointerLockElement)document.exitPointerLock()
 $('overlay').hidden=false
 let d=$('dialog');d.className=cls;d.innerHTML='<button class="close" id="close" title="关闭">'+icon('x')+'</button>'+html
 d.scrollTop=0;$('close').onclick=resume
}
function resume(){route=[];
 $('overlay').hidden=true
 if(!ready||!$('cover').hidden){mode='home';return}
 if(ending){ending=false;finish();return}
 mode='play';stop();last=performance.now();lock();refresh();save()
}
const heading=(k,tag,title)=>'<div class="eyebrow">'+icon(k)+tag+'</div><h2>'+title+'</h2>'
function choices(tag,title,txt,options,k='leaf'){
 dialog(heading(k,tag,title)+'<p>'+txt+'</p>'+options.map(([name],i)=>'<button id="a'+i+'" class="'+(i?'light':'action')+'">'+name+'</button>').join(''))
 options.forEach(([,fn],i)=>$('a'+i).onclick=fn)
}
function manual(){
 dialog(heading('book','仲园漫游','游玩指南')+'<p>按 R 起飞或返航，空格上升，C 下降，E 落地。按 N 沿视频路线到下一站，按 B 回到上一站。时间对应参考视频的近似位置。按 M 可切换步行导航或直接到达。在煦苑一楼走到档口，按 E 点餐。1–4 切换图书馆视角，G 切换图书馆题字颜色，V 隐藏界面。你可以跟着金色标记收集六枚印章，也可以按 M 打开校园导览，选择直接到达或步行导航。试玩进度独立保存。</p>'+
 (touch?'<p>左手拖动摇杆行走，推到底跑步。右手滑动屏幕环顾，靠近物品点「互动」。点小地图选择目的地。</p>':
 [['W A S D','行走'],['Shift','按住跑步'],['鼠标 / 方向键','环顾四周'],['E','互动、投篮、起身'],['M','打开校园地图'],['P','拍摄明信片'],['Esc','释放鼠标、暂停']].map(([a,b])=>'<div class="row"><kbd>'+a+'</kbd><span>'+b+'</span></div>').join('')+
 '<small class="tips">点击画面锁定鼠标。若浏览器未锁定鼠标，按住左键拖动也能环顾。暂停菜单可切换跟随鼠标、按住左键拖动或仅方向键。转向防跳会额外过滤突然的反向位移。所有模式均限制单帧转角，防止瞬间掉头。</small>')+'<small class="tips">北区沿途建筑按仲园小助手的北区实拍和图书馆照片建模。部分小路、比例、背面与室内为近似布局。</small><details style="font-size:12px;color:#496d66;margin-top:12px"><summary style="cursor:pointer">创作参考 · 联网查看</summary><p style="margin:6px 0;text-decoration:underline"><a target="_blank" rel="noopener noreferrer" href="https://www.sohu.com/a/933018240_121124021">校园导览</a>　<a target="_blank" rel="noopener noreferrer" href="https://jjc.zhku.edu.cn/info/1163/3408.htm">校方规划图</a>　<a target="_blank" rel="noopener noreferrer" href="https://www.bilibili.com/video/BV1WU4y1w7DA/">骑行实拍</a>　<a target="_blank" rel="noopener noreferrer" href="https://map.baidu.com/search/仲恺农业工程学院海珠校区">百度地图</a>　<a target="_blank" rel="noopener noreferrer" href="https://hqyzc.zhku.edu.cn/info/1231/2411.htm">校园食堂</a>　<a target="_blank" rel="noopener noreferrer" href="https://jng.zhku.edu.cn/info/1002/1661.htm">仲恺校史</a>　<a target="_blank" rel="noopener noreferrer" href="https://www.douyin.com/video/7663374163453602982">仲园小助手 · 北区实拍</a>　<a target="_blank" rel="noopener noreferrer" href="https://cgj.sz.gov.cn/xsmh/gysz/shhd/content/post_10774341.html">簕杜鹃</a></p></details><button class="action" id="ok">知道了</button>')
 $('ok').onclick=resume
}
$('manual').onclick=manual
function pause(){
 if(flight){flightMap(true);return}
 if(ready&&mode==='play')$('hud').hidden=false
 if(mode!=='play')return
 dialog(heading('leaf',zone()+'　·　'+clockText(),'歇一会儿')+
 '<small class="tips">'+(saveOK?'已自动保存到此浏览器':'浏览器未开放本地存储，本次进度仅在页面内有效')+'</small>'+
 '<button id="back" class="action">'+icon('play')+'继续漫游</button>'+
 '<div class="duo"><button id="audio" class="light"></button><button id="big" class="light">'+icon('full')+'切换全屏</button></div>'+
 '<div class="duo"><button id="how" class="light">游玩指南</button><button id="resetpos" class="light">回到南区</button></div>'+
 '<div class="libMenu"><button id="prevScene">上一站　B</button><button id="nextScene">下一站　N</button><button id="libA">草坪正面</button><button id="libB">左侧近景</button><button id="libC">台阶门廊</button><button id="libD">借阅大厅</button></div><button id="brass" class="light">切换横排题字颜色</button>'+
 '<button id="lookStyle" class="light"></button><button id="antiSnap" class="light"></button><button id="graphic" class="light">画质　'+(quality===1?'清晰':'流畅')+'　·　点击切换</button>'+
 '<button id="home" class="light">回到首页，切换校区</button><button id="again" style="display:block;margin:20px auto 0;color:#916650;font-size:13px">重新开始这一天</button>','', 'pause')
 for(let [i,n] of ['libA','libB','libC','libD'].entries())$(n).onclick=()=>{toLibrary(i);resume()}
 $('brass').onclick=()=>{state.brass=!state.brass;resume()}
 $('prevScene').onclick=()=>{resume();jumpFrame((state.frameIndex??0)-1)}
 $('nextScene').onclick=()=>{resume();jumpFrame((state.frameIndex??0)+1)}
 function turnLabel(){$('antiSnap').textContent='鼠标转向防跳　'+(state.turnGuard===false?'关':'开')+'　·　点击切换'}
 function lookLabel(){
 $('lookStyle').textContent='视角控制　'+({drag:'按住左键拖动',keys:'仅方向键'}[state.lookMode]||'跟随鼠标')+'　·　点击切换'
 $('antiSnap').hidden=touch||state.lookMode==='keys'
 }
 $('lookStyle').hidden=touch;lookLabel();turnLabel()
 $('lookStyle').onclick=()=>{state.lookMode=state.lookMode==='keys'?'mouse':state.lookMode==='drag'?'keys':'drag';resetTurn();lookLabel();save()}
 $('antiSnap').onclick=()=>{state.turnGuard=state.turnGuard===false;resetTurn();turnLabel();save()}
 function soundLabel(){$('audio').innerHTML=icon(soundOn?'volume':'mute')+(soundOn?'关闭音效':'开启音效')}
 soundLabel();$('audio').onclick=()=>{toggleAudio();soundLabel()};$('big').onclick=full
 $('back').onclick=resume;$('how').onclick=manual
 $('graphic').onclick=()=>{quality=quality===1?.67:1;resize();render();$('graphic').textContent='画质　'+(quality===1?'清晰':'流畅')+'　·　点击切换'}
 $('home').onclick=()=>{save();location.reload()}
 $('resetpos').onclick=()=>{cancelSpecial();Object.assign(player,startPos());resume()}
 $('again').onclick=()=>choices('仲园漫游','重新开始这一天？','会清空这次的集章和探索进度，回到早上 08:10 的学生公寓。',[['保留当前进度',resume],['清空进度，重新开始',()=>{state=initial();player=state.player;tracked=-1;cancelSpecial();resume()}]])
}
function cancelSpecial(){shooting=false;shot=null;seat=null;$('shoot').hidden=true}

function nextTask(){return tasks.slice(0,6).findIndex((v,i)=>!state.stamps.includes(i))}
function mark(i,dt=0){
 let fresh=i<6&&!state.stamps.includes(i)
 if(fresh){
 state.stamps.push(i);chime()
 if(state.stamps.length===6)ending=true
 }else tone(670,790,.18)
 if(state.target===i)state.target=nextTask()
 state.minute=min(1110,state.minute+(fresh||i>5?dt:0))
 save();return fresh
}
function win(i,title,desc,dt){
 let got=mark(i,dt)
 choices(got?'收集印章　·　'+tasks[i][0]+'　'+state.stamps.length+'/6':tasks[i][1],title,desc,[[ending?'查看今日纪念卡':'继续漫游',resume]],got?'stamp':'leaf')
}
function photo(final=false){
 let bridgeHere=abs(player.z)<12&&abs(player.x)<1.3
 let got=!flight&&!final&&bridgeHere&&mark(1,15)
 render()
 let c=document.createElement('canvas'),g=c.getContext('2d'),w=c.width=1440,h=Math.round(w*clamp(screen3d.height/screen3d.width,.475,1.16))
 c.height=h+(final?330:156)
 g.fillStyle='#fffdf1';g.fillRect(0,0,w,c.height);g.drawImage(screen3d,24,24,w-48,h-24)
 g.fillStyle='#116c5e';g.font='bold 76px STXingkai,KaiTi,serif';g.fillText('仲园漫游',48,h+101)
 g.font='bold 32px "Microsoft YaHei"';g.fillStyle='#1a5048';g.textAlign='right';g.fillText((final?'一日集章纪念':'海珠校区　/　'+zone())+'　'+clockText(),w-46,h+75)
 g.font='22px Arial';g.fillText('仲恺农业工程学院     ·     GUANGZHOU     /     HAIZHU',w-46,h+115)
 if(final){
 g.textAlign='center'
 tasks.slice(0,6).forEach(([name],i)=>{
 let x=(i+.5)*w/6,y=h+222;g.lineWidth=5;g.strokeStyle=g.fillStyle=i%2?'#147664':'#bf573c';g.beginPath();g.arc(x,y,77,0,TAU);g.stroke()
 g.font='bold 29px KaiTi,serif';g.fillText(name,x,y+27);g.font='bold 36px Georgia';g.fillText('0'+(i+1),x,y-14)
 })
 }
 let url=c.toDataURL('image/jpeg',.94)
 dialog('<img id="picture" alt="仲园明信片" src="'+url+'"><div style="margin:14px 5px 0">'+
 heading(final||got?'stamp':'camera',final?'六枚印章已集齐，校园仍然开放':got?'收集印章　·　花桥留影':zone(),final?'这一天，留在仲园':'校园明信片')+
 '<div class="duo"><a id="download" class="action" href="'+url+'" download="仲园漫游-'+(final?'集章纪念':zone())+'.jpg">'+icon('save')+'保存图片</a><button id="continue" class="light">'+(ending?'查看纪念卡':'继续漫游')+'</button></div></div>','photo')
 savePostcard($('download'))
 $('continue').onclick=resume
}
function finish(){photo(true)}
function toast(txt,secs=2.7){$('note').textContent=txt;$('note').hidden=false;notes=playtime+secs}
function chat(){
 let i=[1,6,7,3,2,3,5,7,8,9,4,5,8][peer]??7
 let text=['','站在天桥中间，沿着仲恺路拍一张簕杜鹃和往来的车吧。','今天园艺课在教学楼一层。穿过门厅，走到讲台附近就好。','借阅台就在图书馆一楼，进门直走就能看见。','从正门进去，右边小树林有个园艺角。第一垄向日葵还等着人浇水呢。','一起去投篮吗？站到北边篮架前的球旁边，等指针滑到绿色再出手。','刚收到取件消息，我去 D 栋楼下的驿站。一起走吗？','北区花坛旁有只小橘猫，最近特别喜欢在长椅边晒太阳。','走，去煦苑吃饭。今天我想来碗云吞面。','我正要去纪念馆看看。穿过教学楼旁边的小路就到啦。'][i]
 choices('路过的同学　·　'+zone(),'同学，早呀！'.replace('早呀',state.minute<720?'早呀':'你好'),text,[['在地图上标记「'+tasks[i][0]+'」',()=>{state.target=i;resume()}],['谢谢，待会儿见',resume]])
}
function interact(){
 if(mode!=='play')return
 if(seat){seat=null;toast('起身继续走走');return}
 if(shooting){
 if(shot)return
 shot={t:viewTime,win:aim>.38&&aim<.62}
 $('shoot').hidden=true;tone(168,85,.2,.07);return
 }
 let i=nearestTask()
 if(i<0&&peer>=0){chat();return}
 if(i<0){toast('靠近摊位、长椅或地图上的标记再互动');return}
 if(i===0){
 let eat=meal=>{state.meal=meal;win(0,'早晨从一口热乎的开始','拿到了'+meal+'。摊主指向球场那头，“出门左转去天桥，过桥往正门走。上课要绕到行政楼后面。”',16)}
 choices('南区食堂　·　D 栋','同学，来点什么？','笼屉里冒着白汽。你把校园卡贴到窗口前，挑了一份早餐。',[['香菇烧卖 ＋ 热豆浆',()=>eat('香菇烧卖和热豆浆')],['鲜虾肠粉 ＋ 菊花茶',()=>eat('鲜虾肠粉和菊花茶')]])
 }else if(i===1)photo()
 else if(i===2){
 let ask=()=>choices('园艺学概论　·　随堂小测','桥上的花，认得吗？','簕杜鹃也叫三角梅。远看最鲜艳、像花瓣一样的粉红色部分，其实是什么？',[['花瓣',()=>choices('再观察一下','真正的花很小','仔细看一簇粉红色的薄片，中心还有细小的管状花。薄片是由叶变来的。',[['重新作答',ask]])],['苞片',()=>win(2,'答对了！','簕杜鹃的色彩主要来自苞片。下次过桥时，可以找找藏在苞片里的小花。下课铃响，去图书馆看看吧。',108)],['果实',()=>choices('再观察一下','还没有结果呢','它在开花时就已经有了颜色，作用之一是吸引传粉者。',[['重新作答',ask]])]], 'book')
 ask()
 }else if(i===3){
 let loan=b=>{state.book=b;win(3,'借到了《'+b+'》','你把书放进背包，窗外的树影正落在借阅台上。再来一次可以换本书。',72)}
 choices('图书馆　·　借阅处','挑一本随身读物',state.book?'手里的《'+state.book+'》会先还回书架。':'窗边的自习位还空着。今天想读哪一本？',[['《岭南花木笔记》',()=>loan('岭南花木笔记')],['《仲园旧时光》',()=>loan('仲园旧时光')]],'book')
 }else if(i===4){
 state.grown=true;tone(1450,476,.28)
 win(4,'向日葵开了','你提起水壶，给第一排向日葵浇水。游戏里的时间快进了一会儿，金色的小花已经冒出头。',84)
 }else if(i===5){
 player.x=54;player.z=34.06;player.yaw=0;player.pitch=.196;shooting=true;shotTime=viewTime;stop();$('shoot').hidden=false
 }else if(i===6){
 let first=!state.parcel;state.parcel=true;win(6,first?'取到了一个小纸箱':'快递都取完了',first?'打开一看，是室友寄来的速写本。扉页写着：“帮我拍一张桥上的花吧。”':'驿站里只剩几个贴着别的宿舍号的纸箱。',first?5:0)
 }else if(i===7){
 state.cat++;tone(650,960,.13,.06);tone(960,475,.32,.05,.1)
 win(7,state.cat===1?'小橘伸了个懒腰':'小橘又认出你了',state.cat%2?'它把脑袋轻轻靠上你的掌心，又翻了个身，在长椅边继续晒太阳。':'它绕着你的鞋尖走了一圈。你已经来陪它 '+state.cat+' 次啦。',6)
 }else if(i===8){
 let eat=m=>{state.food=m;win(8,'今天吃'+m,'树荫下正好有一张空桌。吃完这顿，你把餐盘送去回收处。',45)}
 choices('北区　·　煦苑食堂','下课，开饭！','隔着窗口就闻到了烧腊的香味。',[['蜜汁叉烧饭',()=>eat('叉烧饭')],['云吞竹升面',()=>eat('竹升面')]])
 }else if(i===9){
 state.visited=true;win(9,'廖仲恺何香凝纪念馆','1927 年，仲恺农工学校在广州创办，首任校长为何香凝。老校舍旁，树叶在风里沙沙响。',12)
 }else{
 seat={y:1.03};state.minute=min(1110,state.minute+40);resetTurn()
 toast('在树荫里歇一会儿，时间过去了 40 分钟');save()
 }
}


let last=0,nextMap=0,lastSave=0,nextStep=0
function nearestTask(){
 let best=Infinity,which=-1
 tasks.forEach(([,name,x,z,,r],i)=>{
 if(i>=landmarkStart)return
 let d=hypot(x-player.x,z-player.z)
 
 if(i===1){if(abs(player.x)>1.3||abs(player.z)>=12)return;d=0}
 if(d<=r&&d<best){best=d;which=i}
 })
 return which
}
function refresh(){
 let t=state.target
 $('count').textContent=state.stamps.length+' / 6'
 $('goal').textContent=t<0?(state.stamps.length===6?'已集齐 · 查看纪念卡':'自由漫游'):tasks[t][0]+'  ›'
 nextMap=0;near=-4
}
function guide(){
 let t=state.target,e=$('guide')
 if(t<0||route.length<2||t===near||shooting||seat){e.hidden=true;return}
 let j=1
 while(j<route.length-1&&clearLine([player.x,player.z],route[j+1])&&hypot(route[j][0]-player.x,route[j][1]-player.z)<1.65)j++
 let [a,b]=route[j],tx=tasks[t][2],tz=tasks[t][3]
 let left=0;for(let i=1;i<route.length;i++)left+=hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1])
 let title=tasks[t][0]
 let px=player.x,pz=player.z,d=hypot(a-px,b-pz)
 if(abs(player.z)<18&&abs(player.x)<25&&abs(b)>10&&abs(a)<21&&j<route.length-1)title='桥梯转角'
 else if(abs(a-55)<11&&abs(b+18)<6)title='正门'
 else if(j<route.length-1)title='沿路前往 · '+title
 if(d>22){a=px+(a-px)*22/d;b=pz+(b-pz)*22/d}
 let [x,y,w]=project(a,ground(a,b)+(t===0||t===6||t===8?3.43:2.27)+.14*sin(viewTime*2.62),b)
 let xBound=min(innerWidth*.23,118)
 let side=w<.35||x<xBound||x>innerWidth-xBound||y<115||y>innerHeight*.81
 if(side){
 let A=atan2(a-px,pz-b)-player.yaw
 if(w<.35){x=sin(A)>=0?innerWidth:0;y=innerHeight*.52}
 e.style.setProperty('--angle',atan2(y-innerHeight*.5,x-innerWidth*.5)+'rad')
 x=clamp(x,xBound,innerWidth-xBound);y=clamp(y,123,innerHeight*.81)
 }
 if(innerWidth>850&&x<253&&y<344){x=253;side=true;e.style.setProperty('--angle','180deg')}
 e.classList.toggle('side',side);e.style.left=x+'px';e.style.top=y+'px'
 e.firstElementChild.textContent=title+'  ·  '+Math.ceil(title==='天桥入口'?d:left)+' m'
 e.hidden=false
}
function updateUI(){
 if(state.target>=landmarkStart){
 let t=tasks[state.target]
 if(hypot(t[2]-player.x,t[3]-player.z)<2.85){
 state.target=-1;route=[];toast('已到达 · '+t[0]+'　自由漫游');refresh();save()
 }
 }
 if(playtime>notes)$('note').hidden=true
 let n=seat?-2:shooting?-1:nearestTask()
 if(n===-1&&peer>=0&&!shooting)n=-3
 if(near!==n){
 near=n;$('hint').hidden=n===-1
 if(n!==-1)$('hint').innerHTML='<kbd>'+(touch?'点按':'E')+'</kbd>'+(n===-2?'起身':n===-3?'和同学聊聊':tasks[n][4])
 }
 $('keys').hidden=touch||playtime>23||!!seat||shooting
 $('quest').hidden=shooting
 if(playtime>=nextMap){
 nextMap=playtime+.145;findRoute();drawMap($('small'),true)
 $('area').textContent=zone();$('hour').textContent=clockText()
 }
 if(shooting&&!shot){aim=.5-.5*cos((viewTime-shotTime)*3.71);$('pin').style.left=aim*100+'%'}
 guide()
}
function look(dx,dy){
 if(shooting||mode!=='play')return
 player.yaw+=dx;player.pitch=clamp(player.pitch+dy,flight?-PI/2:-1.34,flight?.65:1.36)
}
function movePlayer(dt){
 let p=player
 if(!shooting){
 flushTurn(dt)
 let x=(+!!keys.KeyD)-(+!!keys.KeyA)+move[0],z=(+!!keys.KeyW)-(+!!keys.KeyS)-move[1],len=hypot(x,z)
 if(len>.09){
 seat=null
 let speed=keys.ShiftLeft||keys.ShiftRight||hypot(...move)>.93?8.6:4.67
 let dist=speed*dt/max(1,len),m=Math.ceil(dist/.126)||1
 let dx=(x*cos(p.yaw)+z*sin(p.yaw))*dist/m,dz=(x*sin(p.yaw)-z*cos(p.yaw))*dist/m
 let ox=p.x,oz=p.z
 for(let i=0;i<m;i++){
 if(free(p.x+dx,p.z))p.x+=dx
 if(free(p.x,p.z+dz))p.z+=dz
 }
 let travel=hypot(p.x-ox,p.z-oz)
 stepTime+=travel*3.6;walk=min(1,walk+dt*8)
 if(stepTime>nextStep){tone(104,52,.1,.036);nextStep=stepTime+PI}
 }else walk=max(0,walk-dt*6)
 }
 eye=[p.x,ground(p.x,p.z)+(seat?seat.y:1.662)+.038*walk*sin(stepTime),p.z]
}
function tick(dt){
 if(flight){
  viewTime+=dt
  playtime+=dt
  stepFlight(dt);return
 }
 playtime+=dt;viewTime+=dt;state.minute=min(1110,state.minute+dt*.19)
 dusk=clamp((state.minute-925)/169,0,1)
 if(playtime>lastSave+3){save();lastSave=playtime}
 if(soundOn){
 windGain.gain.value=.115+max(0,1-abs(player.z)/30)*.363
 if(playtime>nextBird){nextBird=playtime+3.4+Math.random()*6;tone(1466,2510,.121,.019);tone(1890,2830,.16,.015,.15)}
 }
 movePlayer(dt);render();updateUI()
 if(shot&&viewTime-shot.t>1.67){
 let success=shot.win;cancelSpecial()
 if(success){state.basket++;win(5,'好球！','篮球擦过白色篮网，落在球场上。这是你今天投进的第 '+state.basket+' 球。',55)}
 else choices('篮球场　·　定点投篮','差一点！','等黄色指针进入绿色区域时，'+(touch?'点一下互动。':'按下 E 键。'),[['再投一次',()=>{resume();interact()}],['去别处走走',resume]])
 }
}
function frame(now){
 requestAnimationFrame(frame)
 if(mode!=='play'||document.hidden)return
 let dt=clamp((now-last)/1000,.001,.14);last=now;tick(dt)
}
const footage=[[0,"00:00","正门"],[19,"00:06","林荫校道"],[1,"00:18","科技楼 · 孵化园"],[2,"00:36","行政楼与铜像"],[17,"00:46","师生办事大厅"],[15,"00:54","图书馆"],[3,"01:00","教学楼"],[16,"01:05","英东楼前水池"],[4,"01:10","英东楼"],[13,"01:20","学生宿舍"],[5,"02:00","煦苑门前"],[6,"02:04","煦苑餐厅"],[10,"02:18","乐干楼"],[7,"02:31","艺设楼与雕塑"],[14,"02:34","北区篮球场"],[8,"02:39","廖何纪念馆"],[11,"02:43","廖仲恺纪念碑"],[12,"02:52","北门外"]]
function jumpFrame(k,show=true){
 k=(k+footage.length)%footage.length
 let [i,t,label]=footage[k],[,x,z,yaw,pitch]=tourStops[i]
 cancelSpecial();stop();libView=-1
 Object.assign(player,{x,z,yaw,pitch})
 state.frameIndex=k;state.target=-1;route=[]
 if(i===15)state.brass=true
 refresh();save()
 if(show)toast(t+'　'+label+'　·　'+(k+1)+' / '+footage.length,2.24)
}
function run(){
 if(mode!=='home')return
 if($('spot').value.startsWith('n')){
 jumpFrame(+ $('spot').value.slice(1),false)
 }else if($('spot').value.startsWith('lib')){
 toLibrary(Number($('spot').value.slice(3)))
 }else if($('spot').value!=='last'&&!arrival.startsWith('sky')){
 libView=-1
 let [,x,z,yaw,pitch]=vistas[+$('spot').value]
 Object.assign(player,{x,z,yaw,pitch});state.target=-1;route=[]
 }
 mode='loading';$('veil').hidden=false;lock()
 const go=()=>{
 try{
 if(!ready){
 initGL();world();resize()
 for(let i=0;i<nGrid;i++){let [x,z]=cell(i);grid[i]=free(x,z)?1:0}
 ready=true
 }
 if(!free(player.x,player.z))Object.assign(player,startPos())
 $('cover').hidden=true;$('hud').hidden=false;$('shoot').lastElementChild.textContent=touch?'指针到绿区时点「互动」投篮':'指针到绿区时按 E 投篮';$('touch').hidden=!touch
 mode='play';last=performance.now();playtime=0;lastSave=0;nextBird=4;refresh()
 wireFlight(false)
 if(arrival.startsWith('sky'))beginFlight(Number(arrival.slice(3)),true)
 tick(.001);chime()
 if(!flight&&touch)toast('左侧摇杆移动，右侧滑动环顾',5)
 else if(!flight&&!document.pointerLockElement)toast(state.lookMode==='keys'?'使用方向键环顾':state.lookMode==='drag'?'按住左键拖动或使用方向键环顾':'点击画面控制视角，也可拖动鼠标或按方向键',4)
 }catch(e){console.error(e.stack);if(document.pointerLockElement)document.exitPointerLock();dialog(heading('leaf','仲园漫游','场景未能启动')+'<p>'+e.message+'</p>')}
 $('veil').hidden=true
 }
 requestAnimationFrame(()=>requestAnimationFrame(go))
}
$('begin').onclick=run;$('quest').onclick=$('radar').onclick=$('map').onclick=mapOpen
$('hint').onclick=$('use').onclick=interact
$('camera').onclick=()=>{if(!shooting)photo()}
$('pause').onclick=pause
window.addEventListener('resize',()=>{if(ready){resize();render()}})
window.addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(mode==='play')pause();if(soundOn)volumeCtx.suspend()}else if(soundOn)volumeCtx.resume()})
window.addEventListener('blur',()=>{stop();save()})
document.addEventListener('pointerlockchange',()=>{resetTurn();cursor=null
 if(!document.pointerLockElement&&mode==='play'&&!touch)pause()
})
document.addEventListener('pointerlockerror',()=>{if(mode==='play')toast('按住左键拖动或使用方向键环顾')})
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return
 let k=e.code
 if(mode==='home'&&k==='Enter'&&!['BUTTON','SELECT'].includes(e.target.tagName)){e.preventDefault();run();return}
 if(k==='Escape'&&!e.repeat){
 if(mode==='play'){if(shooting||seat){cancelSpecial();return}pause()}
 else if(!$('overlay').hidden)resume()
 return
 }
 if(k==='KeyM'&&mode==='map'&&!e.repeat){resume();return}
 if(mode!=='play')return
 if(k.startsWith('Arrow')||k==='Space')e.preventDefault()
 if(k==='Space'&&e.target?.tagName==='BUTTON')e.target.blur()
 keys[k]=true
 if(e.repeat)return
 if(skyInput(k))return
 if(/^Digit[1-4]$/.test(k)){toLibrary(Number(k.slice(-1))-1);$('note').hidden=true;notes=-1;return}
 if(k==='KeyN'||k==='KeyB'){if(!e.repeat)jumpFrame((state.frameIndex??0)+(k==='KeyN'?1:-1));return}
 if(k==='KeyG'){state.brass=!state.brass;save();return}
 if(k==='KeyV'){$('hud').hidden=!$('hud').hidden;return}
 if(k==='KeyM')mapOpen()
 if(k==='KeyE'||k==='Space')interact()
 if(k==='KeyP'&&!shooting)photo()
 if(k==='KeyF')full()
 if(k==='KeyH')manual()
})
document.addEventListener('keyup',e=>{keys[e.code]=false})
document.addEventListener('mousemove',e=>{
 if(mode==='play'&&document.pointerLockElement===screen3d)mouseTurn(e.movementX,e.movementY,e.timeStamp,'locked')
})
screen3d.onpointerdown=e=>{
 if(mode!=='play'||document.pointerLockElement)return
 if(e.pointerType!=='touch'&&(e.button!==0||state.lookMode==='keys'))return
 if(e.pointerType==='touch'){touch=true;$('touch').hidden=false}
 resetTurn();cursor={x:e.clientX,y:e.clientY,id:e.pointerId,drag:false,finger:e.pointerType==='touch'};screen3d.setPointerCapture(e.pointerId)
}
screen3d.onpointermove=e=>{
 if(!cursor||cursor.id!==e.pointerId||document.pointerLockElement)return
 if(!cursor.finger&&!(e.buttons&1)){cursor=null;resetTurn();return}
 let dx=e.clientX-cursor.x,dy=e.clientY-cursor.y
 if(hypot(dx,dy)>1)cursor.drag=true
 mouseTurn(dx,dy,e.timeStamp,cursor.finger?'touch':'drag');cursor.x=e.clientX;cursor.y=e.clientY
}
screen3d.onpointerup=e=>{
 if(cursor&&cursor.id===e.pointerId){if(!cursor.drag&&!touch)lock();cursor=null}
}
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
requestAnimationFrame(frame)



if(localStorageSafe('zk-sound')==='yes')toggleAudio()
run()
