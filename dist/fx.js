// Freche Animationen (v2.1). Jede lässt sich unter Optionen → Look einzeln ausschalten.
const fxList=[
 ['eyeroll','Augenrollen','Nach einer Serie ab 3 und dann einem Fehler: „Seriously, mate?“'],
 ['speed','Speed-Lines','Richtig in unter 2 Sekunden: „Too fast, bruv!“'],
 ['idle','Ungeduldiges Maskottchen','Auf der Startseite nach 8 Sekunden ohne Eingabe'],
 ['pull','Gummi-Maskottchen','Startseite oben herunterziehen: dehnen und „Boing!“'],
 ['mwah','Mwah!','Beim Speichern einer Karte als Liebling'],
 ['goal','Jubel bei der Daily Quest','Konfetti und Dab, wenn die Daily Quest geschafft ist'],
 ['sleep','Schlafmaske','Beim Wechsel in den Night-Modus'],
 ['charts','Charts-Spotlight','Scheinwerfer schwenkt beim Öffnen auf Platz 1']
]
const fxReduce=matchMedia('(prefers-reduced-motion: reduce)')
function fxOn(k){return state.fx?.[k]!==false&&!fxReduce.matches}
function fxMascot(){return mascots[state.mascot||0]?.[0]||'face.svg'}
function fxPop(cls,html,ms,at){
 document.querySelectorAll('.fxPop.'+cls.split(' ')[0]).forEach(e=>e.remove())
 if(document.querySelector('.levelUp'))return
 const el=document.createElement('div');el.className='fxPop '+cls;el.setAttribute('aria-hidden','true');el.innerHTML=html
 if(at){const r=at.getBoundingClientRect();el.style.left=(r.left+r.width/2)+'px';el.style.top=(r.top+r.height/2)+'px'}
 document.body.append(el);setTimeout(()=>el.remove(),ms);return el
}
const fxFace=(eyes,mouth,extra='')=>`<svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="42" fill="#fffaf2" stroke="#201e25" stroke-width="4"/><path d="M20 58Q14 30 40 24Q50 8 70 18Q96 10 102 36Q110 46 100 60L92 42Q78 56 66 40Q54 54 44 42Q36 54 28 46Z" fill="#201e25"/>${eyes}${mouth}${extra}</svg>`
const fxApi={
 eyeroll(){
  const eyes='<g class="fxRoll"><circle cx="45" cy="66" r="9" fill="#fff" stroke="#201e25" stroke-width="3"/><circle cx="75" cy="66" r="9" fill="#fff" stroke="#201e25" stroke-width="3"/><g class="fxPupils"><circle cx="45" cy="68" r="4" fill="#201e25"/><circle cx="75" cy="68" r="4" fill="#201e25"/></g></g>'
  fxPop('fxRollBox',`<div class="fxFace">${fxFace(eyes,'<path d="M48 90h24" stroke="#201e25" stroke-width="4" stroke-linecap="round"/>','<path d="M34 54l18 4M86 54l-18 4" stroke="#201e25" stroke-width="4" stroke-linecap="round"/>')}</div><b lang="en">Seriously, mate?</b>`,2300)
 },
 speed(){
  const lines=Array.from({length:18},(_,i)=>`<i style="--a:${i*20}deg;--d:${(i%5)*40}ms"></i>`).join('')
  fxPop('fxSpeed',`<div class="fxLines">${lines}</div><b lang="en">Too fast, bruv!</b>`,1300)
 },
 mwah(btn){
  const hearts=Array.from({length:6},(_,i)=>`<i style="--x:${(i-2.5)*16}px;--d:${i*60}ms">❤</i>`).join('')
  fxPop('fxMwah',`${hearts}<b lang="en">Mwah!</b>`,1400,btn)
 },
 goal(label='Daily Quest: smashed!'){
  const bits=Array.from({length:36},(_,i)=>`<i style="left:${(i*29)%100}%;--d:${(i%9)*70}ms;--r:${(i*47)%360}deg;background:${['#ff5fae','#ffd24d','#5ec8ff','#b5a2ff','#c9f27a'][i%5]}"></i>`).join('')
  fxPop('fxGoal',`<div class="fxConfetti">${bits}</div><div class="fxDab"><svg class="fxArms" viewBox="0 0 160 140"><path d="M96 92L150 34" stroke="#201e25" stroke-width="11" stroke-linecap="round"/><path d="M96 92L150 34" stroke="#ffafdb" stroke-width="5" stroke-linecap="round"/><path d="M62 96L22 70L58 50" stroke="#201e25" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M62 96L22 70L58 50" stroke="#ffafdb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg><img src="${fxMascot()}" alt=""></div><b>${label}</b>`,2800)
 },
 sleep(){
  const eyes='<rect x="24" y="56" width="72" height="20" rx="10" fill="#7d5bd6" stroke="#201e25" stroke-width="3"/><path d="M36 66q8 5 16 0M68 66q8 5 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 62l-8-6M102 62l8-6" stroke="#201e25" stroke-width="3"/>'
  fxPop('fxSleep',`<div class="fxFace">${fxFace(eyes,'<ellipse class="fxYawn" cx="60" cy="92" rx="8" ry="10" fill="#201e25"/>')}<span class="fxZ">z</span><span class="fxZ">z</span><span class="fxZ">Z</span></div><b lang="en">Night, mate.</b>`,2400)
 }
}
function fxPlay(k,...a){if(fxOn(k))try{fxApi[k](...a)}catch{}}

