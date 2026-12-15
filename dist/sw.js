const version='vybsy-57'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['/','/style.css?v=53','/phrases.js?v=38','/art.js?v=29','/weather.js?v=25','/jump.js?v=25','/heartbeat.js?v=38','/moods.js?v=41','/playground.js?v=42','/app.js?v=50','/progress.js?v=39','/face.svg','/mascot-bun.svg','/mascot-space.svg','/mascot-nocap.svg','/mascot-slay.svg','/mascot-gold.svg','/miami.svg','/fonts/inter.woff2','/fonts/instrument-serif.woff2','/fonts/instrument-serif-italic.woff2','/clips.js?v=15',...Array.from({length:20},(_,t)=>'/audio/'+t+'.mp3'),'/manifest.webmanifest','/vybsy-v23.webmanifest','/homescreen.html','/crush-v23-1024.png','/apple-touch-icon.png','/apple-touch-icon-precomposed.png','/crush-v23-180.png','/crush-v23-192.png','/crush-v23-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith("vybsy-")&&k!==version)await caches.delete(k)})())
self.onfetch=e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(fetch(e.request).catch(async()=>await (await caches.open(version)).match(e.request.mode==='navigate'?'/':e.request)||Response.error()))
}
