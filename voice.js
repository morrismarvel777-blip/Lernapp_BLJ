// Lokale Stimmen und direkte Wiedergabe der festen Ansagen über den Lernland-Server.
let player,playId=0,previewing=false,voiceRequest
const narrators={kerstin:'Frauenstimme',thorsten:'Männerstimme',tibble:'Charakterstimme'}
const voiceBank={kerstin:kerstinAudio,thorsten:thorstenAudio}
function enableTibble(clips){
 if(Object.keys(transcript).every(k=>clips[k]))voiceBank.tibble=clips
}
enableTibble(tibbleAudio)
const speeds={slow:0.84,normal:1,fast:1.13}
const narrator=kid=>Object.hasOwn(narrators,kid.narrator)?kid.narrator:'kerstin'
const tempo=kid=>Object.hasOwn(speeds,kid.tempo)?kid.tempo:'normal'
function cancelSpeech(){
 hideCaption();++playId
 voiceRequest?.abort();voiceRequest=null
 if(player){player.onplaying=player.onended=player.onerror=null;player.pause()}
 if(previewing){
  const sample=document.querySelector('#sample')
  if(sample)sample.textContent='▶ Anhören'
  voiceStatus('')
 }
 previewing=false
}
function voiceStatus(text){
 const el=document.querySelector('#voiceStatus')
 if(el)el.textContent=text
}
async function playClip(key,who,speed,after,onStart){
 cancelSpeech()
 const current=playId
 let finished=false
 const demo=key==='preview'
 previewing=demo
 const finish=()=>{
  if(current!==playId||finished)return
  finished=true;voiceRequest=null
  hideCaption()
  if(player)player.onplaying=player.onended=player.onerror=null
  if(demo){
   previewing=false
   const b=document.querySelector('#sample')
   if(b)b.textContent='▶ Anhören'
  }
  if(after)after()
 }
 const fail=message=>{
  if(current!==playId||finished)return
  if(demo)voiceStatus(message)
  else if(screen==='game'&&!g.done&&$('#hint'))$('#hint').textContent=message
  finish()
 }
 const playbackError=()=>fail(demo?'Die Hörprobe konnte nicht starten. Tippe erneut auf Anhören.':'Tippe zum Vorlesen auf den Lautsprecher.')
 const sample=document.querySelector('#sample')
 if(demo&&sample)sample.textContent='■ Stopp'
 const clip=voiceBank[who]?.[key]
 let source
 if(clip)source='data:audio/mpeg;base64,'+clip
 else if(who==='tibble'){
  const controller=voiceRequest=new AbortController()
  if(demo)voiceStatus('Tibble Tink wird geladen …')
  const timeout=setTimeout(()=>controller.abort(),45000)
  try{
   source=await webClip(key,controller.signal)
  }catch(e){
   const msg=Object.values(tibbleMessages).includes(e.message)?e.message:(tibbleNotice()||tibbleMessages.provider)
   return fail(msg)
  }finally{clearTimeout(timeout)}
  if(current!==playId)return
  voiceRequest=null
 }else return playbackError()
 try{
  player??=new Audio()
  player.onplaying=()=>{
   if(current!==playId||finished)return
   if(demo)voiceStatus('')
   if(onStart){onStart();onStart=null}
   showCaption(key)
  }
  player.onended=finish;player.onerror=playbackError
  player.src=source;player.preservesPitch=true
  player.defaultPlaybackRate=player.playbackRate=speeds[speed]
  player.play()?.catch(playbackError)
 }catch{playbackError()}
}
function say(key,after){
 if(!p.voice){if(after)after();return}
 playClip(key,narrator(p),tempo(p),after)
}
function instruction(k,round){
 // Die Frage wird als ganzer Satz gesprochen. Keine Emoji-Namen oder Lösungen vorlesen.
 if(k==='speak')return 'speak'+round.voiceIndex
 if(k==='shoes')return 'shoe'+round.used.length
 if(quiz[k]){
  const index=quiz[k].slice(1).findIndex(row=>row.split('|')[0]===round.cue)
  return k+index
 }
 if(['letter','word','syllable'].includes(k)){
  return k+words.findIndex(row=>row.startsWith(round.cue.split(' ')[0]+' '))
 }
 if(k==='trace')return 'trace'+round.letter
 if(k==='money')return 'money'+round.cost
 if(k==='minus')return 'minus'+round.b
 return k
}
function hintClip(){
 if(id==='count'&&g.tapped===g.answer[0])return 'tip_last'
 return ['money','count','robot','word','numbers','trace','paint','shop','plus','minus','music'].includes(id)?'tip_'+id:'retry'
}
function praiseClip(fresh){
 if(fresh)return 'sticker'
 return ({paint:'picture',money:'paid',robot:'goal',shop:'packed'})[id]||pick(['win1','win2','win3','win4'])
}
function speakerButtons(v){
 return Object.entries(narrators).map(([key,name],i)=>{
  const character=key==='tibble'
  const disabled=character&&!['local','online'].includes(tibbleState)
  return '<button type="button" class="speaker" data-speaker="'+key+'" aria-pressed="'+(key===v)+'" onclick="selectSpeaker(this)"'+(disabled?' disabled':'')+'>'+
   (character?companion(0):childPic(i))+'<strong>'+name+'</strong><span>'+(['Kerstin','Thorsten','Tibble Tink'][i])+'</span>'+
   (character?'<small>'+tibbleLabel()+'</small>':'')+'</button>'
 }).join('')
}
function voiceOptions(kid,adult=false){
 const faces=speakerButtons(narrator(kid))
 return '<section id="voicePanel" data-adult="'+adult+'"><h3>Wer liest vor?</h3><div class="speakers">'+faces+'</div>'+
 '<p id="tibbleNotice" role="status">'+tibbleNotice()+'</p>'+
 '<label>Tempo<select id="tempo" onchange="changeTempo()">'+Object.keys(speeds).map((key,i)=>'<option value="'+key+'" '+(key===tempo(kid)?'selected':'')+'>'+['Langsam','Normal','Schneller'][i]+'</option>').join('')+'</select></label>'+
 '<button type="button" id="sample" onclick="sampleVoice()">▶ Anhören</button><div role="status" id="voiceStatus"></div></section>'
}
function selectedNarrator(){return $('#voicePanel [aria-pressed="true"]').dataset.speaker}
function sampleVoice(restart=false){
 if(previewing&&!restart){cancelSpeech();return}
 voiceStatus('')
 playClip('preview',selectedNarrator(),$('#tempo').value)
}
function changeTempo(){
 if($('#voicePanel').dataset.adult!=='true'){p.tempo=$('#tempo').value;save()}
 sampleVoice(true)
}
function selectSpeaker(b){
 if(b.disabled)return
 function choose(){
  if(!b.isConnected||!modal.open)return
  for(const item of document.querySelectorAll('[data-speaker]'))item.setAttribute('aria-pressed',String(item===b))
  if($('#voicePanel').dataset.adult==='true')$('#voice').checked=true
  else{p.narrator=b.dataset.speaker;p.voice=true;save();header();updateSwitches()}
 }
 if(b.dataset.speaker==='tibble'&&!voiceBank.tibble){
  // Erst nach wirklich begonnener Wiedergabe die bisherige Stimme ersetzen.
  playClip('preview','tibble',$('#tempo').value,null,choose)
 }else{choose();sampleVoice(true)}
}
function updateSwitches(){
 for(const key of ['sound','voice']){
  const b=$('#switch-'+key)
  b.textContent=(key==='sound'?'Klänge ':'Vorlesen ')+(p[key]?'an':'aus')
  b.setAttribute('aria-pressed',String(p[key]))
 }
}
function changeSwitch(k){
 p[k]=!p[k];save();header();updateSwitches()
 if(k==='sound'){tone();return}
 if(p.voice)sampleVoice(true)
 else{cancelSpeech();$('#sample').textContent='▶ Anhören';voiceStatus('')}
}
function closeAudio(){
 cancelSpeech()
 modal.close()
 if(screen==='game'&&!g.done&&p.voice)listen()
}
function soundSettings(){
 checkTibble()
 cancelSpeech()
 pop('Ton und Stimme','<div class="switches">'+['sound','voice'].map(k=>'<button id="switch-'+k+'" type="button" onclick="changeSwitch(\''+k+'\')"></button>').join('')+'</div>'+voiceOptions(p)+btn('Fertig','closeAudio()','primary'))
 updateSwitches()
 modal.scrollTop=0
}
