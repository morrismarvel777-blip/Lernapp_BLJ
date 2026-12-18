// Kleine Bewegungen im Tal, Sternenflug und profilbezogene Übersicht
function landLife(map=false){
 const butterfly=c=>svg(
  '<g class="wings">'+[-1,1].map(d=>'<g transform="translate(50 53) scale('+d+' 1)">'+
   shape('M0 0C27-62 66-26 29 1C57 22 12 53 0 0',c,'#542e52',5)+dot(27,-12,7,milk)+dot(21,14,5,'#ffeb8d')+'</g>').join('')+
  '</g>'+oval(50,53,5,18,ink)+line('M49 41L41 25M51 41L59 25',ink,3))
 return '<div class="alive" aria-hidden="true">'+
  repeat(3,i=>'<div class="drifting c'+i+'">'+svg(use('whitecloud',160,103),'0 0 320 117')+'</div>')+
  repeat(3,i=>'<div class="flutter f'+i+'">'+butterfly(['#f782ae','#ffb222','#66e4ee'][i])+'</div>')+
  (map?'':'<div class="swimmers">'+svg(duckPic)+svg(duckPic)+'</div>')+'</div>'
}
const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
function flyStar(){
 const source=$('.won .prize'),target=$('header .points .star')
 if(!source||!target||!target.animate||reduced())return
 requestAnimationFrame(()=>{
  if(!source.isConnected||!target.isConnected)return
  const a=source.getBoundingClientRect(),b=target.getBoundingClientRect()
  const x=a.left+a.width/2,y=a.top+a.height/2,dx=b.left+b.width/2-x,dy=b.top+b.height/2-y
  const smooth='cubic-bezier(.24,.01,.39,1)'
  for(let i=0;i<6;i++){
   const particle=document.createElement('div')
   particle.className='flight'
   particle.style.left=x+'px';particle.style.top=y+'px'
   particle.innerHTML=star();document.body.appendChild(particle)
   const size=i ? .32 : .98
   const path=particle.animate([{transform:'scale(0)'},
    {transform:`translate(${dx*.38-i*5}px,${dy*.69-55+i*9}px) scale(${size}) rotate(115deg)`,offset:.54,opacity:1},
    {transform:`translate(${dx}px,${dy}px) scale(${i ? .06 : .44}) rotate(285deg)`,opacity:i?0:1}],
   {duration:740,delay:180+i*40,easing:smooth,fill:'both'})
   path.onfinish=()=>{
    particle.remove()
    if(!i&&target.isConnected)target.animate([{scale:1},{scale:1.65},{scale:1}],300)
   }
  }
 })
}
function medalPic(m){
 const ribbon=shape('M16 2H38L61 44L40 53Z','#ce5246')+shape('M63 2H85L61 50L39 43Z','#357da2')
 return svg(ribbon+dot(50,60,39,'#a8551e')+dot(50,57,38,'#ffd153')+dot(50,57,31,'#fff3bb')+
  group(26,33,.48,badge(m.icon))+line('M22 49Q26 35 42 30','#ffffff',4),'0 0 100 100','medallion')
}
function medalShelf(){
 const all=learning.medals(p)
 return '<details open class="medals"><summary>Medaillen · '+all.filter(m=>m.won).length+' / '+all.length+'</summary><div>'+
 all.map(m=>`<div class="${m.won?'gold':''}">${medalPic(m)}<strong>${m.name}</strong><small>${m.task}</small><b>${m.won?'✓ Geschafft':m.count+' / '+m.goal}</b></div>`).join('')+'</div></details>'
}
function weeklyView(kid){
 const data=learning.week(kid)
 const sum=k=>data.reduce((n,x)=>n+x[k],0)
 const duration=n=>n<60?n+' s':Math.floor(n/60)+' min'+(n%60?' '+n%60+' s':'')
 const max=Math.max(1,...data.map(x=>x.seconds))
 return `<section class="week"><h3>Die letzten 7 Tage</h3><p>${duration(sum('seconds'))} gespielt · ${sum('wins')} von ${sum('rounds')} Aufgaben gelöst</p>
 <table><thead><tr><th>Tag</th><th>Spielzeit</th><th>Gelöst</th></tr></thead>
 <tbody>${data.map(({date,seconds,wins,rounds},i)=>`<tr><th scope="row">${i===6?'Heute':['So','Mo','Di','Mi','Do','Fr','Sa'][date.getDay()]+' '+date.getDate()+'.'+(date.getMonth()+1)+'.'}</th>
 <td><span style="--time:${100*seconds/max}%">${duration(seconds)}</span></td><td>${rounds?wins+' / '+rounds:'–'}</td></tr>`).join('')}</tbody></table>
 <small>${sum('first')} beim ersten Versuch gelöst. Gezählt werden abgeschlossene Runden und aktive Spielzeit auf diesem Gerät.</small></section>`
}

