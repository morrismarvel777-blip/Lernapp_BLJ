const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const core=require('./core.js')
const profile=()=>({age:4,birth:'2020-08-20',stats:{},stars:0})
const make=()=>({title:'Wort',items:['U','K','H'],answer:['K','U','H'],l:0})
test('Alter, ungültige Eingaben und Geburtstag mit bestehendem Fortschritt',()=>{
 const p=profile()
 p.stats.word={wins:5,level:1,run:2}
 assert.ok(Number.isNaN(core.ageOf('2019-02-29')))
 assert.equal(core.ageOf('2020-02-29',new Date(2024,1,29)),4)
 assert.equal(core.adjust(p,new Date(2025,7,19)),false)
 assert.equal(core.adjust(p,new Date(2025,7,20)),true)
 assert.deepEqual(p.stats.word,{wins:5,level:2,run:0})
 assert.equal(p.age,5)
 assert.equal(core.adjust(p,new Date(2025,7,20)),false)
 assert.deepEqual([3,4,5,6,7,8,9].map(core.ageLevel),[0,0,1,1,2,2,2])
})
test('Offene Aufgabe behält Reihenfolge, Eingabe und Versuche nur bei diesem Kind',()=>{
 const p=profile(),q=profile(),r=core.start(p,'word',make)
 r.used.push('K');r.selected.push(1);r.path=[1,2];core.mistake(r);core.snapshot(p,'word',r)
 r.items.reverse();r.used.push('U')
 const restored=core.start(JSON.parse(JSON.stringify(p)),'word',()=>assert.fail())
 assert.deepEqual(restored.items,make().items)
 assert.deepEqual(restored.used,['K']);assert.deepEqual(restored.selected,[1])
 assert.equal(restored.tries,1);assert.equal(restored.path,undefined)
 assert.deepEqual(core.start(q,'word',make).used,[])
 assert.deepEqual(core.start(p,'word2',make).used,[])
})
test('Dritter Fehler gibt rot und keinen Stern, gelöste Wiederholung räumt auf',()=>{
 const p=profile(),r=core.start(p,'word',make)
 assert.equal(core.mistake(r),false);assert.equal(core.mistake(r),false);assert.equal(core.mistake(r),true)
 core.complete(p,'word',r,false)
 assert.equal(p.review.word.status,'red');assert.equal(p.stars,0)
 const retry=core.start(p,'word',()=>assert.fail(),true)
 retry.repeating=true
 assert.equal(retry.tries,0);assert.deepEqual(retry.items,r.items)
 core.complete(p,'word',retry,true)
 assert.equal(p.review.word,undefined);assert.equal(p.stars,1)
 assert.equal(core.complete(p,'word',retry,true),false);assert.equal(p.stars,1)
})
test('Orange nach einem oder zwei Fehlern, kein Duplikat in offenen Aufgaben',()=>{
 for(const n of [1,2]){
  const p=profile(),r=core.start(p,'word',make)
  for(let i=0;i<n;i++)core.mistake(r)
  core.snapshot(p,'word',r);core.complete(p,'word',r,true)
  assert.equal(p.review.word.status,'orange');assert.deepEqual(p.drafts,{});assert.equal(p.stars,1)
 }
})
test('Schwierigkeit steigt nach drei Treffern und sinkt nach zwei schwierigen Runden',()=>{
 const p=profile()
 for(let i=0;i<3;i++)core.complete(p,'word',core.start(p,'word',make),true)
 assert.equal(p.stats.word.level,1)
 for(let i=0;i<2;i++)core.complete(p,'word',core.start(p,'word',make),false)
 assert.equal(p.stats.word.level,0)
})
function lessons(){
 const context={window:{addEventListener(){}}}
 vm.createContext(context)
 for(const f of ['games','art','playground','kerstin','thorsten','lessons','tibble','voice']){
  vm.runInContext(fs.readFileSync(f+'.js','utf8'),context,{filename:f+'.js'})
 }
 vm.runInContext('let p={stats:{}},world=0;Object.assign(globalThis,{worlds,words,transcript,optionClips,kerstinAudio,thorstenAudio,quiz})',context)
 return context
}
test('Alle Themen und Schwierigkeitsstufen haben spielbare Aufgaben und zwei Stimmen',()=>{
 const ctx=lessons()
 for(const key of Object.keys(ctx.transcript)){
  for(const voice of [ctx.kerstinAudio,ctx.thorstenAudio])assert.ok(Buffer.from(voice[key],'base64').length>600,key)
 }
 let count=0
 for(const w of ctx.worlds){
  for(const [,k] of w.slice(3)){
   count++
   assert.ok(ctx.transcript['topic_'+k],k)
   for(let level=0;level<3;level++)for(let n=0;n<35;n++){
    const round=ctx.makeRound(k,level)
    round.used=[]
    assert.ok(round.title,k)
    assert.ok(ctx.transcript[ctx.instruction(k,round)],k)
    for(const x of round.answer||[])assert.ok(round.items.includes(x),k)
    if(k==='money')assert.ok(round.items.includes(1))
    if(k==='memory')for(const x of round.items)assert.equal(round.items.filter(v=>v===x).length,2)
    if(k==='robot')assert.ok(!round.blocks.includes(round.goal))
   }
  }
 }
 assert.equal(count,54)
})
test('Web-App und Einzeldatei enthalten dieselben Bilder und Tonbibliotheken',()=>{
 const sw=fs.readFileSync('sw.js','utf8'),page=fs.readFileSync('spiel.html','utf8')
 const files=JSON.parse(sw.match(/^const files=(.+)$/m)[1])
 for(const path of fs.readdirSync('.').filter(f=>/\.(svg|webmanifest)$|^icon-\d+\.png$/.test(f))){
  assert.ok(files.includes('./'+path),path)
  if(path.endsWith('.svg'))assert.ok(page.includes(fs.readFileSync(path).toString('base64')),path)
 }
 assert.ok(!page.includes('<script src='))
 assert.ok(!page.includes('serviceWorker.register'))
 for(const f of ['kerstin.js','thorsten.js','lessons.js'])assert.ok(files.includes('./'+f))
})

