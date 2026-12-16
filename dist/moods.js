const seasons=['Original','Christmas','Miami','Lo-Fi Chill','NYC Subway','London Calling']
function seasonArt(i){
 return '<svg aria-hidden="true" viewBox="0 0 60 60">'+[drawings[10],santaFace][i]||drawings[10]+'</svg>'
}
function homeFace(){
 const own=mascots[state.mascot]||mascots[0]
 if(state.season>=2)return (own[2]===undefined&&state.lookProps!==false?'<div class="lookFace">'+mascotImage(own)+lookProp(state.season)+'</div>':mascotImage(own))+lookRide(state.season)
 if(state.season!==1 || own[2]!==undefined)return mascotImage(own)
 return '<div class="seasonFace" aria-hidden="true">'+seasonArt(state.season)+'<i>✦</i><i>✧</i></div>'
}
// v2.2 Looks: Accessoires im Koordinatensystem der Maskottchen (210×184, Kopf um -12° gedreht)
function lookProp(s){
 const k={
  2:`<g transform="rotate(-12 105 93)"><path d="M70 80h28a4 4 0 0 1 4 4v4a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12v-4a4 4 0 0 1 4-4Z" fill="#191a17" stroke="#ff4fa3" stroke-width="3"/><path d="M110 80h28a4 4 0 0 1 4 4v4a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12v-4a4 4 0 0 1 4-4Z" fill="#191a17" stroke="#ff4fa3" stroke-width="3"/><path d="M102 84q4-3 8 0M66 82l-10-4M142 82l10-4" stroke="#ff4fa3" stroke-width="3" fill="none"/><path d="M76 85l9-3M116 85l9-3" stroke="#5ee7df" stroke-width="3"/><g stroke="#191a17" stroke-width="2">${[[72,140,'#ff4fa3'],[86,149,'#ffd24d'],[101,153,'#5ee7df'],[116,151,'#ff7a3d'],[130,144,'#ff4fa3'],[142,134,'#ffd24d']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join('')}</g></g>`,
  3:`<g transform="rotate(-12 105 93)"><path d="M56 62Q58 22 103 20Q150 20 154 62Q130 52 104 52Q78 52 56 62Z" fill="#8a7bb8" stroke="#191a17" stroke-width="4"/><path d="M58 60Q104 44 152 60" stroke="#191a17" stroke-width="4" fill="none"/><path d="M70 38v14M86 30v18M104 28v20M122 30v18M138 38v14" stroke="#5f528f" stroke-width="3"/><circle cx="104" cy="17" r="7" fill="#d9cff5" stroke="#191a17" stroke-width="3"/></g><g transform="translate(150 128)"><path d="M0 8h30v20a10 10 0 0 1-10 10h-10a10 10 0 0 1-10-10Z" fill="#f3efe7" stroke="#191a17" stroke-width="3.5"/><path d="M30 14q10 0 10 7t-10 7" stroke="#191a17" stroke-width="3.5" fill="none"/><path class="steam" d="M9 2q-4-6 0-11t0-11M20 2q-4-6 0-11t0-11" stroke="#8a7bb8" stroke-width="3" fill="none"/></g>`,
  4:`<g transform="rotate(-12 105 93)"><path d="M58 60Q60 24 104 22Q148 22 152 58Q126 48 104 48Q82 48 58 60Z" fill="#fccc0a" stroke="#191a17" stroke-width="4"/><path d="M58 60Q40 60 28 52Q40 46 60 52" fill="#fccc0a" stroke="#191a17" stroke-width="4"/><circle cx="104" cy="22" r="5" fill="#191a17"/><text x="104" y="45" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="19" fill="#191a17" stroke="none">NY</text></g>`,
  5:`<g transform="rotate(-12 105 93)"><ellipse cx="104" cy="50" rx="60" ry="10" fill="#191a17"/><path d="M68 50Q66 12 104 12Q142 12 140 50Z" fill="#191a17"/><path d="M68 42Q104 34 140 42" stroke="#c8102e" stroke-width="5" fill="none"/><circle cx="120" cy="85" r="12" stroke="#d9b34a" stroke-width="3" fill="#ffffff55"/><path d="M131 92q8 14 6 30" stroke="#d9b34a" stroke-width="2" fill="none"/></g>`
 }[s]
 return k?'<svg class="lookProp" aria-hidden="true" viewBox="0 0 210 184" stroke-linecap="round" stroke-linejoin="round">'+k+'</svg>':''
}
function lookRide(s){
 if(s===4)return '<svg class="lookRide subway" aria-hidden="true" viewBox="0 0 260 40"><rect x="2" y="4" width="250" height="30" rx="8" fill="#c9ccd3" stroke="#191a17" stroke-width="2.5"/><path d="M2 26h250" stroke="#191a17" stroke-width="2"/>'+[0,1,2,3,4,5].map(i=>`<rect x="${16+i*38}" y="9" width="24" height="12" rx="3" fill="#2a2f3a"/>`).join('')+'<circle cx="236" cy="15" r="9" fill="#00933c"/><text x="236" y="19.5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#fff">4</text></svg>'
 if(s===5)return '<svg class="lookRide bus" aria-hidden="true" viewBox="0 0 120 70"><rect x="4" y="4" width="112" height="54" rx="9" fill="#c8102e" stroke="#191a17" stroke-width="2.5"/><path d="M4 31h112" stroke="#191a17" stroke-width="2"/>'+[0,1,2,3].map(i=>`<rect x="${12+i*26}" y="10" width="18" height="15" rx="3" fill="#cfe3ff"/><rect x="${12+i*26}" y="36" width="18" height="13" rx="3" fill="#cfe3ff"/>`).join('')+'<circle cx="28" cy="60" r="8" fill="#191a17"/><circle cx="92" cy="60" r="8" fill="#191a17"/><circle cx="28" cy="60" r="3" fill="#bbb"/><circle cx="92" cy="60" r="3" fill="#bbb"/></svg>'
 return ''
}
// Each note is [start frequency, end frequency, duration in seconds].
const sounds=[
 ['Boing!', 'Trampolin & Gummiente','sine',[[250,990,.13],[670,925,.12]],[[570,140,.18],[270,95,.15]]],
 ['Game Over','Münzen & Absturz','square',[[660,660,.075],[988,988,.14]],[[392,392,.09],[294,294,.1],[196,98,.24]]],
 ['Bad Santa','Glöckchen & schiefe Tuba','triangle',[[988,988,.12],[988,988,.12],[1480,1480,.21]],[[196,172,.17],[165,92,.29]]],
 ['Boo!','Spuk & Geisterheulen','sine',[[370,740,.2],[740,1108,.15]],[[530,830,.13],[830,122,.38]]],
 ['Miami Synth','Synthwave & Neon','sawtooth',[[440,440,.09],[554,554,.09],[659,659,.09],[880,880,.2]],[[330,330,.12],[294,294,.12],[220,110,.3]]]
]
function soundOptions(){
 return `<section class="box soundBox"><h3>Antworttöne</h3>
 <div class="soundChoices">${['Aus',...sounds.map(x=>x[0])].map((s,i)=>`<button aria-pressed="${state.sound===i}" onclick="selectSound(${i})">${s}</button>`).join('')}</div>
 <div id="listen">${listening()}</div></section>`
}
function listening(){
 if(!state.sound)return '<p class="hint">Wähle einen Sound für richtige und falsche Antworten.</p>'
 return `<p class="hint">${sounds[state.sound-1][1]}</p><div class="previews"><button class="sample" onclick="playAnswer(true)">${icon('sound')} Richtig</button><button class="sample" onclick="playAnswer(false)">${icon('sound')} Falsch</button></div>`
}
function selectSound(i){
 state.sound=i;save()
 document.querySelectorAll('.soundChoices button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.getElementById('listen').innerHTML=listening()
}
let playingNotes=[]
async function playAnswer(ok){
 const pack=sounds[state.sound-1]
 if(!pack)return
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)()
  if(audio.state!=='running')await audio.resume()
  for(const node of playingNotes)node.stop()
  playingNotes=[]
  let t=audio.currentTime
  for(const [from,to,d] of pack[ok?3:4]){
   const osc=audio.createOscillator(),gain=audio.createGain()
   osc.type=pack[2]
   osc.frequency.setValueAtTime(from,t)
   osc.frequency.exponentialRampToValueAtTime(to,t+d)
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(osc.type==='square'?.035:.105,t+.01)
   gain.gain.exponentialRampToValueAtTime(.0001,t+d)
   osc.connect(gain);gain.connect(audio.destination)
   osc.start(t);osc.stop(t+d);playingNotes.push(osc);t+=d
  }
 }catch{notify('Ton ist auf diesem Gerät nicht verfügbar')}
}

