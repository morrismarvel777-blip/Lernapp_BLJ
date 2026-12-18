// Bilder, Werkstücke und Reihen. Den Fortschritt liefert derselbe Spielstand wie bei den anderen Aufgaben.
function unsorted(values){
 const items=mix(values)
 if(items.every((v,i)=>v===values[i]))items.reverse()
 return items
}
function numberTask(l){
 const count=l+3,max=[5,10,20][l]
 const answer=mix(Array.from({length:max},(_,i)=>i+1)).slice(0,count).sort((a,b)=>a-b)
 return {title:'Ordne von klein nach gross',answer,items:unsorted(answer),cue:'',station:true}
}
function patternTask(l){
 const fruits=mix(['🍎','🍋','🍓','🍇','🍌'])
 const rule=pick([['01'],['001','011','012'],['0102','0112','0120','0123']][l])
 const answer=[...rule].map(i=>fruits[+i])
 const items=mix(fruits.slice(0,Math.min(5,new Set(answer).size+l)))
 return {title:'Setze das Muster fort',items,answer,repeatable:true,cue:answer.join(''),station:true}
}
const robotParts=['🥾 Füsse','🦿 Beine','📻 Bauch','🤖 Kopf']
function workshopTask(k,l){
 if(k==='launch'){
  const count=[3,5,8][l],digits=Array.from({length:count},(_,i)=>String(count-i)),answer=[...digits,'🚀']
  return {title:'Zähle rückwärts und starte!',items:[...unsorted(digits),'🚀'],answer,station:true,variant:'flight-'+digits.length+'-'+pick(['Mond','Mars','Saturn'])}
 }
 const answer=robotParts.slice(),style=pick([0,1,2])
 const extras=mix([0,2,3]).slice(0,l).map(i=>i===0?'Schuhe':i===2?'Motor':'Helm')
 return {title:'Baue den Roboter nach!',items:unsorted([...answer,...extras]),answer,style,station:true,variant:'work-'+style}
}
function oddTask(l){
 const design=pick(['bug','flower','bot','fish']),target=pick([0,1]),count=[6,9,12][l]
 const items=Array(count).fill(1-target),place=Math.floor(Math.random()*count)
 items[place]=target
 return {title:'Welches Bild ist anders?',items,answer:[target],design,station:true,variant:design+'-'+target+'-'+place}
}
function pictureTask(l){
 const size=[4,6,9][l],answer=Array.from({length:size},(_,i)=>i),scene=pick(['lake','space','sea','forest'])
 const items=unsorted(answer)
 // Kein Puzzle soll schon nach einem Tausch gelöst sein.
 if(items.filter((v,i)=>v!==i).length<Math.ceil(size*.65))items.splice(0,size,...answer.slice(1),0)
 return {title:'Setze das Bild zusammen',items,answer,scene,variant:'scene-'+scene,cols:size===4?2:3,swaps:0}
}
function moneyTask(l){
 const cost=pick([[2,3,4],[4,5,6,7,8,9],[7,8,9,11,12,13,14,15,16,17]][l])
 // Erst eine genaue Zahlung erzeugen, dann zusätzliche Münzen einmischen.
 let left=cost,items=[]
 while(left>0){
  const options=(l===2?[5,2,1]:[2,1]).filter(v=>v<=left&&v!==cost)
  const coin=items.length>=2?options[0]:pick(options)
  items.push(coin);left-=coin
 }
 if(!items.includes(1))items.push(1)
 while(items.length<[4,6,8][l])items.push(pick((l?[1,2,5]:[1,2]).filter(v=>v!==cost)))
 return {title:'Bezahle genau den Preis.',product:pick(['🌷','🍎','🧸','🐥','🐟']),cost,cue:cost+' Franken',items:mix(items),wallet:true}
}
function canPay(items,total){
 const sums=new Set([0])
 for(const coin of items)for(const v of [...sums])if(v+coin<=total)sums.add(v+coin)
 return sums.has(total)
}
function oddArt(design,v,l){
 const navy='#244357',pink='#e84e5d',gold='#ffba27',aqua='#42c4cc'
 const eyes=dot(42,37,4,navy)+dot(57,37,4,navy)
 if(design==='bug'){
  const shell=l===0&&v?gold:pink
  return line('M34 23L24 9M66 23L76 9',navy,4)+dot(24,9,5,navy)+dot(76,9,5,navy)+oval(50,32,26,21,navy)+
   dot(40,26,5,milk)+dot(60,26,5,milk)+oval(50,62,36,32,navy)+oval(50,61,32,29,shell)+line('M50 33V90',navy,4)+
   dot(32,52,7,navy)+dot(68,52,7,navy)+dot(34,72,6,navy)+(v?'':dot(66,72,6,navy))+(l===2?dot(57,40,3,navy)+dot(43,40,3,navy):'')
 }
 if(design==='flower'){
  const n=v?[4,5,7][l]:[7,7,8][l]
  return repeat(n,i=>group(50,50,1,oval(0,-28,13,21,v&&!l?'#8867c8':'#e86b87'),360*i/n))+
   dot(50,50,21,'#f49a1c')+dot(50,49,19,'#ffe36e')+group(0,8,1,eyes)+line('M43 55Q50 62 57 55',navy,3)
 }
 if(design==='fish'){
  return shape('M68 50L94 22V79Z',v&&!l?pink:gold,navy,3)+oval(43,50,38,27,navy)+oval(43,50,35,24,aqua)+
   dot(25,45,9,milk)+dot(23,45,5,navy)+line('M13 58Q21 65 29 59',navy,3)+
   repeat((l===2?3:1)+v,i=>line('M'+(41+8*i)+' 34q-6 15 0 31',milk,l===2?4:6))
 }
 return group(0,3,1,botPic())+(v?(l===2?box(41,75,18,6,navy,3):dot(66,51,11,l===0?pink:navy)+line('M59 51H73',milk,5)):l===2?dot(50,12,10,gold)+dot(50,12,4,navy):'')
}
function partIndex(piece){
 const idx=robotParts.indexOf(piece)
 return idx>=0?idx:({Schuhe:0,Motor:2,Helm:3})[piece]
}
function partArt(i,k){
 const col=['#50d3c6','#ff9750','#9ca2fc'][k],edge='#224154',accent=['#ffb424','#66ccff','#ffd670'][k]
 if(i===0)return repeat(2,j=>group(j*52+4,0,1,box(0,0,41,22,edge,8)+box(3,3,35,13,col,6)+line(k===1?'M8 9H30':k===2?'M11 7V13M19 7V13M27 7V13':'M8 8H17',milk,3)))
 if(i===1)return repeat(2,j=>group(13+51*j,0,1,box(0,0,23,34,edge,4)+box(4,0,15,31,'#84a9b7',3)+repeat(3,m=>box(1,5+9*m,21,4,'#37516c',2))))
 if(i===2)return box(2,7,96,30,edge,9)+box(5,10,90,21,col,6)+box(14,0,72,51,edge,10)+box(18,3,64,43,col,9)+
  box(28,8,44,33,edge,8)+(k===0?group(35,9,.31,starPic):k===1?dot(50,24,11,accent)+dot(50,24,5,edge):shape('M51 10L39 26H49L46 39L63 21H53L58 10Z',accent))
 return line('M50 19V6',edge,5)+dot(50,7,6,accent)+box(3,24,94,25,edge,8)+box(10,13,80,50,edge,13)+
  box(14,17,72,42,col,11)+box(20,22,60,29,edge,9)+
  (k===0?dot(36,35,6,accent)+dot(64,35,6,accent):k===1?box(29,29,42,13,accent,6)+dot(49,35,5,edge):
   line('M28 37L35 31L42 37M59 37L66 31L73 37',accent,4))
}
function robotAssembly(n,k){
 return oval(65,185,55,6,'#19344340')+[0,1,2,3].map(i=>
  '<g opacity="'+(n>i?1:.14)+'">'+group(15,[162,131,82,21][i],1,partArt(i,k))+'</g>').join('')
}
function workScene(){
 const k=g.style,n=g.used.length
 return `<div class="workBench"><div class="workPlan"><strong>Bauplan</strong>${svg(robotAssembly(4,k),'0 0 130 195')}</div>
 <div class="workBuild">${svg(robotAssembly(n,k),'0 0 130 195')}<div class="workShelf"></div></div></div>`
}
function launchScene(){
 const n=g.used.length,count=g.answer.length-1,destination=g.variant.split('-').at(-1)
 const planet=dot(289,34,23,destination==='Mars'?'#f68258':destination==='Saturn'?'#ffa95d':'#ffe6ac')+
  (destination==='Saturn'?line('M271 33C206 40 363 41 309 32','#fff1b1',4):dot(282,25,6,'#85453955')+dot(297,38,8,'#85453955'))
 const space=box(0,0,360,180,'#222a58',16)+repeat(48,j=>dot(10+j*43%333,9+j*j*17%145,j%3*.55+.7,milk))+planet+
  oval(181,253,279,112,'#5b8aab')+oval(196,277,269,133,'#427e79')+
  box(114,146,132,18,'#334052',6)+repeat(6,i=>box(122+i*20,151,12,6,'#ffd667',1))+
  '<g class="rocketBody">'+group(180,90,1.17,group(-49,-51,1,pairIllustration('rocket')),-34)+'</g>'
 return '<div class="launchPad">'+svg(space,'0 0 360 180')+'<b>'+ (n>=count?'Start!':count-n)+'</b></div>'+
  '<div class="launchFuel">'+repeat(count,i=>'<i class="'+(i<n?'full':'')+'"></i>')+'</div>'
}
function produce(v){
 if(v==='🍓')return svg(pairIllustration('berry'))
 if(v==='🍌')return svg(shape('M76 14Q75 75 13 57L8 66Q32 102 73 76Q97 59 85 16Z','#ffda39','#b86c25',4)+line('M79 17L83 8','#794126',7)+line('M31 70Q63 81 78 46','#fff39a',5))
 if(v==='🍇')return svg(shape('M49 28Q30 24 31 6Q49 7 51 22Q54 2 75 8L61 27Z','#528d40')+repeat(4,row=>repeat(4-row,j=>dot(19+row*10+j*20,33+row*16,12,'#52316f')+dot(18+row*10+j*20,32+row*16,10,'#8c61ad')+dot(15+row*10+j*20,29+row*16,3,'#d9b9ed'))))
 return token(v)
}
const produceNames={'🍏':'Grüner Apfel','🍎':'Apfel','🍌':'Banane','🍇':'Trauben','🍋':'Zitrone','🍓':'Erdbeere','🥖':'Brot','🥛':'Milch','🧀':'Käse','🥕':'Karotte','🧅':'Zwiebel','🥦':'Brokkoli'}
function stationContent(){
 if(id==='build')return workScene()
 if(id==='launch')return launchScene()
 if(id==='shop'){
  return '<div class="shopOrder"><div><strong>Einkaufsliste</strong><div class="foodList">'+g.answer.map(v=>'<span class="'+(g.used.includes(v)?'packed':'')+'">'+produce(v)+'</span>').join('')+
   '</div></div><div class="marketBag"><div>'+g.used.map(x=>'<span>'+produce(x)+'</span>').join('')+'</div><strong>'+g.used.length+' / '+g.answer.length+'</strong></div></div>'
 }
 if(id==='numbers')return '<div class="stepsUp">'+g.answer.map((v,i)=>'<span class="'+(i<g.used.length?'taken':i===g.used.length?'nextNum':'')+'" style="--step:'+i+'">'+(i<g.used.length?v:i===g.used.length?'?':'')+'</span>').join('')+'</div>'
 const line=g.answer.map(v=>'<span>'+produce(v)+'</span>').join('')
 return '<div class="chain"><div>'+line+'</div><div>'+line+'</div><div>'+g.answer.map((v,i)=>'<span class="'+(i===g.used.length?'nextNum':'')+'">'+(i<g.used.length?produce(v):i===g.used.length?'?':'')+'</span>').join('')+'</div></div>'
}
function activityBoard(k,round){
 return round.station||k==='shop'
}
function stationPiece(x,i){
 if(id==='build'){
  const index=partIndex(x),color=(g.style+Number(!g.answer.includes(x)))%3
  return [svg(partArt(index,color),'0 -2 100 '+[26,39,56,68][index]),['Füsse','Beine','Bauch','Kopf'][index]]
 }
 if(id==='launch')return x==='🚀'?[svg(pairIllustration('rocket'))+'Start','Rakete starten']:[x,x]
 if(id==='odd')return [svg(oddArt(g.design,x,g.l)),'Bild '+(i+1)]
 if(id==='numbers')return [x,x]
 return [produce(x),produceNames[x]||x]
}
function updateActivity(){
 if(id!=='odd')$('#stage').innerHTML=stationContent()
}
function drawActivity(){
 const odd=id==='odd'
 const help={build:'Vergleiche mit dem Bauplan. Beginne bei den Füssen.',launch:'Zähle bis 1. Dann darf die Rakete starten!',shop:'Ziehe die Dinge von der Liste in die Tasche oder tippe sie an.',numbers:'Beginne mit der kleinsten Zahl.',pattern:'Lege die dritte Reihe wie die beiden darüber.'}
 $('#board').innerHTML=(odd?'':'<div id="stage" class="stage-'+id+'"></div><p class="stationHelp">'+help[id]+'</p>')+
  '<div class="pieceTray tray-'+id+'" style="--count:'+(g.items.length===12?4:3)+'">'+g.items.map((v,i)=>{
   const [piece,label]=stationPiece(v,i)
   return btn(piece,'answer('+i+')','option piece',label)
  }).join('')+'</div>'
 updateActivity()
 document.querySelectorAll('.pieceTray .option').forEach((b,i)=>{
  b.disabled=g.selected.includes(i)
  if(!odd)handleDrag(b,$('#stage'),()=>answer(i))
 })
}

