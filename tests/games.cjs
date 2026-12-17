process.chdir(require("node:path").resolve(__dirname, "../dist"))
const fs=require('fs'),assert=require('assert'),app={},document={addEventListener(){}},window={addEventListener(){}};let season=3;const localStorage={setItem(){},getItem(){return null}};const oldStorage={getItem:()=>JSON.stringify({season,night:true,fav:[100]})};
const read=f=>fs.readFileSync(f+'.js','utf8')
let a=read('app')
eval(['phrases','clips','objects','vice','indie','art','miamivibes','whimsy','ultra','usage','progress','moods','playground'].map(read).join('\n;')+';'+a.slice(0,a.lastIndexOf('initProgress()'))+`
for(const k of ['talk','flip','gap','listen','spell','mix','classic','clock']){
 const ids=k==='talk'?replies:k==='gap'?gapIds:k==='spell'?spellIds:allCards
 for(let j=0;j<ids.length;j++){
  const id=ids[j],g={mode:k,j,ids,name:games[k][0],lvl:1+j%17},m=kind(g,id)
  state.game=g;prepare(g,id,m)
  assert(g.opts.includes(id)&&new Set(g.opts).size===3)
  const html=exerciseBody(g,id,m)
  g.pick=g.opts.find(x=>x!==id)
  const feedback=exerciseFeedback(g,id,m).split('role="status">').at(-1)
  assert(feedback.startsWith("Lösung · ") && !feedback.includes("Deine Wahl") && !feedback.includes("Noch üben"))
  assert(!html.includes('undefined')&&!exerciseFeedback(g,id,m).includes('undefined'))
 }
 console.log(k,ids.length)
}
const date=dayKey()
state.progress.days[shift(date,-7)]={words:{1:[1,1]}}
state.progress.words[2]={last:shift(date,-20)}
state.learned=[2];state.progress.words[3]={slow:true}
assert.equal(personalPools().rusty[0],2);assert.equal(personalPools().close[0],3);assert.equal(personalPools().flash[0],1)
assert.equal(new Set(dailySet().ids).size,5)
`)
