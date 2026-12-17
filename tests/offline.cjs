const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(require('node:path').resolve(__dirname,'../dist'))
const saved=new Set(),messages=[]
let fail=true
const cache={
 addAll:async requests=>{for(const r of requests){const path=r.path.split('?')[0];assert(fs.existsSync(path==='/'?'index.html':path.slice(1)),path);saved.add(r.path)}},
 match:async key=>saved.has(key),
 add:async key=>{if(fail&&key==='/audio/3.mp3')throw Error('offline');saved.add(key)}
}
const caches={open:async()=>cache,keys:async()=>[],has:async()=>false,match:cache.match}
const self={clients:{claim(){},matchAll:async()=>[{postMessage:m=>messages.push(m)}]},skipWaiting(){}}
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,Request:class{constructor(path){this.path=path}}})
const run=(fn,props={})=>new Promise((resolve,reject)=>fn({...props,waitUntil:p=>p.then(resolve,reject)}))
;(async()=>{
 await run(self.oninstall)
 for(const [,f] of fs.readFileSync('index.html','utf8').matchAll(/(?:src|href)="([^"/]+\?v=\d+)"/g))assert(saved.has('/'+f),f)
 assert(saved.has('/'));assert(!saved.has('/audio/0.mp3'))
 await run(self.onactivate)
 assert(!saved.has('/audio/0.mp3'),'Aktivierung wartet nicht auf Audio')
 await run(self.onmessage,{data:'retry-media'})
 assert(saved.has('/audio/0.mp3'));assert(!saved.has('/audio/3.mp3'))
 fail=false
 await run(self.onmessage,{data:'retry-media'})
 assert(saved.has('/audio/3.mp3'));assert.equal(messages.length,2)
 console.log('PASS core, one unavailable track, successful retry')
})().catch(err=>{console.error(err);process.exitCode=1})