test('Bleistift reagiert auf den aktiven Finger, Stopp und deaktivierte Klänge',()=>{
 const calls=[],params=()=>({cancelScheduledValues(){},setTargetAtTime(value){calls.push(value)}})
 const node=()=>({connect(){},disconnect(){},frequency:params(),Q:{},gain:params(),playbackRate:params(),start(){calls.push('an')},stop(){calls.push('aus')}})
 const context={sampleRate:1000,currentTime:0,createBuffer:()=>({getChannelData:()=>new Float32Array(100)}),createBufferSource:node,createBiquadFilter:node,createGain:node}
 const scope={context,p:{sound:true},window:{AudioContext:true,addEventListener(){}},document:{addEventListener(){}}}
 vm.runInNewContext(fs.readFileSync('pencil.js','utf8'),scope)
 const e={pointerId:1,clientX:10,clientY:40,timeStamp:0}
 scope.pencilStart(e);scope.pencilMove({...e,pointerId:2,clientX:30})
 assert.deepEqual(calls,['an'])
 scope.pencilMove({...e,clientX:30,timeStamp:20})
 assert.ok(calls.some(x=>x>0))
 scope.pencilStop(e);assert.equal(calls.at(-1),'aus')
 calls.length=0;scope.p.sound=false;scope.pencilStart(e);assert.deepEqual(calls,[])
})

test('Tibble Tink wird erst mit einem vollständigen Paket sichtbar',()=>{
 const {matches,valid,text}=require('./tibble.cjs')
 assert.ok(matches('Tibble Tink - Quirky & Zippy'))
 assert.ok(!matches('Tink'))
 assert.ok(!valid(Buffer.alloc(1500)))
 assert.ok(text.preview.includes('Lernland'))
 for(const available of [0,1,2]){
  const ctx={transcript:{preview:'Hallo',go:'Los'},kerstinAudio:{},thorstenAudio:{},tibbleAudio:[{},{preview:'a'},{preview:'a',go:'b'}][available]}
  vm.runInNewContext(fs.readFileSync('voice.js','utf8')+'\nthis.active=!!narrators.tibble',ctx)
  assert.equal(ctx.active,available===2)
 }
})

