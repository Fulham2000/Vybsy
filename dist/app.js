const iphoneApp=globalThis.Capacitor?.getPlatform?.()==='ios'
function answerFeedback(ok){
 if(!state.haptic)return
 if(iphoneApp){
  globalThis.Capacitor.Plugins?.Haptics?.notification({type:ok?'SUCCESS':'ERROR'}).catch(()=>{})
  return
 }
 try{navigator.vibrate?.(ok?14:[18,35,18])}catch{}
}
// XP: 10 pro Treffer, ab 5 in Folge ×1,5, ab 10 ×2, ab 20 ×3
function comboMult(c){return c>=20?3:c>=10?2:c>=5?1.5:1}
function xpTotal(){return state.ok*10+(state.bonusXp||0)}
function hallBack(){let k=[0,1,3,4,6,7,8].includes(hallOrigin)?hallOrigin:0;if(k===4&&!state.game?.ids)k=0;return `<button class="back" onclick="show(${k===8?7:k})">${icon('back')} ${({0:'Home',1:'Heartbeat',3:'Optionen',4:'Zur Runde',6:'Loot',7:'Playground',8:'Playground'})[k]}</button>`}
function pointsLabel(){const d=streakDays();const f=state.progress.freezes||0,v=levelProgress();return '<span class="lvlBadge" style="--p:'+v.pct+'%" aria-label="Level '+v.L+'">'+v.L+'</span>'+xpTotal().toLocaleString('de-DE')+' XP'+(d?'<span class="flame">🔥 '+d+(f?' <i class="freeze" aria-label="'+f+' Streak-Freeze">🧊</i>':'')+'</span>':'')}
let autoTimer
function stopAutoNext(){clearTimeout(autoTimer);autoTimer=0;document.querySelector('.autoGo')?.classList.remove('autoGo')}
function armAutoNext(g,ok){
 stopAutoNext()
 if(!ok||!state.autoNext||g.deadline)return
 const btn=document.querySelector('.quiz .full');if(!btn)return
 btn.style.setProperty('--auto',state.autoNext+'ms');btn.classList.add('autoGo')
 autoTimer=setTimeout(()=>{autoTimer=0;if(state.game===g&&page===4&&g.pick!==undefined)advance()},state.autoNext)
}
document.addEventListener('pointerdown',e=>{if(autoTimer&&!e.target.closest?.('.quiz .full'))stopAutoNext()},true)
// Level: Schwelle für Level L = 25·(L−1)·(L+2) XP
const rankTitles=[[1,'Tourist','Gerade gelandet'],[3,'Fresher','Erstsemester im Slang'],[5,'Local','Du gehörst dazu'],[8,'Regular','Stammgast im Pub'],[10,'Proper Geezer','Ein echter Kerl, innit'],[13,'Slang Scholar','Gelehrter der Gosse'],[16,'Certified Rizzler','Charme mit Zertifikat'],[20,'Main Character','Die Story dreht sich um dich'],[25,'Vibe Lord','Herrscher über alle Vibes'],[30,'Slang Sensei','Meister der Umgangssprache'],[40,'Built Different','Aus anderem Holz geschnitzt'],[50,'Final Boss','Niemand kommt an dir vorbei']]
const levelAt=L=>25*(L-1)*(L+2)
function levelOf(xp=xpTotal()){let L=1;while(L<99&&xp>=levelAt(L+1))L++;return L}
function rankOf(L){let r=rankTitles[0];for(const t of rankTitles)if(L>=t[0])r=t;return r}
function levelProgress(xp=xpTotal()){const L=levelOf(xp),a=levelAt(L),b=levelAt(L+1);return {L,pct:Math.round(100*(xp-a)/(b-a)),left:b-xp,title:rankOf(L)[1],meaning:rankOf(L)[2]}}
function levelCard(){const v=levelProgress();return `<section class="box levelCard"><span class="lvlBadge big" style="--p:${v.pct}%">${v.L}</span><div><small>Level ${v.L}</small><b lang="en">${v.title}</b><span>${v.meaning}</span><span class="lvlBar"><i style="width:${v.pct}%"></i></span><span>Noch ${v.left.toLocaleString('de-DE')} XP bis Level ${v.L+1}${rankOf(v.L+1)[1]!==v.title?' · '+rankOf(v.L+1)[1]:''}</span></div></section>`}
function checkLevelUp(){
 const L=levelOf()
 if(!state.seenLevel||L<=state.seenLevel){if(!state.seenLevel){state.seenLevel=L;save()}return}
 state.seenLevel=L;save();stopAutoNext()
 try{showLevelUp(L)}catch{}
}
function showLevelUp(L){
 const [,title,meaning]=rankOf(L),newTitle=rankOf(L-1)[1]!==title
 document.querySelector('.levelUp')?.remove()
 document.querySelectorAll('.fxPop').forEach(e=>e.remove())
 const el=document.createElement('div');el.className='levelUp';el.setAttribute('role','dialog');el.setAttribute('aria-label','Level '+L)
 const bits=matchMedia('(prefers-reduced-motion: reduce)').matches?'':Array.from({length:34},(_,i)=>`<i style="left:${(i*29)%100}%;--d:${(i%9)*90}ms;--r:${(i*47)%360}deg;background:${['#ff5fae','#ffd24d','#5ec8ff','#b5a2ff','#c9f27a'][i%5]}"></i>`).join('')
 el.innerHTML=`<div class="lvlConfetti" aria-hidden="true">${bits}</div><div class="levelUpCard"><small>Level up!</small><span class="lvlNum">${L}</span>${newTitle?'<p class="lvlNew">Neuer Titel</p>':''}<b lang="en">${title}</b><span>${meaning}</span><button class="cta" onclick="this.closest('.levelUp').remove()">Weiter ${icon('arrow')}</button></div>`
 el.addEventListener('click',e=>{if(e.target===el)el.remove()})
 document.body.append(el);el.querySelector('button').focus({preventScroll:true})
 if(state.lootSound)try{jingle?.()}catch{}
}
// Was ist neu: einmal nach einem Update für bestehende Nutzer
const newsItems=[['🔥','Combo-Bonus','Ab 5 Treffern in Folge gibt es mehr XP, bis ×3.'],['🎁','Belohnungskarte','Nach jeder Runde eine verdeckte Karte aufdecken.'],['⭐','Level & Medaillen','Slang-Titel von Tourist bis Final Boss, Bronze bis Krone pro Kategorie.'],['🧢','Cap or No Cap?','Neues Wischspiel im Playground: echt oder gelogen?'],['🧊','Streak-Freeze','Rettet deine Serie an einem freien Tag.']]
function showNews(){
 const seen=state.seenVersion,cur=appVersion.n
 if(seen===cur)return
 state.seenVersion=cur;save()
 if(!state.welcomed||!state.n||seen&&seen.localeCompare('5.10','en',{numeric:true})>=0)return
 try{
  const el=document.createElement('div');el.className='levelUp newsSheet';el.setAttribute('role','dialog');el.setAttribute('aria-label','Was ist neu')
  el.innerHTML=`<div class="levelUpCard"><small>Neu in Chufflet ${cur}</small><b>Fresh drop! ✨</b><ul>${newsItems.map(([e,t,d])=>`<li><span aria-hidden="true">${e}</span><div><strong>${t}</strong>${d}</div></li>`).join('')}</ul><button class="cta" onclick="this.closest('.newsSheet').remove()">Weiter ${icon('arrow')}</button></div>`
  el.addEventListener('click',e=>{if(e.target===el)el.remove()})
  document.body.append(el);el.querySelector('button').focus({preventScroll:true})
 }catch{}
}
// Tägliche Erinnerung (nur iPhone-App): höchstens eine pro Tag, für die nächsten 7 Tage geplant
const remindHours=[8,12,18,20,22]
const remindLines=[['Oi, mate! 👋','Zwei Minuten Slang? Dein Quick Spin wartet.'],['Vibe check ✨','Fünf Karten, dann bist du wieder up to date.'],['No cap 🧢','Heute schon was Neues gelernt? Jetzt geht’s fix.'],['Lowkey Zeit für Chufflet','Eine kurze Runde, dann ist die Daily Quest drin.'],['Cheers, mate! ☕','Kaffee in der einen Hand, Slang in der anderen?']]
const reminderApi=()=>iphoneApp?globalThis.Capacitor?.Plugins?.LocalNotifications:null
async function scheduleReminder(){
 const LN=reminderApi();if(!LN)return
 try{
  const ids=[1,2,3,4,5,6,7].map(n=>({id:100+n}))
  await LN.cancel({notifications:ids}).catch(()=>{})
  if(!state.remindOn)return
  const now=new Date(),done=(state.progress.days[dayKey()]?.ok||0)>=state.goal,list=[]
  for(let d=0;list.length<7&&d<8;d++){
   const at=new Date(now.getFullYear(),now.getMonth(),now.getDate()+d,state.remindAt,0,0)
   if(at<=now||d===0&&done)continue
   const streak=streakDays(),[title,body]=remindLines[(at.getDate()+d)%remindLines.length]
   list.push({id:101+list.length,title,body:d<=1&&streak>1?'🔥 '+streak+' Tage in Folge. '+body:body,schedule:{at,allowWhileIdle:true}})
  }
  if(list.length)await LN.schedule({notifications:list})
 }catch{}
}
async function setReminder(on){
 const LN=reminderApi()
 if(!LN)return notify('Erinnerungen gibt es in der iPhone-App.')
 if(on){
  let perm=await LN.checkPermissions().catch(()=>({}))
  if(perm.display!=='granted')perm=await LN.requestPermissions().catch(()=>({}))
  if(perm.display!=='granted'){on=false;notify('Mitteilungen sind aus. In den iOS-Einstellungen unter Chufflet erlauben.')}
 }
 state.remindOn=on;save();await scheduleReminder()
 const box=document.getElementById('remindBox');if(box)box.outerHTML=reminderBox()
 if(on)notify('Erinnerung jeden Tag um '+state.remindAt+' Uhr')
}
function setRemindAt(h){state.remindAt=h;save();scheduleReminder();const box=document.getElementById('remindBox');if(box)box.outerHTML=reminderBox()}
function reminderBox(){
 if(!iphoneApp)return `<section class="box" id="remindBox"><h3>Tägliche Erinnerung</h3><p>Eine freundliche Mitteilung am Tag, zur Uhrzeit deiner Wahl. Gibt es in der iPhone-App.</p></section>`
 return `<section class="box" id="remindBox"><h3>Tägliche Erinnerung</h3><label><input type="checkbox" ${state.remindOn?'checked':''} onchange="setReminder(this.checked)">Jeden Tag erinnern</label>
 ${state.remindOn?`<div class="selectLine" role="group" aria-label="Uhrzeit">${remindHours.map(h=>`<button aria-pressed="${state.remindAt===h}" onclick="setRemindAt(${h})">${h} Uhr</button>`).join('')}</div>`:''}
 <p>Höchstens eine Mitteilung am Tag. Ist die Daily Quest schon geschafft, kommt heute keine mehr.</p></section>`
}
// App-Infos
const appVersion={n:'5.99',date:'19.12.2026'}
const appUrl=globalThis.location?.protocol==='https:'?location.origin:'https://chufflet.rudolf-stelzer.workers.dev' // Web: eigene Adresse, iPhone-App: Cloudflare
const about={contact:'',imprint:''} // Kontakt kommt mit dem Impressum (Entwurf: docs/rechtliches-entwurf)
// Maskottchen-Auswahl
const mascots=[['face.svg','Classic'],['mascot-bun.svg','Brand Bun'],['mascot-space.svg','Space Buns'],['mascot-nocap.svg','No Cap'],['mascot-slay.svg','Slay'],['mascot-gold.svg','Gold Tooth'],['crush-dogs.webp','Original',0],['crush-dogs.webp','Mütze',1],['crush-dogs.webp','Regenjacke',2],['dog-outfits.webp','Christmas',0],['dog-outfits.webp','Rainy Day',1],['dog-outfits.webp','Sylvi ♥',2],['mascot-robot.webp?v=3','Butler Bot',undefined,'scene'],['mascot-duo.webp','Bot & Pug',undefined,'scene'],['mascot-duo.webp','Bot & Pug',undefined,'scene'],['mascot-raccoon.webp','Royal Raccoon',undefined,'scene'],['mascot-santa.webp?v=3','Swag Santa',undefined,'scene'],['mascot-vlogger.webp','London Vlogger',undefined,'scene'],['mascot-lowkey.webp','Lowkey Selfie',undefined,'scene'],['face.svg','Classic'],['face.svg','Classic'],['face.svg','Classic'],['mascot-keep-it-real.webp','Keep It Real',undefined,'scene'],['mascot-bar-banter.webp','Bar Banter',undefined,'scene'],['mascot-punk-hang.webp','Hang Loose',undefined,'scene'],['mascot-punk-swing.webp','Mood Swing',undefined,'scene'],['mascot-punk-tile.webp','Pink Tile',undefined,'scene'],['mascot-robo-hang.webp','Hang Bot',undefined,'scene'],['mascot-robo-swing.webp','Swing Bot',undefined,'scene'],['mascot-robo-tile.webp','Pink Bot',undefined,'scene'],['mascot-vlogger.webp','London Vlogger',undefined,'scene'],['mascot-santa-coffee.webp','Coffee Santa',undefined,'scene'],['mascot-santa-sleigh.webp','Turbo Sleigh',undefined,'scene'],['mascot-punk-peek.webp','Peekaboo',undefined,'scene'],['mascot-nice-one.webp','Nice One',undefined,'scene'],['mascot-side-quest-1.webp','Holly Jolly',undefined,'scene'],['mascot-side-quest-2.webp','Check Mate',undefined,'scene'],['mascot-side-quest-3.webp','Groovy',undefined,'scene'],['mascot-side-quest-4.webp','Mod Squad',undefined,'scene'],['mascot-side-quest-5.webp','Plaid Up',undefined,'scene'],['mascot-side-quest-6.webp','Dotty',undefined,'scene'],['face.svg','Classic'],['face.svg','Classic'],['face.svg','Classic'],['face.svg','Classic'],['face.svg','Classic'],['face.svg','Classic'],['mascot-lean-outta.webp','Outta Sight',undefined,'scene'],['mascot-lean-groovy.webp','Leather Mod',undefined,'scene'],['mascot-lean-outta.webp','Outta Sight',undefined,'scene'],['mascot-lean-outta.webp','Outta Sight',undefined,'scene'],['face.svg','Classic'],['face.svg','Classic'],['mascot-wide-shades.webp','Peekaboo Shades',undefined,'scene'],['mascot-wide-mod.webp','Peekaboo Mod',undefined,'scene'],['mascot-wide-ink.webp','Peekaboo Ink',undefined,'scene'],['mascot-wide-xmas.webp','Peekaboo Xmas',undefined,'scene'],['mascot-wide-beats.webp','Peekaboo Beats',undefined,'scene'],['mascot-wide-master.webp','Peekaboo Master',undefined,'scene'],['mascot-wide-modboy.webp','Mod Boy',undefined,'scene'],['mascot-wide-modgirl.webp','Mod Girl',undefined,'scene']]
// 5.87: Sit Tight (43) und Mod Lean (44) entfernt, 5.88: All Chat (41), Cat Eye (49), Ginger (50), Houndstooth Gold (51), Houndstooth (45), Lord Pug (13), Incognito (30); 5.90: Human Error, Cozy Error, by AI (19–21), Sketchy (42), Op Art (46), Op Art Gold (52); die Plätze bleiben, damit gespeicherte Nummern gültig sind
const retiredMascots=[13,14,15,17,18,19,20,21,22,23,26,30,31,41,42,43,44,45,46,49,50,51,52] // 5.92: Bot & Pug, Royal Raccoon, London Vlogger, Lowkey Selfie, Keep It Real, Bar Banter, Pink Tile, Coffee Santa entfernt
const stepMascot=(i,d)=>{do{i=(i+d+mascots.length)%mascots.length}while(retiredMascots.includes(i));return i}
const mascotFamilies=[[0,1,2,3,4,5],[6,7,8,9,10,11],[12],[16,32],[34],[24,25,33,53,54,55,56,57,58,59,60],[27,28,29],[35,36,37,38,39,40],[47,48]]
function previewMascot(button,i){
 const grid=button.closest('.mascotChooser')
 const family=mascotFamilies.findIndex(ids=>ids.includes(i))
 const panel=grid.querySelector('.mascotPanel')
 const trigger=grid.querySelector('[data-family="'+family+'"]')
 const close=button===trigger&&trigger.getAttribute('aria-expanded')==='true'
 grid.querySelectorAll('[data-family]').forEach(el=>el.setAttribute('aria-expanded',!close&&el===trigger))
 if(close){panel.remove();trigger.focus();return}
 const box=panel||document.createElement('div')
 box.className='mascotPanel'
 const ids=mascotFamilies[family]
 const arrow=(direction,label)=>`<button aria-label="${label}" onclick="previewMascot(this,${stepMascot(i,direction)})">${direction<0?'‹':'›'}</button>`
 box.innerHTML=`<div class="mascotViewer">${arrow(-1,'Vorheriges Maskottchen')}${mascotImage(mascots[i])}${arrow(1,'Nächstes Maskottchen')}</div>
 <strong aria-live="polite">${mascots[i][1]}</strong>
 ${ids.length>1?'<div class="mascotPick">'+ids.map(id=>`<button data-variant="${id}" aria-pressed="${id===i}" onclick="previewMascot(this,${id})">${mascotImage(mascots[id])}${mascots[id][1]}</button>`).join('')+'</div>':''}
 <div class="mascotActions"><button onclick="this.closest('.mascotChooser').querySelector('[aria-expanded=true]').click()">Schließen</button><button class="cta" onclick="pickMascot(${i})">${state.mascot===i?'Ausgewählt ✓':'Übernehmen'}</button></div>`
 if(grid.classList.contains('mascotRow'))grid.querySelector('.mascotPick').after(box)
 else grid.querySelector('[data-family="'+Math.min(Math.floor(family/3)*3+2,mascotFamilies.length-1)+'"]').after(box)
 const focus=button.dataset.variant?box.querySelector('[aria-pressed=true]'):button.getAttribute('aria-label')?box.querySelector('[aria-label="'+button.getAttribute('aria-label')+'"]'):trigger
 focus.focus({preventScroll:true})
 box.scrollIntoView({block:'nearest'})
}
function pickMascot(i){
 state.mascot=i;state.mascotPicked=true
 save()
 for(const grid of document.querySelectorAll('.mascotChooser')){
  grid.innerHTML=mascotChoices()
  if(grid.getClientRects().length)grid.querySelector('[aria-pressed=true]').focus()
 }
 notify(mascots[i][1]+' ist jetzt dein Maskottchen')
}
// Startseite 1.3: Sticker, Streak, Leiste, Ticker, Willkommen
const bubbleLines=[['Oi, mate!','Hey, Kumpel!'],['No cap.','Ohne Witz.'],['You got this.','Du packst das.'],['Lowkey hyped.','Heimlich voll gehypt.'],['Innit?','Oder etwa nicht?'],['Ready, bestie?','Bereit, Bestie?'],['Fr fr.','Ganz ehrlich.'],['Vibe check!','Stimmungs-Check!'],['Cheers, mate!','Danke, Kumpel!'],['Big brain time.','Jetzt wird’s schlau.']]
const fxRun=(k,...a)=>typeof fxPlay==='function'&&fxPlay(k,...a)
// Kurzer Effekt nach der Antwort: jede 10. richtige = ein Herz fliegt quer vorbei, falsch = ein kleines gebrochenes Herz fällt
function answerFx(ok){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body)return
 document.querySelectorAll('.ansFx').forEach(e=>e.remove())
 const heart='<path d="M50 86C22 66 8 50 8 32C8 18 19 8 32 8c8 0 14 4 18 11c4-7 10-11 18-11c13 0 24 10 24 24c0 18-14 34-42 54Z"/>'
 const el=document.createElement('div');el.className='ansFx '+(ok?'ansYes':'ansNo');el.setAttribute('aria-hidden','true')
 el.innerHTML=ok?`<svg class="ansHeart" viewBox="0 0 100 94">${heart}</svg>`+[0,1,2].map(i=>`<svg class="ansTrail t${i}" viewBox="0 0 100 94">${heart}</svg>`).join('')
  :'<svg class="ansBroken" viewBox="0 0 100 94"><g class="l"><path d="M50 86C22 66 8 50 8 32C8 18 19 8 32 8c8 0 14 4 18 11l-6 14l9 12l-7 14l6 12Z"/></g><g class="r"><path d="M50 19c4-7 10-11 18-11c13 0 24 10 24 24c0 18-14 34-42 54l-6-12l7-14l-9-12Z"/></g></svg>'
 document.body.append(el);setTimeout(()=>el.remove(),ok?1100:1000)
}
function heroBubble(){const last=state.progress.last,away=last&&last<shift(dayKey(),-2)&&!state.progress.days[dayKey()],[en,de]=away?['Missed you! 👋','Da bist du ja wieder!']:bubbleLines[Math.floor(Date.parse(dayKey())/86400000)%bubbleLines.length];return `<span class="heroBubble${away?' comeback':''}" lang="en" title="${de}"><b>${en}</b><small lang="de">${de}</small></span>`}
function streakDays(){const p=state.progress;return streakAlive(p)?p.run:0}
const newTopics=[31,30,29]
function tileSticker(i,counts){
 if(newTopics.includes(i)&&!counts[i])return '<em class="tSticker new">NEW</em>'
 if(typeof ultraNew!=='undefined'&&decks[i].some(id=>ultraNew.has(id)&&!state.learned.includes(id)))return '<em class="tSticker new">NEW</em>'
 const max=Math.max(...counts)
 if(max>=5&&counts[i]===max)return '<em class="tSticker hot">HOT</em>'
 const tag={2:'GOAL',11:'CRUSH',6:'RETRO',19:'EASY',16:'HARD'}[i]
 return tag&&counts[i]<decks[i].length?'<em class="tSticker '+tag.toLowerCase()+'">'+tag+'</em>':''
}
function homeStrip(){
 const date=dayKey(),today=state.progress.days[date]?.ok||0,n=daily.findIndex(v=>v>today),i=n===-1?8:n,due=dueIds(date),goal=state.goal
 const next=[[goal,'zum Tagesziel 🎯'],...(n===-1?[]:[[daily[i],'🏆<span class="qName"> '+prizes[i]+'</span>']])].filter(t=>t[0]>today).sort((x,y)=>x[0]-y[0])[0]
 const max=Math.max(goal,n===-1?today:daily[i]),pos=v=>Math.min(100,v/max*100)
 const head=today>=goal?'<b>'+icon('target')+' Daily Quest</b> geschafft ✓':'<b>'+icon('target')+' Daily Quest</b> '+today+'/'+goal
 const tail=next?'Noch <b>'+(next[0]-today)+'</b> bis '+next[1]:'Alle Tagestrophäen abgeräumt 🎉'
 return `<button class="homeStrip quest" onclick="lootTab=0;show(6)" aria-label="${today} richtig heute. ${tail.replace(/<[^>]+>/g,'')}"><span class="qHead">${head}</span><span class="qNext">${tail}</span><span class="qBar" aria-hidden="true"><i style="--pct:${pos(today)}%"></i><em style="--at:${pos(goal)}%" class="${today>=goal?'done':''}">🎯</em>${n===-1?'':`<em style="--at:${pos(daily[i])}%">🏆</em>`}</span></button>`+(due.length?`<button class="toplink" onclick="review()"><b>↻ Replay</b> ${due.length} fällig ${icon('arrow')}</button>`:'')+(typeof wrapButton==='function'?wrapButton():'')+((state.errors||[]).length>=3&&!state.game?`<button class="toplink revenge" onclick="start(errors)"><b>⚔️ Revenge Round</b> ${state.errors.length} wollen Revanche ${icon('arrow')}</button>`:'')
}
const tickerCache={}
function tickerCard(word){
 if(word in tickerCache)return tickerCache[word]
 const norm=t=>t.toLowerCase().replace(/[’']/g,"'").replace(/[.!?,]/g,'').trim(),w=norm(word)
 const fixed={cuppa:'a cuppa',proper:'that\'s a proper tune'}[w]
 let hit=fixed?bank.find(x=>norm(x.a[0])===fixed):bank.find(x=>norm(x.a[0])===w)||bank.find(x=>norm(x.a[0]).startsWith(w+' ')&&x.a[0].length<=w.length+14)||bank.find(x=>new RegExp('\\b'+w.replace(/[^a-z' ]/g,'')+'\\b').test(norm(x.a[0]))&&x.a[0].length<=40)
 return tickerCache[word]=hit?hit.i:null
}
function tickerTap(word){
 const id=tickerCard(word);if(id==null)return
 document.querySelector('.wordPop')?.remove()
 const el=document.createElement('div');el.className='wordPop';el.setAttribute('role','status')
 el.innerHTML=`<button class="circle" aria-label="Aussprache" onclick="event.stopPropagation();speak(${id})">${icon('sound')}</button><span><b lang="en">${bank[id].a[0]}</b>${bank[id].a[1]}</span><small>${topics[bank[id].t]||''}</small>`
 el.addEventListener('click',()=>el.remove())
 document.body.append(el);speak(id)
 clearTimeout(tickerTap.t);tickerTap.t=setTimeout(()=>el.remove(),5000)
}
document.addEventListener('click',e=>{const t=e.target.closest?.('.ticker .tw');if(t)tickerTap(t.dataset.tw)})
function jumpSpy(){
 const bar=document.querySelector('.jumpBar');if(!bar)return
 const btns=[...bar.querySelectorAll('button')],heads=[...document.querySelectorAll('.spotGroup h2[id^="spot-"]')]
 let k=-1;const lim=innerHeight*.4
 heads.forEach((h,i)=>{if(h.getBoundingClientRect().top<lim)k=i})
 if(k===jumpSpy.k)return
 jumpSpy.k=k;btns.forEach((b,i)=>b.classList.toggle('on',i===k))
 const on=btns[k];if(on)bar.scrollTo({left:on.offsetLeft-bar.clientWidth/2+on.offsetWidth/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
}
window.addEventListener('scroll',()=>{if(page!==0||jumpSpy.raf)return;jumpSpy.raf=requestAnimationFrame(()=>{jumpSpy.raf=0;jumpSpy()})},{passive:true})
const tickerWords=[['no cap','vibes','innit','it’s giving','say less','slay','lowkey','rizz','periodt','fr fr'],['cheers, mate','knackered','skint','gutted','chuffed','bloody hell','sorted','proper','cuppa','gobsmacked']]
function ticker(k){const w=tickerWords[k].map(x=>tickerCard(x)!=null?`<span class="tw" data-tw="${x}">${x}</span>`:`<span>${x}</span>`).join('<i>✦</i>');return `<div class="ticker ${k?'alt':''}" aria-hidden="true"><div>${w}<i>✦</i>${w}<i>✦</i></div></div>`}
// Begrüßung mit kurzem Einstieg: Themen, Niveau, Tagesziel
const onboardThemes=[['💘','Dating',[11,12,13,23]],['💼','Job & Alltag',[15,14,18,25]],['📺','Serien',[3]],['💂','London',[0,29]],['🗽','New York',[5]],['⚽','Fußball',[2]],['🎮','Gaming',[28]],['✨','Gen Z & Alpha',[9,10,4,21]],['🍻','Party',[16,17]],['🤖','KI & Internet',[1,22]]]
let onboard={step:0,themes:[],level:1,goal:20}
function welcomeStep(n){onboard.step=n;const d=document.querySelector('.welcome');if(d){d.outerHTML=welcomeScreen();document.querySelector('.welcome button')?.focus({preventScroll:true})}}
function welcomeDone(){
 const fav=[...new Set(onboard.themes.flatMap(i=>onboardThemes[i][2]))].filter(t=>t<mix&&decks[t]?.length)
 if(fav.length)state.favTopics=fav
 state.level=onboard.level;state.goal=onboard.goal;state.welcomed=true
 const len=state.roundLen;state.roundLen=5;start(mix);state.roundLen=len;save()
}
function welcomeScreen(){
 const st=onboard.step,dots=`<span class="obDots" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</span>`
 const wrap=(label,body)=>`<div class="welcome" role="dialog" aria-modal="true" aria-label="${label}"><div class="welcomeCard${st?' ob':''}">${body}</div></div>`
 const pickBtn=(on,html,click)=>`<button class="obPick" aria-pressed="${on}" onclick="${click}">${html}</button>`
 if(st===1)return wrap('Was willst du draufhaben?',`${dots}<h1>Was willst du draufhaben?</h1><p>Wähle, so viel du willst. Diese Themen kommen öfter dran.</p><div class="obGrid">${onboardThemes.map(([e,n],i)=>pickBtn(onboard.themes.includes(i),'<b>'+e+'</b>'+n,`onboard.themes=onboard.themes.includes(${i})?onboard.themes.filter(x=>x!==${i}):[...onboard.themes,${i}];this.setAttribute('aria-pressed',onboard.themes.includes(${i}))`)).join('')}</div><button class="cta" onclick="welcomeStep(2)">Weiter ${icon('arrow')}</button>`)
 if(st===2)return wrap('Wie gut ist dein Englisch?',`${dots}<h1>Wie gut ist dein Englisch?</h1><div class="obList">${[['🐣','Geht so','Die falschen Antworten sind leicht zu erkennen.'],['😎','Ganz okay','Ein bisschen Nachdenken.'],['🔥','Ziemlich gut','Alle Antworten sehen fast gleich aus.']].map(([e,n,h],i)=>pickBtn(onboard.level===i,'<b>'+e+'</b><span><strong>'+n+'</strong>'+h+'</span>',`onboard.level=${i};welcomeStep(3)`)).join('')}</div><button class="textAction" onclick="welcomeStep(1)">Zurück</button>`)
 if(st===3)return wrap('Welcher Look gefällt dir?',`${dots}<h1>Welcher Look gefällt dir?</h1><p>Lässt sich jederzeit unter Optionen ändern.</p><div class="obList">${[[7,'🌸','Pastell, hell und freundlich'],[8,'🌳','Parkgrün, ruhig und klar'],[9,'⚓','Marine und Gold, dunkel'],[10,'🎨','Street-Art, dunkel und kantig'],[11,'🏛️','Kalkstein und Burgund, hell'],[12,'🎸','Bühne mit Bernstein und Magenta, dunkel']].map(([k,e,h])=>pickBtn(state.season===k,'<b>'+e+'</b><span><strong>'+seasons[k]+'</strong>'+h+'</span>',`state.season=${k};state.mascotPicked=false;applyTheme(state.theme);save();welcomeStep(4)`)).join('')}</div><button class="textAction" onclick="welcomeStep(2)">Zurück</button>`)
 if(st===4)return wrap('Wie viel Zeit hast du am Tag?',`${dots}<h1>Wie viel Zeit am Tag?</h1><p>Daraus wird deine Daily Quest.</p><div class="obList">${[['☕','2 Minuten',10],['🎧','5 Minuten',20],['🧠','15 Minuten',50]].map(([e,n,g])=>pickBtn(onboard.goal===g,'<b>'+e+'</b><span><strong>'+n+'</strong>'+g+' richtige Antworten</span>',`onboard.goal=${g};welcomeDone()`)).join('')}</div><button class="textAction" onclick="welcomeStep(3)">Zurück</button>`)
 return wrap('Willkommen',`<span class="heroSticker big">CRUSH?</span>${homeFace()}<h1>Verliebt oder zerquetscht?</h1><p>Lern das Englisch, das dir in der Schule keiner beigebracht hat. Echter Slang, kleine Spiele, große Erfolge.</p><button class="cta" onclick="welcomeStep(1)">Los geht’s ${icon('arrow')}</button><button class="textAction" onclick="state.welcomed=true;save();show(0)">Erst mal umschauen</button>`)
}
// Einstellungen: Auswahlgruppen und Lieblingskategorien
function choice(key,label,values,name){return `<div class="selectLine" role="group" aria-label="${label}" data-choice="${key}">${values.map(v=>`<button aria-pressed="${state[key]===v}" onclick="setChoice('${key}',${v})">${name(v)}</button>`).join('')}</div>`}
function setChoice(key,v){state[key]=v;save();document.querySelectorAll('[data-choice="'+key+'"] button').forEach(b=>b.setAttribute('aria-pressed',b.getAttribute('onclick')===`setChoice('${key}',${v})`))}
function toggleFavTopic(t,b){const f=state.favTopics;const i=f.indexOf(t);if(i<0)f.push(t);else f.splice(i,1);b.setAttribute('aria-pressed',i<0);save()}
// Backup
function backupText(){return JSON.stringify({...state,backupVersion:2,appVersion:appVersion.n})}
function storageWarning(message){
 const el=document.getElementById?.('storageWarning')
 if(el){el.hidden=!message;el.textContent=message}
}
function validBackup(d){
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const nat=x=>Number.isSafeInteger(x)&&x>=0
 const id=x=>nat(x)&&x<bank.length
 const idx=(k,len)=>String(+k)===k&&nat(+k)&&+k<len
 const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&dayKey(new Date(x+'T12:00:00'))===x
 const ids=x=>Array.isArray(x)&&x.every(id)&&new Set(x).size===x.length
 const dict=(x,test)=>obj(x)&&Object.entries(x).every(([k,v])=>test(k,v))
 const pair=x=>Array.isArray(x)&&x.length===2&&x.every(nat)&&x[0]<=x[1]
 const score=x=>obj(x)&&nat(x.ok)&&nat(x.n)&&x.ok<=x.n
 const list=x=>Array.isArray(x)&&x.length<=9&&x.every(r=>obj(r)&&id(r.id)&&date(r.date)&&Number.isFinite(r.value)&&r.value>=0)
 if(!score(d)||!nat(d.best)||![undefined,1,2].includes(d.backupVersion))return false
 if(!['learned','fav','broken','errors'].every(k=>ids(d[k])))return false
 const p=d.progress
 if(!obj(p)||!nat(p.run)||!nat(p.top)||p.run>p.top||p.last&&!date(p.last))return false
 if(!dict(p.words,(k,w)=>idx(k,bank.length)&&score(w)&&nat(w.lv)&&w.lv<=5&&nat(w.miss)&&nat(w.row)&&(!w.last||date(w.last))&&date(w.due)))return false
 if(!dict(p.badges,(k,v)=>/^[dsthg]\d+$/.test(k)&&idx(k.slice(1),k[0]==='h'?topics.length*3:k[0]==='g'?topics.length:k[0]==='s'?secrets.length:9)&&date(v)))return false
 if(!dict(p.days,(k,v)=>date(k)&&score(v)&&nat(v.timed)&&nat(v.time)&&nat(v.best)&&v.timed<=v.n&&
   ['first','early','late','recall'].every(f=>pair(v[f]))&&Array.isArray(v.hours)&&v.hours.length===24&&v.hours.every(pair)&&
   Array.isArray(v.topics)&&v.topics.length<=topics.length&&v.topics.every(pair)&&dict(v.words,(key,a)=>idx(key,bank.length)&&pair(a))))return false
 if(!['over','perfect','perfect75','fast'].every(k=>list(p[k]??[])))return false
 if(p.fastBySize!==undefined&&!dict(p.fastBySize,(k,v)=>['5','10','20'].includes(k)&&list(v)))return false
 if(!dict(d.records,(k,rows)=>['miss','tries','back','speed','streak','almost','almost75','night'].includes(k)&&dict(rows,(a,n)=>(k==='night'?date(a):idx(a,k.startsWith('almost')?topics.length:bank.length))&&Number.isFinite(n)&&n>0)))return false
 if(!dict(d.pbs??{},(k,b)=>Object.hasOwn(bestLabels,k)&&obj(b)&&nat(b.score)&&nat(b.total)&&b.score<=b.total&&date(b.day)))return false
 if(d.trainingMode!==undefined&&!Object.hasOwn(trainingModes,d.trainingMode))return false
 if(d.roundLen!==undefined&&![5,10,20].includes(d.roundLen))return false
 if(d.goal!==undefined&&![10,20,50,100].includes(d.goal))return false
 if(d.favTopics!==undefined&&(!Array.isArray(d.favTopics)||!d.favTopics.every(i=>nat(i)&&i<topics.length)))return false
 if(!dict(d.sceneBest??{},(k,n)=>/^[a-z]+$/.test(k)&&nat(n)&&n<=4))return false
 if(d.five!=null&&(!date(d.five.day)||!ids(d.five.ids)||d.five.ids.length!==5||d.five.score!=null&&(!nat(d.five.score)||d.five.score>5)))return false
 const g=d.game
 if(g!=null){
  if(!obj(g)||!ids(g.ids)||!nat(g.j)||g.j>=g.ids.length||![g.combo,g.score,g.wrong].every(nat)||g.score>g.j+Number(g.pick!==undefined)||g.combo>g.score)return false
  if(g.mode!=null&&!Object.hasOwn(games,g.mode)||g.mode==='rush'&&!Number.isFinite(g.deadline))return false
  if(g.topic!=null&&(!nat(g.topic)||g.topic>=topics.length)||g.day!=null&&!date(g.day))return false
  if(g.opts!==undefined&&(!ids(g.opts)||g.opts.length!==3||!g.opts.includes(g.ids[g.j])))return false
  if(g.pick!==undefined&&!g.opts?.includes(g.pick)||g.decoy!==undefined&&!id(g.decoy))return false
  if(['elapsed','activeMs','lost'].some(k=>g[k]!=null&&(!Number.isFinite(g[k])||g[k]<0)))return false
 }
 return true
}
function restoreBackup(text,undo=false){
 let data
 try{
  text=text.trim()
  if(/^(VYBSY|CHUFFLET)1:/.test(text))text=fromBase64(text.slice(text.indexOf(':')+1))
  data=JSON.parse(text)
  if(!validBackup(data))throw Error()
 }catch{return notify('Ungültige Sicherung. Dein Lernstand bleibt erhalten.')}
 if(!confirm((undo?'Vorherigen Stand wiederherstellen?':'Sicherung laden?')+' '+data.n+' Antworten, '+data.fav.length+' Favoriten. Der jetzige Stand wird zuvor gesichert.'))return
 try{
  const previous=backupText()
  if(!validBackup(JSON.parse(previous)))throw Error()
  localStorage.setItem(key+'-undo',previous)
  localStorage.setItem(key,JSON.stringify(data))
 }catch{return storageWarning('Import abgebrochen. Sichere deinen Stand als Datei und prüfe den Gerätespeicher.')}
 location.reload()
}
function restorePrevious(){
 try{
  const old=localStorage.getItem(key+'-undo')
  if(old)restoreBackup(old,true)
  else notify('Noch keine Sicherung vor einem Import vorhanden.')
 }catch{storageWarning('Kein Zugriff auf die lokale Sicherung.')}
}
async function importFile(input){
 const f=input.files?.[0]
 if(!f)return
 try{restoreBackup(await f.text())}catch{notify('Datei konnte nicht gelesen werden.')}
 finally{input.value=''}
}
// In der iPhone-App gibt es keine Downloads: Dateien über das Teilen-Menü sichern.
async function saveFile(name,data,type,base64=false){
 if(iphoneApp){
  const {Filesystem,Share}=globalThis.Capacitor.Plugins
  const file=await Filesystem.writeFile({path:name,data,directory:'CACHE',...(base64?{}:{encoding:'utf8'})})
  try{await Share.share({title:name,files:[file.uri]})}catch(e){if(/cancel/i.test(e?.message||e))return false;throw e}
  return true
 }
 const a=document.createElement('a')
 a.href=base64?'data:'+type+';base64,'+data:URL.createObjectURL(new Blob([data],{type}))
 a.download=name;document.body.append(a);a.click()
 setTimeout(()=>{if(!base64)URL.revokeObjectURL(a.href);a.remove()},1000)
 return true
}
async function exportBackup(){try{if(await saveFile('chufflet-backup-'+dayKey()+'.json',backupText(),'application/json'))notify('Backup gespeichert')}catch{notify('Backup nicht möglich')}}
// UTF-8 sicher in Base64 und zurück, in Blöcken gegen Stack-Fehler bei großen Backups
function toBase64(text){const bytes=new TextEncoder().encode(text);let bin='';for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(bin)}
function fromBase64(code){return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(code.replace(/\s+/g,'')),c=>c.charCodeAt(0)))}
function copyBackup(){const code='CHUFFLET1:'+toBase64(backupText());(navigator.clipboard?.writeText(code)||Promise.reject()).then(()=>notify('Backup-Code kopiert'),()=>{const t=document.getElementById('backupCode');t.hidden=false;t.value=code;t.select();notify('Code markiert, bitte kopieren')})}
function importCode(){const t=document.getElementById('backupCode');if(t.hidden||!t.value.trim()){t.hidden=false;t.value='';t.focus();notify('Code einfügen und nochmal tippen');return}restoreBackup(t.value)}
// Begrüßung je nach Tageszeit
function greeting(){const h=new Date().getHours();return h>=5&&h<11?['Morning, mate.','Los geht’s']:h>=11&&h<17?['What’s good?','Los geht’s']:h>=17&&h<22?['Evening vibes.','Auf geht’s']:['Still up, mate?','Noch eine Runde']}
const mix=topics.length,errors=mix+1,favorites=mix+2,broken=mix+3
const decks=topics.map((_,t)=>bank.filter(x=>x.t===t).map(x=>x.i))
const key='chufflet-v1',state=loadState()
const navItems=[['Home',0,'home'],['Spiele',7,'game'],['Heartbeat',1,'heart'],['Loot',6,'cup'],['Optionen',3,'gear']]
let page=0,timer,started=0,chartIndex=0,hallOrigin=0,prevPage=0 // hallOrigin: woher Charts/Brain Check geöffnet wurden
function loadState(){
 const fresh={tapFeel:true,chartSeen:{},lookProps:true,fx:{},passCount:0,passUsed:false,pbs:{},five:null,haptic:false,trainingMode:'classic',display:0,size:0,space:0,shape:0,skyMotion:true,season:0,night:false,sound:0,progress:readProgress(),lootSound:true,effects:true,ok:0,n:0,best:0,fav:[],broken:[],learned:[],errors:[],game:null,records:{},auto:false,rate:1,accent:"Auto",chime:true,theme:0,goal:20,roundLen:10,level:1,favTopics:[],sceneBest:{},welcomed:false,mascot:0,mascotPicked:false,dark:true,bonusXp:0,autoNext:0,remindOn:false,remindAt:19,seenLevel:0,chests:null,boss:null,wrapSeen:'',capBest:null,exampleFirst:false,healRow:{},seenVersion:''}
 const valid=id=>Number.isInteger(id)&&!!bank[id]
 try{
  const saved=JSON.parse(localStorage.getItem('chufflet-v1')??'null')
  if(!saved){fresh.seenVersion=appVersion.n;fresh.season=defaultLook;return fresh} // 5.92: neue Nutzer starten im Look Notting Hill
  if(Number.isInteger(saved.passCount)&&saved.passCount>0&&saved.passCount<100){
   fresh.passCount=saved.passCount
   fresh.passUsed=saved.passUsed===true
  }
  fresh.progress=readProgress(saved.progress)
  fresh.haptic=saved.haptic===true
  fresh.oneLife=saved.oneLife===true
  if(Object.hasOwn(trainingModes,saved.trainingMode))fresh.trainingMode=saved.trainingMode
  if(Array.isArray(saved.five?.ids)&&saved.five.ids.length===5&&saved.five.ids.every(valid)&&saved.five.day===dayKey())fresh.five={day:saved.five.day,ids:saved.five.ids,score:Number.isInteger(saved.five.score)?saved.five.score:null}
  for(const [k,b] of Object.entries(saved.pbs||{}))if(Object.hasOwn(bestLabels,k)&&Number.isInteger(b?.score)&&b.score>0&&b.score<=b.total&&Number.isInteger(b.total)&&/^\d{4}-\d{2}-\d{2}$/.test(b.day))fresh.pbs[k]=b
  for(const field of ['ok','n','best'])if(Number.isSafeInteger(saved[field])&&saved[field]>=0)fresh[field]=saved[field]
  for(const field of ['fav','broken','learned','errors'])if(Array.isArray(saved[field]))fresh[field]=[...new Set(saved[field].filter(valid))]
  fresh.theme=Number.isInteger(saved.theme)&&saved.theme>=0&&saved.theme<8?saved.theme:0
  fresh.display=saved.night?1:0
  for(const k of ['display','size','space','shape'])if([0,1,2].includes(saved[k]))fresh[k]=saved[k]
  fresh.skyMotion=saved.skyMotion===undefined?saved.effects!==false:saved.skyMotion===true
  fresh.night=saved.night===true
  fresh.season=Number.isInteger(saved.season)&&seasons[saved.season]?saved.season:defaultLook
  fresh.sound=Number.isInteger(saved.sound)&&sounds[saved.sound-1]?saved.sound:0
  fresh.auto=saved.auto===true
  fresh.lootSound=saved.lootSound!==false
  fresh.chime=saved.chime!==false
  fresh.allGames=saved.allGames===true
  if(['en-GB','en-US'].includes(saved.accent))fresh.accent=saved.accent
  if([.6,.7,.85,1,1.15,1.3].includes(saved.rate))fresh.rate=saved.rate
  fresh.effects=saved.effects!==false
  if([10,20,50,100].includes(saved.goal))fresh.goal=saved.goal
  if([5,10,20].includes(saved.roundLen))fresh.roundLen=saved.roundLen
  if([0,1,2].includes(saved.level))fresh.level=saved.level
  fresh.welcomed=saved.welcomed===true||Number(saved.n)>0
  if(Number.isInteger(saved.mascot)&&saved.mascot>=0&&saved.mascot<mascots.length)fresh.mascot=({49:47,50:47})[saved.mascot]??saved.mascot
  fresh.mascotPicked=saved.mascotPicked===true
  if(retiredMascots.includes(fresh.mascot)){fresh.mascot=24;fresh.mascotPicked=false} // 5.92: entfernte Maskottchen fallen auf Hang Loose
  // 5.90: ganze Gruppen entfernt (Error, Chat, Sitzend) → wieder das Maskottchen des Looks
  if([19,20,21,41,42,43,44,45,46,51,52].includes(fresh.mascot)){fresh.mascot=0;fresh.mascotPicked=false}
  if(['hangloose','hangbot'].includes(saved.appIcon))fresh.appIcon=saved.appIcon
  if(['blau','pink','nacht'].includes(saved.appBg))fresh.appBg=saved.appBg
  if(saved.sceneBest&&typeof saved.sceneBest==='object')fresh.sceneBest=Object.fromEntries(Object.entries(saved.sceneBest).filter(([k,v])=>/^[a-z]+$/.test(k)&&[0,1,2,3,4].includes(v)))
  if(Array.isArray(saved.favTopics))fresh.favTopics=[...new Set(saved.favTopics.filter(t=>Number.isInteger(t)&&t>=0&&t<mix))]
  fresh.dark=saved.dark!==false
  if(saved.chartSeen&&typeof saved.chartSeen==='object')for(const [k,v] of Object.entries(saved.chartSeen))if(/^\d{1,2}$/.test(k)&&Array.isArray(v)&&v.length<=30&&v.every(valid))fresh.chartSeen[k]=v
  fresh.lookProps=saved.lookProps!==false
  fresh.tapFeel=saved.tapFeel!==false
  if(Number.isSafeInteger(saved.bonusXp)&&saved.bonusXp>0)fresh.bonusXp=saved.bonusXp
  if([0,1200,2000].includes(saved.autoNext))fresh.autoNext=saved.autoNext
  fresh.remindOn=saved.remindOn===true
  fresh.exampleFirst=saved.exampleFirst===true
  if(typeof saved.seenVersion==='string'&&/^\d+\.\d+$/.test(saved.seenVersion))fresh.seenVersion=saved.seenVersion
  if(saved.healRow&&typeof saved.healRow==='object')for(const [k,v] of Object.entries(saved.healRow))if(valid(+k)&&[1,2].includes(v)&&fresh.broken.includes(+k))fresh.healRow[k]=v
  if(Number.isInteger(saved.capBest?.score)&&saved.capBest.score>0&&saved.capBest.score<=20&&/^\d{4}-\d\d-\d\d$/.test(saved.capBest.day))fresh.capBest={score:saved.capBest.score,day:saved.capBest.day}
  if(/^\d{4}-\d\d$/.test(saved.wrapSeen||''))fresh.wrapSeen=saved.wrapSeen
  if(/^\d{4}-\d\d-\d\d$/.test(saved.boss?.week||'')){const b=saved.boss,n=v=>Number.isInteger(v)&&v>=0?v:0;fresh.boss={week:b.week,won:b.won===true,tries:n(b.tries),best:Math.min(20,n(b.best)),wins:n(b.wins)}}
  // Match or Ghost: laufende Show und Matches übernehmen, Ungültiges verwerfen
  const cupNorm=m=>{const n=v=>Number.isInteger(v)&&v>=0?v:0,who=Array.isArray(m.who)&&m.who.length===3&&m.who.every(x=>Number.isInteger(x)&&x>=0&&x<6)&&new Set(m.who).size===3?m.who:null,round=who&&[0,1,2].includes(m.round)?m.round:0,wall=Array.isArray(m.wall)?m.wall.filter(e=>e&&typeof e.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(e.d)&&Number.isInteger(e.h)&&e.h>=0&&Array.isArray(e.w)&&e.w.length===3&&e.w.every(x=>Number.isInteger(x)&&x>=0&&x<6)).slice(-24).map(e=>({d:e.d,h:Math.min(99,e.h),w:[...e.w],...(Number.isInteger(e.l)&&e.l>=0&&e.l<=3?{l:e.l}:{})})):[];return {round,who,lv:Number.isInteger(m.lv)&&m.lv>=0&&m.lv<=3?m.lv:1,log:who&&Array.isArray(m.log)?m.log.filter(x=>typeof x==='string'&&x.length<20).slice(0,round):[],wins:n(m.wins),tries:n(m.tries),best:Math.min(99,n(m.best)),wall}}
 if(saved.mog&&typeof saved.mog==='object')fresh.mog=cupNorm(saved.mog)
  fresh.cupLvl=Number.isInteger(saved.cupLvl)&&saved.cupLvl>=0&&saved.cupLvl<=3?saved.cupLvl:1
 if(saved.cupx&&typeof saved.cupx==='object'){fresh.cupx={};for(const k of ['pub','bronx','gen','bot','roast','office'])if(saved.cupx[k]&&typeof saved.cupx[k]==='object')fresh.cupx[k]=cupNorm(saved.cupx[k])}
  if(typeof saved.chests?.day==='string'&&Number.isInteger(saved.chests.n)&&saved.chests.n>=0)fresh.chests={day:saved.chests.day,n:Math.min(5,saved.chests.n)}
  if(Number.isInteger(saved.seenLevel)&&saved.seenLevel>0&&saved.seenLevel<100)fresh.seenLevel=saved.seenLevel
  if(remindHours.includes(saved.remindAt))fresh.remindAt=saved.remindAt
  if(saved.fx&&typeof saved.fx==='object')for(const [k,v] of Object.entries(saved.fx))if(typeof v==='boolean'&&/^[a-z]{2,12}$/.test(k))fresh.fx[k]=v
  const g=saved.game
  if(g&&(g.mode==null||Object.hasOwn(games,g.mode))&&(g.mode!=='rush'||Number.isFinite(g.deadline))&&Array.isArray(g.ids)&&g.ids.every(valid)&&Number.isInteger(g.j)&&valid(g.ids[g.j])&&[g.combo,g.wrong,g.score].every(n=>Number.isInteger(n)&&n>=0)){
   if(typeof g.marks!=='string'||!/^[01-]*$/.test(g.marks)||g.marks.length>g.ids.length)delete g.marks
   if(!Number.isSafeInteger(g.xp)||g.xp<0)delete g.xp
   if(!Number.isInteger(g.gain)||g.gain<0)delete g.gain
   if(!Number.isInteger(g.skipped)||g.skipped<0||g.skipped>g.j-g.score+Number(g.pick!==undefined))g.skipped=0
   const id=g.ids[g.j]
   if(g.mode!=='rush')delete g.deadline
   if(!Number.isFinite(g.activeMs))delete g.activeMs
   if(!Number.isFinite(g.elapsed))g.elapsed=null
   if(g.mode!=='listen')delete g.textOnly
   if(g.mode==='clock'){if(!(Number.isInteger(g.lvl)&&g.lvl>=1&&g.lvl<=17))g.lvl=1}else delete g.lvl
   if(g.mode==='talk'&&!g.ids.every(i=>replies.includes(i))||g.mode==='spell'&&!g.ids.every(i=>spellSet.has(i)))g.mode='classic'
   if(g.topic!=null&&(!Number.isInteger(g.topic)||!decks[g.topic]))g.topic=null
   if(kind(g,id)==='fake'&&!valid(g.decoy)&&g.pick===undefined)delete g.opts
   const options=Array.isArray(g.opts)&&g.opts.length===3&&g.opts.every(valid)&&g.opts.includes(id)&&new Set(g.opts).size===3
   if(!options)delete g.opts
   if(g.pick===undefined||options&&g.opts.includes(g.pick)){
    if(g.name==='Favoriten')g.name='Heart Eyes'
    if(g.name==='Daily Mix')g.name='Quick Spin'
    if(g.mode!=='classic'&&Object.hasOwn(games,g.mode)&&g.topic==null)g.name=games[g.mode][0]+(g.mode==='clock'?' · Stufe '+g.lvl:'')
    else if(![...topics,'Replay','Survival','Quick Spin','My Bad!','Heart Eyes','Heartbreak Club'].includes(g.name))g.name='Training'
    if(g.topic!=null&&g.pick===undefined&&g.mode!==fresh.trainingMode)applyTrainingMode(g,fresh.trainingMode)
    fresh.game=g
   }
  }
  for(const k of ['miss','tries','back','speed','streak','almost','almost75','night']){
   const rows=Object.entries(saved.records?.[k]||{}).filter(([id,n])=>(k==='night'?/^\d{4}-\d{2}-\d{2}$/.test(id):valid(Number(id)))&&Number.isFinite(n)&&n>0)
   fresh.records[k]=Object.fromEntries(rows)
  }
 }catch{setTimeout(()=>notify('Speicher nicht lesbar. Neue Sitzung gestartet.'),0)}
 return fresh
}
function resetData(){
 if(!confirm('Lernstand, Favoriten und lokale Wiederherstellungskopie löschen?'))return
 try{localStorage.removeItem(key+'-undo');localStorage.removeItem(key);location.reload()}catch{notify('Speicher nicht verfügbar')}
}
function pauseQuestion(){
 const g=state.game
 if(page!==4||!started||!g||g.pick!==undefined)return
 g.activeMs=(Number.isFinite(g.activeMs)?g.activeMs:0)+performance.now()-started
 started=0
 save()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)pauseQuestion()
 else if(page===4&&state.game&&state.game.pick===undefined&&!started)started=performance.now()
})
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageWarning('');return true}catch{storageWarning('Speichern fehlgeschlagen. Jetzt unter Optionen → Daten → Backup als Datei sichern.');return false}}
function notify(s){msg.hidden=false;msg.textContent=s;clearTimeout(timer);timer=setTimeout(()=>msg.hidden=true,1800)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const topicTiers=[[.25,'🥉','Bronze'],[.5,'🥈','Silber'],[.75,'🥇','Gold'],[1,'👑','Krone']]
function topicTier(n,total){let k=0;for(const [f] of topicTiers)if(n>=Math.ceil(f*total))k++;return k}
function tileProgress(i,count){
 if(i===mix)return '<span>'+state.errors.length+' zum Üben</span>'
 const n=count??state.learned.filter(id=>bank[id].t===i).length,total=decks[i].length
 const k=topicTier(n,total),next=topicTiers[k],left=next?Math.ceil(next[0]*total)-n:0
 const label=n&&next&&left<=5?'Noch '+left+' bis '+next[1]:'richtig'
 return '<span class="tileScore"><b>'+n+' / '+total+'</b> <span aria-label="'+(label==='richtig'?'richtig':'Noch '+left+' bis '+next[2])+'">'+label+'</span><i aria-hidden="true" style="--pct:'+100*n/total+'%"></i>'+(k?'<em class="medal" aria-label="'+topicTiers[k-1][2]+'">'+topicTiers[k-1][1]+'</em>':'')+'</span>'
}
// 5.92: Alle Kategorien in drei Gruppen. Pro Gruppe zwei Karten sichtbar, der Rest klappt auf (System wie Lexicourt)
const homeSections=[
 ["What’s Poppin’?", "Zeitgeist, Gen Z & KI", [31,20,28,23,10,9,4,21,1,22,3,26,24]],
 ["Street Talk", "Slang Spots & Nachtleben", [0,5,30,29,2,6,7,17,11,12,13,16]],
 ["The Daily Grind", "Alltag & Job", [14,15,18,19,8,25,27]]
]
const homeShown=2
function homeSecs(){return homeSections}
function topicSections(){
 const counts=topics.map(()=>0)
 for(const id of state.learned)counts[bank[id].t]++
 return homeSecs().map(([title,hint,ids],k)=>`<section class="spotGroup" data-group="${k}" aria-labelledby="spot-${k}">
 <h2 id="spot-${k}"><span lang="en">${title}</span><small>${hint}</small></h2>
 <div class="grid topicGrid">${ids.map((i,n)=>topicTile(i,counts,n>=homeShown)).join('')}${ids.length>homeShown?`<button class="moreTile moreBar" aria-expanded="false" onclick="toggleSpot(this)"><span class="moreOpen"><small>Sneaky, sneaky</small><b>+${ids.length-homeShown} ${ids.length-homeShown===1?'weitere Kategorie':'weitere Kategorien'}</b><span>Lass mich raus!</span></span><span class="moreClose">Okay, versteck dich wieder</span><img class="peekFace" src="${mascots[state.mascot||0]?.[0]||'face.svg'}" alt=""></button>`:''}</div></section>`).join('')+
 `<button class="toplink reviewLink" onclick="start(${errors})">${art(mix)}<b>My Bad!</b><span>Revenge Round · ${state.errors.length} offen</span>${icon('arrow')}</button>`
}
function toggleSpot(b){const open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',open);b.closest('.spotGroup').classList.toggle('open',open);if(!open)b.closest('.spotGroup').scrollIntoView({block:'nearest'})}
// 5.92: Kategoriekarte im Lexicourt-System: Abzeichen, Zähler, Name, Untertitel, Fortschrittsbalken
function topicTile(i,counts,extra){const n=counts[i],total=decks[i].length,done=n===total
 return `<button class="tile topicCard${extra?' extra':''}" data-topic="${i+1}" data-tier="${topicTier(n,total)}" onclick="chooseCategory(${i})" aria-label="${topics[i]}: ${n} von ${total} richtig"><span class="tcTop"><span class="tcBadge">${art(i)}${done?'<b aria-hidden="true">✓</b>':''}</span><span class="tcCount">${n}<small>/${total}</small></span></span>${tileSticker(i,counts)}<b class="tcName" lang="en">${topics[i]}</b><small class="tcDe">${topicHints[i]||''}</small><span class="tcBar" aria-hidden="true"><i style="width:${(n/total*100).toFixed(1)}%"></i></span></button>`}
function show(p){
 clearTimeout(rushTimer)
 if(state.game?.deadline<=Date.now()&&p!==4){
  const g=state.game
  recordBest(g,g.j+Number(g.pick!==undefined));save()
 }
 pauseQuestion()
 if([2,5].includes(p)&&![2,5].includes(page))hallOrigin=page
 prevPage=page
 clearTimeout(timer);msg.hidden=true;stopSpeech();page=p;started=0;if(document.body){document.body.dataset.page=p;if(p!==prevPage&&app.classList){app.classList.remove('pageIn');void app.offsetWidth;app.classList.add('pageIn')}}if(document.body)document.body.dataset.sec=({1:'heart',2:'brain',3:'opt',6:'loot'})[p]||'home';weather();window.scrollTo(0,0)
 stopAutoNext()
 points.innerHTML=pointsLabel()
 points.setAttribute?.('aria-label','Level '+levelProgress().L+', '+xpTotal().toLocaleString('de-DE')+' XP – Brain Check: dein Lernstand')
 nav.innerHTML=navItems.map(([label,route,symbol])=>{
  const gm=state.game,inPlay=p===8||p===4&&gm&&gm.mode&&gm.mode!=='classic'&&gm.topic==null
  const hallTab=({1:1,3:3,6:6,7:7,8:7})[hallOrigin]??0,active=route===([2,5].includes(p)?hallTab:inPlay?7:p)
  return `<button ${active?'class="on" aria-current="page"':''} onclick="show(${route})">${icon(symbol)}${label}</button>`
 }).join('')
 const g=state.game
 nav.querySelector('.on')?.setAttribute('aria-current','page')
 if(!p)app.innerHTML=(state.welcomed?'':welcomeScreen())+`<section class="hero">${heroBubble()}<div><small>${g?'Laufende Runde':'Quick Spin'}</small><h1>${g?g.name:greeting()[0]}</h1><p>${g?(g.deadline?(g.deadline<=Date.now()?'Zeit abgelaufen':g.score+' richtig'):(g.j+Number(g.pick!==undefined))+'/'+g.ids.length):(state.roundLen||10)+' Sätze · in 2 Minuten'}</p><button class="cta" onclick="${g?'show(4)':'start(mix)'}">${g?(g.deadline<=Date.now()?'Ergebnis':state.season===3?'Back on Track':'Fortsetzen'):greeting()[1]} ${icon('arrow')}</button></div>${homeFace()}</section>
 <div class="powerTiles"><button class="power play" onclick="show(7)" aria-label="Playground: ${typeof playCount==='function'?playCount():''} Spiele">${padArt()}<span class="pwrTxt"><small>Spiele</small><b>Playground</b><span>${typeof playCount==='function'?playCount()+' Mini-Games':'Mini-Games'}</span></span><i class="pwrGo" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7Z"/></svg></i></button><button class="power top" onclick="show(5)" aria-label="Charts: Deine Ranglisten"><span class="pwrArt cup">${chartTrophy()}</span><span class="pwrTxt"><small>Ranglisten</small><b lang="en">Charts</b><span>Wer ist vorn?</span></span><i class="pwrGo" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></i></button></div>
 ${ticker(0)}
 ${typeof homeCups==='function'?homeCups():''}
 <div class="jumpBar" role="navigation" aria-label="Kategorien">${homeSecs().map(([t],k)=>`<button onclick="document.getElementById('spot-${k}').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})">${t.replace(/[?]/g,'').replace(/’$/,'’').replace('The ','')}</button>`).join('')}</div>
 ${topicSections()}`
 if(!p){jumpSpy.k=null;jumpSpy()}
 if(p===1)library(state[shelf].length?shelf:state.fav.length?'fav':state.broken.length?'broken':'fav')
 if(p===2)brain()
 if(p===6)loot()
 if(p===3){app.innerHTML=options();try{const row=app.querySelector('.mascotRow>.mascotPick'),on=row?.querySelector('[aria-pressed=true]');if(row&&on)row.scrollLeft=Math.max(0,on.offsetLeft-row.offsetLeft-20)}catch{}}
 if(p===5)charts(chartIndex)
 if(p===7)playground()
 if(typeof fxIdleArm==='function')fxIdleArm(true)
 if(p===4)quiz()
 if(app.querySelector){
  const dialog=app.querySelector('.welcome')
  for(const node of [...app.children,nav,document.querySelector('header')])node.inert=!!dialog&&node!==dialog
  const target=dialog?.querySelector('button')||app.querySelector('h1,h2')||app
  if(!dialog)target.tabIndex=-1
  target.focus({preventScroll:true})
 }

}
document.addEventListener('keydown',e=>{
 const dialog=document.querySelector('.welcome')
 if(!dialog)return
 if(e.key==='Escape'){state.welcomed=true;save();show(0)}
 if(e.key==='Tab'){
  const buttons=[...dialog.querySelectorAll('button')],i=buttons.indexOf(document.activeElement)
  e.preventDefault()
  buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length]?.focus()
 }
})
function start(t,mode='classic'){
 if(t>=0&&t<mix)state.trainingMode=mode
 let ids=t===-1?bank.map(x=>x.i):t===broken?state.broken:t===favorites?state.fav:t===errors?state.errors||[]:decks[t]
 if(t===mix){
  const len=state.roundLen||10,fav=(state.favTopics||[]).filter(t=>decks[t]?.length)
  const spin=decks // 5.92: Miami Vibes ist jetzt eine normale Kategorie in Street Talk
  const favPick=fav.length?shuffle(fav.flatMap(t=>decks[t])).slice(0,Math.round(len*.6)):[]
  const first=favPick.concat(shuffle(spin.slice(0,mix).filter(d=>d.length)).slice(0,len).map(deck=>shuffle(deck)[0]).filter(id=>!favPick.includes(id))).slice(0,len)
  ids=first.concat(shuffle(spin.flat().filter(id=>!first.includes(id))).slice(0,len-first.length))
 }
 if(!ids?.length)return notify(t===favorites?'Noch keine Lieblinge gespeichert':t===broken?'Heartbreak Club ist leer':'Keine offenen Fehler')
 // Ultra-neue Karten, die noch nicht gelernt sind, kommen in ihrer Kategorie zuerst
 if(t>=0&&t<mix&&typeof ultraNew!=='undefined'){const u=shuffle(ids.filter(id=>ultraNew.has(id)&&!state.learned.includes(id)));ids=u.concat(shuffle(ids.filter(id=>!u.includes(id))))}else ids=shuffle(ids)
 state.game={mode,ids,topic:t>=0&&t<mix?t:null,elapsed:0,name:t===-1?'Survival':topics[t]||['Quick Spin','My Bad!','Heart Eyes','Heartbreak Club'][t-mix],j:0,combo:0,wrong:0,score:0}
 save();show(4)
}
function heart(id){
 return '<div class="hearts">'+['fav','broken'].map(k=>'<button aria-label="'+(k==='fav'?'Heart Eyes – Liebling':'Heartbreak Club – üben')+'" aria-pressed="'+state[k].includes(id)+'" class="circle '+(state[k].includes(id)?'saved':'')+'" onclick="favorite('+id+',\''+k+'\')">'+(k==='fav'?icon('heart'):'<svg viewBox="0 0 60 60">'+brokenHeart.replaceAll('#ff798e','inherit')+'</svg>')+'</button>').join('')+'</div>'
}
function favorite(id,k='fav'){
 const was=state[k].includes(id)
 for(const list of ['fav','broken'])state[list]=state[list].filter(x=>x!==id)
 if(!was)state[k].push(id)
 const awarded=[];heartCheck(dayKey(),awarded)
 save()
 if(page===4)document.querySelector('.hearts').outerHTML=heart(id)
 else library(shelf,true)
 if(!was&&k==='fav')fxRun('mwah',page===4?document.querySelector('.hearts button'):null)
 if(awarded.length)celebrateLoot(awarded);else notify(was?'Entfernt':k==='fav'?'In Heart Eyes gespeichert':'Im Heartbreak Club gespeichert')
}
function exampleButton(id){return `<button class="example" aria-label="Beispielsatz vorlesen" onclick="speak(${id},2)">${icon("sound")}<span lang="en">${bank[id].a[2]}</span></button>`}
// 5.92: Eine Fragekarte für die ganze App (System wie Lexicourt): farbige Karte mit Kicker, Herz, großem Ausdruck, Kategorie und Ton.
// Die Farbe kommt aus der Gruppe der Kategorie: What’s Poppin’ = Akzent, Street Talk = Zweitfarbe, Daily Grind = Mischung
function qTone(t){const g=homeSections.findIndex(s=>s[2].includes(t));return ['var(--lk-fill,var(--ink))','var(--lk-2,var(--ink))','color-mix(in srgb,var(--lk-fill,var(--ink)) 50%,var(--lk-2,var(--ink)))'][g<0?0:g]}
function qCard(id,kick,inner,cls=''){
 const t=bank[id].t
 return `<section class="box qCard lexQ${cls?' '+cls:''}" style="--q-tone:${qTone(t)}"><div class="qRow"><span class="qKick">${kick}</span>${heart(id)}</div>${typeof ultraNew!=='undefined'&&ultraNew.has(id)?'<em class="ultraBadge">NEW</em>':''}${inner}<div class="qRow qFoot"><small>${topics[t]||''}</small><button class="qSound" aria-label="Aussprache" onclick="speak(${id})">${icon('sound')}</button></div></section>`
}
function entry(id,full,noExample=false){
 let [en,de]=bank[id].a
 return qCard(id,'Englisch → Deutsch',`<h1 lang="en">${en}</h1>${full?'<b class="qDe">'+de+'</b>':''}`)+`<div class="qExtras">${full&&typeof hintLine==='function'?hintLine(id):''}${noExample?'<button class="textAction exampleReveal" onclick="this.outerHTML=exampleButton('+id+')">Beispielsatz zeigen</button>':exampleButton(id)}${typeof usageBox==='function'?usageBox(id):''}</div>`
}
// One non-stackable pass per 100 resolved quiz cards across rounds.
function countCard(skipped=false){
 if(skipped)state.passUsed=true
 if(++state.passCount===100){
  state.passCount=0
  state.passUsed=false
 }
}
function passButton(g){
 const used=state.passUsed,left=100-state.passCount
 const hint=used?'Neuer Joker in '+left+(left===1?' Frage':' Fragen'):'Überspringen · Serie bleibt'
 return `<button type="button" class="hardPass" onclick="hardPass(${g.j})" ${used?'disabled':''} aria-label="Hard Pass. ${hint}">
 <svg aria-hidden="true" viewBox="0 0 50 42"><path fill="${used?'#ddd':'#eaff86'}" d="M3 5H47V15Q37 21 47 27V37H3V27Q13 21 3 15Z"/><path fill="none" stroke-width="3.5" d="M17 14L25 21L17 28M26 14L34 21L26 28"/></svg>
 <span><strong lang="en">Hard Pass</strong><span>${hint}</span></span><b>${used?'0 Joker':'1 Joker'}</b>
 </button>`
}
function hardPass(index){
 const g=state.game
 if(!g||g.j!==index||g.pick!==undefined||state.passUsed||index>=g.ids.length)return
 if(g.deadline&&Date.now()>=g.deadline)return finishPlay(g)
 stopSpeech()
 weather()
 started=0
 delete g.activeMs
 countCard(true)
 g.marks=(g.marks||'')+'-'
 g.skipped=(g.skipped||0)+1
 g.j++
 delete g.opts
 delete g.decoy
 delete g.textOnly
 if(g.topic!=null)g.mode=state.trainingMode
 if(g.j===g.ids.length)finishPlay(g)
 else{save();quiz();window.scrollTo(0,0)}
 notify('Hard Pass! Serie bleibt bei '+g.combo)
}
function roundBar(g,done){
 const n=g.ids.length
 if(g.deadline||n>20)return `<div class="bar"><i style="width:${100*(g.j+Number(done))/n}%"></i></div>`
 const m=g.marks||''
 return `<div class="bar seg" role="img" aria-label="Frage ${g.j+1} von ${n}">${g.ids.map((_,k)=>`<i class="${m[k]==='1'?'hit':m[k]==='0'?'miss':m[k]==='-'?'skip':k===g.j?'now':''}"></i>`).join('')}</div>`
}
function comboChip(g){
 if(g.combo<2)return ''
 const x=comboMult(g.combo)
 return `<span class="comboChip${x>1?' hot':''}${x>=2?' x2':''}${x>=3?' x3':''}" aria-label="${g.combo} in Folge${x>1?', '+String(x).replace('.',',')+'-fache XP':''}">🔥 ${g.combo}${x>1?' · ×'+String(x).replace('.',','):''}</span>`
}
function quiz(play=false){
 let g=state.game
 if(!g?.ids)return show(0) // 5.94: ohne laufende Runde zurück zur Startseite
 let id=g.ids[g.j]
 if(id===undefined||g.deadline&&Date.now()>=g.deadline)return finishPlay(g)
 const done=g.pick!==undefined,k=g.textOnly?'classic':kind(g,id)
 if(!g.opts||!done&&k==='fake'&&!bank[g.decoy])prepare(g,id,k)
 const nextLabel=g.j+1===g.ids.length?'Ergebnis':'Weiter'
 app.innerHTML=`<div class="quiz ${state.effects?'softQuiz':''}"><div class="row"><button aria-label="Zurück" onclick="show(${g.mode&&g.topic==null&&g.mode!=='classic'?7:0})">${icon('back')}</button><b>${g.name}</b><span class="counter" id="rushTime">${g.j+1} / ${g.ids.length}</span>${g.topic!=null?modeSwitcher():''}</div><div class="barRow">${roundBar(g,done)}${comboChip(g)}</div>${typeof ghostBar==='function'?ghostBar(g):''}${done?exerciseFeedback(g,id,k):exerciseBody(g,id,k)}${done?'<button class="cta full" onclick="advance()">'+nextLabel+icon('arrow')+'</button>':passButton(g)}</div>`
 if(!done&&k==='shirt'&&typeof fitTee==='function')fitTee()
 const focus=app.querySelector?.(done?'.full':'h1')
 if(focus){if(!done)focus.tabIndex=-1;focus.focus({preventScroll:true})}
 if(g.deadline){tickRush();if(!state.game)return}
 if(!done&&(k==='listen'||state.auto&&k==='classic'&&!g.textOnly))speak(id,0,true)
 if(!done&&!started)started=performance.now()
}
function pick(i){
 let g=state.game,id=g.ids[g.j],ok=i===id
 if(g.pick!==undefined||!g.opts.includes(i))return
 if(g.deadline&&Date.now()>=g.deadline)return finishPlay(g)
 g.known=state.learned.includes(id)||state.errors.includes(id)
 stopSpeech();const ms=recordAnswer(g,id,ok)
 g.lost=ok?0:g.combo;g.pick=i;state.n++;countCard();state.errors??=[]
 g.marks=(g.marks||'')+(ok?'1':'0')
 g.wasError=ok&&(state.errors||[]).includes(id)
 state.healRow??={}
 let healed=false
 if(state.broken.includes(id)){if(ok&&(state.healRow[id]=(state.healRow[id]||0)+1)>=3){state.broken=state.broken.filter(x=>x!==id);delete state.healRow[id];healed=true}else if(!ok)delete state.healRow[id]}
 const tierT=bank[id].t,tierCount=()=>state.learned.filter(x=>bank[x].t===tierT).length,tierBefore=ok&&!state.learned.includes(id)&&decks[tierT]?topicTier(tierCount(),decks[tierT].length):-1
 if(ok){state.ok++;g.score++;g.combo++;g.gain=Math.round(10*comboMult(g.combo)*(g.mode==='clock'?1+Math.floor((g.lvl-1)/8)*.5:1)*(g.mode&&typeof featuredGame==='function'&&g.mode===featuredGame(g.day||dayKey())?2:1));state.bonusXp=(state.bonusXp||0)+g.gain-10;g.xp=(g.xp||0)+g.gain;g.wrong=0;state.best=Math.max(state.best,g.combo);if(!state.learned.includes(id))state.learned.push(id);state.errors=state.errors.filter(x=>x!==id)}
 else{g.combo=0;g.wrong++;if(!state.errors.includes(id))state.errors.push(id)}
 if(!ok&&(g.name==='Survival'||g.mode==='death'))g.ids.length=g.j+1
 const awarded=updateProgress(g,id,ok,ms)
 if(healed)setTimeout(()=>notify('💗 Geheilt! „'+bank[id].a[0]+'“ verlässt den Heartbreak Club.'),awarded.length?2600:900)
 if(tierBefore>=0){const k=topicTier(tierCount(),decks[tierT].length);if(k>tierBefore)setTimeout(()=>notify(topicTiers[k-1][1]+' '+topicTiers[k-1][2]+' in '+topics[tierT]+'!'+(k===4?' Alle Karten geschafft.':'')),awarded.length?2600:700)}
 const goalHit=ok&&(state.progress.days[dayKey()]?.ok||0)===state.goal
 if(goalHit&&!awarded.length)setTimeout(()=>notify('Daily Quest geschafft: '+state.goal+' richtige Antworten heute!'),600)
 if(goalHit)setTimeout(()=>fxRun('goal'),450)
 if(goalHit&&state.remindOn)scheduleReminder()
 state.progress.words[id].slow=ok&&ms>8000
 if(g.j+1===g.ids.length)recordBest(g,g.ids.length)
 answerFeedback(ok)
 if(state.effects&&(!ok||state.ok%10===0))answerFx(ok) // Herz fliegt nur nach jeweils 10 richtigen Antworten
 if(!(ok&&state.chime&&g.combo%10===0)&&!(awarded.length&&state.lootSound))playAnswer(ok,ok?g.combo-1:0)
 save();celebrateLoot(awarded);points.innerHTML=pointsLabel()
 const after=()=>{
  if(state.game!==g||page!==4)return
  quiz(true);weather(ok&&g.combo%10===0);document.querySelector('.full')?.scrollIntoView({block:'nearest'})
  if(!ok&&g.lost>=3)fxRun('eyeroll')
  else if(ok&&ms>0&&ms<2000&&!goalHit)fxRun('speed')
  armAutoNext(g,ok)
  if(ok)checkLevelUp()
 }
 const fxk=typeof gameFx==='function'&&state.effects&&['listen','daily','clock','rush','death','spell'].includes(g.mode)?g.mode:'',fxWord=fxk==='spell'?(wordsOf(bank[id].a[0])[0]?.[0]||bank[id].a[0]):''
 const tapped=g.opts&&app.querySelector?.('.quiz .choice[onclick="pick('+i+')"]')
 if(tapped&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  app.querySelector('.quiz')?.classList.add('locked')
  tapped.classList.add(ok?'yes':'no','tapHit')
  if(!ok)app.querySelector('.quiz .choice[onclick="pick('+id+')"]')?.classList.add('yes','reveal')
  const tee=g.mode==='shirt'&&app.querySelector('.teeWrap')
  if(tee)tee.classList.add(ok?'drop':'miss')
  if(fxk)gameFx(fxk,ok,app.querySelector('.quiz .box'),fxWord)
  setTimeout(after,tee?(ok?1300:900):fxk&&fxk!=='rush'?(ok?1000:1100):ok?380:700)
 }else if(fxk&&!matchMedia('(prefers-reduced-motion: reduce)').matches){app.querySelector('.quiz')?.classList.add('locked');gameFx(fxk,ok,app.querySelector('.quiz .box'),fxWord);setTimeout(after,fxk==='rush'?380:ok?1000:1100)}
 else after()
}
function advance(){let g=state.game;if(!g||g.pick===undefined)return;stopAutoNext();if(g.deadline&&Date.now()>=g.deadline)return finishPlay(g);weather();g.j++;delete g.pick;delete g.opts;delete g.decoy;delete g.textOnly;if(g.topic!=null)g.mode=state.trainingMode;save();quiz();window.scrollTo(0,0)}

async function statusCheck(){
 const el=document.getElementById('offline')
 if(!el)return
 if(iphoneApp){el.textContent='Quiz und Audiopakete sind auf deinem iPhone installiert.';return}
 try{
  const reg=await navigator.serviceWorker?.getRegistration()
  const names=await caches.keys()
  const current=names.find(name=>/^chufflet-\d+$/.test(name))
  if(!reg?.active||!current){el.textContent='Grundpaket noch nicht bereit. Online erneut prüfen.';return}
  const cache=await caches.open(current)
  const files=['/',...Array.from(document.querySelectorAll('script[src],link[rel="stylesheet"]'),el=>el.src||el.href),'/face.svg']
  const all=await Promise.all(files.map(f=>cache.match(f)))
  const audio=await caches.open('chufflet-audio-v1')
  const count=(await audio.keys()).filter(r=>/\/audio\/\d+\.mp3$/.test(r.url)).length
  el.textContent=all.every(Boolean)?'Grundpaket bereit · '+count+' / 23 Audiopakete offline.':'Grundpaket unvollständig.'
 }catch{el.textContent='Offline-Speicher nicht verfügbar.'}
}
async function checkRelease(manual=false){
 if(iphoneApp)return
 const el=document.getElementById('releaseStatus')
 const note=document.getElementById('releaseNote')
 try{
  if(manual&&el)el.textContent='Suche nach Updates …'
  const response=await fetch('/version.json',{cache:'no-store'})
  if(!response.ok)throw Error()
  const v=(await response.json()).version
  if(!/^\d+\.\d+$/.test(v))throw Error()
  const newer=v.localeCompare(appVersion.n,'en',{numeric:true})>0
  if(newer){note.hidden=false;note.querySelector('span').textContent='Version '+v+' verfügbar.'}
  if(manual&&el)el.textContent=newer?'Update verfügbar. Deine Runde bleibt gespeichert.':'Version '+appVersion.n+' ist aktuell.'
  if(manual&&navigator.serviceWorker){
   const reg=await navigator.serviceWorker.getRegistration()
   await reg?.update()
   reg?.active?.postMessage('retry-media')
  }
 }catch{
  if(manual&&el)el.textContent='Prüfung nicht möglich. Bitte online erneut versuchen.'
 }
}
function reloadSafely(){
 if(page===4){notify('Bitte zuerst die Runde verlassen.');return}
 if(save())location.reload()
}
const themes=['Lime','Berry','Sky','Peach','Sage','Lilac','Sand','Ocean']
const autoNight=window.matchMedia?.('(prefers-color-scheme: dark)')
autoNight?.addEventListener?.('change',()=>{if(state.display===2)applyTheme(state.theme)})
function applyTheme(i){
 state.theme=i
 state.night=darkLooks.includes(state.season) // 5.92: Hell oder dunkel bestimmt das Motiv
 const root=document.documentElement,hr=new Date().getHours()
 root.dataset.dayTime=hr>=5&&hr<11?'morning':hr<17&&hr>=11?'day':hr>=17&&hr<21?'evening':'late'
 Object.assign(root.dataset,{theme:i,season:state.season,size:state.size,space:state.space,shape:state.shape})
 root.classList.toggle('night',state.night)
 scenery()
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--paper').trim()
}
function styleChoice(key,i){
 const wasNight=state.night
 state[key]=i
 if(key==='season')state.mascotPicked=false // neuer Look bringt sein eigenes Maskottchen mit
 applyTheme(state.theme);save()
 if(key==='display'&&state.night&&!wasNight)fxRun('sleep')
 document.querySelectorAll('[data-setting="'+key+'"] button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.getElementById('colors').hidden=!!state.season
 document.getElementById('paletteName').textContent=state.season?seasons[state.season]:themes[state.theme]
 const info=document.getElementById('lookInfo');if(info)info.textContent=lookInfo[state.season]||''
}
function resetLook(){
 for(const key of ['theme','season','display','size','space','shape'])styleChoice(key,key==='season'?defaultLook:0) // Standard-Look ist Notting Hill
 state.skyMotion=true;document.getElementById('skyMotion').checked=true;scenery();save()
}
function optionTab(i){
 document.querySelectorAll('.optionNav button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 document.querySelectorAll('.optionPane').forEach((el,j)=>el.hidden=i!==j)
 if(i===3)statusCheck()
}
function mascotImage([src,name,panel]){
 if(panel===undefined)return `<img src="${src}" alt="">`
 return `<svg class="crushDog" role="img" aria-label="Hündin – ${name}" viewBox="${panel*724} 0 724 724" overflow="hidden"><image href="${src}" width="2172" height="724"/></svg>`
}
function mascotChoices(){
 return '<div class="mascotPick">'+mascotFamilies.map((ids,f)=>{
  const i=ids.includes(state.mascot)?state.mascot:ids[0]
  return `<button data-family="${f}" aria-expanded="false" aria-pressed="${state.mascot===i}" onclick="previewMascot(this,${i})">${mascotImage(mascots[i])}${mascots[i][1]}${ids.length>1?'<small>+'+(ids.length-1)+'</small>':''}</button>`
 }).join('')+'</div>'
}
function mascotGrid(row){return `<div class="mascotChooser${row?' mascotRow':''}" role="group" aria-label="Maskottchen">${mascotChoices()}</div>`}
const fxKeys=()=>typeof fxList!=='undefined'?fxList:[]
const fxOnCount=()=>fxKeys().filter(([k])=>state.fx?.[k]!==false).length
const fxCountText=()=>fxOnCount()+' von '+fxKeys().length+' an'
function fxSync(){const c=document.getElementById('fxCount');if(c)c.textContent=fxCountText();const a=document.getElementById('fxAll');if(a)a.checked=fxOnCount()===fxKeys().length}
function fxAll(on){state.fx={};for(const [k] of fxKeys()){state.fx[k]=on;const el=document.getElementById('fx_'+k);if(el)el.checked=on}save();fxSync()}
// 5.89: App-Symbol für den Home-Bildschirm (Safari): drei Maskottchen, drei Hintergründe. Ohne Auswahl bleibt das Original-Symbol.
// In der iPhone-App braucht ein anderes Symbol nativen Code; dort ist der Abschnitt ausgeblendet. Vorlagen 1024 px liegen in app-icons/.
const appIcons=[['hangloose','Hang Loose'],['hangbot','Hang Bot']] // 5.92: Classic entfernt
const appBgs=[['blau','Blau','#0179FF'],['pink','Pink','#FF4FA3'],['nacht','Nacht','#17193A']]
const webStandalone=!iphoneApp&&!!(globalThis.navigator?.standalone||globalThis.matchMedia?.('(display-mode: standalone)').matches)
const iconSrc=(id,bg)=>'/logos/icon-'+id+'-'+bg+'-180.png'
const appBg=()=>appBgs.some(b=>b[0]===state.appBg)?state.appBg:'blau'
function applyAppIcon(){document.querySelectorAll?.('link[rel="apple-touch-icon"]').forEach(l=>l.setAttribute('href',state.appIcon?iconSrc(state.appIcon,appBg()):'/logos/chufflet-v1-180.png'))}
try{const u=new URLSearchParams(location.search),q=u.get('icon'),b=u.get('bg');if(appIcons.some(i=>i[0]===q)){state.appIcon=q;state.appBg=appBgs.some(x=>x[0]===b)?b:'blau';save();history.replaceState(null,'',location.pathname)}applyAppIcon()}catch{}
function renderAppIcon(){const el=document.getElementById('appIconBox');if(el)el.outerHTML=appIconBox()}
function pickAppIcon(id){state.appIcon=id;state.appBg=appBg();save();applyAppIcon();renderAppIcon();notify(webStandalone?'Ausgewählt. Folge den Schritten unten.':'Ausgewählt. Jetzt in Safari: Teilen → Zum Home-Bildschirm.')}
function pickAppBg(bg){state.appBg=bg;if(!state.appIcon)state.appIcon='hangloose';save();applyAppIcon();renderAppIcon()}
function resetAppIcon(){delete state.appIcon;delete state.appBg;save();applyAppIcon();renderAppIcon()}
function copyIconLink(){const u=location.origin+'/?icon='+(state.appIcon||'hangloose')+'&bg='+appBg();(navigator.clipboard?.writeText(u)||Promise.reject()).then(()=>notify('Link kopiert. In Safari einfügen und öffnen.'),()=>prompt('Diesen Link in Safari öffnen:',u))}
function appIconBox(){
 if(iphoneApp)return ''
 const bg=appBg()
 return `<section class="box lookSec" id="appIconBox"><h3>App-Symbol</h3><p class="lookHint">Für deinen Home-Bildschirm: zwei Maskottchen, Hintergrund in drei Farben.</p>
 <div class="iconPick" role="group" aria-label="App-Symbol">${appIcons.map(([id,t])=>`<button aria-pressed="${state.appIcon===id}" onclick="pickAppIcon('${id}')"><img src="${iconSrc(id,bg)}" width="64" height="64" alt="" decoding="async">${t}</button>`).join('')}</div>
 <p class="lookLabel">Hintergrund</p><div class="bgPick" role="group" aria-label="Hintergrund des App-Symbols">${appBgs.map(([id,t,c])=>`<button aria-pressed="${!!state.appIcon&&bg===id}" onclick="pickAppBg('${id}')"><i style="background:${c}"></i>${t}</button>`).join('')}</div>
 ${webStandalone?`<ol class="iconSteps"><li><button class="sample" onclick="exportBackup()">Sicherung speichern</button> Damit dein Lernstand mitkommt.</li><li><button class="sample" onclick="copyIconLink()">Link kopieren</button> und in Safari öffnen.</li><li>In Safari: Teilen → „Zum Home-Bildschirm“.</li><li>Die neue App öffnen, Optionen → Daten → „Datei laden“. Danach das alte Symbol löschen.</li></ol>`:`<p>Jetzt in Safari auf Teilen → „Zum Home-Bildschirm“ tippen: Chufflet erscheint mit diesem Symbol. Ein Symbol, das schon auf dem Home-Bildschirm liegt, ändert iOS nicht nachträglich.</p>`}
 ${state.appIcon?'<button class="restoreLook" onclick="resetAppIcon()">Original-Symbol verwenden</button>':''}</section>`
}
function options(){
 const toggle=(key,title,on)=>`<label><input id="${key}" type="checkbox" ${on?'checked':''} onchange="state.${key}=this.checked;save();if(this.id==='skyMotion')scenery()">${title}</label>`
 const group=(key,label,items)=>`<div class="selectLine" role="group" aria-label="${label}" data-setting="${key}">${items.map((name,i)=>name==null?'':`<button aria-pressed="${state[key]===i}" onclick="styleChoice('${key}',${i})">${name}</button>`).join('')}</div>`
 return `<div class="settings"><small class="secKick">${icon('gear')}Einstellungen</small><h2>Optionen</h2>
 <div class="optionNav" role="group" aria-label="Bereiche">${['Look','Lernen','Töne','Daten'].map((name,i)=>`<button onclick="optionTab(${i})" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
 <div class="optionPane">
 <div class="lookPreview"><div><small id="paletteName">${state.season?seasons[state.season]:themes[state.theme]}</small><strong>Alright, mate?</strong><span>Na, alles klar? · Live-Vorschau</span></div>${art(0)}</div>
 <section class="box lookSec"><h3>Stil</h3><p class="lookLabel">Motiv · London</p>${group('season','Motiv',seasons)}<p class="lookHint" id="lookInfo">${lookInfo[state.season]||''}</p>
 <div id="colors" ${state.season?'hidden':''}><p class="lookLabel">Farbe</p><div class="swatches" role="group" aria-label="Farbpalette" data-setting="theme">${themes.map((n,i)=>`<button data-theme="${i}" aria-pressed="${state.theme===i}" onclick="styleChoice('theme',${i})"><i aria-hidden="true"></i>${n}</button>`).join('')}</div></div></section>
 <section class="box lookSec"><h3>Maskottchen</h3><p class="lookHint">Zum Blättern wischen · Antippen zeigt alle Varianten. Dein Maskottchen erscheint oben auf der Startseite.</p>${mascotGrid(1)}${state.mascotPicked?'<button class="restoreLook" onclick="state.mascotPicked=false;save();show(3)">Standard-Maskottchen verwenden</button>':''}</section>${appIconBox()}
 <section class="box lookSec"><h3>Lernkarten</h3><p class="lookLabel">Schrift</p>${group('size','Schriftgröße',['Standard','Größer','Groß'])}
 <p class="lookLabel">Abstand</p>${group('space','Kartenabstand',['Normal','Kompakt','Luftig'])}
 <p class="lookLabel">Ecken</p>${group('shape','Kartenecken',['Sanft','Eckig','Rund'])}</section>
 <section class="box lookSec fxBox"><h3>Bewegung</h3>${toggle('skyMotion','Hintergrund-Animation (Sterne, Schnee, Blüten, Neon)',state.skyMotion)}
 <details class="fxMore"><summary><span>Freche Animationen</span><small id="fxCount">${fxCountText()}</small></summary>
 <label class="fxAll"><input id="fxAll" type="checkbox" ${fxOnCount()===fxKeys().length?'checked':''} onchange="fxAll(this.checked)"><span>Alle an</span></label>
 ${fxKeys().map(([k,t,d])=>`<label><input id="fx_${k}" type="checkbox" ${state.fx?.[k]!==false?'checked':''} onchange="state.fx={...state.fx,${k}:this.checked};save();fxSync()"><span>${t}<small>${d}</small></span></label>`).join('')}</details>
 <p>Wenn am Gerät „Bewegung reduzieren“ aktiv ist, bleiben alle Animationen aus.</p></section>
 <button class="restoreLook" onclick="resetLook()">Nur den Look zurücksetzen</button></div>
 <div class="optionPane" hidden>
 <section class="box"><h3>Trainingsmodus</h3>
 <div class="trainingModes" role="group" aria-label="Trainingsmodus für alle Kategorien">${Object.entries(trainingModes).map(([mode,label])=>`<button data-mode="${mode}" aria-pressed="${state.trainingMode===mode}" onclick="setTrainingMode(this.dataset.mode)">${label}</button>`).join('')}</div>
 <p>Gilt für alle Kategorien. Mit ⇄ kannst du den Modus auch während einer Runde wechseln. Die Übungen im Playground bleiben unabhängig.</p></section>
 <section class="box"><h3>Tagesziel und Runde</h3>
 <p class="lookLabel">Daily Quest</p>${choice('goal','Daily Quest',[10,20,50,100],n=>n+' richtig')}
 <p class="lookLabel">Quick Spin</p>${choice('roundLen','Fragen pro Runde',[5,10,20],n=>n+' Fragen')}
 <p class="lookLabel">Schwierigkeit</p>${choice('level','Schwierigkeit',[0,1,2],n=>['Entspannt','Normal','Hardcore'][n])}
 <p>Entspannt mischt die falschen Antworten zufällig. Bei Hardcore sehen alle Antworten fast gleich aus.</p>
 <p class="lookLabel">Lieblingskategorien</p><div class="favTopics" role="group" aria-label="Lieblingskategorien">${topics.map((n,t)=>`<button aria-pressed="${state.favTopics.includes(t)}" onclick="toggleFavTopic(${t},this)">${n}</button>`).join('')}</div>
 <p>Kommen im Quick Spin häufiger dran.</p></section>
 <section class="box"><h3>Antworten</h3>${toggle('exampleFirst','Beispielsatz schon vor der Antwort zeigen',state.exampleFirst)}<p>Sonst erscheint er erst nach der Antwort, weil er die Lösung oft verrät. Antippen von „Beispielsatz zeigen“ holt ihn trotzdem.</p>
 <p class="lookLabel">Automatisch weiter</p>${choice('autoNext','Nach richtiger Antwort automatisch weiter',[0,1200,2000],n=>n?String(n/1000).replace('.',',')+' s':'Aus')}<p>Nach einer richtigen Antwort geht es von selbst zur nächsten Frage. Antippen hält an.</p>
</section>
 <section class="box"><h3>Aussprache</h3>${toggle('auto','Automatisch vorlesen',state.auto)}
 <label>Akzent<select onchange="state.accent=this.value;save()">${['Auto','en-GB','en-US'].map((a,i)=>'<option value="'+a+'" '+(a===state.accent?'selected':'')+'>'+['Je nach Thema','Britisch','Amerikanisch'][i]+'</option>').join('')}</select></label>
 <label>Tempo<select onchange="state.rate=Number(this.value);save()">${[.6,.7,.85,1,1.15,1.3].map(n=>'<option '+(state.rate===n?'selected':'')+' value="'+n+'">'+n.toLocaleString("de-DE")+' ×</option>').join('')}</select></label>
 <button class="sample" onclick="speak(0,2)">${icon('sound')} Stimme testen</button><p>Für alle Karten empfiehlt sich eine englische Systemstimme. Für die ersten 1.000 Karten ist zusätzlich eine US-Stimme gespeichert.</p></section>
 <section class="box"><h3>Spiel</h3>${toggle('effects','Spieleffekte und Feuerwerk',state.effects)}${toggle('dark','Schwarzer Humor',state.dark!==false)}${toggle('tapFeel','Spürbares Tippen (wie die iPhone-Tastatur)',state.tapFeel!==false)}${iphoneApp?toggle('haptic','Haptik bei Antworten',state.haptic):''}<p>${iphoneApp?'Für spürbares Feedback muss die Systemhaptik aktiviert sein.':'Spürbares Tippen in Safari benötigt iOS 18 oder neuer und aktivierte Systemhaptik. Antwortfeedback gibt es in der iPhone-App.'} Bei zehn Treffern in Folge gibt es Feuerwerk. Mit schwarzem Humor erscheint bei Fehlern ein Blitz.</p></section></div>
 <div class="optionPane" hidden>${reminderBox()}${soundOptions()}<section class="box"><h3>Erfolgstöne</h3>${toggle('chime','Jingle bei 10 Treffern in Folge',state.chime)}${toggle('lootSound','Ton bei neuen Auszeichnungen',state.lootSound)}<button class="sample" onclick="jingle()">♫ Probehören</button></section></div>
 <div class="optionPane" hidden><section class="box"><h3>Chufflet auf dem iPhone</h3>${iphoneApp?'<p>Version '+appVersion.n+' · Quiz und Audiopakete sind offline verfügbar.</p><p>Dein Lernstand aus Safari lässt sich über eine Sicherung übertragen.</p>':`<p>In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“ wählen. „Als Web-App öffnen“ aktivieren, falls angezeigt.</p><p id="offline" role="status">Offline-Status wird geprüft …</p><button class="sample" onclick="statusCheck()">Offline-Status prüfen</button><button class="sample" onclick="checkRelease(true)">Nach Updates suchen</button><p id="releaseStatus" role="status"></p>`}</section>
 <section class="box"><h3>Lokale Daten</h3><p>Deine Favoriten und Lernstände bleiben in diesem Browser oder der installierten App. Zurücksetzen löscht sie auf diesem Gerät.</p><button class="erase" onclick="resetData()">Daten zurücksetzen</button></section>
 <section class="box"><h3>Backup</h3><p>Speichere die Datei an einem sicheren Ort. Zum Übertragen auf dem anderen Gerät „Datei laden“ wählen. Vor jedem Import bleibt der letzte Stand hier als lokale Kopie erhalten.</p>
 <div class="backupRow"><button class="sample" onclick="exportBackup()">Als Datei sichern</button><button class="sample" onclick="copyBackup()">Code kopieren</button></div>
 <div class="backupRow"><button class="sample" onclick="document.getElementById('backupFile').click()">Datei laden</button><input id="backupFile" type="file" accept=".json,application/json,text/plain" hidden onchange="importFile(this)"><button class="sample" onclick="importCode()">Code einfügen</button></div>
 <button class="sample" onclick="restorePrevious()">Letzten Import rückgängig machen</button><textarea aria-label="Backup-Code" id="backupCode" rows="3" placeholder="Backup-Code hier einfügen" hidden></textarea></section>
 <section class="box"><h3>Über Chufflet</h3><p>Englisch, wie es wirklich gesprochen wird: ${bank.length.toLocaleString('de-DE')} Lernkarten in ${mix} Kategorien.</p>
 <p>Datenschutz: Chufflet hat kein Konto, keine Werbung und kein Tracking. Dein Lernstand bleibt auf deinem Gerät. Diese App wird über Cloudflare bereitgestellt. Beim Aufruf werden technische Verbindungsdaten übertragen. Je nach Geräteeinstellung kann die Sprachausgabe einen Online-Dienst nutzen. Wenn du Browserdaten löschst oder das Gerät wechselst, benötigst du deine eigene Sicherung.</p>
 ${about.contact?`<p><a href="mailto:${about.contact}?subject=Feedback%20zu%20Chufflet">Feedback senden</a></p>`:''}${about.imprint?`<p class="imprint">${about.imprint}</p>`:''}
 <p class="credits">Schriften: Inter, Instrument Serif (SIL Open Font License) · Stimme: FLITE<br><a href="/fonts/Inter-OFL.txt">Inter</a> · <a href="/fonts/InstrumentSerif-OFL.txt">Instrument Serif</a> · <a href="/audio/FLITE-LICENSE.txt">FLITE-Lizenz</a><br>iPhone-App: Capacitor (MIT-Lizenz) · <a href="/Capacitor-LICENSE.txt">Lizenz</a></p></section>
 <details class="box"><summary>Was ist neu?</summary><p><b>5.99</b><br>Die Frageseite passt jetzt ohne Scrollen auf jedes iPhone (Fokusmodus ohne Tab-Leiste). Das Herz fliegt nur noch nach jeweils 10 richtigen Antworten. Neue Spieler starten im Playground mit drei Spielen.</p><p><b>5.98</b><br>Feinschliff am Design: Antwortkarten mit Druckgefühl, Fragekarte mit Tiefe, ruhigere Themen-Icons, gleichbreite Ziffern.</p><p><b>5.97</b><br>Feinschliff am Design: Kopfzeile in Glas, gefüllte Tab-Symbole, feinerer Fortschritt im Quiz, ruhigere Themenkarten.</p><p><b>5.96</b><br>Feinschliff am Design: Glas-Tab-Leiste, ruhigere Turnierkarten und Kacheln, einheitliche Überschriften und Abstände.</p><p><b>5.95</b><br>Fünf neue Turniere: Group Chat Chaos, Influencer Fail, Night Bus Survival, Royal Tea Party und Festival Mud Run, jeweils mit eigener kleiner Animation.</p><p><b>5.94</b><br>Feinschliff: Ausgewählte Knöpfe sind in dunklen Motiven wieder lesbar, der Willkommensdialog liegt über der Kopfzeile, Herz- und Lautsprecherknöpfe sind leichter zu treffen. Ein Fehler beim Zurückspringen aus dem Brain Check ist behoben.</p><p><b>5.93</b><br>Neue Antwort-Animation: Bei einer richtigen Antwort fliegt ein Herz vorbei, bei einer falschen fällt kurz ein gebrochenes Herz. Engel mit Heiligenschein und Gewitterblitz sind weg.</p><p><b>5.92</b><br>Sechs neue Motive aus London: Notting Hill, Fulham und Kensington in hell, Chelsea, Shoreditch und Camden in dunkel. Das Motiv bestimmt jetzt auch, ob die App hell oder dunkel ist. Die Startseite ordnet alle Kategorien in drei Gruppen: What’s Poppin’, Street Talk und The Daily Grind. Jede Gruppe zeigt zwei Karten, der Rest klappt auf. Darunter stehen zwei Turniere. Alle Fragekarten sehen jetzt gleich aus, mit Antworten A, B und C. Die Turniere haben jetzt vier Sprachniveaus von A2 bis C1. Neu sind sieben Secrets, zusammen 25.</p><p><b>5.91</b><br>Die Fragekarte im Quiz hebt sich jetzt ab: Sie liegt mit weichem Schatten über der Seite und trägt oben eine feine Kante in der Farbe deines Looks, auch im Night-Modus. Die aktuelle Version steht jetzt in jedem Options-Reiter rechts unten. Swag Santa, Turbo Sleigh, Lowkey Selfie, Royal Raccoon und Butler Bot sind auf der Startkarte etwas größer und passen jetzt zu den anderen Maskottchen.</p><p><b>5.90</b><br>Op Art, Op Art Gold, Sketchy, Human Error, Cozy Error und by AI sind raus. Wer eines davon gewählt hatte, sieht wieder das Maskottchen seines Looks. Im Miami-Look ist wieder Peekaboo dabei.</p><p><b>5.89</b><br>Neu unter Optionen → Look: App-Symbol. Hang Loose, Hang Bot oder Classic, jeweils in Blau, Pink oder Nacht. Danach in Safari über Teilen → „Zum Home-Bildschirm“ hinzufügen.</p><p><b>5.88</b><br>Lord Pug, Incognito, All Chat, Ginger, Cat Eye, Houndstooth und Houndstooth Gold sind raus. Wer eines davon gewählt hatte, bekommt ein ähnliches Maskottchen (Bot & Pug, London Vlogger, Sketchy, Outta Sight, Op Art oder Op Art Gold). Im Miami-Look sitzt jetzt Op Art auf der Startkarte.</p><p><b>5.87</b><br>Drei weitere 60er-Maskottchen: Ginger stützt das Kinn auf die Hände, Houndstooth Gold und Op Art Gold sitzen in Gelb-Schwarz auf der Startkarte. Neu bei Peekaboo: Peekaboo Shades, Peekaboo Mod (Haarreif, Hahnentritt) Peekaboo Ink (mit Tattoos) Peekaboo Xmas (mit Weihnachtsmütze) Peekaboo Beats (mit Kopfhörern) Peekaboo Master (mit Masterarbeit) Mod Boy und Mod Girl (mit Kopfhörern und Tattoos) lehnen mit Sonnenbrille und ausgebreiteten Armen auf der Karte. Sit Tight und Mod Lean sind raus; wer sie gewählt hatte, bekommt Houndstooth. Auswählbar unter Optionen → Maskottchen.</p><p><b>5.86</b><br>Drei neue Maskottchen im 60er-Look: Outta Sight, Leather Mod und Cat Eye lehnen mit verschränkten Händen auf der Startkarte. Auswählbar unter Optionen → Maskottchen.</p><p><b>5.85</b><br>Vier neue Maskottchen: Sit Tight und Mod Lean lehnen sich auf der Startseite auf die Karte und lassen die Beine baumeln, Houndstooth und Op Art sitzen im 60er-Look obendrauf. Im Miami-Look sitzt jetzt Houndstooth auf der Startkarte. Auswählbar unter Optionen → Maskottchen.</p><p><b>5.84</b><br>Vorbereitung für den App Store: Datenschutz-Angaben für Apple, Bild sichern aus dem Teilen-Menü, drei Karten ohne Spielenamen.</p><p><b>5.83</b><br>Übersetzungen geprüft: 133 Karten sind jetzt treffender übersetzt. Hat ein Ausdruck eine zweite wichtige Bedeutung, steht sie nach dem Antworten als Hinweis unter der Lösung. Dein Lernstand bleibt erhalten.</p><p><b>5.82</b><br>Der Playground ist aufgeräumt: Der Boss der Woche ist jetzt das Turnier der Woche, One Life ist ein Schalter im Speedrun, das empfohlene Spiel trägt sein 2× XP direkt auf der Kachel. Deine Bestwerte findest du unter Loot → Rekorde.</p><p><b>5.81</b><br>Zwei neue Turniere: Roast Battle im Comedy-Club und Office Survivor im Büro. Im Playground stehen die Turniere jetzt vor den Spielen zum Üben, drei davon sind immer sichtbar.</p><p><b>5.80</b><br>Vier neue Turniere: London Pub Quiz, Bronx Block Party, Gen Clash und Bot or Not. Vor jeder Runde gibt es ein kurzes Warm-up, die Wörter werden von Runde zu Runde schwerer, und nach dem Sieg kommt eine Siegerehrung. Jeder Sieg landet als Erinnerungsfoto in der Turnier-Vitrine unter Loot. Dazu viel Feinschliff: Der Schnee bleibt hinter der Bedienung und pausiert im Quiz, die Nachtfarben stimmen überall, auf kleinen iPhones passen alle vier Antworten auf den Bildschirm.</p><p><b>5.79</b><br>Erstes Turnier im Playground: Match or Ghost. Drei Dates – Coffee Date, Dinner, Rooftop. Dein Date schreibt dir, du erkennst den Slang. Richtig bringt Herzen, falsch eine Red Flag. Zu viele Red Flags und du wirst geghostet.</p><p><b>5.78</b><br>Kontext statt nur Übersetzung: Unter „Wann sagt man das?“ siehst du bei jeder Karte, wie formell oder locker ein Ausdruck ist, wer ihn benutzt – etwa Gen Z, Gaming-Szene oder New Yorker Straßenslang – und wann du ihn besser vermeidest.</p><p><b>5.77</b><br>Neues Maskottchen All Chat: Kaffee, Handy, Roboter-Graffiti und eine Tasche mit „All Chat, no clue“ – in Farbe oder als Strichzeichnung Sketchy.</p><p><b>5.76</b><br>Ein neuer Look bringt wieder sein Maskottchen mit. Wählst du danach ein eigenes Maskottchen, bleibt es oben auf der Startseite.</p><p><b>5.75</b><br>Dein Maskottchen zeigt sich jetzt in jedem Look oben auf der Startseite. Unter Optionen → Look holt „Maskottchen passend zum Look“ wieder das Standard-Maskottchen.</p><p><b>5.74</b><br>Klarer: Das 5-Karten-Spiel heißt jetzt Daily Mix, die Tagesbelohnungen in Loot heißen Tagestrophäen. Beim ersten Start wählst du deinen Look, die Optionen sind übersichtlicher sortiert.</p><p><b>5.73</b><br>Aufgeräumt: Die Knöpfe zu Charts und Rekorden im Brain Check sind wieder gut sichtbar, kleine Beschriftungen sind besser lesbar.</p><p><b>5.72</b><br>Neue Maskottchen-Familie Side Quest: sechs Outfits vor dem Club, von Holly Jolly mit Weihnachtsmütze bis Dotty – „It’s not a phase, it’s a side quest“.</p><p><b>5.71</b><br>Neues Maskottchen Nice One: „Nice one, cheers“ – wenn man keine Ahnung hat, was gerade passiert.</p><p><b>5.70</b><br>Klarere Wege: Charts, Rekorde und Brain Check gehören jetzt zu Loot, Zurück führt dorthin, woher du kamst, und die Daily Quest öffnet direkt deine Daily Drops.</p><p><b>5.69</b><br>Loot, Charts und Spiele mit kompaktem Kopf. Loot rundum edler: Trophäen als Medaillen, geheimnisvolle Secret-Karten und Sticker mit Gold- und Holo-Glanz.</p><p><b>5.68</b><br>Chufflet ist zu Cloudflare umgezogen. Geteilte Ergebnisse verlinken jetzt auf die neue Adresse.</p><p><b>5.67</b><br>Christmas trägt jetzt die Winterfarben: eisiges Blau, Schneehügel in der Startkarte – plus Sterne, Kugeln und Weihnachtsmütze.</p><p><b>5.66</b><br>Christmas: Hang Loose trägt jetzt eine Weihnachtsmütze und hängt fix oben in deiner Startkarte.</p><p><b>5.65</b><br>Miami zeigt oben jetzt Peekaboo. Christmas funkelt mit goldenen Sternen und kleinen Christbaumkugeln im Hintergrund.</p><p><b>5.64</b><br>Heartbeat edler: glühender Puls, Karten mit Verlauf und Schimmer, Wortkarten mit Farbleiste und Beispielsatz im eigenen Feld.</p><p><b>5.63</b><br>Spiele mit neuem Kopfbereich im Stil von Loot und Charts: Gamepad, Zähler und Daily Drop in einer Karte, dazu eine edlere Tagesempfehlung.</p><p><b>5.62</b><br>Loot und Charts mit edlerem Kopfbereich in den Farben deines Looks – inklusive Zählern für Charts, Platz-1-Wörter und gelistete Wörter.</p><p><b>5.61</b><br>Charts und Loot greifen jetzt ineinander: gleicher Look mit Pokalen, keine doppelten Listen mehr und Querverweise zwischen Charts, Rekorden und Brain Check.</p><p><b>5.60</b><br>Neues Maskottchen Peekaboo: Die Punkerin lugt von unten in deine Startkarte.</p><p><b>5.59</b><br>Loot aufgeräumt: Survival und die alten Archiv-Listen sind raus. Last One Standing zeigt jetzt deinen One-Life-Rekord.</p><p><b>5.58</b><br>Loot überarbeitet: Hall of Fame mit Jubel-Bild und 10 Rekord-Kategorien mit eigenen Pokalen – tippen zeigt die Top 9.</p><p><b>5.57</b><br>Die Karten Playground und Charts auf Home sind jetzt kompakter.</p><p><b>5.56</b><br>Jedes Spiel hat jetzt seine eigene Animation: Ohr mit Schallwellen, Fallschirm-Paket, Fledermaus und Glocke, Flammen-Plus, zerspringendes Herz, hüpfende Buchstaben, Scheinwerfer mit Rosen, fliegende Kappe und POW beim Boss.</p><p><b>5.55</b><br>Neuer Menüpunkt Spiele unten. Brain Check findest du jetzt auf der Charts-Seite. Der Playground ist auf 10 Spiele verschlankt: Flipside, Clapback, Plot Hole und Perfect Pair sind raus.</p><p><b>5.54</b><br>Playground und Charts auf dem Home-Screen im neuen Look. Im Playground sind die Spiele jetzt klar als Spielkarten mit Cover und Play-Button erkennbar.</p><p><b>5.53</b><br>Neue Antwort-Animationen: Bei richtig fliegt ein Engel mit leuchtendem Heiligenschein herein, bei falsch trifft dich ein Blitz aus der Gewitterwolke – inklusive Röntgen-Moment und rauchender Frisur.</p><p><b>5.52</b><br>Merch Drop im neuen Look: echtes Shirt mit Stoff, Kragen und Etikett an der Kleiderstange – bei richtiger Antwort fällt es vom Haken.</p><p><b>5.51</b><br>Neues Spiel Merch Drop im Playground: Vokabeln stehen auf T-Shirts – welche Bedeutung passt?</p><p><b>5.50</b><br>Auch Original zeigt oben jetzt fix Hang Loose.</p><p><b>5.49</b><br>Arctic zeigt oben jetzt fix Hang Loose – passend zum App-Icon.</p><p><b>5.48</b><br>Der Look London wurde entfernt; wer ihn hatte, bekommt Original. Das Maskottchen London Vlogger bleibt.</p><p><b>5.47</b><br>Drei neue Maskottchen: Incognito, Coffee Santa und Turbo Sleigh. Christmas zeigt oben jetzt Swag Santa, Miami fix Lowkey Selfie. Der Look Original + wurde entfernt; wer ihn hatte, bekommt Original.</p><p><b>5.46</b><br>Vybsy heißt jetzt Chufflet – mit neuem Logo. Deine Lernstände, Rekorde und Einstellungen bleiben unverändert.</p><p><b>5.45</b><br>Neu: 24 Ausdrücke, die gerade erst in Gaming-Chats und bei Gen Alpha auftauchen, von „6-7!“ über „crashing out“ bis „bacon hair“. Zu finden in Aura Points mit dem Sticker NEW, sie kommen dort zuerst dran.</p><p><b>5.44</b><br>Neue Namen im Playground: Daily Drop, Eavesdrop, Flipside, Clapback, Plot Hole, Spell It Out, Main Character, Witching Hour, Final Boss, Perfect Pair, Speedrun und One Life. Rekorde bleiben erhalten.</p><p><b>5.43</b><br>Playground aufgeräumt: 15 statt 22 Spiele. Flashback, Rusty Words, Close Call, Fresh Blood, Spot the Fake, No Clues und Slang Swipe sind weg, fällige und vergessene Wörter stecken jetzt im Daily Five. Deine Rekorde bleiben unter „Personal Best“.</p><p><b>5.42</b><br>Neues Vokabelspiel „Clockwork“ bei den Challenges: um 7 Uhr ganz leicht, jede Stunde eine Stufe schwerer, ab 23 Uhr Endboss. Höhere Stufen bringen mehr XP.</p><p><b>5.40</b><br>Arctic ist jetzt der Standard-Look für neue Nutzer, auch beim Zurücksetzen des Looks. Die Begrüßung zeigt das Maskottchen mit Mütze und passt auf kleine iPhones.</p><p><b>5.39</b><br>App-Icon in den neuen Arctic-Farben: die Punkerin jetzt auf Systemblau.</p><p><b>5.38</b><br>Neuer Look „Arctic“: Schnee und Mütze wie Winter, dazu die iOS-Systemfarben von Apple – Systemblau, Systemgrau und der typische iPhone-Hintergrund, hell und im Night-Modus.</p><p><b>5.37</b><br>Neues App-Icon für den Homebildschirm: die kopfüber hängende Punkerin auf Grün.</p><p><b>5.36</b><br>Quiz nachts ohne grauen Block nach der Antwort, Saison-Looks ohne grelles Lime, Sticker-Album im Night-Modus ruhiger.</p><p><b>5.35</b><br>Jeder Bereich hat seine Farbe und sein Icon: Heartbeat Rosa, Loot Gold, Brain Check Lila, Optionen Blau. Die Schrift folgt jetzt der Textgröße aus den iPhone-Einstellungen.</p><p><b>5.34</b><br>Feinschliff: Miami besser lesbar, auch nachts. Schnellerer Start, Schriften ohne Springen, kleinere Bilder, aufgeräumte Optionen.</p><p><b>5.29–5.32</b><br>Miami im neuen Look: Rosa aus dem App-Icon, Art-Deco-Fächer und Doppellinien, kleiner Flamingo neben dem Logo, auch im Night-Modus.</p><p><b>5.28</b><br>Drei Roboter-Maskottchen: Hang Bot, Swing Bot und Pink Bot.</p><p><b>5.27</b><br>Drei neue Maskottchen: Hang Loose, Mood Swing und Pink Tile.</p><p><b>5.26</b><br>Eigenes London-Symbol mit Doppeldeckerbus, Kategorien heißen jetzt Vice Vibes, Swipe Talk und Match Buzz, Monatsrückblick heißt Chufflet Recap.</p><p><b>5.25</b><br>Einheitliche Aufklapp-Pfeile, ruhigere Links unter „Über Chufflet“.</p><p><b>5.24</b><br>Design-Feinschliff: ruhigere Startseite, Heartbeat-Karten aufgeräumt, Brain Check im Night-Modus edler, keine Animationen mehr über der Level-up-Karte.</p><p><b>5.22–5.23</b><br>Rekord-Geist in Quick &amp; Dirty und Sudden Death. „Wann sagt man das?“ auf jeder Lernkarte: Region, Tonfall, wie aktuell, Situation.</p><p><b>5.18–5.21</b><br>Boss Fight: jede Woche ein neuer Boss im Playground, 3 Herzen, +150 XP für den Sieg. Chufflet Recap: dein Monat als Story im Brain Check, mit Lerntyp und Erzfeind, zum Teilen. Look-Reiter aufgeräumt: Live-Vorschau bleibt oben stehen, Maskottchen als Wischleiste, alle Karten-Einstellungen sichtbar, Animationen gesammelt mit „Alle an“. Alle 2575 Übersetzungen geprüft, neun verbessert.</p><p><b>5.11–5.17</b><br>Beispielsatz erst nach der Antwort, Revenge Round für offene Fehler, Heartbreak Club heilt nach drei Treffern, Laufband-Wörter zum Antippen, steigende Töne bei Serien, Ranglisten direkt üben, Talk Back im Chat-Stil, Sterne bei Match Up.</p><p><b>5.2–5.10</b><br>Combo-Bonus und Antwort-Animation im Quiz, neues Rundenende mit Belohnungskarte, Level mit Slang-Titeln, Medaillen pro Kategorie, Streak-Freeze, tägliche Erinnerung in der iPhone-App, Spiel des Tages und die Wischspiele Cap or No Cap? und Slang Swipe.</p><p><b>5.1</b><br>Maskottchen Biker Bot entfernt. Wer ihn gewählt hatte, bekommt wieder Classic.</p><p><b>5.0</b><br>Night-Modus überall lesbar: Begrüßung, Loot, Slang DNA sowie ausgewählte Knöpfe in Original + und Winter. Bindestriche ohne Lücken („copy-paste“ statt „copy - paste“). Begrüßung liegt auf kleinen iPhones über der Navigationsleiste. Wörterliste leichter antippbar, Streak-Flamme kontrastreicher.</p><p><b>4.9</b><br>In der iPhone-App öffnen „Als Datei sichern“ und „Als Bild speichern“ das Teilen-Menü. So landet die Sicherung in Dateien, iCloud Drive oder einer Nachricht.</p><p><b>4.8</b><br>Neue Kategorie Whimsy mit 75 schrägen, verspielten Sprüchen. Neue Maskottchen Biker Bot, Keep It Real und Bar Banter. Vice Vibes als normale Kachel.</p><p><b>4.7</b><br>Original + ersetzt NY mit Winterfarben ohne Schnee und „Back on Track“. Maskottchen lassen sich vor der Auswahl vergrößern und durchblättern. Bei Christmas entfällt der kleine Santa neben der laufenden Runde.</p><p><b>4.6</b><br>London in Rot und Weiß, Royal Raccoon bei Loot und ausklappbare Maskottchen. Nach vier Sekunden Pause wackelt die Figur auf der Startseite.</p><p><b>4.5</b><br>Daily Quest und Trophäe zeigen den Namen vor dem Zähler.</p><p><b>4.4</b><br>Human Error, Cozy Error und by AI zeigen das Duo mit Lederjacke, fliederfarbenem oder grünem Sweater.</p><p><b>4.3</b><br>Zwei neue Maskottchen aus der London-Illustration: London Vlogger und Lowkey Selfie, mit Sternen.</p><p><b>4.1</b><br>Neues Maskottchen: Swag Santa in Puffer-Jacke und Sneakern.</p><p><b>4.0</b><br>Neues Maskottchen: Royal Raccoon mit Krönchen, Monokel und Tee.</p><p><b>3.9</b><br>Drei neue Maskottchen: Butler Bot, Lord Pug und beide zusammen als Bot &amp; Pug.</p><p><b>3.8</b><br>Neuer Look London in Blau und Rot mit Doppeldeckerbus. Easter entfernt.</p><p><b>3.7</b><br>Schriften vereinheitlicht: überall Inter und Instrument Serif, klare Schriftstärken, keine halben Pixelgrößen.</p><p><b>3.6</b><br>Gesprächs-Beispiele natürlicher: Jede Antwort steht jetzt hinter der passenden Frage.</p><p><b>3.5</b><br>Sechs Karten sprachlich verbessert.</p><p><b>3.4</b><br>Schneller: große Bilder als WebP und erst bei Bedarf geladen.</p><p><b>3.3</b><br>Gesamttest: Flamingo bleibt im Antwortbild, Code-Reste entfernt.</p><p><b>3.2</b><br>Bonus-Kachel dezenter: weiß mit rosa Rand.</p><p><b>3.1</b><br>NY im U-Bahn-Look: schwarze Stationsschilder, weiße Fliesen, Linienfarben. Halloween entfernt.</p><p><b>3.0</b><br>Neue Looks Winter mit Schneefall und Easter mit Hasenohren und hoppelndem Häschen.</p><p><b>2.9</b><br>Aufgeräumt und schneller: alte Dateien entfernt, Design-Code entschlackt, Miami-Vibes-Karten im Quick Spin nur im Miami-Look, Anhören-Knöpfe mit Satz für die Vorlesefunktion. Neu: spürbares Tippen wie bei der iPhone-Tastatur.</p><p><b>2.7</b><br>Hard Pass wieder als große Karte.</p><p><b>2.6</b><br>Feinschliff: kein Rahmen um Überschriften, NEW nur noch bei den 3 neuesten Kategorien, einheitliche Kacheln für Playground und Charts.</p><p><b>2.5</b><br>Charts ohne Auf- und Absteiger-Sticker, nur noch mit Spotlight.</p><p><b>2.3</b><br>Charts mit Spotlight. Lo-Fi Chill und London Calling entfernt.</p><p><b>2.2</b><br>Neue Looks Lo-Fi Chill, NYC Subway und London Calling. Miami mit Neon-Logo, Outfit fürs Maskottchen, Synth-Sound, Flamingo, Farben nach Tageszeit und der Kategorie „Miami Vibes“.</p><p><b>2.1</b><br>Freche Animationen: Augenrollen, Speed-Lines, ungeduldiges und dehnbares Maskottchen, Mwah!, Daily-Quest-Dab und Schlafmaske. Einzeln abschaltbar unter Optionen → Look.</p><p><b>2.0</b><br>„Sneaky, sneaky“: Das Maskottchen lugt aus der Bonus-Kachel und lässt die restlichen Kategorien raus.</p><p><b>1.9</b><br>Startseite übersichtlicher: Ab der vierten Kategorie lässt sich jeder Bereich ausklappen.</p><p><b>1.8 · Quality Edition</b><br>Geprüfte Sicherungen, Wochenrückblick, Tagesdiagramme, getrennte Zeitrekorde und neue Trophäenansicht.</p><p><b>1.7</b> Lernverlauf, Bestenlisten und Sticker.</p><p><b>1.6</b> Neue Navigation und Statistik.</p><p><b>1.5</b> Miami und Maskottchen.</p></details>
 </div>
 <p class="versionMark" aria-label="Chufflet Version ${appVersion.n}, Stand ${appVersion.date}"><b>Chufflet · Version ${appVersion.n}</b><span>Quality Edition · Stand ${appVersion.date}</span></p>
 </div>`
}
let audio,voice,source,lastTrack
function stopSpeech(){
 voice=null;window.speechSynthesis?.cancel();source?.stop();source=null
}
async function clip(id,part){
 if(!clips[id]?.[part===2?1:0])return notify('Für diese Karte ist eine englische Systemstimme erforderlich.')
 const request=voice={}
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)()
  if(audio.state!=='running')await audio.resume()
  const t=bank[id].t
  if(lastTrack?.t!==t){
   const response=await fetch('/audio/'+t+'.mp3')
   const buffer=await audio.decodeAudioData(await response.arrayBuffer())
   if(voice!==request)return
   lastTrack={t,buffer}
  }
  if(voice!==request)return
  source=audio.createBufferSource()
  source.buffer=lastTrack.buffer;source.playbackRate.value=state.rate
  source.connect(audio.destination)
  source.start(0,...clips[id][part===2?1:0])
 }catch{if(voice===request)notify('Audio nicht verfügbar')}
}
function speak(id,part=0,automatic=false){
 stopSpeech();if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return clip(id,part)
 const lang=state.accent==='Auto'?([5,6,8,9,10].includes(bank[id].t)?'en-US':'en-GB'):state.accent
 const utter=new SpeechSynthesisUtterance(bank[id].a[part])
 voice=utter
 speechSynthesis.cancel()
 utter.lang=lang;utter.rate=state.rate
 const voices=speechSynthesis.getVoices()
 const match=voices.find(v=>v.lang===lang&&v.localService)||voices.find(v=>v.lang===lang)
 if(match)utter.voice=match;else if(voices.length&&!voices.some(v=>v.lang.startsWith('en')))return clip(id,part)
 utter.onerror=e=>{if(voice===utter&&!['interrupted','canceled'].includes(e.error))clip(id,part)}
 speechSynthesis.speak(utter)
}
let lastTone=-Infinity
async function jingle(){
 if(performance.now()-lastTone<850)return
 lastTone=performance.now()
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)()
  if(audio.state!=='running')await audio.resume()
  const now=audio.currentTime
  ;[523.25,659.25,783.99,1046.5,1318.51].forEach((frequency,i)=>{
   const tone=audio.createOscillator(),gain=audio.createGain(),t=now+i*.09
   if(state.season===2){tone.type='sawtooth';frequency*=.75}
   tone.frequency.value=frequency;tone.connect(gain);gain.connect(audio.destination)
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(state.season===2?.045:.11,t+.018);gain.gain.exponentialRampToValueAtTime(.0001,t+.48)
   tone.start(t);tone.stop(t+.5)
  })
 }catch{notify('Ton ist auf diesem Gerät nicht verfügbar')}
}
function recordAnswer(g,id,ok){
 const r=state.records
 for(const name of ['miss','tries','back','speed','streak','almost','almost75','night'])r[name]??={}
 const ms=Math.round((Number.isFinite(g.activeMs)?g.activeMs:0)+(started?performance.now()-started:0))
 delete g.activeMs
 if(ms>0&&Number.isFinite(g.elapsed))g.elapsed+=ms
 else g.elapsed=null
 if(ok){
  if(ms>0)r.speed[id]=Math.min(ms,r.speed[id]||Infinity)
  if(r.tries[id]){r.back[id]=Math.max(r.tries[id],r.back[id]||0);delete r.tries[id]}
  const d=new Date()
  if(d.getHours()<5){
   const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
   r.night[date]=(r.night[date]||0)+1
  }
  if((g.combo+1)%10===0){notify((g.combo+1)+' in Folge!');if(state.chime)jingle()}
 }else{
  r.miss[id]=(r.miss[id]||0)+1
  r.tries[id]=(r.tries[id]||0)+1
  if(g.combo)r.streak[id]=Math.max(r.streak[id]||0,g.combo)
 }
 if(!g.skipped&&g.j===g.ids.length-1&&g.topic!=null&&g.elapsed&&g.score+Number(ok)===g.ids.length-1)
   {const times=g.ids.length===75?r.almost75:r.almost;times[g.topic]=Math.min(g.elapsed,times[g.topic]||Infinity)}
 started=0;return ms
}
function chartTrophy(){
 return `<svg class="chartTrophy" aria-hidden="true" viewBox="0 0 32 32"><g stroke="#362300" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
 <path fill="#ffb222" d="M8 7H2q0 11 11 11m11-11h6q0 11-11 11M14 18h4v8h-4z"/>
 <path fill="#ffda54" d="M7 4h18q0 17-9 17T7 4Z"/>
 <path fill="#fff9db" stroke="none" d="m16 6 1.7 3.6 4 .5-3 2.8.8 4-3.5-2-3.5 2 .8-4-3-2.8 4-.5Z"/>
 <path fill="#f3a326" d="M10 25h12l2 4H8Z"/></g></svg>`
}
const chartDefs=[
 ['On Repeat','Meiste Wiederholungen','Jede Antwort nach dem ersten Versuch zählt.',w=>w.n-1,'×'],
 ['My Nemesis','Meiste Fehler','Falsche Antworten je Karte.',(w,id)=>Math.max(w.miss||0,state.records.miss?.[id]||0,w.n-w.ok),' Fehler'],
 ['Lightning Fast','Schnellste richtige Antwort','Deine kürzeste gemessene Zeit bei einer richtigen Antwort.',(w,id)=>state.records.speed?.[id],'s',true],
 ['Turtle Mode','Längste Antwortzeit','Längste einzelne Antwort, richtig oder falsch. Ab dem Charts-Update.',w=>w.longestMs,'s'],
 ['Bullseye','Höchste Trefferquote','Mindestens drei Antworten pro Karte.',w=>w.n>=3?w.ok/w.n:null,'%'],
 ['Brain Freeze','Niedrigste Trefferquote','Mindestens drei Antworten pro Karte.',w=>w.n>=3?w.ok/w.n:null,'%',true],
 ['Flawless','Immer richtig','Mindestens drei Antworten und kein einziger Fehler.',w=>w.n>=3&&w.ok===w.n?w.n:null,' richtig'],
 ['Hard Nuts','Meiste Versuche bis zum Lernerfolg','Längste Fehlerfolge pro Karte plus der nächste richtige Versuch.',(w,id)=>state.records.back?.[id]+1,' Versuche'],
 ['Easy Peasy','Am schnellsten gemeistert','Wenigste Versuche bis zum ersten Erreichen von Big Brain. Ab dem Charts-Update.',w=>w.masteredAt,' Versuche',true],
 ['Never Forgotten','Auch nach langer Pause gewusst','Längste Pause vor einem Treffer, mindestens sieben Tage. Ab dem Charts-Update.',w=>w.recallGap,' Tage']
]
function chartRows(i){
 const [,,,metric,unit,asc]=chartDefs[i]
 return bank.map(({i:id})=>{
  const w=state.progress.words[id]||{}
  return {id,n:w.n||0,value:metric(w,id)}
 }).filter(r=>Number.isFinite(r.value)&&(unit==='%'?r.value>=0:r.value>0))
 .sort((a,b)=>(asc?1:-1)*(a.value-b.value)||b.n-a.n||a.id-b.id).slice(0,9)
}
function chartValue(v,unit){
 if(unit==='s')return (v/1000).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:3})+' s'
 if(unit==='%')return (v*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %'
 return v+unit
}
const chartLook=[['pink','🔁'],['bronze','😈'],['lime','⚡'],['silver','🐢'],['gold','🎯'],['violet','🥶'],['gold','✨'],['bronze','🥜'],['lime','🍋'],['violet','🧠']]
// Gemeinsame Querverweise von Charts, Loot-Rekorden und Brain Check
function padArt(c='pwrArt pad'){return `<svg class="${c}" viewBox="0 0 120 80" aria-hidden="true"><defs><linearGradient id="padG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcd6ff"/></linearGradient></defs><path d="M30 14h60c16 0 24 12 27 32 3 18-4 28-14 28-8 0-12-6-18-14H35c-6 8-10 14-18 14C7 74 0 64 3 46 6 26 14 14 30 14Z" fill="url(#padG)" stroke="#17171c" stroke-width="3" stroke-linejoin="round"/><path d="M28 34v20M18 44h20" stroke="#17171c" stroke-width="6" stroke-linecap="round"/><circle cx="86" cy="36" r="5.5" fill="#d7ff5a" stroke="#17171c" stroke-width="2.5"/><circle cx="98" cy="47" r="5.5" fill="#ff7ab8" stroke="#17171c" stroke-width="2.5"/><circle cx="74" cy="47" r="5.5" fill="#7ad7ff" stroke="#17171c" stroke-width="2.5"/><circle cx="86" cy="58" r="5.5" fill="#ffd24d" stroke="#17171c" stroke-width="2.5"/><path d="M50 30h8M62 30h8" stroke="#17171c" stroke-width="3" stroke-linecap="round"/></svg>`}
function hallLinks(here){
 const all={charts:['charts','Charts','Deine Wörter',"show(5)",'cCharts'],records:['cup','Rekorde','Bestleistungen',"lootTab=2;show(6)",'cRecords'],brain:['stats','Brain Check','Lernstand',"show(2)",'cBrain']}
 return `<div class="hallLinks" role="navigation" aria-label="Verwandte Bereiche">${Object.entries(all).filter(([k])=>k!==here).map(([,[ic,t,sub,go,c]])=>`<button class="hallLink ${c}" onclick="${go}"><span class="hlIco" aria-hidden="true">${icon(ic)}</span><span><b>${t}</b><small>${sub}</small></span></button>`).join('')}</div>`
}
function charts(i=chartIndex){
 chartIndex=i
 const card=([title,subtitle,rule,,unit],k)=>{
  const rows=chartRows(k),[cup,mark]=chartLook[k]||['gold',''],max=unit==='%'?1:Math.max(...rows.map(r=>r.value))
  const list=rows.map(({id,value,n})=>{const rank=rows.findIndex(r=>r.value===value)+1
   return `<li data-place="${rank}"><i>${rank}</i><span><em lang="en">${bank[id].a[0]}</em><u class="bar"><s style="width:${100*value/max}%"></s></u></span><b>${chartValue(value,unit)}${unit==='%'?`<small>${state.progress.words[id].ok} von ${n}</small>`:''}</b></li>`}).join('')
  return `<details class="recCard chartCard${rows.length?' won':''}" style="--d:${k*40}ms"${k===i&&rows.length&&charts.opened?' open':''} ontoggle="if(this.open)chartIndex=${k}"><summary><span class="recIco">${recTrophy(rows.length?cup:'silver',mark)}</span><span class="recTxt"><b lang="en">${title}</b><span>${subtitle}</span></span><span class="recVal">${rows.length?`<small>Platz 1</small><b lang="en">${bank[rows[0].id].a[0]}</b>`:'<em>Noch leer</em>'}</span></summary>${rows.length?`<ol class="recList chartList">${list}</ol><p class="recNote">${rule}</p><button class="chartGo" onclick="chartPractice(${k})">${title==='My Nemesis'?'⚔️ Revanche gegen deine Erzfeinde':'Diese Liste üben'} ${icon('arrow')}</button>`:`<p class="recEmpty">${rule}</p>`}</details>`}
 const allRows=chartDefs.map((d,k)=>chartRows(k)),tops1=allRows.map(r=>r[0]?.id).filter(v=>v!=null),filled=tops1.length,tops=new Set(tops1).size,played=new Set(allRows.flat().map(r=>r.id)).size
 app.innerHTML=`${hallBack()}<div class="hall chartsV lootRoom">
 <section class="brainIntro"><small class="secKick">${icon('charts')}Deine Wörter</small><h1>Charts</h1>${chartTrophy()}<p>Deine Hits und Erzfeinde unter den Wörtern.</p><div class="lootCounts"><span><strong>${filled} / ${chartDefs.length}</strong>Charts</span><span><strong>${tops}</strong>Platz 1</span><span><strong>${played}</strong>Gelistet</span></div></section>
 ${hallLinks('charts')}
 <h2 class="playHead">Ranglisten<span>${chartDefs.length} Charts</span></h2>
 <div class="recGrid">${chartDefs.map(card).join('')}</div></div>`
}
function chartPractice(i){const ids=[...new Set(chartRows(i).map(r=>r.id))].filter(id=>bank[id]);if(!ids.length)return;state.game={mode:'classic',ids:shuffle(ids),topic:null,elapsed:0,name:chartDefs[i][0]==='My Nemesis'?'My Bad!':'Replay',j:0,combo:0,wrong:0,score:0};save();show(4)}

initProgress()
if(new URLSearchParams(location.search).get("look")==="miami")history.replaceState(null,"",location.pathname+location.hash) // 5.92: Miami-Look gibt es nicht mehr
applyTheme(state.theme)
show(0)
checkRelease()
checkLevelUp()
if(state.welcomed)showNews()
scheduleReminder()
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){scheduleReminder();applyTheme(state.theme);window.chuffletType?.()}})
if(!iphoneApp&&'serviceWorker' in navigator){
 navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{
  const el=document.getElementById('offline')
  if(el)el.textContent='Offline-Installation fehlgeschlagen.'
  notify('Offline-Installation fehlgeschlagen. Online weiterlernen ist möglich.')
 })
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='media-ready')statusCheck()})
 window.addEventListener('online',()=>{navigator.serviceWorker.controller?.postMessage('retry-media');checkRelease()})
 // Audio für offline erst nach dem Start laden, damit Bilder und Seite Vorrang haben
 addEventListener('load',()=>setTimeout(()=>navigator.serviceWorker.ready.then(r=>r.active?.postMessage('retry-media')),3000),{once:true})
}



// Use the same back action as the visible button, including game cleanup.
if(iphoneApp){
 let edge=null
 document.addEventListener('touchstart',e=>{
  const t=e.touches[0],back=app.querySelector('button.back')
  edge=e.touches.length===1&&t.clientX<24&&back?.getClientRects().length&&!e.target.closest('input,textarea,select,button,a,[role=dialog]')
   ?{x:t.clientX,y:t.clientY,back}:null
 },{passive:true})
 document.addEventListener('touchcancel',()=>{edge=null})
 document.addEventListener('touchend',e=>{
  const from=edge,t=e.changedTouches[0]
  edge=null
  if(from&&from.back.isConnected&&t.clientX-from.x>80&&Math.abs(t.clientY-from.y)<48)from.back.click()
 },{passive:true})
}
