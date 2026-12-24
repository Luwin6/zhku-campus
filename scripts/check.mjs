// Run from a clean checkout. This checks the generated page without a browser.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
const root=new URL('../',import.meta.url)
const read=name=>readFileSync(new URL(name,root),'utf8')
execFileSync(process.execPath,[fileURLToPath(new URL('scripts/build.mjs',root)),'--check'],{stdio:'inherit'})
const game=read('index.html'),shell=read('src/shell.html')
const ids=[...shell.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1])
assert.equal(new Set(ids).size,ids.length,'Duplicate element id')
for(const id of ['spot','bySpot','campusHZ','campusBY','begin','byBegin','scene','pause','manual','launchSky','riseSky','sinkSky','touchDown','skyTilt']){
  assert(ids.includes(id),'Missing '+id)
}
assert.deepEqual([...shell.matchAll(/value="n(\d+)"/g)].map(x=>+x[1]),Array.from({length:18},(_,n)=>n))
assert(shell.includes('value="bike"'))
for(const id of ['sky0','sky1','sky2'])assert.equal(shell.split('value="'+id+'"').length,3)
for(const key of ['zy-haizhu-north-v1','zy-baiyun-v3'])assert(game.split(key).length>=3,'Missing save key '+key)
for(const name of ['startHaizhu','startBaiyun'])assert(game.includes('function '+name+'(arrival)'))
assert.equal(game.match(/data:image\/jpeg;base64,/g)?.length,2)
assert(!/@@(?:haizhu|baiyun)@@|\/\* (?:css|bundle) \*\//.test(game),'Unresolved template variable')
assert(!/<(?:img|script|iframe)\b[^>]*\bsrc=["'](?:https?:)?\/\/|@import\s+|url\(["']?https?:|\b(?:fetch|WebSocket|XMLHttpRequest|sendBeacon)\s*\(/i.test(game),'Unexpected network dependency')
for(const a of game.matchAll(/<a\s+[^>]*href="https?:[^>]+>/gi))assert(a[0].includes('noopener noreferrer'),'Check external link attributes')
for(const doc of ['README.md','CONTRIBUTING.md','docs/SOURCES.md','docs/BAIYUN.md']){
  for(const [,target] of read(doc).matchAll(/\]\(([^)]+)\)/g)){
    if(!/^(https?:|#)/.test(target))assert(existsSync(new URL(target,new URL(doc,root))),'Broken link '+target)
  }
}
console.log('Campus entry points, save keys, embedded resources and documentation links OK.')