test('Der Starter aktualisiert ausschliesslich eine unveränderte Lernland-Kopie',t=>{
 const {desktopSync}=require('./tibble.cjs'),os=require('node:os'),path=require('node:path')
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lernland-copy-'))
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
 const project=path.join(dir,'Lernland'),game=path.join(project,'spiel.html'),desktop=path.join(dir,'Lernland.html')
 fs.mkdirSync(project)
 fs.writeFileSync(game,'alt')
 assert.equal(desktopSync(project)(),false)
 fs.writeFileSync(desktop,'alt')
 const update=desktopSync(project)
 fs.writeFileSync(game,'neu')
 assert.equal(update(),true)
 assert.equal(fs.readFileSync(desktop,'utf8'),'neu')
 const concurrent=desktopSync(project)
 fs.writeFileSync(desktop,'eigene Version')
 assert.equal(concurrent(),false)
 assert.equal(desktopSync(project)(),false)
 assert.equal(fs.readFileSync(desktop,'utf8'),'eigene Version')
})
test('Tibble Tink prüft Guthaben und stoppt vor einer möglichen Zusatzabrechnung',()=>{
 const {balance}=require('./tibble.cjs')
 const account={character_count:800,character_limit:1000}
 assert.equal(balance({...account,max_character_limit_extension:0}),200)
 assert.equal(balance({...account,allowed_to_extend_character_limit:false}),200)
 assert.throws(()=>balance({...account,allowed_to_extend_character_limit:true,max_character_limit_extension:1000}),/Zusatzkosten/)
 assert.throws(()=>balance({}),/Guthaben/)
})
test('Erzeugung nutzt jeden Satz einmal, behält Zwischenschritte und versendet nur Ansagetexte',async t=>{
 const {generate}=require('./tibble.cjs'),os=require('node:os'),path=require('node:path')
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lernland-test-'))
 t.after(()=>fs.rmSync(dir,{recursive:true,force:true}))
 const calls=[]
 let enough=false,fail=true
 const request=async (url,body)=>{
  if(url.startsWith('v2/voices'))return {voices:[{name:'Tibble Tink - Quirky & Zippy',voice_id:'demo'}]}
  if(url==='v1/user/subscription')return {character_count:0,character_limit:enough?500:1,max_character_limit_extension:0}
  assert.ok(url.startsWith('v1/text-to-speech/demo?'))
  assert.deepEqual(Object.keys(body).sort(),['language_code','model_id','text'])
  calls.push(body.text)
  if(fail&&calls.length===2)throw Error('Unterbrechung')
  return Buffer.concat([Buffer.from('ID3'),Buffer.alloc(600)])
 }
 const opts={request,dir,lines:{a:'Hallo',b:'Hallo',c:'Bravo'},voiceId:'',log(){}}
 await assert.rejects(generate(opts),/Guthaben/)
 assert.deepEqual(calls,[])
 enough=true
 await assert.rejects(generate(opts),/Unterbrechung/)
 fail=false
 const pack=await generate(opts)
 assert.equal(pack.a,pack.b)
 assert.deepEqual(Object.keys(pack),['a','b','c'])
 assert.deepEqual(await generate(opts),pack)
 assert.deepEqual(calls,['Hallo','Bravo','Bravo'])
})
test('Nur ein passendes und vollständiges Offline-Sprachpaket kann aktiviert werden',()=>{
 const scope={atob}
 vm.runInNewContext(fs.readFileSync('voicepack.js','utf8'),scope)
 const lines={preview:'Guten Morgen',win:'Prima'}
 const audio=Buffer.concat([Buffer.from('ID3'),Buffer.alloc(730)]).toString('base64')
 const data={format:'lernland-tibble-v1',text:lines,clips:{preview:audio,win:audio}}
 assert.equal(scope.validateVoicePack(data,lines).win,audio)
 assert.throws(()=>scope.validateVoicePack(data,{...lines,win:'Anderer Text'}))
 assert.throws(()=>scope.validateVoicePack({...data,clips:{win:audio}},lines))
 assert.throws(()=>scope.validateVoicePack({...data,clips:{preview:audio,win:Buffer.alloc(830).toString('base64')}},lines))
})

