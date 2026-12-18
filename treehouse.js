// [Mitte, Standhöhe, Grösse] in der Zeichnung des Zimmers.
// Das untere Ende der meisten Motive liegt bei etwa 95 von 100 Einheiten.
const spots={
 bloom:[135,234,129],plant:[259,234,114],globe:[195,400,101],teddy:[275,400,100],
 lamp:[696,183,100],balloon:[992,220,142],chest:[175,562,203],scooter:[938,564,192],
 bow:[764,354,78],topper:[841,354,76],crown:[918,354,74],ranger:[995,354,79]
}
function frameArt(kid){
 const border=line('M769 92L837 53L904 92','#68351f',5)+dot(837,53,7,'#713626')+dot(836,51,4,'#fdd08a')+
  box(745,88,188,150,'#67351d4d',8)+box(743,81,188,150,'#693420',7)+box(747,85,180,142,'url(#boardEdge)',4)+
  box(753,91,168,130,'#954a25',2)+box(758,96,158,120,'#fff4cc',1)
 const view=kid.art?'<image href="'+kid.art+'" x="761" y="98" width="152" height="116"/>':
  group(763,101,1,box(0,0,148,110,'url(#blueDay)')+dot(42,32,18,'#fff299')+
   shape('M0 81L48 42L68 56L99 16L148 77V109H0Z','#5284a5')+shape('M80 40L99 16L118 40L102 32L98 37L92 31Z',milk)+
   shape('M0 63Q50 96 148 65V110H0Z','#71ab5b')+
   shape('M0 98Q46 72 148 87V110H0Z','#afcc52')+group(68,83,.45,cottage())+use('pine',23,98,.4)+use('pine',120,95,.32)+use('pine',104,99,.22))
 return border+view
}
function visiblePrizes(kid){
 return learning.prizes.filter(item=>item.hat?learning.unlocked(kid,item)&&!learning.placed(kid,item):learning.placed(kid,item))
}
// Eigene Möbel mit einer Standlinie bei y = 140. Die Szene benutzt dieselben Masse wie die Griffbereiche.
const furnishings=[
 ['bed','Bett',158,614,257],['sofa','Sofa',877,601,262],
 ['shelf','Bücherregal',352,521,157],['tank','Aquarium',704,470,152],['box','Spielzeugkiste',655,614,151]
].map(([id,name,x,y,w])=>({id,name,x,y,w,home:true}))
function furnishingArt(id){
 const edge='#623922',wood='#bb7239',lit='#ffd994',cream='#fff6d7'
 const feet=box(14,118,17,22,edge,5)+box(169,118,17,22,edge,5)
 const rail=(x,y,w,h,c=wood)=>box(x,y,w,h,edge,6)+box(x+3,y+3,w-6,h-7,c,4)+box(x+6,y+3,w-12,3,lit,2)
 const book=(x,y,w,h,c)=>box(x,y-h,w,h,c,3)+box(x+2,y-h+6,w-4,4,cream,1)+box(x+2,y-9,w-4,4,lit,1)
 if(id==='bed')return feet+rail(4,24,24,106)+rail(7,73,187,55)+box(17,56,173,41,'#dfb588',14)+
  box(17,53,169,35,cream,13)+group(16,49,1,box(0,0,59,29,'#d2e0e5',12)+box(0,0,55,24,'#fffefa',10),-10)+
  box(61,47,128,63,'#2a668f',12)+box(64,46,121,54,'#529ed1',12)+
  repeat(4,i=>group(81+i*24,57+i%2*11,.19,starPic))+box(56,45,21,61,'#a8e6ec',6)+rail(170,37,25,95)
 if(id==='sofa')return feet+box(12,24,176,99,'#84352d',25)+
  repeat(2,i=>box(16+i*85,23,83,68,'#d76342',19)+box(20+i*85,21,76,60,'#f58c63',18)+dot(57+i*85,47,5,'#c3563c'))+
  group(33,47,1,box(0,0,43,40,'#15867a',9)+line('M13 20L22 11L31 20L22 29Z','#b0ebbb',4),-13)+
  box(7,85,186,45,'#ab432e',13)+repeat(2,i=>box(21+79*i,82,78,29,'#f79062',10)+box(23+79*i,83,74,8,'#ffb47d',5))+
  repeat(2,i=>box(2+163*i,66,33,62,'#9d3c33',14)+box(3+163*i,62,32,62,'#e65b43',14)+box(7+163*i,64,24,16,'#ff9c77',10))
 if(id==='shelf')return rail(9,7,182,133)+box(21,17,158,109,'#703725',3)+
  repeat(2,j=>repeat(8,i=>book(25+18*i,64+58*j,16,33+(i*7+j*5)%15,['#62b299','#e36840','#e6ad3e','#5986bb','#9174b7'][(i+2*j)%5])))+
  rail(13,65,174,10)+rail(3,1,194,17)+rail(7,122,186,16)
 if(id==='tank')return rail(6,12,188,124,'#357787')+box(14,21,172,95,'#61cde2',8)+box(14,21,172,14,'#a8f3e8',4)+
  repeat(5,i=>group(25+i*36,109,1,line('M0 0Q-8-19 0-34M0-13L11-27','#279675',6)))+oval(99,110,86,9,'#ebc374')+
  repeat(8,i=>dot(35+i*17,95-i*23%60,i%4+2,'#fff9'))+
  '<g class="fish">'+group(45,36,.59,fishPic.replace('#41bbcf','#ff9549'))+group(112,41,.42,fishPic.replace('#41bbcf','#ffe05b'))+'</g>'+
  rail(1,6,198,19,'#205470')+rail(1,115,198,25,'#205470')
 return feet+group(104,14,.65,starPic)+group(37,8,.89,use('toy-teddy'))+dot(141,52,29,'#e05254')+
  line('M120 35Q140 64 167 53','#ffdb94',8)+rail(10,63,180,66,'#168b92')+rail(3,54,194,23,'#35c1ba')+
  box(63,84,74,32,cream,10)+group(86,85,.28,starPic)
}
function bounds(kid,item){
 const defaults=item.id==='chest'&&kid.furniture?.includes('bed')?[362,631,147]:
  item.id==='scooter'&&kid.furniture?.includes('sofa')?[1014,555,153]:spots[item.id]
 const [cx,base,width]=item.home?[item.x,item.y,item.w]:defaults
 const w=width,h=item.home?w*.7:w
 const loc=kid.layout?.[item.id]||[cx,base]
 return {x:Math.max(w/2,Math.min(1100-w/2,loc[0])),y:Math.max(h,Math.min(646,loc[1])),w,h}
}
const positionOf=({x,y,w,h})=>'translate('+(x-w/2)+' '+(y-h)+') scale('+(w/100)+')'
function pieces(kid){
 const decorations=visiblePrizes(kid)
 return [...decorations.filter(t=>t.hat),...furnishings.filter(t=>kid.furniture?.includes(t.id)),...decorations.filter(t=>!t.hat)]
  .sort((a,b)=>Number(a.id===kid.front)-Number(b.id===kid.front))
}
function furniture(item,kid){
 const {id}=item,H=item.home?70:100
 let picture=item.home?group(0,0,.5,furnishingArt(id)):group(0,5,1,use('toy-'+id))
 let detail=item.hat?'':oval(50,H,42,4,'#5b2a2270')
 if(id==='lamp'){
  detail=line('M50 -655V11','#503427',4)
  if(kid.light===false)picture+=shape('M24 41H76L68 84H32Z','#3f566c')+line('M32 48L36 67','#adcede',3)
  else detail+=dot(50,60,143,'url(#bulb)')
 }
 if(id==='globe'&&kid.turn)picture+='<g transform="translate(45 44) rotate('+kid.turn*65+')"><g class="earth">'+use('earth',-45,-39)+'</g></g>'
 if(id==='balloon')detail=line('M45 99Q38 115 50 122T48 146','#84351e',2)+line('M49 136q12-11 12-2q0 6-12 2q-9-9-10-2q0 7 10 2','#cc382b',3)
 if(id==='chest'&&kid.chestOpen)picture=box(5,8,90,53,'#632b26',9)+box(11,14,78,41,'#9e4f2b',5)+box(15,18,70,34,'#502229',3)+
  repeat(13,i=>dot(15+(i*29)%70,52-(i*7)%14,7,i%2?'#ffcf37':'#fff2ae'))+
  group(28,10,.44,starPic)+box(5,57,90,42,'#652e23',5)+box(9,60,82,35,'url(#chestBoards)',4)+
  repeat(2,i=>box(15+i*63,60,7,35,'url(#brass)',2))+box(41,60,18,19,'url(#brass)',4)+dot(50,68,4,ink)
 return `<g class="furniture ${id}" transform="${positionOf(bounds(kid,item))}">${detail}<g class="object">${picture}</g></g>`
}
function treeScene(kid){
 return use('interior')+frameArt(kid)+group(357,253,.88,companionArt(kid.pet,kid.hat))+
  pieces(kid).map(item=>furniture(item,kid)).join('')
}
function hitArea(x,y,width,height,label,action,move=''){
 return `<button type="button" class="touchSpot" ${move?'data-move="'+move+'"':''} style="left:${x/11}%;top:${y/6.5}%;width:${width/11}%;height:${height/6.5}%" aria-label="${label}" title="${label}" onclick="${action}"></button>`
}
function cabinContents(kid,preview=false){
 const scene=svg(treeScene(kid),'0 0 1100 650','roomScene')
 if(preview)return scene
 const hooks=pieces(kid).map(item=>{
  const {x,y,w,h}=bounds(kid,item)
  const label={lamp:kid.light===false?'einschalten':'ausschalten',chest:kid.chestOpen?'schliessen':'öffnen',globe:'drehen'}[item.id]
  return hitArea(x-w/2,y-h,w,h,item.name+(item.hat?' aufsetzen':' verschieben'+(label?' oder '+label:'')),
   "useItem('"+item.id+"')",item.hat?'':item.id)
 }).join('')
 const worn=learning.prizes.find(v=>v.hat&&v.key===kid.hat)
 return scene+(kid.art?hitArea(743,81,188,150,'Mein Bild vergrössern','showPainting()'):'')+
  (worn?hitArea(403,184,245,264,worn.name+' abnehmen',"equip('"+worn.id+"')"):'')+hooks
}
function useItem(id){
 const item=pieces(p).find(t=>t.id===id)
 if(!item)return
 if(item.hat)return equip(id)
 if(id==='lamp')p.light=p.light===false
 else if(id==='chest')p.chestOpen=!p.chestOpen
 else if(id==='globe')p.turn=(p.turn||0)%72+1
 else{
  const b=$('[data-move="'+id+'"]')
  b.classList.toggle('gripped');b.focus({preventScroll:true})
  $('#cabinetStatus').textContent=item.name+' mit Finger oder Pfeiltasten verschieben'
  tone(460,.1);return
 }
 save();updateCabin()
 const target=$('.hut.live .'+id+' .object')
 if(id==='globe'){
  const ball=target.querySelector('.earth')
  if(!reduced())ball.animate?.([{transform:'rotate(-65deg)'},{transform:'rotate(360deg)'}],{duration:1000,easing:'ease-out'})
 }
 tone(id==='lamp'?562:705,.2)
 if(id==='chest'&&p.chestOpen)[786,990,1174].forEach((f,i)=>tone(f,.26,.1+i*.1))
 $('[data-move="'+id+'"]').focus({preventScroll:true})
}
function enableMoving(hut){
 const active=pieces(p)
 for(const b of hut.querySelectorAll('[data-move]')){
  const item=active.find(t=>t.id===b.dataset.move)
  const node=hut.querySelector('.furniture.'+item.id)
  let from,next,drag=false
  const place=(x,y)=>{
   const {w,h}=bounds(p,item)
   next={x:Math.max(w/2,Math.min(1100-w/2,Math.round(x))),y:Math.max(h,Math.min(646,Math.round(y))),w,h}
   node.setAttribute('transform',positionOf(next))
   b.style.left=(next.x-w/2)/11+'%';b.style.top=(next.y-h)/6.5+'%'
  }
  function commit(){
   p.layout??={};p.layout[item.id]=[next.x,next.y];p.front=item.id
   hut.appendChild(b);save()
  }
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   b.setPointerCapture(e.pointerId)
   from={...bounds(p,item),u:e.clientX,v:e.clientY};drag=false
  }
  b.onpointermove=e=>{
   if(!from||!b.hasPointerCapture(e.pointerId))return
   const dx=e.clientX-from.u,dy=e.clientY-from.v
   if(!drag&&Math.hypot(dx,dy)<5)return
   if(!drag){node.parentNode.appendChild(node);b.classList.add('gripped');drag=true}
   place(from.x+dx*1100/hut.clientWidth,from.y+dy*650/hut.clientHeight)
  }
  b.onpointerup=e=>{
   if(!from||!e.isPrimary)return
   from=null
   if(!drag)return
   const stop=e=>{e.preventDefault();e.stopImmediatePropagation()}
   b.addEventListener('click',stop,{capture:true,once:true})
   setTimeout(()=>b.removeEventListener('click',stop,true),380)
   drag=false;b.classList.remove('gripped');commit();tone(485,.08)
  }
  b.onpointercancel=b.onlostpointercapture=()=>{
   if(from&&drag)place(from.x,from.y)
   from=null;drag=false;b.classList.remove('gripped')
  }
  b.onkeydown=e=>{
   const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
   if(!d)return
   e.preventDefault()
   const {x,y}=bounds(p,item),step=e.shiftKey?35:10
   node.parentNode.appendChild(node);place(x+d[0]*step,y+d[1]*step);commit()
   b.focus({preventScroll:true})
  }
 }
}
const toyIcon=item=>svg(use('toy-'+item.id),'0 0 100 100','toyIcon')
function prizeNotice(item){
 return btn(toyIcon(item)+'<span>Neu im Baumhaus · '+item.name+'</span>'+arrow,'room()','prizeNotice')
}
function cabinetItem(item){
 const owned=learning.unlocked(p,item),active=learning.placed(p,item)
 const status=!owned?'Vorschau ab '+item.stars+' Sternen':active?(item.hat?'abnehmen':'wegräumen'):(item.hat?'aufsetzen':'aufstellen')
 const label=item.name+' · '+status
 const short={bloom:'Blume',plant:'Pflanze',chest:'Truhe'}[item.id]
 const name=short?'<span class="longName">'+item.name+'</span><span class="shortName">'+short+'</span>':'<span>'+item.name+'</span>'
 const cost='<span class="price">'+lock+item.stars+star()+'</span>'
 return `<button type="button" class="treasure ${owned?'owned':'locked'}" data-toy="${item.id}" title="${label}" aria-label="${label}" ${owned?'aria-pressed="'+active+'"':'aria-haspopup="dialog"'} onclick="equip('${item.id}')">
  ${toyIcon(item)}${owned?name:cost}${active?'<b class="inUse">'+tick()+'</b>':''}</button>`
}
function previewPrize(item){
 const preview={...p,decor:[...(p.decor||[])]}
 if(item.hat)preview.hat=item.key
 else preview.decor.push(item.key)
 const missing=item.stars-p.stars
 pop(item.name,'<div class="hut preview">'+cabinContents(preview,true)+'</div><h3>Noch '+missing+' '+(missing===1?'Stern':'Sterne')+' '+star()+'</h3>'+
   '<progress class="starMeter" max="'+item.stars+'" value="'+p.stars+'"></progress>'+
   btn('Zurück','modal.close()')+btn('Zur Karte','mapView()','primary'))
}
function updateCabin(){
 const target=$('.hut.live')
 target.innerHTML=cabinContents(p)
 enableMoving(target)
 document.querySelectorAll('[data-furnish]').forEach(b=>b.setAttribute('aria-pressed',String(!!p.furniture?.includes(b.dataset.furnish))))
 for(const [i,b] of document.querySelectorAll('.petChoice').entries())b.setAttribute('aria-pressed',String(p.pet===i))
 for(const item of learning.prizes){
  const tile=$('[data-toy="'+item.id+'"]')
  if(learning.unlocked(p,item)&&tile.getAttribute('aria-pressed')!==String(learning.placed(p,item)))tile.outerHTML=cabinetItem(item)
 }
}
function equip(id){
 const item=learning.prizes.find(v=>v.id===id)
 if(!item)return
 if(!learning.equip(p,item))return previewPrize(item)
 if(!item.hat&&learning.placed(p,item))p.front=item.id
 save();updateCabin()
 const active=learning.placed(p,item)
 const target=$('[data-toy="'+id+'"]')
 target.focus({preventScroll:true})
 const anim=active?(item.hat?$('.roomScene .nod'):$('.roomScene .'+item.id)):null
 if(anim&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)anim.animate?.([{opacity:.1},{opacity:1}],{duration:230})
 tone(active?675:450,.14);if(active)tone(850,.16,.095)
 $('#cabinetStatus').textContent=item.name+(active?(item.hat?' aufgesetzt':' aufgestellt'):(item.hat?' abgenommen':' weggeräumt'))
}
function chooseCompanion(i){
 p.pet=i;save();updateCabin();tone(420+60*i)
}
function furnish(id){
 p.furniture??=[]
 const add=!p.furniture.includes(id)
 p.furniture=add?[...p.furniture,id]:p.furniture.filter(key=>key!==id)
 if(add)p.front=id
 save();updateCabin();tone(add?613:395)
}
function resetLayout(){
 p.layout={};delete p.front
 save();updateCabin();tone(640)
}
function setTheme(i){
 p.theme=i
 $('#interior').innerHTML=cabinInterior(i)
 document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.theme===i)))
 save();updateCabin();tone(518+55*i)
}
function cabinetPage(i){
 document.querySelectorAll('.cabinetPane').forEach((section,j)=>section.hidden=j!==i)
 document.querySelectorAll('.roomTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function room(){
 const next=learning.nextPrize(p),left=next?next.stars-p.stars:0
 const goal=next?toyIcon(next)+'<div>Noch '+left+' '+(left===1?'Stern':'Sterne')+'<progress class="starMeter" max="'+next.stars+'" value="'+p.stars+'"></progress></div>':
  star()+'Alles freigeschaltet!'
 const options=animals.map((a,i)=>btn(companion(i),'chooseCompanion('+i+')','petChoice',hats[i])).join('')
 const memory=p.disabled.includes(5)?'':btn(svg(pairBadge(true),'-4 -4 112 112')+'<span>Tier-Memory</span>'+(p.stars<5?lock+'5 '+star():arrow),'bonus()','memoryLink')
 show('room',`<h1>Mein Baumhaus</h1>
 <svg width="0" height="0" class="defs" aria-hidden="true"><defs><g id="interior">${cabinInterior(p.theme)}</g></defs></svg>
 <div class="lodge">
  <section class="interior" aria-label="Mein Zimmer">
   <div class="hut live"></div>
   <p class="roomTip">Ziehe Möbel und Schmuck an ihren Platz. Tippe auf Laterne, Globus oder Truhe!</p>
   <div class="pals" role="group" aria-label="Begleiter wählen">${options}</div>
  </section>
  <section class="cabinet">
   <div class="roomTabs" role="group" aria-label="Baumhaus gestalten">
    ${['Schmuck & Hüte','Möbel','Design'].map((name,i)=>`<button type="button" aria-pressed="${!i}" onclick="cabinetPage(${i})">${name}</button>`).join('')}
   </div>
   <div class="cabinetPane">
    <div class="treasures">${learning.prizes.map(cabinetItem).join('')}</div>
    <div class="prizeGoal">${goal}</div>
   </div>
   <div class="cabinetPane" hidden>
    <h2>Einrichten</h2><div class="seatGrid">${furnishings.map(item=>`<button type="button" class="treasure owned" data-furnish="${item.id}" onclick="furnish('${item.id}')">${svg(furnishingArt(item.id),'0 0 200 144','toyIcon')}<span>${item.name}</span></button>`).join('')}
    ${btn('↺ Plätze zurücksetzen','resetLayout()','resetRoom')}</div>
    <p>Tippe auf eine Karte zum Aufstellen oder Wegräumen.</p>
   </div>
   <div class="cabinetPane" hidden>
    <h2>Mein Lieblingsort</h2><div class="themeGrid">${roomStyles.map(([name,wood],i)=>`<button type="button" data-theme="${i}" aria-pressed="${i===(p.theme||0)}" onclick="setTheme(${i})">
     <span style="background:linear-gradient(${wood.join(',')})">${svg(viewOutside(i)||box(360,59,316,315,'#a6e4fc')+dot(567,142,41,'#fff393')+use('pine',483,335,1.28)+use('pine',576,361,.93),'365 64 298 298')}</span>${name}</button>`).join('')}</div>
   </div>
   <span class="cabinetStatus" id="cabinetStatus" role="status"></span>
  </section>
  <div class="roomActions">${btn(dressed(p)+'Umziehen','wardrobe()','wardrobe')}${memory}</div>
 </div>`)
 updateCabin()
 say('room')
}
