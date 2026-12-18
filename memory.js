// Zwei Kartensätze. Die bisherigen Bildschlüssel bleiben für gespeicherte Partien gültig.
const pairSizes=[2,3,4,6,8]
const pictureNames={
 '🍎':'Apfel','🐟':'Fisch','🌷':'Tulpe','🐥':'Küken','🤖':'Roboter','🏠':'Haus','🍋':'Zitrone','🧸':'Teddy',
 boot:'Segelboot',kite:'Drachen',rocket:'Rakete',sun:'Sonne',berry:'Erdbeere',hat:'Hut',cake:'Törtchen',ball:'Ball'
}
const creatureNames={
 '🦊':'Fuchs','🐱':'Katze','🐶':'Hund','🐼':'Panda','🐲':'Drache',
 frog:'Frosch',bee:'Biene',squirrel:'Eichhörnchen',koala:'Koala',owl:'Eule',hare:'Hase',whale:'Wal',snail:'Schnecke'
}
function pairName(key){return pictureNames[key]||creatureNames[key]||key}
function dealMemory(l,bonus=false,size){
 const fixed=pairSizes.includes(size),count=fixed?size:[3,4,6][l]
 const faces=mix(Object.keys(bonus?creatureNames:pictureNames)).slice(0,count)
 return {title:bonus?'Tier-Memory':'Bilder-Memory',items:mix([...faces,...faces]),bonusMode:bonus,
  fixedSize:fixed?count:null,turns:0,peeked:false}
}
function prepareMemory(round){
 round.title=round.bonusMode?'Tier-Memory':'Bilder-Memory'
 round.turns??=round.used.length/2+(round.tries||0)
 round.peeked??=false
 round.tries=0;round.miss=false
 return round
}
// Ein Zug besteht aus genau zwei verschiedenen, noch freien Karten.
function turnCard(round,i){
 if(round.done||round.busy||!Number.isInteger(i)||i<0||i>=round.items.length||round.first===i)return
 const face=round.items[i]
 if(round.used.includes(face))return
 const first=round.first
 if(first===undefined){round.first=i;return {kind:'first'}}
 round.first=undefined
 round.turns++
 if(face!==round.items[first]){
  round.busy=true
  return {kind:'miss',first}
 }
 round.used.push(face,face)
 return {kind:round.used.length===round.items.length?'last':'pair',first}
}
function peekAtCards(round){
 if(round.done||round.busy||round.peeked)return false
 round.peeked=true;round.busy=true
 return true
}
function pairScore(round){return (round.bonusMode?'animals-':'pictures-')+round.items.length/2}
function recordPairs(kid,round){
 if(round.peeked||round.used.length!==round.items.length)return false
 const key=pairScore(round)
 kid.memoryBest??={}
 if(round.turns>=(kid.memoryBest[key]??Infinity))return false
 kid.memoryBest[key]=round.turns
 return true
}
function pairIllustration(key){
 const lineDark='#553440',white='#fff9e3',coral='#f5604c',honey='#ffbd38',teal='#168d99'
 const eyes=(x,y,d=13)=>[-d,d].map(delta=>dot(x+delta,y,4.2,lineDark)+dot(x+delta+1,y-1,1.5,'white')).join('')
 switch(key){
 case 'boot':return line('M47 12V69',lineDark,4)+shape('M45 14L9 59H45Z',coral,'#b8392d',3)+
  shape('M53 24Q73 33 88 59H53Z',honey,'#c77825',3)+shape('M7 67H94L80 85H21Z','#4187c7','#2c5279',4)+
  line('M26 74H72',white,4)+line('M6 87Q16 80 27 87T49 87T71 87T93 87','#56cadd',5)
 case 'kite':return line('M49 61C27 84 85 72 57 94','#684254',3)+shape('M48 5L84 32L48 72L13 32Z','#ec4c68','#983755',4)+
  shape('M48 8V32H16ZM48 32H81L48 68Z',honey)+shape('M44 74L56 79L67 72L68 86L56 81L44 88Z',teal)+dot(48,32,6,white)
 case 'rocket':return group(49,51,1,shape('M-14 0Q-33 5-30 32L-7 21H9L31 32Q34 6 14 0',coral,'#b34438',3)+
  shape('M-16 21Q-24-22 0-46Q24-22 16 21Z','#d1ecfa','#315471',4)+shape('M-13-24Q-9-36 0-43Q8-37 13-24Z',coral)+
  dot(0,-4,11,'#385478')+dot(0,-4,7,'#35c9cf')+dot(-2,-6,3,white)+shape('M-10 25Q-10 38 0 46Q12 34 10 25Z','#ff9419')+dot(0,30,5,'#ffe65e'),34)
 case 'sun':return repeat(10,i=>group(50,50,1,line('M0-35V-44','#f7931c',7),i*36))+dot(50,50,31,'#ea891e')+dot(50,49,28,'#ffda43')+eyes(50,47,11)+line('M43 58Q50 65 57 58',lineDark,3)
 case 'berry':return shape('M50 27C4 7-3 62 49 93Q77 87 89 51Q95 13 50 27',coral,'#bf3640',4)+
  shape('M46 25Q34 24 24 10L45 16L50 4L56 16L78 9L60 26L78 33L55 33L47 42L40 32L20 35Z','#599e4a','#2a7856',3)+
  [[26,45],[45,51],[66,44],[34,62],[57,67],[72,56],[48,77]].map(([x,y])=>oval(x,y,2.5,4,white)).join('')
 case 'hat':return use('toy-topper')
 case 'cake':return shape('M17 53H83L75 92H27Z','#58c2bb','#296877',4)+line('M37 59L40 84M51 59V84M65 59L62 84',white,4)+
  shape('M18 58Q6 53 16 41Q23 36 24 36Q18 26 36 21Q44 20 48 11Q74 18 69 31Q81 31 80 39Q96 54 80 60Q66 69 54 59Q33 69 18 58Z','#ffaec3','#c35176',3)+dot(49,17,10,'#e83a52')+line('M49 10L56 4','#358558',3)+line('M25 43L32 47M61 37L66 33M51 51L47 47',white,4)
 case 'ball':return dot(50,50,42,lineDark)+dot(50,50,39,white)+shape('M33 15Q48 17 62 49Q35 30 12 58Q7 29 33 15ZM62 49Q90 30 81 26Q97 45 81 74Q81 53 62 49',coral)+shape('M62 49Q42 61 54 88Q30 90 23 77Q32 53 62 49',teal)+dot(62,49,9,honey)
 case 'frog':case 'bee':case 'koala':case 'squirrel':return animalArt({frog:2,bee:4,koala:3,squirrel:1}[key])
 case 'owl':return shape('M13 14L32 25Q48 19 68 25L88 13L83 48Q87 91 50 92Q12 91 16 48Z','#975cad','#533e71',4)+
  oval(50,66,23,21,'#efceee')+dot(33,45,20,white)+dot(67,45,20,white)+eyes(50,44,16)+shape('M41 54H59L50 66Z',honey)+line('M32 89H42M58 89H68',honey,6)
 case 'hare':return group(30,31,1,oval(0,0,13,29,'#997260')+oval(0,1,10,26,white)+oval(0,0,6,18,'#f8a393'),-16)+
  group(70,31,1,oval(0,0,13,29,'#997260')+oval(0,1,10,26,white)+oval(0,0,6,18,'#f8a393'),16)+oval(50,65,38,29,'#997260')+
  oval(50,65,35,26,white)+eyes(50,61,15)+oval(50,71,6,4,'#de7783')+line('M43 77Q46 81 50 76Q55 81 58 77',lineDark,2.6)
 case 'whale':return shape('M76 54Q68 21 34 30C-8 40 5 91 52 85Q83 81 87 52Q98 43 93 29Q83 30 81 38Q76 29 65 31Q64 45 76 54Z','#558bcf','#24528d',4)+
  shape('M14 61Q35 75 67 76Q35 95 14 61','#c1ebf5')+dot(28,52,5,lineDark)+dot(29,51,2,white)+line('M35 20Q26 5 21 12M39 19Q44 4 51 9','#4ebbd4',5)
 case 'snail':return line('M75 48L69 23M83 48L91 19','#368069',4)+dot(69,23,6,lineDark)+dot(91,19,6,lineDark)+
  shape('M8 85Q64 90 66 52Q65 33 81 39Q98 45 88 60Q90 89 68 89H9Z','#a8ce5b','#41857a',4)+dot(38,54,31,'#ca5738')+
  dot(38,54,27,'#ffb44e')+line('M26 77Q9 49 31 41Q57 30 57 54Q53 72 39 62Q32 55 41 51','#d55a36',5)
 }
 return ''
}
function pairFace(key){
 const art=pairIllustration(key)
 return art?svg(art):token(key)
}
function pairMark(bonus){
 if(bonus)return shape('M19 65Q15 54 36 42Q50 29 64 42Q85 56 81 66Q78 84 62 77Q50 73 38 77Q19 85 19 65Z','#ffdf92')+
  [[18,36,-28],[38,21,-10],[62,21,10],[82,36,28]].map(([x,y,a])=>group(x,y,1,oval(0,0,8,12,'#ffe9ac'),a)).join('')
 return group(5,6,.9,starPic)+dot(40,52,3.8,'#71351c')+dot(60,52,3.8,'#71351c')+line('M44 61Q50 68 56 61','#803922',3)
}
function pairBadge(bonus=false){
 return group(8,22,.75,box(0,0,70,86,'#255477',10)+box(4,4,62,78,'#68cbbf',8)+group(5,12,.61,pairMark(!bonus)),-13)+
  group(41,7,.81,box(0,0,70,86,'#473061',10)+box(4,4,62,78,'#7654b9',8)+group(4,12,.62,pairMark(bonus)),12)
}
function pairScene(woods){
 const back=woods?'#346f65':'#38518a',front=woods?'#174b46':'#222e63'
 return svg(dot(75,117,46,'#fff7e017')+dot(75,117,34,'#fff7e022')+dot(75,117,25,'#ffe497')+
  (woods?'':dot(84,110,21,'#3d457a'))+
  repeat(45,i=>group(13+(89*i)%787,20+i*i*19%320,.32+i%4*.11,shape('M0-6L2-2L6 0L2 2L0 6L-2 2L-6 0L-2-2Z','#fff6bb')))+
  shape('M0 327L85 248L130 304L283 163L457 308L545 217L628 268L735 188L800 276V428H0Z',back)+
  repeat(15,i=>group(i%2?800-i*5:4*i,400-i%4*10,.37+i%5*.15,pineTree(front,front,front)))+
  shape('M0 363Q129 421 244 391Q551 344 800 375V420H0Z',front)+repeat(29,i=>dot(11+i*117%784,317+(i*71)%79,1.7+i%3*.67,'#ffdb856b')),
  '0 0 800 410','pairScene').replace('<svg ','<svg preserveAspectRatio="none" ')
}

