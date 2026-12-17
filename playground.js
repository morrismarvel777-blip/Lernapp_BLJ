// Bewegliche Spielsteine reagieren auf Ziehen, Tippen oder die Tastatur.
const applePic=shape('M50 32C10-2-10 74 31 92Q39 96 50 90C92 110 111 5 50 32','#ed493d','#aa3928',3)+line('M50 33Q54 19 46 9','#744324',5)+shape('M50 26Q53 0 86 7Q77 28 50 26','#62ae43')+line('M22 49Q24 39 33 39','#ffb598',6)
const fishPic=shape('M9 50Q35 0 75 40L96 24L93 74L73 60Q38 99 9 50','#41bbcf','#246789',3)+oval(34,44,8,9,'#fff')+dot(32,44,5,ink)+shape('M52 53L65 39Q81 61 52 53','#ffbb51')
const clockArt=h=>dot(50,50,45,'#ed7043')+dot(50,50,38,milk)+repeat(12,j=>group(50,50,1,line('M0-33V-30',ink,3),30*j))+line('M50 50V21',ink,4)+group(50,50,1,line('M0 0V-20','#c53422',6),h*30)+dot(50,50,4,ink)
const coin=v=>dot(50,51,44,'#7185a2')+dot(50,48,43,'#dee9ec')+dot(50,48,38,'#95a8bb')+dot(50,48,35,'#cedce1')+'<text x="50" y="64" fill="#304358" font-size="53" text-anchor="middle">'+v+'</text>'
const picture=x=>({'🍎':applePic,'🐟':fishPic,'🏠':group(51,70,.72,cottage()),'🌷':line('M49 92L50 46M49 78L21 63M49 76L72 56','#39874a',9)+shape('M21 15L36 25L51 8L63 27L80 16Q82 60 49 60Q18 60 21 15','#fa6459'),'🍅':dot(50,54,41,'#f74f43')+shape('M8 24L41 19L48 0L58 21L86 16L63 32L66 49L46 33L28 42L35 30Z','#4b903e'),'🐥':duckPic,'🤖':botPic(),'⭐':starPic,'🍏':applePic.replace('#ed493d','#8ac442').replace('#aa3928','#4f902d'),'🍋':oval(50,50,46,31,'#f2be15')+oval(49,46,43,29,'#ffda30')+line('M25 35L34 30','#fffaaf',6),'🧸':dot(26,22,14,'#976044')+dot(74,22,14,'#976044')+oval(50,70,25,27,'#b87741')+oval(50,42,36,31,'#cc8847')+dot(36,38,4,cocoa)+dot(64,38,4,cocoa)+oval(50,51,13,10,'#ffddab')+dot(50,48,5,cocoa)})[x]
function token(x){
 if(animals.includes(x))return companion(animals.indexOf(x))
 return picture(x)?svg(picture(x)):x
}
const memoryPics=['🍎','🐟','🌷','🐥','🤖','🏠','🐲','🍋']
const isMulti=()=>g.answer?.length>1||id==='pattern'
function listen(){
 const text=g.title+' '+(id==='count'?'Tippe die Enten zum Zählen an.':g.letter||g.cue||'')
 if(!p.voice){pop('Vorlesen', '<p>Möchtest du die Aufgabe hören?</p>'+btn('Vorlesen einschalten','p.voice=true;save();modal.close();listen()','primary'));return}
 speak(text)
}
function makeRound(k,l){
 let round,tag,prev=p.stats[world+'-'+k]?.prev
 for(let j=0;j<12;j++){
  round=generate(k,l)
  
  if(k==='memory'){let faces=mix(memoryPics).slice(0,l+2);round.items=mix([...faces,...faces])}
  if(k==='numbers')round.cue=''
  if(k==='robot'){
   round.title='Hilf dem Roboter zum Stern!'
   let s=round.size
   round.blocks=l===0?[]:mix(Array.from({length:s*(s-1)},(_,i)=>i+1).filter(t=>t%s!==0)).slice(0,l*2)
   round.trail=[0]
  }
  tag=JSON.stringify([round.cue,round.answer,round.letter,round.goal])
  if(tag!==prev)break
 }
 round.tag=tag;return round
}
function handleDrag(node,target,doDrop){
 let start,ghost
 function clear(){ghost?.remove();ghost=null;start=null;node.classList.remove('moving');target.classList.remove('over')}
 node.style.touchAction='none'
 node.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||node.disabled||g.done||g.busy)return
  node.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY]
 }
 node.onpointermove=e=>{
  if(!start||!node.hasPointerCapture(e.pointerId))return
  if(!ghost&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>7){
   const r=node.getBoundingClientRect()
   ghost=node.cloneNode(true);ghost.removeAttribute('onclick');ghost.classList.add('floating')
   ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';ghost.setAttribute('aria-hidden','true')
   document.body.appendChild(ghost);node.classList.add('moving');target.classList.add('over')
  }
  if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
 }
 node.onpointercancel=clear
 node.onpointerup=e=>{
  if(!start||!e.isPrimary)return
  if(!ghost){clear();return}
  const r=target.getBoundingClientRect(),within=e.clientX>=r.left-12&&e.clientX<=r.right+12&&e.clientY>=r.top-12&&e.clientY<=r.bottom+12
  const prevent=e=>{e.preventDefault();e.stopImmediatePropagation()};node.addEventListener('click',prevent,{once:true,capture:true});setTimeout(()=>node.removeEventListener('click',prevent,true),400)
  clear();if(within)doDrop()
 }
}
function pond(){
 const n=g.answer[0]
 return '<div class="pond" style="--pondCols:'+Math.min(n,n<9?4:5)+'">'+repeat(n,i=>btn(svg(duckPic),'swim(this)','duckling','Ente '+(i+1)))+'</div><p class="help">Tippe die Enten an, um sie zu zählen.</p>'
}
function swim(b){
 if(g.done||b.disabled)return
 b.disabled=true;g.tapped=(g.tapped||0)+1
 b.insertAdjacentHTML('beforeend','<b>'+g.tapped+'</b>')
 tone(405+g.tapped*21);speak(String(g.tapped))
}
function fillTray(){
 let slots=$('#slots')
 if(!slots)return
 if(isMulti()){
  const isBasket=id in baskets
  slots.innerHTML=(isBasket?'<span class="carry">🧺</span>':'')+g.answer.map((v,i)=>'<span class="space '+(i===g.used.length?'next':'')+(i<g.used.length?' full':'')+'">'+(i<g.used.length?token(g.used[i]):id==='word'&&g.l===0?v:'')+'</span>').join('')
 }
}
function cueArt(){
 let cue=g.cue
 if(id==='count')return pond()
 if(id==='clock')return '<div class="cue largePic">'+svg(clockArt(g.answer[0]))+'</div>'
 if(id==='plus'||id==='minus')return orchard()
 if(id==='large'||id==='odd')return ''
 if(id==='music')return '<div class="notes">'+g.answer.map(v=>'<i style="background:'+musicColors[g.items.indexOf(v)]+'"></i>').join('')+btn(icon('M7 4l13 8-13 8z'),'melody()','round','Anhören')+'</div>'
 if(!cue)return ''
 if(id==='shop')return '<div class="cue shopping">'+cue.split(' ').map(x=>'<span>'+token(x)+'</span>').join('')+'</div>'
 if(id==='word'||id==='read'||id==='letter'||id==='syllable'){let [pic,word]=cue.split(' ');return '<div class="cue largePic">'+token(pic)+(word||'')+'</div>'}
 return '<div class="cue">'+cue+'</div>'
}
const musicColors=['#ed564b','#fc8d2a','#ffcd22','#80c752','#42a1d9']
function choiceArt(x,i){
 if(id==='memory')return '<span class="reverse">?</span>'
 if(id==='music')return '<span class="chime" style="height:'+(130-i*17)+'px;background:'+musicColors[i]+'"></span>'
 if(id==='large')return '<span style="font-size:'+(x*13+15)+'px">'+svg(duckPic)+'</span>'
 const flags={'🇨🇭':'<i class="ch">+</i>','🇩🇪':'<i class="de"></i>','🇫🇷':'<i class="fr"></i>','🇮🇹':'<i class="it"></i>'}
 return flags[x]||token(x)
}
function renderChoices(){
 $('#board').innerHTML=cueArt()+'<div id="slots" class="'+(isMulti()?'tray':'')+'"></div><div class="options '+id+'">'+g.items.map((x,i)=>btn(choiceArt(x,i),'answer('+i+')','option',id==='memory'?'Karte '+(i+1):id==='music'?'Ton '+(i+1):'')).join('')+'</div>'
 if(isMulti()){
  fillTray()
  if(id!=='music')document.querySelectorAll('.option').forEach((node,i)=>handleDrag(node,$('#slots'),()=>answer(i)))
 }
 if(id==='music')melody()
}
function melody(){
 const current=g
 g.answer.forEach((x,i)=>{
  const pos=g.items.indexOf(x)
  tone(300*1.122**pos,.34,.47*i)
  setTimeout(()=>{if(g===current&&!g.done)document.querySelectorAll('.chime')[pos]?.animate([{transform:'translateY(-12px)',filter:'brightness(1.35)'},{transform:'none'}],390)},470*i)
 })
}
function answer(i){
 if(g.done||g.busy)return
 const b=document.querySelectorAll('.option')[i],x=g.items[i]
 if(b.disabled)return
 if(id==='memory'){
  b.innerHTML=token(x);b.disabled=true
  if(g.first===undefined){g.first=i;tone();return}
  let a=document.querySelectorAll('.option')[g.first],same=g.items[g.first]===x;g.first=undefined
  if(same){g.used.push(x,x);a.classList.add('match');b.classList.add('match');if(g.used.length===g.items.length)win();else tone(810)}
  else{g.errors=(g.errors||0)+1;if(g.errors>g.l+3)g.miss=true;g.busy=true;const round=g;setTimeout(()=>{a.innerHTML=b.innerHTML=choiceArt(x);a.disabled=b.disabled=round.busy=false},850)}
  return
 }
 if(id==='music')tone(300*1.122**i,.34)
 if(g.any?!g.answer.includes(x):x!==g.answer[g.used.length])return retry(b)
 if(id!=='music')b.disabled=true
 g.used.push(x)
 if(isMulti())fillTray()
 if(id==='shop')document.querySelectorAll('.shopping span')[g.answer.indexOf(x)]?.classList.add('picked')
 if(g.used.length===g.answer.length)return win()
 $('#hint').textContent=''
 if(id!=='music')tone(490*1.08**g.used.length)
}
function drawRobot(){
 let s=g.size
 $('#board').innerHTML='<div class="robot" style="--cols:'+s+'">'+repeat(s*s,i=>'<span class="'+(g.trail.includes(i)?'road':'')+'">'+(i===g.pos?svg(botPic()):i===g.goal?star():g.blocks.includes(i)?svg(use('pine',50,88,.54)):'')+'</span>')+'</div>'+['Links','Oben','Unten','Rechts'].map((x,i)=>btn(back,'moveBot('+[-1,-s,s,1][i]+')','directionKey k'+i,x)).join('')
}
function moveBot(d){
 if(g.done)return
 let t=g.pos+d,s=g.size
 if(t<0||t>=s*s||Math.abs(t%s-g.pos%s)>1||g.blocks.includes(t))return retry()
 g.pos=t;g.trail.push(t);$('#hint').textContent='';drawRobot();tone(480+t*9)
 if(t===g.goal)win()
}
window.addEventListener('keydown',e=>{
 if(screen!=='game'||id!=='robot'||modal.open||g.done)return
 const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-g.size,ArrowDown:g.size}[e.key]
 if(d){e.preventDefault();moveBot(d)}
})
function retry(b){
 g.miss=true;g.tries=(g.tries||0)+1
 const tip={count:g.tapped===g.answer[0]?'Welche Zahl hast du zuletzt gezählt?':'Tippe jede gelbe Ente einmal an.',robot:'Hier geht es nicht weiter. Nimm einen anderen Weg.',word:'Welcher Buchstabe kommt als Nächstes?',numbers:'Suche die kleinste übrige Zahl.',paint:'Dein Bild hat noch Platz für ein paar Striche.',trace:'Male noch etwas über die grauen Stellen.',shop:'Schau noch einmal auf den Zettel.',plus:'Zähle beide Mengen zusammen.',minus:'Zähle von der ersten Zahl rückwärts.',music:'Hör dir die Töne noch einmal an.'}[id]||'Schau noch einmal genau hin.'
 $('#hint').textContent=tip
 if(b)b.animate([{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'},{transform:'none'}],250)
 if(g.tries>=2&&g.answer){
  let idx=g.items.findIndex((v,i)=>v===g.answer[g.used.length]&&!document.querySelectorAll('.option')[i]?.disabled)
  if(idx>=0)document.querySelectorAll('.option')[idx]?.animate([{outline:'5px solid #fac534'},{outline:'0 solid transparent'}],1600)
 }
 tone(285);speak(tip)
}
function win(){
 if(g.done)return
 g.done=true
 window.scrollTo(0,0)
 const had=stamp(world),st=p.stats[world+'-'+id]??={wins:0,level:g.l,run:0}
 st.prev=g.tag;st.wins++;p.stars++;st.run=g.miss?Math.min(0,st.run)-1:Math.max(0,st.run)+1
 if(st.run>=3||st.run<=-2){st.level=Math.min(2,Math.max(0,st.level+Math.sign(st.run)));st.run=0}
 save();header();[523,659,784,1046].forEach((f,i)=>tone(f,.33,i*.11))
 const fresh=!had&&stamp(world),next=worlds[world].slice(3).find(([,k])=>!p.stats[world+'-'+k]?.wins)
 const title=fresh?'Dein neues Bild!':id==='paint'?'Dein Bild hängt im Baumhaus!':id==='money'?'Genau bezahlt!':id==='plus'||id==='minus'?g.cue+' = '+g.answer[0]:id==='count'?(g.answer[0]===1?'Eine Ente!':g.answer[0]+' Enten!'):id==='word'?g.answer.join('')+'!':id==='robot'?'Ziel erreicht!':id==='shop'?'Alles eingepackt!':pick(['Geschafft!','Gut gemacht, '+p.name+'!','Das sitzt!'])
 speak(title+(fresh?' Das Bild kommt in dein Album.':' Ein Stern für dich.'))
 $('#hint').textContent=''
 $('#board').inert=true
 let message='<div class="won"><div class="prize">'+(fresh?landmark(world):star())+'</div><h2>'+title+'</h2><p>'+(fresh?stamps[world]+' · ':'')+'+1 Stern'+(p.stars<=8?' · Neu im Baumhaus '+rewards[p.stars-1]:'')+'</p>'+
 (g.bonusMode?'':taskDots(world))+
 '<div>'+btn('Noch mal','nextRound()')+(g.bonusMode?btn('Baumhaus','room()','primary'):fresh?btn('Zum Album','album()','primary'):next?btn('Weiter '+arrow,"play('"+next[1]+"')",'primary','Weiter zu '+next[0].slice(next[0].indexOf(' ')+1)):btn('Zur Karte','mapView()','primary'))+'</div></div>'
 main.querySelector('article').insertAdjacentHTML('beforeend',message)
}
function play(k,bonusMode=false){
 if(expired())return pauseGame()
 id=k
 let l=level(id)
 g={...makeRound(k,l),l,used:[],miss:false,done:false}
 if(bonusMode){g.bonusMode=true;g.title='Finde die Tierpaare';const pairs=mix(animals).slice(0,l+3);g.items=mix([...pairs,...pairs])}
 show('game','<article><div class="guide">'+btn(companion(p.pet,p.hat),'listen()','reader','Aufgabe vorlesen')+'<div><small>'+worlds[world][0]+' · Stufe '+(l+1)+'</small><h2>'+g.title+'</h2></div>'+btn(icon('M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8M19 5q7 7 0 14'),'listen()','round','Anhören')+'</div><div id="board"></div><div aria-live="polite" id="hint"></div></article>')
 if(p.voice)listen()
 if(id==='money')return drawShop()
 if(id==='robot')return drawRobot()
 if(['paint','trace'].includes(id))return drawCanvas()
 if(id==='puzzle'){g.cols=g.items.length===9?3:2;g.rows=g.items.length/g.cols;if(g.items.every((x,i)=>x===i))g.items.reverse();return puzzle()}
 renderChoices()
}

// Der Obststand bietet eine Zählhilfe und mehrere gültige Münzkombinationen.
function orchard(){
 const fruit=(n,offset,colour)=>repeat(n,i=>btn(token(colour),'countFruit(this)','fruit','Apfel '+(offset+i+1)))
 const isPlus=id==='plus'
 const tip=isPlus?'Zähle die roten und die grünen Äpfel.':'Tippe '+(g.b===1?'einen Apfel':g.b+' Äpfel')+' weg.'
 return '<div class="sum">'+g.cue+' = ?</div><div class="fruitStand">'+(isPlus?fruit(g.a,0,'🍎')+fruit(g.b,g.a,'🍏'):fruit(g.a,0,'🍎'))+'</div><p class="help" id="fruitTip">'+tip+'</p>'
}
function countFruit(b){
 if(g.done||b.disabled)return
 const minus=id==='minus'
 if(minus&&g.apples>=g.b)return
 b.disabled=true;g.apples=(g.apples||0)+1
 if(minus){
  b.classList.add('gone')
  if(g.apples===g.b)$('#fruitTip').textContent='Wie viele Äpfel sind noch da?'
 }else b.insertAdjacentHTML('beforeend','<b>'+g.apples+'</b>')
 tone((minus?690:460)+(minus?-14:18)*g.apples);speak(String(g.apples))
}
function drawShop(){
 $('#board').innerHTML='<div class="priceTag">'+token(g.product)+'<strong>'+g.cost+' Fr.</strong></div><div class="tray purse"></div><p class="help">Ziehe das Geld ins Feld oder tippe die Münzen an.</p><div class="options money">'+g.items.map((v,i)=>btn(svg(coin(v)),'pay('+i+')','option',v+' Franken')).join('')+'</div>'+btn('Neu legen','resetPurse()')
 document.querySelectorAll('.money .option').forEach((node,i)=>handleDrag(node,$('.purse'),()=>pay(i)))
 refreshPurse()
}
function refreshPurse(){
 $('.purse').innerHTML=g.used.map(v=>svg(coin(v))).join('')+'<b>'+g.used.reduce((a,b)=>a+b,0)+' Fr.</b>'
}
function resetPurse(){if(g.done)return;g.used=[];$('#hint').textContent='';refreshPurse()}
function pay(i){
 if(g.done)return
 const value=g.items[i],sum=g.used.reduce((a,b)=>a+b,0)+value
 if(sum>g.cost){
  g.miss=true
  const msg='Das ist zu viel. Nimm eine kleinere Münze.'
  $('#hint').textContent=msg;speak(msg);tone(280);return
 }
 $('#hint').textContent='';g.used.push(value);refreshPurse();tone(800+value*42)
 if(sum===g.cost)win()
}
