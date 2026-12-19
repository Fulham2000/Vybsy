// Local calendar days, including across daylight-saving changes.
const dayKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function shift(day,n){const d=new Date(day+'T12:00:00'); d.setDate(d.getDate()+n);return dayKey(d)}
// Streak-Freeze: verpasste Tage zwischen letztem aktivem Tag und heute (ohne heute), höchstens 9
function missedDays(last,day){if(!last||last>=day)return 0;let n=0;while(n<9&&shift(last,n+1)<day)n++;return n}
function streakAlive(p,day=dayKey()){const m=missedDays(p.last,day);return !!p.last&&m<=(p.freezes||0)}
const pretty=d=>d?.split('-').reverse().join('.')||'–'
const pct=(a,n)=>n?Math.round(a*100/n)+' %':'–'
const secs=(ms,n=1)=>n?(ms/n/1000).toLocaleString('de-DE',{maximumFractionDigits:2})+' s':'–'
const intervals=[1,3,7,14,30]
const levels=['Who Dis?','Send Help','Work in Progress','Looking Good','Big Brain','Zombie Mode']
const levelInfo=['Noch nicht abgefragt','Unsicher','Im Lernprozess','Gut gelernt','Langfristig beherrscht','Wiederholung fällig']
const daily=[10,20,30,50,75,100,150,250,500]
const combos=[5,10,20,30,50,75,100,150,200]
const prizes=['Barely Awake','Banana Brain','Golden Sock','Platinum Toilet Roll','Pizza Professor','Big Brain Energy','Touch Grass','Not Human','Get a Life']
const streaks=['Warm Up','Hot Stuff','No Mistakes, Just Vibes','Certified Genius','Built Different','Main Character','God Mode','Suspiciously Smart','Final Boss']
const secrets=['Bathroom Scholar','Vampire','Last Orders','Back From The Dead','Serial Heartbreaker','Hopeless Romantic','Professional Clown','Plot Twist','Windows 95']
const clues=['Quick Spin in unter 60 Sekunden beendet','Zwischen 3 und 4 Uhr trainiert','Samstag ab 23 Uhr trainiert','Nach mindestens 30 Tagen zurück','50 Ausdrücke im Heartbreak Club','50 Ausdrücke in Heart Eyes','Dasselbe Wort fünfmal verfehlt','Danach dreimal in Folge richtig','Über eine Minute für eine Antwort']
const titles=['Tea Dealer','Human CAPTCHA','VAR Survivor','Couch Potato','Cringe Lord','Bodega Boss','Cassette King','Santa’s Worst Nightmare','Avocado Toast CEO','Certified Delulu','Aura Overlord','Red Flag Collector','Swipe Victim','Left on Read', 'Deadlift Legend','Meeting Survivor','Regret Collector','Roast Royalty','Budget Ghost','Eggspert']
titles.push(...["Routine Royalty", "Certified Unc", "Slop Detective", "Quirk Collector", "Plot Survivor", "Monday Master", "Scene Stealer"])
titles.push('Lord of the Dings','Gator Getaway','Pete the Pigeon')
titles.push('Cafecito Kingpin','Kerfuffle Captain')
const ranks=['Original','Gold','Holo']
const icons=['☕','🍌','🧦','🧻','🍕','🧠','🌱','🛸','💀','🔥','🌶️','🎆','🎓','🚀','📸','👑','🕵️','👾','🚽','🦇','🍻','🧟','💔','❤️','🤡','🎭','🐌']
const dailyLines=['Der Kaffee hat bestanden.','Schale ab. Hirn an.','Die zweite Socke bleibt vermisst.','Eine Rolle für die Ewigkeit.','Magna cum Salami.','Dein Gehirn verlangt eine Gehaltserhöhung.','Der Rasen vermisst dich.','Der CAPTCHA-Test wird wiederholt.','Du hast Englisch gelernt. Jetzt geh bitte raus.']
const ghostLines=[
 "Der Tee ist noch warm. Der Earl nicht.",
 "Die KI hat dein Testament vervollständigt.",
 "Der Schiri pfeift. Das EKG auch.",
 "Du bist noch da? fragt jetzt auch der Bestatter.",
 "Letzte Worte, aber mit gutem Outfit.",
 "Die Miete läuft nach dem Ableben weiter.",
 "Das Tape hat länger gehalten als die Band.",
 "Der letzte Wunschzettel ging ans Nachlassgericht.",
 "Dein Grab braucht noch eine Haftpflicht.",
 "Der Dresscode für die Beerdigung ist leider nicht optional.",
 "Aura bleibt. Puls ist vergänglich.",
 "Bis dass der Tod euch entmatcht.",
 "Das Date war tot. Das Profil ist noch aktiv.",
 "Die erste Nachricht kam vom Nachlassverwalter.",
 "Leg Day fällt aus. Die Totenstarre reicht.",
 "Das Meeting hätte eine Grabrede sein können.",
 "Der Kater steht schon im Testament.",
 "Dein inneres Kind hat dich enterbt.",
 "Sogar der Sensenmann bietet Ratenzahlung an.",
 "Der letzte Brunch war im Preis der Trauerfeier enthalten.",
 "Selbst die letzte Ruhe ist jetzt durchoptimiert.",
 "Die Jugend ist tot. Du kennst noch die Adresse.",
 "Die Traueranzeige hatte sechs Finger.",
 "Die rote Flagge wurde auf halbmast gesetzt.",
 "Der Plot Twist stand schon im Testament.",
 "Der Montag hat ein wasserdichtes Alibi.",
 "Der Abspann läuft. Du improvisierst noch.",
 "Die Erben streiten sich ums Dingsbums.",
 "Dein letzter Wille? Ein Speicherpunkt vor der Palme.",
 "Die Band ist längst tot. Der Soundcheck läuft noch."
]
const hiddenLoot=[
 ['Flatliner','Ein Puls ist optional.','Eine richtige Antwort in höchstens einer Sekunde','Der Notarzt war noch beim Schuheanziehen.'],
 ['Séance','Ruf etwas längst Vergessenes zurück.','Nach mindestens 14 Tagen eine Karte wieder gewusst','Das Wort hat durch den Tisch geklopft.'],
 ['Grave Shift','Wenn die Stadt schläft, zählt jede Antwort.','Zehn richtige Antworten zwischen Mitternacht und 5 Uhr in einer Nacht','Die Sonne hat ein Alibi. Du nicht.'],
 ['Lucky 13','Zähl die Treffer. Meide Leitern.','13 richtige Antworten in Folge','Der Fluch hat sich krankgemeldet.'],
 ['Dead Cert','Ein Wort. Keine Zweifel.','Eine Karte mindestens fünfmal beantwortet und immer richtig','Der Zweifel starb eines natürlichen Todes.'],
 ['Second Opinion','Manchmal braucht es einen zweiten Befund.','Nach mindestens drei Fehlversuchen dieselbe Karte richtig beantwortet','Die erste Diagnose lautete hoffnungslos.'],
 ['Ghost Writer','Lass eine ganze Kategorie spuken.','Einen Ghost-Sticker gesammelt','Dein Vokabelheft ist jetzt ein Spukhaus.'],
 ['Full Moon','Ein ganzer Monat passt in einen Tag.','31 richtige Antworten an einem Tag','Der Werwolf hat heute Vokabeldienst.'],
 ['The Undertaker','Sammle für jedes Thema ein Original.','Alle Original-Sticker gesammelt','Alle Themen unter der Erde. Und du lernst immer noch.'],
 // 5.92: sieben neue Secrets, zusammen 25
 ['Night Shift Regular','Komm wieder. Und wieder. Und wieder.','30 Tage in Folge gelernt','Der Kalender hat aufgegeben, dich zu warnen.'],
 ['Crowd Pleaser','Das Publikum tobt, die Kamera läuft.','Ein Turnier gewonnen','Der Applaus hallt noch durch die Gruft.'],
 ['Grand Tour','Jede Ecke der Stadt hat dich schon gesehen.','In jeder Kategorie mindestens eine Karte gewusst','Kein Viertel ist mehr sicher vor dir.'],
 ['Haunted Library','Hier spukt es zwischen den Regalen.','500 Karten gelernt','Die Bibliothekarin flüstert deinen Namen.'],
 ['Centurion','Hundert sind keine Zahl, sondern ein Statement.','100 richtige Antworten an einem Tag','Die Sanduhr hat um Gnade gebeten.'],
 ['Boss Slayer','Der Boss hat schon schlechter geschlafen.','Einen Boss der Woche besiegt','Der Boss bucht jetzt Nachhilfe.'],
 ['Top Shelf','Ganz oben ist die Luft dünn.','Ein Turnier auf C1 gewonnen','Selbst der Sensenmann nickt anerkennend.']
]
secrets.push(...hiddenLoot.map(x=>x[0]))
clues.push(...hiddenLoot.map(x=>x[2]))
const whispers=['Eine Minute Privatsphäre reicht.','Wenn selbst die Fledermäuse müde sind.','Samstag kurz vor Mitternacht.','Manche Comebacks dauern einen Monat.','Ein halbes Hundert gebrochene Herzen.','Ein halbes Hundert Favoriten.','Ein Wort, fünf kleine Katastrophen.','Nach dem Clown kommt die Revanche.','Lass dir für eine Antwort sehr viel Zeit.',...hiddenLoot.map(x=>x[1])]
const epitaphs=['Die Sitzung war produktiv.','Dein Schlafrhythmus wird im engsten Kreis beigesetzt.','Letzte Runde. Das sagt jeder.','Die Traueranzeige war schon bezahlt.','Der Kardiologe bestellt einen zweiten Dienstwagen.','Die roten Flaggen ergeben schon eine Tagesdecke.','Die Manege schweigt betroffen.','Der Clown hat den Zirkus geerbt.','Die Sanduhr hat ihr Testament gemacht.',...hiddenLoot.map(x=>x[3])]
function ghostArt(i,topic=false){
 const tint=['#cbb6ff','#ffae96','#9de5d9','#ffe28c'][i%4]
 return `<svg class="pic ghostPic" aria-hidden="true" viewBox="0 0 60 60"><path fill="${tint}" d="M5 50V26a21 21 0 0 1 42 0v24l-7-5-7 7-7-7-7 7-7-7Z"/><path d="M16 22v5m15-5v5m-12 6q5 ${i%2?7:-5} 10 0M47 4v10m-5-5h10"/><g transform="translate(30 30) scale(.48)">${drawings[topic?i:[19,7,16,10,11,12,26,23,25,20,1,6,2,4,22,27,9,15,8,28,0,3,18,14,31][i]??drawings[0]]}</g></svg>`
}
function ghostCount(t){return decks[t].filter(id=>state.progress.words[id]?.ok>=2).length}
function secretCheck(day,won,w={},speed,back){
 const p=state.progress
 const tests=[speed>0&&speed<=1000,w.recallGap>=14,state.records.night?.[day]>=10,state.best>=13,w.n>=5&&w.ok===w.n,back>=3,
 topics.some((_,i)=>p.badges['g'+i]),p.days[day]?.ok>=31,topics.every((_,i)=>p.badges['h'+3*i]),
 p.run>=30||p.top>=30,typeof cupKeys!=='undefined'&&cupKeys.some(k=>(k==='mog'?state.mog:state.cupx?.[k])?.wins>0),
 topics.every((_,t)=>decks[t]?.some(id=>p.words[id]?.ok>0)),state.learned.length>=500,p.days[day]?.ok>=100,(state.boss?.wins||0)>0||state.boss?.won===true,
 typeof cupKeys!=='undefined'&&cupKeys.some(k=>(k==='mog'?state.mog:state.cupx?.[k])?.wall?.some(e=>e.l===3))]
 tests.forEach((yes,i)=>{if(yes)milestone('s'+(i+9),day,won)})
}
function secretShelf(){
 const b=state.progress.badges
 return '<h2>Secrets</h2><p class="hint">'+(state.dark?'Die Toten schweigen. Diese Karten geben Hinweise.':'Öffne eine Karte für einen Hinweis.')+'</p>'+secrets.map((name,i)=>{
 const date=b['s'+i]
 return `<details class="secretCase ${date?'found':''}"><summary><span>${date?ghostArt(i):String(i+1).padStart(2,'0')}</span><div><b>${date?name:'Secret '+String(i+1).padStart(2,'0')}</b><div>${date?clues[i]:'Hinweis anzeigen'}</div></div></summary><p>${date?(state.dark?epitaphs[i]+' ':'')+'Freigeschaltet am '+pretty(date):state.dark?whispers[i]:clues[i]}</p></details>`
 }).join('')
}
function readProgress(raw){
 const p={words:{},days:{},badges:{},last:'',run:0,top:0,freezes:0,frozen:[],over:[],perfect:[],perfect75:[],fast:[],fastBySize:{5:[],10:[],20:[]}}
 if(raw&&typeof raw==='object'){
  for(const name of ['words','days','badges'])if(raw[name]&&typeof raw[name]==='object'){
   for(const [k,v] of Object.entries(raw[name])){
    if(name==='words'&&bank[+k]&&Number.isInteger(v?.lv)&&v.lv>=0&&v.lv<=5){
     const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)
     p.words[k]={...v,last:validDate(v.last)?v.last:'',due:validDate(v.due)?v.due:dayKey()}
     for(const field of ['n','ok','row','miss'])if(!Number.isSafeInteger(v[field]))p.words[k][field]=0
    }
    if(name==='badges'&&/^[dsthg]\d+$/.test(k)&&/^\d{4}-\d\d-\d\d$/.test(v))p.badges[k]=v
    if(name==='days'&&/^\d{4}-\d\d-\d\d$/.test(k)&&v&&typeof v==='object'){
     const pair=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isSafeInteger)?a:[0,0]
     const d=p.days[k]={words:{}}
     for(const field of ['n','ok','time','timed','best'])d[field]=Number.isFinite(v[field])?v[field]:0
     for(const field of ['first','late','early','recall'])d[field]=pair(v[field])
     d.topics=topics.map((_,i)=>pair(v.topics?.[i]))
     d.hours=Array.from({length:24},(_,i)=>pair(v.hours?.[i]))
     for(const [id,row] of Object.entries(v.words||{}))if(bank[+id])d.words[id]=pair(row)
    }
   }
  }
  for(const key of ['over','perfect','perfect75','fast'])if(Array.isArray(raw[key]))p[key]=raw[key].filter(x=>bank[x?.id]&&Number.isFinite(x.value)&&/^\d{4}-\d\d-\d\d$/.test(x.date)).slice(0,9)
  for(const size of [5,10,20]){
   const rows=raw.fastBySize?.[size]
   if(Array.isArray(rows))p.fastBySize[size]=rows.filter(x=>Number.isInteger(x?.id)&&bank[x.id]&&Number.isFinite(x.value)&&x.value>0&&/^\d{4}-\d\d-\d\d$/.test(x.date)).slice(0,9)
  }
  if(typeof raw.latest?.key==='string'&&/^[dsthg]\d+$/.test(raw.latest.key)&&/^\d{4}-\d{2}-\d{2}$/.test(raw.latest.date))p.latest={key:raw.latest.key,date:raw.latest.date}
  if(p.days[raw.last])p.last=raw.last
  p.run=Number(raw.run)||0;p.top=Number(raw.top)||0
  if([0,1,2].includes(raw.freezes))p.freezes=raw.freezes
  if(Array.isArray(raw.frozen))p.frozen=raw.frozen.filter(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)).slice(-30)
 }
 return p
}
function tier(id,today=dayKey()){
 const w=state.progress.words[id]
 if(!w)return state.errors.includes(id)?1:state.learned.includes(id)?2:0
 if(!w.lv)return 1
 if(w.due<=today)return 5
 return w.lv===5?4:w.lv>=3?3:2
}
function dueIds(date=dayKey()){
 return Object.keys(state.progress.words).map(Number).filter(i=>state.progress.words[i].due<=date).sort((a,b)=>state.progress.words[a].due.localeCompare(state.progress.words[b].due))
}
function milestone(k,day,won){
 const p=state.progress
 if(!p.badges[k]){p.badges[k]=day;won.push(k)}
}
function stickerCheck(t,day,won){
 const ids=decks[t],seen=ids.filter(i=>state.learned.includes(i)).length
 if(ghostCount(t)>=10)milestone('g'+t,day,won)
 if(seen>=25)milestone('h'+(3*t),day,won)
 if(seen===ids.length){
  milestone('h'+(3*t+1),day,won)
  if(ids.every(i=>tier(i,day)===4))milestone('h'+(3*t+2),day,won)
 }
}
function heartCheck(day,won){
 if(state.broken.length>=50)milestone('s4',day,won)
 if(state.fav.length>=50)milestone('s5',day,won)
}
function updateProgress(g,id,ok,ms,now=new Date()){
 const p=state.progress,t=bank[id].t,date=dayKey(now),hour=now.getHours(),won=[]
 const day=p.days[date]??={n:0,ok:0,time:0,timed:0,topics:topics.map(()=>[0,0]),hours:Array.from({length:24},()=>[0,0]),first:[0,0],late:[0,0],early:[0,0],recall:[0,0],best:0,words:{}}
 while(day.topics.length<topics.length)day.topics.push([0,0])
 const fresh=!p.words[id]&&!g.known
 const w=p.words[id]??={lv:0,n:0,ok:0,miss:0,row:0}
 const pair=a=>{a[0]+=Number(ok);a[1]++}
 if(fresh)pair(day.first)
 if(w.last&&shift(w.last,7)<=date)pair(day.recall)
 if(g.j<5)pair(day.early)
 if(g.j>=15)pair(day.late)
 day.n++;day.ok+=Number(ok);day.best=Math.max(day.best,g.combo)
 pair(day.topics[t]);pair(day.hours[hour]);pair(day.words[id]??=[0,0])
 if(ms>0){day.time+=ms;day.timed++}
 if(ms>0&&Number.isFinite(ms)){
  w.longestMs=Math.max(w.longestMs||0,ms)
  w.clockMs=(w.clockMs||0)+ms
  w.clockN=(w.clockN||0)+1
 }
 if(ok){
  w.bestCombo=Math.max(w.bestCombo||0,g.combo)
  const gap=(Date.parse(date)-Date.parse(w.last))/86400000
  if(gap>=7)w.recallGap=Math.max(w.recallGap||0,gap)
 }
 w.n++;w.ok+=Number(ok);w.last=date
 if(ok){
  if(!w.lv||w.due<=date){
   if(w.lv===4)w.masteredAt??=w.n
   w.lv=Math.min(5,w.lv+1)
   w.due=shift(date,intervals[w.lv-1])
  }
  if(w.miss>=5&&++w.row>=3)milestone('s7',date,won)
 }else{
  w.lv=0;w.miss++;w.row=0;w.due=shift(date,1)
  if(w.miss>=5)milestone('s6',date,won)
 }
 if(p.last!==date){
  if(p.last&&shift(p.last,30)<=date)milestone('s3',date,won)
  const missed=missedDays(p.last,date)
  if(p.last&&missed>0&&missed<=(p.freezes||0)){
   p.freezes-=missed;for(let k=1;k<=missed;k++)p.frozen.push(shift(p.last,k));p.frozen=p.frozen.slice(-30)
   p.run++;setTimeout(()=>typeof notify==='function'&&notify('🧊 Streak-Freeze eingesetzt. Deine Serie lebt: '+p.run+' Tage!'),900)
  }else p.run=p.last===shift(date,-1)?p.run+1:1
  if(p.run%7===0&&(p.freezes||0)<2){p.freezes=(p.freezes||0)+1;setTimeout(()=>typeof notify==='function'&&notify('🧊 Streak-Freeze verdient! Er rettet deine Serie an einem freien Tag.'),1400)}
  p.top=Math.max(p.run,p.top);p.last=date
 }
 const push=(list,value,dir)=>{list.push({id,date,value});list.sort((a,b)=>dir*(a.value-b.value));list.splice(9)}
 if(g.lost)push(p.over,g.lost,-1)
 if(hour===3)milestone('s1',date,won)
 if(hour===23&&now.getDay()===6)milestone('s2',date,won)
 if(ms>60000)milestone('s8',date,won)
 if(!g.skipped&&g.j+1===g.ids.length&&g.elapsed>0){
  if(g.name==='Quick Spin'&&g.elapsed<60000)milestone('s0',date,won)
  if(g.score===g.ids.length){
   if(g.topic!=null)push(g.ids.length===75?p.perfect75:p.perfect,g.elapsed,1)
   if(g.name==='Quick Spin'&&p.fastBySize[g.ids.length])push(p.fastBySize[g.ids.length],g.elapsed,1)
  }
 }
 if(ok){
  const n=daily.indexOf(day.ok)
  if(n!==-1)won.push('d'+n)
  combos.forEach((v,i)=>{if(g.combo>=v)milestone('t'+i,date,won)})
  stickerCheck(t,date,won)
  secretCheck(date,won,w,state.records.speed?.[id],state.records.back?.[id])
 }
 return won
}
function review(ids=dueIds()){
 if(!ids.length)return notify('Alles erledigt!')
 state.game={ids:ids.slice(0,20),name:'Replay',j:0,score:0,combo:0,wrong:0,elapsed:0}
 save();show(4)
}
function badgeMeta(k){
 const i=+k.slice(1)
 if(k[0]==='g')return ['Ghost · '+titles[i],topics[i]+' · 10 Karten je zweimal richtig',ghostArt(i,true)]
 if(k[0]==='s')return [secrets[i],clues[i],ghostArt(i)]
 if(k[0]==='h')return [titles[Math.floor(i/3)],ranks[i%3]+' · '+topics[Math.floor(i/3)],art(Math.floor(i/3))]
 const z='dts'.indexOf(k[0])
 return [[prizes,streaks,secrets][z][i],[daily[i]+' an einem Tag',combos[i]+' in Folge',clues[i]][z],z===0?charm(i):icons[i+9*z]]
}
function celebrateLoot(won){
 won=won.filter(k=>!/^[dt]/.test(k)) // 5.92: Tagestrophäen und Treffer-Trophäen gibt es im Loot nicht mehr
 if(!won.length)return
 const k=won.at(-1),[name,reason,pic]=badgeMeta(k)
 state.progress.latest={key:k,date:dayKey()}
 save()
 clearTimeout(timer)
 msg.hidden=false
 msg.innerHTML=`<div data-win="${k[0]}" class="celebrate ${state.effects?'bounce':''}"><span>${pic}</span><div><b>${name}</b><br>${state.dark&&k[0]==='g'?ghostLines[+k.slice(1)]:state.dark&&k[0]==='s'?epitaphs[+k.slice(1)]:state.dark&&k[0]==='d'?dailyLines[+k.slice(1)]:reason}${won.length>1?' · +'+(won.length-1)+' weitere':''}</div></div>`
 timer=setTimeout(()=>msg.hidden=true,2600)
 if(state.lootSound&&(!state.chime||!state.game?.combo||state.game.combo%10!==0))jingle()
}
let brainTab=0,lootTab=0,selectedLevel=0
function switcher(names,index,fn){
 return '<div class="switcher">'+names.map((s,i)=>`<button aria-pressed="${index===i}" onclick="${fn}(${i})">${s}</button>`).join('')+'</div>'
}
function stat(label,value){return '<div class="fact"><span>'+label+'</span><b>'+value+'</b></div>'}
function meter(n){return '<span class="meter"><i style="width:'+Math.min(100,n||0)+'%"></i></span>'}
function sumDays(days){
 const s={n:0,ok:0,time:0,timed:0,best:0,words:{},topics:topics.map(()=>[0,0]),hours:Array.from({length:24},()=>[0,0]),first:[0,0],early:[0,0],late:[0,0],recall:[0,0]}
 const add=(a,b)=>{a[0]+=b[0];a[1]+=b[1]}
 for(const d of days){
  for(const k of ['n','ok','time','timed'])s[k]+=d[k]
  for(const k of ['first','early','late','recall'])add(s[k],d[k])
  for(const k of ['hours','topics'])d[k].forEach((a,i)=>add(s[k][i],a))
  for(const [id,pair] of Object.entries(d.words))add(s.words[id]??=[0,0],pair)
  s.best=Math.max(s.best,d.best)
 }
 return s
}
const rateText=a=>a[1]?pct(...a)+' · '+a[0]+'/'+a[1]:'–'
function dayDetail(btn){
 const group=btn.closest('.plot')
 group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 group.parentElement.querySelector('output').textContent=btn.getAttribute('aria-label')
}
function historyChart(dates,days,peak){
 const n=dates.length
 const describe=k=>pretty(k)+' · '+(days[k]?.ok||0)+' richtig · '+((days[k]?.n||0)-(days[k]?.ok||0))+' Fehler'
 return `<div class="historyPlot">
 <div class="axis"><span>Antworten pro Tag</span><strong>Max. ${peak}</strong></div>
 <div class="plot" role="group" aria-label="Tag für Details wählen">${dates.map((k,i)=>{
 const d=days[k],count=d?.n||0,label=n===7?['So','Mo','Di','Mi','Do','Fr','Sa'][new Date(k+'T12:00').getDay()]:k.slice(-2)
 return `<button onclick="dayDetail(this)" aria-pressed="${i===n-1}" aria-label="${describe(k)}" title="${describe(k)}"><span><i style="height:${100*count/peak}%"><b style="height:${count?100*d.ok/count:0}%"></b></i></span><small>${i===n-1?'Heute':label}</small></button>`
 }).reverse().join('')}</div>
 ${n>7?'<small class="swipeHint">Für frühere Tage seitlich wischen</small>':''}<output aria-live="polite">${describe(dates[n-1])}</output>
 <div class="plotKey">Richtig <span>Fehler</span></div></div>`
}
function insights(s,compared,slots,pair){
 const rows=compared.filter(x=>x[1][1]>=10)
 const rate=a=>a[0]/a[1]
 const times=slots.map(([a,b,label])=>[label,s.hours.slice(a,b).reduce((x,y)=>[x[0]+y[0],x[1]+y[1]],[0,0])]).filter(x=>x[1][1]>=10).sort((a,b)=>rate(b[1])-rate(a[1]))
 const weakest=rows.filter(x=>rate(x[1])<.8).reverse().slice(0,3)
 const strongest=rows.filter(x=>rate(x[1])>=.8).slice(0,3)
 const practice=weakest.filter(x=>!strongest.includes(x))
 const group=(title,items)=>items.length?`<h4>${title}</h4>${items.map(([name,v])=>pair(name,v)).join('')}`:''
 const weak=practice[0]
 return `<section class="box insights"><small lang="en">Learning Insights</small><h3>Dein Lernprofil</h3>
 ${times.length>=2&&rate(times[0][1])>rate(times.at(-1)[1])?stat('Beste Tageszeit',times[0][0]+' · '+pct(...times[0][1])):''}
 ${group('Deine Stärken',strongest)}${group('Trainingsbedarf',practice)}
 ${weak?`<button class="focusTopic" onclick="chooseCategory(${weak[2]})"><span>Als Nächstes<b lang="en">${weak[0]}</b></span>Üben →</button>`:''}
 <p class="hint">Ab 10 Antworten je Thema oder Tageszeit im gewählten Zeitraum. Ab 80 % gilt ein Thema als Stärke. Jeweils bis zu drei Themen werden angezeigt.</p>
 <details><summary>Alle geübten Themen (${compared.length})</summary>${compared.map(([name,v])=>pair(name,v)).join('')}</details></section>`
}
function weeklyReview(days,today){
 const keys=Array.from({length:7},(_,i)=>shift(today,i-6))
 const active=keys.filter(k=>days[k]?.n)
 const s=sumDays(active.map(k=>days[k]))
 const prev=sumDays(keys.map(k=>days[shift(k,-7)]).filter(Boolean))
 const top=active.sort((a,b)=>days[b].ok-days[a].ok)[0]
 return `<section class="box week"><small lang="en">Weekly Recap</small><h3>Deine letzten 7 Tage</h3>
 <p>${pretty(keys[0])} – ${pretty(today)}</p>
 ${s.n?stat('Aktive Tage',active.length+' / 7')+stat('Trefferquote',rateText([s.ok,s.n]))+stat('7 Tage davor',rateText([prev.ok,prev.n]))+stat('Bester Tag',pretty(top)+' · '+days[top].ok+' richtig')+stat('Beste Serie',s.best)+stat('Verschiedene Karten',Object.keys(s.words).length):emptyNote('Noch keine Antworten in dieser Woche.')}</section>`
}
function emptyNote(label){return '<div class="noData">'+art(0)+'<p>'+label+'</p></div>'}
let trendLength=7
function selectTrend(n){
 trendLength=n
 document.getElementById('trend').innerHTML=trendPanel(state.progress.days,dayKey())
 document.querySelector('#trend [aria-pressed=true]').focus({preventScroll:true})
}
function trendPanel(days,today){
 const n=trendLength,dates=Array.from({length:n},(_,i)=>shift(today,i+1-n))
 const sum=offset=>sumDays(dates.map(k=>days[shift(k,offset)]).filter(Boolean))
 const s=sum(0),prev=sum(-n),peak=Math.max(1,...dates.map(k=>days[k]?.n||0))
 const delta=s.n&&prev.n?Math.round(100*s.ok/s.n-100*prev.ok/prev.n):null
 const pair=(label,a)=>`<div class="trendRow"><div><span>${label}</span><b>${rateText(a)}</b></div>${meter(a[1]?100*a[0]/a[1]:0)}</div>`
 const slots=[[5,12,'Morgens'],[12,18,'Mittags'],[18,24,'Abends'],[0,5,'Nachts']]
 const compared=s.topics.map((v,t)=>[topics[t],v,t]).filter(x=>x[1][1]).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1]||b[1][1]-a[1][1])
 const active=dates.filter(k=>days[k]?.n).length
 return `<section class="box"><h3>Dein Lernverlauf</h3>
 <div class="rangePick">${[7,14,28].map(k=>`<button aria-pressed="${n===k}" onclick="selectTrend(${k})">${k} Tage</button>`).join('')}</div>
 <div class="trendScore"><b>${pct(s.ok,s.n)}</b><span>${s.ok} von ${s.n} richtig<br>${secs(s.time,s.timed)} Ø Antwortzeit</span></div>
 ${s.n?historyChart(dates,days,peak):emptyNote('Deine erste Runde füllt das Diagramm.')}
  ${stat('Vorherige '+n+' Tage',rateText([prev.ok,prev.n]))}
 ${delta===null?'':stat('Veränderung',(delta>0?'+':'')+delta+' Prozentpunkte')}
 ${stat('Aktive Tage',active+' / '+n)}
 ${stat('Antworten je aktivem Tag',active?(s.n/active).toLocaleString('de-DE',{maximumFractionDigits:1}):'–')}
 ${stat('Verschiedene Ausdrücke',Object.keys(s.words).length)}
 </section>
 ${s.n?`${insights(s,compared,slots,pair)}
 <section class="box"><h3>Dein Tagesrhythmus</h3>${slots.map(([a,b,label])=>pair(label+' · '+a+'–'+b+' Uhr',s.hours.slice(a,b).reduce((x,y)=>[x[0]+y[0],x[1]+y[1]],[0,0]))).join('')}<details><summary>Einzelne Stunden</summary>${s.hours.map((v,i)=>v[1]?stat(i+' Uhr',rateText(v)):'').join('')}</details></section>
 <section class="box"><h3>Was bleibt hängen?</h3>${pair('Neue Ausdrücke',s.first)}${pair('Nach mindestens 7 Tagen',s.recall)}${pair('Fragen 1–5',s.early)}${pair('Ab Frage 16',s.late)}</section>`:''}`
}
function summary(days,today){
 const s=sumDays(Object.values(days))
 const calendar=Array.from({length:28},(_,i)=>shift(today,i-27))
 const dateBest=Object.entries(days).sort((a,b)=>b[1].ok-a[1].ok)[0]
 const p=state.progress
 return `<div class="metrics"><section><small>Trefferquote</small><b>${state.n?pct(state.ok,state.n):'0 %'}</b>${state.ok} richtig · ${state.n-state.ok} Fehler</section><section><small>Tempo</small><b${s.timed?'':' class="nil"'}>${s.timed?secs(s.time,s.timed):'Noch offen'}</b>Ø Antwortzeit</section><section><small>Beste Serie</small><b>${state.best}</b>Treffer in Folge</section><section><small>Big Brain</small><b>${bank.filter(x=>tier(x.i,today)===4).length}</b>Langfristig gelernt</section></div>
 <section class="box"><h3>Aktivität</h3><p>Die letzten 28 Tage · ${calendar.filter(k=>days[k]).length} aktiv</p><div class="calendar">${calendar.map(k=>`<span title="${pretty(k)} · ${days[k]?.n||0} Antworten" class="${days[k]?'active':p.frozen?.includes(k)?'frozen':''} ${k===today?'now':''}">${+k.slice(-2)}</span>`).join('')}</div>
 ${stat('Tage in Folge',streakAlive(p,today)?p.run:0)}${stat('Streak-Freeze',p.freezes?'🧊'.repeat(p.freezes)+' '+p.freezes+' / 2':'Keiner · ab 7 Tagen Serie')}${stat('Rekord',p.top+(p.top===1?' Tag':' Tage'))}${stat('Tagesbestleistung',dateBest?dateBest[1].ok+' · '+pretty(dateBest[0]):'–')}</section>
 <div id="trend">${trendPanel(days,today)}</div>
 <details class="box"><summary>Kalendervergleich · alle Daten</summary>${calendarPeriods(days,today)}${stat('Vom Fehler zu Big Brain',bank.filter(x=>p.words[x.i]?.miss&&tier(x.i,today)===4).length)}</details>`
}
function calendarPeriods(days,today){
 const monday=shift(today,-((new Date(today+'T12:00').getDay()+6)%7)),month=today.slice(0,7)+'-01'
 return [['Heute',today,today],['Diese Woche',monday,today],['Vorwoche',shift(monday,-7),shift(monday,-1)],['Dieser Monat',month,today],['Vormonat',shift(month,-1).slice(0,7)+'-01',shift(month,-1)]].map(([label,a,b])=>{
 const v=sumDays(Object.keys(days).filter(k=>k>=a&&k<=b).map(k=>days[k]))
 return stat(label,rateText([v.ok,v.n]))
 }).join('')

}
function collection(today){
 const groups=levels.map(()=>[])
 for(const x of bank)groups[tier(x.i,today)].push(x.i)
 const ids=groups[selectedLevel]
 const due=dueIds(today)
 return `<section class="box"><h3>Replay · ${due.length} fällig</h3><p>Wiederholen nach 1, 3, 7, 14 und 30 Tagen. Ein Fehler setzt den Abstand auf einen Tag zurück.</p>${due.length?'<button class="cta" onclick="review()">Bis zu 20 üben</button>':''}</section>
 <div class="statusgrid">${groups.map((a,k)=>`<button aria-pressed="${selectedLevel===k}" onclick="selectedLevel=${k};brain(1)"><small>${['🥚','🫠','🩹','💪','👑','🧟'][k]} ${a.length}</small><b>${levels[k]}</b>${levelInfo[k]}</button>`).join('')}</div>
 <section class="box"><div class="row"><h3>${levels[selectedLevel]}</h3>${ids.length?`<button class="sample" onclick="review(shuffle(bank.filter(x=>tier(x.i)===selectedLevel).map(x=>x.i)))">Üben</button>`:''}</div>
 ${ids.map(id=>`<details class="worddetail"><summary>${bank[id].a[0]}</summary><p>${bank[id].a[1]}</p>${state.progress.words[id]?stat('Fällig',pretty(state.progress.words[id].due)):''}<button class="sample" aria-label="Anhören: ${bank[id].a[0].replace(/"/g,'&quot;')}" onclick="speak(${id})">Anhören</button></details>`).join('')||emptyNote('Noch kein Eintrag.')}</section>`
}
function profile(days,today){
 const start=shift(today,-6)
 const s=sumDays(Object.entries(days).filter(([date])=>date>=start&&date<=today).map(x=>x[1]))
 const rows=s.topics.map(([n],i)=>({n,i})).filter(x=>x.n).sort((a,b)=>b.n-a.n)
 const phrases=['Tee im Blut. Smalltalk im Schlaf.','Du bringst sogar Bots zum Nachdenken.','Der Schiri lernt jetzt bei dir.','Nur noch eine Folge. Ganz bestimmt.','Dein Wörterbuch braucht ein Update.','Die Bodega kennt schon deine Bestellung.','Dein Mixtape hat zwei A-Seiten.','Santa hat dich auf lautlos gestellt.','Dein Avocadotoast hat Karriere gemacht.','Der Gruppenchat zitiert dich.','Du sammelst Aura im Vorbeigehen.','Dein Herz schreibt die Untertitel.','Dein Profiltext hat einen Fanclub.','Dein erster Satz braucht keinen zweiten Versuch.', 'Deine Hantel braucht einen Ruhetag.','Das letzte Meeting hätte ein Emoji sein können.','Dein Handy schweigt auf Anraten seines Anwalts.','Dein Konter braucht einen Brandschutzbeauftragten.','Selbst dein Minus ist im Minus.','Dein Frühstück hat dich zuerst fotografiert.']
phrases.push(...["Du optimierst sogar deine Pausen.", "Du kennst den Hit noch im Original.", "Kein Fake entgeht dir.", "Du erkennst jede kleine Macke.", "Peinlich? Das wird eine gute Geschichte.", "Der Montag kann kommen.", "Die Bühne gehört dir."])
phrases.push('Du weißt sogar, wie das Dings vom Dings auf Englisch heißt.')
phrases.push('Du parkst sogar den Flamingo im Halteverbot.')
phrases.push('Du bist der Grund, warum die letzte Bahn nicht auf die Band wartet.')
phrases.push('Dein Cafecito ist stärker als jeder Hurrikan.','Bei dir geht alles kreuz und quer, aber mit Stil.')
 let total=0
 return `<section class="box dna"><small>Slang DNA · 7 Tage</small>${rows.length?art(rows[0].i)+'<h2>'+titles[rows[0].i]+'</h2><p>'+phrases[rows[0].i]+'</p>':'<h2>Dein Profil wartet</h2><p>Dein erster Treffer bringt deine DNA zum Leuchten.</p>'}</section>
 <section class="box"><h3>Dein Mix</h3><p>Anteil an ${s.ok} richtigen Antworten seit ${pretty(start)}. Das zeigt, was du trainierst.</p>${rows.map(({i,n})=>{const before=Math.round(total*100/s.ok);total+=n;return stat(topics[i],Math.round(total*100/s.ok)-before+' %')+meter(n*100/s.ok)}).join('')}</section>`
}
function brain(tab=brainTab){
 const retain=!!document.activeElement?.closest?.('.switcher')
 brainTab=tab
 const today=dayKey(),d=state.progress.days
 const learned=state.learned.length
 app.innerHTML=`${prevPage===5?`<button class="back" onclick="show(5)">${icon('back')} Charts</button>`:hallBack()}<div class="brainStats hall brainHall">
 <section class="brainIntro"><small class="secKick">${icon('stats')}Deine Statistik</small><h1>Brain Check</h1>
 <div><span>Bereits richtig beantwortet</span><strong>${learned} / ${bank.length}</strong></div>
 ${meter(100*learned/bank.length)}</section>
 ${typeof hallLinks==='function'?hallLinks('brain'):''}
 ${typeof levelCard==='function'?levelCard():''}
 ${wrapEntry()}
 ${switcher(['Übersicht','Wörter','Slang DNA','Rückblick'],tab,'brain')}
 ${[()=>summary(d,today),()=>collection(today),()=>profile(d,today),()=>recap(d,today)][tab]()}</div>`
 if(retain)app.querySelector('.switcher [aria-pressed=true]')?.focus({preventScroll:true})
}
let periodKey='',recapLines=[]
function recap(days,today){
 const keys=[...new Set([today,...Object.keys(days)].sort().reverse().flatMap(k=>[k.slice(0,7),k.slice(0,4)]))]
 if(!keys.includes(periodKey))periodKey=keys[0]
 const data=Object.entries(days).filter(([k])=>k.startsWith(periodKey))
 const s=sumDays(data.map(x=>x[1]))
 const top=fn=>Object.entries(s.words).filter(x=>fn(x[1])>0).sort((a,b)=>fn(b[1])-fn(a[1]))[0]?.[0]
 const best=top(x=>x[0]),worst=top(x=>x[1]-x[0])
 const champion=s.topics.map(x=>x[0])
 const hour=s.hours.map(x=>x[0])
 recapLines=[['Treffer',s.ok+' / '+s.n],['Aktive Tage',data.length],['Längste Serie',s.best],['Meiste Treffer',s.ok?topics[champion.indexOf(Math.max(...champion))]:'–'],['Stärkste Stunde',s.ok?hour.indexOf(Math.max(...hour))+' Uhr':'–'],['Dauerbrenner',best?bank[best].a[0]:'–'],['Endgegner',worst?bank[worst].a[0]:'–']]
 return weeklyReview(days,today)+'<section class="box"><h2>Chufflet Unfiltered</h2><label>Zeitraum <select onchange="periodKey=this.value;brain(3)">'+keys.map(k=>'<option '+(k===periodKey?'selected':'')+'>'+k+'</option>').join('')+'</select></label>'+recapLines.map(row=>stat(...row)).join('')+(s.n?'<button class="cta" onclick="exportRecap()">Als Bild speichern ↓</button>':'<p>Spiele deine erste Runde für deinen Rückblick.</p>')+'</section>'
}
function exportRecap(){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=1080;canvas.height=1350
 ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--lime').trim()
 ctx.fillRect(0,0,1080,1350)
 ctx.fillStyle='#191a17';ctx.font='bold 92px Arial';ctx.fillText('chufflet. ✦',65,125)
 ctx.font='bold 52px Arial';ctx.fillText('Unfiltered   /   '+periodKey,65,215)
 ctx.fillStyle='#fffef9';ctx.beginPath();ctx.roundRect(45,268,990,1035,48);ctx.fill()
 recapLines.forEach(([label,v],i)=>{
  ctx.fillStyle='#555';ctx.font='34px Arial';ctx.fillText(label,95,348+i*139)
  ctx.fillStyle='#191a17';ctx.font='bold 54px Arial';ctx.fillText(String(v),95,412+i*139,885)
 })
 saveFile('Chufflet-'+periodKey+'.png',canvas.toDataURL('image/png').split(',')[1],'image/png',true).then(ok=>ok&&notify('Bild gespeichert'),()=>notify('Bild nicht möglich'))
}
function badgeGrid(prefix,items){
 const p=state.progress,days=Object.keys(p.days).sort().reverse()
 return '<div class="badges">'+items.map((name,i)=>{
  const key=prefix+i,[,info,pic]=badgeMeta(key)
  const date=prefix==='d'?days.find(d=>p.days[d].ok>=daily[i]):p.badges[key]
  const hidden=prefix==='s'&&!date
  const unlocked=date?pretty(date):prefix==='d'?daily[i]+' pro Tag':info
  const target=prefix==='d'?daily[i]:prefix==='t'?combos[i]:0
  const value=prefix==='d'?p.days[dayKey()]?.ok||0:state.best
  const nearly=!date&&target>0&&value/target>=.75
  return `<article class="award ${date?'earned':nearly?'nearly':'locked'}"><span class="pin">${hidden?'?':pic}</span><b>${hidden?'Secret #'+(i+1):name}</b><span>${hidden?'Noch geheim':date?info+' · '+unlocked:unlocked}</span>${nearly?meter(100*value/target)+'<small>Noch '+(target-value)+'</small>':''}</article>`
 }).join('')+'</div>'
}
function stickerBook(){
 const p=state.progress
 return '<p class="hint">'+(state.dark?'Manche Wörter kommen zurück, um dich heimzusuchen. ':'')+'Ghost für 10 verschiedene Karten je zweimal richtig. Original ab 25 verschiedenen Treffern, Gold für alle Karten einer Kategorie, Holo für alle auf Big Brain. Deine Sticker bleiben erhalten.</p><div class="album '+(state.effects?'shine':'')+'">'+titles.map((title,t)=>{
 const count=decks[t].filter(id=>state.learned.includes(id)).length
 const ghost=p.badges['g'+t]
 const mastered=decks[t].filter(id=>tier(id)===4).length
 return `<article class="box"><small>${topics[t]}</small><h3>${title}</h3><div class="stickerRow">${ranks.map((rank,k)=>`<div class="sticker ${p.badges['h'+(3*t+k)]?'level'+k:'locked'}">${art(t)}<b>${rank}</b><span>${p.badges['h'+(3*t+k)]?'✓':k===2?mastered+'/'+decks[t].length:count+'/'+(k?decks[t].length:25)}</span></div>`).join('')}<div class="sticker ${ghost?'ghostWon':'locked'}">${ghostArt(t,true)}<b>Ghost</b><span>${ghost?'✓':ghostCount(t)+'/10'}</span></div></div>${ghost&&state.dark?'<p class="hint">'+ghostLines[t]+'</p>':''}</article>`
 }).join('')+'</div>'
}
// Rekorde: 10 Kategorien als Challenge-Karten mit Pokal
const recCups={gold:['#fff3a6','#ffd23d','#d98e00'],silver:['#ffffff','#d5dbe4','#8f98a6'],bronze:['#ffd9b0','#e39a5a','#a85a22'],pink:['#ffd1e6','#ff6fae','#c42a72'],lime:['#f4ffc4','#c8f53c','#6f9400'],violet:['#e6dcff','#9c7cff','#5b3cf0']}
function recTrophy(c='gold',mark=''){const [l,m,d]=recCups[c]||recCups.gold;return `<svg class="recCup" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="rc${c}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${l}"/><stop offset=".5" stop-color="${m}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><path d="M13 9H5q0 13 12 14M35 9h8q0 13-12 14" fill="none" stroke="${d}" stroke-width="3.2" stroke-linecap="round"/><path d="M12 5h24q0 22-12 22T12 5Z" fill="url(#rc${c})" stroke="#2a2418" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 9q0 9 4 13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><path d="M21 27h6v7h-6Z" fill="${m}" stroke="#2a2418" stroke-width="1.4"/><rect x="13" y="34" width="22" height="8" rx="2" fill="#2a2418"/><rect x="17" y="36.5" width="14" height="3" rx="1" fill="${m}"/>${mark?`<text x="24" y="20" text-anchor="middle" font-size="11" font-weight="900" fill="#2a2418" font-family="system-ui,sans-serif">${mark}</text>`:''}</svg>`}
function recordCats(){
 const p=state.progress,pb=state.pbs||{},row=(label,v)=>[label,v]
 const games=[...['rush','clock','shirt','listen','spell','daily'].filter(k=>pb[k]).map(k=>row(bestLabels?.[k]||k,pb[k].score+(['rush','death'].includes(k)?' Treffer':' / '+pb[k].total))),...(state.capBest?[row('Cap or No Cap?',state.capBest.score+' / 20')]:[]),...Object.entries(state.sceneBest||{}).filter(([,v])=>v>0).map(([id,v])=>row('Main Character · '+((typeof sceneList!=='undefined'&&sceneList.find(s=>s.id===id)?.title)||id),v+' / 4'))]
 const boss=state.boss||{}
 const wk={};for(const [d,v] of Object.entries(p.days)){const t=new Date(d+'T12:00:00');t.setDate(t.getDate()-((t.getDay()+6)%7));const k=t.toISOString().slice(0,10);wk[k]=(wk[k]||0)+(v.ok||0)}
 const weeks=Object.entries(wk).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).map(([k,n])=>row('Woche ab '+pretty(k),n+' richtig'))
 return [
  ['gold','75','Absolute Legends','Eine Kategorie komplett: 75/75 ohne Fehler',p.perfect75.map(x=>row(topics[bank[x.id].t]+' · '+pretty(x.date),secs(x.value)))],
  ['lime','5','Lightning Five','Quick Spin 5/5 · schnellste Runde',p.fastBySize[5].map(x=>row(pretty(x.date),secs(x.value)))],
  ['violet','10','Perfect Ten','Quick Spin 10/10 · schnellste Runde',p.fastBySize[10].map(x=>row(pretty(x.date),secs(x.value)))],
  ['pink','20','Twenty Twenty','Quick Spin 20/20 · schnellste Runde',p.fastBySize[20].map(x=>row(pretty(x.date),secs(x.value)))],
  ['gold','🔥','Rest in Streak','Längste Serien ohne Fehler',p.over.map(x=>row(bank[x.id].a[0]+' · '+pretty(x.date),x.value+' in Folge'))],
  ['silver','💀','Last One Standing','One Life · bis zum ersten Fehler',[...(pb.death?[row('One Life · '+pretty(pb.death.day),pb.death.score+' Treffer')]:[]),...(pb.survival?[row('Survival · '+pretty(pb.survival.day),pb.survival.score+' Treffer')]:[])].sort((x,y)=>parseInt(y[1])-parseInt(x[1]))],
  ['bronze','📅','Best Day Ever','Deine stärksten Tage',Object.keys(p.days).filter(d=>p.days[d].ok>0).sort((a,b)=>p.days[b].ok-p.days[a].ok).map(d=>row(pretty(d),p.days[d].ok+' richtig'))],
  ['violet','👑','Boss Slayer','Besiegte Wochen-Bosse',boss.wins?[row('Bosse besiegt',boss.wins+'×'),...(boss.best?[row('Meister-Schaden diese Woche',boss.best+' HP')]:[])]:[]],
  ['lime','🎮','Arcade Legend','Bestwerte in den Spielen',games],
  ['pink','🗓️','Week of Glory','Deine stärksten Wochen (Mo–So)',weeks]]
}
function records(){
 const cats=recordCats(),won=cats.filter(c=>c[4].length).length
 const card=([cup,mark,name,sub,rows],i)=>`<details class="recCard${rows.length?' won':''}" style="--d:${i*40}ms"><summary><span class="recIco">${recTrophy(rows.length?cup:'silver',mark)}</span><span class="recTxt"><b lang="en">${name}</b><span>${sub}</span></span><span class="recVal">${rows.length?`<small>Rekord</small><b>${rows[0][1]}</b>`:'<em>Noch frei</em>'}</span></summary>${rows.length?`<ol class="recList">${rows.slice(0,9).map(([l,v],j)=>`<li><i>${j+1}</i><span>${l}</span><b>${v}</b></li>`).join('')}</ol>`:'<p class="recEmpty">Hol dir den ersten Eintrag – dieser Pokal wartet noch auf dich.</p>'}</details>`
 return `<section class="hallBanner"><img src="hall-of-fame.webp" alt="Jubel mit Pokal" loading="lazy" decoding="async"><div><small>Hall of Fame</small><b>${won} / ${cats.length} Rekorde</b><span>${won?'Weiter so – da geht noch mehr!':'Dein erster Pokal wartet.'}</span></div></section>
 ${typeof hallLinks==='function'?hallLinks('records'):''}
 <h2 class="playHead">Rekorde<span>10 Kategorien</span></h2><div class="recGrid">${cats.map(card).join('')}</div>
 <p class="hint">Rekorde zeigen deine Bestleistungen, die Charts zeigen deine Wörter. Tippe auf eine Kategorie für die Top 9.</p>`
}
function loot(tab=lootTab){
 const retain=!!document.activeElement?.closest?.('.lootSwitch')
 lootTab=tab
 const p=state.progress,earned=prefix=>Object.keys(p.badges).filter(k=>k.startsWith(prefix)).length
 const today=p.days[dayKey()]?.ok||0
 const bestDay=Math.max(0,...Object.values(p.days).map(d=>d.ok))
 // 5.92: Trophäen entfernt; Loot zeigt Secrets, Sticker und Rekorde
 const totals=[earned('s'),earned('h')+earned('g')]
 const caps=[secrets.length,topics.length*(ranks.length+1)]
 const labels=['Secrets','Sticker']
 const next=daily.findIndex(x=>x>today)
 const target=next<0?daily[daily.length-1]:daily[next]
 const head=`<section class="brainIntro"><small class="secKick">${icon('cup')}Deine Sammlung</small><h1>Loot</h1>${mascotImage(mascots[state.mascot]||mascots[0])}
 ${state.dark?'<p>Behalten bis ans Lebensende. Backup empfohlen.</p>':''}
 <div class="lootCounts">${labels.map((name,i)=>`<span><strong>${totals[i]} / ${caps[i]}</strong>${name}</span>`).join('')}</div></section>`
 const goal=`<section class="box nextPrize"><span class="pin">${charm(next<0?daily.length-1:next)}</span><div><small>${next<0?'Alle Daily Quests geschafft':'Nächste Tagestrophäe'}</small><h3>${prizes[next<0?daily.length-1:next]}</h3>${meter(100*today/target)}<span>${today} heute richtig${next<0?'':' · noch '+(target-today)}</span></div></section>`
 const recent=Object.entries(p.badges).filter(([key])=>/^[thsg]/.test(key))
 for(const [i,n] of daily.entries()){
  const day=Object.keys(p.days).sort().reverse().find(d=>p.days[d].ok>=n)
  if(day)recent.push(['d'+i,day])
 }
 const newest=recent.sort((a,b)=>b[1].localeCompare(a[1])||Number(b[0]===p.latest?.key)-Number(a[0]===p.latest?.key))[0]
 const highlight=newest?`<div class="recentPrize"><span>Zuletzt gewonnen · ${pretty(newest[1])}</span><b>${badgeMeta(newest[0])[0]}</b></div>`:''
 const panels=[
 ()=>secretShelf()+(typeof cupVitrine==='function'?cupVitrine():''),
 ()=>'<h2>Stickeralbum</h2>'+stickerBook(),records]
 app.innerHTML='<div class="brainStats lootRoom hall chartsV">'+head+switcher([...labels,'Rekorde'],tab,'loot').replace('class="switcher"','class="switcher lootSwitch"')+panels[tab]()+'</div>'
 if(retain)app.querySelector('.lootSwitch [aria-pressed=true]')?.focus({preventScroll:true})
}
function initProgress(){
 const day=dayKey(),won=[]
 heartCheck(day,won)
 topics.forEach((_,i)=>stickerCheck(i,day,won))
 combos.forEach((n,i)=>{if(state.best>=n)milestone('t'+i,day,won)})
 secretCheck(day,won)
 const words=Object.values(state.progress.words)
 if(Object.values(state.records.speed||{}).some(ms=>ms>0&&ms<=1000))milestone('s9',day,won)
 if(words.some(w=>w.recallGap>=14))milestone('s10',day,won)
 if(words.some(w=>w.n>=5&&w.ok===w.n))milestone('s13',day,won)
 if(Object.values(state.records.back||{}).some(n=>n>=3))milestone('s14',day,won)
 if(Object.values(state.records.night||{}).some(n=>n>=10))milestone('s11',day,won)
 if(Object.values(state.progress.days).some(d=>d.ok>=31))milestone('s16',day,won)
 if(won.length)save()
}