// Startseite: ungeduldig nach 8 s ohne Eingabe
let fxIdleTimer
function fxIdleArm(fromShow){
 clearTimeout(fxIdleTimer)
 if(fromShow===true)document.querySelectorAll('.fxPop:not(.fxGoal):not(.fxSleep)').forEach(e=>e.remove())
 document.querySelector('.hero.impatient')?.classList.remove('impatient')
 if(document.hidden||page!==0||!fxOn('idle'))return
 fxIdleTimer=setTimeout(()=>{
  const hero=document.querySelector('#app .hero');if(!hero||page!==0)return
  hero.classList.add('impatient')
  const b=hero.querySelector('.heroBubble');if(b&&!b.dataset.orig){b.dataset.orig=b.innerHTML;b.innerHTML='<b>Wir warten, mate&nbsp;…</b><small lang="de">Tick, tack. Eine Runde?</small>'}
 },8000)
}
function fxIdleWake(){
 const hero=document.querySelector('#app .hero.impatient')
 if(hero){hero.classList.remove('impatient');const b=hero.querySelector('.heroBubble');if(b?.dataset.orig){b.innerHTML=b.dataset.orig;delete b.dataset.orig}}
 fxIdleArm()
}
for(const ev of ['pointerdown','keydown','scroll','touchstart'])addEventListener(ev,fxIdleWake,{passive:true})
document.addEventListener("visibilitychange",fxIdleWake)

// Startseite: oben herunterziehen dehnt das Maskottchen
let fxPullY=null,fxPullD=0
addEventListener('touchstart',e=>{fxPullY=page===0&&scrollY<=0&&fxOn('pull')&&e.touches.length===1?e.touches[0].clientY:null;fxPullD=0},{passive:true})
addEventListener('touchmove',e=>{
 if(fxPullY==null)return
 fxPullD=Math.max(0,Math.min(140,e.touches[0].clientY-fxPullY))
 const img=document.querySelector('#app .hero>img,#app .hero>.lookFace');if(img){img.classList.remove('fxBoing');img.style.transformOrigin='50% 0';img.style.transform=`scale(${1-fxPullD/700},${1+fxPullD/260})`}
},{passive:true})
addEventListener('touchend',()=>{
 if(fxPullY==null)return
 const img=document.querySelector('#app .hero>img,#app .hero>.lookFace')
 if(img&&fxPullD>12){img.style.transform='';void img.offsetWidth;img.classList.add('fxBoing');if(fxPullD>60)fxPop('fxBoingTxt','<b lang="en">Boing!</b>',900,img)}
 else if(img)img.style.transform=''
 fxPullY=null
},{passive:true})

// v2.9 Tipp-Gefühl wie bei der iPhone-Tastatur. iPhone (iOS 18+): ein unsichtbarer Schalter löst den System-Haptik-Tick aus. Android: kurze Vibration.
let hapticLabel=null
function tapFeel(){
 if(state.tapFeel===false)return
 if(iphoneApp){globalThis.Capacitor.Plugins?.Haptics?.impact({style:"LIGHT"}).catch(()=>{});return}
 try{
  if(navigator.vibrate&&!/iP(hone|ad|od)/.test(navigator.userAgent)){navigator.vibrate(8);return}
  if(!hapticLabel){
   hapticLabel=document.createElement('label');hapticLabel.id='hapticSwitch';hapticLabel.setAttribute('aria-hidden','true')
   hapticLabel.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none'
   hapticLabel.innerHTML='<input type="checkbox" switch tabindex="-1">'
   document.body.append(hapticLabel)
  }
  hapticLabel.click()
 }catch{}
}
document.addEventListener('click',e=>{
 if(e.target.closest?.('#hapticSwitch'))return
 if(e.target.closest?.('button,a[href],label,summary,select,input,[role=button]'))tapFeel()
},true)
