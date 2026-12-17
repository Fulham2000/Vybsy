// One shared skater, two outcomes: angel crowns him, or the storm cloud fries him. Static artwork shows the final pose.
function jump(ok,play){
 const panel=document.querySelector('#jump')
 if(!panel)return
 const dark=state.dark!==false
 if(!dark&&!ok)return
 const ink='#201e25'
 const defs=`<defs>
 <linearGradient id="kjSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfbe8"/><stop offset=".55" stop-color="#e3f8cf"/><stop offset="1" stop-color="#c9efb4"/></linearGradient>
 <linearGradient id="kjStorm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2340"/><stop offset=".6" stop-color="#4b3f72"/><stop offset="1" stop-color="#6b5a9b"/></linearGradient>
 <radialGradient id="kjGlow" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#fff7c2" stop-opacity=".95"/><stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></radialGradient>
 <linearGradient id="kjRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="kjGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".45" stop-color="#ffd23d"/><stop offset="1" stop-color="#e59a00"/></linearGradient>
 <linearGradient id="kjHood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3644"/><stop offset="1" stop-color="#17151c"/></linearGradient>
 <radialGradient id="kjSkin" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fffaf2"/><stop offset="1" stop-color="#f6e2cc"/></radialGradient>
 <linearGradient id="kjWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe6fb"/></linearGradient>
 <linearGradient id="kjCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a79fbd"/><stop offset="1" stop-color="#5e5577"/></linearGradient>
 <linearGradient id="kjPhones" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cbbdff"/><stop offset="1" stop-color="#9a83f5"/></linearGradient>
 <filter id="kjBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="kjSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
 <filter id="kjSmoke" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
 </defs>`
 const star=(x,y,r,c='url(#kjGold)',k='')=>`<path class="kjStar ${k}" style="transform-origin:${x}px ${y}px" d="M${x} ${y-r}C${x+r*.15} ${y-r*.15} ${x+r*.15} ${y-r*.15} ${x+r} ${y}C${x+r*.15} ${y+r*.15} ${x+r*.15} ${y+r*.15} ${x} ${y+r}C${x-r*.15} ${y+r*.15} ${x-r*.15} ${y+r*.15} ${x-r} ${y}C${x-r*.15} ${y-r*.15} ${x-r*.15} ${y-r*.15} ${x} ${y-r}Z" fill="${c}"/>`
 const body=`<ellipse class="kjShadow" cx="170" cy="168" rx="62" ry="7" fill="#000" opacity=".14" filter="url(#kjSoft)"/>
 <path d="M100 182Q101 147 134 140Q114 124 146 120H194Q226 124 206 140Q239 147 240 182Z" fill="url(#kjHood)" stroke="${ink}" stroke-width="2"/>
 <path d="M146 121Q170 140 194 121" fill="none" stroke="#4c4757" stroke-width="3"/>
 <path d="M157 131v24M183 131v24" stroke="#ff9fd2" stroke-width="3" stroke-linecap="round"/><circle cx="157" cy="157" r="3" fill="#ff9fd2"/><circle cx="183" cy="157" r="3" fill="#ff9fd2"/>
 <path d="M118 150q8 12 4 32M222 150q-8 12-4 32" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/>`
 const head=`<path d="M134 99C120 40 222 36 206 100" fill="none" stroke="url(#kjPhones)" stroke-width="7" stroke-linecap="round"/>
 <path d="M139 97Q131 59 171 59Q209 58 203 102Q201 132 171 133Q139 131 139 97Z" fill="url(#kjSkin)" stroke="${ink}" stroke-width="2"/>
 <ellipse cx="152" cy="111" rx="7" ry="4" fill="#ff8fbf" opacity=".45"/><ellipse cx="190" cy="111" rx="7" ry="4" fill="#ff8fbf" opacity=".45"/>
 <rect x="127" y="87" width="17" height="30" rx="8" fill="url(#kjPhones)" stroke="${ink}" stroke-width="2"/><rect x="197" y="87" width="17" height="30" rx="8" fill="url(#kjPhones)" stroke="${ink}" stroke-width="2"/>`
 const hair=`<path class="kjHair" d="M138 98Q121 89 136 76Q126 60 147 61Q152 47 167 57Q181 42 191 58Q212 50 208 72Q220 83 202 95L194 78Q181 95 168 78Q157 92 150 82Z" fill="${ink}"/><path d="M152 66q8-6 16 0M176 60q8-4 14 2" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>`
 const eyesOpen=`<g class="kjEyes"><ellipse cx="157" cy="98" rx="5" ry="6.5" fill="${ink}"/><ellipse cx="185" cy="98" rx="5" ry="6.5" fill="${ink}"/><circle cx="159" cy="95.5" r="1.8" fill="#fff"/><circle cx="187" cy="95.5" r="1.8" fill="#fff"/></g>`
 const happy=`<g class="kjHappy"><path d="M150 99q7-8 14 0M178 99q7-8 14 0" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/><path d="M155 109q16 9 31-2q-9 17-31 2Z" fill="#fff" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/></g>`
 const grin=`<path class="kjGrin" d="M158 110q12 6 24-1" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`
 const flamingo=`<g class="flamingo"><g transform="translate(-26 0)"><path d="M318 166l2-34M326 166l-4-34" stroke="#ff4fa3" stroke-width="3"/><path d="M300 120q4-26 26-24q22 2 16 22q-8 16-28 12q-14-2-14-10Z" fill="#ff94cb"/><path d="M332 100q6-30-6-42q-6-6-14-2" stroke="#ff94cb" stroke-width="7" fill="none"/><circle cx="310" cy="55" r="8" fill="#ff94cb"/><path d="M303 56q-10 2-12 10l6-2" fill="#191a17" stroke="#191a17" stroke-width="2"/><circle cx="311" cy="53" r="1.6" fill="#191a17" stroke="none"/><path d="M314 108q8 4 16-2" stroke="#e0538f" stroke-width="2.5" fill="none"/></g></g>`
 if(ok){
  const rays=[-38,-20,-4,12,30].map((a,i)=>`<path d="M170 -30L${158-i} 190H${182+i}Z" fill="url(#kjRay)" transform="rotate(${a} 170 -30)"/>`).join('')
  const angel=`<g class="kjAngel"><g class="kjBob">
  <ellipse cx="88" cy="20" rx="10" ry="2.6" fill="none" stroke="url(#kjGold)" stroke-width="2.4"/>
  <g class="kjWingB" style="transform-origin:84px 50px"><path d="M84 50Q58 24 46 34Q42 46 56 52Q46 58 54 66Q68 66 84 56Z" fill="url(#kjWing)" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="M58 44q10 2 20 8M58 58q12-2 22-4" fill="none" stroke="#b9c4e8" stroke-width="1.4"/></g>
  <path d="M80 54Q74 74 76 84L104 82Q102 66 96 54Z" fill="#fff" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="M80 80h22" stroke="url(#kjGold)" stroke-width="2.4"/>
  <circle cx="89" cy="38" r="15" fill="url(#kjSkin)" stroke="${ink}" stroke-width="1.8"/>
  <path d="M74 36Q70 22 82 23Q88 14 97 21Q108 19 105 33Q97 32 90 27Q84 35 74 36Z" fill="#ffd24d" stroke="#d99a00" stroke-width="1.2"/>
  <path d="M83 40q3-3 6 0M93 40q3-3 6 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/><path d="M87 46q3 3 7 0" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
  <ellipse cx="81" cy="45" rx="3" ry="2" fill="#ff8fbf" opacity=".5"/><ellipse cx="99" cy="45" rx="3" ry="2" fill="#ff8fbf" opacity=".5"/>
  <g class="kjWingF" style="transform-origin:96px 52px"><path d="M96 52Q122 26 134 36Q138 48 124 54Q134 60 126 68Q112 68 96 58Z" fill="url(#kjWing)" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="M122 46q-10 2-20 8M122 60q-12-2-22-4" fill="none" stroke="#b9c4e8" stroke-width="1.4"/></g>
  <path d="M100 62l14-8" stroke="url(#kjSkin)" stroke-width="5" stroke-linecap="round"/>
  </g></g>`
  const halo=`<g class="kjHalo"><ellipse cx="171" cy="37" rx="40" ry="10" fill="none" stroke="#ffe680" stroke-width="12" opacity=".55" filter="url(#kjBlur)"/><ellipse cx="171" cy="37" rx="38" ry="9" fill="none" stroke="${ink}" stroke-width="8"/><ellipse cx="171" cy="37" rx="38" ry="9" fill="none" stroke="url(#kjGold)" stroke-width="5"/><path class="kjShine" d="M142 32q14-5 30-5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`
  const sparks=star(236,52,13,undefined,'s1')+star(112,112,8,undefined,'s2')+star(262,104,7,undefined,'s3')+star(214,22,6,'#fff','s4')+star(128,30,5,'#fff','s5')
  const motes=[[60,140],[290,60],[250,150],[40,80],[300,130]].map(([x,y],i)=>`<circle class="kjMote m${i}" cx="${x}" cy="${y}" r="${2+i%2}" fill="#fff" opacity=".9"/>`).join('')
  panel.innerHTML=`<svg class="karma kj ${play?'play':''} good" viewBox="0 0 340 172" role="img" aria-label="Ein Engel setzt dem Skater einen leuchtenden Heiligenschein auf." style="fill:none;stroke:none">${defs}
  <rect width="340" height="172" fill="url(#kjSky)"/><g class="kjRays">${rays}</g><ellipse cx="171" cy="50" rx="110" ry="80" fill="url(#kjGlow)" class="kjAura"/>${motes}
  <g class="kjFig">${body}${head}${hair}${eyesOpen}${grin}${happy}</g>${halo}${angel}${sparks}${state.season===2?flamingo:''}</svg>
  <p class="joke" lang="en">Absolutely divine.</p>`
 }else{
  const cloud=`<g transform="translate(0 -7)"><g class="kjCloud"><path d="M118 30Q110 8 132 6Q142 -12 164 -4Q182 -16 200 -2Q226 -6 226 16Q240 24 228 34H126Q112 36 118 30Z" fill="url(#kjCloud)" stroke="#2a2340" stroke-width="2"/><path d="M134 16q10-6 20 0M176 10q12-6 22 2" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/></g></g>`
  const boltD='M184 24L162 56L178 58L158 84L174 82L162 104'
  const bolt=`<g class="kjBolt"><path d="${boltD}" fill="none" stroke="#ffe14d" stroke-width="18" stroke-linejoin="round" opacity=".7" filter="url(#kjBlur)"/><path class="kjBoltCore" d="${boltD}" fill="none" stroke="#ffe14d" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/><path class="kjBoltCore" d="${boltD}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/><path d="M170 46l-16 6M166 72l14 8" stroke="#fff3a6" stroke-width="2" stroke-linecap="round"/></g>`
  const xray=`<g class="kjXray"><path d="M100 182Q101 147 134 140Q114 124 146 120H194Q226 124 206 140Q239 147 240 182Z" fill="#ffe14d"/><path d="M139 97Q131 59 171 59Q209 58 203 102Q201 132 171 133Q139 131 139 97Z" fill="#ffe14d"/><path d="M151 96Q150 70 171 70Q192 70 191 96Q191 110 182 114V122H160V114Q151 110 151 96Z" fill="#fff" stroke="${ink}" stroke-width="2"/><ellipse cx="162" cy="96" rx="6" ry="7" fill="${ink}"/><ellipse cx="180" cy="96" rx="6" ry="7" fill="${ink}"/><path d="M166 118v4M171 118v4M176 118v4M170 134v40M150 144q20 6 40 0M148 154q22 6 44 0M150 164q20 6 40 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`
  const soot=`<g class="kjSoot"><path d="M135 100l-15-30 14 4-15-33 25 13-6-30 24 21 10-30 10 29 22-25-4 31 25-12-15 33 13-3-13 34Z" fill="${ink}"/><path d="M146 58l-4-6M178 52l3-7M200 66l6-3" stroke="#ff8a3d" stroke-width="2" stroke-linecap="round"/><ellipse cx="160" cy="118" rx="9" ry="4" fill="${ink}" opacity=".35"/><ellipse cx="190" cy="106" rx="6" ry="3" fill="${ink}" opacity=".3"/><path d="M150 70q10 6 20 0" stroke="#555" stroke-width="2"/>
  <g class="kjDaze"><ellipse cx="157" cy="98" rx="10" ry="11" fill="#fff" stroke="${ink}" stroke-width="2"/><ellipse cx="185" cy="98" rx="10" ry="11" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="158" cy="99" r="2.6" fill="${ink}"/><circle cx="184" cy="99" r="2.6" fill="${ink}"/></g>
  <path d="M160 118q5-4 10 0t10 0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/></g>`
  const smoke=`<g class="kjSmokeG" filter="url(#kjSmoke)">${[[150,50],[172,40],[194,52]].map(([x,y],i)=>`<g class="kjPuff p${i}"><circle cx="${x}" cy="${y}" r="9" fill="#e4e0ec" opacity=".8"/><circle cx="${x+6}" cy="${y-8}" r="7" fill="#f2effa" opacity=".65"/></g>`).join('')}</g>`
  const embers=[[140,70],[204,64],[176,46],[124,92],[218,90]].map(([x,y],i)=>`<circle class="kjEmber e${i}" cx="${x}" cy="${y}" r="2" fill="#ffb347"/>`).join('')
  const rain=Array.from({length:14},(_,i)=>`<path d="M${12+i*24} ${(i*37)%60+40}l-5 12" stroke="#b9aef0" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>`).join('')
  panel.innerHTML=`<svg class="karma kj ${play?'play':''} oops" viewBox="0 0 340 172" role="img" aria-label="Eine Gewitterwolke trifft den Skater mit einem Blitz. Er raucht und blinzelt." style="fill:none;stroke:none">${defs}
  <rect width="340" height="172" fill="url(#kjStorm)"/><g class="kjRain">${rain}</g>
  <g class="kjCam"><g class="kjFig">${body}${head}${hair}${eyesOpen}${grin}${soot}</g>${xray}${smoke}${embers}${bolt}${cloud}</g>
  <rect class="kjFlash" width="340" height="172" fill="#fff"/></svg>
  <p class="joke" lang="en">Well, shit.</p>`
 }
}