// Jede Welt hat ihre eigene Tonfolge, Grundton, Klangfarbe und Geschwindigkeit.
const scores=[
 [60,430,'sine',[0,4,7,12,9,7,4,null,2,5,9,7,4,2,0,null]],
 [62,555,'triangle',[7,9,7,4,2,null,4,0,7,9,11,12,7,null,4,null]],
 [65,398,'sine',[0,null,7,5,4,0,2,null,5,9,7,null,4,7,0,null]],
 [57,620,'sine',[0,3,7,null,10,7,5,null,3,5,7,12,10,null,7,null]],
 [63,360,'triangle',[0,4,7,9,null,7,4,null,2,4,5,9,7,2,0,null]],
 [59,504,'sine',[12,11,7,4,7,null,2,null,9,7,2,4,7,4,0,null]],
 [62,340,'triangle',[0,0,7,null,4,4,9,null,7,9,12,7,4,2,0,null]],
 [58,476,'sine',[7,12,14,12,9,7,4,null,2,7,9,4,2,null,0,null]],
 [60,380,'triangle',[0,7,0,12,null,9,7,4,2,9,2,14,null,7,4,null]],
 [65,570,'sine',[4,7,9,null,7,4,2,null,5,9,7,4,2,0,null,null]]
]
let track,jawFrame
function audioEngine(){
 context??=new AudioContext()
 if(context.state==='suspended')context.resume?.()?.catch(()=>{})
 return context
}
function chime(out,t,f,d,volume,type='sine',slide=1){
 const osc=context.createOscillator(),amp=context.createGain()
 osc.type=type;osc.frequency.setValueAtTime(f*slide,t)
 if(slide!==1)osc.frequency.exponentialRampToValueAtTime(f,t+.08)
 amp.gain.setValueAtTime(.0001,t)
 amp.gain.exponentialRampToValueAtTime(volume,t+.012)
 amp.gain.exponentialRampToValueAtTime(.0001,t+d)
 osc.connect(amp);amp.connect(out);osc.start(t);osc.stop(t+d+.01)
}
function syncMusic(){
 const w=p.music&&!document.hidden&&!modal.open&&(screen==='topics'||screen==='game'&&!['music','band'].includes(id))?world:-1
 if(w===track?.w)return
 if(track){
  const old=track
  clearInterval(old.timer);track=null
  old.bus.gain.setTargetAtTime(0,context.currentTime,.035)
  setTimeout(()=>old.bus.disconnect(),200)
 }
 if(!scores[w]||!window.AudioContext)return
 const ac=audioEngine(),[root,ms,type,notes]=scores[w],bus=ac.createGain()
 bus.gain.value=.5;bus.connect(ac.destination)
 let i=0
 function beat(){
  if(ac.state==='suspended'||document.hidden)return
  const n=notes[i],t=ac.currentTime
  if(n!==null)chime(bus,t,440*2**((root+n-69)/12),ms*.0023,.061,type)
  if(i%4===0)chime(bus,t,440*2**((root-81+[0,5,7,0][i/4])/12),ms*.0036,.049)
  i=(i+1)%notes.length
 }
 track={w,bus,timer:setInterval(beat,ms)}
 beat()
}
document.addEventListener('visibilitychange',syncMusic)
window.addEventListener('pagehide',()=>{if(track){clearInterval(track.timer);track.bus.disconnect();track=null}})
window.addEventListener('pageshow',syncMusic)
function stopTalking(){
 if(jawFrame)cancelAnimationFrame(jawFrame)
 jawFrame=0
 document.body.classList.remove('talking')
 if(track)track.bus.gain.setTargetAtTime(.5,context.currentTime,.12)
}
function startTalking(who){
 if(track)track.bus.gain.setTargetAtTime(.07,context.currentTime,.04)
 if(who!=='fips'||reduced())return
 document.body.classList.add('talking')
 const session=playId
 let samples,rate,prior=-1
 // Der Player bleibt unabhängig. Die Lautstärke der lokalen MP3 steuert nur die Zeichnung.
 if(window.AudioContext){
  try{
   const raw=atob(player.src.split(',')[1])
   audioEngine().decodeAudioData(Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer).then(audio=>{
    if(session===playId){samples=audio.getChannelData(0);rate=audio.sampleRate}
   }).catch(()=>{})
  }catch{}
 }
 function pose(){
  const t=player.currentTime
  if(session!==playId)return
  if(Math.abs(t-prior)>.036){
   prior=t
   let jaw=.58+.36*Math.sin(t*32)
   if(samples){
    let power=0
    const start=Math.floor(t*rate),length=Math.floor(rate*.033)
    for(let j=start;j<start+length;j+=4)power+=(samples[j]||0)**2
    jaw=Math.min(1.14,.16+Math.sqrt(power*4/length)*7.6)
   }
   document.body.style.setProperty('--jaw',jaw.toFixed(2))
  }
  jawFrame=requestAnimationFrame(pose)
 }
 pose()
}
