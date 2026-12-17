process.chdir(require("node:path").resolve(__dirname, "../dist"))
const fs=require('fs'),assert=require('assert'),app={},points={},msg={},nav={querySelector(){}},document={addEventListener(){},querySelector(){},getElementById(){}},window={addEventListener(){},scrollTo(){}}
let storage=null,localStorage={getItem(){return storage},setItem(k,v){storage=v}}
const read=f=>fs.readFileSync(f+'.js','utf8'),a=read('app')
eval(['phrases','clips','objects','vice','indie','art','miamivibes','whimsy','ultra','usage','progress','moods','playground','heartbeat'].map(read).join('\n;')+';'+a.slice(0,a.lastIndexOf('initProgress()'))+fs.readFileSync(__dirname+'/flow.txt','utf8'))
