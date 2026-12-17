// 5.47: Original + (Index 3) gelöscht; der Platz bleibt frei, damit gespeicherte Looks ihre Nummer behalten
const seasons=['Original','Christmas','Miami',null,'Winter','London','Arctic']
function homeFace(){
 const own=mascots[state.mascot]||mascots[0]
 // Miami: oben immer Lowkey Selfie
 if(state.season===2)return mascotImage(mascots.find(m=>m[1]==='Lowkey Selfie')||own)
 if(state.season>=2)return (own[2]===undefined&&own[3]!=='scene'&&state.lookProps!==false?'<div class="lookFace">'+mascotImage(own)+lookProp(state.season)+'</div>':mascotImage(own))+lookRide(state.season)
 if(state.season!==1 || own[2]!==undefined || own[3]==='scene')return mascotImage(own)
 // Christmas: oben Swag Santa statt der gezeichneten Santa-Figur
 return mascotImage(mascots.find(m=>m[1]==='Swag Santa')||own)
}
// v2.2 Looks: Accessoires im Koordinatensystem der Maskottchen (210×184, Kopf um -12° gedreht)
function lookProp(s){
 const k={
  2:`<g transform="rotate(-12 105 93)"><path d="M70 80h28a4 4 0 0 1 4 4v4a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12v-4a4 4 0 0 1 4-4Z" fill="#191a17" stroke="#ff4fa3" stroke-width="3"/><path d="M110 80h28a4 4 0 0 1 4 4v4a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12v-4a4 4 0 0 1 4-4Z" fill="#191a17" stroke="#ff4fa3" stroke-width="3"/><path d="M102 84q4-3 8 0M66 82l-10-4M142 82l10-4" stroke="#ff4fa3" stroke-width="3" fill="none"/><path d="M76 85l9-3M116 85l9-3" stroke="#5ee7df" stroke-width="3"/><g stroke="#191a17" stroke-width="2">${[[72,140,'#ff4fa3'],[86,149,'#ffd24d'],[101,153,'#5ee7df'],[116,151,'#ff7a3d'],[130,144,'#ff4fa3'],[142,134,'#ffd24d']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join('')}</g></g>`,

  4:`<g transform="rotate(-12 105 93)"><path d="M58 60Q60 20 104 18Q148 18 150 60Z" fill="#7cc4ff" stroke="#191a17" stroke-width="4"/><path d="M64 42Q104 30 146 42M60 52Q104 40 150 52" stroke="#fff" stroke-width="6" fill="none"/><rect x="52" y="54" width="104" height="14" rx="7" fill="#e8f5ff" stroke="#191a17" stroke-width="4"/><circle cx="104" cy="14" r="10" fill="#fff" stroke="#191a17" stroke-width="4"/></g><path d="M62 150Q104 172 150 146L156 160Q104 186 56 164Z" fill="#ff6b6b" stroke="#191a17" stroke-width="4"/><path d="M128 158l6 26h14l-6-28Z" fill="#ff6b6b" stroke="#191a17" stroke-width="4"/><path d="M78 158l4 8M96 163l2 8M114 162l2 8" stroke="#fff" stroke-width="3"/>`,
  5:`<g transform="rotate(-12 105 93)"><ellipse cx="104" cy="52" rx="58" ry="10" fill="#191a17"/><path d="M70 52Q68 14 104 14Q140 14 138 52Z" fill="#191a17"/><path d="M70 44Q104 36 138 44" stroke="#dc241f" stroke-width="5" fill="none"/></g><g transform="translate(150 132) rotate(-8)"><circle cx="16" cy="16" r="14" fill="#dc241f" stroke="#fff" stroke-width="3"/><text x="16" y="19.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="9" fill="#fff">LDN</text></g>`
 }[s===6?4:s] // Arctic trägt die Winter-Mütze
 return k?'<svg class="lookProp" aria-hidden="true" viewBox="0 0 210 184" stroke-linecap="round" stroke-linejoin="round">'+k+'</svg>':''
}
function lookRide(s){
 if(s===5)return '<div class="ldnRoundel" aria-hidden="true"><svg viewBox="0 0 44 28"><rect x="6" y="1.5" width="32" height="22" rx="4" fill="#dc241f" stroke="#fff" stroke-width="1.6"/><rect x="9" y="4" width="26" height="6" rx="1.5" fill="#fff" opacity=".9"/><rect x="9" y="13" width="26" height="6" rx="1.5" fill="#fff" opacity=".9"/><path d="M6 11.5h32" stroke="#a5121b" stroke-width="1.2"/><circle cx="13" cy="24.5" r="3" fill="#191a17"/><circle cx="31" cy="24.5" r="3" fill="#191a17"/></svg></div><span class="mindGap" aria-hidden="true"><i>'+'CHEERS, MATE · '.repeat(12)+'</i></span>'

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
async function playAnswer(ok,step=0){
 const up=2**(Math.max(0,Math.min(12,step))/12)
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
   osc.frequency.setValueAtTime(from*up,t)
   osc.frequency.exponentialRampToValueAtTime(to*up,t+d)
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
 return `<svg class="${name}" aria-hidden="true" viewBox="${viewBox}" overflow="hidden"><defs><clipPath id="${name}Mask"><path d="${outline}"/></clipPath></defs><image clip-path="url(#${name}Mask)" href="magic-christmas.webp" width="2042" height="770" preserveAspectRatio="none"/></svg>`
}
const sleigh=winterSprite('magicSleigh','890 0 1152 770','M890 502H970V0H2042V770H890Z')

function scenery(){
 let sky=document.getElementById('skyline')
 if(!sky){sky=document.createElement('div');sky.id='skyline';sky.setAttribute('aria-hidden','true');document.body.prepend(sky)}
 const winter=state.season===1||state.season===4||state.season===6,miami=state.season===2
 sky.innerHTML=''
 sky.dataset.kind=winter?'snow':miami?'neon':'stars'
 if(!winter&&!miami&&!state.night)return
 const decor=winter?['❄','❅','•','❆','•','❄']:miami?['✦','◆','✧','✦','●','✧']:['✦','⋆','✧']
 const bits=Array.from({length:winter?54:miami?16:20},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*61%100)+'%;font-size:'+(10+i%10)+'px;animation-delay:-'+(i*1.73)+'s;animation-duration:'+(9+i%9)+'s">'+decor[i%decor.length]+'</i>').join('')
 sky.className=state.skyMotion?'animate':''
 sky.innerHTML=(state.skyMotion?bits:'')+(state.season===1?sleigh:'')
}

