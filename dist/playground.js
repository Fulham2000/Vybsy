const games={
 daily:['Daily Five','Fünf Karten aus Fehlern, Wiederholungen und neuen Ausdrücken'],
 listen:['Say What?','Hören und die Bedeutung erkennen'],
 flip:['Flip It','Vom Deutschen ins Englische'],
 talk:['Talk Back','Eine passende Antwort im Dialog finden'],
 gap:['Fill the Gap','Das fehlende Wort im Satz ergänzen'],
 rush:['Quick & Dirty','60 Sekunden · jeder Treffer zählt'],
 fake:['Spot the Fake','Das falsche Übersetzungspaar finden'],
 flash:['Flashback','Deine Karten von vor 7, 14 oder 30 Tagen'],
 spell:['Spellbound','Die fehlenden Buchstaben eintippen'],
 recall:['No Clues','Selbst übersetzen und aufdecken'],
 death:['Sudden Death','Gemischte Fragen bis zum ersten Fehler'],
 rusty:['Rusty Words','Richtig gelernt, seit mindestens 14 Tagen nicht geübt'],
 fresh:['Fresh Blood','Noch nie beantwortete Karten'],
 close:['Close Call','Zuletzt richtig, aber über 8 Sekunden gebraucht'],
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
const bestLabels={legacy:'Archiv · Classic & weitere Runden bis V20',...Object.fromEntries(Object.entries(games).map(([k,v])=>[k,v[0]])),survival:'Survival',spin:'Quick Spin',review:'Replay',mistakes:'My Bad!',favorites:'Heart Eyes',broken:'Heartbreak Club'}
function bestKey(g){
 return g.mode&&g.mode!=='classic'?g.mode:({'Survival':'survival','Quick Spin':'spin','Replay':'review','My Bad!':'mistakes','Heart Eyes':'favorites','Heartbreak Club':'broken'})[g.name]||'classic'
}
const gapSet=new Set(gapIds)
const spellIds=allCards.filter(id=>wordsOf(bank[id].a[0])[0]?.[0].length>=4)
const spellSet=new Set(spellIds)
const todayCard=()=>allCards[(Math.floor(Date.parse(dayKey())/86400000)*137)%allCards.length]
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
 const ids=[...new Set([...shuffle(state.errors).slice(0,2),...shuffle(dueIds()).slice(0,2),...shuffle(pool.close).slice(0,1),...shuffle(pool.fresh),...shuffle(allCards)])].slice(0,5)
 state.five={day:dayKey(),ids};save();return state.five
}
function playground(){
 const pools=personalPools(),daily= dailySet(),word=bank[todayCard()]
 const row=k=>`<button class="exercise" onclick="launch('${k}')"><span><b>${games[k][0]}</b><span>${games[k][1]}</span></span>${pools[k]?'<small>'+pools[k].length+'</small>':''}${icon('arrow')}</button>`
 const group=(title,keys)=>'<h2>'+title+'</h2><div class="box playList">'+keys.map(row).join('')+'</div>'
 app.innerHTML=`<div class="playground"><button class="back" onclick="show(0)">${icon('back')} Home</button><h1>The Playground</h1>
 <button class="dailyPlay" onclick="launch('daily')"><span><small>${pretty(dayKey())}</small><b>Daily Five</b> ${daily.score!=null?'Heute '+daily.score+'/5 · Noch einmal':'Dein persönlicher Mix · 5 Fragen'}</span>${icon('arrow')}</button>
 ${group('Üben',['listen','flip','talk','gap','spell','recall'])}
 ${group('Challenges',['rush','fake','death'])}
 ${group('Für dich',['flash','rusty','fresh','close'])}
 <section class="box"><small>Slang of the Day</small><h2 lang="en">${word.a[0]}</h2>${word.a[1]}<p lang="en">${word.a[2]}</p><button class="sample" onclick="speak(${word.i})">${icon('sound')} Anhören</button></section>
 <details class="box"><summary>Personal Best</summary>${Object.entries(state.pbs).filter(([k])=>bestLabels[k]).map(([k,b])=>'<p>'+bestLabels[k]+' · '+b.score+(['rush','death','survival'].includes(k)?' Treffer':' / '+b.total)+' · '+pretty(b.day)+'</p>').join('')||'<p>Schließe deine erste Übung ab.</p>'}</details></div>`
}
function chooseCategory(t){
 const list=['classic','flip','listen','mix']
 show(8)
 app.innerHTML=`<div class="playground"><button class="back" onclick="show(0)">${icon('back')} Home</button><h1>${topics[t]}</h1><p>75 Karten · Übungsart wählen</p><div class="box playList">${list.map(k=>`<button class="exercise" onclick="start(${t},'${k}')"><span><b>${games[k][0]}</b><span>${games[k][1]}</span></span>${state.lastMode===k?'<small>Zuletzt</small>':''}${icon('arrow')}</button>`).join('')}</div></div>`
}
function launch(k){
 if(k==='daily'&&state.game?.mode===k&&state.game.day===dayKey()&&!(state.game.j===4&&state.game.pick!==undefined))return show(4)
 const pool={talk:replies,gap:gapIds,spell:spellIds,...personalPools()}[k]||allCards
 if(!pool.length)return notify(k==='fresh'?'Alle Karten schon gespielt.':'Noch keine passenden Karten. '+games[k][1])
 const ids=k==='daily'?[...dailySet().ids]:shuffle(pool).slice(0,k==='bonus'?1:k==='death'||k==='rush'?pool.length:10)
 state.game={mode:k,name:games[k][0],ids,j:0,combo:0,wrong:0,score:0,elapsed:0,day:dayKey()}
 if(k==='rush')state.game.deadline=Date.now()+60000
 save();show(4)
}
function kind(g,id){
 if(g.mode==='gap'&&!gapSet.has(id))return 'classic'
 if(['daily','mix','bonus','death'].includes(g.mode)){
  const k=['flip','gap','classic','fake','spell'][g.mode==='bonus'&&!g.oldBonus?id%5:g.j%5]
  if(k==='gap'&&!gapSet.has(id)||k==='spell'&&!spellSet.has(id))return 'classic'
  return k
 }
 return ['flash','rusty','fresh','close','rush'].includes(g.mode)?'classic':g.mode||'classic'
}
function target(id,spell=false){
 const text=bank[id].a[spell?0:2],m=(!spell&&gapWords[id])||wordsOf(text)[0],word=m[0]
 const missing=spell?word.slice(1,-1):word
 return {text:text.slice(0,m.index)+(spell?word[0]+'·'.repeat(missing.length)+word.at(-1):'____')+text.slice(m.index+word.length),missing}
}
function prepare(g,id,k){
 const seen=new Set(),opts=[id]
 const label=i=>k==='gap'?target(i).missing.toLowerCase():bank[i].a[k==='talk'||k==='flip'?0:1].trim().toLowerCase()
 seen.add(label(id))
 const pool=k==='talk'?replies:k==='gap'?gapIds:decks[bank[id].t]
 // Harte Distraktoren: ähnliche Form (Frage, Artikel, Ausruf), ähnliche Länge, gemeinsame Wörter
 const raw=i=>bank[i].a[k==='flip'?0:1].trim(),words=s=>new Set(s.toLowerCase().match(/[\p{L}’']{4,}/gu)||[])
 const form=s=>[/\?$/.test(s),/^(ein|eine|einen|einem|einer|der|die|das|a|an|the)\b/i.test(s),/!$/.test(s)]
 const ref=raw(id),refForm=form(ref),refWords=words(ref)
 const score=i=>{const s=raw(i),f=form(s);let n=(f[0]===refForm[0]?3:0)+(f[1]===refForm[1]?2:0)+(f[2]===refForm[2]?1:0)-Math.abs(s.length-ref.length)/10;for(const w of words(s))if(refWords.has(w))n+=1.5;return n+Math.random()*(state.level===2?.3:1.5)}
 const ordered=k==='talk'||k==='gap'||state.level===0?shuffle(pool):pool.map(i=>[score(i),i]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])
 for(const i of ordered){
  if(seen.has(label(i))||bank[i].a[0]===bank[id].a[0]||bank[i].a[1]===bank[id].a[1])continue
  if(k==='talk'&&bank[i].t===bank[id].t)continue
  seen.add(label(i));opts.push(i);if(opts.length===3)break
 }
 if(k==='fake')g.decoy=shuffle(decks[bank[id].t]).find(i=>!opts.includes(i)&&opts.every(o=>bank[o].a[1]!==bank[i].a[1]))
 g.gapV2=true;g.opts=shuffle(opts);save()
}
function exerciseBody(g,id,k){
 const [en,de]=bank[id].a
 const box=(label,text,below='')=>`<section class="box"><div class="row"><small>${label}</small>${heart(id)}</div><h1>${text}</h1>${below}</section>`
 const choices=fn=>g.opts.map(i=>`<button class="box choice" onclick="pick(${i})">${fn(i)}</button>`).join('')
 const german=()=>choices(i=>bank[i].a[1]),english=()=>choices(i=>bank[i].a[0])
 if(k==='listen')return box('Say What?','<button class="cta" onclick="speak('+id+')">'+icon('sound')+' Anhören</button>','<button class="textAction" onclick="textFallback()">Kein Ton? Als Text üben</button>')+german()
 if(k==='flip')return box('Wie heißt das auf Englisch?',de)+english()
 if(k==='talk')return box('Wie antwortest du?',bank[id-1].a[0],'<button class="textAction" onclick="speak('+(id-1)+')">Frage anhören</button>')+english()
 if(k==='gap')return box('Welches Wort fehlt?',target(id).text,'<p>'+de+'</p>')+choices(i=>target(i).missing.toLowerCase())
 if(k==='fake')return box('Spot the Fake','Welches Paar ist falsch?')+choices(i=>bank[i].a[0]+'<span class="pairDe">'+bank[i===id?g.decoy:i].a[1]+'</span>')
 if(k==='spell')return box('Ergänze die Buchstaben',target(id,true).text,'<p>'+de+'</p>')+`<form class="spellForm" onsubmit="checkSpell(this);return false"><input name="letters" aria-label="Fehlende Buchstaben" placeholder="Fehlende Buchstaben" required maxlength="70" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="cta full">Prüfen</button></form>`
 if(k==='recall')return box('Was bedeutet das?',en)+`<button class="cta full" onclick="this.hidden=true;this.nextElementSibling.hidden=false">Aufdecken</button><div hidden><h3>${de}</h3><button class="box choice" onclick="pick(${id})">Gewusst</button><button class="box choice" onclick="pick(${g.opts.find(i=>i!==id)})">Noch üben</button></div>`
 return entry(id,false)+'<small>Was bedeutet das?</small>'+german()
}
function checkSpell(form){
 const g=state.game,id=g.ids[g.j]
 const v=form.elements.letters.value.trim().toLowerCase()
 if(!v)return
 pick([target(id,true).missing,bank[id].a[0],wordsOf(bank[id].a[0])[0][0]].some(w=>w.toLowerCase()===v)?id:g.opts.find(i=>i!==id))
}
function textFallback(){state.game.textOnly=true;stopSpeech();save();quiz()}
function exerciseFeedback(g,id,k){
 const [en,de]=bank[id].a
 const right=g.pick===id
 let answer=de
 if(k==='gap')answer=target(id).missing+' · '+de
 if(k==='spell')answer=target(id,true).missing+' · '+de
 if(k==='talk')answer=bank[id-1].a[1]+' — '+de
 if(k==='fake'||k==='flip')answer=en+' → '+de
 const wrong=k==='classic'||k==='listen'?bank[g.pick].a[1]:k==='gap'?target(g.pick).missing:k==='flip'||k==='talk'?bank[g.pick].a[0]:k==='fake'?bank[g.pick].a[0]+' war richtig zugeordnet.':''
 return entry(id,false)+'<div id="jump"></div><p class="result" role="status">'+(right?'Richtig! +10 XP · ':('<span class="missed">'+(wrong?'Deine Wahl · '+wrong:'Noch üben')+'</span>Lösung · '))+answer+'</p>'
}
let rushTimer
function tickRush(){
 clearInterval(rushTimer)
 const g=state.game
 if(page!==4||!g?.deadline)return
 const left=Math.ceil((g.deadline-Date.now())/1000)
 if(left<=0)return finishPlay(g)
 const timerEl=document.getElementById('rushTime')
 if(timerEl)timerEl.textContent=left+' s · '+g.score+' richtig'
 rushTimer=setTimeout(tickRush,250)
}
function finishPlay(g){
 clearTimeout(rushTimer);stopSpeech();started=0
 const n=Math.min(g.ids.length,g.j+Number(g.pick!==undefined)),key=bestKey(g)
 const best=recordBest(g,n)
 state.game=null;save();window.scrollTo(0,0)
 app.innerHTML=`<section class="box"><small>${g.name}</small><h1>${g.score} / ${n} richtig</h1><p>+${g.score*10} XP${best?' · Personal Best':''}</p>
 ${g.score<n&&state.errors.length?'<button class="box choice" onclick="start(errors)">Offene Fehler üben</button>':''}
 ${key!=='bonus'?'<button class="box choice" onclick="launch(\'bonus\')">One More Thing · Bonusfrage</button>':''}
 <button class="cta" onclick="show(0)">Zur Startseite</button> <button class="textAction" onclick="show(7)">Playground</button></section>`
}

function recordBest(g,n){
 const key=bestKey(g)
 const timed=['rush','death','survival'].includes(key)
 const pb=state.pbs[key]
 const best=g.score>0&&key!=='bonus'&&(!pb||(timed?g.score>pb.score:g.score*pb.total>pb.score*n||g.score*pb.total===pb.score*n&&n>pb.total))
 if(best){state.pbs[key]={score:g.score,total:n,day:dayKey()};g.newBest=true}
 if(key==='daily'&&g.day===state.five?.day)state.five.score=Math.max(state.five.score||0,g.score)
 return g.newBest===true
}