function sumCoins(list){return list.reduce((sum,v)=>sum+v,0)}
function walletState(round){
 const left=round.cost-sumCoins(round.used)
 const coins=round.items.filter((_,i)=>!round.selected.includes(i))
 return {left,possible:!round.wallet||canPay(coins,left)}
}
function drawShop(){
 $('#board').innerHTML='<div class="kiosk"><div class="priceTag">'+token(g.product)+'<strong>'+g.cost+' Fr.</strong></div>'+
  '<div class="cashDesk"><div class="purse"></div><div class="balance" role="status"></div></div></div>'+
  '<p class="stationHelp">Lege das Geld auf die Theke. Tippe eine Münze an, um sie zurückzunehmen.</p>'+
  '<div class="options money">'+g.items.map((v,i)=>btn(svg(coin(v)),'pay('+i+')','option',v+' Franken')).join('')+'</div>'+
  '<div class="cashUndo">'+btn('↶ Zurück','removeCoin(g.used.length-1)')+btn('Neu legen','resetPurse()')+'</div>'
 document.querySelectorAll('.money .option').forEach((node,i)=>handleDrag(node,$('.purse'),()=>pay(i)))
 refreshPurse()
}
function refreshPurse(){
 const state=walletState(g)
 document.querySelectorAll('.money .option').forEach((b,i)=>b.disabled=g.selected.includes(i))
 document.querySelectorAll('.cashUndo button').forEach(b=>b.disabled=!g.used.length)
 $('.purse').innerHTML=g.used.length?g.used.map((v,i)=>btn(svg(coin(v)),'removeCoin('+i+')','placedCoin',v+' Franken zurücknehmen')).join(''):'<span>Hier bezahlen</span>'
 $('.balance').innerHTML='<b>'+sumCoins(g.used)+' Fr.</b><span>'+(!state.left?'Genau!':state.possible?'Noch '+state.left+' Fr.':'Wechsle eine Münze.')+'</span>'
 $('#hint').textContent=state.possible?'':'So geht es nicht genau auf. Nimm eine Münze zurück.'
}
function resetPurse(){if(g.done)return;g.used=[];g.selected=[];refreshPurse()}
function removeCoin(i){
 if(g.done||i<0||i>=g.used.length)return
 g.used.splice(i,1);g.selected.splice(i,1)
 refreshPurse();tone(480,.13)
}
function pay(i){
 if(g.done||g.selected.includes(i)||!g.items[i])return
 const value=g.items[i],sum=sumCoins(g.used)+value
 if(sum>g.cost)return retry()
 g.used.push(value);if(g.wallet)g.selected.push(i)
 refreshPurse();tone(760+value*42)
 if(sum===g.cost)win()
}
// Alle vier neuen Puzzlebilder sind aus einem einzigen Koordinatensystem geschnitten.
function pictureArt(scene){
 const bg=c=>box(0,0,300,300,c)
 if(scene==='space')return bg('#242855')+
  repeat(53,i=>dot(6+i*137%290,8+i*i*11%275,1.5+i%3*.8,i%2?'#e9ddfd':'#ffdb78'))+
  group(61,57,1,dot(0,0,32,'#efa159')+line('M-26-8C-110 17 107 17 30-9','#ffd69b',9),-28)+
  group(209,6,.7,starPic)+dot(263,224,62,'#9f81dc')+dot(248,201,16,'#8262c4')+dot(273,244,11,'#8262c4')+
  dot(72,343,108,'#3dadce')+oval(89,269,45,17,'#a2cf64')+group(45,31,2.13,pairIllustration('rocket'))
 if(scene==='sea')return bg('#55ccda')+shape('M0 63Q66 24 153 67T300 49V300H0Z','#219abc')+
  shape('M0 167Q83 146 188 193T300 170V300H0Z','#1d79a5')+
  repeat(14,i=>dot(16+i*73%276,24+i*i*7%175,4+i%3*3,'#bdf6f588'))+
  group(126,-13,1.38,pairIllustration('whale'))+group(5,28,1.24,fishPic.replace('#41bbcf','#ff9a35'))+
  group(92,115,1.19,fishPic.replace('#41bbcf','#f9de4d'))+oval(156,307,240,66,'#ffdb8b')+
  repeat(6,i=>group(18+i*51,273,1,line('M0 0Q15-36 2-64M7-24L25-44M7-40L-8-48',i%2?'#ff8c70':'#4bb981',10)))+
  group(200,195,.97,starPic)
 const lake=scene==='lake'
 return bg(lake?'#70d7f4':'#ffcb89')+dot(210,60,39,'#fff6ab')+use('whitecloud',42,74,.54)+use('whitecloud',272,91,.32)+
  shape('M0 156L63 49L124 121L163 83L257 145L300 97V219H0Z',lake?'#658db4':'#836585')+
  shape('M36 95L63 49L93 84L73 80L66 94L53 81Z M144 101L163 83L192 102L162 98L153 108Z','#fffce8')+
  shape('M0 153Q112 108 208 163T300 149V300H0Z','#65ac61')+
  use('pine',20,201,.57)+use('spruce',272,209,.68)+
  (lake?box(0,190,300,110,'#219ec1')+repeat(12,i=>box(i*113%290,205+i*17%92,33,4,'#75d7dc',2))+
   group(64,92,1.7,pairIllustration('boot'))+group(4,206,.85,duckPic)+group(227,235,.57,duckPic):
   oval(142,302,283,117,'#b3cf55')+group(119,168,1.27,cottage())+use('pine',226,216,.67)+
   group(134,163,1.25,pairIllustration('hare'))+use('mushroom',53,278,1.25)+use('daisy',268,273,1.1))
}
function puzzlePiece(art,v){
 if(!g.scene)return ''
 const w=300/g.cols,h=300/g.rows
 return svg(art,[v%g.cols*w,Math.floor(v/g.cols)*h,w,h].join(' '),'slice')
}
function puzzle(finished=false){
 g.cols??=g.items.length===9?3:2
 g.rows=g.items.length/g.cols
 if(!finished&&g.items.every((x,i)=>x===i))g.items.reverse()
 const art=pictureArt(g.scene)
 $('#board').innerHTML='<div class="puzzleBench"><div class="puzzle" style="--cols:'+g.cols+';--rows:'+g.rows+'">'+g.items.map((v,i)=>{
  const style=g.scene?'':'background-size:'+g.cols*100+'% '+g.rows*100+'%;background-position:'+v%g.cols*100/(g.cols-1)+'% '+Math.floor(v/g.cols)*100/(g.rows-1)+'%'
  return `<button type="button" data-tile="${i}" style="${style}" onclick="swap(${i})" aria-label="Bildteil ${i+1}" aria-pressed="${g.first===i}" class="puzzleTile ${g.scene?'drawn':'legacy'} ${g.first===i?'picked':''} ${i===v?'fits':''}">${puzzlePiece(art,v)}</button>`
 }).join('')+'</div><div class="puzzleRef"><div>'+(g.scene?svg(art,'0 0 300 300','modelPicture'):artFile('fox'))+'</div><strong>'+g.items.filter((v,i)=>v===i).length+' / '+g.items.length+' richtig</strong></div></div><p class="stationHelp">Tausche zwei Teile durch Ziehen oder Antippen.</p>'
 document.querySelectorAll('.puzzleTile').forEach((b,i)=>handleDrag(b,$('.puzzle'),ev=>{
  const target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-tile]')
  if(target&&+target.dataset.tile!==i){g.first=i;swap(+target.dataset.tile)}
 }))
}
function swap(i){
 if(g.done||i<0||i>=g.items.length)return
 const j=g.first
 if(j===undefined||i===j){
  g.first=j===undefined?i:undefined
  const b=document.querySelectorAll('.puzzleTile')[i]
  b.classList.toggle('picked',g.first===i);b.setAttribute('aria-pressed',String(g.first===i));tone(470,.09);return
 }
 ;[g.items[i],g.items[j]]=[g.items[j],g.items[i]]
 g.first=undefined;g.swaps=(g.swaps||0)+1;tone(g.items[i]===i||g.items[j]===j?768:515)
 const finished=g.items.every((v,k)=>v===k)
 renderPuzzleSwap(finished,i)
 if(finished)win()
}
function renderPuzzleSwap(finished,i){
 const focus=document.activeElement?.hasAttribute('data-tile')
 puzzle(finished)
 if(focus&&!finished)document.querySelectorAll('.puzzleTile')[i].focus({preventScroll:true})
}
