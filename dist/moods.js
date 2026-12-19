// 5.47/5.48: Original + (3) und London (5) gelöscht; die Plätze bleiben frei, damit gespeicherte Looks ihre Nummer behalten
// 5.92: Die alten Motive (Original, Christmas, Miami, Winter, Arctic) sind weg. Ihre Nummern bleiben leer,
// damit gespeicherte Stände sauber auf den Standard-Look Notting Hill fallen.
const seasons=[null,null,null,null,null,null,null,'Notting Hill','Fulham','Chelsea','Shoreditch','Kensington','Camden']
const defaultLook=7,darkLooks=[9,10,12]
const lookInfo={
 7:'Pastellfarbene Häuserzeilen treffen auf ruhige, warme Neutrals. Ein freundlicher, leichter Look mit charmantem Indie-Flair.',
 8:'Inspiriert von grünen Parks an der Themse und klassischen Backstein-Vierteln. Aufgeräumt, ruhig und angenehm für langes, fokussiertes Spielen.',
 9:'Tiefes Marineblau und feine Goldakzente sorgen für eine zeitlose, elegante Atmosphäre. Ein ruhiger Dark-Mode mit klassischem Boutique-Charakter.',
 10:'Dunkle Loft-Flächen treffen auf markante Street-Art-Akzente. Ideal für alle, die es modern, kontrastreich und ein wenig kantig mögen.',
 11:'Warmer Kalkstein und tiefes Burgund erinnern an historische Galerien und Museen. Ein sehr ausgewogener, hochwertiger Light-Mode ohne Hektik.',
 12:'Dunkle Bühnenoptik kombiniert mit warmem Bernstein und kräftigem Magenta. Ein ausdrucksstarker Style mit echtem Wiedererkennungswert.'}
