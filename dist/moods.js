const seasons=['Original','Christmas','Miami','NY','Winter','Easter','Halloween']
function seasonArt(i){
 return '<svg aria-hidden="true" viewBox="0 0 60 60">'+([drawings[10],santaFace][i]||drawings[10])+'</svg>'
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
  3:`<g transform="rotate(-12 105 93)"><path d="M58 60Q60 24 104 22Q148 22 152 58Q126 48 104 48Q82 48 58 60Z" fill="#fccc0a" stroke="#191a17" stroke-width="4"/><path d="M58 60Q40 60 28 52Q40 46 60 52" fill="#fccc0a" stroke="#191a17" stroke-width="4"/><circle cx="104" cy="22" r="5" fill="#191a17"/><text x="104" y="45" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="19" fill="#191a17" stroke="none">NY</text></g>`,
  4:`<g transform="rotate(-12 105 93)"><path d="M58 60Q60 20 104 18Q148 18 150 60Z" fill="#7cc4ff" stroke="#191a17" stroke-width="4"/><path d="M64 42Q104 30 146 42M60 52Q104 40 150 52" stroke="#fff" stroke-width="6" fill="none"/><rect x="52" y="54" width="104" height="14" rx="7" fill="#e8f5ff" stroke="#191a17" stroke-width="4"/><circle cx="104" cy="14" r="10" fill="#fff" stroke="#191a17" stroke-width="4"/></g><path d="M62 150Q104 172 150 146L156 160Q104 186 56 164Z" fill="#ff6b6b" stroke="#191a17" stroke-width="4"/><path d="M128 158l6 26h14l-6-28Z" fill="#ff6b6b" stroke="#191a17" stroke-width="4"/><path d="M78 158l4 8M96 163l2 8M114 162l2 8" stroke="#fff" stroke-width="3"/>`,
  5:`<g transform="rotate(-12 105 93)"><path d="M78 50Q60 -6 74 -12Q90 -14 96 46Z" fill="#fff" stroke="#191a17" stroke-width="4"/><path d="M82 40Q72 6 78 -2Q86 -2 90 38Z" fill="#ffc2d9"/><path d="M118 46Q124 -14 140 -10Q152 -2 134 50Z" fill="#fff" stroke="#191a17" stroke-width="4"/><path d="M122 40Q128 2 136 0Q142 6 130 40Z" fill="#ffc2d9"/></g><g stroke="#191a17" stroke-width="3"><ellipse cx="160" cy="150" rx="11" ry="14" fill="#ffe57a"/><path d="M150 148q10 -6 20 0" stroke="#ff8fc4" stroke-width="3" fill="none"/><ellipse cx="178" cy="156" rx="10" ry="13" fill="#b9e6ff"/><path d="M169 158q9 5 18 0" stroke="#7bc96f" stroke-width="3" fill="none"/></g>`,
  6:`<g transform="rotate(-12 105 93)"><path d="M40 62Q104 44 170 62Q104 76 40 62Z" fill="#2b1d3a" stroke="#191a17" stroke-width="4"/><path d="M72 58L102 -4Q108 -10 112 -2L136 58Q104 50 72 58Z" fill="#2b1d3a" stroke="#191a17" stroke-width="4"/><path d="M76 50Q104 42 132 50" stroke="#ff8a1f" stroke-width="7" fill="none"/><rect x="98" y="42" width="12" height="10" rx="2" fill="#ffd24d" stroke="#191a17" stroke-width="2"/></g><g transform="translate(150 128)"><ellipse cx="18" cy="20" rx="20" ry="16" fill="#ff8a1f" stroke="#191a17" stroke-width="3.5"/><path d="M18 4v-8" stroke="#3a7a2a" stroke-width="4"/><path d="M8 16l4-4 4 4ZM20 16l4-4 4 4Z" fill="#191a17"/><path d="M8 24q10 8 20 0l-4 3-3-2-3 2-3-2-3 2Z" fill="#191a17" stroke="#191a17" stroke-width="1"/></g>`
 }[s]
 return k?'<svg class="lookProp" aria-hidden="true" viewBox="0 0 210 184" stroke-linecap="round" stroke-linejoin="round">'+k+'</svg>':''
}
function lookRide(s){
 if(s===5)return '<svg class="lookRide bunny" aria-hidden="true" viewBox="0 0 60 56"><g stroke="#191a17" stroke-width="2.5" stroke-linejoin="round"><path d="M22 18Q16 0 22 -2Q28 0 28 18Z" fill="#fff"/><path d="M32 18Q34 0 40 0Q44 4 36 20Z" fill="#fff"/><ellipse cx="30" cy="38" rx="20" ry="15" fill="#fff"/><circle cx="30" cy="24" r="11" fill="#fff"/><circle cx="10" cy="40" r="5" fill="#fff"/><circle cx="34" cy="22" r="1.8" fill="#191a17"/><path d="M39 26h2" stroke="#ff8fc4" stroke-width="3"/></g></svg>'
 if(s===6)return '<svg class="lookRide ghost" aria-hidden="true" viewBox="0 0 50 56"><path d="M6 50V22Q6 4 25 4Q44 4 44 22V50L38 44L32 50L25 44L18 50L12 44Z" fill="#fff" stroke="#191a17" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="19" cy="22" rx="3" ry="4.5" fill="#191a17"/><ellipse cx="31" cy="22" rx="3" ry="4.5" fill="#191a17"/><ellipse cx="25" cy="33" rx="4" ry="5" fill="#191a17"/></svg>'
 if(s===3)return '<svg class="lookRide subway" aria-hidden="true" viewBox="0 0 260 40"><rect x="2" y="4" width="250" height="30" rx="8" fill="#c9ccd3" stroke="#191a17" stroke-width="2.5"/><path d="M2 26h250" stroke="#191a17" stroke-width="2"/>'+[0,1,2,3,4,5].map(i=>`<rect x="${16+i*38}" y="9" width="24" height="12" rx="3" fill="#2a2f3a"/>`).join('')+'<circle cx="236" cy="15" r="9" fill="#00933c"/><text x="236" y="19.5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#fff">4</text></svg>'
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
 const winter=state.season===1||state.season===4,miami=state.season===2,rain=false,nyc=state.season===3,easter=state.season===5,spooky=state.season===6
 sky.innerHTML=''
 sky.dataset.kind=winter?'snow':rain?'rain':miami?'neon':nyc?'city':easter?'easter':spooky?'spooky':'stars'
 if(!winter&&!miami&&!rain&&!nyc&&!easter&&!spooky&&!state.night)return
 const decor=winter?['❄','❅','•','❆','•','❄']:easter?['✿','❀','●','✿','◆']:spooky?['☾','✦','⋆','✦']:rain?['╱','│','╱']:miami?['✦','◆','✧','✦','●','✧']:nyc?['•','·','•']:['✦','⋆','✧']
 const bits=Array.from({length:winter?54:easter?22:spooky?18:miami?16:nyc?14:20},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*61%100)+'%;font-size:'+(10+i%10)+'px;animation-delay:-'+(i*1.73)+'s;animation-duration:'+(9+i%9)+'s">'+decor[i%decor.length]+'</i>').join('')
 sky.className=state.skyMotion?'animate':''
 sky.innerHTML=(state.skyMotion?bits:'')+(state.season===1?sleigh:'')
}

