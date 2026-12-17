// Ein Stift auf Papier. Nur die Bewegung des Fingers erzeugt ein Geräusch.
let graphite, paper
function pencilStart(e){
 pencilStop()
 if(!p.sound||!window.AudioContext||document.hidden)return
 try{
  context??=new AudioContext()
  if(context.state==='suspended')context.resume().catch(()=>{})
  if(!paper){
   paper=context.createBuffer(1,Math.ceil(context.sampleRate*1.7),context.sampleRate)
   const data=paper.getChannelData(0)
   let grain=.5,roughness=.5
   for(let i=0;i<data.length;i++){
    if(i%73===0)grain=.23+Math.random()*.77
    if(i%940===0)roughness=.6+Math.random()*.4
    data[i]=(Math.random()*2-1)*grain*roughness
   }
  }
  const src=context.createBufferSource(),wood=context.createBiquadFilter(),lead=context.createBiquadFilter(),gain=context.createGain()
  src.buffer=paper;src.loop=true
  wood.type='bandpass';wood.frequency.value=950;wood.Q.value=1.5
  lead.type='bandpass';lead.frequency.value=3400;lead.Q.value=2.7
  src.connect(wood);src.connect(lead);wood.connect(gain);lead.connect(gain);gain.connect(context.destination)
  gain.gain.value=0
  graphite={src,wood,lead,gain,t:e.timeStamp,x:e.clientX,y:e.clientY,pointer:e.pointerId}
  src.start(0,Math.random())
 }catch{pencilStop()}
}
function pencilMove(e){
 if(!graphite||graphite.pointer!==e.pointerId)return
 if(!p.sound||document.hidden)return pencilStop()
 const s=graphite,t=context.currentTime
 const dist=Math.hypot(e.clientX-s.x,e.clientY-s.y)
 const speed=Math.min(1,dist/Math.max(5,e.timeStamp-s.t))
 s.x=e.clientX;s.y=e.clientY;s.t=e.timeStamp
 if(!dist)return
 const pressure=e.pointerType==='pen'?Math.max(.16,e.pressure):.55
 s.src.playbackRate.setTargetAtTime(.72+speed*.55,t,.018)
 s.lead.frequency.setTargetAtTime(2500+speed*1450,t,.018)
 const volume=s.gain.gain
 volume.cancelScheduledValues(t)
 volume.setTargetAtTime((.06+.21*Math.sqrt(speed))*(.65+pressure*.55),t,.008)
 // Auch beim Innehalten bleibt kein Dauerrauschen.
 volume.setTargetAtTime(0,t+.035,.014)
}
function pencilStop(e){
 if(!graphite||e?.pointerId!==undefined&&e.pointerId!==graphite.pointer)return
 const s=graphite,t=context.currentTime
 graphite=undefined
 s.gain.gain.cancelScheduledValues(t)
 s.gain.gain.setTargetAtTime(0,t,.006)
 s.src.onended=()=>{for(const node of [s.src,s.wood,s.lead,s.gain])node.disconnect()}
 s.src.stop(t+.045)
}
window.addEventListener('blur',pencilStop)
window.addEventListener('pagehide',pencilStop)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pencilStop()})
