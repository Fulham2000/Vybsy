const images='chufflet-img-v2'
const version='chufflet-231',media='chufflet-audio-v1'
const core=[
 "/",
 "/style.css?v=180",
 "/phrases.js?v=45",
 "/art.js?v=36",
 "/weather.js?v=25",
 "/jump.js?v=27",
 "/clips.js?v=16",
 "/objects.js?v=4",
 "/vice.js?v=4",
 "/indie.js?v=3",
 "/miamivibes.js?v=3",
 "/whimsy.js?v=2",
 "/ultra.js?v=2",
 "/usage.js?v=5",
 "/progress.js?v=71",
 "/heartbeat.js?v=42",
 "/moods.js?v=76",
 "/playground.js?v=82",
 "/fx.js?v=12",
 "/gamefx.js?v=1",
 "/app.js?v=213",
 "/fonts/Inter-OFL.txt",
 "/fonts/InstrumentSerif-OFL.txt",
 "/audio/FLITE-LICENSE.txt",
 "/Capacitor-LICENSE.txt",
 "/face.svg",
 "/miami-flamingo.svg",
 "/miami-deco.svg",
 "/mascot-bun.svg",
 "/mascot-space.svg",
 "/mascot-nocap.svg",
 "/mascot-slay.svg",
 "/mascot-gold.svg",
 "/mascot-vlogger.webp",
 "/hall-of-fame.webp",
 "/mascot-punk-hang.webp",
 "/mascot-punk-hang-xmas.webp",
 "/mascot-punk-swing.webp",
 "/mascot-punk-tile.webp",
 "/mascot-punk-peek.webp",
 "/mascot-perch-opart.webp",
 "/mascot-lean-outta.webp",
 "/mascot-lean-groovy.webp",
 "/mascot-perch-opart-gold.webp",
 "/mascot-wide-shades.webp",
 "/mascot-wide-mod.webp",
 "/mascot-wide-ink.webp",
 "/mascot-wide-xmas.webp",
 "/mascot-wide-beats.webp",
 "/mascot-wide-master.webp",
 "/mascot-wide-modboy.webp",
 "/mascot-wide-modgirl.webp",
 "/mascot-nice-one.webp",
 "/mascot-side-quest-1.webp",
 "/mascot-side-quest-2.webp",
 "/mascot-side-quest-3.webp",
 "/mascot-side-quest-4.webp",
 "/mascot-side-quest-5.webp",
 "/mascot-side-quest-6.webp",
 "/mascot-all-chat-line.webp",
 "/mascot-robo-hang.webp",
 "/mascot-robo-swing.webp",
 "/mascot-robo-tile.webp",
 "/mascot-lowkey.webp",
 "/mascot-human-error.webp",
 "/mascot-cozy-error.webp",
 "/mascot-green-error.webp",
 "/mascot-robot.webp?v=3",
 "/mascot-duo.webp",
 "/mascot-raccoon.webp",
 "/mascot-santa.webp?v=3",
 "/mascot-keep-it-real.webp",
 "/mascot-bar-banter.webp",
 "/fonts/inter.woff2",
 "/fonts/instrument-serif.woff2",
 "/fonts/instrument-serif-italic.woff2",
 "/manifest.webmanifest",
 "/chufflet-v1.webmanifest",
 "/homescreen.html",
 "/apple-touch-icon.png",
 "/apple-touch-icon-precomposed.png",
 "/logos/chufflet-v1-180.png",
 "/logos/chufflet-v1-192.png",
 "/logos/chufflet-v1-512.png",
 "/logos/icon-hangloose-blau-180.png",
 "/logos/icon-hangloose-pink-180.png",
 "/logos/icon-hangloose-nacht-180.png",
 "/logos/icon-hangbot-blau-180.png",
 "/logos/icon-hangbot-pink-180.png",
 "/logos/icon-hangbot-nacht-180.png",
 "/logos/icon-classic-blau-180.png",
 "/logos/icon-classic-pink-180.png",
 "/logos/icon-classic-nacht-180.png"
]
const tracks=Array.from({length:20},(_,i)=>'/audio/'+i+'.mp3').concat('/audio/27.mp3','/audio/28.mp3','/audio/29.mp3')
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
 for(const k of await caches.keys())if(/^chufflet-\d+$/.test(k)&&k!==version||/^chufflet-img-/.test(k)&&k!==images)await caches.delete(k)
 // Audio lädt die Seite nach dem Start an (retry-media), damit die Aktivierung nicht auf 25 MB wartet
})())
self.onmessage=e=>{if(e.data==='retry-media')e.waitUntil(retryMedia().catch(()=>{}))}
self.onfetch=e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||url.pathname==='/version.json')return
 if(tracks.includes(url.pathname)&&!req.headers.has('Range')){
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))
  return
 }
 // Große Bilder erst bei Bedarf laden und dann für offline merken
 if(/\.(webp|png)$/.test(url.pathname)&&!core.includes(url.pathname+url.search)){
  e.respondWith((async()=>{
   const cache=await caches.open(images)
   try{const res=await fetch(req);if(res.ok)cache.put(req,res.clone());return res}
   catch{return await cache.match(req)||Response.error()}
  })())
  return
 }
 // Versionierte Dateien (?v=) ändern sich innerhalb einer SW-Version nie: direkt aus dem Cache
 if(url.searchParams.has('v')){
  e.respondWith(caches.open(version).then(c=>c.match(req)).then(hit=>hit||fetch(req)))
  return
 }
 // Sonst Netz zuerst, nach 3 s ohne Antwort die gespeicherte Fassung
 e.respondWith((async()=>{
  const cache=await caches.open(version),key=req.mode==='navigate'?'/':req
  const net=fetch(req,{cache:'no-cache'})
  const late=new Promise(r=>setTimeout(r,3000)).then(()=>cache.match(key)).then(hit=>hit||net)
  try{return await Promise.race([net,late])}
  catch{return await cache.match(key)||Response.error()}
 })())
}