// Two transparent sprites from the approved artwork. Keep the label as live text.
function winterSprite(name,viewBox,outline){
 return `<svg class="${name}" aria-hidden="true" viewBox="${viewBox}" overflow="hidden"><defs><clipPath id="${name}Mask"><path d="${outline}"/></clipPath></defs><image clip-path="url(#${name}Mask)" href="magic-christmas.png" width="2042" height="770"/></svg>`
}
const sleigh=winterSprite('magicSleigh','890 0 1152 770','M890 502H970V0H2042V770H890Z')
const leaningSanta=winterSprite('leaningSanta','790 268 174 228','M790 268H964V496H848V420L838 410V397L817 393H790Z')

function scenery(){
 let sky=document.getElementById('skyline')
 if(!sky){sky=document.createElement('div');sky.id='skyline';sky.setAttribute('aria-hidden','true');document.body.prepend(sky)}
 const winter=state.season===1,miami=state.season===2,rain=state.season===3||state.season===5,nyc=state.season===4
 sky.innerHTML=''
 sky.dataset.kind=winter?'snow':rain?'rain':miami?'neon':nyc?'city':'stars'
 if(!winter&&!miami&&!rain&&!nyc&&!state.night)return
 const decor=winter?['❄','❅','•','❆','•','❄']:rain?['╱','│','╱']:miami?['✦','◆','✧','✦','●','✧']:nyc?['•','·','•']:['✦','⋆','✧']
 const bits=Array.from({length:winter?54:rain?(state.season===5?60:34):miami?16:nyc?14:20},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*61%100)+'%;font-size:'+(10+i%10)+'px;animation-delay:-'+(i*1.73)+'s;animation-duration:'+(9+i%9)+'s">'+decor[i%decor.length]+'</i>').join('')
 sky.className=state.skyMotion?'animate':''
 sky.innerHTML=(state.skyMotion?bits:'')+(winter?sleigh:'')
}

