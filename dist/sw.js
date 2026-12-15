const version='vybsy-68',media='vybsy-audio-v1'
const core=[
 "/",
 "/style.css?v=61",
 "/phrases.js?v=39",
 "/art.js?v=29",
 "/weather.js?v=25",
 "/jump.js?v=25",
 "/clips.js?v=15",
 "/progress.js?v=44",
 "/heartbeat.js?v=38",
 "/moods.js?v=42",
 "/playground.js?v=46",
 "/app.js?v=61",
 "/fonts/Inter-OFL.txt",
 "/fonts/InstrumentSerif-OFL.txt",
 "/audio/FLITE-LICENSE.txt",
 "/face.svg",
 "/mascot-bun.svg",
 "/mascot-space.svg",
 "/mascot-nocap.svg",
 "/mascot-slay.svg",
 "/mascot-gold.svg",
 "/miami.svg",
 "/fonts/inter.woff2",
 "/fonts/instrument-serif.woff2",
 "/fonts/instrument-serif-italic.woff2",
 "/manifest.webmanifest",
 "/vybsy-v23.webmanifest",
 "/homescreen.html",
 "/crush-v23-1024.png",
 "/apple-touch-icon.png",
 "/apple-touch-icon-precomposed.png",
 "/crush-v23-180.png",
 "/crush-v23-192.png",
 "/crush-v23-512.png"
]
const tracks=Array.from({length:20},(_,i)=>'/audio/'+i+'.mp3')
let downloading
function retryMedia(){
 if(downloading)return downloading
 downloading=(async()=>{
  const cache=await caches.open(media)
  const pending=tracks.slice()
  const worker=async()=>{
   while(pending.length){
    const path=pending.shift()
    if(!await cache.match(path))try{await cache.add(path)}catch{/* Retry at the next online event. */}
   }
  }
  await Promise.allSettled(Array.from({length:3},worker))
  for(const client of await self.clients.matchAll())client.postMessage('media-ready')
 })().finally(()=>{downloading=null})
 return downloading
}
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(core.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(/^vybsy-\d+$/.test(k)&&k!==version)await caches.delete(k)
 await retryMedia().catch(()=>{})
})())
self.onmessage=e=>{if(e.data==='retry-media')e.waitUntil(retryMedia().catch(()=>{}))}
self.onfetch=e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||url.pathname==='/version.json')return
 if(tracks.includes(url.pathname)&&!req.headers.has('Range')){
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))
  return
 }
 e.respondWith(fetch(req,{cache:'no-cache'}).catch(async()=>await (await caches.open(version)).match(req.mode==='navigate'?'/':req)||Response.error()))
}