function londonBadge(guard){
 const drawing=guard?`
 <path fill="#ed2636" d="M5 45v-5q0-9 19-9t19 9v5Z"/>
 <path fill="#fff" d="M11 33l6-2 17 14h-8Z"/>
 <rect x="12" y="18" width="24" height="16" rx="8" fill="#ffca99"/>
 <path fill="#24232c" d="M10 22Q6 16 10 12Q8 6 15 5Q17 0 24 3Q31 0 34 6Q40 6 38 13Q42 18 38 22Z"/>
 <path stroke="#555260" stroke-width="3" d="M14 15l1-4m4-2 2-2m-1 10 1-3"/>
 <path stroke-width="3" d="M19 26v1m10-1v1"/>
 <path fill="none" stroke="#a56a11" d="M12 23q12 19 24 0"/>
 <path stroke="#ffce55" d="M7 36h5m24 0h5"/>`:`
 <path fill="#fff" d="M31 16h10q5 0 5 6v8q0 7-13 9v-6q8-1 8-5v-6h-9Z"/>
 <path fill="#ffba23" d="M6 13h29v28q0 3-4 3H10q-4 0-4-3Z"/>
 <path fill="#fff" d="M6 39h29v3q0 2-4 2H10q-4 0-4-2Z"/>
 <path stroke="#cb6711" stroke-width="3" d="M21 21v13m7-13v13"/>
 <path stroke="#fff6c2" stroke-width="3" d="M13 24v10"/>
 <path fill="#fff" d="M6 16Q0 14 4 9q1-3 6-3 6-8 13-1 7-3 10 3 8 2 3 9H16q0 7-5 5-2-1-2-6Z"/>`
 return `<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#281e22" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>`
}
