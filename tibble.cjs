// Gemeinsame ElevenLabs-Anbindung für den Server und optionale lokale Audioexporte.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const text=JSON.parse(fs.readFileSync(path.join(__dirname,'lessons.js'),'utf8').split('\n')[0].replace(/^const transcript=/,''))
const matches=name=>typeof name==='string'&&/^tibble tink(?:\s*[-–—]\s*quirky\s*(?:&|and)\s*zippy)?$/i.test(name.trim())
const valid=b=>b.length>500&&(b.toString('ascii',0,3)==='ID3'||(b[0]===255&&(b[1]&224)===224))
const model='eleven_multilingual_v2'
function api(){
 const key=process.env.ELEVENLABS_API_KEY?.trim()
 if(!key)throw Error('ELEVENLABS_API_KEY ist noch nicht verfügbar.')
 return async(endpoint,body)=>{
  const res=await fetch('https://api.elevenlabs.io/'+endpoint,{
   headers:{'xi-api-key':key,'Content-Type':'application/json',Accept:body?'audio/mpeg':'application/json'},
   redirect:'error',signal:AbortSignal.timeout(60000),method:body?'POST':'GET',body:body&&JSON.stringify(body)
  })
  if(!res.ok){
   const {detail}=await res.json().catch(()=>({})),code=detail?.status||detail?.code
   throw Error('ElevenLabs HTTP '+res.status+(/^[a-z_]{2,60}$/.test(code)?' ('+code+')':'')+'. Bitte Zugriff, Stimme und Guthaben prüfen.')
  }
  return body?Buffer.from(await res.arrayBuffer()):res.json()
 }
}
async function resolveVoice(request,id=process.env.TIBBLE_VOICE_ID?.trim()){
 let found=[]
 if(id)found=[await request('v1/voices/'+encodeURIComponent(id))].filter(v=>matches(v.name))
 else for(const group of ['v2/voices','v1/shared-voices']){
  const result=await request(group+'?search=Tibble%20Tink')
  found=result.voices.filter(v=>matches(v.name))
  if(found.length)break
 }
 if(found.length!==1||!found[0].voice_id)throw Error('Tibble Tink nicht eindeutig verfügbar. Stimme in ElevenLabs auswählen und TIBBLE_VOICE_ID lokal angeben.')
 return found[0].voice_id
}
function balance(subscription){
 const {character_limit:limit,character_count:used,allowed_to_extend_character_limit:allowed,
 can_extend_character_limit:eligible,max_character_limit_extension:extension}=subscription
 if(!Number.isFinite(limit)||!Number.isFinite(used))throw Error('Guthaben nicht lesbar. Keine Erzeugung.')
 if(allowed!==false&&eligible!==false&&extension!==0)throw Error('Zusatzkosten sind möglich. Bitte nutzungsbasierte Zusatzabrechnung in ElevenLabs ausschalten.')
 return limit-used
}
async function speak(request,id,sentence){
 const mp3=await request('v1/text-to-speech/'+encodeURIComponent(id)+'?output_format=mp3_44100_128',
  {text:sentence,model_id:model,language_code:'de'})
 if(!valid(mp3))throw Error('Keine gültige MP3 erhalten.')
 return mp3
}
async function preview(file){
 if(!file?.endsWith('.mp3')||fs.existsSync(file))throw Error('Eine neue MP3-Zieldatei angeben.')
 fs.accessSync(path.dirname(path.resolve(file)),fs.constants.W_OK)
 const request=api(),id=await resolveVoice(request)
 if(balance(await request('v1/user/subscription'))<text.preview.length)throw Error('Guthaben reicht für die Hörprobe nicht aus.')
 fs.writeFileSync(file,await speak(request,id,text.preview),{flag:'wx'})
 console.log('Eine Hörprobe gespeichert.')
}
// Identische Sätze werden nur einmal angefordert. Kein automatisches Wiederholen von POST-Anfragen.
async function generate({request=api(),dir,lines=text,voiceId,log=console.log}){
 const id=await resolveVoice(request,voiceId)
 const folder=path.join(dir,crypto.createHash('sha256').update(id+':'+model+':de').digest('hex').slice(0,20))
 fs.mkdirSync(folder,{recursive:true})
 const work=new Map()
 for(const sentence of Object.values(lines)){
  const file=path.join(folder,crypto.createHash('sha256').update(sentence).digest('hex')+'.mp3')
  const data=fs.existsSync(file)&&fs.readFileSync(file)
  work.set(sentence,{file,data:data&&valid(data)?data:null})
 }
 const todo=[...work].filter(([,entry])=>!entry.data)
 let remaining=todo.reduce((sum,[s])=>sum+s.length,0)
 log(Object.keys(lines).length+' Ansagen · '+todo.length+' fehlende Aufnahmen · '+remaining+' Textzeichen')
 for(let i=0;i<todo.length;i++){
  if(i%20===0&&balance(await request('v1/user/subscription'))<remaining)
   throw Error('Zu wenig Guthaben für den Rest. Bisher erstellte Aufnahmen bleiben erhalten.')
  const [sentence,entry]=todo[i]
  entry.data=await speak(request,id,sentence)
  fs.writeFileSync(entry.file,entry.data)
  remaining-=sentence.length
  if(i%10===0||i===todo.length-1)log((i+1)+' von '+todo.length+' gespeichert')
 }
 return Object.fromEntries(Object.entries(lines).map(([key,sentence])=>[key,work.get(sentence).data.toString('base64')]))
}
function localPack(dir){
 const result={}
 for(const k of Object.keys(text)){
  const mp3=fs.readFileSync(path.join(dir,k+'.mp3'))
  if(!valid(mp3))throw Error(k+'.mp3 ist ungültig.')
  result[k]=mp3.toString('base64')
 }
 return result
}
function install(clips,target){
 for(const k of Object.keys(text))if(!clips[k]||!valid(Buffer.from(clips[k],'base64')))throw Error('Ungültiger Clip '+k)
 fs.writeFileSync(target,JSON.stringify({format:'lernland-tibble-v1',text,clips}))
 const js=path.join(__dirname,'tibble.js')
 fs.writeFileSync(js+'.temp','const tibbleAudio='+JSON.stringify(clips)+'\n')
 fs.renameSync(js+'.temp',js)
 console.log('Tibble Tink eingebunden. Sprachpaket gespeichert.')
}
// Die separate Desktop-Datei nur ersetzen, wenn sie eine unveränderte Kopie ist.
function desktopSync(dir){
 const game=path.join(dir,'spiel.html'),desktop=path.resolve(dir,'..','Lernland.html')
 const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
 const regular=file=>fs.existsSync(file)&&fs.lstatSync(file).isFile()
 const prior=regular(desktop)&&regular(game)&&hash(desktop)
 if(!prior||prior!==hash(game))return ()=>false
 return ()=>{
  if(!regular(desktop)||hash(desktop)!==prior)return false
  fs.copyFileSync(game,desktop)
  return true
 }
}
if(require.main===module)(async()=>{
 const [, ,cmd,arg]=process.argv
 const target=path.join(__dirname,'Tibble-Tink.lernland')
 if(cmd==='preview')await preview(arg)
 else if(cmd==='pack')install(localPack(arg),target)
 else if(cmd==='generate'){
  const sync=desktopSync(__dirname)
  const cache=path.join(__dirname,'.tibble-cache')
  fs.mkdirSync(cache,{recursive:true})
  const lock=path.join(cache,'active')
  try{fs.writeFileSync(lock,String(process.pid),{flag:'wx'})}
  catch{throw Error('Erzeugung bereits gestartet. Bei einem früheren Abbruch die Datei .tibble-cache/active prüfen.')}
  const unlock=()=>{try{fs.unlinkSync(lock)}catch{}}
  process.once('exit',unlock)
  process.once('SIGINT',()=>process.exit(130))
  const clips=await generate({dir:cache})
  install(clips,target)
  require('./build.cjs')
  if(sync())console.log('Auch Lernland.html ist aktualisiert.')
 }
 else if(cmd==='list')console.log(JSON.stringify(text,null,2))
 else console.log('node tibble.cjs preview <Ziel.mp3> | generate | list | pack <MP3-Ordner>')
})().catch(err=>{console.error(err.message);process.exitCode=1})
module.exports={matches,valid,text,generate,balance,resolveVoice,desktopSync}