// Chufflet Wrapped: Monatsrückblick als Story zum Durchtippen und Teilen
const monthNames=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember']
const wrapHours=[[0,5,'🦇','Vampire','Du lernst, wenn alle anderen schlafen.'],[5,11,'🌅','Early Bird','Slang zum Frühstück. Respekt.'],[11,15,'🥪','Lunch Break Legend','Mittagspause? Lernpause.'],[15,20,'🛋️','After-Work Scholar','Feierabend heißt bei dir: Vokabeln.'],[20,24,'🌙','Night Owl','Abends läuft bei dir Englisch statt Netflix.']]
function wrapData(month){
 const days=state.progress.days,keys=Object.keys(days).filter(k=>k.startsWith(month)&&days[k]?.n).sort()
 if(!keys.length)return null
 const tp=topics.map(()=>0),hrs=Array(24).fill(0),words={}
 let n=0,ok=0,best=0,top=keys[0],run=0,maxRun=0,prev=''
 for(const k of keys){const d=days[k];n+=d.n;ok+=d.ok;best=Math.max(best,d.best||0);if(d.ok>days[top].ok)top=k
  run=prev&&shift(prev,1)===k?run+1:1;maxRun=Math.max(maxRun,run);prev=k
  ;(d.topics||[]).forEach((a,i)=>{if(i<tp.length)tp[i]+=a[1]||0});(d.hours||[]).forEach((a,i)=>hrs[i]+=a[1]||0)
  for(const [id,a] of Object.entries(d.words||{})){const w=words[id]??=[0,0];w[0]+=a[0];w[1]+=a[1]}}
 const ti=tp.indexOf(Math.max(...tp)),hour=hrs.indexOf(Math.max(...hrs)),persona=wrapHours.find(h=>hour>=h[0]&&hour<h[1])
 const ids=Object.keys(words).filter(id=>bank[id])
 const nemesis=ids.filter(id=>words[id][1]>words[id][0]).sort((a,b)=>(words[b][1]-words[b][0])-(words[a][1]-words[a][0]))[0]
 const fav=ids.filter(id=>id!==nemesis&&words[id][0]).sort((a,b)=>words[b][0]-words[a][0]||words[b][1]-words[a][1])[0]
 const [y,m]=month.split('-').map(Number),inMonth=new Date(y,m,0).getDate()
 return {month,name:monthNames[m-1],year:y,n,ok,rate:Math.round(ok*100/n),active:keys.length,inMonth,maxRun,best,top,topOk:days[top].ok,topic:tp[ti]?ti:-1,hour,persona,fav,nemesis,distinct:ids.length}
}
function wrapSlides(w){
 const lv=w.rate>=90?['Big Brain','Fast fehlerfrei.']:w.rate>=75?['Solid','Mehr richtig als falsch, und zwar deutlich.']:w.rate>=55?['Getting There','Jeder Fehler ist ein Lehrer.']:['Chaos Mode','Mutig geraten ist halb gelernt.']
 const s=[
  ['🎁',`Dein ${w.name}`,'Chufflet Recap','Tippe rechts für weiter.'],
  ['💬',w.n.toLocaleString('de-DE'),'Antworten gegeben',`${w.ok.toLocaleString('de-DE')} davon richtig · ${w.distinct.toLocaleString('de-DE')} verschiedene Ausdrücke`],
  ['🎯',w.rate+' %','Trefferquote',lv[0]+' · '+lv[1]],
  ['✅',w.active+' / '+w.inMonth,'Tage aktiv',w.maxRun>1?`Bis zu ${w.maxRun} Tage am Stück geübt`:'Jeder Tag zählt. Nächsten Monat mehr?'],
  [w.persona[2],w.persona[3],'Dein Lerntyp',w.persona[4]+` Meiste Antworten um ${w.hour} Uhr.`]]
 if(w.topic>=0)s.push(['🏷️',topics[w.topic],'Lieblingskategorie','Hier hast du am meisten geübt.'])
 s.push(['🔥',String(w.best),'Beste Combo',`Treffer in Folge · Bester Tag: ${pretty(w.top)} mit ${w.topOk} richtigen Antworten`])
 if(w.fav)s.push(['❤️',bank[w.fav].a[0],'Ausdruck des Monats',bank[w.fav].a[1]])
 if(w.nemesis)s.push(['⚔️',bank[w.nemesis].a[0],'Dein Erzfeind',bank[w.nemesis].a[1]+' · Revanche im nächsten Monat?'])
 s.push(['✨',w.persona[3],`${w.name} ${w.year}`,'',true])
 return s
}
let wrap=null
function wrapShareText(w){return `Mein Chufflet Recap · ${w.name} ${w.year}\n${w.persona[2]} ${w.persona[3]}\n💬 ${w.n} Antworten · 🎯 ${w.rate} %\n✅ ${w.active} Tage aktiv · 🔥 Combo ${w.best}\n${appUrl}`}
function openWrapped(month=dayKey().slice(0,7)){
 const w=wrapData(month)
 if(!w)return notify('Für diesen Monat gibt es noch keine Antworten')
 if(month<dayKey().slice(0,7)){state.wrapSeen=month;save()}
 document.querySelector('.wrapped')?.remove()
 wrap={w,slides:wrapSlides(w),i:0}
 const el=document.createElement('div');el.className='wrapped';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Chufflet Recap '+w.name)
 document.body.appendChild(el);drawWrapped()
 document.addEventListener('keydown',wrapKeys)
}
function wrapKeys(e){if(!wrap)return;if(e.key==='Escape')closeWrapped();else if(e.key==='ArrowRight')wrapStep(1);else if(e.key==='ArrowLeft')wrapStep(-1)}
function closeWrapped(){wrap=null;document.querySelector('.wrapped')?.remove();document.removeEventListener('keydown',wrapKeys)}
function wrapStep(d){if(!wrap)return;const i=wrap.i+d;if(i<0)return;if(i>=wrap.slides.length)return closeWrapped();wrap.i=i;drawWrapped()}
function drawWrapped(){
 const el=document.querySelector('.wrapped');if(!el||!wrap)return
 const {w,slides,i}=wrap,[ico,big,label,sub,last]=slides[i]
 const sum=last?`<ul class="wrapSum"><li><b>${w.n.toLocaleString('de-DE')}</b><span>Antworten</span></li><li><b>${w.rate} %</b><span>richtig</span></li><li><b>${w.active}</b><span>Tage aktiv</span></li><li><b>${w.best}</b><span>beste Combo</span></li></ul>`:''
 el.innerHTML=`<div class="wrapCard s${i%5}" data-last="${!!last}" tabindex="-1"><div class="wrapBars" aria-hidden="true">${slides.map((_,k)=>`<i class="${k<i?'done':k===i?'now':''}"></i>`).join('')}</div>
 <button class="wrapClose" onclick="closeWrapped()" aria-label="Schließen">✕</button>
 <div class="wrapBody" aria-live="polite"><span class="wrapIco" aria-hidden="true">${ico}</span><small>${label}</small><b class="wrapBig"${/^[A-Za-z]/.test(big)&&!last?' lang="en"':''}>${big}</b>${sub?`<p>${sub}</p>`:''}${sum}</div>
 ${last?`<div class="wrapActions"><button class="cta full" onclick="shareWrapped()">Recap teilen ${icon('arrow')}</button><button class="textAction" onclick="closeWrapped()">Fertig</button></div>`:`<button class="wrapTap prev" onclick="wrapStep(-1)" aria-label="Zurück"></button><button class="wrapTap next" onclick="wrapStep(1)" aria-label="Weiter"></button>`}</div>`
 el.querySelector('.wrapCard')?.focus({preventScroll:true})
}
function shareWrapped(){if(!wrap)return;lastShare=wrapShareText(wrap.w);if(typeof shareRound==='function')shareRound()}
// Hinweis auf der Startseite: in den ersten 7 Tagen eines Monats für den Vormonat
function wrapReady(day=dayKey()){
 if(Number(day.slice(8))>7)return ''
 const prev=shift(day.slice(0,7)+'-01',-1).slice(0,7)
 return state.wrapSeen!==prev&&wrapData(prev)?prev:''
}
function wrapButton(){const m=wrapReady();if(!m)return '';return `<button class="toplink wrapLink" onclick="openWrapped('${m}')"><b>🎁 Dein ${monthNames[Number(m.slice(5))-1]}-Recap</b> ist da ${icon('arrow')}</button>`}
function wrapEntry(){
 const now=dayKey().slice(0,7),prev=shift(now+'-01',-1).slice(0,7),cur=wrapData(now),old=Number(dayKey().slice(8))<=7?wrapData(prev):null
 if(!cur&&!old)return ''
 const b=(m,w,t)=>`<button class="wrapEntry" onclick="openWrapped('${m}')"><span aria-hidden="true">🎁</span><span><small>Chufflet Recap</small><b>${t}</b><span>${w.n.toLocaleString('de-DE')} Antworten · ${w.active} Tage aktiv</span></span>${icon('arrow')}</button>`
 return (cur?b(now,cur,'Dein '+cur.name+' bisher'):'')+(old?b(prev,old,'Dein '+old.name):'')
}
