// Kein Einlesen durch den Benutzer. Seit der Umstellung auf die Webstimme
// bleiben früher gespeicherte Stimmen auf dem jeweiligen Gerät verfügbar.
let tibbleState='checking'
function tibbleLabel(){
 return {local:'Auf diesem Gerät',checking:'Prüfe Verbindung …',online:'Online',file:'Webseite nötig',
  disabled:'Zugang fehlt',offline:'Nicht erreichbar'}[tibbleState]
}
function tibbleNotice(){
 if(tibbleState==='file')return 'Tibble Tink läuft auf der Webseite. Öffne sie über Tibble-Tink.cmd im Projektordner.'
 if(tibbleState==='disabled')return 'Für Tibble Tink fehlt noch der ElevenLabs-Zugang auf dem Server.'
 if(tibbleState==='offline')return 'Der Sprachdienst ist gerade nicht erreichbar. Kerstin und Thorsten funktionieren offline.'
 return ''
}
function updateTibble(state){
 tibbleState=state
 const card=$('[data-speaker="tibble"]')
 if(!card)return
 card.disabled=!['online','local'].includes(state)
 card.querySelector('small').textContent=tibbleLabel()
 $('#tibbleNotice').textContent=tibbleNotice()
}
async function checkTibble(){
 if(voiceBank.tibble)return updateTibble('local')
 if(location.protocol==='file:')return updateTibble('file')
 if(typeof fetch!=='function')return updateTibble('offline')
 try{
  const result=await fetch('./api/tibble/status',{cache:'no-store',signal:AbortSignal.timeout(6000)})
  if(!result.ok)throw Error()
  updateTibble((await result.json()).enabled?'online':'disabled')
 }catch{updateTibble('offline')}
}
async function restoreVoice(){
 if(!voiceBank.tibble&&db.tibbleInstalled&&window.indexedDB){
  try{
   const old=await new Promise((resolve,reject)=>{
    const open=indexedDB.open('lernland-stimmen',1)
    open.onerror=()=>reject(open.error)
    open.onupgradeneeded=()=>open.transaction.abort()
    open.onsuccess=()=>{
     const store=open.result
     const tx=store.transaction('stimmen','readonly')
     const req=tx.objectStore('stimmen').get('tibble')
     tx.oncomplete=()=>{store.close();resolve(req.result)}
     tx.onabort=()=>{store.close();reject(tx.error)}
    }
   })
   if(old?.format==='lernland-tibble-v1'&&Object.keys(transcript).every(k=>old.text[k]===transcript[k]&&typeof old.clips[k]==='string'))enableTibble(old.clips)
  }catch{ /* Die Webstimme steht unabhängig vom lokalen Speicher zur Verfügung. */ }
 }
 checkTibble()
}
window.addEventListener('online',checkTibble)
window.addEventListener('offline',()=>{if(!voiceBank.tibble)updateTibble('offline')})
const tibbleMessages={
 disabled:'Für Tibble Tink fehlt der ElevenLabs-Zugang auf dem Server.',
 voice:'Tibble Tink ist für diesen Zugang nicht verfügbar. Bitte Stimme und Berechtigungen prüfen.',
 account:'Der Server kann das ElevenLabs-Guthaben nicht prüfen.',
 billing:'Zusatzkosten sind möglich. Bitte die Zusatzabrechnung bei ElevenLabs ausschalten.',
 credit:'Das ElevenLabs-Guthaben reicht nicht für diese Ansage.',
 busy:'Tibble Tink spricht gerade für andere Kinder. Bitte gleich erneut versuchen.',
 storage:'Die Aufnahme konnte nicht gespeichert werden.',
 provider:'Tibble Tink ist gerade nicht erreichbar. Bitte später erneut versuchen.'
}
const streamedClips=new Map()
async function webClip(key,signal){
 if(!Object.hasOwn(transcript,key))throw Error('Die Ansage fehlt.')
 if(streamedClips.has(key))return streamedClips.get(key)
 if(location.protocol==='file:')throw Error(tibbleNotice())
 const response=await fetch('./api/tibble/'+encodeURIComponent(key),{
  method:'POST',headers:{'X-Lernland':'speech'},signal,cache:'no-store',redirect:'error',credentials:'omit'
 })
 if(!response.ok){
  const {error}=await response.json().catch(()=>({}))
  throw Error(tibbleMessages[error]||tibbleMessages.provider)
 }
 if(response.headers.get('Content-Type')!=='audio/mpeg')throw Error(tibbleMessages.provider)
 const blob=await response.blob()
 if(blob.size<500)throw Error('Die Sprachaufnahme ist unvollständig.')
 const url=URL.createObjectURL(blob)
 streamedClips.set(key,url)
 return url
}
