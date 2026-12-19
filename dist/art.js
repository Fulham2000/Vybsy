const drawings=[
'<path d="M12 42V16Q12 8 20 8H40Q49 8 49 17V45H12Z" fill="#ff6452"/><path d="M16 14H44V23H16ZM16 28H32V36H16ZM37 28H44V44H37Z" fill="white"/><path d="M26 14V23M20 40H26M6 48H54M4 35L8 34M52 17l5-3"/><circle cx="21" cy="46" r="4" fill="black"/><circle cx="41" cy="46" r="4" fill="black"/>',
'<path d="M28 5Q31 26 52 28Q31 30 28 54Q26 31 5 28Q26 24 28 5Z" fill="white"/><path d="M25 26v3m6-3v3m-6 4q3 4 6 0M47 6v11m-5-6h10M9 42v8m-4-4h8"/>',
'<circle cx="30" cy="30" r="23" fill="white"/><path d="M28 18l11 8-4 12H22l-5-12Z" fill="black"/><path d="M28 18l2-11m9 19 13-2M35 38l7 11M22 38l-5 10M17 26 8 23M21 10l9 3 8-4M9 34l5 8 6 1M45 42l5-13-6-4M25 52l5-5 7 4"/>',
'<path d="M7 16Q6 10 14 10H47Q54 10 53 17L51 40Q51 46 45 46H13Q6 46 7 39Z" fill="white"/><path d="M24 19l14 9-14 9Z" fill="black"/><path d="M18 52h24M30 46v6M12 18v6"/>',
'<path d="M7 28Q-1 6 24 9Q47-1 50 18Q62 28 48 38Q48 52 30 46L15 54L17 44Q0 45 7 28Z" fill="white"/><path d="M16 24l7-1m1-5v10m8-5h7m-4-5v10M19 32q10 10 20-2"/>',
'<path d="M6 16c24 0 17 28 44 28m-8-8 9 8-9 8M6 44q13 0 17-10m11-12q5-7 16-6M42 8l9 8-9 8" stroke-width="4"/>']
const paths={charts:'M3 3v18h18M6 15l5-6 4 3 6-8M16 4h5v5',home:'M3 11 12 3l9 8v10h-6v-7H9v7H3Z',heart:'M12 21C-6 10 5-2 12 6c7-8 18 4 0 15Z',stats:'M5 20V12M12 20V4M19 20V8',gear:'M3 7h3m5 0h10M3 17h10m5 0h3M6 7a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M13 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',sound:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',back:'M20 12H4m7-7-7 7 7 7',arrow:'M3 12h17m-7-7 7 7-7 7',game:'M7 7h10a5 5 0 0 1 4.8 6.4l-1.1 3.7a2 2 0 0 1-3.4.8L15 15.5H9l-2.3 2.4a2 2 0 0 1-3.4-.8l-1.1-3.7A5 5 0 0 1 7 7ZM8 10v3.5M6.25 11.75h3.5M15.5 10.5h.01M17.5 12.5h.01'}
function icon(i){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'}
function art(i){return '<svg aria-hidden="true" class="pic" viewBox="0 0 60 60">'+drawings[i]+'</svg>'}
drawings.splice(5,0,
 '<path d="M5 46h50M9 46V23h13v23m0 0V15h8V9h5v6h6v31m0-20h10v20M32 9V3" fill="white"/><path d="M14 30h3m-3 6h3m11-14h7m-7 7h7m-7 7h7M5 51h50M8 16l-3-4m9 2V7"/>',
 '<rect x="4" y="12" width="52" height="36" rx="5" fill="white"/><rect x="10" y="20" width="40" height="15" rx="7" fill="#ffb5ce"/><circle cx="19" cy="27.5" r="4" fill="white"/><circle cx="41" cy="27.5" r="4" fill="white"/><path d="M14 47l3-7h26l3 7M26 28h8"/>')
const santaFace=`<path d="M12 24Q7 6 28 5Q43 1 54 18L41 14L43 25Z" fill="#ff544c"/>
<circle cx="54" cy="18" r="5" fill="#fff"/>
<path d="M10 25Q1 33 11 39Q8 48 20 48Q28 62 37 49Q49 50 47 40Q56 34 46 25Z" fill="white"/>
<rect x="13" y="21" width="31" height="18" rx="8" fill="#ffceab"/>
<rect x="8" y="16" width="40" height="9" rx="4" fill="white"/>
<path d="M13 26l13 3q-5 12-13 0ZM43 26l-13 3q5 12 13 0Z" fill="#191a17"/>
<ellipse cx="28" cy="34" rx="5" ry="3" fill="#ff7368"/>
<path d="M21 43q7-6 14 0"/>`
drawings.splice(7,0,santaFace)
drawings.splice(8,0,
 '<path d="M12 23h32l-4 23q-12 8-24 0Z" fill="white"/><path d="M44 26q18 5-2 14M19 16q-7-6 0-11m10 11q-7-6 0-11m10 11q-7-6 0-11M8 52h40M22 30v3m12-3v3m-12 8q6-6 12 0"/>',
 '<path d="M6 9h43v27H26L11 48V36H6Z" fill="white"/><path d="M16 21h2m8 0h2m8 0h2M36 42h18m-9-9v18"/>',
 '<path d="M30 4l7 16 18 2-14 12 4 19-15-10-16 10 5-19L5 22l18-2Z" fill="#ffef80"/><path d="M25 25v4m10-4v4m-10 5q5 6 10 0M49 8v8m-4-4h8"/>')
const brokenHeart='<path d="M25 51Q-6 28 9 14Q18 6 28 17L21 29 30 32 23 41Z" fill="#ff798e"/><path d="M31 51L30 42 37 31 28 27 35 14Q44 5 52 15Q64 29 31 51Z" fill="#ff798e"/>'
drawings.splice(11,0,brokenHeart,brokenHeart+'<path d="M8 40H2m10 5-6 5M43 6h12m-5-4 5 4-5 4"/>',brokenHeart+'<path d="M7 39v12l7-6M41 49h13m-7-6v12"/><circle cx="45" cy="21" r="3" fill="white"/>')
paths.cup='M6 3H18V9C18 18 6 18 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V21M7 21H17'
// Original line drawings for the daily collection.
const charms=[
 '<path d="M9 22h35q0 26-18 26T9 22Z" fill="#fff"/><path d="M44 25q20-2 7 11l-9 2M8 50h40M17 16q-5-5 1-10m11 10q5-6 0-11M18 29l5 2m10-2-5 2m-5 8h6"/>',
 '<path d="M42 8l6 1-1 8Q53 49 17 51Q4 50 6 42Q37 35 42 8Z" fill="#ffdb4d"/><path d="M15 45Q39 39 43 23M37 18q-8-7-13 1t7 8q-8 9 2 11M39 10l10 2"/>',
 '<path d="M23 10h21v27q0 12-11 13L9 45q-9-7 1-13l13-4Z" fill="#ffcf54"/><path d="M22 8h24v10H22ZM31 49q-2-14 12-13M13 44l-3-11M27 24v4m10-4v4m-9 4q4 4 8 0"/>',
 '<path d="M35 9H18Q5 10 5 26t14 17h17l12 10h8l-9-20Z" fill="#fff"/><ellipse cx="35" cy="26" rx="13" ry="17" fill="#ded9ff"/><ellipse cx="35" cy="26" rx="6" ry="9" fill="#fff"/><path d="M12 14v4m0 7v4m1 6v3m14 4 7 7"/>',
 '<path d="M8 15Q30-2 52 15L29 54Z" fill="#ffdc72"/><path d="M8 15Q30-2 52 15l-4 7Q28 9 12 22Z" fill="#f2a76e"/><path d="M22 5V2m6 2 3-3m5 5 6-4M23 30v3m11-3v3m-8 5h5"/><circle cx="23" cy="21" r="4" fill="#ff7265"/><circle cx="40" cy="25" r="4" fill="#ff7265"/>',
 '<path d="M29 12Q13 1 11 19Q-1 24 8 35Q6 48 19 46Q26 57 32 48Q48 53 48 41Q61 31 50 22Q51 11 41 13Q36 3 29 12Z" fill="#ffafc5"/><path d="M29 12v9m-18-2 7 4M8 35l7-1m33 7-5-3m7-16-7 3M21 27v5m16-5v5m-13 4q6 6 11 0M28 48v-5"/>',
 '<path d="M5 48Q17 46 8 21Q18 22 23 37L24 9Q32 17 32 34Q38 15 50 13L42 39L55 31L49 48Z" fill="#b3f864"/><path d="M23 39v3m13-3v3M5 51h49"/>',
 '<ellipse cx="30" cy="31" rx="25" ry="10" fill="#b2a1ff"/><path d="M14 30Q17-3 40 14L47 30Z" fill="#fff"/><path d="M25 19v4m10-4v4M21 43l-4 9m14-9v12m9-12 5 9"/><circle cx="16" cy="34" r="2"/><circle cx="31" cy="36" r="2"/><circle cx="45" cy="34" r="2"/>',
 '<path d="M20 50V39Q-2 26 14 12Q30-2 46 12Q62 26 40 39V50Z" fill="white"/><path d="M16 20l8 8m-8 0 8-8m12 0 8 8m-8 0 8-8M27 50v-7m7 7v-7M28 36l2-3 2 3"/>'
]
function charm(i){return '<svg class="charm" aria-hidden="true" viewBox="0 0 60 60">'+charms[i]+'</svg>'}

drawings.splice(14,0,
 // Gym Reaper
 '<path d="M12 52Q10 10 30 9Q50 10 48 52Z" fill="#222"/><path d="M23 35Q10 20 30 18Q50 20 37 35V41H23Z" fill="white"/><path d="M24 26v3m12-3v3M28 41v-4m5 4v-4M5 46h50"/><path d="M6 38h7v16H6zM47 38h7v16h-7z" fill="#bcff51"/>',
 // Nine to Die
 '<path d="M9 10h42v31H9zM25 42l-3 8h16l-3-8M16 50h28" fill="white"/><path d="M16 17l7 7m0-7-7 7m20-7 7 7m0-7-7 7M24 34q6-7 12 0"/><path d="M42 35l-5 12 6 8 6-8-4-12Z" fill="#ff605f"/>',
 // Hangxiety
 '<path d="M12 24Q7 39 15 50H45Q53 37 46 24Z" fill="#fff"/><path d="M8 24L21 4l21 20Z" fill="#ff8abb"/><path d="M17 31l8 3-8 2m25-5-8 3 8 2M26 44q5-6 10 0M41 6l-4 8h8l-3 7m10-6 4-3M13 16l15-4"/>',
 // Emotional Damage
 brokenHeart+'<g transform="rotate(-32 31 30)"><rect x="14" y="24" width="34" height="12" rx="6" fill="#fff5c3"/><path d="M25 25v10m11-10v10m-16-5h1m20 0h1"/></g>',
 // Broke AF
 '<path d="M9 21L5 12l14 3Q28 9 40 17L49 12l-2 12Q58 35 45 45V52H36V47H22V52H13V44Q2 36 9 21Z" fill="#ffa1bc"/><ellipse cx="29" cy="35" rx="9" ry="6" fill="white"/><path d="M26 34v2m6-2v2M14 23l6 5m0-5-6 5m24-5 6 5m0-5-6 5M29 14l-3 6 6 1-3 5"/>',
 // Resting Brunch Face
 '<path d="M8 49V26Q-1 8 28 8Q55 8 47 26V49Z" fill="#ffbc60"/><path d="M14 39Q8 31 17 26Q19 12 32 19Q46 18 42 32Q46 46 31 43Q19 49 14 39Z" fill="white"/><circle cx="28" cy="31" r="10" fill="#ffe253"/><path d="M19 27l6 2m6 0 6-2m-13 9h8M49 34l7-1m-6 7 5 3"/>'
)

// Zeitgeist 2026 · same 60-unit linework as the original topics
drawings.splice(20,0,
 '<path fill="#f2d578" d="M33 4 9 34h17l-3 22 28-34H33Z"/><path d="M11 12l5 4M46 9l-3 6m5 25 6 3M9 47l5-3"/>',
 '<rect x="4" y="12" width="52" height="37" rx="6" fill="#b9b1ed"/><rect x="10" y="19" width="40" height="16" rx="8" fill="#fffdf3"/><circle cx="19" cy="27" r="4"/><circle cx="41" cy="27" r="4"/><path d="M15 49l4-9h22l4 9M27 27h6"/>',
 '<rect x="7" y="15" width="46" height="35" rx="8" fill="#96d7cd"/><path d="M30 14V8M3 28v9m54-9v9M16 24l7 7m0-7-7 7m20-6h8m-23 16 6-4 6 4 6-4"/><circle cx="30" cy="7" r="4" fill="#ff987e"/>',
 '<path d="M12 54V9m-5 45h11"/><path fill="#eacb97" d="M12 12Q23 3 35 10T54 9L50 22l4 12q-10 7-21 1t-21 1Z"/><path d="M25 19v3m14-2v3m-12 5 9 1"/>',
 '<path fill="#ffab98" d="m30 4 7 11 14-4-3 15 9 9-14 5-2 14-12-8-13 8-1-15-12-6 10-10-2-13 13 5Z"/><path d="M21 25v4m17-4v4m-13 9q5-6 10 0"/>',
 '<circle cx="30" cy="32" r="20" fill="#ffb38f"/><circle cx="30" cy="32" r="14" fill="#fffaf0"/><path d="M30 22v10l7 4M15 47l-4 7m34-7 4 7M7 21Q0 5 21 6ZM39 6q21-1 14 15Z"/>',
 '<path fill="#c6b7ef" d="M7 24h46v29H7Z"/><path fill="#fff7dc" d="M6 24 4 14 49 4l3 10Z"/><path d="m13 12 7 8m6-11 7 8m6-11 7 8M7 33h46M18 40h24M18 46h13"/>')

// Lord of the Dings – crowned box of odds and ends
drawings.splice(27,0,`<path fill="#ffc94e" d="M17 19 13 5l11 6 6-9 6 9 11-6-4 14Z"/>
<path fill="#ac90ff" d="M9 26h42v24l-21 7-21-7Z"/>
<path fill="#fff1b7" d="m9 26 21-7 21 7-21 7Z"/>
<path d="m20 26-5-9m24 10 5-9" /><circle cx="14" cy="15" r="5" fill="#5cf1da"/>
<path fill="#ff779f" d="m37 22 5-10 4 3 6-1-2 6 3 4-6 1-3 5-3-6Z"/>
<path fill="#dacaff" d="m9 26 21 7-6 7-21-7Zm42 0-21 7 6 7 21-7Z"/>
<path d="M21 43v2m18-2v2m-13 2q4 5 8 0"/>`)

// Glitch Gator rides a flamingo float.
drawings.splice(28,0,`<g stroke-width="2.1" stroke-linejoin="round">
<circle cx="29" cy="27" r="23" fill="#ffca78" stroke="none"/>
<path fill="#52d9ac" d="M22 43Q14 36 17 26Q5 28 4 20Q3 15 10 15L17 14Q16 7 23 7L28 9Q36 3 39 14L43 25L39 24L43 32L39 32L41 43Z"/>
<path fill="#fff" d="M9 23l3 6 3-5 4 5 2-6 4 4 3-7Q20 24 9 23Z"/>
<path fill="#302145" d="M15 12L27 12Q26 23 18 18ZM29 12L41 11Q40 22 32 18Z"/>
<path stroke="white" d="M19 14l2 2m12-2 2 2"/><path d="M8 18h1m17 12 4 2"/>
<path fill="#ff73b2" fill-rule="evenodd" d="M4 43a25 11 0 1 0 50 0a25 11 0 1 0-50 0M14 41a15 4 0 1 0 30 0a15 4 0 1 0-30 0"/>
<path fill="#ff73b2" d="M42 43Q46 38 44 29Q42 18 51 18Q58 18 56 26L51 27Q56 38 50 46"/>
<path fill="#ffdc74" d="M54 23q6 0 4 8l-6-4Z"/><circle cx="50" cy="22" r="1" fill="#191a17"/>
<path stroke="#fff" d="M12 46q4 3 10 3"/><path fill="#52d9ac" d="M17 33q-8 7 0 9l5-6"/>
</g>`)

// Camden's least punctual busker
drawings.splice(29,0,`<g stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
<path stroke="#de7642" d="M22 48v8m-5 0 5-2 4 2m9-8v8m-4 0 4-2 5 2"/>
<path fill="#abb9dc" d="M17 25Q9 10 26 10Q41 10 36 27Q53 51 30 52Q15 52 13 43L3 45l7-12Z"/>
<path fill="#5bcbba" d="M15 25q12 6 21 0l3 6q-12 6-26 0Z"/>
<path fill="#ffb540" d="M34 19l10 4-10 3Z"/>
<circle cx="29" cy="20" r="4" fill="white"/><circle cx="30" cy="21" r="1.5" fill="#17151f"/>
<g transform="rotate(-12 24 11)"><path fill="#302b46" d="M12 12 14 2l10 2 9-2 3 10Z"/><path stroke="#fa627f" d="M14 9h20"/><path d="M7 12h34" stroke-width="4"/></g>
<path fill="#ffd190" d="M30 40 51 22l1-4 6 3-3 6-4-1-18 18Z"/>
<path fill="#ff8275" d="M20 38q3-9 10-5 10 2 5 10l-5 2q-2 14-14 7-10-10 4-14Z"/>
<circle cx="27" cy="41" r="3" fill="#26223a"/><path fill="#8694c2" d="M10 31q-1 16 11 13l-2-6Z"/>
<path d="M46 11V4l8 2"/><ellipse cx="43" cy="12" rx="3" ry="2" fill="#252036"/></g>`)
// 5.80: Strich-Icons für die Turnier-Stationen und die Daily Quest
paths.coffee='M4 9H17V14A5 5 0 0 1 12 19H9A5 5 0 0 1 4 14ZM17 11H19A2 2 0 0 1 19 15H17M8 3V6M12 3V6M3 21H18'
paths.dinner='M7 3V10M5 3V8A2 2 0 0 0 9 8V3M7 10V21M17 21V3C14 5 14 10 14 13H17'
paths.city='M3 21H21M5 21V11H10V21M10 21V5H15V21M15 21V9H19V21M7 14H8M12 8H13M12 12H13M17 12H18'
paths.target='M12 3A9 9 0 1 0 21 12M12 7A5 5 0 1 0 17 12M12 12L20 4M17 4H20V7'
paths.rose='M7 4L9.5 6.5L12 3L14.5 6.5L17 4V8.5A5 5 0 0 1 7 8.5ZM12 13.5V21M12 18C10.5 16 8 15.5 6.5 16.5C8 18.5 10.5 18.5 12 18ZM12 16.5C13.5 14.5 16 14 17.5 15C16 17 13.5 17 12 16.5Z'
paths.mic='M12 3A3 3 0 0 1 15 6V11A3 3 0 0 1 9 11V6A3 3 0 0 1 12 3ZM6 11A6 6 0 0 0 18 11M12 17V21M9 21H15'
paths.check='M4 12.5L9.5 18L20 6'
paths.star='M12 3L14.6 9.2L21 9.6L16 13.8L17.6 20.2L12 16.7L6.4 20.2L8 13.8L3 9.6L9.4 9.2Z'
paths.pint='M6 3H17L15.5 20A1 1 0 0 1 14.5 21H8.5A1 1 0 0 1 7.5 20ZM6.5 8H16.5M17 9H19A2 2 0 0 1 19 15H16.5'
paths.boom='M3 8H21V19H3ZM8 8V5H16V8M8 13.5A2.5 2.5 0 1 0 8 13.6M16 13.5A2.5 2.5 0 1 0 16 13.6M11 11H13'
paths.phone='M7 2H17A1 1 0 0 1 18 3V21A1 1 0 0 1 17 22H7A1 1 0 0 1 6 21V3A1 1 0 0 1 7 2ZM11 18H13'
paths.crown='M3 8L7.5 12L12 5L16.5 12L21 8L19 18H5ZM5 21H19'
paths.gavel='M14.5 3.5L20.5 9.5L15.5 14.5L9.5 8.5ZM12.5 11.5L4 20M3 21H12'
paths.scale='M12 3V21M7 21H17M5 7H19M5 7L2 14A3 3 0 0 0 8 14ZM19 7L16 14A3 3 0 0 0 22 14Z'
paths.flame='M12 22C7.5 22 5 19 5 15.5C5 11 9 9 9 4C12 6 13 8 12.5 11C14 10 15 8.5 15 7C17.5 9.5 19 12.5 19 15.5C19 19 16.5 22 12 22Z'
