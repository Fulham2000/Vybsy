let shelf='fav',heartQuery='',hiddenAnswers=false,visibleCount=18
function mascot(split){
 const shape=split?
 '<path d="M66 109Q8 79 9 44Q10 1 54 18L68 29 53 51 71 59 56 77Z" fill="#ff809b"/><path d="M75 108L69 81 84 54 66 47 80 22Q109 0 126 27Q148 66 75 108Z" fill="#ffa1b4"/><path d="M27 44l14 9m-13 0 13-9m53 3 12 3M85 76q9-7 16 0M36 67q-9 12-1 13t1-13" fill="#b9e8ff"/><path d="M91 17l15 11m-14-2 12-8"/>':
 '<path d="M69 111Q-4 72 13 32Q28-2 69 28Q110-4 126 31Q146 72 69 111Z" fill="#ff748d"/><path d="M23 41h93l-7 21q-22 12-31-2l-8-14-9 14q-15 17-31 0Z" fill="#191919"/><path d="M36 54l8-8m46 10 10-10" stroke="white"/><path d="M54 76q15 16 34-3m-4-3 7 6"/>'
 return `<svg class="heartArt" aria-hidden="true" viewBox="0 0 144 126" stroke-width="4.3"><g transform="rotate(${split?8:-9} 70 60)">${shape}</g><path d="M9 85v14m-7-7h14m112-80v12m-6-6h12M111 90l11 8m-15-2 4 9"/></svg>`
}
function library(k=shelf,keep=false){
 if(!keep){heartQuery='';visibleCount=18}
 shelf=k
 const ids=state[k],love=k==='fav'
 app.innerHTML=`<section class="heartbeat ${state.effects?'livebeat':''}">
 <small class="secKick">${icon('heart')}Deine Listen</small>
 <div class="row"><h1>Heartbeat<span>.</span></h1><span class="pulseChip" aria-hidden="true"><svg class="pulse" viewBox="0 0 96 40"><path d="M2 23h21l7-9 8 21L50 4l9 23 7-10 5 6h22"/></svg></span></div>
 <p class="hbSub">${state.fav.length} ${state.fav.length===1?'Liebling':'Lieblinge'} · ${state.broken.length} zum Üben</p>
 <div class="heartDeck">${['fav','broken'].map((list,i)=>`<button class="heartTab ${list}" aria-pressed="${list===k}" onclick="library('${list}')"><span class="count">${state[list].length}</span>${mascot(i)}<strong>${i?'Heartbreak Club':'Heart Eyes'}</strong><span>${i?'Zum Üben':'Deine Lieblinge'}</span></button>`).join('')}</div>
 ${ids.length?`<button class="cta full" onclick="start(${love?'favorites':'broken'})">Liste üben · ${ids.length} ${icon('arrow')}</button>
 <div class="heartTools"><label><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" aria-label="Merkliste durchsuchen" placeholder="Wort suchen" oninput="heartQuery=this.value;visibleCount=18;heartRows()"></label><button aria-pressed="${hiddenAnswers}" onclick="hiddenAnswers=!hiddenAnswers;this.setAttribute('aria-pressed',hiddenAnswers);this.textContent=hiddenAnswers?'Einblenden':'Abdecken';heartRows()">${hiddenAnswers?'Einblenden':'Abdecken'}</button></div><div id="heartRows"></div>`:
 `<section class="blankHeart"><div class="mail"><svg viewBox="0 0 110 86"><path d="M15 38 55 9l40 29v39H15Z" fill="#cfbaff"/><path d="M24 50V25h62v37Z" fill="white"/><path d="M55 49Q30 34 47 31L55 35Q76 21 66 40Z" fill="#ff839d"/><path d="M15 38l40 22 40-22v39H15Z" fill="var(--lime)"/><path d="M15 77l33-21m14 0 33 21M15 20l-8-7m90 6 7-9"/></svg></div>
 <h2>${love?'Noch kein Crush?':'Kein Drama. Noch.'}</h2><p>${love?'Tippe im Quiz auf das ganze Herz. Hier landen die Ausdrücke, die du feiern willst.':'Tippe auf das gebrochene Herz für Wörter, die dich beim Quiz eiskalt abserviert haben.'}</p>
 <button class="cta" onclick="${state.game?'show(4)':'start(mix)'}">${state.game?'Runde fortsetzen':'Quick Spin starten'} ${icon('arrow')}</button></section>`}
 </section>`
 if(ids.length){app.querySelector('input').value=heartQuery;heartRows()}
}
function heartRows(){
 const query=heartQuery.trim().toLowerCase().replaceAll('’',"'")
 const list=state[shelf].slice().reverse().filter(id=>[topics[bank[id].t],...bank[id].a].join(' ').toLowerCase().replaceAll('’',"'").includes(query))
 document.getElementById('heartRows').innerHTML=list.slice(0,visibleCount).map(id=>{
 const [en,de,ex]=bank[id].a
 return `<article class="box heartWord"><div class="row hwHead"><button class="circle" aria-label="Anhören: ${en.replace(/"/g,'&quot;')}" onclick="speak(${id})">${icon('sound')}</button><small>${topics[bank[id].t]}</small>${heart(id)}</div>
 <h3 lang="en">${en}</h3>
 ${hiddenAnswers?`<details><summary>Übersetzung zeigen</summary><p>${de}</p></details>`:`<p>${de}</p>`}
 <button class="example" onclick="speak(${id},2)">${icon('sound')}<span lang="en">${ex}</span></button></article>`
 }).join('')+(list.length>visibleCount?'<button class="cta full" onclick="visibleCount+=18;heartRows()">Mehr anzeigen</button>':'')+(!list.length?'<p>Kein Treffer in dieser Liste.</p>':'')
}
