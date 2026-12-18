// Welt, Figur, Farbe und Themen mit Spieltyp
const worlds=[
['Zahlenland','🐰','#ff8956',['🐣 Enten zählen','count'],['➕ Plus rechnen','plus'],['➖ Minus rechnen','minus'],['🔢 Zahlenreihe','numbers'],['🔺 Formen','shape'],['🔷 Schatten','shadow'],['🕓 Die Uhr','clock'],['🪙 Am Kiosk','money'],['🐘 Grössen','large']],
['Buchstabenwald','🦉','#51c877',['🔤 Anlaut','letter'],['✏️ Nachfahren','trace'],['📖 Wörter bauen','word'],['🍎 Lesen','read'],['👏 Silben','syllable'],['🐭 Reime','rhyme'],['💬 Nachsprechen','speak']],
['Alltagsdorf','🐶','#f4bb37',['🦷 Morgenrituale','routine'],['🧤 Anziehen','dress'],['👟 Schuhe binden','shoes'],['🍽️ Tisch decken','table'],['🛒 Einkaufsliste','shop'],['🧸 Aufräumen','sort'],['🚦 Im Verkehr','traffic'],['🍦 Eis verkaufen','ice']],
['Entdeckerwald','🦋','#19ba9c',['🐾 Tierspuren','animal'],['🌱 Pflanzen','plant'],['🌦️ Wetter & Jahreszeiten','weather'],['🌙 Weltall','space'],['♻️ Umwelt','nature'],['🐼 Tiere füttern','feed']],
['Kreativinsel','🦜','#f678a4',['🎨 Farben','color'],['🖍️ Malstudio','paint'],['🎹 Melodien','music'],['🟡 Perlenketten','pattern'],['🎹 Instrumente','band']],
['Rätselberg','🐼','#a78af1',['🧠 Memory','memory'],['🔍 Anders als die anderen','odd'],['🧩 Bilderpuzzle','puzzle'],['💎 Muster','pattern'],['💡 Was passt zusammen?','logic']],
['Bewegungspark','🐸','#80c447',['👂 Mein Körper','body'],['👈 Links und rechts','direction'],['⚽ Sport','sport'],['💃 Bewegungsfolge','moves'],['🥕 Gutes Essen','food']],
['Weltreise','🐧','#46b6ef',['🚩 Flaggen','flag'],['🗼 Sehenswürdigkeiten','place'],['💬 Hallo Welt','hello'],['🌍 Tiere & Kontinente','continent']],
['Erfinderwerkstatt','🤖','#ff9853',['🧭 Roboter steuern','robot'],['🔧 Roboter bauen','build'],['⚙️ Maschinen','machine'],['🚀 Startfolge','launch']],
['Freundschaftsdorf','🐻','#ed84bc',['😊 Gefühle','feeling'],['🤝 Teilen & helfen','help'],['💛 Freundlich sein','kind'],['🫶 Gemeinsam lösen','team']]
]
const quiz={
shape:['Finde die Form','Kreis|🔵|🟧|🔺|⭐','Dreieck|🔺|🟦|🟢|⭐','Quadrat|🟨|🔴|🔺|⭐','Stern|⭐|🔵|🟪|🔶'],
rhyme:['Was reimt sich auf','Haus|Maus|Hut|Hund|Baum','Hut|Mut|Ball|Hase|Tisch','Stein|Bein|Stern|Bett|Topf'],
traffic:['Was machst du?','🔴 Rote Ampel|Stehen bleiben|Loslaufen|Rennen|Springen','🚲 Auf dem Velo|Helm aufsetzen|Augen zu|Freihändig fahren|Lesen','🚗 Im Auto|Anschnallen|Aufstehen|Herumklettern|Hüpfen'],
animal:['Wer ist das?','Ich mache Miau.|🐱|🐴|🐸|🐔','Ich trage mein Haus.|🐌|🐋|🐕|🐷','Ich habe acht Beine.|🕷️|🐞|🦀|🦋','Ich bin ein Säugetier.|🐳|🐸|🐍|🐟'],
weather:['Was passt dazu?','Es regnet.|☂️|🛷|🕶️|🔥','Im Winter liegt oft …|❄️|🌻|🍒|🌷','Die Blätter fallen.|Herbst|Frühling|Sommer|Mittag'],
space:['Schau ins All','Welcher Stern wärmt uns?|☀️|🌍|🌙|🪐','Wo leben wir?|🌍|🌙|☀️|🪐','Was kreist um die Erde?|🌙|☀️|Mars|Saturn'],
nature:['Wohin damit?','Alte Zeitung|Altpapier|Altglas|Kompost|Metall','Apfelschale|Kompost|Altglas|Papier|Metall','Leere Glasflasche|Altglas|Papier|Kompost|Karton'],
color:['Finde die Farbe','Rot|🔴|🔵|🟡|🟢','Blau|🔵|🟢|🟠|🔴','Gelb|🟡|🟢|🔵|🟣','Grün|🟢|🔵|🔴|🟠'],
logic:['Was gehört dazu?','🔑|🔒|🍓|☔|👟','🪥|🦷|👁️|👣|👂','🐝|🍯|🥚|🧀|🧊'],
body:['Zeig es auch an dir!','Womit hörst du?|👂|👃|👄|🦶','Womit riechst du?|👃|🦶|👂|👀','Womit siehst du?|👀|👄|👃|🖐️'],
direction:['Finde den Pfeil','Links|⬅️|➡️|⬆️|⬇️','Rechts|➡️|⬅️|⬇️|⬆️'],
sport:['Was brauchst du dafür?','Fussball|⚽|🏀|🎾|🏐','Tennis|🎾|🏓|⚽|🏀','Skifahren|🎿|🛹|🛼|🚲'],
food:['Was passt?','Was ist Gemüse?|🥕|🍰|🍓|🥛','Was ist Obst?|🍐|🥨|🥦|🍗','Was löscht Durst ohne Zucker?|Wasser|Cola|Limo|Apfelsaft'],
flag:['Finde die Flagge','Schweiz|🇨🇭|🇫🇷|🇩🇪|🇮🇹','Deutschland|🇩🇪|🇮🇹|🇫🇷|🇨🇭','Frankreich|🇫🇷|🇨🇭|🇩🇪|🇮🇹','Italien|🇮🇹|🇨🇭|🇫🇷|🇩🇪'],
place:['Wo steht das?','Eiffelturm|Paris|Rom|Bern|Berlin','🗽 Freiheitsstatue|New York|Paris|Madrid|Zürich','🏛️ Kolosseum|Rom|Wien|Berlin|London'],
hello:['Wo sagt man so Hallo?','Bonjour|Frankreich|Japan|Spanien|England','Hola|Spanien|Deutschland|England|China','Ciao|Italien|Japan|Schweden|England'],
continent:['Wo lebt dieses Tier in der Wildnis?','🦘 Känguru|Australien|Europa|Afrika|Antarktis','🦒 Giraffe|Afrika|Europa|Australien|Südamerika','🐼 Panda|Asien|Afrika|Europa|Australien'],
machine:['Wie funktioniert das?','Was rollt am besten?|Rad|Würfel|Pyramide|Kiste','Was zieht Eisen an?|Magnet|Holz|Glas|Wolle','Zwei Zahnräder greifen ineinander. Das erste dreht links. Das zweite dreht …|rechts|links|gar nicht|abwechselnd'],
feeling:['Wie fühlt sich das Kind?','😢|Traurig|Fröhlich|Müde|Wütend','😠|Wütend|Froh|Müde|Überrascht','😄|Fröhlich|Traurig|Wütend|Ängstlich'],
help:['Wie kannst du helfen?','Ein Kind ist hingefallen.|Hilfe anbieten|Weglaufen|Lachen|Schubsen','Zwei Kinder, ein Ball.|Abwechseln|Wegnehmen|Verstecken|Streiten'],
kind:['Was sagst du?','Du bekommst ein Geschenk.|Danke!|Geh weg!|Mehr!|Gib her!','Du möchtest mitspielen.|Darf ich mitspielen?|Weg da!|Alles meins!|Hau ab!'],
team:['Was hilft euch?','Euer Turm fällt um.|Zusammen neu bauen|Schimpfen|Steine werfen|Auslachen','Ihr habt verschiedene Ideen.|Beide anhören|Laut schreien|Ohren zuhalten|Böse werden']
}
const words=['🐄 KUH','🐟 FISCH','🐭 MAUS','🏠 HAUS','🐶 HUND','🍎 AP-FEL','🐰 HA-SE','🌷 BLU-ME','🍌 BA-NA-NE','🍅 TO-MA-TE','🦋 SCHMET-TER-LING','🐘 E-LE-FANT']
const pick=a=>a[Math.floor(Math.random()*a.length)]
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const seq={
routine:['Was kommt zuerst?',['🪥 Paste auftragen','😁 Putzen','🚰 Bürste spülen','🥛 Bürste abstellen'],['💧 Hände nass machen','🧼 Einseifen','🚿 Abspülen','🧻 Abtrocknen']],
plant:['Wie wächst die Pflanze?',['🫘 Samen','🌱 Keimling','🌿 Pflanze','🌻 Blüte']],
build:['Baue von unten nach oben',['🥾 Füsse','🦿 Beine','📻 Bauch','🤖 Kopf']],
launch:['Starte die Rakete!',['3','2','1','🚀']],
moves:['Mach mit und tippe der Reihe nach',['👏','🙌','🦶','💃','🤸']]
}
const baskets={
dress:['Zieh dich für die Kälte an','🧣 🧤 🧥 🥾','🩱 🩳 👙'],
table:['Decke den Tisch','🍽️ 🥄 🥛 🍴','🧦 🧸 🩳'],
shop:['Kaufe diese Dinge','🍌 🍓 🍏 🥕 🥖 🧀 🥛','🧅 🍋 🥦'],
sort:['Lege das Spielzeug in die Kiste','🧸 🪀 🪁 🧩','🧦 🍏 🥄']
}
const studioKeys=['ice','feed','band']
const topicKey=k=>({ice:'shop',feed:'topic_logic',band:'music'})[k]||'topic_'+k
function generate(id,l){
 if(studioKeys.includes(id))return studioRound(id,l)
 const n=l+2, max=[5,10,20][l],rand=m=>1+Math.floor(Math.random()*m)
 const choice=(title,cue,answer,others)=>({title,cue,answer:[answer],items:mix([answer,...mix(others).slice(0,n-1)])})
 const num=(title,cue,a)=>choice(title,cue,a,Array.from({length:7},(_,i)=>Math.max(0,a-3)+i).filter(x=>x!==a))
 const order=(title,cue,answer,items=answer,any=false)=>({title,cue,answer,items:mix(items),any})
 if(quiz[id]){let [title,...pool]=quiz[id], [cue,a,...rest]=pick(pool).split('|');return choice(title,cue,a,rest)}
 if(seq[id]){let [title,...pool]=seq[id],a=pick(pool).slice(0,n);if(id==='moves')a=mix(a);if(id==='launch')a=pool[0].slice(-n);return order(title,['moves','build'].includes(id)?a.join(' → '):'① → ② → …',a)}
 if(baskets[id]){let [title,yes,no]=baskets[id],a=mix(yes.split(' ')).slice(0,n);return order(title,id==='shop'?a.join(' '):'🧺'+' × '+n,a,[...a,...mix(no.split(' ')).slice(0,l+1)],true)}
 let x=rand(max),y=rand(x),[pic,parts]=pick(words.slice(0,[5,8,12][l])).split(' '),word=parts.replaceAll('-',''),symbols=mix(['🍒','🍏','🍋','🍇','🥝','🍑'])
 switch(id){
 case 'speak':return {...choice('Hör zu und sprich mir nach',word,pic,words.map(w=>w.split(' ')[0]).filter(x=>x!==pic)),voiceIndex:words.findIndex(w=>w.startsWith(pic+' '))}
 case 'shadow':{const figures=mix(['Kreis','Dreieck','Quadrat','Stern']);return choice('Welche Form passt in den Umriss?',figures[0],figures[0],figures.slice(1))}
 case 'shoes':return order('Binde eine Schleife', 'Schritt für Schritt', ['shoe0','shoe1','shoe2','shoe3'])
 case 'count':return num('Wie viele Enten sind hier?',x,x)
 case 'plus':{let a=rand(max-1),b=rand(max-a);return {...num('Wie viele Äpfel sind es zusammen?',a+' + '+b,a+b),a,b}}
 case 'minus':return {...num('Wie viele Äpfel bleiben?',x+' − '+y,x-y),a:x,b:y}
 case 'money':{const cost=rand([4,8,15][l])+l;return {title:'Bezahle genau den Preis.',product:pick(['🌷','🍎','🧸','🐥','🐟']),cost,cue:cost+' Franken',items:l?[1,2,5]:[1,2]}}
 case 'clock':{let h=rand(12);return choice('Wie spät ist es? Ganze Stunden',String.fromCodePoint(0x1f54f+h),h,Array.from({length:12},(_,i)=>i+1).filter(v=>v!==h))}
 case 'large':return choice('Tippe die grösste Ente an','',n,Array.from({length:n-1},(_,i)=>i+1))
 case 'numbers':return order('Ordne von klein nach gross','',Array.from({length:n+1},(_,i)=>Math.min(x,max-n)+i))
 case 'letter':return choice(l===2?'Womit beginnt das Wort?':'Womit beginnt '+word+'?',pic,word[0],[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].filter(c=>c!==word[0]))
 case 'read':return choice('Welches Wort passt?',pic,word,words.map(w=>w.split(' ')[1].replaceAll('-','')).filter(w=>w!==word))
 case 'word':return order('Baue das Wort',pic+(l<2?' '+word:''),[...word])
 case 'syllable':return num('Klatsche und zähle die Silben',pic+' '+(l===0?parts:word),parts.split('-').length)
 case 'odd':{let [a,b]=pick([['😃','😄'],['🐱','😺'],['🌝','🌚'],['🍊','🍑']]);return order('Was sieht anders aus?','🔍',[b],[b,...Array(n*3-1).fill(a)])}
 case 'pattern':{let a=symbols.slice(0,n);return order('Setze das Muster fort',a.join('')+' '+a[0]+' …',a.slice(1),a)}
 
 case 'memory':return {title:'Finde die Paare',items:mix([...symbols.slice(0,n),...symbols.slice(0,n)])}
 case 'puzzle':return order('Setze das Bild zusammen','🦊',Array.from({length:[4,6,9][l]},(_,i)=>i))
 case 'robot':return {title:'Führe den Roboter zum Stern',size:n+1,pos:0,goal:n*(n+1)+rand(n)}
 case 'music':return {title:'Spiele die Melodie nach',cue:'',items:['🔴','🟠','🟡','🟢','🔵'],answer:Array.from({length:n},()=>pick(['🔴','🟠','🟡','🟢','🔵']))}
 case 'paint':case 'trace':return {title:id==='trace'?'Fahre den Buchstaben nach':'Male dein eigenes Bild',letter:id==='trace'?pick(['ILT','EFH','AMNW'][l]):''}
 }
 throw Error(id)
}
