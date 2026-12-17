process.chdir(require("node:path").resolve(__dirname, "../dist"))
const fs=require('fs'),assert=require('assert'),app={},document={addEventListener(){}},window={addEventListener(){}};let season=3;const localStorage={getItem:()=>JSON.stringify({season,night:true,fav:[100]})};
const read=f=>fs.readFileSync(f+'.js','utf8')
let a=read('app')
eval(['phrases','clips','objects','vice','indie','art','miamivibes','whimsy','ultra','usage','progress','moods','playground'].map(read).join('\n;')+';'+a.slice(0,a.lastIndexOf('initProgress()'))+`
const ids=homeSections.flatMap(s=>s[2])
assert.deepStrictEqual(ids.concat(topics.indexOf('Miami Vibes')).sort((a,b)=>a-b),topics.map((_,i)=>i))
assert.equal(bank.length,2599)
const html=topicSections()
assert.equal(html.match(/data-topic=/g).length,31)
assert.equal(html.match(/<h2/g).length,6)
assert(!html.includes('undefined'))
assert(bank.every((x,j)=>x.i===j&&x.a.length===3&&x.a.every(Boolean)))
assert(decks.every((d,i)=>topics[i]==='Aura Points'?d.length>=75:d.length===(i===27?250:75)))
for(const t of ids){
 const d=decks[t]
 state.learned=d.slice(0,d.length-1);stickerCheck(t,dayKey(),[])
 assert(!state.progress.badges['h'+(t*3+1)])
 state.learned=d.slice();stickerCheck(t,dayKey(),[]);assert(state.progress.badges['h'+(t*3+1)])
}
for(const n of [50,75]){
 const g={topic:0,ids:decks[0].slice(0,n),j:n-1,elapsed:1000,combo:n,score:n}
 updateProgress(g,g.ids[n-1],true,100)
}
assert(!records().includes('Archiv')&&records().includes('75/75')&&records().includes('Absolute Legends'))
console.log('PASS',bank.length,homeSections.map(x=>x[2].length))
`)
