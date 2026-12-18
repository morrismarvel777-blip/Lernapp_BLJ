// Drei Spielstationen. Alle Zeichnungen, Töne und Hilfen bleiben auf dem Gerät.
const scoops=[
 ['Erdbeere','#ff9eac','#d44665'],['Schoko','#ba7856','#683427'],
 ['Vanille','#ffeb99','#ca862b'],['Minze','#8fe8c0','#228773']
]
const menu=[['Panda','Bambus'],['Eichhörnchen','Haselnuss'],['Frosch','Fliege'],['Koala','Eukalyptus'],['Biene','Blüte']]
const instruments=['Klavier','Trommel','Xylophon']
const keyColors=['#c73f54','#c3581b','#9b7509','#47833c','#167c80','#3965b5','#8554b6','#ba427e']
function studioRound(k,l){
 const range=n=>Array.from({length:n},(_,i)=>i)
 if(k==='ice'){
  const items=mix(range(4)).slice(0,l+2)
  return {title:'Verkaufe das bestellte Eis!',items,answer:range(l+1+Number(Math.random()<.5)).map(()=>pick(items))}
 }
 if(k==='feed'){
  const items=mix(range(menu.length)).slice(0,2+l)
  return {title:'Was frisst das Tier?',items,answer:mix(items).slice(0,l+1)}
 }
 const items=range(8)
 return {title:'Spiel mit!',items,answer:range(2+l).map(()=>pick(items.slice(0,3+2*l))),instrument:0,free:false}
}
function scoopArt(i){
 const [,a,b]=scoops[i]
 const bits=[dot(38,45,4,milk)+dot(55,33,3,milk),box(33,44,12,10,'#56281d',2)+box(59,36,8,9,'#56281d',2),
  group(44,31,.24,starPic),shape('M37 50Q35 28 63 32Q54 55 37 50','#208763')][i]
 return oval(50,76,40,7,'#52231733')+shape('M10 59C5 3 90-8 90 58Q103 74 82 76Q68 85 54 75Q42 87 28 76Q0 83 10 59Z',a,b,4)+
 line('M21 43Q25 29 40 26','#fffcdebd',7)+line('M80 54Q79 64 70 63',b,5)+bits
}
function coneArt(order){
 const cone=shape('M11 7H89L54 99Q50 106 46 99Z','#edab52','#974529',4)+
 line('M17 19L64 63M34 12L73 47M55 11L80 34M78 12L33 54M53 12L26 36M78 35L42 74','#b86b33',3)+box(7,4,86,15,'#ffd47c',6)
 return cone+order.map((n,i)=>group(0,-59-i*48,1,scoopArt(n))).join('')
}
function foodArt(i){
 if(i===0)return group(21,12,.9,box(18,0,16,89,'#549343',6)+repeat(3,j=>box(15,8+j*29,22,5,'#c8d855',2))+
 shape('M34 53Q38 17 81 16Q74 45 34 53M15 38Q-6 34-10 10Q10 18 15 38','#228652'),-9)
 if(i===1)return shape('M19 41C14 75 39 75 53 92Q93 72 81 38Z','#b3602a','#663929',4)+
 line('M33 48Q36 66 48 72','#ffba63',5)+box(12,26,76,23,'#844420',10)+shape('M43 29Q51 5 75 6Q73 24 43 29','#65a839')
 if(i===2)return oval(29,38,16,28,'#7ed8ec')+oval(71,38,16,28,'#7ed8ec')+oval(50,61,18,26,'#35425c')+dot(39,39,13,ink)+dot(61,39,13,ink)+dot(41,36,5,milk)+dot(63,36,5,milk)+line('M33 59L19 73M67 59L81 73',ink,4)
 if(i===3)return line('M20 92L74 13','#5a7048',5)+repeat(3,j=>group(27+16*j,77-24*j,.84,oval(-4,-17,11,20,'#4b9677')+oval(24,0,20,10,'#76b784'),-17))
 return repeat(6,j=>group(50,50,1,oval(0,25,15,21,'#f3799a'),60*j))+dot(50,50,19,'#ffce38')+dot(44,45,6,'#fff4ad')
}
function animalArt(i){
 const [fur,outer]=[['#fffdf1',ink],['#ee8537','#8d4221'],['#91d757','#328367'],['#a3b8c7','#556978'],['#ffd345','#663d29']][i]
 const ears=[-1,1].map(d=>{
  const x=50+d*31
  if(i===4)return line('M50 48Q50 26 '+x+' 9',ink,4)+dot(x,9,6,ink)
  if(i===1)return group(x,28,1,shape('M-11 0L1-25Q20-6 12 22Z',fur,outer,3),22*d)
  return dot(x,29,i===3?19:16,outer)+dot(x,29,11,[outer,fur,fur,milk][i])
 }).join('')
 const eyes=[-1,1].map(d=>group(50+16*d,47,1,(i===0?oval(0,0,12,15,ink):'')+dot(0,0,7,ink)+dot(2,-2,2.8,'white')+oval(d*7,13,6,3,'#f49283'),d*-16)).join('')
 return oval(50,92,31,4,'#41583826')+ears+oval(50,54,42,36,fur)+
 (i===4?line('M20 33Q50 18 80 33M14 71Q50 91 86 71',outer,7):oval(50,69,22,15,i===2?'#d6ec83':milk))+eyes+
 (i===2||i===4?'':oval(50,58,i===3?10:6,i===3?11:4,ink))+line('M41 70Q50 78 59 70',ink,3)
}
function studioArt(k){
 if(k==='ice')return group(21,41,.56,coneArt([1,0]))
 if(k==='feed')return group(-2,-1,.93,animalArt(0))+group(59,53,.47,foodArt(0))
 return group(7,17,.92,box(0,0,94,72,ink,7)+repeat(7,i=>box(4+12.4*i,9,11,58,milk,2))+[1,2,4,5,6].map(i=>box(0+12.4*i,8,8,34,ink,2)).join(''))
}
function drawStudio(){
 if(id==='band')return drawBand()
 const ice=id==='ice',at=g.used.length,full=at===g.answer.length
 const order=g.answer.map((n,i)=>'<span class="'+(i<at?'taken':i===at?'due':'')+'">'+
  (ice?svg(scoopArt(n)):svg(animalArt(n)))+'<small>'+(ice?scoops[n][0]:menu[n][0])+'</small></span>').join('')
 const centre=ice?svg(coneArt(g.used),'-10 -'+(g.answer.length*48+10)+' 120 '+(g.answer.length*48+123),'cone')+
  '<b>'+at+' / '+g.answer.length+'</b>':svg(animalArt(g.answer[at]),'0 0 100 100','hungry')+'<b>'+menu[g.answer[at]][0]+'</b>'
 const controls=g.items.map(n=>btn(svg(ice?scoopArt(n):foodArt(n))+'<span>'+(ice?scoops[n][0]:menu[n][1])+'</span>','give('+n+')','portion')).join('')
 $('#board').innerHTML=`<div class="stall ${ice?'gelato':'meadow'}">
  <div class="order"><b>${ice?'Bestellung':'Am Futterplatz'}</b>${order}</div>
  <div class="counter"><div class="serve">${centre}</div>
   <div class="portions">${controls}</div>
  </div></div><p class="help">${ice?'Tippe die Sorten von links nach rechts an.':'Ziehe das Futter zum Tier oder tippe es an.'}</p>`+
  (ice?'<div><button type="button" onclick="undoScoop()" '+(!at?'disabled':'')+'>↶ Zurück</button>'+btn('Verkaufen','sellIce()','primary')+'</div>':'')
 document.querySelectorAll('.portion').forEach((b,i)=>{
  if(full)b.disabled=true
  else handleDrag(b,$('.serve'),()=>give(g.items[i]))
 })
}
function undoScoop(){if(!g.done){g.used.pop();drawStudio();$('#hint').textContent=''}}
function give(n){
 if(g.done||g.used.length>=g.answer.length)return
 const ice=id==='ice'
 if(!ice&&n!==g.answer[g.used.length]){
  retry()
  if(!g.done&&g.tries===2)$('#hint').textContent='Suche '+menu[g.answer[g.used.length]][1]+'.'
  return
 }
 g.used.push(n);tone(480+60*g.used.length)
 $('#hint').textContent=''
 if(!ice&&g.used.length===g.answer.length)return win()
 drawStudio()
}
function sellIce(){
 if(g.done)return
 if(g.used.length<g.answer.length){$('#hint').textContent='Es fehlen noch Kugeln.';return}
 const wrong=g.answer.findIndex((n,i)=>n!==g.used[i])
 if(wrong<0)return win()
 g.used.length=wrong;drawStudio();retry()
 if(!g.done)$('#hint').textContent='Kugel '+(wrong+1)+' soll '+scoops[g.answer[wrong]][0]+' sein.'
}
const pitches=[0,2,4,5,7,9,11,12]
function bandKeys(){
 const drum=g.instrument===1,xylo=g.instrument===2
 const whites=repeat(drum?3:8,i=>`<button type="button" style="--key:${keyColors[i]};--n:${i}" data-note="${i}" aria-label="${drum?'Trommel '+(i+1):'CDEFGAHC'[i]+' '+(i+1)}"><b>${i+1}</b></button>`)
 const blacks=drum||xylo?'':[0,1,3,4,5].map(i=>`<button type="button" class="sharp" style="left:${(i+1)*12.5}%" data-note="${i+.5}" aria-label="${['Cis','Dis','','Fis','Gis','Ais'][i]}"></button>`).join('')
 return '<div class="keys '+['piano','drums','xylo'][g.instrument]+'">'+whites+blacks+'</div>'
}
function melodySteps(){
 return g.answer.map(n=>g.instrument===1?n%3:n)
}
function bandSteps(){
 $('#steps').innerHTML=g.free?'Spiele, was dir gefällt!':melodySteps().map((n,i)=>`<b class="${i<g.used.length?'played':i===g.used.length?'now':''}" style="--key:${keyColors[n]}">${n+1}</b>`).join('')+btn('▶','demoBand()','round','Tonfolge vorspielen')
}
let demoNumber=0
function drawBand(){
 $('#board').innerHTML='<div class="band"><div class="bandTabs">'+instruments.map((label,i)=>btn(label,'selectBand('+i+')',i===g.instrument?'selected':'')).join('')+'</div><div id="steps"></div>'+bandKeys()+
 '<div class="bandTabs">'+btn('Nachspielen','switchBand(false)',g.free?'':'selected')+btn('Frei spielen','switchBand(true)',g.free?'selected':'')+'</div></div>'
 bandSteps()
 if(!p.sound)$('#hint').innerHTML=btn('Klänge einschalten',"p.sound=true;save();header();drawBand();tone()")
 else $('#hint').textContent=''
 document.querySelectorAll('[data-note]').forEach(b=>{
  b.onpointerdown=e=>{if(e.button===0)bandPress(+b.dataset.note)}
  b.onclick=e=>{if(e.detail===0)bandPress(+b.dataset.note)}
 })
}
function selectBand(i){if(!g.done){cancelSpeech();demoNumber++;g.instrument=i;g.used=[];drawBand()}}
function switchBand(free){if(!g.done){g.free=free;selectBand(g.instrument);if(!free)demoBand()}}
function playKey(n){
 const button=$('[data-note="'+n+'"]')
 button?.animate?.([{filter:'brightness(1.45)',scale:'.93'},{filter:'none',scale:'1'}],230)
 if(!p.sound||!window.AudioContext)return
 const ac=audioEngine(),t=ac.currentTime,f=261.63*2**((pitches[Math.floor(n)]+(n%1?1:0))/12)
 if(g.instrument===1){
  const low=[82,144,221][n]
  chime(ac.destination,t,low,.34,.25,'sine',3)
  chime(ac.destination,t,low*2.37,.085,.09,'triangle',1.5)
 }else if(g.instrument===2){
  chime(ac.destination,t,f*2,.53,.15)
  chime(ac.destination,t,f*5.52,.12,.055)
 }else{
  chime(ac.destination,t,f,1.03,.13,'triangle')
  chime(ac.destination,t,f*2,.6,.055)
  chime(ac.destination,t,f*3,.25,.023)
 }
}
function demoBand(){
 if(g.done||g.free||modal.open)return
 cancelSpeech()
 const current=++demoNumber,round=g
 melodySteps().forEach((n,i)=>setTimeout(()=>{
  if(current===demoNumber&&screen==='game'&&g===round&&!g.done&&!modal.open&&!document.hidden)playKey(n)
 },500*i))
}
function bandPress(n){
 if(g.done||modal.open)return
 cancelSpeech();demoNumber++;playKey(n)
 if(g.free)return
 if(n!==melodySteps()[g.used.length])return retry()
 g.used.push(n);bandSteps()
 if(p.sound)$('#hint').textContent=''
 if(g.used.length===g.answer.length)win()
}
