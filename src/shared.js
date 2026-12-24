const linksBy='<a href="https://www.bilibili.com/video/BV14f4y1M7mk/?t=80" target="_blank" rel="noopener noreferrer">第六食堂到农生楼</a>　<a href="https://www.bilibili.com/video/BV1N3411e7dt/?t=124" target="_blank" rel="noopener noreferrer">去大棚浇水</a>　<a href="https://www.bilibili.com/video/BV1xL411W7N7/?t=99" target="_blank" rel="noopener noreferrer">骑行至食堂</a>　<a href="https://www.bilibili.com/video/BV1p1421R7j7/?t=43" target="_blank" rel="noopener noreferrer">广场与河湾航拍</a>　<a href="https://www.bilibili.com/video/BV1h64y1h74k/?t=204" target="_blank" rel="noopener noreferrer">宿舍与教学楼</a>　<a href="https://www.bilibili.com/video/BV1br421571k/?t=4" target="_blank" rel="noopener noreferrer">图书馆入口</a>　<a href="https://jjc.zhku.edu.cn/info/1163/3409.htm" target="_blank" rel="noopener noreferrer">学校总平面</a>　<a href="https://news.zhku.edu.cn/zktp/xyfg.htm" target="_blank" rel="noopener noreferrer">校园鸟瞰和实拍</a>　<a href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer" target="_blank" rel="noopener noreferrer">Esri World Imagery</a>　<a href="https://www.sohu.com/a/933018966_121124021" target="_blank" rel="noopener noreferrer">2025 校区地图</a>　<a href="https://www.sohu.com/a/806668617_121124021" target="_blank" rel="noopener noreferrer">建筑实拍与新生攻略</a>　<a href="https://map.baidu.com/search/广州市%20仲恺农业工程学院白云校区" target="_blank" rel="noopener noreferrer">百度地图</a>'
function localStorageSafe(id,value){
 try{if(value===undefined)return localStorage.getItem(id);localStorage.setItem(id,value)}catch{}
}
function bikeIcon(i){
 return '<svg viewBox="0 0 84 60" stroke="currentColor" fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="41" r="12"/><circle cx="67" cy="41" r="12"/>'+
 (i===1?'<path d="M17 41l13-22 9 22H17l38-20-16 20m28 0L51 9h-8m-22 9h15"/><circle cx="39" cy="41" r="3" fill="currentColor"/>':'<path d="M67 41L55 11H44M16 24h21M8 32l9-8h18l4 16h12l5-20 7 3 4 5M15 41h39"/><path d="M31 4l-7 9h6l-4 8 11-11h-7z" stroke="none" fill="currentColor"/>')+'</svg>'
}


// Keep the game usable offline. Let desktop browsers ask where to put each export.
function savePostcard(link){
  if(!link)return
  link.addEventListener('click',async event=>{
    if(!window.showSaveFilePicker){
      if(!confirm('此浏览器会使用默认下载位置。请先确认下载目录，再保存明信片。'))event.preventDefault()
      return
    }
    event.preventDefault()
    const png=link.download.endsWith('.png'),mime=png?'image/png':'image/jpeg'
    try{
      const file=await window.showSaveFilePicker({
        id:'campus-postcards',suggestedName:link.download,
        types:[{description:'校园明信片',accept:{[mime]:[png?'.png':'.jpg']}}]
      })
      const bytes=Uint8Array.from(atob(link.href.split(',')[1]),c=>c.charCodeAt(0))
      const stream=await file.createWritable()
      await stream.write(bytes)
      await stream.close()
    }catch(error){
      if(error.name!=='AbortError')alert('未能保存。可右键点击明信片，选择“图片另存为”并指定目录。')
    }
  })
}
