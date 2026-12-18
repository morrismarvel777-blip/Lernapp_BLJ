document.querySelector('#land').innerHTML=definitions()+artFile("valley","valley")+landLife()
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog')
const animals=['🦊','🐱','🐶','🐼','🐲'],avatars=['👧','👦','👩🏽‍🦱','🧒🏿','👱‍♀️','🧑🏻','👧🏽','👦🏾']
const profile=(name,age,avatar)=>({name,age,avatar,pet:0,stars:0,stats:{},disabled:[],sound:true,music:true,voice:true,narrator:'fips',tempo:'normal',limit:0,seconds:0,decor:[],hat:'',keptPrizes:[]})
const key='lernland-v1'
// Nur das isolierte Vorschaufenster erhält eine eigene, flüchtige Spielsitzung.
const guestPreview=window.location?.href==='about:srcdoc'&&window.parent!==window&&document.querySelector('meta[name="lernland-gast"]')!==null
function loadGame(){
 if(guestPreview){
  const guest=profile('Gast',5,0)
  Object.assign(guest,{stars:50,furniture:['sofa','tank'],decor:['globe','lamp','chest']})
  return {kids:[guest],index:0,auth:{preview:true},fipsIntroduced:true}
 }
 try{return JSON.parse(localStorage.getItem(key))}catch{}
}
const loaded=loadGame()
let db=loaded||{kids:[],index:0},p=learning.prepare(db.kids[db.index]||profile('Profil',5,0)),world=-1,id='',g,screen,context
function save(){if(guestPreview)return;try{localStorage.setItem(key,JSON.stringify(db))}catch{if(!window.warned){window.warned=true;alert('Dieser Browser kann hier nicht speichern. Dein Spielstand bleibt nur bis zum Schliessen erhalten.')}}}
function tone(f=560,d=.14,delay=0){
 if(!p.sound||!window.AudioContext)return
 context??=new AudioContext()
 const o=context.createOscillator(),gain=context.createGain(),t=context.currentTime+delay
 o.frequency.value=f;o.connect(gain);gain.connect(context.destination);gain.gain.setValueAtTime(.09,t);gain.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)
}
const btn=(label,action,cls='',title='')=>`<button type="button" class="${cls}" onclick="${action}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${label}</button>`
const icon=d=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
const lock=icon('M7 10V7a5 5 0 0110 0v3 M5 10h14v11H5z M12 15v2'),back=icon('M20 12H4M11 5l-7 7 7 7'),arrow=icon('M4 12h16m-7-7 7 7-7 7')
function show(s,html){pencilStop();modal.close();cancelSpeech();screen=s;document.body.className=s;header();main.innerHTML=html;syncMusic();window.scrollTo(0,0)}
function pop(title,html){pencilStop();cancelSpeech();modal.innerHTML=btn('×','modal.close()','close round','Schliessen')+'<h2>'+title+'</h2>'+html;if(!modal.open)modal.showModal();syncMusic()}
modal.addEventListener('close',()=>{syncMusic();if(!modal.open&&(previewing||$('dialog #caption')))cancelSpeech()})
const total=w=>worlds[w].slice(3).reduce((sum,[,k])=>sum+(p.stats[w+'-'+k]?.wins||0),0)
const totalWorlds=()=>worlds.filter((_,i)=>total(i)).length
function level(k){return p.stats[world+'-'+k]?.level??learning.ageLevel(p.age)}
function bonus(){if(p.stars>=5&&!p.disabled.includes(5)){world=5;play('memory',true)}else pop('Bonusspiel','Sammle noch '+(5-p.stars)+' ⭐ für das Tier-Memory.')}
let editingUser
function admin(i=db.index,user=editingUser){
 editingUser=user
 const kid=db.kids[i]||profile('',5,1)
 pop('Für Erwachsene',db.kids.map((k,j)=>btn(k.name,'admin('+j+')',j===i?'selected':'')).join('')+btn('＋ Profil','admin(db.kids.length)')+`<form id="edit">
 <label>Name<input required maxlength="14" value="${kid.name}"></label>
 ${birthField(kid)}
 <label>Avatar<select id="face">${avatars.map((a,j)=>'<option '+(kid.avatar===j?'selected':'')+'>'+a+'</option>').join('')}</select></label>
 <label>Minuten pro Tag (0 = frei)<input id="limit" type="number" required min="0" max="1440" value="${kid.limit}"></label>
 <p>Heute gespielt · ${kid.day===new Date().toDateString()?Math.floor(kid.seconds/60):0} Min.</p>
 ${db.kids[i]?weeklyView(kid):''}
 <label>Hintergrundmusik<input id="songs" type="checkbox" ${(kid.music??kid.sound)?'checked':''}></label>
 <label>Klänge<input id="sounds" type="checkbox" ${kid.sound?'checked':''}></label><label>Vorlesen<input id="voice" type="checkbox" ${kid.voice?'checked':''}></label>
 ${voiceOptions(kid,true)}
 <h3>Welten und Fortschritt</h3>${worlds.map(([name,a,,...list],j)=>`<details><summary>${a} ${name}</summary>${list.map(([t,k])=>{let s=kid.stats[j+'-'+k];return '<p>'+t+' · '+(s?.wins||0)+' ⭐'+(s?' · Stufe '+(s.level+1):'')+statusText(kid,j+'-'+k)+'</p>'}).join('')}</details><label>Aktiv<input type="checkbox" class="enabled" ${kid.disabled.includes(j)?'':'checked'}></label>`).join('')}
 <label>Neue PIN<input id="newPin" type="password" inputmode="numeric" pattern="[0-9]{4}" placeholder="4 Ziffern" maxlength="4"></label>
 <p role="alert"></p><button class="primary">Speichern & spielen</button></form>`+(db.kids[i]&&db.kids.length>1?btn('Profil löschen','removeKid('+i+')'):''))
 modal.scrollTop=0
 $('#edit').onsubmit=async e=>{e.preventDefault()
 const name=$('#edit input').value.trim(),disabled=Array.from(document.querySelectorAll('.enabled')).flatMap((el,j)=>el.checked?[]:[j])
 if(!validName(name)||disabled.length===10)return formError('Bitte Name und mindestens eine Welt wählen.')
 const birth=$('#birth0').value
 if(!checkBirth(birth,db.kids[i]))return formError('Prüfe das Geburtsdatum. Neue Profile sind für 3 bis 8 Jahre vorgesehen.')
 const newPin=$('#newPin').value,form=e.target
 let auth=db.auth
 if(newPin)auth=await credentials(user,newPin)
 if(!form.isConnected||!modal.open)return
 Object.assign(kid,{name,birth,avatar:$('#face').selectedIndex,limit:+$('#limit').value,disabled,sound:$('#sounds').checked,music:$('#songs').checked,voice:$('#voice').checked,narrator:selectedNarrator(),tempo:$('#tempo').value})
 db.auth=auth;db.kids[i]=kid;chooseKid(i,'home')
 }
}
function removeKid(i){if(confirm(db.kids[i].name+' und alle Sterne unwiderruflich löschen?')){db.kids.splice(i,1);chooseKid(0,'home')}}
function today(){if(learning.adjust(p))save();const day=new Date().toDateString();if(p.day!==day){p.seconds=0;p.day=day}}
function expired(){today();return p.limit&&p.seconds>=60*p.limit}
function pauseGame(){show('pause','<article><h1>🌙 Zeit für eine Pause</h1><p>Morgen geht es weiter!</p>'+btn('Nach Hause','home()')+'</article>')}
setInterval(()=>{if(screen==='game'&&!document.hidden&&!modal.open&&!g.done){today();learning.tick(p);if(p.seconds%5===0)save();if(expired()){save();pauseGame()}}},1000)
window.addEventListener('pagehide',()=>{checkpoint();save()})
function puzzle(){
 $('#board').innerHTML='<p>Tippe zwei Teile an, um sie zu tauschen.</p><div class="puzzle" style="--cols:'+g.cols+'">'+g.items.map((v,i)=>`<button onclick="swap(${i})" aria-label="Bildteil ${i+1}" style="background-size:${g.cols*100}% ${g.rows*100}%;background-position:${v%g.cols*100/(g.cols-1)}% ${Math.floor(v/g.cols)*100/(g.rows-1)}%"></button>`).join('')+'</div>'
}
function swap(i){
 if(g.done)return
 if(g.first===undefined){g.first=i;document.querySelectorAll('.puzzle button')[i].classList.add('selected');return}
 let j=g.first;[g.items[i],g.items[j]]=[g.items[j],g.items[i]];g.first=undefined;puzzle();tone()
 if(g.items.every((x,k)=>x===k))win()
}
function drawCanvas(resume=false){
 pencilStop()
 if(!resume)g.strokes=[]
 $('#board').innerHTML=(g.letter?'':'<p class="help">Dein neuestes Bild kommt ins Baumhaus.</p>')+'<canvas width="420" height="320"></canvas>'+(!g.letter?['#473599','#00ab71','#fd5a55','#ffb400','#009fed'].map(c=>btn('<span style="color:'+c+'">⬤</span>',"g.ink='"+c+"'")).join(''):'')+'<div>'+btn('Neu','drawCanvas()')+btn('Fertig','checkArt()','primary')+'</div>'
 const cv=$('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true})
 ctx.textAlign='center';ctx.font='bold 300px Arial';ctx.fillStyle='#d8e6ed';ctx.fillText(g.letter,210,265)
 g.path=[];g.cover=0;g.length=0
 let data=ctx.getImageData(0,0,420,320).data
 for(let y=0;y<320;y+=6)for(let x=0;x<420;x+=6)if(data[4*(420*y+x)+3])g.path.push([x,y])
 ctx.lineWidth=g.letter?29:11;ctx.lineCap='round'
 let prev
 function stroke(x,y,color){
 let [a,b]=prev||[x,y];g.length+=Math.hypot(x-a,y-b);ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke();prev=[x,y]
 for(let point of g.path)if(!point[2]&&Math.hypot(point[0]-x,point[1]-y)<27){point[2]=1;g.cover++}
 }
 if(resume)for(const item of g.strokes||[])item?stroke(...item):prev=null
 function draw(e){
  let r=cv.getBoundingClientRect()
  const item=[Math.round((e.clientX-r.left)*420/r.width),Math.round((e.clientY-r.top)*320/r.height),g.ink||'#473599']
  g.strokes.push(item);stroke(...item)
 }
 cv.onpointerdown=e=>{if(!e.isPrimary||e.button!==0||g.done)return;if(g.letter)pencilStart(e);cv.setPointerCapture(e.pointerId);prev=null;g.strokes.push(null);draw(e)}
 cv.onpointermove=e=>{if(!g.done&&cv.hasPointerCapture(e.pointerId)){draw(e);if(g.letter)pencilMove(e)}}
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=pencilStop
}
function checkArt(){
 pencilStop()
 if(g.done)return
 if(g.letter?g.cover/g.path.length<=.48+.12*g.l:g.length<=90+g.l*70)return retry()
 if(!g.letter)p.art=$('canvas').toDataURL('image/png')
 win()
}
function nextRound(){play(id,g.bonusMode,g.fixedSize)}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('Offline-Installation nicht verfügbar.'))
function startApp(){
 if(guestPreview)selectedKid=true
 home()
 if(!db.auth)setup()
 if(guestPreview){
  const start=document.querySelector('meta[name="lernland-gast"]').content
  if(start==='memory'||start==='tier-memory'){world=5;play('memory',start==='tier-memory')}
  window.parent.postMessage('lernland-bereit','*')
 }
}
let prizesUpdated=false
for(const kid of db.kids)if(learning.keepPrizes(kid))prizesUpdated=true
if((introduceFips(db)||prizesUpdated)&&loaded)save()
startApp()
