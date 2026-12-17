document.querySelector('#land').innerHTML=definitions()+landscape()
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog')
const animals=['🦊','🐱','🐶','🐼','🐲'],avatars=['👧','👦','👩🏽‍🦱','🧒🏿','👱‍♀️','🧑🏻','👧🏽','👦🏾']
const profile=(name,age,avatar)=>({name,age,avatar,pet:0,stars:0,stats:{},disabled:[],sound:true,voice:false,limit:0,seconds:0,decor:[],hat:''})
const key='lernland-v1'
let loaded
try{loaded=JSON.parse(localStorage.getItem(key))}catch{}
let db=loaded||{kids:[profile('Mia',5,0)],index:0,pin:'4826'},p=db.kids[db.index],world=-1,id='',g,screen,context
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{if(!window.warned){window.warned=true;alert('Dieser Browser kann hier nicht speichern. Dein Spielstand bleibt nur bis zum Schliessen erhalten.')}}}
function tone(f=560,d=.14,delay=0){
 if(!p.sound||!window.AudioContext)return
 context??=new AudioContext()
 const o=context.createOscillator(),gain=context.createGain(),t=context.currentTime+delay
 o.frequency.value=f;o.connect(gain);gain.connect(context.destination);gain.gain.setValueAtTime(.09,t);gain.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)
}
function speak(t){window.speechSynthesis?.cancel();if(p.voice&&window.speechSynthesis){let u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.87;speechSynthesis.speak(u)}}
const btn=(label,action,cls='',title='')=>`<button type="button" class="${cls}" onclick="${action}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${label}</button>`
const icon=d=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
const lock=icon('M7 10V7a5 5 0 0110 0v3 M5 10h14v11H5z M12 15v2'),back=icon('M20 12H4M11 5l-7 7 7 7'),arrow=icon('M4 12h16m-7-7 7 7-7 7')
function show(s,html){modal.close();window.speechSynthesis?.cancel();screen=s;document.body.className=s;header();main.innerHTML=html;window.scrollTo(0,0)}
function pop(title,html){modal.innerHTML=btn('×','modal.close()','close round','Schliessen')+'<h2>'+title+'</h2>'+html;if(!modal.open)modal.showModal()}
const total=w=>worlds[w].slice(3).reduce((sum,[,k])=>sum+(p.stats[w+'-'+k]?.wins||0),0)
const totalWorlds=()=>worlds.filter((_,i)=>total(i)).length
function level(k){return p.stats[world+'-'+k]?.level??Math.floor((p.age-3)/2)}
function switchKid(i){db.index=i;p=db.kids[i];save();home()}
const rewards=['🌻','🎩','🪴','👑','🧸','🎀','🛴','🎈']
function bonus(){if(p.stars>=5&&!p.disabled.includes(5)){world=5;play('memory',true)}else pop('Bonusspiel','Sammle noch '+(5-p.stars)+' ⭐ für das Tier-Memory.')}
function equip(i){if(p.stars<=i)return pop('Noch gesperrt','Noch '+(i+1-p.stars)+' Sterne bis '+rewards[i]);let item=rewards[i];if([1,3,5].includes(i))p.hat=p.hat===item?'':item;else p.decor=p.decor.includes(item)?p.decor.filter(x=>x!==item):[...p.decor,item];save();room()}
const toggle=(key,label,fn)=>btn(label+' '+(p[key]?'an':'aus'),"p."+key+"=!p."+key+";save();header();"+fn,p[key]?'selected':'')
function soundSettings(){pop('Ton und Stimme',toggle('sound','Klänge','soundSettings();tone()')+toggle('voice','Vorlesen',"soundSettings();speak('Hallo "+p.name+"')"))}
function gate(){pop('Für Erwachsene','<form id="pin"><label>PIN eingeben<input type="password" inputmode="numeric" maxlength="4" required autocomplete="off"></label><p role="alert"></p><button class="primary">Öffnen</button></form>');$('#pin input').focus();$('#pin').onsubmit=e=>{e.preventDefault();if($('#pin input').value===db.pin)admin();else $('#pin p').textContent='Diese PIN stimmt nicht.'}}
function admin(i=db.index){
 const kid=db.kids[i]||profile('',5,1)
 pop('Für Erwachsene',db.kids.map((k,j)=>btn(k.name,'admin('+j+')',j===i?'selected':'')).join('')+btn('＋ Profil','admin(db.kids.length)')+`<form id="edit">
 <label>Name<input required maxlength="14" pattern="[A-Za-zÄÖÜäöüéèàÉß ]+" value="${kid.name}"></label>
 <label>Alter<select id="age">${repeat(6,j=>'<option '+(kid.age===3+j?'selected':'')+'>'+(j+3)+'</option>')}</select></label>
 <label>Avatar<select id="face">${avatars.map((a,j)=>'<option '+(kid.avatar===j?'selected':'')+'>'+a+'</option>').join('')}</select></label>
 <label>Minuten pro Tag (0 = frei)<input id="limit" type="number" required min="0" max="1440" value="${kid.limit}"></label>
 <p>Heute gespielt · ${kid.day===new Date().toDateString()?Math.floor(kid.seconds/60):0} Min.</p>
 <label>Klänge<input id="sounds" type="checkbox" ${kid.sound?'checked':''}></label><label>Vorlesen<input id="voice" type="checkbox" ${kid.voice?'checked':''}></label>
 <h3>Welten und Fortschritt</h3>${worlds.map(([name,a,,...list],j)=>`<details><summary>${a} ${name}</summary>${list.map(([t,k])=>{let s=kid.stats[j+'-'+k];return '<p>'+t+' · '+(s?.wins||0)+' ⭐'+(s?' · Stufe '+(s.level+1):'')+'</p>'}).join('')}</details><label>Aktiv<input type="checkbox" class="enabled" ${kid.disabled.includes(j)?'':'checked'}></label>`).join('')}
 <label>Neue PIN<input id="newPin" type="password" inputmode="numeric" pattern="[0-9]{4}" placeholder="4 Ziffern" maxlength="4"></label>
 <p role="alert"></p><button class="primary">Speichern & spielen</button></form>`+(db.kids[i]&&db.kids.length>1?btn('Profil löschen','removeKid('+i+')'):''))
 modal.scrollTop=0
 $('#edit').onsubmit=e=>{e.preventDefault()
 const name=$('#edit input').value.trim(),disabled=Array.from(document.querySelectorAll('.enabled')).flatMap((el,j)=>el.checked?[]:[j])
 if(!name||disabled.length===10){$('#edit p[role]').textContent='Bitte Name und mindestens eine Welt wählen.';return}
 if(kid.age!==+$('#age').value)Object.values(kid.stats).forEach(s=>{s.level=Math.floor((+$('#age').value-3)/2);s.run=0})
 Object.assign(kid,{name,age:+$('#age').value,avatar:$('#face').selectedIndex,limit:+$('#limit').value,disabled,sound:$('#sounds').checked,voice:$('#voice').checked})
 db.kids[i]=kid;db.pin=$('#newPin').value||db.pin;switchKid(i)
 }
}
function removeKid(i){if(confirm(db.kids[i].name+' und alle Sterne unwiderruflich löschen?')){db.kids.splice(i,1);switchKid(0)}}
function today(){const day=new Date().toDateString();if(p.day!==day){p.seconds=0;p.day=day}}
function expired(){today();return p.limit&&p.seconds>=60*p.limit}
function pauseGame(){show('pause','<article><h1>🌙 Zeit für eine Pause</h1><p>Morgen geht es weiter!</p>'+btn('Nach Hause','home()')+'</article>')}
setInterval(()=>{if(screen==='game'&&!document.hidden&&!modal.open&&!g.done){today();p.seconds++;if(p.seconds%5===0)save();if(expired()){save();pauseGame()}}},1000)
window.addEventListener('pagehide',save)
function puzzle(){
 $('#board').innerHTML='<p>Tippe zwei Teile an, um sie zu tauschen.</p><div class="puzzle" style="--cols:'+g.cols+'">'+g.items.map((v,i)=>`<button onclick="swap(${i})" aria-label="Bildteil ${i+1}" style="background-size:${g.cols*100}% ${g.rows*100}%;background-position:${v%g.cols*100/(g.cols-1)}% ${Math.floor(v/g.cols)*100/(g.rows-1)}%"></button>`).join('')+'</div>'
}
function swap(i){
 if(g.done)return
 if(g.first===undefined){g.first=i;document.querySelectorAll('.puzzle button')[i].classList.add('selected');return}
 let j=g.first;[g.items[i],g.items[j]]=[g.items[j],g.items[i]];g.first=undefined;puzzle();tone()
 if(g.items.every((x,k)=>x===k))win()
}
function drawCanvas(){
 $('#board').innerHTML=(g.letter?'':'<p class="help">Dein neuestes Bild kommt ins Baumhaus.</p>')+'<canvas width="420" height="320"></canvas>'+(!g.letter?['#473599','#00ab71','#fd5a55','#ffb400','#009fed'].map(c=>btn('<span style="color:'+c+'">⬤</span>',"g.ink='"+c+"'")).join(''):'')+'<div>'+btn('Neu','drawCanvas()')+btn('Fertig','checkArt()','primary')+'</div>'
 const cv=$('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true})
 ctx.textAlign='center';ctx.font='bold 300px Arial';ctx.fillStyle='#d8e6ed';ctx.fillText(g.letter,210,265)
 g.path=[];g.cover=0;g.length=0
 let data=ctx.getImageData(0,0,420,320).data
 for(let y=0;y<320;y+=6)for(let x=0;x<420;x+=6)if(data[4*(420*y+x)+3])g.path.push([x,y])
 ctx.lineWidth=g.letter?29:11;ctx.lineCap='round'
 let prev
 function draw(e){
 let r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*420/r.width,y=(e.clientY-r.top)*320/r.height
 let [a,b]=prev||[x,y];g.length+=Math.hypot(x-a,y-b);ctx.strokeStyle=g.ink||'#473599';ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke();prev=[x,y]
 for(let point of g.path)if(!point[2]&&Math.hypot(point[0]-x,point[1]-y)<27){point[2]=1;g.cover++}
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);prev=null;draw(e)}
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))draw(e)}
}
function checkArt(){
 if(g.letter?g.cover/g.path.length<=.48+.12*g.l:g.length<=90+g.l*70)return retry()
 if(!g.letter)p.art=$('canvas').toDataURL('image/png')
 win()
}
function nextRound(){play(id,g.bonusMode)}
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')
home()
