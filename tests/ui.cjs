// Oberflächen-Test: alle Hauptseiten auf kleinem und großem iPhone, in allen Looks, bei Tag und Nacht.
// Prüft Programmfehler, fehlende Dateien, Knöpfe ohne Funktion, Überlauf am Rand, Schrift unter 11 px
// und Text, der fast unsichtbar auf seinem Hintergrund steht. Ohne Playwright wird der Test übersprungen.
let chromium
try{({chromium}=require('playwright'))}catch{console.log('ui: Playwright fehlt – übersprungen');process.exit(0)}
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../dist')
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.txt':'text/plain'}
const server=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)})
const seasons=[0,1,2,4,6],pages=[[0],[1],[2],[3],[5],[6,0],[6,1],[6,2],[6,3],[7]]
const configs=[];for(const s of seasons)for(const n of [0,1])configs.push([390,s,n]);configs.push([320,6,0],[320,0,1],[430,6,0])
server.listen(0,async()=>{
 const base='http://localhost:'+server.address().port+'/',problems=new Set(),b=await chromium.launch()
 try{
  for(const [w,s,n] of configs){
   const ctx=await b.newContext({viewport:{width:w,height:740},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await ctx.newPage(),tag=`${w}px Look ${s}${n?' Nacht':''}`
   p.on('pageerror',e=>problems.add(tag+': Fehler '+e.message))
   p.on('response',r=>{if(r.status()>=400)problems.add(tag+': '+r.status()+' '+r.url().replace(base,'/'))})
   await p.goto(base);await p.evaluate(([s,n])=>{state.welcomed=true;state.season=s;state.display=n?1:0;save()},[s,n]);await p.reload();await p.waitForTimeout(300)
   for(const [pg,tab] of pages){
    await p.evaluate(([pg,tab])=>{if(pg===6)lootTab=tab;show(pg)},[pg,tab]);await p.waitForTimeout(150)
    const found=await p.evaluate(()=>{
     const out=[],W=innerWidth,own=el=>[...el.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())
     const rgb=c=>{const m=c.match(/[\d.]+/g)?.map(Number)||[0,0,0,0],k=c.startsWith('color(')?255:1;return {r:m[0]*k,g:m[1]*k,b:m[2]*k,a:m[3]??1}}
     const lum=({r,g,b})=>[r,g,b].map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)
     const backdrop=el=>{for(let a=el;a;a=a.parentElement){const cs=getComputedStyle(a);if(cs.backgroundImage!=='none'||cs.filter!=='none'||cs.backdropFilter!=='none'&&cs.backdropFilter)return null;const c=rgb(cs.backgroundColor);if(c.a>=.95)return c;if(c.a>0)return null}return rgb('rgb(255,255,255)')}
     for(const el of document.querySelectorAll('[onclick]'))for(const f of el.getAttribute('onclick').match(/(?<![.\w$])[a-zA-Z_$][\w$]*(?=\()/g)||[])if(typeof window[f]!=='function'&&!['if','Math','String','Number'].includes(f))out.push('Knopf ruft fehlende Funktion '+f+'()')
     for(const el of document.querySelectorAll('#app *,header *,#nav *')){
      if(!own(el)||el.closest('[aria-hidden=true],[hidden]'))continue
      const r=el.getBoundingClientRect(),cs=getComputedStyle(el);if(!r.width||!r.height||cs.visibility==='hidden'||+cs.opacity<.05)continue
      const label=el.tagName.toLowerCase()+(el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\s+/)[0]:'')+' „'+el.textContent.trim().slice(0,24)+'“'
      if(r.right>W+1&&cs.position!=='fixed'){let clipped=false;for(let a=el.parentElement;a&&a!==document.body;a=a.parentElement)if(/hidden|clip|auto|scroll/.test(getComputedStyle(a).overflowX))clipped=true;if(!clipped)out.push('ragt über den Rand: '+label)}
      if(parseFloat(cs.fontSize)<10.9)out.push('Schrift '+cs.fontSize+': '+label)
      const bg=backdrop(el),fg=rgb(cs.color);if(bg&&fg.a>.5){const [x,y]=[lum(fg),lum(bg)].sort((a,b)=>b-a);if((x+.05)/(y+.05)<1.6)out.push('kaum lesbar: '+label)}
     }
     if(/undefined|NaN|\[object /.test(document.getElementById('app').innerText))out.push('Platzhalter im Text (undefined/NaN)')
     return out})
    for(const f of found)problems.add(`${tag}, Seite ${pg}${tab!=null?'/'+tab:''}: ${f}`)
   }
   await ctx.close()
  }
 }finally{await b.close();server.close()}
 if(problems.size){console.log([...problems].slice(0,40).join('\n'));console.log('ui: '+problems.size+' Probleme');process.exit(1)}
 console.log('ui OK',configs.length,'Ansichten ×',pages.length,'Seiten')
})
