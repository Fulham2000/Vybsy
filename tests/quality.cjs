const assert=require('node:assert/strict'),fs=require('node:fs')
process.chdir(require('node:path').resolve(__dirname,'../dist'))
const app={},points={},msg={},nav={querySelector(){}},document={addEventListener(){},querySelector(){},getElementById(){}},window={addEventListener(){},scrollTo(){}}
const data=new Map(),localStorage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)}
let reloaded=0,confirmed=0
const confirm=()=>{confirmed++;return true},location={reload(){reloaded++}}
const read=f=>fs.readFileSync(f+'.js','utf8'),a=read('app')
eval(['phrases','clips','objects','vice','indie','art','miamivibes','whimsy','ultra','usage','progress','moods','playground','heartbeat'].map(read).join('\n;')+';'+a.slice(0,a.lastIndexOf('initProgress()'))+`
function jump(){} function weather(){}
speak=()=>{};state.lootSound=state.chime=state.effects=false
assert.equal(new Set(bank.map(x=>x.a[0])).size,2599)
assert.equal(bank[1152].a[0],'Would that put you off?')
assert(validBackup(JSON.parse(backupText())))
save()
const base=JSON.parse(backupText())
delete base.backupVersion;delete base.progress.fastBySize
assert(validBackup(base))
const old=localStorage.getItem(key)
for(const obj of [{learned:[],progress:true},{...base,ok:1},{...base,learned:[9000]},{...base,progress:{...base.progress,days:{'2026-02-31':{}}}},{...base,game:{ids:[0],j:2}},{...base,records:{speed:{'x':1}}},{...base,progress:{...base.progress,badges:{s300:dayKey()}}}]){
 restoreBackup(JSON.stringify(obj));assert.equal(localStorage.getItem(key),old)
}
assert.equal(confirmed,0)
const set=localStorage.setItem
state.fav=[12];localStorage.setItem=()=>{throw Error('quota')}
assert.equal(save(),false);assert.deepEqual(JSON.parse(backupText()).fav,[12])
restoreBackup(JSON.stringify(base));assert.equal(reloaded,0);assert.equal(localStorage.getItem(key),old)
localStorage.setItem=set
restoreBackup(JSON.stringify(base));assert.equal(reloaded,1)
assert.deepEqual(JSON.parse(localStorage.getItem(key+'-undo')).fav,[12])
Object.assign(state,loadState());restorePrevious();assert.deepEqual(loadState().fav,[12])
for(const len of [5,10,20]){
 state.roundLen=len;start(mix);assert.equal(state.game.ids.length,len)
 for(let i=0;i<len;i++){
  const g=state.game
  started=performance.now()-100
  pick(g.ids[g.j])
  assert(validBackup(JSON.parse(backupText())),'invalid at '+i+' of '+len)
  advance()
 }
 assert.equal(state.progress.fastBySize[len].length,1)
 assert.equal(loadState().progress.fastBySize[len].length,1)
}
assert.equal(state.progress.fast.length,0)
for(const k of ['daily','talk','gap','spell','flip','listen','clock','bonus','death','rush']){
 launch(k);assert(validBackup(JSON.parse(backupText())),k)
}
for(const n of [7,14,28]){
 trendLength=n;const panel=trendPanel(state.progress.days,dayKey())
 assert.equal((panel.match(/onclick="dayDetail/g)||[]).length,n)
 assert(!/NaN|undefined/.test(panel))
}
for(let i=0;i<4;i++){brain(i);assert(!/NaN|undefined/.test(app.innerHTML));loot(i);assert(!/NaN|undefined/.test(app.innerHTML))}
for(let i=0;i<chartDefs.length;i++){charts(i);assert(!/NaN|undefined/.test(app.innerHTML))}
assert.equal(state.trainingMode,'classic')
chooseCategory(0)
assert.equal(state.game.mode,'classic')
assert.equal(state.game.opts.length,3)
const originalIds=state.game.ids.slice()
for(const mode of ['flip','listen','mix','classic']){
 setTrainingMode(mode)
 assert.equal(loadState().trainingMode,mode)
 assert.deepEqual(state.game.ids,originalIds)
 assert.equal(state.game.mode,mode)
}
pick(originalIds[0]);setTrainingMode('flip')
assert.equal(state.game.mode,'classic')
advance()
assert.equal(state.game.mode,'flip')
assert.equal(state.game.j,1)
assert.equal(state.game.score,1)
chooseCategory(0);assert.equal(state.game.j,1)
chooseCategory(1);assert.equal(state.game.mode,'flip')
launch('listen');setTrainingMode('classic');assert.equal(state.game.mode,'listen')
console.log('PASS category defaults, three answers, mode changes, resume and Playground')
clearTimeout(timer);clearTimeout(rushTimer)
console.log('PASS backups, undo, quota, 2599 prompts, split records, charts and views')
`)