function homeFace(){
 const own=mascots[state.mascot]||mascots[0]
 // 5.92: London-Looks haben keine Look-Accessoires mehr. Selbst gewähltes Maskottchen hat Vorrang, sonst Hang Loose
 if(state.mascotPicked)return mascotImage(own)
 return mascotImage(mascots.find(m=>m[1]==='Hang Loose')||own)
}
// v2.2 Looks: Accessoires im Koordinatensystem der Maskottchen (210×184, Kopf um -12° gedreht)
function lookProp(s){
 const k={
  2:`<g transform="rotate(-12 105 93)"><path d="M70 80h28a4 4 0 0 1 4 4v4a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12v-4a4 4 0 0 1 4-4Z" fill="#191a17" stroke="#ff4fa3" stroke-width="3"/><path d="M110 80h28a4 4 0 0 1 4 4v4a12 12 0 0 1-12 12h-8a12 12 0 0 1-12-12v-4a4 4 0 0 1 4-4Z" fill="#191a17" stroke="#ff4fa3" stroke-width="3"/><path d="M102 84q4-3 8 0M66 82l-10-4M142 82l10-4" stroke="#ff4fa3" stroke-width="3" fill="none"/><path d="M76 85l9-3M116 85l9-3" stroke="#5ee7df" stroke-width="3"/><g stroke="#191a17" stroke-width="2">${[[72,140,'#ff4fa3'],[86,149,'#ffd24d'],[101,153,'#5ee7df'],[116,151,'#ff7a3d'],[130,144,'#ff4fa3'],[142,134,'#ffd24d']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join('')}</g></g>`,

  4:`<g transform="rotate(-12 105 93)"><path d="M58 60Q60 20 104 18Q148 18 150 60Z" fill="#7cc4ff" stroke="#191a17" stroke-width="4"/><path d="M64 42Q104 30 146 42M60 52Q104 40 150 52" stroke="#fff" stroke-width="6" fill="none"/><rect x="52" y="54" width="104" height="14" rx="7" fill="#e8f5ff" stroke="#191a17" stroke-width="4"/><circle cx="104" cy="14" r="10" fill="#fff" stroke="#191a17" stroke-width="4"/></g><path d="M62 150Q104 172 150 146L156 160Q104 186 56 164Z" fill="#ff6b6b" stroke="#191a17" stroke-width="4"/><path d="M128 158l6 26h14l-6-28Z" fill="#ff6b6b" stroke="#191a17" stroke-width="4"/><path d="M78 158l4 8M96 163l2 8M114 162l2 8" stroke="#fff" stroke-width="3"/>`,
 }[s===6?4:s] // Arctic trägt die Winter-Mütze
 return k?'<svg class="lookProp" aria-hidden="true" viewBox="0 0 210 184" stroke-linecap="round" stroke-linejoin="round">'+k+'</svg>':''
}
function lookRide(s){

 return ''
}
// Each note is [start frequency, end frequency, duration in seconds].
const sounds=[
 ['Boing!', 'Trampolin & Gummiente','sine',[[250,990,.13],[670,925,.12]],[[570,140,.18],[270,95,.15]]],
 ['Game Over','Münzen & Absturz','square',[[660,660,.075],[988,988,.14]],[[392,392,.09],[294,294,.1],[196,98,.24]]],
 ['Grumpy Santa','Glöckchen & schiefe Tuba','triangle',[[988,988,.12],[988,988,.12],[1480,1480,.21]],[[196,172,.17],[165,92,.29]]],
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

// 5.65 Christmas: goldene Funkelsterne und kleine Christbaumkugeln im Hintergrund
const xmasBalls=[['#e0323f','#ff8a8f','#8e1020'],['#e8b53a','#ffe9a6','#9a6a0c'],['#1f8a5b','#7fe0b0','#0d4a30'],['#2f5fd0','#9ec0ff','#16307a'],['#c8326e','#ff9ec4','#6e0f36']]
function xmasDecor(){
 const defs='<svg width="0" height="0" style="position:absolute"><defs>'+xmasBalls.map((c,k)=>`<radialGradient id="xb${k}" cx=".35" cy=".32" r=".75"><stop offset="0" stop-color="${c[1]}"/><stop offset=".45" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')+'<linearGradient id="xcap" x1="0" x2="1"><stop offset="0" stop-color="#8a6a1c"/><stop offset=".5" stop-color="#ffe7a0"/><stop offset="1" stop-color="#8a6a1c"/></linearGradient><radialGradient id="xstar" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff8d6"/><stop offset=".55" stop-color="#ffd35a"/><stop offset="1" stop-color="#e09a12"/></radialGradient></defs></svg>'
 const star=(x,y,s,d)=>`<svg class="xStar" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:-${d}s" viewBox="0 0 24 24"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="url(#xstar)"/></svg>`
 const ball=(x,y,k,s,str,d)=>`<span class="xBall" style="left:${x}%;top:${y}%;--s:${s}px;--str:${str}px;animation-delay:-${d}s"><svg viewBox="0 0 40 52"><circle cx="20" cy="7" r="4" fill="none" stroke="url(#xcap)" stroke-width="2"/><rect x="14" y="10" width="12" height="7" rx="2" fill="url(#xcap)"/><circle cx="20" cy="33" r="18" fill="url(#xb${k})"/><path d="M4 30Q20 37 36 30" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/><ellipse cx="13" cy="25" rx="5" ry="3.2" fill="#fff" opacity=".55" transform="rotate(-35 13 25)"/></svg></span>`
 const stars=Array.from({length:22},(_,i)=>star((i*41+7)%97,(i*67+11)%96,8+(i*7)%13,(i*1.37).toFixed(2))).join('')
 const balls=[[33,0,0,18,8],[17,0,1,16,18],[86,0,2,20,58],[95,0,3,15,22],[71,0,4,14,10],[3,38,1,14,0],[96,44,0,16,0],[2,72,2,15,0],[95,80,4,14,0],[50,92,3,13,0]].map(([x,y,k,s,str],i)=>ball(x,y,k,s,str,i*.9)).join('')
 return defs+'<div class="xmas">'+stars+balls+'</div>'
}
function scenery(){
 let sky=document.getElementById('skyline')
 if(!sky){sky=document.createElement('div');sky.id='skyline';sky.setAttribute('aria-hidden','true');document.body.prepend(sky)}
 const winter=state.season===1||state.season===4||state.season===6,miami=state.season===2
 sky.innerHTML=''
 sky.dataset.kind=winter?'snow':miami?'neon':'stars'
 if(!winter&&!miami&&!state.night)return
 const decor=winter?['❄','❅','•','❆','•','❄']:miami?['✦','◆','✧','✦','●','✧']:['✦','⋆','✧']
 const bits=Array.from({length:winter?32:miami?16:20},(_,i)=>'<i style="left:'+(i*37%100)+'%;top:'+(i*61%100)+'%;font-size:'+(10+i%10)+'px;animation-delay:-'+(i*1.73)+'s;animation-duration:'+(9+i%9)+'s">'+decor[i%decor.length]+'</i>').join('')
 sky.className=state.skyMotion?'animate':''
 sky.innerHTML=(state.skyMotion?bits:'')+(state.season===1?xmasDecor()+sleigh:'')
}

