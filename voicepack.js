// Lokaler Import im Erwachsenenbereich. Die App verarbeitet ausschliesslich Audiodaten.
function validateVoicePack(pack,lines=transcript){
 if(!pack||pack.format!=='lernland-tibble-v1'||!pack.text||!pack.clips)
  throw Error('Bitte die Datei Tibble-Tink.lernland auswählen.')
 const clips={}
 for(const [key,value] of Object.entries(lines)){
  const audio=pack.clips[key]
  if(pack.text[key]!==value||typeof audio!=='string'||audio.length<670||audio.length>2000000||
     audio.length%4!==0||/[^A-Za-z0-9+/=]/.test(audio))
   throw Error('Im Paket fehlt eine passende Aufnahme für „'+value+'“. Das bisherige Paket bleibt erhalten.')
  let prefix
  try{prefix=atob(audio.slice(0,8))}catch{throw Error('Eine Aufnahme ist beschädigt.')}
  if(!prefix.startsWith('ID3')&&!(prefix.charCodeAt(0)===255&&(prefix.charCodeAt(1)&224)===224))
   throw Error('Bitte ein Paket mit gültigen MP3-Aufnahmen verwenden.')
  clips[key]=audio
 }
 return clips
}
function storedVoice(pack){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('lernland-stimmen',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('stimmen')
  open.onerror=()=>reject(open.error)
  open.onsuccess=()=>{
   const db=open.result
   const tx=db.transaction('stimmen',pack?'readwrite':'readonly')
   const store=tx.objectStore('stimmen')
   const req=pack?store.put(pack,'tibble'):store.get('tibble')
   tx.oncomplete=()=>{db.close();resolve(req.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function restoreVoice(){
 if(voiceBank.tibble||!db.tibbleInstalled)return
 try{enableTibble(validateVoicePack(await storedVoice()))}
 catch{console.warn('Das gespeicherte Sprachpaket konnte nicht geladen werden. Bitte im Erwachsenenbereich neu einlesen.')}
}
function voiceImport(adult){
 if(!adult){
  if(voiceBank.tibble)return ''
  return '<button type="button" class="addTibble" onclick="openVoiceSetup()">'+lock+' Tibble Tink einrichten</button>'
 }
 return '<details id="voiceImport"><summary>Tibble Tink '+(voiceBank.tibble?'aktualisieren':'hinzufügen')+'</summary>'+
 '<p>Erstelle das Sprachpaket am PC mit <b>Tibble-Tink.cmd</b> aus dem Projektordner. Wähle hier die erzeugte Datei <b>Tibble-Tink.lernland</b>. Die Aufnahmen bleiben in diesem Browser.</p>'+
 '<button type="button" onclick="document.getElementById(\'voiceFile\').click()">Sprachpaket auswählen</button>'+
 '<input hidden id="voiceFile" type="file" accept=".lernland,application/json" onchange="importVoice(this)">'+
 '<p id="packStatus" role="status"></p></details>'
}
function openVoiceSetup(){
 gate()
 const form=$('#pin')
 if(form)form.dataset.voiceSetup='true'
}
async function importVoice(input){
 const file=input.files[0]
 if(!file||!input.closest('#edit'))return
 const area=$('#packStatus')
 const button=$('#voiceImport button')
 button.disabled=true
 area.textContent='Sprachpaket wird geprüft …'
 try{
  if(file.size>96*1024*1024)throw Error('Die Datei ist zu gross.')
  const data=JSON.parse(await file.text())
  const clips=validateVoicePack(data)
  if(!input.isConnected||!modal.open)return
  await storedVoice({format:'lernland-tibble-v1',text:transcript,clips})
  enableTibble(clips)
  db.tibbleInstalled=true;save()
  if(!input.isConnected||!modal.open)return
  cancelSpeech()
  $('#voicePanel .speakers').innerHTML=speakerButtons('tibble')
  $('#voice').checked=true
  $('#sample').textContent='▶ Anhören'
  $('#voiceImport summary').textContent='Tibble Tink aktualisieren'
  area.textContent='Alle '+Object.keys(clips).length+' Ansagen sind bereit. Zum Übernehmen für dieses Profil unten speichern.'
 }catch(error){
  area.textContent=error.name==='SyntaxError'?'Das ist kein lesbares Lernland-Sprachpaket.':error.name==='QuotaExceededError'?'Für das Sprachpaket fehlt freier Speicher.':error.message
 }finally{
  input.value='';button.disabled=false
 }
}

