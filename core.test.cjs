const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const core=require('./core.js')
const profile=()=>({age:4,birth:'2020-08-20',stats:{},stars:0})
const make=()=>({title:'Wort',items:['U','K','H'],answer:['K','U','H'],l:0})

function setupDialog(db){
 const fields={'#pin':{},'#setup':{isConnected:true},'#username':{value:'Test'},'#secret':{value:'0352'},'#confirmPIN':{value:'0352'}}
 const state={db,arrow:'',modal:{open:true},$:key=>fields[key],pop(title,html){state.html=html}}
 vm.createContext(state)
 vm.runInContext(fs.readFileSync('account.js','utf8'),state)
 state.credentials=async()=>({hash:'test'})
 state.firstChild=()=>{state.next=true}
 fields['dialog [role=alert]']={}
 state.alert=fields['dialog [role=alert]']
 state.setup()
 state.submit=previous=>{
  if(previous!==undefined)fields['#previous']={value:previous}
  return fields['#setup'].onsubmit({preventDefault(){},target:fields['#setup']})
 }
 return state
}
test('Erste Einrichtung und Übernahme ohne individuelle PIN fragen nur nach einer neuen PIN',async()=>{
 for(const db of [{kids:[]},{kids:[profile()]},{kids:[profile()],pin:''},{kids:[profile()],pin:'4826'},{kids:[profile()],pin:4826}]){
  const dialog=setupDialog(db)
  assert.doesNotMatch(dialog.html,/previous|bisherige PIN|4826/i)
  assert.match(dialog.html,/Neue PIN/)
  await dialog.submit()
  assert.ok(dialog.next)
  assert.equal(db.auth,undefined)
 }
})
test('Eine geänderte alte PIN muss vor der Übernahme bestätigt werden',async()=>{
 const db={kids:[profile()],pin:'0764'}
 const dialog=setupDialog(db)
 assert.match(dialog.html,/id="previous"/)
 assert.doesNotMatch(dialog.html,/0764/)
 await dialog.submit('4826')
 assert.match(dialog.alert.textContent,/bisherige PIN/)
 assert.ok(!dialog.next)
 assert.equal(db.pin,'0764')
 await dialog.submit('0764')
 assert.ok(dialog.next)
})
test('Ein bereits eingerichteter Zugang öffnet die Anmeldung statt der Ersteinrichtung',()=>{
 const dialog=setupDialog({kids:[profile()],auth:{hash:'test'}})
 assert.match(dialog.html,/id="pin"/)
 assert.doesNotMatch(dialog.html,/previous|confirmPIN/)
})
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
 for(const f of ['games','art','playground','forest','activities','memory','studio','kerstin','thorsten','lessons','fips','voice']){
  vm.runInContext(fs.readFileSync(f+'.js','utf8'),context,{filename:f+'.js'})
 }
 vm.runInContext('let p={stats:{}},world=0;Object.assign(globalThis,{worlds,words,topicKey,transcript,optionClips,kerstinAudio,thorstenAudio,fipsAudio,fipsText,quiz})',context)
 return context
}
test('Alle Themen und Schwierigkeitsstufen haben spielbare Aufgaben und drei Stimmen',()=>{
 const ctx=lessons()
 for(const key of Object.keys(ctx.transcript)){
  for(const voice of [ctx.kerstinAudio,ctx.thorstenAudio,ctx.fipsAudio])assert.ok(Buffer.from(voice[key],'base64').length>600,key)
 }
 let count=0
 for(const w of ctx.worlds){
  for(const [,k] of w.slice(3)){
   count++
   assert.ok(ctx.transcript[ctx.topicKey(k)],k)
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
 assert.equal(count,57)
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
 for(const f of ['kerstin.js','thorsten.js','lessons.js','fips.js','forest.js','activities.js'])assert.ok(files.includes('./'+f))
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


test('Fips hat eigene lokale MP3-Aufnahmen und Texte für alle Tipps',()=>{
 const ctx=lessons()
 const keys=new Set([...Object.keys(ctx.transcript),...Object.keys(ctx.fipsText)])
 assert.equal(keys.size,488)
 assert.equal(Object.keys(ctx.fipsAudio).length,keys.size)
 for(const k of keys){
  const audio=ctx.fipsAudio[k]
  assert.ok(audio&&audio!==ctx.kerstinAudio[k]&&audio!==ctx.thorstenAudio[k],k)
  const data=Buffer.from(audio,'base64')
  assert.ok(data.length>600&&data[0]===255&&(data[1]&224)===224,k)
 }
 for(const w of ctx.worlds)for(const [,k] of w.slice(3)){
  for(let level=0;level<3;level++){
   const round={...ctx.makeRound(k,level),used:[]}
   assert.ok(keys.has(ctx.friendTip(k,round)),k)
  }
 }
})
test('Fips berücksichtigt den aktuellen Spielzug und die Reihenfolge der Schleife',()=>{
 const ctx=lessons()
 const cases=[
  ['count',{answer:[4]},'tip_count'],['count',{answer:[4],tapped:2},'help_more'],
  ['count',{answer:[4],tapped:4},'tip_last'],['plus',{a:2,b:1,apples:2},'help_plusMore'],
  ['plus',{a:2,b:1,apples:3},'help_sum'],['minus',{b:2,apples:1},'help_minusMore'],
  ['minus',{b:2,apples:2},'help_left'],['trace',{cover:0},'help_traceStart'],['trace',{cover:5},'tip_trace'],
  ['money',{used:[]},'help_first'],['money',{used:[1]},'help_money'],
  ['robot',{blocks:[]},'help_robotStart'],['robot',{blocks:[1]},'help_robot'],
  ...[0,1,2,3].map(n=>['shoes',{used:Array(n)},'shoe'+n])
 ]
 for(const [k,r,expected] of cases){
  assert.equal(ctx.friendTip(k,r),expected)
  assert.ok(ctx.fipsAudio[expected],expected)
 }
})
test('Die erste Umstellung bewahrt Sterne, Stummschaltung und spätere Stimmwahl',()=>{
 const ctx=lessons()
 const db={kids:[{narrator:'thorsten'},{narrator:'kerstin',stars:8,voice:false,tempo:'slow'},{narrator:'tibble'}],index:1}
 assert.equal(ctx.introduceFips(db),true)
 assert.deepEqual(db.kids[1],{narrator:'fips',stars:8,voice:false,tempo:'slow'})
 assert.equal(db.kids[0].narrator,'thorsten')
 assert.equal(db.kids[2].narrator,'fips')
 db.kids[1].narrator='kerstin'
 assert.equal(ctx.introduceFips(db),false)
 assert.equal(db.kids[1].narrator,'kerstin')
 assert.equal(ctx.introduceFips({kids:[],index:0}),true)
})
test('Wiedergabe nutzt die eingebetteten Daten, stoppt beim Wechsel und bleibt stumm auf Wunsch',()=>{
 const ctx=lessons(),events=[]
 ctx.document={querySelector:()=>null}
 ctx.hideCaption=()=>{}
 ctx.showCaption=(key,who)=>events.push([key,who])
 ctx.Audio=class{
  play(){this.onplaying();return Promise.resolve()}
  pause(){}
 }
 vm.runInContext("p.voice=true;p.narrator='fips';p.tempo='slow';say('count')",ctx)
 const player=vm.runInContext('player',ctx)
 assert.equal(player.src,'data:audio/mpeg;base64,'+ctx.fipsAudio.count)
 assert.equal(player.playbackRate,.84)
 const late=player.onplaying
 vm.runInContext("say('help_clock')",ctx)
 late()
 vm.runInContext("p.narrator='thorsten';say('count');p.voice=false;say('plus')",ctx)
 assert.deepEqual(events,[['count','fips'],['help_clock','fips'],['count','thorsten']])
 assert.equal(player.src,'data:audio/mpeg;base64,'+ctx.thorstenAudio.count)
})
test('Die Einzeldatei enthält Fips vollständig und benötigt keinen Sprachdienst',()=>{
 const page=fs.readFileSync('spiel.html','utf8')
 assert.ok(page.includes(fs.readFileSync('fips.js','utf8')))
 assert.doesNotMatch(page,/\bfetch\(|\/api\/tibble|elevenlabs|tibbleNotice|voicepack\.js/i)
})
test('Der optionale Server liefert die eingebettete Stimme und den Gesundheitstest',async t=>{
 const server=require('./server.cjs').createServer()
 await new Promise((resolve,reject)=>server.on('error',reject).listen(0,'127.0.0.1',resolve))
 t.after(()=>server.close())
 const base='http://127.0.0.1:'+server.address().port
 assert.equal(await (await fetch(base+'/health')).text(),'OK')
 const audio=await fetch(base+'/fips.js')
 assert.equal(audio.status,200)
 assert.ok((await audio.text())===fs.readFileSync('fips.js','utf8'))
 assert.equal((await fetch(base+'/api/tibble/status')).status,404)
})

test('Alte Profile ohne Einstellung hören die Stimme, eine gewählte Stummschaltung bleibt erhalten',()=>{
 assert.equal(core.prepare({}).voice,true)
 assert.equal(core.prepare({voice:false}).voice,false)
})

test('Alle zwölf Baumhausbelohnungen haben aufsteigende Schwellen und kosten keine gesammelten Sterne',()=>{
 const kid={stars:0,decor:[],hat:'',keptPrizes:[]}
 assert.deepEqual(core.prizes.map(item=>item.stars),[3,6,9,12,15,18,22,26,31,36,42,50])
 for(const item of core.prizes){
  kid.stars=item.stars-1
  assert.equal(core.nextPrize(kid),item)
  assert.equal(core.equip(kid,item),false)
  assert.equal(core.placed(kid,item),false)
  kid.stars++
  assert.ok(core.equip(kid,item))
  assert.ok(core.placed(kid,item))
  assert.ok(core.equip(kid,item))
  assert.equal(core.placed(kid,item),false)
  assert.equal(kid.stars,item.stars)
 }
 assert.equal(core.nextPrize(kid),undefined)
})
test('Alte Sterne behalten ihre ursprünglichen Belohnungen, auch nach Ablegen und Neuladen',()=>{
 const original=['🌻','🎩','🪴','👑','🧸','🎀','🛴','🎈']
 for(let stars=0;stars<=8;stars++){
  const kid={stars,hat:stars>=4?'👑':'',decor:stars?['🌻']:[]}
  assert.ok(core.keepPrizes(kid))
  for(const item of core.prizes)assert.equal(core.unlocked(kid,item),original.slice(0,stars).includes(item.key))
  if(stars>=4)assert.ok(core.equip(kid,core.prizes.find(v=>v.id==='crown')))
  const restored=JSON.parse(JSON.stringify(kid))
  restored.stars++
  assert.equal(core.keepPrizes(restored),false)
  assert.deepEqual(restored.keptPrizes,original.slice(0,stars))
 }
 const fresh={stars:8,keptPrizes:[]}
 assert.equal(core.keepPrizes(fresh),false)
 assert.deepEqual(core.prizes.filter(item=>core.unlocked(fresh,item)).map(x=>x.id),['bloom','plant'])
})
test('Hüte wechseln zwischen Haken und Kopf, die Deko und andere Profile bleiben unverändert',()=>{
 const ctx={learning:core}
 vm.createContext(ctx)
 for(const file of ['art','prizes','cabin','treehouse'])vm.runInContext(fs.readFileSync(file+'.js','utf8'),ctx)
 const kid={stars:50,pet:0,hat:'',decor:[]},other={...kid,decor:[]}
 const symbols=ctx.prizeDefs()
 for(const item of core.prizes){
  assert.ok(symbols.includes('id="toy-'+item.id+'"'))
  if(!item.hat)core.equip(kid,item)
 }
 for(let pet=0;pet<5;pet++){
  kid.pet=pet
  for(const hat of core.prizes.filter(x=>x.hat)){
   core.equip(kid,hat)
   assert.equal(kid.hat,hat.key)
   assert.equal(ctx.visiblePrizes(kid).length,11)
   const scene=ctx.treeScene(kid)
   assert.ok(!scene.includes('undefined')&&!scene.includes('NaN'))
   for(const item of core.prizes)assert.equal(scene.split('href="#toy-'+item.id+'"').length,2,item.name)
  }
 }
 assert.equal(kid.decor.length,8)
 assert.deepEqual(other,{stars:50,pet:0,hat:'',decor:[]})
})
test('Eine Belohnung wird beim passenden Sieg einmalig freigeschaltet',()=>{
 const kid={...profile(),stars:2,keptPrizes:[]}
 const prize=core.nextPrize(kid),round=core.start(kid,'word',make)
 core.complete(kid,'word',round,true)
 assert.equal(prize.id,'bloom')
 assert.ok(core.unlocked(kid,prize))
 assert.equal(core.nextPrize(kid).id,'plant')
 assert.equal(core.complete(kid,'word',round,true),false)
 assert.equal(kid.stars,3)
})


test('Wochenansicht trennt Profile, Jahreswechsel und alte Spielzeit',()=>{
 const old=new Date(2025,11,31,23),now=new Date(2026,0,1,7)
 const kid={...profile(),day:old.toDateString(),seconds:54}
 core.tick(kid,old)
 core.tick(kid,now)
 const week=core.week(kid,now)
 assert.equal(week.length,7)
 assert.equal(week[5].key,'2025-12-31')
 assert.equal(week[5].seconds,55)
 assert.equal(week[6].seconds,1)
 assert.equal(core.week(profile(),now)[6].seconds,0)
 core.tick(kid,new Date(2026,0,7))
 assert.ok(!kid.days['2025-12-31'])
})
test('Medaillen gelten auch für alte Sterne. Versuche zählen genau einmal pro Runde',()=>{
 const kid={...profile(),stats:{'0-plus':{wins:3},'0-minus':{wins:2}}}
 assert.equal(core.medals(kid).find(m=>m.name==='Rechenkönig').won,true)
 for(let n=0;n<6;n++){
  const round=core.start(kid,'3-feed',make)
  if(n<2)core.mistake(round)
  core.complete(kid,'3-feed',round,n!==0)
  assert.equal(core.complete(kid,'3-feed',round,true),false)
 }
 const log=core.week(kid).at(-1)
 assert.deepEqual([log.wins,log.rounds,log.first,kid.stars],[5,6,4,5])
 assert.ok(core.medals(kid).find(m=>m.name==='Tierexperte').won)
})
test('Eis, Futter und Instrumente haben altersgerechte, speicherbare Aufgaben',()=>{
 const ctx=lessons()
 for(const [w,k] of [[2,'ice'],[3,'feed'],[4,'band']])for(let l=0;l<3;l++){
  const key=w+'-'+k,kid=profile()
  const round=core.start(kid,key,()=>({...ctx.makeRound(k,l),l}))
  if(k==='ice')assert.ok(round.answer.length>=l+1&&round.answer.length<=l+2)
  if(k==='feed')assert.equal(new Set(round.answer).size,l+1)
  if(k==='band')assert.equal(round.answer.length,2+l)
  round.used.push(round.answer[0])
  core.snapshot(kid,key,round)
  assert.deepEqual(core.start(kid,key,()=>assert.fail('Neu gewürfelt')),JSON.parse(JSON.stringify(round)))
 }
})
test('Fünf Raumstile und Möbel. Gespeicherte Positionen bleiben im Raum',()=>{
 const ctx={learning:core,window:{addEventListener(){}}}
 vm.createContext(ctx)
 for(const file of ['art','prizes','playground','cabin','treehouse'])vm.runInContext(fs.readFileSync(file+'.js','utf8'),ctx)
 const kid=core.prepare({...profile(),pet:0,decor:['lamp','globe','chest'],furniture:['bed','sofa','shelf','tank','box'],light:false,chestOpen:true,turn:2})
 const scenes=new Set()
 for(let n=0;n<5;n++)scenes.add(ctx.cabinInterior(n))
 assert.equal(scenes.size,5)
 const pieces=ctx.pieces(kid)
 assert.equal(pieces.length,8)
 for(const item of pieces){
  kid.layout[item.id]=[-45,700]
  const {x,y,w,h}=ctx.bounds(kid,item)
  assert.ok(x>=w/2&&y>=h&&y<=650)
 }
 const image=ctx.cabinContents(kid,true)
 assert.doesNotMatch(image,/undefined|NaN|Infinity/)
 for(const item of pieces)assert.ok(image.includes('furniture '+item.id))
 assert.equal(core.prepare(profile()).furniture.length,0)
})

test('Spielvorschau lädt die passende Einzeldatei und wartet auf das Gastspiel',async()=>{
 const preview=fs.readFileSync('vorschau.html','utf8')
 assert.match(preview,/sandbox="allow-scripts"/)
 const script=preview.match(/<script>([\s\S]+?)<\/script>/)[1]
 const frame={contentWindow:{},hidden:true,focus(){}},main={hidden:false}
 const elements={iframe:frame,main,button:{},'[role=status]':{}}
 let loaded,message
 const page=fs.readFileSync('spiel.html','utf8')
 const baseURI='https://example.org/test/vorschau.html'
 const window={addEventListener(name,fn){if(name==='message')message=fn}}
 const document={baseURI,querySelector:q=>elements[q]}
 const request=async(url,options)=>{
  loaded=String(url)
  assert.equal(options.credentials,'omit')
  return {ok:true,text:async()=>page}
 }
 const ready=new Function('window','document','fetch','URL','setTimeout','clearTimeout','location',
  'return '+script.trim())
 await ready(window,document,request,URL,()=>1,()=>{},{hash:'#memory'})
 assert.equal(loaded,'https://example.org/test/spiel.html')
 assert.ok(frame.srcdoc.includes('meta name="lernland-gast" content="memory"'))
 assert.ok(frame.hidden)
 message({source:{},origin:'null',data:'lernland-bereit'})
 assert.ok(frame.hidden)
 message({source:frame.contentWindow,origin:'null',data:'lernland-bereit'})
 assert.ok(!frame.hidden&&main.hidden)
})

function memoryRules(){
 const ctx={}
 vm.createContext(ctx)
 for(const file of ['games','memory'])vm.runInContext(fs.readFileSync(file+'.js','utf8'),ctx)
 return ctx
}
test('Beide Kartensätze ergeben bei jeder Grösse vollständige Paare',()=>{
 const ctx=memoryRules()
 for(const bonus of [false,true]){
  for(const n of [2,3,4,6,8])for(let j=0;j<25;j++){
   const round=ctx.dealMemory(1,bonus,n)
   assert.equal(round.bonusMode,bonus)
   assert.equal(round.items.length,2*n)
   assert.equal(new Set(round.items).size,n)
   for(const face of round.items){
    assert.equal(round.items.filter(k=>k===face).length,2)
    assert.ok(ctx.pairName(face))
   }
  }
  for(let l=0;l<3;l++)assert.equal(ctx.dealMemory(l,bonus).items.length,[6,8,12][l])
 }
})
test('Memory behält die erste Karte und die Zugzahl. Doppeltippen und dritte Karten zählen nicht',()=>{
 const ctx=memoryRules(),kid=profile(),key='5-memory'
 const open=()=>ctx.prepareMemory(core.start(kid,key,()=>({items:['A','B','B','A'],l:0})))
 let g=open()
 assert.equal(ctx.turnCard(g,0).kind,'first')
 assert.equal(ctx.turnCard(g,0),undefined)
 core.snapshot(kid,key,g)
 g=open()
 assert.equal(g.first,0)
 for(let j=1;j<=6;j++){
  ctx.turnCard(g,0)
  assert.equal(ctx.turnCard(g,1).kind,'miss')
  assert.equal(ctx.turnCard(g,3),undefined)
  assert.equal(ctx.peekAtCards(g),false)
  core.snapshot(kid,key,g)
  g=open()
  assert.equal(g.turns,j)
  assert.ok(!g.busy&&!g.done)
 }
 ctx.turnCard(g,3)
 assert.equal(ctx.turnCard(g,0).kind,'pair')
 assert.equal(ctx.turnCard(g,3),undefined)
 core.snapshot(kid,key,g)
 g=open()
 ctx.turnCard(g,2)
 assert.equal(ctx.turnCard(g,1).kind,'last')
 assert.equal(g.turns,8)
 assert.ok(core.complete(kid,key,g,true))
 assert.ok(!core.complete(kid,key,g,true))
 assert.equal(kid.stars,1)
 assert.equal(kid.review[key],undefined)
 assert.equal(core.week(kid).at(-1).first,0)
})
test('Einmal spicken, getrennte Bestwerte und Wiederaufnahme einer älteren Runde',()=>{
 const ctx=memoryRules(),kid=profile(),key='5-memory-bonus'
 const old=ctx.prepareMemory({items:['A','A','B','B'],used:['A','A'],bonusMode:true,tries:2,miss:true,first:2})
 assert.equal(old.turns,3)
 assert.ok(ctx.peekAtCards(old))
 core.snapshot(kid,key,old)
 const g=core.start(kid,key,()=>assert.fail('alte Runde verloren'))
 assert.equal(ctx.peekAtCards(g),false)
 assert.equal(ctx.turnCard(g,3).kind,'last')
 assert.equal(ctx.recordPairs(kid,g),false)
 const clean={items:g.items,used:g.used,turns:3,bonusMode:true}
 assert.equal(ctx.recordPairs(kid,clean),true)
 assert.equal(ctx.recordPairs(kid,{...clean,turns:4}),false)
 assert.equal(ctx.recordPairs(kid,{...clean,turns:2}),true)
 assert.equal(ctx.recordPairs(kid,{...clean,bonusMode:false}),true)
 assert.equal(ctx.recordPairs(kid,{...clean,used:[]}),false)
 assert.deepEqual({...kid.memoryBest},{'animals-2':2,'pictures-2':3})
})

function adventureRules(){
 const ctx={window:{addEventListener(){}}}
 vm.createContext(ctx)
 for(const n of ['games','forest','activities'])vm.runInContext(fs.readFileSync(n+'.js','utf8'),ctx)
 return ctx
}
test('Alle 288 Waldwege haben echte Umwege, Sackgassen und einen sicheren Schritt ab jedem freien Feld',()=>{
 const ctx=adventureRules(),seen=new Set()
 for(let l=0;l<3;l++)for(let i=0;i<12;i++)for(let turn=0;turn<8;turn++){
  const g=ctx.forestMap(l,i,turn),n=g.size
  const distance=(a,b)=>Math.abs(a%n-b%n)+Math.abs(Math.floor(a/n)-Math.floor(b/n))
  const cells=Array.from({length:n*n},(_,i)=>i).filter(i=>!g.blocks.includes(i))
  const links=x=>cells.filter(y=>distance(x,y)===1)
  assert.ok(cells.includes(g.pos)&&cells.includes(g.goal))
  seen.add(JSON.stringify([n,g.pos,g.goal,[...g.blocks].sort((a,b)=>a-b)]))
  // Unabhängig vom Spiel die Entfernungen rückwärts vom Stern her bestimmen.
  const queue=[g.goal],cost=new Map([[g.goal,0]])
  for(const cell of queue)for(const next of links(cell)){
   if(cost.has(next))continue
   cost.set(next,cost.get(cell)+1);queue.push(next)
  }
  assert.equal(cost.size,cells.length)
  assert.ok(cost.get(g.pos)>=distance(g.pos,g.goal)+[2,4,6][l],g.routeId)
  assert.ok(cells.some(x=>x!==g.pos&&x!==g.goal&&links(x).length===1))
  for(const cell of cells){
   const path=ctx.pathToStar({...g,pos:cell})
   assert.equal(path[0],cell)
   assert.equal(path.at(-1),g.goal)
   assert.equal(path.length,cost.get(cell)+1)
   for(let step=1;step<path.length;step++)assert.ok(links(path[step-1]).includes(path[step]))
  }
  const route=ctx.pathToStar(g)
  assert.ok(route.slice(1,-1).some(x=>links(x).length>=3))
  for(const step of route.slice(1))assert.equal(ctx.walkForest(g,step),step===g.goal?'finish':'move')
  assert.equal(g.pos,g.goal)
  assert.equal(g.steps,route.length-1)
 }
 assert.equal(seen.size,288)
})
test('Wände, diagonale Sprünge und Zeilenwechsel stoppen den Roboter. Umkehren und Fortsetzen funktionieren',()=>{
 const ctx=adventureRules(),kid=profile()
 const key='8-robot',task=()=>ctx.forestMap(1,0,0)
 const round=core.start(kid,key,task)
 const start=round.pos,next=ctx.pathToStar(round)[1]
 assert.equal(start,0)
 assert.equal(ctx.walkForest(round,6),'blocked')
 for(const t of [-1,5,7,36]){
  assert.ok(['edge','blocked'].includes(ctx.walkForest(round,t)))
  assert.equal(round.pos,start);assert.equal(round.steps,0)
 }
 assert.equal(ctx.walkForest(round,next),'move')
 core.snapshot(kid,key,round)
 const resumed=core.start(kid,key,()=>assert.fail('Überschriebene Strecke'))
 assert.equal(resumed.pos,next)
 ctx.walkForest(resumed,start)
 assert.deepEqual(resumed.trail,[start])
 assert.equal(resumed.steps,2)
 assert.equal(ctx.adjacent(6,5,6),false)
})
test('Kiosk mit begrenzten Münzen lässt sich immer genau bezahlen',()=>{
 const ctx=adventureRules()
 for(let l=0;l<3;l++)for(let i=0;i<150;i++){
  const g=ctx.moneyTask(l)
  assert.ok(g.items.includes(1))
  assert.ok(!g.items.includes(g.cost))
  const sums=[0]
  for(const value of g.items)sums.push(...sums.map(x=>x+value))
  assert.ok(sums.includes(g.cost))
  assert.ok(ctx.canPay(g.items,g.cost))
 }
 const trial={wallet:true,items:[5,2,2,1],cost:6,used:[2],selected:[1]}
 assert.equal(ctx.walletState(trial).possible,false)
 trial.used=[];trial.selected=[]
 assert.equal(ctx.walletState(trial).possible,true)
})
test('Werkstatt, Suchbild, Zahlen, Muster und Puzzles haben vollständige Lösungen',()=>{
 const ctx=adventureRules()
 for(let l=0;l<3;l++)for(let n=0;n<35;n++){
  const puzzle=ctx.pictureTask(l),odd=ctx.oddTask(l),numbers=ctx.numberTask(l),fruits=ctx.patternTask(l)
  assert.deepEqual([...puzzle.items].sort((a,b)=>a-b),[...puzzle.answer])
  assert.ok(puzzle.items.filter((x,i)=>x!==i).length>2)
  assert.equal(odd.items.filter(x=>x===odd.answer[0]).length,1)
  assert.equal(new Set(numbers.answer).size,l+3)
  assert.deepEqual([...numbers.items].sort((a,b)=>a-b),[...numbers.answer])
  assert.ok(numbers.items.some((x,i)=>x!==numbers.answer[i]))
  assert.ok(fruits.answer.every(v=>fruits.items.includes(v)))
  assert.equal(fruits.repeatable,true)
  const parts=ctx.workshopTask('build',l),flight=ctx.workshopTask('launch',l)
  assert.equal(parts.items.length,4+l)
  assert.ok(parts.answer.every((x,i)=>ctx.partIndex(x)===i&&parts.items.includes(x)))
  assert.equal(flight.answer.at(-1),'🚀')
  assert.ok(flight.answer.slice(0,-1).every((x,i)=>Number(x)===flight.answer.length-1-i))
 }
})

// Die Installation ist an den Ursprung der Spielseite gebunden.
function installer({preview=false,local=false,apple=false,standalone=false,secure=true}={}){
 const html=fs.readFileSync('lernland.html','utf8')
 const code=html.match(/function setupInstall\(\)\{[\s\S]*?\n\}\nsetupInstall\(\)/)[0]
 const elements={},listeners={},calls=[]
 const $=id=>elements[id]??={hidden:true,setAttribute(){},querySelector(sel){return $(id+' '+sel)},scrollIntoView(){}}
 $('#install-origin').hidden=false
 const window={isSecureContext:secure,addEventListener:(event,cb)=>{listeners[event]=cb}}
 window.top=window
 const worker={state:'activated',addEventListener(){},removeEventListener(){}}
 const navigator={userAgent:apple?'iPhone':'Desktop',standalone,serviceWorker:{register:async url=>{calls.push(url);return {active:worker}}}}
 const location={pathname:'/lernland.html',hash:'#installieren',replace(url){calls.push(url)}}
 vm.runInNewContext(code,{window,location,navigator,local,preview,$,matchMedia:()=>({matches:standalone})})
 return {$,listeners,calls}
}
test('Landingpage und Spiel teilen Manifest, Fuchs-Symbol und Startadresse',()=>{
 const data=JSON.parse(fs.readFileSync('app.webmanifest','utf8'))
 assert.equal(data.display,'standalone')
 assert.equal(data.start_url,'./')
 assert.equal(data.scope,'./')
 assert.ok(['192x192','512x512'].every(s=>data.icons.some(i=>i.sizes===s&&i.type==='image/png')))
 for(const file of ['index.html','lernland.html']){
  const html=fs.readFileSync(file,'utf8')
  assert.ok(html.includes('rel="manifest" href="app.webmanifest"'))
  assert.ok(html.includes('rel="apple-touch-icon" href="icon-192.png"'))
 }
})
test('Installation bleibt in der Vorschau, in lokalen Dateien und bei unsicherer Verbindung extern',()=>{
 for(const params of [{preview:true},{local:true},{secure:false}]){
  const {$,listeners,calls}=installer(params)
  assert.ok(!$('#install-origin').hidden)
  assert.ok($('#install-now').hidden)
  assert.equal(listeners.beforeinstallprompt,undefined)
  assert.deepEqual(calls,[])
 }
})
test('Installationsangebot gilt pro Klick einmal und ein Abbruch meldet keinen Erfolg',async()=>{
 const {$,calls,listeners}=installer()
 let prompts=0,prevented=0
 const offer=outcome=>listeners.beforeinstallprompt({preventDefault(){prevented++},async prompt(){prompts++;return {outcome}}})
 offer('dismissed')
 assert.equal(prompts,0)
 await $('#install-now').onclick()
 assert.match($('#install-state').textContent,/abgebrochen/)
 await $('#install-now').onclick()
 assert.equal(prompts,1)
 assert.ok(!$('#device-steps').hidden)
 offer('accepted')
 await $('#install-now').onclick()
 assert.equal(prompts,2)
 assert.equal(prevented,2)
 assert.ok($('#installed-open').hidden)
 listeners.appinstalled()
 assert.ok(!$('#installed-open').hidden)
 assert.ok($('#install-now').hidden)
 assert.deepEqual(calls,['./sw.js'])
 assert.match($('#offline-state').textContent,/offline bereit/)
})
test('iPhone zeigt die Anleitung, eine über die Landingpage gestartete Web-App öffnet das Spiel',()=>{
 const {$}=installer({apple:true})
 assert.ok(!$('#device-steps').hidden)
 assert.ok($('#guide-apple').open)
 assert.deepEqual(installer({standalone:true}).calls,['./'])
})
test('Service Worker lädt bei Netzausfall die Spielseite aus dem Cache',async()=>{
 const handlers={},requested=[]
 const self={registration:{scope:'https://beispiel.test/spiel/'},addEventListener:(e,fn)=>{handlers[e]=fn}}
 const caches={open:async()=>({match:async f=>{requested.push(f);return f}})}
 const location={origin:'https://beispiel.test'}
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,location,URL,fetch:async()=>{throw Error('offline')}})
 function visit(path,method='GET'){
  let result
  handlers.fetch({request:{url:location.origin+path,mode:'navigate',method},respondWith:r=>{result=r}})
  return result
 }
 assert.equal(await visit('/spiel/'),'./index.html')
 assert.equal(await visit('/spiel/lernland.html'),'./index.html')
 assert.equal(await visit('/spiel/fips.js'),'./fips.js')
 assert.equal(visit('/andere/'),undefined)
 assert.equal(visit('/spiel/','POST'),undefined)
 assert.deepEqual(requested,['./index.html','./index.html','./fips.js'])
})

test('Die Medienkarten bieten separate Downloads für Video, A4-Plakat und Post',()=>{
 const page=fs.readFileSync('lernland.html','utf8')
 for(const name of ['reel','paper','post']){
  assert.ok(page.includes('data-open="'+name+'"'))
  assert.ok(page.includes('data-save="'+name+'"'))
 }
 assert.ok(page.includes('Lernland_Werbereel 3 (1).mp4'))
 assert.ok(page.includes('Lernland_Plakat_A4 2.pdf'))
})

test('MP4 und Plakat unterstützen Downloads, Filmausschnitte und fehlende Dateien',async()=>{
 const available=new Set(['Lernland_Werbereel 3 (1).mp4','Lernland_Plakat_A4 2.pdf'])
 const fake={
  promises:{stat:async path=>{
   if(!available.has(path))throw Object.assign(Error('missing'),{code:'ENOENT'})
   return {size:100,isFile:()=>true}
  }},
  createReadStream:(path,opts)=>({on(){},pipe(res){res.end([path,opts.start,opts.end])}})
 }
 const context={__dirname:'.',module:{},require:name=>({
  'node:http':{createServer:fn=>fn},'node:fs':fake,'node:path':{join:(_,path)=>path}
 })[name]}
 vm.createContext(context)
 vm.runInContext(fs.readFileSync('server.cjs','utf8'),context)
 const serve=context.module.exports.createServer()
 async function request(url,range,method='GET'){
  const response={writeHead(code,headers){this.code=code;this.headers=headers},end(body){this.body=body},on(){}}
  await serve({url,method,headers:{range}},response)
  return response
 }
 const clip=await request('/werbereel.mp4','bytes=5-24')
 assert.equal(clip.code,206)
 assert.equal(clip.headers['Content-Range'],'bytes 5-24/100')
 assert.equal(clip.headers['Content-Length'],20)
 assert.equal(clip.headers['Content-Type'],'video/mp4')
 assert.equal(clip.body[0],'Lernland_Werbereel 3 (1).mp4')
 assert.equal(clip.body[1],5)
 assert.equal(clip.body[2],24)
 assert.equal((await request('/werbereel.mp4','bytes=-6')).headers['Content-Range'],'bytes 94-99/100')
 assert.equal((await request('/werbereel.mp4','bytes=100-')).code,416)
 const video=await request('/werbereel.mp4?download=1')
 assert.match(video.headers['Content-Disposition'],/^attachment/)
 const poster=await request('/plakat.pdf?download=1',undefined,'HEAD')
 assert.equal(poster.code,200)
 assert.equal(poster.headers['Content-Type'],'application/pdf')
 assert.match(poster.headers['Content-Disposition'],/^attachment/)
 assert.equal(poster.body,undefined)
 available.clear()
 assert.equal((await request('/plakat.pdf')).code,404)
})
