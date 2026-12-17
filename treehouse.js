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
function furniture(item){
 const [x,y,size]=spots[item.id]
 const picture=use('toy-'+item.id,x-size/2,y-.95*size,size/100)
 let detail=''
 if(item.id==='lamp')detail=line('M696 25V97','#593b27',5)+dot(696,124,105,'url(#bulb)')
 else if(item.id==='balloon')detail=line('M985 221Q960 225 992 247T996 307','#8b3427',3)+line('M993 297q17-14 18-3q0 10-18 3q-13-14-15-3q0 9 15 3','#e84e45',4)
 else if(!item.hat)detail=oval(x+2,y,size*.42,size*.054,'#5b2a2280')
 return '<g class="furniture '+item.id+'">'+detail+'<g class="object">'+picture+'</g></g>'
}
function treeScene(kid){
 const pet=companionArt(kid.pet,kid.hat)
 return use('interior')+frameArt(kid)+visiblePrizes(kid).map(furniture).join('')+
  group(357,253,.88,pet)
}
function hitArea(x,y,width,height,label,action){
 return `<button type="button" class="touchSpot" style="left:${x/11}%;top:${y/6.5}%;width:${width/11}%;height:${height/6.5}%" aria-label="${label}" title="${label}" onclick="${action}"></button>`
}
function cabinContents(kid,preview=false){
 const scene=svg(treeScene(kid),'0 0 1100 650','roomScene')
 if(preview)return scene
 const hooks=visiblePrizes(kid).map(item=>{
  const [x,y,size]=spots[item.id]
  return hitArea(x-size*.49,y-size*.95,size*.98,size,item.name+(item.hat?' aufsetzen':' wegräumen'),"equip('"+item.id+"')")
 }).join('')
 const worn=learning.prizes.find(v=>v.hat&&v.key===kid.hat)
 return scene+hooks+(kid.art?hitArea(743,81,188,150,'Mein Bild vergrössern','showPainting()'):'')+
  (worn?hitArea(403,184,245,264,worn.name+' abnehmen',"equip('"+worn.id+"')"):'')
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
function room(){
 const next=learning.nextPrize(p),left=next?next.stars-p.stars:0
 const goal=next?toyIcon(next)+'<div>Noch '+left+' '+(left===1?'Stern':'Sterne')+'<progress class="starMeter" max="'+next.stars+'" value="'+p.stars+'"></progress></div>':
  star()+'Alles freigeschaltet!'
 const options=animals.map((a,i)=>btn(companion(i),'chooseCompanion('+i+')','petChoice',hats[i])).join('')
 const memory=p.disabled.includes(5)?'':btn(svg(badge(5))+'<span>Tier-Memory</span>'+(p.stars<5?lock+'5 '+star():arrow),'bonus()','memoryLink')
 show('room',`<h1>Mein Baumhaus</h1>
 <svg width="0" height="0" class="defs" aria-hidden="true"><defs><g id="interior">${cabinInterior()}</g></defs></svg>
 <div class="lodge">
  <section class="interior" aria-label="Mein Zimmer">
   <div class="hut live"></div>
   <div class="pals" role="group" aria-label="Begleiter wählen">${options}</div>
  </section>
  <section class="cabinet">
   <h2>Schmuck und Hüte</h2>
   <div class="treasures">${learning.prizes.map(cabinetItem).join('')}</div>
   <div class="prizeGoal">${goal}</div>
   <span class="cabinetStatus" id="cabinetStatus" role="status"></span>
  </section>
  <div class="roomActions">${btn(dressed(p)+'Umziehen','wardrobe()','wardrobe')}${memory}</div>
 </div>`)
 updateCabin()
 say('room')
}
