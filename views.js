// Die drei ersten verschiedenen Spiele pro Welt ergeben einen Eintrag im Album.
const star=()=>svg(use('star'),'0 0 100 100','star')
const tick=()=>icon('M4 12l5 5L20 6')
const stamps=['Zahlenschloss','Lesebaum','Dorfplatz','Pilzwiese','Farbenfest','Schneegipfel','Sportplatz','Ballonfahrt','Blechfreund','Herzhaus']
const hats=['Fuchs','Katze','Hund','Panda','Drache']
const captions=[
 'Auf dem See schwimmen Enten. Hilfst du beim Zählen?',
 'Im Wald verstecken sich Wörter. Findest du sie?',
 'Gleich kommen Gäste. Was fehlt noch?',
 'Wer lebt zwischen den Tannen?',
 'Hier klingen die Farben. Hör mal!',
 'Auf dem Gipfel wartet ein Rätsel.',
 'Spring, klatsch und mach mit!',
 'Steig ein. Wohin fliegen wir?',
 'Der kleine Roboter braucht einen Weg.',
 'Zuhören, teilen und zusammen spielen.'
]
function learned(w){return worlds[w].slice(3).filter(([,k])=>p.stats[w+'-'+k]?.wins).length}
function stamp(w){return learned(w)>=3}
const stampCount=()=>worlds.filter((_,i)=>stamp(i)).length
const taskDots=w=>'<span class="trail">'+repeat(3,j=>'<i class="'+(j<learned(w)?'filled':'')+'">'+(j<learned(w)?tick():'')+'</i>')+'</span>'
function header(){
 if(screen==='home'&&!selectedKid){
  $('header').innerHTML=btn(db.auth?'Profil wählen':'Einrichten','profiles()','profile guest')+btn(lock,'gate()','round','Erwachsenenbereich')
  return
 }
 const nav={map:'home()',topics:'mapView()',game:g?.bonusMode?'room()':'topics(world)',room:'home()',pause:'home()'}
 const volume='M3 9h4l5-5v16l-5-5H3z '+(p.sound||p.voice?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')
 $('header').innerHTML=(screen==='home'?btn(dressed(p)+'<span>'+p.name+'</span>'+icon('M6 9l6 6 6-6'),'profiles()','profile'):btn(back,nav[screen],'round','Zurück'))+
 '<div class="tools">'+btn(star()+p.stars,'progress()','points','Meine Sterne')+btn(icon(volume),'soundSettings()','round','Ton und Stimme')+btn(lock,'gate()','round','Erwachsenenbereich')+'</div>'
}
function home(){
 today();world=-1
 show('home','<div class="titleArt" role="img" aria-label="Lernland">'+logo()+'</div>'+
 btn(companion(p.pet,p.hat)+'<span class="speech" hidden></span>','greet(this)','mascot',hats[p.pet]+' begrüssen')+
 btn('<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M6 7Q6 1 13 4L35 18Q40 22 35 26L13 40Q6 43 6 37Z" fill="#fffdf0" stroke="#a94b11" stroke-width="3"/></svg>Abenteuer starten','profiles()','start')+
 btn(svg(hutPic,'-3 -1 108 104')+'<span>Baumhaus</span>',"openForKid('room')",'side tree','Mein Baumhaus')+
 btn(svg(bookPic,'-3 -1 108 104')+'<span>Mein Album</span>',"openForKid('album')",'side album','Mein Album, '+stampCount()+' von 10 Bildern'))
 syncMascot()
 if(selectedKid)say('home')
}
function syncMascot(){
 const b=$('.mascot')
 if(!b)return
 const bubble=b.querySelector('.speech')
 const hint=p.voice?(narrator(p)==='fips'?'Tipp mich an!':''):(selectedKid?'Ton einstellen':'▶ Fips hören')
 bubble.hidden=!hint
 bubble.textContent=hint
 b.title=p.voice?hats[p.pet]+' begrüssen':hint
 b.setAttribute('aria-label',b.title)
}
function greet(b){
 if(!p.voice){
  if(selectedKid)return soundSettings()
  // Eine ausdrücklich angeforderte Hörprobe ändert keine Profileinstellungen.
  return playClip('preview','fips','normal')
 }
 if(narrator(p)==='fips'){
  const greetings=[p.pet===0?'preview':'home','come','hello','lake','go']
  const turn=Number(b.dataset.turn||0)
  say(greetings[turn%greetings.length])
  b.dataset.turn=turn+1
 }else{say(pick(['come','lake','go','hello']));tone(644);tone(790,.2,.12)}
 b.querySelector('.friend').animate([{transform:'translateY(0)'},{transform:'translateY(-8%) rotate(-6deg)'},{transform:'translateY(0)'}],{duration:500})
}
function mapView(){
 world=-1
 show('map','<h1>Abenteuerkarte</h1><div class="atlas"></div>')
 renderAtlas();say('map')
}
let compact=false
function renderAtlas(){
 compact=window.innerWidth<=700
 $('.atlas').innerHTML=mapArt(compact)
 if(journeyList().length)$('.atlas').insertAdjacentHTML('afterend',btn('↻ Weiterüben · '+journeyList().length,'showJourney()','continueList'))
}
window.addEventListener('resize',()=>{if(screen==='map'&&compact!==(window.innerWidth<=700))renderAtlas()})
function album(){
 pop('Mein Album','<p>'+stampCount()+' von 10 Bildern</p><p>Spiele drei verschiedene Spiele in einer Welt. Dann gehört das Bild dir!</p><div class="collection">'+worlds.map(([name],i)=>btn(landmark(i)+'<strong>'+(stamp(i)?stamps[i]:name)+'</strong>'+taskDots(i),p.disabled.includes(i)?'':'topics('+i+')','sticker '+(stamp(i)?'collected':'missing')+(p.disabled.includes(i)?' off':''))).join('')+'</div>'+btn('Alle Sterne','progress()'));say('album')
}
function topics(i){
 world=i
 let [name,,color,...list]=worlds[i],earned=stamp(i)
 let featured=list.find(([,k])=>!p.stats[i+'-'+k]?.wins)
 show('topics','<div class="worldIntro">'+landmark(i)+'<div><h1>'+name+'</h1><p>'+captions[i]+'</p></div></div>'+
 '<div class="stampTrail">'+btn(taskDots(i)+(earned?'Bild im Album':(3-learned(i))===1?'Noch ein neues Spiel fürs Bild':'Noch '+(3-learned(i))+' neue Spiele fürs Bild')+svg(bookPic),'album()','routeInfo')+'</div>'+
 '<section class="tiles">'+list.map(([label,k],j)=>{let a=p.stats[i+'-'+k],flag=taskFlag(i+'-'+k);return '<div class="tileWrap">'+btn('<b class="tileArt">'+topicArt(k,label)+'</b><span>'+label.slice(label.indexOf(' ')+1)+'</span>'+(a?.wins?'<em>'+star()+a.wins+'</em>':'')+(flag|| (featured?.[1]===k&&!earned?'<small>Hier lang!</small>':'')),"play('"+k+"')",'tile')+speakerFor('topic_'+k,label.slice(label.indexOf(' ')+1))+'</div>'}).join('')+'</section>')
 main.style.setProperty('--accent',color);say('world'+i)
}
function topicArt(k,label){
 if(k==='shoes')return artFile('shoe3')
 if(k==='speak')return svg(fishPic)
 if(k==='shadow')return formArt('Stern',true)
 const text=(s,c,sz=44)=>'<text x="50" y="68" font-weight="700" font-size="'+sz+'" text-anchor="middle" fill="'+c+'">'+s+'</text>'
 const icons={count:duckPic,plus:text('3+2','#b33a2e',55),minus:text('5−1','#19629f',55),numbers:badge(0),shape:dot(38,40,30,'#ff6046')+box(45,44,45,45,'#088bc4',5)+shape('M7 84L30 33L53 84','#ffbf21'),clock:clockArt(4),money:coin(2),large:group(0,10,.85,duckPic)+group(65,62,.38,duckPic),
 letter:text('Aa','#008161',69),word:badge(1),read:applePic,syllable:text('BA','#d7602c',66),rhyme:group(2,11,.93,fishPic),animal:duckPic,plant:use('pine',49,91,.56),weather:group(48,60,.32,shape('M-145 0Q-160-38-70-47Q-16-152 54-41Q144-54 150 0Z','#5791c8'))+dot(68,32,21,'#ffbe24'),space:group(14,18,.75,starPic),color:badge(4),pattern:repeat(4,i=>dot(18+21*i,54+Math.sin(i*2)*13,15,['#328ecc','#fb5355'][i%2])),puzzle:badge(5),memory:bookPic,odd:group(4,2,.88,duckPic),sport:badge(6),food:applePic,flag:box(9,10,81,80,'#f44039',6)+line('M26 50H74M50 26V74','white',14),continent:badge(7),build:botPic(),robot:botPic(),feeling:badge(9),team:badge(9),kind:group(12,5,.75,starPic)}
 return svg(icons[k]||objectArt(k))
}

function progress(){
 pop('Meine Sterne','<h3>'+star()+p.stars+' · '+totalWorlds()+' von 10 Welten</h3>'+worlds.map(([name],i)=>'<div class="row">'+svg(badge(i))+' '+name+'<b>'+star()+total(i)+'</b></div>').join('')+btn('Mein Album','album()')+btn('Baumhaus','room()','primary'));say('progress')
}
function room(){
 const buttons=rewards.map((item,i)=>btn(item+' '+(p.stars<i+1?(i+1)+star():p.decor.includes(item)||p.hat===item?tick():''),'equip('+i+')',p.stars<i+1?'dim':'')).join('')
 show('room','<h1>Mein Baumhaus</h1><article><div class="hut"><div class="window"></div>'+(p.art?btn('<img alt="Mein Bild" src="'+p.art+'">','showPainting()','framed'):'')+companion(p.pet,p.hat)+p.decor.map(item=>'<span class="dec d'+rewards.indexOf(item)+'">'+item+'</span>').join('')+'</div>'+animals.map((a,i)=>btn(companion(i),'p.pet='+i+';save();room()','petChoice '+(p.pet===i?'selected':''),hats[i])).join('')+'<div>'+btn(dressed(p)+'Umziehen','wardrobe()','wardrobe')+'</div><h3>Schmuck und Hüte</h3>'+buttons+'<hr>'+(p.disabled.includes(5)?'':btn(p.stars>=5?'Tier-Memory spielen':'Bonusspiel ab 5 '+star(),'bonus()'))+'</article>');say('room')
}

function showPainting(){pop('Mein Bild','<img class="painting" alt="Mein letztes Bild" src="'+p.art+'">')}
