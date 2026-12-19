const games={
 daily:['Daily Mix','Fünf Karten aus Fehlern, Wiederholungen und neuen Ausdrücken'],
 listen:['Eavesdrop','Hören und die Bedeutung erkennen'],
 flip:['Flipside','Vom Deutschen ins Englische'],
 talk:['Clapback','Eine passende Antwort im Dialog finden'],
 gap:['Plot Hole','Das fehlende Wort im Satz ergänzen'],
 rush:['Speedrun','60 Sekunden · jeder Treffer zählt'],
 spell:['Spell It Out','Die fehlenden Buchstaben eintippen'],
 death:['One Life','Gemischte Fragen bis zum ersten Fehler'],
 shirt:['Merch Drop','Vokabeln auf T-Shirts: Was steht da drauf?'],
 clock:['Witching Hour','Vokabeln, jede Stunde schwerer: um 7 Uhr leicht, um 23 Uhr am schwersten'],
 bonus:['One More Thing','Eine Bonusfrage'],classic:['Classic','Englisch → Deutsch'],mix:['Mix','Abwechslungsreiche Aufgaben']
}
const allCards=bank.map(x=>x.i)
const wordsOf=s=>Array.from(s.matchAll(/[A-Za-z]{3,}/g)).sort((a,b)=>b[0].length-a[0].length)
const replies=allCards.filter(id=>id>0&&bank[id-1].t===bank[id].t&&bank[id].a[2].startsWith(bank[id-1].a[0]+' — '+bank[id].a[0])&&bank[id-1].a[0].endsWith('?'))
// Only ask for a word belonging to this card, even in two-speaker examples.
const gapWords=bank.map(({a:[en,,example]})=>{
 const vocab=new Set(wordsOf(en).map(m=>m[0].toLowerCase()))
 const matches=wordsOf(example)
 return matches.find(m=>m[0].length>=4&&vocab.has(m[0].toLowerCase())&&matches.filter(x=>x[0].toLowerCase()===m[0].toLowerCase()).length===1)
})
const gapIds=allCards.filter(id=>gapWords[id])
const bestLabels={...Object.fromEntries(Object.entries(games).map(([k,v])=>[k,v[0]])),survival:'Survival',spin:'Quick Spin',review:'Replay',mistakes:'My Bad!',favorites:'Heart Eyes',broken:'Heartbreak Club'}
function bestKey(g){
 return g.mode&&g.mode!=='classic'?g.mode:({'Survival':'survival','Quick Spin':'spin','Replay':'review','My Bad!':'mistakes','Heart Eyes':'favorites','Heartbreak Club':'broken'})[g.name]||'classic'
}
const gapSet=new Set(gapIds)
const spellIds=allCards.filter(id=>wordsOf(bank[id].a[0])[0]?.[0].length>=4)
const spellSet=new Set(spellIds)
function personalPools(){
 const date=dayKey(),p=state.progress,w=p.words
 const seen=new Set([...state.learned,...state.errors,...Object.keys(w).map(Number)])
 return {
  fresh:allCards.filter(id=>!seen.has(id)),
  flash:[...new Set([7,14,30].flatMap(n=>Object.keys(p.days[shift(date,-n)]?.words||{}).map(Number)))].filter(i=>bank[i]),
  rusty:state.learned.filter(i=>!state.errors.includes(i)&&w[i]?.last<=shift(date,-14)),
  close:allCards.filter(i=>w[i]?.slow&&!state.errors.includes(i))
 }
}
function dailySet(){
 if(state.five?.day===dayKey()&&state.five.ids?.length===5&&state.five.ids.every(id=>bank[id]))return state.five
 const pool=personalPools()
 const ids=[...new Set([...shuffle(state.errors).slice(0,2),...shuffle(dueIds()).slice(0,1),...shuffle([...pool.rusty,...pool.flash]).slice(0,1),...shuffle(pool.close).slice(0,1),...shuffle(pool.fresh),...shuffle(allCards)])].slice(0,5)
 state.five={day:dayKey(),ids};save();return state.five
}
// Witching Hour: Stufe 1 um 7 Uhr, jede Stunde eine Stufe schwerer, Stufe 17 ab 23 Uhr und in der Nacht
function clockLevel(h=new Date().getHours()){return h>=7?h-6:17}
const clockNames=['Easy','Medium','Hard','Brutal','Endboss']
const clockName=l=>clockNames[l===17?4:Math.floor((l-1)/4)]
function clockKind(l,j){return l<=6?'classic':l<=9?'flip':l<=12?'gap':l<=14?['gap','fake','flip'][j%3]:l<=16?['spell','gap'][j%2]:'spell'}
const clockTask=l=>'Vokabeln · '+(l<=6?'Bedeutung wählen':l<=9?'ins Englische':l<=12?'Lücke im Satz':l<=14?'Lücke, Fake, Englisch':l<=16?'tippen und Lücken':'nur tippen')
const wordFreq=new Map(),toks=s=>s.toLowerCase().replace(/’/g,"'").match(/[a-z']+/g)||[]
for(const x of bank)for(const t of toks(x.a[0]+' '+x.a[2]))wordFreq.set(t,(wordFreq.get(t)||0)+1)
// Schwierigkeit: seltene Wörter zählen viel, Länge etwas
const hardness=bank.map(({a:[en]})=>{const w=toks(en);return w.reduce((n,t)=>n+(wordFreq.get(t)<4?3:wordFreq.get(t)<12?1.2:.2),0)+en.length/25})
// Nur Vokabeln: einzelne Wörter und kurze Ausdrücke, keine Sätze
const vocabIds=allCards.filter(i=>{const e=bank[i].a[0].trim();return !/[.?!,…]/.test(e)&&e.split(/\s+/).length<=3&&!/\b(I|I’m|I'm|me|my|you|your|you’re|we|our|he|she|they|it’s|that’s)\b/i.test(e)})
function clockIds(l){
 const pool=(l===17?vocabIds.filter(i=>spellSet.has(i)):vocabIds).map(i=>[hardness[i]+(l>=9&&state.errors.includes(i)?3:0)-(l<=4&&state.learned.includes(i)?2:0),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
 const w=Math.max(40,Math.round(pool.length*.2)),from=Math.round((l-1)/16*(pool.length-w))
 return shuffle(pool.slice(from,from+w)).slice(0,10)
}
function clockCard(){
 const l=clockLevel(),h=new Date().getHours(),b=state.pbs.clock
 const next=h>=7&&h<22?'Stufe '+(l+1)+' ab '+(h+1)+':00 Uhr':h===22?'Ab 23:00 Uhr Endboss':'Ab 7:00 Uhr wieder Stufe 1'
 return `<button class="arcade clockPlay" onclick="launch('clock')" aria-label="Witching Hour, Stufe ${l} von 17, ${clockName(l)}"><span class="tileIco">${pIcon('clock')}</span><span class="arcText"><b>Witching Hour</b><span>Stufe ${l} von 17 · ${clockName(l)} · ${clockTask(l)}</span><span class="clockBar" aria-hidden="true">${Array.from({length:17},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span></span><small>${next}${b?' · Best '+b.score+'/'+b.total:''}</small></button>`
}
// Playground-Icons (Strichgrafiken)
const playIcons={
 cap:'<path d="M4 15a8 8 0 0 1 16 0Z"/><path d="M4 15h17l-2 2H4Z"/>',
 listen:'<path d="M4 10v4h4l5 4V6L8 10H4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 flip:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
 talk:'<path d="M4 5h11v8H8l-4 3Z"/><path d="M15 9h5v8l-3-2h-6v-2"/>',
 gap:'<path d="M3 15h4M10 15h4M17 15h4"/><path d="M10 11h4" stroke-dasharray="1.5 2"/><path d="M12 5v3"/>',
 spell:'<path d="M4 18 9 6l5 12M6 14h6"/><path d="M16 18V9m0 0h3a2 2 0 0 1 0 4h-3"/>',
 shirt:'<path d="M9 4 4 6.5 2 11l3 1.6 2-1.2V20h10v-8.6l2 1.2 3-1.6-2-4.5L15 4q-1 2-3 2T9 4Z"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M4 4.5 6 3M20 4.5 18 3"/>',
 rush:'<circle cx="12" cy="13" r="7.5"/><path d="M12 13V9M10 3h4M18 6l1.5-1.5"/>',
 death:'<path d="M6 11a6 6 0 1 1 12 0v4h-2v3h-8v-3H6Z"/><circle cx="9.5" cy="11" r="1.4"/><circle cx="14.5" cy="11" r="1.4"/><path d="M11 18v-2M13 18v-2"/>',
 match:'<rect x="3" y="4" width="7" height="7" rx="2"/><rect x="14" y="13" width="7" height="7" rx="2"/><path d="M10 7.5h3a2 2 0 0 1 2 2V13"/>',
 scene:'<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/><path d="M2 20h20"/>',
 share:'<path d="M12 15V3m0 0-4 4m4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'
}
const pIcon=k=>'<svg class="pIcon" aria-hidden="true" viewBox="0 0 24 24">'+playIcons[k]+'</svg>'
// 5.82: Main Character ist nicht mehr im Playground (die Turniere decken Pub, Date und Büro ab), One Life ist ein Schalter im Speedrun
const practiceGames=['listen','spell','shirt'],challengeGames=['cap','rush']
const playCount=()=>1+2+cupKeys.length+challengeGames.length // 5.92: Spiele zum Üben entfernt
const tileColors={shirt:'#ffd1e6',listen:'#ffd6e0',flip:'#d4e8ff',talk:'#ddf7b5',gap:'#ffe7a8',spell:'#e3d9ff',scene:'#ffdcc8'}
// Spiel des Tages: wechselt täglich, doppelte XP
const featuredPool=['listen','spell','shirt']
function featuredGame(day=dayKey()){const n=Math.round(new Date(day+'T12:00:00')/864e5);return featuredPool[n%featuredPool.length]}
const extraPlay={scene:['scenes()','Main Character','Kleine Rollenspiele: Pub, Date, Büro, Gruppenchat'],cap:['capGame()','Cap or No Cap?','Echt oder gelogen? 20 Karten wischen']}
// Einstieg (19.12.2026): Neue Spieler sehen drei Kernspiele; alles öffnet sich nach 50 Antworten oder per Tipp.
const starterView=()=>!state.allGames&&(state.n||0)<50
function playground(){
 const daily=dailySet(),g=state.game
 const done=daily.score!=null?5:g?.mode==='daily'&&g.day===dayKey()?g.j+Number(g.pick!==undefined):0
 const tile=k=>`<button class="playTile gameCard${k===feat?' featured':''}" style="--tile:${tileColors[k]}" onclick="${extraPlay[k]?extraPlay[k][0]:`launch('${k}')`}"><span class="cover" aria-hidden="true"><span class="tileIco">${pIcon(k)}</span><i class="playBtn"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7Z"/></svg></i></span><b>${extraPlay[k]?extraPlay[k][1]:games[k][0]}</b>${k===feat?'<em class="xp2">2× XP</em>':''}<span>${extraPlay[k]?extraPlay[k][2]:games[k][1]}</span></button>`
 const best=k=>{if(k==='cap')return state.capBest?'Best '+state.capBest.score+'/20':'Noch kein Rekord';const b=state.pbs[k];return b?'Best '+b.score+(['rush','death'].includes(k)?'':'/'+b.total):'Noch kein Rekord'}
 const arcade=k=>k==='rush'?speedCard(best):`<button class="arcade" onclick="${extraPlay[k]?extraPlay[k][0]:`launch('${k}')`}"><span class="tileIco">${pIcon(k)}</span><span class="arcText"><b>${extraPlay[k]?extraPlay[k][1]:games[k][0]}</b>${k===feat?'<em class="xp2">2× XP</em>':''}<span>${extraPlay[k]?extraPlay[k][2]:games[k][1]}</span></span><small>${best(k)}</small></button>`
 const feat=featuredGame()
 app.innerHTML=`<div class="playground"><section class="playHero"><small class="secKick">${icon('game')}Spiele</small><h1>The Playground</h1>${padArt('playPad')}<p class="playStats">${playCount()} Spiele · ${Object.keys(state.pbs||{}).filter(k=>bestLabels[k]).length+(state.capBest?1:0)} Rekorde · ${done}/5 heute</p>
 <button class="dailyPlay" onclick="launch('daily')"><span><small>Daily Mix</small><b>${daily.score!=null?'Heute '+daily.score+'/5 geschafft':'Dein Mix für heute'}</b><span class="dots">${[0,1,2,3,4].map(i=>`<i class="${i<done?'on':''}"></i>`).join('')}</span></span><span class="playGo">${daily.score!=null?'Nochmal':'Los'} ${icon('arrow')}</span></button></section>
 ${starterView()?`<h2 class="playHead">Starte hier<span>3 Spiele</span></h2><p class="hint starterHint">Oben dein Daily Mix, dazu eine Show und ein Spiel auf Zeit. Nach ein paar Runden öffnet sich der ganze Playground.</p><div class="cupList">${cupCard('mog',1)}</div><div class="arcadeList">${speedCard(best)}</div><button class="starterAll" onclick="state.allGames=true;save();playground();scrollTo(0,0)">Alle ${playCount()} Spiele zeigen</button></div>`:`<h2 class="playHead">Turniere<span>${cupKeys.length+1} Turniere</span></h2>${cupCards()}${bossCard()}
 
 <h2 class="playHead">Challenges<span>${challengeGames.length+1} Spiele</span></h2><div class="arcadeList clockList">${clockCard()}</div><div class="arcadeList">${challengeGames.map(arcade).join('')}</div>
 </div>`}`
}
function speedCard(best){
 const k=state.oneLife?'death':'rush'
 return `<div class="speedBox"><button class="arcade" onclick="launch('${k}')"><span class="tileIco">${pIcon(k)}</span><span class="arcText"><b>Speedrun${state.oneLife?' · Ein Leben':''}</b><span>${state.oneLife?'Gemischte Fragen bis zum ersten Fehler':games.rush[1]}</span></span><small>${best(k)}</small></button>
 <label class="lifeSwitch"><input type="checkbox" class="switch" role="switch" ${state.oneLife?'checked':''} onchange="state.oneLife=this.checked;save();const y=scrollY;playground();scrollTo(0,y)"><span><b>Ein Leben</b> · endet beim ersten Fehler</span></label></div>`
}
// Main Character: kleine Rollenspiele
const sceneList=[
 {id:'pub',title:'Pub in London',sub:'Ein Abend im Local',flag:'🇬🇧',steps:[
  ['Barkeeper','Alright, mate? What can I get you?','Na, alles klar? Was darf’s sein?',['A pint of lager, cheers.','I’m knackered, innit.','Give us a bell later.'],'„Cheers“ heißt in Großbritannien auch einfach „danke“.'],
  ['Ein Fremder','Fancy a game of darts?','Lust auf eine Runde Darts?',['Go on then, I’m game.','That’s a rip-off.','Mind the gap.'],'„Go on then“ ist die typisch britische Art, Ja zu sagen.'],
  ['Dein Kumpel','This round’s on me.','Die Runde geht auf mich.',['You’re a legend, cheers!','I’m skint, so pay up.','Not my cup of tea.'],'„You’re a legend“ ist ein herzliches Dankeschön unter Freunden.'],
  ['Barkeeper','Last orders, lads!','Letzte Bestellung, Jungs!',['One for the road, then.','Is it brunch already?','Let’s circle back on that.'],'„One for the road“ ist das letzte Getränk vor dem Heimweg.']]},
 {id:'date',title:'Erstes Date in NYC',sub:'Dinner im East Village',flag:'🇺🇸',steps:[
  ['Dein Date','Hey! Sorry I’m late, the subway was a mess.','Sorry für die Verspätung, die U-Bahn war ein Chaos.',['No worries, I just got here.','Took you long enough, bro.','Bless your heart.'],'„No worries“ ist locker und freundlich, perfekt für den Anfang.'],
  ['Dein Date','So, what do you do for fun?','Und was machst du so in deiner Freizeit?',['I collect vinyl, it’s kind of my thing.','None of your business.','I’m low-key a wizard.'],'„It’s kind of my thing“ bedeutet „das ist so mein Ding“.'],
  ['Dein Date','This place is fire, right?','Der Laden ist mega, oder?',['No cap, the food is amazing.','It’s giving hospital cafeteria.','I’m skint, you’re paying.'],'„No cap“ heißt „ohne Witz, ehrlich“.'],
  ['Dein Date','Wanna do this again sometime?','Wollen wir das mal wiederholen?',['I’d love that. Text me!','Let me ask my mom.','New phone, who dis?'],'„Text me!“ ist die lockere Einladung, sich zu melden.']]},
 {id:'office',title:'Erster Tag im Büro',sub:'Meetings, Kaffee, Smalltalk',flag:'💼',steps:[
  ['Deine Chefin','Welcome aboard! Settling in okay?','Willkommen! Lebst du dich gut ein?',['Yeah, so far so good, thanks!','Ugh, Mondays, am I right?','Bet.'],'„So far so good“ heißt „bis jetzt läuft’s gut“.'],
  ['Ein Kollege','Can we circle back on this after lunch?','Können wir nach dem Mittag nochmal darauf zurückkommen?',['Sure, let’s touch base at two.','Lunch? I’m out till Thursday.','Hard pass.'],'„Touch base“ ist Bürosprache für „kurz abstimmen“.'],
  ['Deine Chefin','Could you take this off my plate?','Könntest du mir das abnehmen?',['Absolutely, I’ll get on it.','That’s above my pay grade, bro.','My plate is full, sorry not sorry.'],'„I’ll get on it“ heißt „ich kümmere mich sofort darum“.'],
  ['Ein Kollege','Drinks after work?','Auf einen Drink nach Feierabend?',['Count me in!','I’d rather die.','Let’s take this offline.'],'„Count me in“ heißt „ich bin dabei“.']]},
 {id:'chat',title:'Gruppenchat',sub:'Gen Z am Sonntagmorgen',flag:'💬',steps:[
  ['Mia','Guys, the party last night was lowkey insane.','Leute, die Party gestern war echt krass.',['Fr, it was a whole vibe.','Indeed, a most delightful soirée.','Cool beans, daddy-o.'],'„Fr“ steht für „for real“, „a whole vibe“ für richtig gute Stimmung.'],
  ['Leo','Did you see what Jake posted? 💀','Habt ihr gesehen, was Jake gepostet hat?',['I’m dead, he’s so cringe.','Gnarly, dude!','I shall have a look presently.'],'„I’m dead“ heißt „ich lach mich tot“.'],
  ['Mia','Are you coming to brunch tomorrow?','Kommst du morgen zum Brunch?',['Bet, I’ll be there.','Affirmative, I shall attend.','Totally tubular!'],'„Bet“ ist ein lockeres „Klar, abgemacht“.'],
  ['Leo','Ok but who’s paying? I’m broke af.','Okay, aber wer zahlt? Ich bin total pleite.',['Say less, I got you.','Not my problem, peasant.','Groovy, man.'],'„Say less, I got you“ heißt „kein Wort mehr, ich übernehm das“.']]}
]
let sceneRun=null
function scenes(){
 show(8)
 app.innerHTML=`<div class="playground"><button class="back" onclick="show(7)">${icon('back')} Playground</button><h1>Main Character</h1><p>Wähle die Antwort, die in der Situation wirklich passt.</p>
 <div class="arcadeList">${sceneList.map((s,i)=>`<button class="sceneCard" onclick="playScene(${i})"><span class="flag">${s.flag}</span><span class="arcText"><b>${s.title}</b><span>${s.sub}</span></span><small>${state.sceneBest?.[s.id]!=null?'Best '+state.sceneBest[s.id]+'/4':'4 Szenen'}</small></button>`).join('')}</div></div>`
}
function playScene(i){sceneRun={i,step:0,score:0,opts:null,picked:null};show(8);drawScene()}
function drawScene(){
 const r=sceneRun,s=sceneList[r.i],st=s.steps[r.step]
 r.opts??=shuffle([0,1,2])
 const answered=r.picked!=null
 app.innerHTML=`<div class="playground scene"><button class="back" onclick="scenes()">${icon('back')} Main Character</button>
 <div class="sceneTop"><span>${s.flag} ${s.title}</span><span>${r.step+1}/4</span></div>
 <div class="bubble them"><small>${st[0]}</small><b lang="en">${st[1]}</b><span>${st[2]}</span></div>
 ${answered?`<div class="bubble me ${r.picked===0?'good':'bad'}" lang="en">${st[3][r.picked]}</div><p class="sceneNote">${r.picked===0?'Passt perfekt! ':'Eher nicht. Besser wäre „'+st[3][0]+'“ – '}${st[4]}</p><button class="cta" onclick="nextScene()">${r.step<3?'Weiter':'Ergebnis'} ${icon('arrow')}</button>`
 :`<p class="sceneAsk">Was sagst du?</p>${r.opts.map(o=>`<button class="box choice" lang="en" onclick="answerScene(${o})">${st[3][o]}</button>`).join('')}`}
 </div>`
}
function answerScene(o){const r=sceneRun;if(r.picked!=null)return;r.picked=o;if(o===0)r.score++;if(typeof playAnswer==='function')playAnswer(o===0);drawScene();if(typeof gameFx==='function')gameFx('scene',o===0,document.querySelector('.scene .bubble.me'))}
function nextScene(){
 const r=sceneRun,s=sceneList[r.i]
 if(r.step<3){r.step++;r.picked=null;r.opts=null;return drawScene()}
 state.sceneBest??={};if(!(state.sceneBest[s.id]>=r.score))state.sceneBest[s.id]=r.score;save()
 app.innerHTML=`<div class="playground scene"><button class="back" onclick="scenes()">${icon('back')} Main Character</button><h1>${r.score===4?'Smooth operator!':r.score>=2?'Not bad at all!':'Awkward…'}</h1>
 <section class="box resultBox"><b>${r.score}/4</b><p>${s.flag} ${s.title}</p></section>
 <button class="cta" onclick="playScene(${r.i})">Nochmal ${icon('arrow')}</button> <button class="sample" onclick="scenes()">Andere Szene</button></div>`
}
const trainingModes={classic:'Englisch → Deutsch',flip:'Deutsch → Englisch',listen:'Listening',mix:'Mixed Mode'}
function chooseCategory(t){
 if(state.game?.topic===t){show(4);return}
 start(t,state.trainingMode)
}
function applyTrainingMode(g,mode){
 g.mode=mode
 delete g.opts
 delete g.decoy
 delete g.textOnly
}
function setTrainingMode(mode){
 if(!Object.hasOwn(trainingModes,mode))return
 state.trainingMode=mode
 const g=state.game
 if(g?.topic!=null&&g.pick===undefined&&g.mode!==mode){
  stopSpeech()
  applyTrainingMode(g,mode)
  if(page===4)quiz()
 }
 save()
 document.querySelectorAll?.('.trainingModes button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
 if(page===4)notify(g.pick===undefined?trainingModes[mode]:'Ab der nächsten Frage · '+trainingModes[mode])
}
function modeSwitcher(){
 return `<label class="modeSwitch" title="Trainingsmodus · ${trainingModes[state.trainingMode]}">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h15l-4-4M20 17H5l4 4"/></svg>
 <select aria-label="Trainingsmodus für alle Kategorien" onchange="setTrainingMode(this.value)">${Object.entries(trainingModes).map(([k,label])=>`<option value="${k}" ${k===state.trainingMode?'selected':''}>${label}</option>`).join('')}</select></label>`
}
function launch(k){
 if(k==='daily'&&state.game?.mode===k&&state.game.day===dayKey()&&!(state.game.j===4&&state.game.pick!==undefined))return show(4)
 const pool={talk:replies,gap:gapIds,spell:spellIds}[k]||allCards
 if(!pool.length)return notify('Noch keine passenden Karten. '+games[k][1])
 const lvl=k==='clock'?clockLevel():0
 const ids=k==='shirt'?shuffle(vocabIds).slice(0,10):k==='clock'?clockIds(lvl):k==='daily'?[...dailySet().ids]:shuffle(pool).slice(0,k==='bonus'?1:k==='death'||k==='rush'?pool.length:10)
 state.game={mode:k,name:games[k][0]+(lvl?' · Stufe '+lvl:''),...(lvl?{lvl}:{}),ids,j:0,combo:0,wrong:0,score:0,elapsed:0,day:dayKey()}
 if(k==='rush')state.game.deadline=Date.now()+60000
 save();show(4)
}
function kind(g,id){
 if(g.mode==='gap'&&!gapSet.has(id))return 'classic'
 if(g.mode==='shirt')return 'shirt'
 if(g.mode==='clock'){const k=clockKind(g.lvl,g.j);return k==='gap'&&!gapSet.has(id)||k==='spell'&&!spellSet.has(id)?'flip':k}
 if(['daily','mix','bonus','death'].includes(g.mode)){
  const k=['flip','gap','classic','fake','spell'][g.mode==='bonus'?id%5:g.j%5]
  if(k==='gap'&&!gapSet.has(id)||k==='spell'&&!spellSet.has(id))return 'classic'
  return k
 }
 return g.mode==='rush'?'classic':g.mode||'classic'
}
function target(id,spell=false){
 const text=bank[id].a[spell?0:2],m=(!spell&&gapWords[id])||wordsOf(text)[0],word=m[0]
 const missing=spell?word.slice(1,-1):word
 return {text:text.slice(0,m.index)+(spell?word[0]+'·'.repeat(missing.length)+word.at(-1):'____')+text.slice(m.index+word.length),missing}
}
function prepare(g,id,k){
 const seen=new Set(),opts=[id],lv=g.mode==='clock'?(g.lvl<=3?0:g.lvl>=10?2:1):state.level
 const label=i=>k==='gap'?target(i).missing.toLowerCase():bank[i].a[k==='talk'||k==='flip'?0:1].trim().toLowerCase()
 seen.add(label(id))
 const pool=k==='talk'?replies:k==='gap'?gapIds:decks[bank[id].t]
 // Harte Distraktoren: ähnliche Form (Frage, Artikel, Ausruf), ähnliche Länge, gemeinsame Wörter
 const raw=i=>bank[i].a[k==='flip'?0:1].trim(),words=s=>new Set(s.toLowerCase().match(/[\p{L}’']{4,}/gu)||[])
 const form=s=>[/\?$/.test(s),/^(ein|eine|einen|einem|einer|der|die|das|a|an|the)\b/i.test(s),/!$/.test(s)]
 const ref=raw(id),refForm=form(ref),refWords=words(ref)
 const score=i=>{const s=raw(i),f=form(s);let n=(f[0]===refForm[0]?3:0)+(f[1]===refForm[1]?2:0)+(f[2]===refForm[2]?1:0)-Math.abs(s.length-ref.length)/10;for(const w of words(s))if(refWords.has(w))n+=1.5;return n+Math.random()*(lv===2?.3:1.5)}
 const ordered=k==='talk'||k==='gap'||lv===0?shuffle(pool):pool.map(i=>[score(i),i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])
 for(const i of ordered){
  if(opts.some(o=>sameObject(o,i))||seen.has(label(i))||bank[i].a[0]===bank[id].a[0]||bank[i].a[1]===bank[id].a[1])continue
  if(k==='talk'&&bank[i].t===bank[id].t)continue
  seen.add(label(i));opts.push(i);if(opts.length===3)break
 }
 if(k==='fake')g.decoy=shuffle(decks[bank[id].t]).find(i=>!opts.includes(i)&&opts.every(o=>!sameObject(o,i)&&bank[o].a[1]!==bank[i].a[1]))
 g.opts=shuffle(opts);save()
}
function exerciseBody(g,id,k){
 const [en,de]=bank[id].a
 const box=(label,text,below='')=>qCard(id,label,`<h1 lang="${['talk','gap','spell'].includes(k)?'en':'de'}">${text}</h1>${below}`)
 const choices=(fn,lang="de")=>g.opts.map(i=>`<button class="box choice" lang="${lang}" onclick="pick(${i})">${fn(i)}</button>`).join('')
 const german=()=>choices(i=>bank[i].a[1]),english=()=>choices(i=>bank[i].a[0],'en')
 if(k==='listen')return qCard(id,'Eavesdrop · Hör genau hin','<button class="qListen" onclick="speak('+id+')">'+icon('sound')+' Anhören</button><button class="textAction" onclick="textFallback()">Kein Ton? Als Text üben</button>','qListenCard')+german()
 if(k==='shirt')return qCard(id,'Was steht auf dem Shirt?',teeShirt(id),'shirtBox')+german()
 if(k==='flip')return box('Wie heißt das auf Englisch?',de)+english()
 if(k==='talk')return qCard(id,'Wie antwortest du?',`<div class="chatLine"><span class="chatAvatar" aria-hidden="true">💬</span><div class="bubble them" lang="en"><span class="typing" aria-hidden="true"><i></i><i></i><i></i></span><h1 class="msg">${bank[id-1].a[0]}</h1></div></div><button class="textAction" onclick="speak(${id-1})">Nachricht anhören</button>`,'chatBox')+`<div class="replies">`+g.opts.map(i=>`<button class="box choice reply" lang="en" onclick="pick(${i})">${bank[i].a[0]}</button>`).join('')+'</div>'
 if(k==='gap')return box('Welches Wort fehlt?',target(id).text,'<p>'+de+'</p>')+choices(i=>target(i).missing.toLowerCase(),'en')
 if(k==='fake')return box('Spot the Fake','Welches Paar ist falsch?')+choices(i=>bank[i].a[0]+'<span class="pairDe">'+bank[i===id?g.decoy:i].a[1]+'</span>')
 if(k==='spell')return box('Ergänze die Buchstaben',target(id,true).text,'<p>'+de+'</p>')+`<form class="spellForm" onsubmit="checkSpell(this);return false"><input name="letters" aria-label="Fehlende Buchstaben" placeholder="Fehlende Buchstaben" required maxlength="70" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="cta full">Prüfen</button></form>`
 return entry(id,false,!state.exampleFirst)+'<small>Was bedeutet das?</small>'+german()
}
// Merch Drop: die Vokabel als Aufdruck auf einem T-Shirt am Kleiderbügel
const teeColors=[['#fbfbf8','#17171c','#dcdcd6'],['#232329','#f6f6f2','#121216'],['#ffc9df','#5c1438','#eba5c4'],['#c9e1fb','#0b3a75','#9fc3ec'],['#dff5a0','#2c3d05','#bcdb6c'],['#ffe3a0','#5a3c00','#eec46a'],['#ddd2fb','#3a1f7a','#bba9ee']]
const teeBody='M118 46C126 70 174 70 182 46L230 63C250 72 265 90 278 112L250 138C240 134 230 128 224 125C226 170 227 226 226 280C190 289 110 289 74 280C73 226 74 170 76 125C70 128 60 134 50 138L22 112C35 90 50 72 70 63Z'
function teeShirt(id){
 const en=bank[id].a[0],[fill,ink,shade]=teeColors[id%teeColors.length],n=en.length,w=Math.max(...en.split(/\s+/).map(x=>x.length))
 const size=Math.min(n<=7?1.7:n<=11?1.35:n<=16?1.1:n<=22?.95:.8,w<=5?1.7:w<=7?1.35:w<=9?1.1:w<=11?.9:.75)+'rem'
 const v='viewBox="0 0 300 300" aria-hidden="true"'
 const back=`<svg class="teeBack" ${v}><path d="${teeBody}" fill="${shade}"/><path d="M118 46Q150 82 182 46Z" fill="#000" opacity=".28"/><rect x="141" y="51" width="18" height="9" rx="1.5" fill="#fff" opacity=".9"/><path d="M116 46Q150 60 184 46" fill="none" stroke="${fill}" stroke-width="8" stroke-linecap="round"/><path d="M116 46Q150 60 184 46" fill="none" stroke="${shade}" stroke-width="7" stroke-dasharray="1 2.6" opacity=".7"/></svg>`
 const rail=`<svg class="teeRail" ${v}><defs><linearGradient id="teeRailG" x1="0" y1="3" x2="0" y2="11" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f4f5f7"/><stop offset=".55" stop-color="#b9bec5"/><stop offset="1" stop-color="#80868e"/></linearGradient></defs><rect x="-10" y="3" width="320" height="8" rx="4" fill="url(#teeRailG)"/></svg>`
 const hanger=`<svg class="teeHanger" ${v}><defs><linearGradient id="teeWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a46c"/><stop offset=".5" stop-color="#b47a43"/><stop offset="1" stop-color="#7d4f25"/></linearGradient><linearGradient id="teeChrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d939b"/><stop offset=".45" stop-color="#f4f5f7"/><stop offset="1" stop-color="#7c828a"/></linearGradient></defs><path d="M150 50V30C150 24 160 22 160 13A10 10 0 1 0 140 13" fill="none" stroke="url(#teeChrome)" stroke-width="4.5" stroke-linecap="round"/><path d="M58 76Q150 34 242 76Q246 80 242 85Q150 46 58 85Q54 80 58 76Z" fill="url(#teeWood)"/><path d="M64 77Q150 40 236 77" fill="none" stroke="#fff" stroke-width="1.5" opacity=".35"/><rect x="144" y="46" width="12" height="8" rx="2" fill="url(#teeChrome)"/></svg>`
 const front=`<svg class="teeFace" ${v}><defs><linearGradient id="teeSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient><linearGradient id="teeLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient><filter id="teeKnit" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .1 0"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="teeSoft"><feGaussianBlur stdDeviation="2.4"/></filter><clipPath id="teeClip"><path d="${teeBody}"/></clipPath></defs><path d="${teeBody}" fill="${fill}"/><g clip-path="url(#teeClip)"><path d="${teeBody}" fill="url(#teeSide)"/><path d="${teeBody}" fill="url(#teeLight)"/><path d="${teeBody}" filter="url(#teeKnit)"/><g fill="none" stroke="#000" stroke-linecap="round" filter="url(#teeSoft)" opacity=".09"><path d="M80 130C96 142 106 156 110 176" stroke-width="5"/><path d="M220 130C204 142 194 156 190 176" stroke-width="5"/><path d="M98 200C108 232 104 258 112 286" stroke-width="5"/><path d="M204 214C196 240 200 262 194 286" stroke-width="4"/><path d="M60 72C70 84 74 100 76 124" stroke-width="5"/><path d="M240 72C230 84 226 100 224 124" stroke-width="5"/></g><g fill="none" stroke="#fff" stroke-linecap="round" filter="url(#teeSoft)" opacity=".28"><path d="M122 92C140 100 160 100 178 92" stroke-width="6"/><path d="M146 214C150 240 146 262 152 284" stroke-width="4" opacity=".6"/></g></g><g fill="none" stroke="${shade}" stroke-width="1.6" stroke-dasharray="3 2.4" stroke-linecap="round"><path d="M80 271C110 279 190 279 220 271"/><path d="M56 130 29 106"/><path d="M244 130 271 106"/></g><path d="M70 64C78 88 79 106 77 124M230 64C222 88 221 106 223 124" fill="none" stroke="${shade}" stroke-width="1.6"/><path d="M118 46C126 70 174 70 182 46" fill="none" stroke="${fill}" stroke-width="9" stroke-linecap="round"/><path d="M118 46C126 70 174 70 182 46" fill="none" stroke="${shade}" stroke-width="8" stroke-dasharray="1 2.6"/><path d="M114 47C123 76 177 76 186 47" fill="none" stroke="${shade}" stroke-width="1.4" stroke-dasharray="3 2.4"/><path d="${teeBody}" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="1.6" stroke-linejoin="round"/><path d="M36 116 30 150" stroke="#8a8f98" stroke-width="1.2"/><g transform="rotate(8 30 166)"><rect x="18" y="148" width="24" height="36" rx="4" fill="#17171c"/><circle cx="30" cy="154" r="2.4" fill="#fff"/><path d="M23 165H37M23 171H33" stroke="#d7ff5a" stroke-width="2.6" stroke-linecap="round"/></g></svg>`
 return `<div class="teeWrap" style="--teeInk:${ink}">${back}${rail}${hanger}<div class="teeFront">${front}<b class="teePrint${fill==='#232329'?' dark':''}" lang="en" style="font-size:${size}">${en}</b></div></div>`
}
function fitTee(){
 const e=document.querySelector?.('.teePrint');if(!e)return
 let f=parseFloat(e.style.fontSize)
 while(f>.5&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)){f-=.05;e.style.fontSize=f.toFixed(2)+'rem'}
}
function checkSpell(form){
 const g=state.game,id=g.ids[g.j]
 const v=form.elements.letters.value.trim().toLowerCase()
 if(!v)return
 pick([target(id,true).missing,bank[id].a[0],wordsOf(bank[id].a[0])[0][0]].some(w=>w.toLowerCase()===v)?id:g.opts.find(i=>i!==id))
}
function textFallback(){state.game.textOnly=true;stopSpeech();save();quiz()}
function xpNote(g){
 const gain=g.gain||10,c=typeof comboMult==='function'?comboMult(g.combo):1,feat=g.mode===featuredGame(g.day||dayKey())
 return (g.wasError?'Revenge! 👋 ':'Richtig! ')+'+'+gain+' XP'+(c>1?' · Combo ×'+String(c).replace('.',','):'')+(feat?' · 2× Spiel des Tages':'')+(g.mode==='clock'&&g.lvl>8?' · ×'+(g.lvl===17?2:'1,5')+' Stufe '+g.lvl:'')
}
function exerciseFeedback(g,id,k){
 const [en,de]=bank[id].a
 const right=g.pick===id
 let answer=de
 if(k==='gap')answer=target(id).missing+' · '+de
 if(k==='spell')answer=target(id,true).missing+' · '+de
 if(k==='talk')answer=bank[id-1].a[1]+' — '+de
 if(k==='fake'||k==='flip')answer=en+' → '+de
 return entry(id,false)+'<div id="jump"></div><p class="result" role="status">'+(right?xpNote(g)+' · ':'Lösung · ')+answer+'</p>'+(typeof hintLine==='function'?hintLine(id):'')
}
let rushTimer
function tickRush(){
 clearInterval(rushTimer)
 const g=state.game
 if(page!==4||!g?.deadline)return
 const left=Math.ceil((g.deadline-Date.now())/1000)
 if(left<=0)return finishPlay(g)
 const timerEl=document.getElementById('rushTime')
 if(timerEl){timerEl.textContent=left+' s · '+g.score+' richtig';timerEl.classList.toggle('hurry',left<=10)}
 ghostTick(g)
 rushTimer=setTimeout(tickRush,250)
}
function roundGrade(g,n){
 const timed=g.deadline||['death','survival'].includes(bestKey(g))||g.name==='Survival'
 if(timed)return g.score>=30?['Unhinged','Völlig losgelöst.']:g.score>=15?['On Fire','Läuft bei dir.']:g.score>=5?['Warmed Up','Da geht noch mehr.']:['Speedrun Fail','Nächstes Mal schneller.']
 const r=n?g.score/n:0
 return r===1?['Flawless','Fehlerfrei. Respekt.']:r>=.8?['Solid','Stark gespielt.']:r>=.5?['Mid','Geht so. Noch eine?']:['Down Bad','Da geht noch was.']
}
function againAction(g){
 const k=bestKey(g)
 if(k==='daily'||k==='bonus')return ['start(mix)','Quick Spin starten']
 if(g.topic!=null&&decks[g.topic])return ['chooseCategory('+g.topic+')','Noch eine Runde']
 if(g.mode&&g.mode!=='classic'&&games[g.mode])return ["launch('"+g.mode+"')",'Noch eine Runde']
 const by={'Survival':'start(-1)','Quick Spin':'start(mix)','Heart Eyes':'start(favorites)','Heartbreak Club':'start(broken)','Replay':'review()'}
 if(g.name==='My Bad!'&&state.errors.length)return ['start(errors)','Noch eine Runde']
 return [by[g.name]||'start(mix)',by[g.name]?'Noch eine Runde':'Quick Spin starten']
}
// Belohnungskarte nach der Runde: ab 5 beantworteten Fragen, höchstens 5 pro Tag, sofort gutgeschrieben
function rollChest(g,n){
 const key=bestKey(g),today=dayKey()
 if(n<5||key==='bonus')return null
 if(state.chests?.day!==today)state.chests={day:today,n:0}
 if(state.chests.n>=5)return null
 state.chests.n++
 const r=Math.random(),p=state.progress
 let prize
 if(r<.08&&(p.freezes||0)<2){p.freezes=(p.freezes||0)+1;prize=['🧊','Streak-Freeze','Rettet deine Serie an einem freien Tag.']}
 else if(r<.18&&state.passUsed){state.passUsed=false;prize=['🎟️','Extra-Joker','Dein Hard Pass ist wieder bereit.']}
 else{const xp=r<.25?50:r<.45?30:r<.7?20:10;state.bonusXp=(state.bonusXp||0)+xp;prize=['✦','+'+xp+' XP',xp>=50?'Jackpot!':xp>=30?'Nice one.':'Jedes XP zählt.']}
 save();return prize
}
function openChest(b){
 if(b.classList.contains('open'))return
 b.classList.add('open');b.setAttribute('aria-pressed','true')
 try{answerFeedback(true)}catch{}
 points.innerHTML=pointsLabel();checkLevelUp()
}
let lastShare=''
function shareRound(){
 const text=lastShare
 if(!text)return
 const Share=globalThis.Capacitor?.Plugins?.Share
 const copy=()=>(navigator.clipboard?.writeText(text)||Promise.reject()).then(()=>notify('Ergebnis kopiert'),()=>notify('Teilen ist hier nicht möglich'))
 if(iphoneApp&&Share)return Share.share({text}).catch(e=>{if(!/cancel/i.test(String(e?.message||e)))copy()})
 if(navigator.share)return navigator.share({text}).catch(e=>{if(e?.name!=='AbortError')copy()})
 copy()
}
function finishPlay(g){
 clearTimeout(rushTimer);stopSpeech();started=0;if(typeof stopAutoNext==='function')stopAutoNext()
 const n=Math.min(g.ids.length,g.j+Number(g.pick!==undefined))-(g.skipped||0),key=bestKey(g)
 const pb=state.pbs[key]&&{...state.pbs[key]}
 const best=recordBest(g,n)
 state.game=null;save();window.scrollTo(0,0)
 const timed=g.deadline||['death','survival'].includes(key)
 const [grade,line]=roundGrade(g,n),[again,againLabel]=againAction(g)
 const marks=(g.marks||'').slice(0,20)
 const grid=marks&&!timed?[...marks].map(c=>c==='1'?'🟩':c==='0'?'🟥':'⬜').join(''):''
 const xp=g.xp??g.score*10,chest=rollChest(g,n)
 lastShare=n?`Chufflet · ${g.name}\n${grid?grid+'\n':''}${g.score}${timed?' richtig':' / '+n} · ${grade}\n${appUrl}`:''
 const near=!best&&timed&&pb&&pb.score>g.score&&pb.score-g.score<=3?`<p class="nearBest">Nur ${pb.score-g.score} bis zu deinem Rekord (${pb.score})!</p>`:''
 app.innerHTML=`<section class="box roundEnd"><small>${g.name}</small>
 <p class="grade" lang="en">${n?grade:'Runde beendet'}</p>${n?`<p class="gradeLine">${line}</p>`:''}
 <h1>${n?g.score+(timed?' richtig':' / '+n+' richtig'):''}</h1>
 ${grid?`<p class="markGrid" role="img" aria-label="${g.score} richtig, ${n-g.score} falsch">${grid}</p>`:''}
 <p class="xpLine">+${xp} XP${xp>g.score*10?' <span class="comboBonus">inkl. Combo-Bonus</span>':''}${best?' <span class="personalBest">★ Persönlicher Rekord</span>':''}</p>${near}
 ${g.skipped?'<p>Hard Pass · '+g.skipped+' übersprungen</p>':''}
 ${chest?`<button class="chest" onclick="openChest(this)" aria-label="Belohnung aufdecken"><span class="chestBack"><b>🎁</b><span>Tippe für deine Belohnung</span></span><span class="chestFront" role="status"><b>${chest[0]}</b><strong>${chest[1]}</strong><span>${chest[2]}</span></span></button>`:''}
 <button class="cta full againBtn" onclick="${again}">${againLabel} ${icon('arrow')}</button>
 ${g.score<n&&state.errors.length?'<button class="box choice" onclick="start(errors)">Fehler üben · Revenge Round</button>':''}
 ${key!=='bonus'?'<button class="box choice" onclick="launch(\'bonus\')">One More Thing · Bonusfrage</button>':''}
 <div class="endLinks">${lastShare?'<button class="textAction" onclick="shareRound()">Ergebnis teilen</button>':''}<button class="textAction" onclick="show(0)">Zur Startseite</button><button class="textAction" onclick="show(7)">Playground</button></div></section>`
 if(typeof fxRun==='function'&&n&&g.score===n&&!timed)setTimeout(()=>fxRun('goal','Flawless!'),250)
}

function recordBest(g,n){
 const key=bestKey(g)
 const timed=['rush','death','survival'].includes(key)
 const pb=state.pbs[key]
 const best=(timed||!g.skipped)&&g.score>0&&key!=='bonus'&&(!pb||(timed?g.score>pb.score:g.score*pb.total>pb.score*n||g.score*pb.total===pb.score*n&&n>pb.total))
 if(best){state.pbs[key]={score:g.score,total:n,day:dayKey()};g.newBest=true}
 if(key==='daily'&&g.day===state.five?.day)state.five.score=Math.max(state.five.score||0,g.score)
 return g.newBest===true
}

// Wischspiel Cap or No Cap?: echt oder falsch übersetzt
let swipeGame=null
function fakeDe(id){const t=bank[id].t,pool=decks[t].filter(x=>x!==id&&bank[x].a[1]!==bank[id].a[1]);return pool.length?pool[Math.floor(Math.random()*pool.length)]:id}
function capGame(){
 show(8)
 const ids=shuffle(allCards.filter(id=>bank[id].a[0].length<=60&&bank[id].a[1].length<=70)).slice(0,20)
 swipeGame={kind:'cap',ids,j:0,score:0,combo:0,best:0,miss:[],de:ids.map(id=>Math.random()<.5?id:fakeDe(id))}
 drawSwipe()
}
function drawSwipe(){
 const s=swipeGame,n=s.ids.length
 if(s.j>=n)return finishSwipe()
 const id=s.ids[s.j],[en]=bank[id].a
 const [l,r]=[['🧢','Cap'],['✅','No Cap']]
 app.innerHTML=`<div class="playground swipeGame"><button class="back" onclick="show(7)">${icon('back')} Playground</button><h1 lang="en">Cap or No Cap?</h1>
 <p>Stimmt die Übersetzung? Nach rechts wischen: echt. Nach links: gelogen.</p>
 <div class="swHead"><span>${s.j+1} / ${n}</span><span>${s.score+' richtig'+(s.combo>=3?' · 🔥 '+s.combo:'')}</span></div>
 <div class="swStack"><div class="swCard lexSw" id="swCard" style="--q-tone:${qTone(bank[id].t)}"><em class="swTag left" aria-hidden="true">${l[0]} ${l[1]}</em><em class="swTag right" aria-hidden="true">${r[1]} ${r[0]}</em><b lang="en">${en}</b><span class="swDe">${bank[s.de[s.j]].a[1]}</span></div></div>
 <div class="swButtons"><button class="swBtn no" onclick="swipeDecide(false)">${l[0]} ${l[1]}</button><button class="swBtn yes" onclick="swipeDecide(true)">${r[1]} ${r[0]}</button></div>
 <p class="swResult" role="status" id="swResult"></p></div>`
 dragCard(document.getElementById('swCard'))
}
function dragCard(el){
 if(!el)return
 let x0=null,dx=0
 el.addEventListener('pointerdown',e=>{if(swipeGame?.busy)return;x0=e.clientX;dx=0;try{el.setPointerCapture(e.pointerId)}catch{};el.style.transition='none'})
 el.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;el.style.setProperty('--l',Math.min(1,Math.max(0,-dx/90)));el.style.setProperty('--r',Math.min(1,Math.max(0,dx/90)))})
 const end=()=>{if(x0==null)return;x0=null;el.style.transition='';if(Math.abs(dx)>90)swipeDecide(dx>0);else{el.style.transform='';el.style.setProperty('--l',0);el.style.setProperty('--r',0)}}
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)
}
function swipeDecide(yes){
 const s=swipeGame
 if(!s||s.busy||s.j>=s.ids.length||page!==8)return
 s.busy=true
 const el=document.getElementById('swCard'),res=document.getElementById('swResult'),id=s.ids[s.j],[en,de]=bank[id].a
 const real=s.de[s.j]===id,ok=yes===real
 if(ok){s.score++;s.combo++;s.best=Math.max(s.best,s.combo);state.bonusXp=(state.bonusXp||0)+5}else{s.combo=0;s.miss.push(id)}
 if(res)res.innerHTML=ok?(real?'No Cap! Stimmt. +5 XP':'Cap erkannt! +5 XP'):`Leider falsch · <b lang="en">${en}</b> = ${de}`
 try{playAnswer(ok)}catch{}
 try{answerFeedback(ok)}catch{}
 save();points.innerHTML=pointsLabel()
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(typeof gameFx==='function')gameFx('cap',ok,document.querySelector('.swStack'))
 if(el){el.classList.add(ok?'okFlash':'badFlash');if(!still){el.style.transition='transform .35s ease-in';el.style.transform=`translateX(${yes?'':'-'}130vw) rotate(${yes?24:-24}deg)`}}
 setTimeout(()=>{if(swipeGame!==s||page!==8)return;s.j++;s.busy=false;drawSwipe()},ok?(still?450:900):1600)
}
function finishSwipe(){
 const s=swipeGame,n=s.ids.length
 let rec=false
 if(s.score&&(!state.capBest||s.score>state.capBest.score)){state.capBest={score:s.score,day:dayKey()};rec=true;save()}
 const [grade,line]=s.score===n?['Flawless','Kein Cap entgeht dir.']:s.score>=16?['Solid','Lügen-Detektor an.']:s.score>=11?['Mid','Halb erkannt, halb reingefallen.']:['Down Bad','Da hat dich jemand gecappt.']
 app.innerHTML=`<div class="playground swipeGame"><button class="back" onclick="show(7)">${icon('back')} Playground</button>
 <section class="box roundEnd"><small lang="en">Cap or No Cap?</small><p class="grade" lang="en">${grade}</p><p class="gradeLine">${line}</p>
 <h1>${s.score} / ${n} richtig</h1>
 <p class="xpLine">+${s.score*5} XP${rec?' <span class="personalBest">★ Persönlicher Rekord</span>':' · Rekord '+(state.capBest?.score||0)+'/'+n}</p>
 <button class="cta full againBtn" onclick="capGame()">Noch eine Runde ${icon('arrow')}</button>
 ${s.miss.length?`<div class="playList">${s.miss.map(id=>`<p class="pairRow"><b lang="en">${bank[id].a[0]}</b><span class="pairDe">${bank[id].a[1]}</span></p>`).join('')}</div>`:''}
 <div class="endLinks"><button class="textAction" onclick="show(7)">Playground</button><button class="textAction" onclick="show(0)">Zur Startseite</button></div></section></div>`
 if(s.score===n&&typeof fxRun==='function')setTimeout(()=>fxRun('goal','Flawless!'),250)
 if(typeof checkLevelUp==='function')checkLevelUp()
}

// Final Boss: einmal pro Woche ein Boss mit 20 Lebenspunkten, du hast 3 Herzen
const bosses=[
 ['🫖','Lady Tea','Queen des Smalltalks','Oh dear, is that all?','Bloody hell, that hurt!'],
 ['🧢','Big Cap','Lügt, sobald er den Mund aufmacht','Cap! Total cap!','No cap, that stung.'],
 ['🤳','Influenza','3 Millionen Follower, null Plan','Unfollowed. Next!','Ugh, you’re giving main character.'],
 ['💼','Mr. Synergy','Hat noch nie ein Meeting verpasst','Let’s take that offline.','That’s… actually a win-win.'],
 ['🛹','Rad Rick','Seit 1987 auf dem Board','Bogus, dude!','Whoa, gnarly hit!'],
 ['👻','Ghostie','Antwortet nie zurück','Left on read.','Okay, I felt that one.'],
 ['🦖','The Unc','Kennt jeden Slang von 2009','Back in my day…','Fine, you’re fluent.']]
const bossHp=20,bossHearts=3
function weekKey(day=dayKey()){const d=new Date(day+'T12:00:00');return shift(day,-((d.getDay()+6)%7))}
function weekBoss(w=weekKey()){return bosses[Math.round(new Date(w+'T12:00:00')/6048e5)%bosses.length]}
function bossState(){const w=weekKey();if(state.boss?.week!==w)state.boss={week:w,won:false,tries:0,best:0,wins:state.boss?.wins||0};return state.boss}
function bossPool(){
 const p=state.progress.words,hard=Object.keys(p).map(Number).filter(id=>bank[id]&&p[id].miss>0).sort((a,b)=>p[b].miss-p[a].miss)
 const ids=[...new Set([...hard,...state.errors,...state.broken].filter(id=>bank[id]))].slice(0,15)
 for(const id of shuffle(allCards)){if(ids.length>=30)break;if(!ids.includes(id))ids.push(id)}
 return shuffle(ids).filter(id=>bank[id].a[0].length<=70)
}
function bossOptions(id){
 const t=bank[id].t,de=bank[id].a[1],seen=new Set([de]),opts=[id]
 for(const x of shuffle(decks[t].concat(shuffle(allCards).slice(0,30)))){if(opts.length===4)break;const d=bank[x].a[1];if(!seen.has(d)){seen.add(d);opts.push(x)}}
 return shuffle(opts)
}
let boss=null
function bossFight(){
 show(8)
 const b=bossState(),ids=bossPool()
 b.tries++;save()
 boss={ids,j:0,hp:bossHp,hearts:bossHearts,combo:0,hits:0,dmg:0,busy:false,who:weekBoss(),opts:bossOptions(ids[0]),line:''}
 drawBoss()
}
function drawBoss(){
 const f=boss,[face,name,sub]=f.who
 if(f.hp<=0||f.hearts<=0||f.j>=f.ids.length)return finishBoss()
 const id=f.ids[f.j]
 app.innerHTML=`<div class="playground bossFight"><button class="back" onclick="show(7)">${icon('back')} Playground</button>
 <section class="bossArena"><span class="bossFace" id="bossFace" aria-hidden="true">${face}</span><div class="bossInfo"><small>Boss der Woche</small><b lang="en">${name}</b><span>${sub}</span>
 <span class="bossHp" role="img" aria-label="Boss ${f.hp} von ${bossHp} Lebenspunkten"><i style="--hp:${f.hp/bossHp*100}%"></i></span><span class="bossHpText">${f.hp} / ${bossHp} HP</span></div>
 ${f.line?`<p class="bossTaunt" lang="en">„${f.line}“</p>`:''}</section>
 <div class="bossHead"><span aria-label="${f.hearts} von ${bossHearts} Herzen">${'❤️'.repeat(f.hearts)}<span class="lost">${'🖤'.repeat(bossHearts-f.hearts)}</span></span><span>${f.combo>=3?'🔥 '+f.combo+' · Krit ×2':'Frage '+(f.j+1)}</span></div>
 ${qCard(id,'Was bedeutet das?',`<h1 lang="en">${bank[id].a[0]}</h1>`,'bossQ')}
 <div class="bossOpts">${f.opts.map(x=>`<button class="box choice" onclick="bossHit(${x},this)">${bank[x].a[1]}</button>`).join('')}</div>
 <p class="swResult" role="status" id="bossRes"></p></div>`
}
function bossHit(x,el){
 const f=boss
 if(!f||f.busy||page!==8)return
 f.busy=true
 const id=f.ids[f.j],ok=x===id,[,, ,miss,hit]=f.who
 document.querySelectorAll('.bossOpts button').forEach(b=>{b.disabled=true;if(b===el)b.classList.add(ok?'yes':'no','tapHit')})
 if(!ok)[...document.querySelectorAll('.bossOpts button')].find(b=>b.textContent===bank[id].a[1])?.classList.add('yes','reveal')
 if(ok){f.combo++;const d=f.combo>=3?2:1;f.hp=Math.max(0,f.hp-d);f.hits++;f.dmg+=d;state.bonusXp=(state.bonusXp||0)+5;f.line=hit}
 else{f.combo=0;f.hearts--;f.line=miss;if(!state.errors.includes(id))state.errors.push(id)}
 const face=document.getElementById('bossFace')
 face?.classList.add(ok?'hurt':'laugh')
 if(typeof gameFx==='function')gameFx('boss',ok,face,f.combo>=3)
 const res=document.getElementById('bossRes')
 if(res)res.innerHTML=ok?(f.combo>=3?'Kritischer Treffer! −2 HP':'Treffer! −1 HP'):`Autsch, ein Herz weg · <b lang="en">${bank[id].a[0]}</b> = ${bank[id].a[1]}`
 try{answerFeedback(ok);playAnswer(ok,ok?f.combo-1:0)}catch{}
 save();points.innerHTML=pointsLabel()
 setTimeout(()=>{if(boss!==f||page!==8)return;f.j++;f.busy=false;if(f.j<f.ids.length)f.opts=bossOptions(f.ids[f.j]);drawBoss()},ok?900:1700)
}
function finishBoss(){
 const f=boss,b=bossState(),win=f.hp<=0,[face,name]=f.who,first=win&&!b.won
 b.best=Math.max(b.best,f.dmg)
 if(first){b.won=true;b.wins=(b.wins||0)+1;state.bonusXp=(state.bonusXp||0)+150}
 save();points.innerHTML=pointsLabel()
 lastShare=`Chufflet · Final Boss\n${face} ${name}: ${win?'besiegt! 🏆':'noch nicht geschafft'}\n${'❤️'.repeat(f.hearts)}${'🖤'.repeat(bossHearts-f.hearts)} · ${f.hits} Treffer\n${appUrl}`
 app.innerHTML=`<div class="playground bossFight"><button class="back" onclick="show(7)">${icon('back')} Playground</button>
 <section class="box roundEnd"><small>Final Boss · ${name}</small><p class="bossBig" aria-hidden="true">${win?'🏆':face}</p>
 <p class="grade" lang="en">${win?'Boss defeated!':f.hearts<=0?'K.O.':'Boss escaped'}</p>
 <p class="gradeLine">${win?(first?'Du hast den Boss dieser Woche besiegt. +150 XP Bonus!':'Schon wieder besiegt. Der Bonus gibt’s einmal pro Woche.'):'Noch '+f.hp+' HP übrig. Neuer Versuch, neues Glück.'}</p>
 <p class="xpLine">+${f.hits*5+(first?150:0)} XP · ${f.hits} Treffer${f.hearts>0&&win?' · '+f.hearts+' ❤️ übrig':''}</p>
 <p>Bosse besiegt: <b>${b.wins||0}</b> · Nächster Boss ab Montag</p>
 <button class="cta full againBtn" onclick="bossFight()">${win?'Nochmal kämpfen':'Revanche'} ${icon('arrow')}</button>
 <div class="endLinks"><button class="textAction" onclick="shareRound()">Ergebnis teilen</button><button class="textAction" onclick="show(7)">Playground</button><button class="textAction" onclick="show(0)">Zur Startseite</button></div></section></div>`
 if(typeof checkLevelUp==='function')checkLevelUp()
 if(first&&typeof fxRun==='function'&&!document.querySelector('.levelUp'))setTimeout(()=>fxRun('goal','Boss down!'),250)
}
function bossCard(){
 const b=state.boss?.week===weekKey()?state.boss:{won:false,tries:0,best:0},[face,name,sub]=weekBoss()
 const left=7-((new Date().getDay()+6)%7)
 return `<button class="bossCard${b.won?' won':''}" onclick="bossFight()"><span class="bossFace" aria-hidden="true">${face}</span><span><small>Turnier der Woche${b.won?' · besiegt ✓':' · '+left+(left===1?' Tag':' Tage')}</small><b lang="en">${name}</b><span>${b.won?'Besiegt! Nochmal zum Spaß kämpfen.':sub+' · Sieg:&nbsp;+150 XP'}</span></span>${icon('arrow')}</button>`
}

// Rekord-Geist: dein bisheriger Rekord läuft in Speedrun und One Life als Schatten mit
function ghostBest(g){const k=bestKey(g);if(k!=='rush'&&k!=='death')return 0;return state.pbs[k]?.score||0}
function ghostPos(g){const b=ghostBest(g);if(!b)return 0;if(!g.deadline)return b;const t=Math.min(1,Math.max(0,1-(g.deadline-Date.now())/60000));return b*t}
function ghostBar(g){
 const b=ghostBest(g);if(!b)return ''
 const max=Math.max(b,g.score)*1.1||1,ahead=g.score>ghostPos(g),rec=g.score>b
 return `<div class="ghostBar${rec?' record':ahead?' ahead':''}" id="ghostBar" role="img" aria-label="Du ${g.score}, Rekord ${b}"><span class="ghostTrack"><i class="you" style="--w:${g.score/max*100}%"></i><em class="ghost" style="--at:${ghostPos(g)/max*100}%" aria-hidden="true">👻</em><b class="goal" style="--at:${b/max*100}%" aria-hidden="true"></b></span><small id="ghostText">${ghostText(g)}</small></div>`
}
function ghostText(g){
 const b=ghostBest(g),p=ghostPos(g),d=Math.round(g.score-p)
 if(g.score>b)return '🏆 Neuer Rekord! +'+(g.score-b)
 if(!g.deadline)return b-g.score===0?'Gleichstand mit deinem Rekord!':'Noch '+(b-g.score)+' bis zum Rekord ('+b+')'
 return d>0?'Vor deinem Geist · +'+d:d<0?'Hinter deinem Geist · '+d:'Kopf an Kopf mit deinem Geist'
}
function ghostTick(g){
 const el=document.getElementById('ghostBar');if(!el)return
 const b=ghostBest(g),max=Math.max(b,g.score)*1.1||1
 el.querySelector('.ghost')?.style.setProperty('--at',ghostPos(g)/max*100+'%')
 const t=document.getElementById('ghostText');if(t)t.textContent=ghostText(g)
 el.classList.toggle('ahead',g.score>ghostPos(g));el.classList.toggle('record',g.score>b)
}

// Turniere (ab 5.79, ab 5.80 mit mehreren Shows): drei Runden mit je einer Person, jede Nachricht ist eine Karte.
// Vor jeder Runde ein kurzes Warm-up mit drei leichten Karten. Richtig = Plus (sehr schnell doppelt), falsch = Minus.
// Zu viele Minus = raus, die Show beginnt von vorn. Die Karten werden von Runde zu Runde schwerer.
// Match or Ghost speichert weiter unter state.mog (bestehende Spielstände), die anderen Shows unter state.cupx.
const cupShows={
 mog:{name:'Match or Ghost',kick:'Dating-Show',face:'💘',topics:['Flirt Mode','Swipe Talk','Match Buzz','Beige Flag Bingo'],
  stages:[['coffee','Coffee Date','Café um die Ecke',6,3],['dinner','Dinner','Kleines Bistro mit Kerzenlicht',7,3],['city','Rooftop','Drinks über der Stadt · das Finale',8,2]],
  cast:[['🎧','Jules','Sammelt Vinyl, kennt jede Indie-Band'],['🛹','Kai','Skatet zur Arbeit, Meme-Lord'],['🌱','Mila','Plant Mom mit 40 Pflanzen'],['📸','Noah','Fotografiert nur auf Film'],['🧗','Zoe','Bouldert, bevor du wach bist'],['🍜','Theo','Kennt den besten Ramen der Stadt']],
  plus:['❤️','Herz','Herzen'],minus:['🚩','Red Flag','Red Flags'],meter:'Chemie',stageWord:'Date',
  yes:['Haha, love that 😂','Okay, you’re funny 😏','Same!! 🙌','Stop it 😍','Vibe check: passed ✨','You get me 🫶'],
  no:['Uh… what? 😬','Weird flex, but ok','k.','That’s a bit of a red flag 🚩','Did you just…? 😐','Hmm. Moving on.'],
  intro:'Drei Dates bis zum Match. Dein Date schreibt dir, du erkennst, was gemeint ist.',
  prep:['Outfit-Check','Sitzt das Outfit?','Eine Red Flag wird verziehen.'],
  pass:'Second date? Yes! ❤️',passLine:(n,st,nx)=>n+' will dich wiedersehen. Als Nächstes: '+st+' mit '+nx+'.',
  lose:'Ghosted 👻',loseFace:'👻',loseLine:n=>n+' hat dich auf „gelesen“ gelassen. Die Show beginnt wieder beim Coffee Date.',
  win:'It’s a Match! 💘',winLine:'Du hast alle drei Dates gerockt.',prize:['rose','Rose','Tippe, um die Rose zu überreichen'],
  wall:'Wall of Matches',unit:['Match','Matches'],next:'Zum nächsten Date'},
 pub:{name:'London Pub Quiz',kick:'Quiz-Abend',face:'🍺',topics:['Alright, mate?','For Pete’s Sake!','Hangxiety','Get In!'],
  stages:[['pint','Warm-up Round','The Local um die Ecke',6,3],['target','Picture Round','Volles Pub, laute Tische',7,3],['cup','Final Round','Last Orders · das Finale',8,2]],
  cast:[['🎩','Nigel','Quizmaster seit 1987'],['🧣','Poppy','Gewinnt jeden Dienstag'],['🐶','Alfie','Bringt immer seinen Hund mit'],['☂️','Imogen','Hat nie keinen Schirm dabei'],['🎯','Dev','Darts-Champion des Pubs'],['🫖','Maggie','Trinkt nur Tee, sogar im Pub']],
  plus:['🍺','Punkt','Punkte'],minus:['❌','Patzer','Patzer'],meter:'Punktestand',stageWord:'Runde',
  yes:['Spot on! 👌','Cracking answer!','Proper good, mate.','Bang on! 🎯','Lovely jubbly!','Top marks 🍻'],
  no:['Oh dear… 😬','Not quite, love.','Bit of a howler, that.','Bless you for trying.','Wrong-o!','Hmm, no. Next!'],
  intro:'Drei Runden im Pub. Deine Gegner reden britischen Slang, du weißt, was gemeint ist.',
  prep:['Warm-up Pint','Bist du bereit fürs Quiz?','Ein Patzer wird verziehen.'],
  pass:'Next round! 🍻',passLine:(n,st,nx)=>n+' ist geschlagen. Nächste Runde: '+st+' gegen '+nx+'.',
  lose:'Last orders! 🔔',loseFace:'🔔',loseLine:n=>n+' hat dich rausgequizzt. Das Quiz beginnt wieder bei der ersten Runde.',
  win:'Pub Champions! 🏆',winLine:'Du hast alle drei Runden gewonnen.',prize:['cup','Quiz-Pokal','Tippe, um den Pokal zu heben'],
  wall:'Pub-Pokale',unit:['Sieg','Siege'],next:'Zur nächsten Runde'},
 bronx:{name:'Bronx Block Party',kick:'Street-Party',face:'🎧',topics:['Yo, What’s Good?','Vice Vibes','No Cap'],
  stages:[['boom','Stoop','Vor dem Haus mit den Nachbarn',6,3],['city','Bodega','Sandwich, Katze, Smalltalk',7,3],['mic','Rooftop Jam','DJ und Lichterketten · das Finale',8,2]],
  cast:[['🎧','DJ Nova','Legt seit der Highschool auf'],['🏀','Marcus','Spielt jeden Abend am Court'],['🐈','Rosa','Führt die Bodega, kennt alle'],['🎨','Jay','Malt Murals an jede freie Wand'],['🛼','Tasha','Rollt die ganze Avenue runter'],['🎤','Lil Tito','Freestylt bei jeder Gelegenheit']],
  plus:['🔥','Hype','Hype'],minus:['🧊','Cringe','Cringe'],meter:'Hype',stageWord:'Station',
  yes:['Yo, that’s fire! 🔥','Facts. 💯','You’re mad smart.','Deadass! 🙌','Okay, you from the block?','Bet. 😎'],
  no:['Nah… 😬','That ain’t it.','Who sent you? 😂','Yikes. Mad cringe.','Bro… no.','Kinda sus. 🤨'],
  intro:'Drei Stationen im Block. Die Nachbarschaft redet New Yorker Slang, du hältst mit.',
  prep:['Fresh Fit','Bist du fresh genug?','Ein Cringe-Moment wird verziehen.'],
  pass:'You’re good, fam! 🔥',passLine:(n,st,nx)=>n+' feiert dich. Weiter zur '+st+' mit '+nx+'.',
  lose:'Party’s over 🚫',loseFace:'🚫',loseLine:n=>n+' hat dich aus dem Block geschickt. Die Party beginnt wieder am Stoop.',
  win:'King of the Block! 👑',winLine:'Der ganze Block feiert dich.',prize:['mic','Goldenes Mikro','Tippe, um das Mikro hochzuhalten'],
  wall:'Goldene Mikros',unit:['Mikro','Mikros'],next:'Zur nächsten Station'},
 gen:{name:'Gen Clash',kick:'Generationen-Duell',face:'⚡',topics:['Aura Points','It’s Giving','Totally Rad!','Unc Status'],
  stageTopics:[['Aura Points'],['It’s Giving','No Cap'],['Totally Rad!','Unc Status']],
  stages:[['phone','Gen Alpha','Aura, Rizz und Sigma',6,3],['star','Gen Z','No cap, it’s giving',7,3],['boom','Millennials & Boomer','Totally rad · das Finale',8,2]],
  cast:[['🧒','Mia','12, lebt auf Video-Apps'],['🎮','Ben','14, sagt alles mit Aura'],['💅','Lea','22, immer on'],['🧢','Finn','25, sagt fr fr in jedem Satz'],['📼','Karin','52, hat noch Kassetten'],['🕺','Uwe','60, findet alles totally rad']],
  stageCast:[[0,1],[2,3],[4,5]],
  plus:['⚡','Aura','Aura'],minus:['💀','Cringe','Cringe'],meter:'Aura',stageWord:'Runde',
  yes:['Slay! 💅','W rizz.','Okay, sigma 😎','No cap, correct.','Bussin. 🔥','Rad, dude!'],
  no:['L + ratio 💀','That’s so cringe.','Ok boomer. 😂','Bro is lost.','Not you trying… 😭','Major ick.'],
  intro:'Drei Generationen, drei Slang-Welten. Du verstehst alle, von Gen Alpha bis Boomer.',
  prep:['Vibe Check','Stimmt dein Vibe?','Ein Cringe-Moment wird verziehen.'],
  pass:'Generation geknackt! ⚡',passLine:(n,st,nx)=>n+' ist beeindruckt. Weiter mit '+st+': '+nx+'.',
  lose:'Total cringe 💀',loseFace:'💀',loseLine:n=>n+' hat dich abgehängt. Der Clash beginnt wieder bei Gen Alpha.',
  win:'Generation Legend! 👑',winLine:'Du sprichst jetzt jede Generation.',prize:['crown','Aura-Krone','Tippe, um die Krone aufzusetzen'],
  wall:'Aura-Kronen',unit:['Krone','Kronen'],next:'Zur nächsten Generation'},
 bot:{name:'Bot or Not',kick:'Gerichtsshow',face:'⚖️',topics:['Bot Banter','Slopaganda','Main Character Energy'],
  stages:[['scale','Vorverhandlung','Erste Fragen an dich',6,3],['phone','Kreuzverhör','Die Anklage wird scharf',7,3],['gavel','Urteil','Letzte Chance · das Finale',8,2]],
  cast:[['👩‍⚖️','Richterin Byte','Glaubt keinem Chatbot'],['🕵️','Agent Prompt','Jagt Fakes seit Jahren'],['🤖','Ankläger X-9','Ein Bot, der Bots anklagt'],['🦉','Professor Owl','Stellt nur Fangfragen'],['📰','Reporterin Lu','Schreibt über jedes Urteil'],['🧑‍💻','Hackerin Pixel','Findet jeden Fake']],
  plus:['✅','Beweis','Beweise'],minus:['⚠️','Verdacht','Verdachtsmomente'],meter:'Menschlichkeit',stageWord:'Sitzung',
  yes:['Very human. 🧠','Objection overruled! ✅','That sounds human.','Noted. Convincing.','The court is impressed.','No bot would say that.'],
  no:['Beep boop? 🤖','Suspicious…','Objection sustained! ⚠️','That’s what a bot would say.','Hmm. Very robotic.','The jury looks worried.'],
  intro:'Du stehst vor Gericht: Bist du ein Bot? Beweise mit echtem Slang, dass du ein Mensch bist.',
  prep:['Beweisaufnahme','Hast du deine Beweise?','Ein Verdacht wird fallen gelassen.'],
  pass:'Weiter im Verfahren ⚖️',passLine:(n,st,nx)=>n+' ist überzeugt. Nächste Sitzung: '+st+' mit '+nx+'.',
  lose:'Urteil: Bot! 🤖',loseFace:'🤖',loseLine:n=>n+' hält dich für einen Bot. Das Verfahren beginnt von vorn.',
  win:'Freispruch: 100 % Mensch! 🎉',winLine:'Das Gericht erklärt dich offiziell zum Menschen.',prize:['gavel','Richterhammer','Tippe, um den Hammer fallen zu lassen'],
  wall:'Freisprüche',unit:['Freispruch','Freisprüche'],next:'Zur nächsten Sitzung'},
 roast:{name:'Roast Battle',kick:'Comedy-Show',face:'🎤',topics:['Emotional Damage','Resting Brunch Face','Canon Event'],
  stages:[['mic','Open Mic','Kleine Bühne, wenig Licht',6,3],['flame','Halbfinale','Der Saal wird voller',7,3],['star','Finale','Ausverkauft · das Finale',8,2]],
  cast:[['🎤','MC Rhea','Moderiert jeden Mittwoch'],['🤡','Benny','Lacht über die eigenen Witze'],['🧢','Kiki','Gewinnt mit einem Blick'],['🥸','Mr. Mustache','Verkleidet sich jede Woche'],['🦩','Flamingo Fred','Trägt nur Pink'],['😎','Dana','Seit drei Wochen unbesiegt']],
  plus:['😂','Lacher','Lacher'],minus:['🍅','Tomate','Tomaten'],meter:'Applaus',stageWord:'Auftritt',
  yes:['Oof, emotional damage! 😂','The crowd is screaming!','Savage. 🔥','You ate that.','Mic drop moment! 🎤','Okay, that was brutal 😭'],
  no:['Crickets… 🦗','Tough crowd.','That joke died.','Someone coughed. 😬','Boo! 🍅','Not your night.'],
  intro:'Drei Auftritte im Comedy-Club. Dein Gegner teilt Sprüche aus, du verstehst jede Pointe.',
  prep:['Soundcheck','Sitzt die Stimme?','Eine Tomate wird verziehen.'],
  pass:'Die Leute lieben dich! 😂',passLine:(n,st,nx)=>n+' ist raus. Als Nächstes: '+st+' gegen '+nx+'.',
  lose:'Ausgebuht 🍅',loseFace:'🍅',loseLine:n=>n+' hat dich von der Bühne gelacht. Die Show beginnt wieder beim Open Mic.',
  win:'Roast Champion! 🔥',winLine:'Der ganze Club steht für dich auf.',prize:['flame','Goldene Flamme','Tippe, um die Flamme hochzuhalten'],
  wall:'Goldene Flammen',unit:['Titel','Titel'],next:'Zum nächsten Auftritt'},
 office:{name:'Office Survivor',kick:'Büro-Show',face:'💼',topics:['Nine to Die','Cortisol-Coded','Adulting 101'],
  stages:[['coffee','Montagsmeeting','Kaffee, Kamera an, alle müde',6,3],['phone','Deadline','Alle Mails gleichzeitig',7,3],['star','Betriebsfeier','Karaoke mit der Chefin · das Finale',8,2]],
  cast:[['💼','Frau Becker','Chefin, liebt Tabellen'],['🧑‍💻','Ole','IT, löst alles mit Neustart'],['☕','Sina','Kennt den ganzen Flurfunk'],['📊','Herr Kaya','Präsentiert gern 80 Folien'],['🌱','Nele','Praktikantin, schon überall vernetzt'],['🎧','Jonas','Arbeitet nur mit Kopfhörern']],
  plus:['📈','Pluspunkt','Pluspunkte'],minus:['😩','Stresspunkt','Stresspunkte'],meter:'Karriere',stageWord:'Runde',
  yes:['Great work, team player! 👍','Love the synergy.','You nailed it.','Promotion vibes 📈','Big win for the team!','Let’s circle back… in a good way.'],
  no:['Per my last email… 😐','Let’s take this offline.','Hmm, not aligned.','That’s a no from me.','Can you loop me in next time?','Awkward silence on the call.'],
  intro:'Drei Runden Büroalltag. Deine Kollegen reden Office-Slang, du bleibst cool.',
  prep:['Kaffeepause','Bist du wach?','Ein Stresspunkt wird verziehen.'],
  pass:'Weiter so! 📈',passLine:(n,st,nx)=>n+' ist beeindruckt. Als Nächstes: '+st+' mit '+nx+'.',
  lose:'Feierabend 🚪',loseFace:'🚪',loseLine:n=>n+' hat dich in den Feierabend geschickt. Die Woche beginnt wieder mit dem Montagsmeeting.',
  win:'Mitarbeiter des Monats! 🏅',winLine:'Dein Foto hängt jetzt im Flur.',prize:['star','Goldener Stern','Tippe, um den Stern anzustecken'],
  wall:'Goldene Sterne',unit:['Stern','Sterne'],next:'Zur nächsten Runde'},
 // 5.95: fünf neue Shows. Alle Figuren und Namen sind erfunden.
 chat:{name:'Group Chat Chaos',kick:'Chat-Show',face:'📱',topics:['No Cap','It’s Giving','Aura Points','Hangxiety'],
  stages:[['phone','Clique','Der Freundeskreis-Chat',6,3],['coffee','Familienchat','Auntie Bev versteht alles falsch',7,3],['city','Urlaubs-Chat','Alle planen, keiner bucht · das Finale',8,2]],
  cast:[['💬','Auntie Bev','Schickt nur Sprachnachrichten'],['🙃','Leon','Antwortet nur mit Emojis'],['📊','Hannah','Macht für alles eine Umfrage'],['🦖','Yusuf','Schickt Memes um drei Uhr nachts'],['😴','Clara','Liest alles, schreibt nie'],['📍','Ravi','Teilt jeden Standort']],
  plus:['💬','Like','Likes'],minus:['😬','Cringe','Cringe'],meter:'Gruppen-Vibe',stageWord:'Chat',
  yes:['lol same 😂','Facts, fr fr.','Pinned that! 📌','iykyk 😏','10/10 reply ✨','Okay, you get this chat.'],
  no:['Auntie Bev reacted 👍','…seen at 23:41','Wrong chat?? 😭','Who added this person?','k.','That aged badly 💀'],
  intro:'Drei Chats, ein Handy. Die Gruppe schreibt in Abkürzungen und Slang, du antwortest, ohne peinlich zu sein.',
  prep:['Akku-Check','Ist dein Handy geladen?','Ein Cringe-Moment wird verziehen.'],
  pass:'Angepinnt! 📌',passLine:(n,st,nx)=>n+' feiert deine Antwort. Weiter im '+st+' mit '+nx+'.',
  lose:'Aus der Gruppe entfernt 🚪',loseFace:'🚪',loseLine:n=>n+' hat dich aus der Gruppe entfernt. Das Chaos beginnt wieder im Freundeskreis-Chat.',
  win:'Chat-Legende! 📌',winLine:'Du bist jetzt Admin aller Gruppen.',prize:['crown','Admin-Krone','Tippe, um die Krone aufzusetzen'],
  wall:'Admin-Kronen',unit:['Krone','Kronen'],next:'Zum nächsten Chat'},
 vlog:{name:'Influencer Fail',kick:'Vlog-Show',face:'🤳',topics:['Main Character Energy','Binge Mode','Maxxing Out','Slopaganda'],
  stages:[['coffee','Café-Review','Der Latte ist kalt, die Kamera läuft',6,3],['star','Shopping-Haul','Alles gekauft, nichts gebraucht',7,3],['phone','Livestream','Live vor allen Followern · das Finale',8,2]],
  cast:[['🎥','Fiona Filter','Filmt sogar ihr Frühstück'],['🧃','Mo Merch','Verkauft Hoodies mit seinem Gesicht'],['🐕','Penny Pawprint','Ihr Hund hat mehr Follower als sie'],['💡','Glow-Gabi','Besitzt vierzehn Ringlichter'],['🛼','Luca Live','Streamt beim Rollschuhfahren'],['🤖','Avatar Ava','Gibt es gar nicht wirklich']],
  plus:['❤️','Like','Likes'],minus:['👎','Dislike','Dislikes'],meter:'Follower',stageWord:'Video',
  yes:['Slay! 💅','Ate and left no crumbs.','Main character vibes ✨','This is going viral 🚀','Iconic. 📸','Followed! ❤️'],
  no:['Ratio’d. 💀','Unfollowed 👋','Cringe compilation material.','The comments are brutal 😬','Is this an ad? 🤨','Mid.'],
  intro:'Drei Videos an einem Tag in London, und alles geht schief. Die Kommentare sind die Karten, du verstehst jeden Slang.',
  prep:['Ringlicht an','Sitzt das Licht?','Ein Dislike wird verziehen.'],
  pass:'Viral! 🚀',passLine:(n,st,nx)=>n+' teilt dein Video. Als Nächstes: '+st+' mit '+nx+'.',
  lose:'Shadowbanned 🫥',loseFace:'🫥',loseLine:n=>n+' hat dich stummgeschaltet. Der Vlog beginnt wieder beim Café-Review.',
  win:'Creator des Jahres! 🏆',winLine:'Dein Livestream bricht alle Rekorde.',prize:['star','Goldener Play-Knopf','Tippe, um den Knopf hochzuhalten'],
  wall:'Goldene Play-Knöpfe',unit:['Knopf','Knöpfe'],next:'Zum nächsten Video'},
 bus:{name:'Night Bus Survival',kick:'Nachtbus-Show',face:'🚌',topics:['Alright, mate?','For Pete’s Sake!','Hangxiety','Get In!'],
  stages:[['city','Partyhaltestelle','Soho, kurz nach Mitternacht',6,3],['dinner','Kebab-Halt','Ein Philosoph steigt ein',7,3],['target','Endhaltestelle','Big Dez fährt die letzte Runde · das Finale',8,2]],
  cast:[['🥳','Sasha Sequin','Kommt gerade aus dem Club'],['🥙','Kebab Ken','Philosophiert über das Leben'],['🧥','Duchess Doris','Fährt seit 40 Jahren Nachtbus'],['🎸','Busker Billy','Spielt Gitarre auf der Rückbank'],['😴','Snoozy Sam','Schläft immer eine Station zu weit'],['🚌','Big Dez','Busfahrer, hat alles schon gesehen']],
  plus:['🎟️','Punkt','Punkte'],minus:['💤','Verpennt','Verpennt'],meter:'Heimweg',stageWord:'Halt',
  yes:['Cheers, mate! 🍻','Sound as a pound.','You’re alright, you are.','Proper legend 🚌','Mind the gap… and well done!','Ding ding! Spot on.'],
  no:['Oi, wrong stop! 🛑','You’re having a laugh.','Bless… no.','That’s a bit dodgy, mate.','Next stop: confusion.','Not on my bus 😬'],
  intro:'Der letzte Nachtbus durch London. An jeder Haltestelle steigt eine schräge Figur ein und redet britischen Slang.',
  prep:['Fahrkarten-Check','Ist deine Karte aufgeladen?','Einmal Verpennen wird verziehen.'],
  pass:'Nächster Halt! 🚌',passLine:(n,st,nx)=>n+' ist ausgestiegen. Nächster Halt: '+st+' mit '+nx+'.',
  lose:'Bus verpasst 🛑',loseFace:'🛑',loseLine:n=>n+' hat dich an der Haltestelle stehen lassen. Die Fahrt beginnt wieder in Soho.',
  win:'Sicher zu Hause! 🏠',winLine:'Du hast den Nachtbus überlebt.',prize:['target','Goldene Fahrkarte','Tippe, um die Karte zu zücken'],
  wall:'Goldene Fahrkarten',unit:['Fahrt','Fahrten'],next:'Zum nächsten Halt'},
 tea:{name:'Royal Tea Party',kick:'Tee-Show',face:'🫖',topics:['For Pete’s Sake!','Resting Brunch Face','Alright, mate?','Emotional Damage'],
  stages:[['coffee','Begrüßung','Knicks, Händedruck, Smalltalk',6,3],['rose','Klatsch beim Scone','Spill the tea, darling',7,3],['crown','Corgi-Chaos','Der Hund klaut das Sandwich · das Finale',8,2]],
  cast:[['👒','Duchess Daphne','Gastgeberin, trinkt nur Earl Grey'],['🎩','Lord Pemberton','Erzählt seit 1974 denselben Witz'],['🐕','Sir Waffles','Der Corgi, sehr verfressen'],['🍯','Lady Marmalade','Kennt jedes Gerücht im Salon'],['💍','Baroness Bling','Trägt drei Diademe gleichzeitig'],['🤵','Butler Barnaby','Sieht alles, sagt nichts']],
  plus:['☕','Knicks','Knickse'],minus:['💦','Verschüttet','Verschüttet'],meter:'Etikette',stageWord:'Gang',
  yes:['How delightful! 🫖','Splendid, darling.','Jolly good show!','Most charming ✨','You’re terribly clever.','Top-notch manners 👒'],
  no:['Oh, how dreadful… 😬','We are not amused.','Goodness gracious, no!','That’s rather common, dear.','Pardon?!','Spilled the tea… literally ☕'],
  intro:'Tee bei einer erfundenen Herzogin. Feinste Etikette, aber die Gäste tratschen in Slang, und du verstehst beides.',
  prep:['Kleiderordnung','Sitzt der Hut?','Einmal Verschütten wird verziehen.'],
  pass:'Charmant! ☕',passLine:(n,st,nx)=>n+' ist entzückt. Nächster Gang: '+st+' mit '+nx+'.',
  lose:'Vom Tee verbannt 🚪',loseFace:'🚪',loseLine:n=>n+' hat dich vom Tee verbannt. Die Party beginnt wieder bei der Begrüßung.',
  win:'Zum Ritter geschlagen! ⚔️',winLine:'Arise! Du bist jetzt Ehrengast auf Lebenszeit.',prize:['crown','Goldene Teetasse','Tippe, um die Tasse zu heben'],
  wall:'Goldene Teetassen',unit:['Tasse','Tassen'],next:'Zum nächsten Gang'},
 fest:{name:'Festival Mud Run',kick:'Festival-Show',face:'🎪',topics:['Get In!','Vice Vibes','Hangxiety','Yo, What’s Good?'],
  stages:[['star','Zeltaufbau','Regen, Heringe, keine Anleitung',6,3],['mic','Vor der Bühne','Bass im Bauch, Schlamm an den Stiefeln',7,3],['boom','Heimfahrt','Alle müde, alle glücklich · das Finale',8,2]],
  cast:[['⛺','Tent-Tom','Hat das Zelt verkehrt herum aufgebaut'],['🥾','Welly Wendy','Trägt Gummistiefel mit Glitzer'],['🎧','DJ Drizzle','Legt nur bei Regen auf'],['🌈','Rainbow Rae','Bemalt jedem das Gesicht'],['🍔','Burger Boris','Kennt jeden Food-Truck'],['📣','Megaphone May','Ruft ständig „One more song!“']],
  plus:['🎶','Vibe','Vibes'],minus:['🟫','Schlamm','Schlamm'],meter:'Festival-Laune',stageWord:'Tag',
  yes:['Absolute banger! 🎶','Vibes immaculate ✨','Get in! 🙌','You’re a festival legend.','Mosh-pit approved 🤘','Tune! 🔊'],
  no:['Stuck in the mud 🥾','Wrong stage, mate.','The rain wins again ☔','Bit of a buzzkill.','Lost your wellies?','Nope. 🌧️'],
  intro:'Drei Festivaltage mit Regen, Schlamm und neuen Freunden am Zelt. Alle reden Party-Slang, du feierst mit.',
  prep:['Gummistiefel-Check','Sind die Stiefel dicht?','Einmal Schlamm wird verziehen.'],
  pass:'Weiter feiern! 🎶',passLine:(n,st,nx)=>n+' feiert dich. Nächster Tag: '+st+' mit '+nx+'.',
  lose:'Im Schlamm stecken geblieben 🥾',loseFace:'🥾',loseLine:n=>n+' ist ohne dich weitergezogen. Das Festival beginnt wieder beim Zeltaufbau.',
  win:'Festival-Legende! 🎪',winLine:'Die Lichterketten leuchten nur für dich.',prize:['star','Goldenes Festivalband','Tippe, um das Band anzulegen'],
  wall:'Goldene Festivalbänder',unit:['Band','Bänder'],next:'Zum nächsten Tag'}}
const cupKeys=Object.keys(cupShows)
// Alte Namen bleiben für Tests und gespeicherte Abläufe erhalten
const mogDates=cupShows.mog.stages,mogPeople=cupShows.mog.cast
let mog=null,cupKey='mog'
function cupState(k=cupKey){
 const blank=()=>({round:0,who:null,lv:1,log:[],wins:0,tries:0,best:0,wall:[]})
 if(k==='mog'){state.mog??=blank();state.mog.wall??=[];return state.mog}
 state.cupx??={};state.cupx[k]??=blank();state.cupx[k].wall??=[];return state.cupx[k]
}
function mogState(){return cupState('mog')}
function cupTopics(k,stage){const c=cupShows[k],names=c.stageTopics?.[stage]||c.topics;return names.map(n=>topics.indexOf(n)).filter(t=>t>=0)}
// 5.92: Turniere wie in Wordcraft. Sprachniveau A2–C1 nach dem Europäischen Referenzrahmen; jede Stufe zieht aus ihrem Viertel
// der nach Schwierigkeit sortierten Karten, eine laufende Show behält ihre Stufe.
const cupLV=[['A2','Basis','Alltag und einfache Wendungen'],['B1','Mittel','Gespräche und Redewendungen'],['B2','Gehoben','Slang, Idiome und Wortwitz'],['C1','Experte','Feinheiten und Szenesprache']]
const cupLVXP=[100,125,150,200],cupLVFLAG=[1,0,0,-1],cupLVFAST=[1.3,1,1,.8]
const cupLvl=()=>Number.isInteger(state.cupLvl)&&state.cupLvl>=0&&state.cupLvl<=3?state.cupLvl:1
const cupLvOf=k=>{const s=cupState(k);return s.who&&Number.isInteger(s.lv)?s.lv:cupLvl()}
const cupFlags=(c,i,lv)=>Math.max(1,c.stages[i][4]+cupLVFLAG[lv])
function cupLevelBar(){
 const L=cupLvl(),cur=cupLV[L]
 return `<div class="cupLevels" role="radiogroup" aria-label="Sprachniveau">${cupLV.map(([c,t],i)=>`<button type="button" role="radio" aria-checked="${i===L}" class="${i===L?'on':''}" onclick="cupSetLvl(${i})" aria-label="${c} · ${t}"><b>${c}</b><small>${t}</small></button>`).join('')}</div><p class="cupLevelNote"><b>${cur[0]} · ${cur[1]}</b> · ${cur[2]} · Sieg +${cupLVXP[L]} XP</p>`
}
function cupSetLvl(i){if(!(i>=0&&i<=3)||i===cupLvl())return;state.cupLvl=i;save();try{if(state.haptic)navigator.vibrate?.(8)}catch{};const y=scrollY;show(page);scrollTo(0,y)}
// Schwierigkeit: Stilebene (1 formell … 5 derb) und Länge des Ausdrucks
function cupLevel(id){const u=typeof usageOf==='function'?usageOf(id):null;return (u?.level||3)*10+bank[id].a[0].length/3}
function cupPool(k,stage,n,easy,lv=cupLvOf(k)){
 const ok=id=>id!=null&&bank[id]&&bank[id].a[0].length<=70
 // Erst das Viertel der Stufe, darin die Runden als Drittel; zu kleine Bereiche werden auf n+6 Karten erweitert
 const tier=list=>{const s=[...new Set(list)].filter(ok).sort((a,b)=>cupLevel(a)-cupLevel(b)),b0=Math.floor(s.length*lv/4),bl=Math.floor(s.length*(lv+1)/4)-b0,t=easy?0:stage,need=n+6
  let a=b0+Math.floor(bl*t/3),z=b0+Math.floor(bl*(t+1)/3)
  if(z-a<need){a=Math.max(0,Math.min(a,s.length-need));z=Math.min(s.length,a+need)}
  return shuffle(s.slice(a,z))}
 const pref=tier(cupTopics(k,stage).flatMap(t=>decks[t]||[])),rest=tier(allCards),ids=[]
 for(let i=0;ids.length<n+6&&i<pref.length+rest.length;i++){const id=ids.length%5<4&&pref.length?pref.shift():rest.shift()??pref.shift();if(ok(id)&&!ids.includes(id))ids.push(id)}
 return ids
}
const cupPhrase=id=>bank[id].a[0].replace(/[.!?…]+$/,'')
function mogMsg(id){const ex=bank[id].a[2]||'';return ex&&ex.length<=120&&!ex.includes(' — ')?ex:bank[id].a[0]}
const cupDay=()=>typeof dayKey==='function'?dayKey():new Date().toISOString().slice(0,10)
function cupPolaroids(k,max=6){
 const c=cupShows[k],w=cupState(k).wall.slice(-max).reverse()
 return w.length?`<div class="cupWall" data-cup="${k}">${w.map(e=>`<figure class="polaroid"><span aria-hidden="true">${e.w.map(i=>c.cast[i]?.[0]||'').join('')}</span><figcaption><b>${e.h} ${c.plus[0]}</b>${pretty(e.d)}${e.l!==undefined?' · '+cupLV[e.l][0]:''}</figcaption></figure>`).join('')}</div>`:''
}
function cupHub(k=cupKey){
 cupKey=k;show(8);const c=cupShows[k],s=cupState(k),fresh=!s.who,lv=cupLvOf(k)
 const path=c.stages.map(([e,t,sub],i)=>`<li class="${i<s.round?'done':i===s.round&&!fresh?'now':''}"><span class="mogStep" aria-hidden="true">${icon(i<s.round?'check':e)}</span><span><b>${t}</b><small>${i<s.round?'Geschafft · '+s.log[i]:i===s.round&&!fresh?'mit '+c.cast[s.who[i]][1]+' '+c.cast[s.who[i]][0]:sub}</small></span></li>`).join('')
 app.innerHTML=`<div class="playground mogPage" data-cup="${k}"><button class="back" onclick="show(7)">${icon('back')} Playground</button>
 <section class="mogHero"><span class="mogHost" aria-hidden="true"><img src="${mascots[state.mascot||0]?.[0]||'face.svg'}" alt=""><i>${icon('mic')}</i></span><small>Turnier · ${c.kick} · ${cupLV[lv][0]}</small><h1 lang="en">${c.name}</h1><p>${c.intro}</p>
 <details class="mogRules"><summary>So funktioniert’s</summary><p>Vor jeder Runde gibt es ein kurzes Warm-up, den ${c.prep[0]}, mit drei leichten Wörtern. Alle richtig: ${c.prep[2]}</p><p>Jede richtige Antwort bringt ${c.plus[0]} ${c.plus[1]}, eine sehr schnelle sogar doppelt. Jede falsche bringt ${c.minus[0]} ${c.minus[1]}. Auf ${cupLV[lv][0]} sind in den ersten beiden Runden ${cupFlags(c,0,lv)} erlaubt, im Finale ${cupFlags(c,2,lv)}. Die Wörter werden von Runde zu Runde schwerer. Wer zu viele sammelt, fliegt raus, und die Show beginnt von vorn.</p></details></section>
 <ol class="mogPath">${path}</ol>
 ${s.wins?`<p class="mogWins">${c.face} ${c.unit[s.wins===1?0:1]} bisher: <b>${s.wins}</b>${s.best?' · Bestes Finale: '+s.best+' '+c.plus[0]:''}</p>`:''}
 <button class="cta full cupCta" onclick="cupGo('${k}')">${fresh?'Show auf '+cupLV[cupLvl()][0]+' starten':c.stageWord+' '+(s.round+1)+' starten'} ${icon('arrow')}</button>
 ${fresh?'':`<button class="textAction" onclick="cupQuit('${k}')">Show abbrechen</button>`}
 ${s.wall.length?`<h2 class="playHead cupHead">${c.wall}<span>${s.wall.length}</span></h2>${cupPolaroids(k)}`:''}</div>`
}
function mogHub(){cupHub('mog')}
function cupQuit(k=cupKey){if(!confirm('Show wirklich abbrechen? Du startest dann wieder bei Runde 1.'))return;const s=cupState(k);s.round=0;s.who=null;s.log=[];save();cupHub(k)}
const mogQuit=()=>cupQuit('mog')
function cupGo(k=cupKey,skipPrep){
 cupKey=k;const c=cupShows[k],s=cupState(k)
 if(!s.who){s.who=c.stageCast?c.stageCast.map(g=>g[Math.floor(Math.random()*g.length)]):shuffle([0,1,2,3,4,5]).slice(0,3);s.round=0;s.log=[];s.tries++;s.lv=cupLvl()}
 const lv=cupLvOf(k),n=c.stages[s.round][3],flags=cupFlags(c,s.round,lv)
 if(!skipPrep){const ids=cupPool(k,s.round,3,true,lv).slice(0,3);if(ids.length<3)return notify('Noch zu wenige Wörter für dieses Turnier.');mog={key:k,lv,prep:true,round:s.round,who:c.cast[s.who[s.round]],ids,j:0,n:3,flags:99,red:0,hearts:0,sparks:0,busy:false,opts:cupOpts(ids[0]),at:0,bonus:0};save();show(8);drawMog();return}
 const bonus=mog?.prep&&mog.key===k&&mog.j>=mog.n?mog.bonus:0,ids=cupPool(k,s.round,n,false,lv)
 if(ids.length<n)return notify('Noch zu wenige Wörter für dieses Turnier.')
 mog={key:k,lv,round:s.round,who:c.cast[s.who[s.round]],ids,j:0,n,flags:flags+bonus,bonus,red:0,hearts:0,sparks:0,busy:false,opts:cupOpts(ids[0]),at:0}
 save();show(8);drawMog()
}
const mogGo=()=>cupGo('mog')
// Drei Antworten wie in Wordcraft (A, B, C); die richtige ist immer dabei
function cupOpts(id){const o=bossOptions(id).filter(x=>x!==id).slice(0,2);return shuffle([id,...o])}
function prepDone(){
 const m=mog,c=cupShows[m.key],perfect=m.red===0;m.bonus=perfect?1:0
 app.innerHTML=`<div class="playground mogPage" data-cup="${m.key}"><button class="back" onclick="cupHub('${m.key}')">${icon('back')} ${c.name}</button>
 <section class="box roundEnd prepEnd"><small>${c.prep[0]}</small><p class="bossBig" aria-hidden="true">${perfect?'✨':'👍'}</p>
 <p class="grade">${perfect?'Perfekt vorbereitet!':'Okay, das reicht.'}</p><p class="gradeLine">${perfect?c.prep[2]:'Ohne Bonus, aber bereit.'} Gleich geht’s los mit ${m.who[1]} ${m.who[0]}.</p>
 <button class="cta full againBtn cupCta" onclick="cupGo('${m.key}',true)">${c.stageWord} starten ${icon('arrow')}</button></section></div>`
}
// Fragekarte im einheitlichen System; im Live-Teil steht die Nachricht mit markiertem Ausdruck über der Frage
function cupQuestion(kick,count,id,withMsg){
 const p=cupPhrase(id),text=withMsg?mogMsg(id):'',at=text.toLowerCase().indexOf(p.toLowerCase())
 const bubble=text&&text.trim().toLowerCase()!==p.toLowerCase()?`<p class="mogQMsg" lang="en">${at<0?text:text.slice(0,at)+'<mark>'+text.slice(at,at+p.length)+'</mark>'+text.slice(at+p.length)}</p>`:''
 return qCard(id,kick+' · '+count,`${bubble}<p class="mogQAsk">Was bedeutet</p><h1 lang="en">${p}</h1>`,'mogQ')
}
const cupOptButtons=m=>`<div class="bossOpts">${m.opts.map(x=>`<button class="box choice" onclick="mogPick(${x},this)">${bank[x].a[1]}</button>`).join('')}</div>`
function drawMog(){
 const m=mog,c=cupShows[m.key],[face,name]=m.who,[,dt]=c.stages[m.round]
 if(m.prep&&m.j>=m.n)return prepDone()
 if(!m.prep&&(m.red>=m.flags||m.j>=m.n))return finishMog()
 const id=m.ids[m.j]
 if(m.prep){app.innerHTML=`<div class="playground mogPage" data-cup="${m.key}"><button class="back" onclick="cupHub('${m.key}')">${icon('back')} ${c.name}</button>
 <section class="mogTop prepTop mogSlim"><span class="mogFace" aria-hidden="true">${icon('star')}</span><span class="mogWho"><small>Warm-up · ${dt}</small><b>${c.prep[1]}</b><span>ohne Risiko</span></span></section>
 ${cupQuestion('Warm-up','Karte '+(m.j+1)+' / 3',id,false)}${cupOptButtons(m)}
 <p class="swResult" role="status" id="mogRes"></p><button class="textAction prepSkip" onclick="cupGo('${m.key}',true)">Warm-up überspringen</button></div>`;cupDrawn();return}
 const pct=Math.min(100,Math.round(100*m.hearts/(m.n*2)))
 app.innerHTML=`<div class="playground mogPage" data-cup="${m.key}"><button class="back" onclick="cupHub('${m.key}')">${icon('back')} ${c.name}</button>
 <section class="mogTop mogSlim"><span class="mogFace" id="mogFace" aria-hidden="true">${face}</span><span class="mogWho"><small>${dt} · ${c.stageWord} ${m.round+1}/3</small><b>${name}</b><span class="mogBar"><span aria-label="${m.hearts} ${c.plus[2]}">${c.plus[0]} ${m.hearts}</span><span aria-label="${m.red} von ${m.flags} ${c.minus[2]}">${c.minus[0].repeat(m.red)}${'<i class="slot"></i>'.repeat(Math.max(0,m.flags-m.red))}</span></span></span><span class="cupLive" aria-hidden="true"><i></i>Live</span></section>
 <div class="cupMeter" role="img" aria-label="${c.meter} ${pct} Prozent"><span>${c.meter}</span><i style="--p:${pct}%"></i></div>
 ${cupQuestion(name+' schreibt','Nachricht '+(m.j+1)+' / '+m.n,id,true)}${cupOptButtons(m)}
 <p class="swResult" role="status" id="mogRes"></p></div>`
 cupDrawn()
}
// Antworten immer ganz sichtbar; die Antwortzeit startet nach dem Zeichnen (für den Doppelpunkt bei schnellen Antworten)
function cupDrawn(){const o=document.querySelector('.bossOpts'),r=o?.getBoundingClientRect();if(r&&r.bottom>innerHeight-12)window.scrollBy(0,Math.min(r.top-8,r.bottom-innerHeight+12));if(mog)mog.at=performance.now()}
function mogPick(x,el){
 const m=mog;if(!m||m.busy||page!==8)return;m.busy=true
 const c=cupShows[m.key],id=m.ids[m.j],ok=x===id,fast=ok&&!m.prep&&performance.now()-m.at<[3000,2500,2000][m.round]*cupLVFAST[m.lv??1]
 const buttons=[...document.querySelectorAll('.bossOpts button')]
 buttons.forEach(b=>{b.disabled=true});el?.classList.add(ok?'yes':'no','tapHit')
 if(!ok)buttons[m.opts.indexOf(id)]?.classList.add('yes','reveal')
 if(ok){m.hearts+=fast?2:1;if(fast)m.sparks++;state.bonusXp=(state.bonusXp||0)+(m.prep?2:5)}else{m.red++;if(!state.errors.includes(id))state.errors.push(id)}
 const res=document.getElementById('mogRes')
 if(m.prep){if(res)res.innerHTML=ok?'✓ Sitzt!':`Fast · <b lang="en">${bank[id].a[0]}</b> = ${bank[id].a[1]}`}
 else if(res)res.innerHTML=ok?(fast?`✨ Doppelt! Zwei ${c.plus[2]}.`:c.plus[0]+' '+c.yes[(m.j+m.round)%c.yes.length]):`${c.minus[0]} ${c.no[(m.j+m.round)%c.no.length]} · <b lang="en">${bank[id].a[0]}</b> = ${bank[id].a[1]}`
 const face=document.getElementById('mogFace');face?.classList.add(ok?'laugh':'hurt')
 try{answerFeedback(ok);playAnswer(ok,0)}catch{}
 if(!m.prep&&typeof gameFx==='function')gameFx('boss',ok,face,fast)
 save();points.innerHTML=pointsLabel()
 setTimeout(()=>{if(mog!==m||page!==8)return;m.j++;m.busy=false;if(m.j<m.ids.length)m.opts=cupOpts(m.ids[m.j]);drawMog()},ok?(m.prep?700:1000):1800)
}
function finishMog(){
 const m=mog,k=m.key,c=cupShows[k],s=cupState(k),[face,name]=m.who,[,dt]=c.stages[m.round],out=m.red>=m.flags,final=m.round===2&&!out,lv=m.lv??1
 let head,line,btnTxt
 if(out){s.round=0;s.who=null;s.log=[];head=c.lose;line=c.loseLine(name);btnTxt='Neue Show'}
 else{s.log[m.round]=m.hearts+' '+c.plus[0];if(final){s.wins=(s.wins||0)+1;s.best=Math.max(s.best||0,m.hearts);s.wall.push({d:cupDay(),h:m.hearts,w:[...s.who],l:lv});s.wall=s.wall.slice(-24);s.round=0;s.who=null;s.log=[];state.bonusXp=(state.bonusXp||0)+cupLVXP[lv];head=c.win;line=c.winLine+' +'+cupLVXP[lv]+' XP Bonus!';btnTxt='Neue Show'}
  else{s.round++;const nx=c.cast[s.who[s.round]];head=c.pass;line=c.passLine(name,c.stages[s.round][1],nx[1]+' '+nx[0]);btnTxt=c.next}}
 save();points.innerHTML=pointsLabel()
 lastShare=`Chufflet · ${c.name} · ${cupLV[lv][0]}\n${face} ${dt} mit ${name}: ${head}\n${c.plus[0]} ${m.hearts} · ${c.minus[0]} ${m.red}${m.sparks?' · ✨ '+m.sparks:''}\n${appUrl}`
 app.innerHTML=`<div class="playground mogPage" data-cup="${k}"><button class="back" onclick="cupHub('${k}')">${icon('back')} ${c.name}</button>
 <section class="box roundEnd"><small>${dt} · ${name} · ${cupLV[lv][0]}</small><p class="bossBig" aria-hidden="true">${out?c.loseFace:final?c.face:face}</p>
 <p class="grade" lang="en">${head}</p><p class="gradeLine">${line}</p>
 <p class="xpLine">${c.plus[0]} ${m.hearts} · ${c.minus[0]} ${m.red}${m.sparks?' · ✨ '+m.sparks+'× doppelt':''}</p>
 <button class="cta full againBtn cupCta" onclick="cupGo('${k}')">${btnTxt} ${icon('arrow')}</button>
 <div class="endLinks"><button class="textAction" onclick="shareRound()">Ergebnis teilen</button><button class="textAction" onclick="show(7)">Playground</button><button class="textAction" onclick="show(0)">Zur Startseite</button></div></section></div>`
 mog=null
 if(final)cupCeremony(k,s.wall.length)
 else if(typeof checkLevelUp==='function')checkLevelUp()
}
// Siegerehrung: Preis antippen, er wird gehoben, Konfetti, kurze Vibration
function cupCeremony(k,n){
 const c=cupShows[k],el=document.createElement('div')
 el.className='cupCeremony';el.dataset.cup=k;el.setAttribute('role','dialog');el.setAttribute('aria-label',c.win)
 el.innerHTML=`<div class="cerCard"><small>${c.name} · ${n}. ${c.unit[0]}</small><h2 lang="en">${c.win}</h2><button class="cerPrize" aria-label="${c.prize[2]}">${icon(c.prize[0])}</button><p>${c.prize[2]}</p><button class="textAction cerClose">Weiter</button></div>`
 const close=()=>{el.remove();if(typeof checkLevelUp==='function')checkLevelUp()}
 el.querySelector('.cerPrize').onclick=e=>{const b=e.currentTarget;if(b.classList.contains('lifted'))return close();b.classList.add('lifted');el.querySelector('p').textContent='Gehört dir! '+c.prize[1]+' steht jetzt in deiner Vitrine. Tippe nochmal zum Weitermachen.';try{navigator.vibrate?.([30,40,60])}catch{};if(typeof fxRun==='function')fxRun('goal',c.win)}
 el.querySelector('.cerClose').onclick=close
 document.body.appendChild(el);setTimeout(()=>el.querySelector('.cerPrize')?.focus(),50)
}
function cupCard(k,big){
 const c=cupShows[k],s=k==='mog'?(state.mog||{who:null,wins:0}):(state.cupx?.[k]||{who:null,wins:0}),on=!!s.who,L=cupLvl()
 return `<button class="bossCard cupCard ${k}Card${k==='mog'?' mogCard':''}${big?'':' slim'}" data-cup="${k}" onclick="cupHub('${k}')"><span class="bossFace" aria-hidden="true">${c.face}</span><span><small>Turnier · ${c.kick}${s.wins?' · '+s.wins+' '+c.unit[s.wins===1?0:1]:''}</small><b lang="en">${c.name}</b><span>${on?'Weiter mit '+c.stageWord+' '+(s.round+1)+' von 3 · '+cupLV[Number.isInteger(s.lv)?s.lv:1][0]:'3 Runden · '+cupLV[L][0]+' · Sieg:&nbsp;+'+cupLVXP[L]+'&nbsp;XP'}</span></span>${icon('arrow')}</button>`
}
function mogCard(){return cupCard('mog',1)}
// 5.92: Startseite zeigt unter dem Laufband zwei Turniere, laufende Shows zuerst
function homeCups(){const ks=[...cupKeys].sort((a,b)=>!!cupState(b).who-!!cupState(a).who).slice(0,2);return `<section class="homeCups" aria-label="Turniere"><h2 class="cupHomeHead"><span>Turniere</span><button class="textAction" onclick="show(7)">Alle ${cupKeys.length+1}</button></h2>${ks.map(k=>cupCard(k,1)).join('')}</section>`}
function cupCards(){
 const open=cupKeys.slice(0,3),rest=cupKeys.slice(3),wins=cupKeys.reduce((n,k)=>n+(cupState(k).wins||0),0),live=cupKeys.filter(k=>cupState(k).who).length
 return cupLevelBar()+`<p class="cupSummary"><span><b>${wins}</b> ${wins===1?'Sieg':'Siege'}</span><span><b>${live}</b> ${live===1?'laufende Show':'laufende Shows'}</span><span><b>${cupKeys.length}</b> Turniere</span></p><div class="cupList">${open.map(k=>cupCard(k,1)).join('')}<details class="moreCups"><summary><span>+${rest.length} weitere Turniere</span><small>${rest.map(k=>cupShows[k].face).join(' ')}</small></summary>${rest.map(k=>cupCard(k)).join('')}</details></div>`
}
function cupVitrine(){
 const rows=cupKeys.filter(k=>(k==='mog'?state.mog:state.cupx?.[k])?.wall?.length)
 return `<h2>Turnier-Vitrine</h2><p class="hint">${rows.length?'Jeder Turniersieg bekommt ein Erinnerungsfoto.':'Gewinne ein Turnier im Playground, dann steht hier dein erstes Erinnerungsfoto.'}</p>`+rows.map(k=>`<p class="cupWallHead">${cupShows[k].wall}</p>${cupPolaroids(k,12)}`).join('')
}
