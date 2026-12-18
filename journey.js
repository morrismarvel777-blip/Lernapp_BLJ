// Die Einzeldatei bringt dieselben Bilder eingebettet mit wie die installierbare App.
function artFile(name,cls='cardArt',alt=''){
 const path=name+'.svg'
 const src=typeof inlinePictures==='undefined'?path:inlinePictures[path]
 return '<img draggable="false" class="'+cls+'" src="'+src+'" alt="'+alt+'">'
}
function hideCaption(){stopTalking();document.querySelector('#caption')?.remove()}
function showCaption(key,who){
 hideCaption()
 startTalking(who)
 const bubble=document.createElement('aside')
 bubble.id='caption'
 bubble.setAttribute('role','status')
 bubble.innerHTML=companion(key==='preview'&&who==='fips'?0:p.pet)+'<span></span>'
 bubble.querySelector('span').textContent=who==='fips'?(fipsText[key]||transcript[key]):transcript[key]
 if(modal.open)modal.prepend(bubble)
 else if(screen==='topics')$('.worldIntro').appendChild(bubble)
 else if(screen==='game'&&!g.done)$('.guide').after(bubble)
 else document.body.appendChild(bubble)
}
function speakerFor(key,label){
 if(!p.voice||!transcript[key])return ''
 return btn(icon('M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8M19 5q7 7 0 14'),"say('"+key+"')",'readOption round',label+' anhören')
}
function formArt(x,ghost=false){
 const fill=ghost?'#f3e9cf':({Stern:'#ffc737',Kreis:'#e66249',Dreieck:'#239e86',Quadrat:'#418dcc'})[x]
 const data={Stern:starPath,Dreieck:'M50 9L94 87H6Z',Quadrat:'M11 11H89V89H11Z',Kreis:'M50 7A43 43 0 1 0 50 93A43 43 0 1 0 50 7'}
 return svg(shape(data[x],fill,'#523e36',4),'0 0 100 100',ghost?'shadowTarget':'shapePiece')
}
const shades=['#218f93','#eb655a','#7761cf','#ffb926','#5286cc','#539a43']
const colorsDE=['Türkis','Rot','Violett','Gelb','Blau','Grün']
function dressed(kid){
 const [shirt,trousers,hat]=kid.outfit||[0,4,0]
 const skin=['#ffca93','#f8b579','#b97448','#815038'][kid.avatar%4]
 const head=childPic(kid.avatar).replace(/^<svg[^>]*><ellipse[^>]*\/><ellipse[^>]*\/>/,'').replace('</svg>','')
 const hatPic=hat?shape('M14 37Q18 -6 54 0Q85 1 88 36Z',shades[hat-1],cocoa,3)+box(10,26,86,13,shades[hat-1],7)+dot(51,1,9,shades[hat-1])+line('M26 20Q30 12 37 10',milk,4):''
 return svg(oval(50,152,39,6,'#49382b24')+line('M33 127L32 146M67 127L68 146',skin,13)+
 box(16,141,25,13,cocoa,6)+box(59,141,25,13,cocoa,6)+shape('M23 100H77L80 133H57L50 121L43 133H20Z',shades[trousers],cocoa,3)+
 line('M22 86L12 107M78 86L88 107',skin,13)+shape('M30 67Q50 60 70 67L92 86L78 96L73 90L76 111H24L27 90L22 96L8 86Z',shades[shirt],cocoa,3)+group(38,79,.25,starPic)+group(8,0,.84,head+hatPic),'0 -10 100 172','outfit')
}
function wardrobe(speak=true){
 const [shirt,trousers,hat]=p.outfit||[0,4,0]
 pop('Meine Figur','<div class="outfitPicker">'+dressed(p)+'<div>'+['Figur','T-Shirt','Hose','Mütze'].map((label,i)=>
 '<div>'+btn(back,'changeClothes('+i+',-1)','round','Zurück · '+label)+'<span>'+label+'<br>'+[p.avatar+1,colorsDE[shirt],colorsDE[trousers],hat?colorsDE[hat-1]:'Ohne'][i]+'</span>'+btn(arrow,'changeClothes('+i+',1)','round','Weiter · '+label)+'</div>').join('')+'</div></div>'+btn('Fertig','room()','primary'))
 if(speak)say('wardrobe')
}
function changeClothes(i,d){
 p.outfit??=[0,4,0]
 const n=[avatars.length,shades.length,shades.length,shades.length+1][i]
 if(!i)p.avatar=(p.avatar+d+n)%n
 else p.outfit[i-1]=(p.outfit[i-1]+d+n)%n
 tone();save();header();wardrobe(false)
}
const roundKey=()=>world+'-'+id+(g.bonusMode?'-bonus':'')
function statusText(kid,key){
 const review=kid.review?.[key],draft=kid.drafts?.[key]
 return (draft?' · offen, '+(3-draft.tries)+' Versuche':'')+(review?review.status==='red'?' · noch ungelöst':' · mit Hilfe gelöst':'')
}
function taskFlag(key){
 const state=p.review[key]?.status
 if(p.drafts[key])return '<small class="draft">! Fortsetzen</small>'
 return state?'<small class="'+state+'">'+(state==='red'?'↻ Üben':'✓ Üben')+'</small>':''
}
function journeyList(){
 return [...new Set([...Object.keys(p.drafts),...Object.keys(p.review)])].filter(key=>!p.disabled.includes(+key.split('-')[0]))
}
function showJourney(){
 pop('Weiterüben','<div class="journeys">'+journeyList().map(key=>{
  const [w,k,bonus]=key.split('-')
  const title=bonus?'Tier-Memory':worlds[w].slice(3).find(item=>item[1]===k)[0]
  return btn(taskFlag(key)+title,"world="+w+";play('"+k+"',"+!!bonus+")")
 }).join('')+'</div><p>! Angefangen · ↻ Noch offen · ✓ Mit Hilfe geschafft</p>')
 say('review')
}
function checkpoint(){
 if(screen!=='game'||!g||g.done||!selectedKid)return
 learning.snapshot(p,roundKey(),g);save()
}
for(const event of ['click','pointerup','pointercancel','keydown'])window.addEventListener(event,checkpoint)
document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint()})
function restoreBoard(){
 const buttons=document.querySelectorAll('.option')
 if(id==='memory'){
  g.items.forEach((x,i)=>{
   if(g.used.includes(x)||g.first===i){
    buttons[i].innerHTML=token(x);buttons[i].disabled=true
    if(g.used.includes(x))buttons[i].classList.add('match')
   }
  })
 }else{
  g.selected.forEach(i=>buttons[i].disabled=true)
  if(id==='shop')g.used.forEach(x=>document.querySelectorAll('.shopping span')[g.answer.indexOf(x)]?.classList.add('picked'))
 }
 const counted=document.querySelectorAll('.fruit,.duckling')
 g.counted.forEach((i,n)=>{
  const node=counted[i]
  node.disabled=true
  if(id==='minus')node.classList.add('gone')
  else node.insertAdjacentHTML('beforeend','<b>'+(n+1)+'</b>')
 })
 if(id==='minus'&&g.apples===g.b)$('#fruitTip').textContent='Wie viele Äpfel sind noch da?'
}
function lives(){
 const remaining=3-g.tries
 return '<span id="lives" aria-label="'+remaining+' von drei Versuchen">'+('♥'.repeat(remaining))+('♡'.repeat(g.tries))+'</span>'
}
function endRound(){
 if(!learning.complete(p,roundKey(),g,false))return
 save();$('#board').inert=true;$('#hint').textContent=''
 main.querySelector('article').insertAdjacentHTML('beforeend','<div class="won"><div class="encourage">'+companion(p.pet,p.hat)+'</div><h2>Das war knifflig!</h2><p>↻ Wir merken uns diese Aufgabe.</p><div>'+btn('Später',g.bonusMode?'room()':'topics(world)')+btn('Noch einmal','nextRound()','primary')+'</div></div>')
 window.scrollTo(0,0);say('again')
}
