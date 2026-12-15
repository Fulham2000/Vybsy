const seasons=['Original','Christmas','Miami']
function seasonArt(i){
 return '<svg aria-hidden="true" viewBox="0 0 60 60">'+[drawings[10],santaFace,drawings[10]][i]+'</svg>'
}
function homeFace(){
 if(state.season!==1)return '<img src="'+(mascots[state.mascot||0]?.[0]||'face.svg')+'" alt="">'
 return '<div class="seasonFace" aria-hidden="true">'+seasonArt(state.season)+'<i>✦</i><i>✧</i></div>'
}
// Each note is [start frequency, end frequency, duration in seconds].
const sounds=[
 ['Boing!', 'Trampolin & Gummiente','sine',[[250,990,.13],[670,925,.12]],[[570,140,.18],[270,95,.15]]],
 ['Game Over','Münzen & Absturz','square',[[660,660,.075],[988,988,.14]],[[392,392,.09],[294,294,.1],[196,98,.24]]],
 ['Bad Santa','Glöckchen & schiefe Tuba','triangle',[[988,988,.12],[988,988,.12],[1480,1480,.21]],[[196,172,.17],[165,92,.29]]],
 ['Boo!','Spuk & Geisterheulen','sine',[[370,740,.2],[740,1108,.15]],[[530,830,.13],[830,122,.38]]]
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

const wheel=x=>`<g class="wheel" stroke="#ffdc8a" stroke-width="2"><circle cx="${x}" cy="81" r="13" fill="#652635"/><path d="M${x-13} 81h26M${x} 68v26M${x-9} 72l18 18m0-18l-18 18"/></g>`;
const coach=`<svg class="coach" viewBox="0 0 226 100"><path d="M88 64L182 54" stroke="#fcc668" stroke-width="4"/><path fill="#92382f" stroke="#ffd779" stroke-width="3" d="M6 38Q21 60 59 51L100 46 91 74H21Z"/><circle cx="27" cy="40" r="15" fill="#c6944c"/><path fill="#e83943" d="M38 52Q49 12 74 40L93 44 87 52Z"/><circle cx="63" cy="25" r="13" fill="#ffd1a1"/><path fill="white" d="M49 22q12 13 27 6l-9 17q-16-3-18-23"/><path fill="#ed3340" d="M47 22Q46 1 32 14Q57 -9 76 18Z"/><path stroke="white" stroke-width="6" d="M46 22l30-4"/><circle cx="33" cy="13" r="5" fill="white"/><circle cx="69" cy="23" r="1.8"/>${wheel(30)}${wheel(80)}<g fill="#ce8753"><ellipse cx="153" cy="56" rx="33" ry="16"/><path d="M161 57l17-38 4 7 11 1 17 20-10 5-15-6-7 19Z"/><path stroke="#ce8753" stroke-width="7" fill="none" d="M136 61l-7 17-17 11M146 65l11 26M168 62l-1 28M174 61l17 11-2 15"/></g><path fill="#4c2326" d="M129 46q-28-6-23 32l18-20M158 42l18-21-5 27"/><circle cx="189" cy="35" r="2"/><path d="M84 45Q155 68 200 44" fill="none" stroke="#fdd168" stroke-width="2"/></svg>`;

function scenery(){
 let sky=document.getElementById('skyline')
 if(!sky){sky=document.createElement('div');sky.id='skyline';sky.setAttribute('aria-hidden','true');document.body.prepend(sky)}
 const winter=state.season===1,miami=state.season===2
 sky.innerHTML=''
 if(!winter&&!miami&&!state.night)return
 const decor=winter?['❄','❅','•','❆','•','❄']:miami?['✦','◆','✧','✦','●','✧']:['✦','⋆','✧']
 const bits=Array.from({length:winter?54:miami?16:20},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*61%100)+'%;font-size:'+(10+i%10)+'px;animation-delay:-'+(i*1.73)+'s;animation-duration:'+(9+i%9)+'s">'+decor[i%decor.length]+'</i>').join('')
 sky.className=state.skyMotion?'animate':''
 sky.innerHTML=(state.skyMotion?bits:'')+(winter?coach:'')
}