function pairCard(key,i){
 return `<button type="button" class="pairCard" data-card="${i}" onclick="flipPair(${i})" onkeydown="movePairFocus(event,${i})">
  <span class="pairFlip" aria-hidden="true">
   <span class="pairBack">${svg(pairMark(g.bonusMode))}</span>
   <span class="pairFront">${pairFace(key)}</span>
  </span><span aria-hidden="true" class="pairSeal">${tick()}</span>
 </button>`
}
function movePairFocus(e,i){
 const cols=$('.pairGrid').style.getPropertyValue('--cols')*1
 const steps={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}
 if(!Object.hasOwn(steps,e.key))return
 e.preventDefault()
 const n=g.items.length
 document.querySelectorAll('[data-card]')[(i+steps[e.key]+n)%n]?.focus()
}
function memoryBoard(){
 const n=g.items.length/2,cols=n===2?2:n===3?3:4,rows=2*n/cols
 const glass=svg(dot(40,40,30,'#b5edf7')+line('M64 64L89 89','#9e4a20',16)+line('M29 34Q33 25 43 25','#fff',8)+
  '<circle cx="40" cy="40" r="31" stroke="#285975" stroke-width="8" fill="none"/>')
 const best=p.memoryBest?.[pairScore(g)]
 const sizeButton=btn(svg(pairBadge(g.bonusMode))+'<span>'+n+' Paare</span>'+icon('M6 9l6 6 6-6'),'choosePairSize()','pairSize','Anzahl der Paare wählen')
 $('#board').innerHTML=`<section class="pairTable ${g.bonusMode?'pairWoods':''}" aria-label="${g.title}">
  ${pairScene(g.bonusMode)}
  <div class="pairStatus"><div>${sizeButton}</div>
   <div class="pairMeter" aria-label="Gefundene Paare"><strong id="pairCount"></strong><span>${repeat(n,()=>'<i></i>')}</span></div>
   <div class="pairMoves"><strong id="moves"></strong>${best?'<small>Bestwert · '+best+'</small>':''}</div>
  </div>
  <div class="pairGrid" style="--cols:${cols};--rows:${rows}" role="group" aria-label="Spielkarten">${g.items.map(pairCard).join('')}</div>
  <div class="pairFoot"><span id="pairInfo" aria-live="polite" aria-atomic="true"></span>
   ${btn(glass+'<span>Spicken</span>','showPairsBriefly()','pairPeek','Alle Karten einmal kurz ansehen')}
  </div>
 </section>`
 updatePairBoard()
}
function updatePairBoard(message='',extra=[],peek=false){
 const num=g.used.length/2,total=g.items.length/2
 const buttons=document.querySelectorAll('[data-card]')
 buttons.forEach((b,i)=>{
  const key=g.items[i],found=g.used.includes(key),shown=found||g.first===i||extra.includes(i)||peek
  b.classList.toggle('up',shown)
  b.classList.toggle('found',found)
  b.classList.toggle('looking',peek&&!found)
  b.setAttribute('aria-disabled',String(found||g.first===i||!!g.busy||g.done))
  b.setAttribute('aria-label','Karte '+(i+1)+(shown?', '+pairName(key):', verdeckt')+(found?', Paar gefunden':''))
 })
 $('#pairCount').textContent=num+' / '+total
 $('#moves').textContent=g.turns+(g.turns===1?' Zug':' Züge')
 document.querySelectorAll('.pairMeter i').forEach((dot,i)=>dot.classList.toggle('lit',i<num))
 const hint=$('.pairPeek')
 hint.disabled=!!(g.busy||g.peeked||g.done)
 hint.querySelector('span').textContent=g.peeked?'Benutzt':'Spicken'
 hint.setAttribute('aria-label',g.peeked?'Spickhilfe verwendet':'Alle Karten einmal kurz ansehen')
 $('#pairInfo').textContent=message||(g.first===undefined?'Dreh zwei Karten um.':'Wo ist das gleiche Bild?')
}
function releaseCards(wait){
 const current=g,board=$('.pairGrid')
 setTimeout(()=>{
  // Ein Wechsel der Seite oder des Profils darf keine neue Runde beeinflussen.
  if(screen!=='game'||current!==g||current.done||!board.isConnected)return
  current.busy=false
  updatePairBoard()
 },wait)
}
function pairSound(first){
 if(!p.sound||!window.AudioContext)return
 const audio=audioEngine(),t=audio.currentTime
 chime(audio.destination,t,first?281:358,.12,.096,'triangle',1.8)
 chime(audio.destination,t+.033,first?740:920,.052,.04,'sine',1.45)
}
function flipPair(i){
 if(screen!=='game'||id!=='memory'||modal.open)return
 const step=turnCard(g,i)
 if(!step)return
 cancelSpeech()
 pairSound(step.kind==='first')
 if(step.kind==='first')updatePairBoard(pairName(g.items[i])+' · Wo ist das zweite Bild?')
 else if(step.kind==='miss'){
  updatePairBoard(g.turns-g.used.length/2>=3&&!g.peeked?'Du darfst einmal spicken.':'Merk dir die beiden Plätze.',[step.first,i])
  releaseCards(g.l===0?1560:1230)
 }else{
  updatePairBoard(g.items.length-g.used.length===2?'Nur noch ein Paar!':pick(['Ein Paar gefunden!','Prima, die gehören zusammen!','Gut gemerkt!']))
  if(step.kind==='last')return win()
  tone(660,.18,.12);tone(880,.25,.23)
 }
 checkpoint()
}
function showPairsBriefly(){
 if(screen!=='game'||id!=='memory'||modal.open||!peekAtCards(g))return
 cancelSpeech();tone(626,.13);tone(837,.15,.1)
 updatePairBoard('Schau genau hin!',[],true)
 checkpoint()
 releaseCards(2100+g.items.length*110)
}
function choosePairSize(){
 if(g.done)return
 const hasMoves=g.turns||g.peeked||g.first!==undefined
 const sizes=pairSizes.map(n=>{
  const record=p.memoryBest?.[(g.bonusMode?'animals-':'pictures-')+n]
  const cols=n===2?2:n===3?3:4
  return btn('<span class="pairSample" style="--cols:'+cols+'">'+repeat(n*2,()=>'<i></i>')+'</span><strong>'+n+' Paare</strong><small>'+(record?'Bestwert · '+record+' Züge':n*2+' Karten')+'</small>',
   'restartMemory('+n+')',g.items.length===n*2?'currentSize':'')
 }).join('')
 pop('Wie viele Paare?',(hasMoves?'<p>Mit deiner Wahl beginnst du eine neue Runde.</p>':'')+'<div class="pairSizes">'+sizes+'</div>'+btn('Weiterspielen','modal.close()','primary'))
}
function restartMemory(n){
 if(screen!=='game'||id!=='memory'||g.done||!pairSizes.includes(n)||!modal.open)return
 play('memory',!!g.bonusMode,n)
}
function pairSummary(wasBest){
 const best=p.memoryBest?.[pairScore(g)]
 const result=g.peeked?'Mit Spickhilfe':wasBest?'Neuer Bestwert!':best?'Bestwert · '+best+' Züge':''
 return '<p class="pairResult">'+g.items.length/2+' Paare in '+g.turns+' Zügen'+(result?' · '+result:'')+'</p>'
}
