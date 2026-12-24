// No WebGL context or game loop is created until one campus is selected.
function welcome(){
  const el=id=>document.getElementById(id)
  const audio=el('sound')
  let sound=localStorageSafe('zk-sound')==='yes',busy=false
  function soundLabel(){
    audio.title=sound?'关闭音效':'开启音效'
    audio.setAttribute('aria-label',audio.title)
    audio.setAttribute('aria-pressed',String(sound))
    audio.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3z"/>'+
      (sound?'<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>':'<path d="m16 10 5 5m0-5-5 5"/>')+'</svg>'
  }
  soundLabel()
  audio.onclick=()=>{sound=!sound;localStorageSafe('zk-sound',sound?'yes':'no');soundLabel()}
  el('full').onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    }catch{el('full').hidden=true}
  }
  if(!document.fullscreenEnabled)el('full').hidden=true
  const guide=el('manual'),overlay=el('overlay')
  function close(){overlay.hidden=true;guide.focus()}
  guide.onclick=()=>{
    el('dialog').innerHTML='<div class="byHeader">仲园漫游　/　游玩指南</div><h2>从哪里出发？</h2>'+
     '<p><b>海珠校区</b>　选取视频时间点，按 N 前进一站，按 B 回到上一站。按 1–4 到图书馆，在借阅处按 E 借书。也可以走上天桥，去南区投篮。</p>'+
     '<p><b>白云校区</b>　在出发地点里选「跟着视频走」即可分段导航。也可从主校门停车点出发，按 E 解锁单车或电动车。W 加速，S 刹车，A / D 转向，B 下车。</p>'+
     '<p><b>空中漫游</b>　在出发地点选上空视角，或按 R 原地起飞。WASD 平移，空格上升，C 下降，Shift 加速，X 俯视。E 在空地落下，R 返回起飞处。手机点「起飞」后长按升降按钮。</p>'+
     '<p>WASD 移动，鼠标或方向键环顾。M 导览，E 互动，P 拍照，Esc 暂停并切换校区。触屏可用左侧摇杆移动，滑动右侧转身。</p>'+
     '<small class="tips">非官方模拟作品，道路和距离经过简化。进度保存在当前浏览器，清除站点数据可能会丢失进度。</small><button id="closeHelp" class="action">知道了</button>'
    overlay.hidden=false;el('closeHelp').onclick=close;el('closeHelp').focus()
  }
  const escape=e=>{if(e.code==='Escape'&&!overlay.hidden)close()}
  document.addEventListener('keydown',escape)
  function bind(id,selector,start,label,key,campus,launch){
    const input=el(selector),button=el(start)
    let saved
    try{saved=JSON.parse(localStorageSafe(key))}catch{}
    const valid=saved&&Number.isFinite(saved.player?.x)&&Number.isFinite(saved.player?.z)&&Array.isArray(saved.stamps)
    input.options[0].hidden=!valid
    input.selectedIndex=valid?0:1
    input.onchange=()=>{el(label).textContent=input.value==='last'?'继续漫游':input.value.startsWith('sky')?'空中漫游':'进入'+campus}
    input.onchange()
    el(id).onclick=button.onclick=()=>{
      if(busy||!overlay.hidden)return
      busy=true
      document.removeEventListener('keydown',escape)
      el('veil').textContent='正在走进'+campus+'校区…';el('veil').hidden=false
      launch(input.value)
    }
  }
  bind('campusHZ','spot','begin','startText','zy-haizhu-north-v1','海珠',startHaizhu)
  bind('campusBY','bySpot','byBegin','byText','zy-baiyun-v3','白云',startBaiyun)
}
welcome()