// Die Web-App darf nur einen Eintrag der festen Aufgabenliste anfordern.
// Der Server hält die Stimme und die fertigen Aufnahmen für alle Profile bereit.
function onlineVoice({
 request=process.env.ELEVENLABS_API_KEY?.trim()?api():null,
 dir=process.env.TIBBLE_CACHE_DIR||path.join(__dirname,'.tibble-cache'),
 voiceId=process.env.TIBBLE_VOICE_ID?.trim()||''
}={}){
 const ready=new Map(),pending=new Map()
 let voice,queue=Promise.resolve(),cooldown=0,lastProblem='busy'
 const problem=code=>Object.assign(new Error(code),{code})
 async function render(sentence){
  if(!voice){
   try{voice=await resolveVoice(request,voiceId)}
   catch{throw problem('voice')}
  }
  const digest=value=>crypto.createHash('sha256').update(value).digest('hex')
  const folder=path.join(dir,digest(voice+':'+model+':de').slice(0,20))
  const file=path.join(folder,digest(sentence)+'.mp3')
  let data
  try{
   await fs.promises.mkdir(folder,{recursive:true})
   data=await fs.promises.readFile(file)
  }catch(e){if(e.code!=='ENOENT')throw problem('storage')}
  if(data&&valid(data))return data
  if(Date.now()<cooldown)throw problem(lastProblem)
  let account
  try{account=await request('v1/user/subscription')}catch{throw problem('account')}
  let credits
  try{credits=balance(account)}catch{throw problem('billing')}
  if(credits<sentence.length)throw problem('credit')
  try{data=await speak(request,voice,sentence)}
  catch{throw problem('provider')}
  // Bei einem Speicherfehler bleibt der bezahlte Clip im Arbeitsspeicher.
  try{
   await fs.promises.writeFile(file+'.tmp',data)
   await fs.promises.rename(file+'.tmp',file)
  }catch{console.warn('Sprachaufnahme nur im Arbeitsspeicher verfügbar.')}
  return data
 }
 async function read(key){
  if(!Object.hasOwn(text,key))throw problem('unknown')
  if(!request)throw problem('disabled')
  const sentence=text[key]
  if(ready.has(sentence))return ready.get(sentence)
  if(pending.has(sentence))return pending.get(sentence)
  if(pending.size>=8)throw problem('busy')
  if(!voice&&Date.now()<cooldown)throw problem(lastProblem)
  const job=queue.then(()=>render(sentence)).then(data=>{
   ready.set(sentence,data)
   return data
  }).catch(err=>{
   if(Date.now()>=cooldown){
    lastProblem=err.code||'provider'
    cooldown=Date.now()+15000
   }
   throw err
  }).finally(()=>pending.delete(sentence))
  pending.set(sentence,job)
  queue=job.catch(()=>{})
  return job
 }
 return {enabled:!!request,read}
}
module.exports.onlineVoice=onlineVoice
