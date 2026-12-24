// A dependency-free, deterministic build. Run from any directory with Node.js 20+.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {Script} from 'node:vm'
const root=fileURLToPath(new URL('../',import.meta.url))
const read=path=>readFileSync(resolve(root,path),'utf8').replace(/\r\n?/g,'\n').trimEnd()
function campus(name,entry){
  const dir='src/'+name
  const files=readdirSync(resolve(root,dir)).filter(file=>/^\d\d-[a-z]+\.js$/.test(file)).sort()
  const source=read('src/flight.js')+'\n\n'+files.map(file=>'// '+dir+'/'+file+'\n'+read(dir+'/'+file)).join('\n\n')
  return 'function '+entry+'(arrival){\n'+source+'\n}\n'
}
const js=["'use strict'",read('src/shared.js'),campus('haizhu','startHaizhu'),campus('baiyun','startBaiyun'),read('src/home.js')].join('\n\n')
new Script(js,{filename:'game.js'})
const style=read('src/game.css')+'\n'+read('src/home.css')
const html=read('src/shell.html').replace('/* css */',()=>style).replace('/* bundle */',()=>js)
  .replace(/@@(haizhu|baiyun)@@/g,(_,id)=>'data:image/jpeg;base64,'+readFileSync(resolve(root,'assets/'+id+'.jpg')).toString('base64'))+'\n'
if(process.argv.includes('--check')){
  if(read('index.html')!==html.trimEnd())throw Error('index.html differs from source. Run node scripts/build.mjs')
  console.log('Source and index.html match.')
}else{
  writeFileSync(resolve(root,'index.html'),html)
  console.log('index.html ready.')
}