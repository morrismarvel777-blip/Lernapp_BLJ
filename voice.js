// Alle Ansagen liegen als MP3 in der App. Ein Wechsel beendet den vorigen Satz.
let player,playId=0,previewing=false
const narrators={fips:'Fuchsstimme',kerstin:'Frauenstimme',thorsten:'Männerstimme'}
const voiceBank={fips:fipsAudio,kerstin:kerstinAudio,thorsten:thorstenAudio}
function introduceFips(data){
 if(data.fipsIntroduced)return false
 const current=data.kids[data.index]
 if(current)current.narrator='fips'
 for(const kid of data.kids)if(kid.narrator==='tibble')kid.narrator='fips'
 delete data.tibbleInstalled
 data.fipsIntroduced=true
 return true
}
const speeds={slow:0.84,normal:1,fast:1.13}
const narrator=kid=>Object.hasOwn(narrators,kid.narrator)?kid.narrator:'fips'
const tempo=kid=>Object.hasOwn(speeds,kid.tempo)?kid.tempo:'normal'
function cancelSpeech(){
 hideCaption();++playId
 if(player){player.onplaying=player.onended=player.onerror=null;player.pause()}
 if(previewing){
  const sample=document.querySelector('#sample')
  if(sample)sample.textContent=sample.dataset.label||'▶ Anhören'
  voiceStatus('')
 }
 previewing=false
}
function voiceStatus(text){
 const el=document.querySelector('#voiceStatus')
 if(el)el.textContent=text
}
function playClip(key,who,speed,after,demo=false){
 cancelSpeech()
 const current=playId
 let finished=false
 previewing=demo
 const finish=()=>{
  if(current!==playId||finished)return
  finished=true
  hideCaption()
  if(player)player.onplaying=player.onended=player.onerror=null
  if(demo){
   previewing=false
   const b=document.querySelector('#sample')
   if(b)b.textContent=b.dataset.label||'▶ Anhören'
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
 if(!clip)return playbackError()
 try{
  player??=new Audio()
  player.onplaying=()=>{
   if(current!==playId||finished)return
   if(demo)voiceStatus('')
   showCaption(key,who)
  }
  player.onended=finish;player.onerror=playbackError
  player.src='data:audio/mpeg;base64,'+clip;player.preservesPitch=true
  player.defaultPlaybackRate=player.playbackRate=speeds[speed]
  player.play()?.catch(playbackError)
 }catch{playbackError()}
}
function say(key,after){
 if(!p.voice){if(after)after();return}
 playClip(key,narrator(p),tempo(p),after)
}
function instruction(k,round){
 if(studioKeys.includes(k))return topicKey(k)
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
 if(studioKeys.includes(id))return {ice:'tip_shop',feed:'topic_logic',band:'tip_music'}[id]
 if(id==='count'&&g.tapped===g.answer[0])return 'tip_last'
 return ['money','count','robot','word','numbers','trace','paint','shop','plus','minus','music'].includes(id)?'tip_'+id:'retry'
}
function praiseClip(fresh){
 if(fresh)return 'sticker'
 return ({paint:'picture',money:'paid',robot:'goal',shop:'packed'})[id]||pick(['win1','win2','win3','win4'])
}
function speakerButtons(v){
 return Object.entries(narrators).map(([key,name],i)=>
  '<button type="button" class="speaker" data-speaker="'+key+'" aria-pressed="'+(key===v)+'" onclick="selectSpeaker(this)">'+
  (key==='fips'?companion(0):childPic(i-1))+'<strong>'+['Fips','Kerstin','Thorsten'][i]+'</strong><span>'+name+'</span></button>'
 ).join('')
}
function voiceOptions(kid,adult=false){
 const faces=speakerButtons(narrator(kid))
 return '<section id="voicePanel" data-adult="'+adult+'"><h3>Wer liest vor?</h3><div class="speakers">'+faces+'</div>'+
 '<label>Tempo<select id="tempo" onchange="changeTempo()">'+Object.keys(speeds).map((key,i)=>'<option value="'+key+'" '+(key===tempo(kid)?'selected':'')+'>'+['Langsam','Normal','Schneller'][i]+'</option>').join('')+'</select></label>'+
 '<button type="button" id="sample" onclick="sampleVoice()">▶ Anhören</button><div role="status" id="voiceStatus"></div></section>'
}
function selectedNarrator(){return $('#voicePanel [aria-pressed="true"]').dataset.speaker}
function previewFips(){
 if(previewing)return cancelSpeech()
 voiceStatus('')
 playClip('preview','fips','normal',null,true)
}
function sampleVoice(restart=false){
 if(previewing&&!restart){cancelSpeech();return}
 voiceStatus('')
 playClip('preview',selectedNarrator(),$('#tempo').value,null,true)
}
function changeTempo(){
 if($('#voicePanel').dataset.adult!=='true'){p.tempo=$('#tempo').value;save()}
 sampleVoice(true)
}
function selectSpeaker(b){
 for(const item of document.querySelectorAll('[data-speaker]'))item.setAttribute('aria-pressed',String(item===b))
 if($('#voicePanel').dataset.adult==='true')$('#voice').checked=true
 else{p.narrator=b.dataset.speaker;p.voice=true;save();header();updateSwitches()}
 sampleVoice(true)
}
function updateSwitches(){
 syncReader();syncMascot()
 for(const key of ['sound','music','voice']){
  const b=$('#switch-'+key)
  b.textContent=(key==='music'?'Musik ':key==='sound'?'Klänge ':'Vorlesen ')+(p[key]?'an':'aus')
  b.setAttribute('aria-pressed',String(p[key]))
 }
}
function changeSwitch(k){
 p[k]=!p[k];save();header();updateSwitches()
 if(k==='music'){syncMusic();return}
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
 cancelSpeech()
 pop('Ton und Stimme','<div class="switches">'+['sound','music','voice'].map(k=>'<button id="switch-'+k+'" type="button" onclick="changeSwitch(\''+k+'\')"></button>').join('')+'</div>'+voiceOptions(p)+btn('Fertig','closeAudio()','primary'))
 updateSwitches()
 modal.scrollTop=0
}
