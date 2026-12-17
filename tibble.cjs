// Nur für Node.js. Eine einzelne Hörprobe oder lokaler Import fertiger Audiodateien.
const fs=require('node:fs'),path=require('node:path')
const text=JSON.parse(fs.readFileSync(path.join(__dirname,'lessons.js'),'utf8').split('\n')[0].replace(/^const transcript=/,''))
const matches=name=>/^tibble tink(?:\s*[-–—]\s*quirky\s*(?:&|and)\s*zippy)?$/i.test(name.trim())
const valid=b=>b.length>500&&(b.toString('ascii',0,3)==='ID3'||(b[0]===255&&(b[1]&224)===224))
async function preview(file){
 if(!file?.endsWith('.mp3')||fs.existsSync(file))throw Error('Eine neue MP3-Zieldatei angeben.')
 fs.accessSync(path.dirname(path.resolve(file)),fs.constants.W_OK)
 const key=process.env.ELEVENLABS_API_KEY?.trim()
 if(!key)throw Error('ELEVENLABS_API_KEY ist noch nicht verfügbar.')
 async function request(endpoint,body){
  const res=await fetch('https://api.elevenlabs.io/'+endpoint,{
   headers:{'xi-api-key':key,'Content-Type':'application/json',Accept:body?'audio/mpeg':'application/json'},
   redirect:'error',signal:AbortSignal.timeout(45000),method:body?'POST':'GET',body:body&&JSON.stringify(body)
  })
  if(!res.ok){
   const {detail}=await res.json().catch(()=>({})),code=detail?.status||detail?.code
   throw Error('ElevenLabs HTTP '+res.status+(/^[a-z_]{2,60}$/.test(code)?' ('+code+')':''))
  }
  return body?Buffer.from(await res.arrayBuffer()):res.json()
 }
 let found=[],id=process.env.TIBBLE_VOICE_ID?.trim()
 if(id)found=[await request('v1/voices/'+encodeURIComponent(id))].filter(v=>matches(v.name))
 else for(const path of ['v2/voices','v1/shared-voices']){
  const result=await request(path+'?search=Tibble%20Tink')
  found=result.voices.filter(v=>matches(v.name))
  if(found.length)break
 }
 if(found.length!==1||!found[0].voice_id)throw Error('Tibble Tink nicht eindeutig verfügbar. Stimme in ElevenLabs wählen und TIBBLE_VOICE_ID lokal angeben.')
 const mp3=await request('v1/text-to-speech/'+encodeURIComponent(found[0].voice_id)+'?output_format=mp3_44100_128',
  {text:text.preview,model_id:'eleven_multilingual_v2',language_code:'de'})
 if(!valid(mp3))throw Error('Keine gültige MP3.')
 fs.writeFileSync(file,mp3,{flag:'wx'})
 console.log('Eine Hörprobe gespeichert.')
}
function pack(dir){
 const result={}
 for(const k of Object.keys(text)){
  const mp3=fs.readFileSync(path.join(dir,k+'.mp3'))
  if(!valid(mp3))throw Error(k+'.mp3 ist ungültig.')
  result[k]=mp3.toString('base64')
 }
 fs.writeFileSync(path.join(__dirname,'tibble.js'),'const tibbleAudio='+JSON.stringify(result)+'\n')
 console.log('Stimme eingebunden. Jetzt node build.cjs und npm test ausführen.')
}
if(require.main===module)(async()=>{
 const [, ,cmd,arg]=process.argv
 if(cmd==='preview')await preview(arg)
 else if(cmd==='pack')pack(arg)
 else if(cmd==='list')console.log(JSON.stringify(text,null,2))
 else console.log('node tibble.cjs preview <Ziel.mp3> | list | pack <MP3-Ordner>')
})().catch(err=>{console.error(err.message);process.exitCode=1})
module.exports={matches,valid,text}
