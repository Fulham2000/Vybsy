// One shared skater, two outcomes. Static artwork shows the final pose.
function jump(ok,play){
 const panel=document.querySelector('#jump')
 if(!panel)return
 const dark=state.dark!==false
 if(!dark&&!ok)return
 const angel=`
 <g class="angel">
  <path d="M92 75Q56 74 53 42Q68 51 87 50M91 68Q60 68 64 54" fill="white"/>
  <path d="M84 56Q72 76 74 89L116 85 107 56Z" fill="white"/>
  <circle cx="95" cy="43" r="20" fill="#fffdf5"/>
  <path d="M75 41Q68 22 85 24Q92 12 103 22Q119 19 115 38Q102 39 94 31Q87 42 75 41Z" fill="#ffd24d"/>
  <path d="M94 45v2m11-3v2m-8 7q4 4 8-1M78 89l-6 7m23-9-1 7"/>
  <ellipse cx="93" cy="13" rx="19" ry="4" fill="#ffda50"/>
  <path d="M107 67l22-24" stroke-width="10"/><path d="M107 67l22-24" stroke="white" stroke-width="5"/>
 </g>
 <g class="halo"><ellipse cx="170" cy="37" rx="40" ry="9" stroke-width="7"/><ellipse cx="170" cy="37" rx="40" ry="9" stroke="#ffd639" stroke-width="3.5"/></g>
 <path class="sparkle" d="M233 50l4 14 12 4-12 4-4 14-4-14-12-4 12-4ZM116 103l3 9 8 3-8 3-3 9-3-9-8-3 8-3Z" fill="#ffda50"/>`
 const flamingo=`<g class="flamingo"><g transform="translate(-26 0)"><path d="M318 166l2-34M326 166l-4-34" stroke="#ff4fa3" stroke-width="3"/><path d="M300 120q4-26 26-24q22 2 16 22q-8 16-28 12q-14-2-14-10Z" fill="#ff94cb"/><path d="M332 100q6-30-6-42q-6-6-14-2" stroke="#ff94cb" stroke-width="7" fill="none"/><circle cx="310" cy="55" r="8" fill="#ff94cb"/><path d="M303 56q-10 2-12 10l6-2" fill="#191a17" stroke="#191a17" stroke-width="2"/><circle cx="311" cy="53" r="1.6" fill="#191a17" stroke="none"/><path d="M314 108q8 4 16-2" stroke="#e0538f" stroke-width="2.5" fill="none"/></g></g>`
 const bolt=`
 <path class="bolt" d="M176 -4h38l-32 31h20l-49 57 13-38h-20Z" fill="#ffe053"/>
 <g class="smoke" stroke="#797383" stroke-width="3"><path d="M153 43q12-9 0-17t1-17M181 40q-10-6 0-14t-1-16M199 49q12-7 6-14"/></g>
 <path d="M110 82l-15-9m14 18-21 2m144-12 15-12m-14 23 19 3" />`
 const face=`<path d="M134 99C118 38 223 33 205 100" stroke-width="7"/>
 <rect x="129" y="89" width="82" height="28" rx="11" fill="#b5a2ff"/>
 <path d="M138 96Q130 59 171 59Q208 58 202 103Q200 132 170 132Q138 130 138 96Z" fill="#fffaf2"/>
 <path d="M137 98Q120 89 135 76Q125 60 146 61Q151 47 166 57Q180 42 190 58Q211 50 207 72Q219 83 201 95L193 78Q180 95 167 78Q156 92 149 82Z" fill="#201e25"/>
 <path d="M151 99q5-7 10 0m18 0q5-7 10 0m-33 10q16 8 29-3q-10 24-29 3Z" fill="white"/> `
 const burnt=`<g class="soot">
 <path d="M135 124l-13-31 13 3-17-33 24 11-7-28 23 19 10-28 9 27 22-24-5 30 25-11-16 33 13-3-11 38-5 18h-62Z" fill="#201e25"/>
 <g class="blink" fill="white"><ellipse cx="156" cy="98" rx="12" ry="14"/><ellipse cx="184" cy="98" rx="12" ry="14"/>
 <path d="M159 96v5m22-5v5" stroke-width="6"/></g><path d="M165 119h10" stroke="white"/></g>`
 panel.innerHTML=`<svg class="karma ${play?'play':''} ${ok?'good':'oops'}" viewBox="0 0 340 172" role="img" aria-label="${ok?'Ein Engel setzt dem Skater einen Heiligenschein auf.':'Ein Blitz trifft den Skater. Er blinzelt, die Haare rauchen.'}" stroke="#201e25" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <rect width="340" height="172" fill="${ok?'#e7f9d1':'#e9e2fc'}" stroke="none"/>
 <g class="skater">
 <path d="M102 178Q104 144 135 140Q108 115 154 119H190Q230 116 205 140Q237 142 238 178Z" fill="#201e25"/>
 <path d="M129 132l41 19 41-19m-55 14v18m28-18v18" stroke="#ffafdb"/>
 <g class="grin">${face}</g>${ok?'':burnt}</g>${ok?angel:bolt}${ok&&state.season===2?flamingo:''}</svg>
 <p class="joke" lang="en">${ok?'Absolutely divine.':'Well, shit.'}</p>`
}
