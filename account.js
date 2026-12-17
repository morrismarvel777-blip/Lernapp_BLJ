// Erwachsene richten dieses Gerät einmal ein. Es gibt kein zentrales Benutzerkonto.
let selectedKid=false
function normalName(value){return value.trim().normalize('NFC')}
const validName=value=>/^[\p{L}][\p{L}\p{M} .’'-]{0,21}$/u.test(value)
const authFields=(setup=false)=>
 '<label>Benutzername<input id="username" minlength="2" maxlength="24" required autocomplete="off" autocapitalize="none"></label>'+
 '<label>'+(setup?'Eigene PIN':'PIN')+'<input id="secret" type="password" inputmode="numeric" autocomplete="off" required pattern="[0-9]{4}" maxlength="4" placeholder="4 Ziffern"></label>'+
 (setup?'<label>PIN wiederholen<input id="confirmPIN" type="password" required inputmode="numeric" autocomplete="off" maxlength="4"></label>':'')
const birthField=(kid={},i=0)=>'<label>Geburtsdatum'+(kid.name?' · '+kid.name:'')+'<input type="date" id="birth'+i+'" value="'+(kid.birth||'')+'" required></label>'
const formError=msg=>{const el=$('dialog [role=alert]');if(el){el.textContent=msg;el.scrollIntoView?.({block:'nearest'})}}
function checkBirth(birth,existing) {
 const age=learning.ageOf(birth)
 return age>=3 && (age<=8 || existing && age<19)
}
async function credentials(username,pin,salt){
 const enc=new TextEncoder()
 const subtle=globalThis.crypto?.subtle
 if(!subtle)throw Error('Bitte öffne die Einzeldatei, localhost oder eine HTTPS-Adresse.')
 const key=await subtle.importKey('raw',enc.encode(username.toLowerCase()+'\n'+pin),'PBKDF2',false,['deriveBits'])
 const saltBytes=salt?Uint8Array.from(atob(salt),c=>c.charCodeAt(0)):crypto.getRandomValues(new Uint8Array(16))
 const bytes=await subtle.deriveBits({name:'PBKDF2',salt:saltBytes,iterations:120000,hash:'SHA-256'},key,256)
 return {salt:btoa(String.fromCharCode(...saltBytes)),hash:btoa(String.fromCharCode(...new Uint8Array(bytes)))}
}
function setup(){
 const old=db.kids.length>0
 pop(old?'Spielstände übernehmen':'Für Erwachsene · 1 von 2',
 '<p>'+(old?'Bestätige die bisherige PIN und lege deinen Zugang fest. Sterne und Profile bleiben erhalten.':'Richte Lernland auf diesem Gerät ein. Merke dir den Namen und die PIN. Es gibt keine Wiederherstellung per E-Mail.')+'</p>'+
 '<form id="setup">'+(old?'<label>Bisherige PIN<input id="previous" type="password" inputmode="numeric" maxlength="4" required></label>':'')+authFields(true)+
 '<p role="alert"></p><button class="primary">Weiter '+arrow+'</button></form>')
 $('#setup').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,user=normalName($('#username').value),pin=$('#secret').value
  if(old&&$('#previous').value!==db.pin)return formError('Die bisherige PIN stimmt nicht.')
  if(user.length<2)return formError('Wähle einen Benutzernamen mit mindestens zwei Zeichen.')
  if(pin!==$('#confirmPIN').value)return formError('Die beiden PINs stimmen nicht überein.')
  try{
   const auth=await credentials(user,pin)
   if(form.isConnected&&modal.open)firstChild(auth)
  }catch(err){formError(err.message)}
 }
}
function firstChild(auth){
 const old=db.kids.length>0
 pop(old?'Geburtstage ergänzen':'Kinderprofil · 2 von 2',
 '<p>Ein Rufname genügt. Geburtsdatum und Spielstand bleiben in diesem Browser. Lernland ist für Kinder von 3 bis 8 Jahren gedacht.</p>'+
 '<form id="childSetup">'+(old?db.kids.map(birthField).join(''):'<label>Name<input required maxlength="14" id="firstName"></label>'+birthField()+
 '<fieldset><legend>Wähle eine Figur</legend>'+[0,1].map(i=>'<label class="firstPic">'+childPic(i)+'<input name="figure" type="radio" value="'+i+'" '+(!i?'checked':'')+'></label>').join('')+'</fieldset>')+
 '<p role="alert"></p><button class="primary">Speichern und starten</button></form>')
 $('#childSetup').onsubmit=e=>{
  e.preventDefault()
  const name=old?'':normalName($('#firstName').value)
  if(!old&&!validName(name))return formError('Bitte einen Rufnamen eingeben.')
  const dates=Array.from(document.querySelectorAll('#childSetup input[type=date]'),el=>el.value)
  if(dates.some(d=>!checkBirth(d,old)))return formError('Bitte prüfe das Geburtsdatum. Neue Profile sind für Kinder von 3 bis 8 Jahren vorgesehen.')
  if(!old)db.kids.push(profile(name,learning.ageOf(dates[0]),+e.target.elements.figure.value))
  db.kids.forEach((kid,i)=>{kid.birth=dates[i];learning.adjust(kid);learning.prepare(kid)})
  db.auth=auth;delete db.pin;p=db.kids[db.index];save();home();profiles()
 }
}
function gate(){
 if(!db.auth)return setup()
 pop('Für Erwachsene','<form id="pin">'+authFields()+'<p role="alert"></p><button class="primary">Öffnen</button></form>')
 $('#pin').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,user=normalName($('#username').value)
  try{
   const result=await credentials(user,$('#secret').value,db.auth.salt)
   if(!form.isConnected||!modal.open)return
   if(result.hash===db.auth.hash){
    const voiceSetup=form.dataset.voiceSetup
    admin(db.index,user)
    if(voiceSetup){
     const box=$('#voiceImport')
     box.open=true;box.scrollIntoView?.({block:'center'})
    }
   }
   else formError('Benutzername oder PIN stimmt nicht.')
  }catch(err){formError(err.message)}
 }
}
function chooseKid(i,destination='map'){
 db.index=i;p=learning.prepare(db.kids[i]);learning.adjust(p)
 selectedKid=true;save()
 if(destination==='album'){home();album()}
 else if(destination==='room')room()
 else if(destination==='home')home()
 else mapView()
}
function openForKid(destination){
 if(!db.auth)return setup()
 if(!selectedKid)return profiles(destination)
 if(destination==='album')album()
 else if(destination==='room')room()
 else progress()
}
function profiles(destination='map'){
 if(!db.auth)return setup()
 pop('Wer spielt?',db.kids.map((kid,i)=>btn(dressed(kid)+'<span>'+kid.name+'</span>'+star()+kid.stars,"chooseKid("+i+",'"+destination+"')",'person '+(selectedKid&&db.index===i?'selected':''))).join('')+'<hr>'+btn('＋ Neues Profil','gate()'))
 say('choose')
}
