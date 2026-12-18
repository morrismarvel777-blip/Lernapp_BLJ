// Baumhaus, 1100 × 650. Alle Standflächen und die Gegenstände teilen das Koordinatensystem.
const roomStyles=[
 ['Holz',['#ebb16c','#d6884c','#c77741'],['#a9572e','#df9552','#f8b763'],['#43bcad','#217f86']],
 ['Dschungel',['#accd6b','#76aa5a','#418364'],['#62452a','#b88050','#edb574'],['#ffcc67','#cf632d']],
 ['Schneehütte',['#effbff','#b4d9f5','#84bad6'],['#72849d','#accddd','#eefbff'],['#d35854','#9b3753']],
 ['Unterwasserwelt',['#61dbd2','#3fb3c9','#0f769a'],['#285985','#56babc','#acdcb6'],['#ffaf9f','#dd5572']],
 ['Weltraum',['#58568d','#424879','#252d5b'],['#1f2649','#455585','#7ba0c3'],['#9b96ea','#6a52b6']]
]
function viewOutside(theme){
 const sky=c=>box(354,56,322,312,c)
 if(theme===1)return sky('#99e4ce')+dot(569,132,45,'#ffec89')+
  shape('M355 213Q416 156 472 212Q570 257 689 171V374H350Z','#45ad79')+
  repeat(6,i=>group(365+i*58,344-i%3*25,1,line('M0 0Q-21-110 0-162','#744726',13)+
   repeat(7,j=>group(0,-162,1,shape('M0 0Q22-48 89-9Q48-15 0 0',j%2?'#126553':'#258c52'),j*50)),i%2?13:-12))+
  group(475,168,1.25,oval(0,0,17,29,'#e75043')+dot(4,-19,15,'#f95640')+dot(9,-23,4,ink)+shape('M17-22Q40-18 19-8Z','#ffbe22')+oval(-7,5,13,19,'#147c9a'),18)
 if(theme===2)return sky('#7bbae2')+dot(569,131,42,'#ffefd5')+
  shape('M350 251L451 114L514 211L575 158L700 289V370H350Z','#6990b1')+
  shape('M403 179L451 114L488 171L460 158L452 174L436 154ZM548 181L575 158L612 197L584 184L577 193Z',milk)+
  oval(530,321,209,85,'#f8fcff')+repeat(5,i=>use('pine',393+i*55,278+i%2*34,.57+i%3*.19))+
  repeat(58,i=>dot(365+(i*97)%301,69+(i*i*11)%269,1.5+i%3,'#fff'))
 if(theme===3)return sky('#1879a9')+shape('M380 68H518L411 323H350ZM544 65H590L480 329H452Z','#9bfbff44')+
  oval(511,354,169,70,'#e8ba77')+repeat(9,i=>group(380+i*33,331,1,line('M0 0Q22-37 7-79M12-30L32-57M7-48L-6-63',i%2?'#ff7a65':'#41bea5',9)))+
  repeat(3,i=>group(466+i*52,140-i%2*41,.65,fishPic,i*6))+
  repeat(12,i=>dot(410+(i*43)%210,95+(i*37)%177,3+i%7,'#c0f8ff99'))
 if(theme===4)return sky('#171b4c')+repeat(73,i=>dot(359+i*43%312,64+i*i*47%299,1+i%3,'#fffbe5'))+
  group(543,168,1,dot(0,0,55,'#f29975')+line('M-43-21Q-14-6 46-20M-31 34Q0 43 31 35','#fbd493',9)+
    line('M-52-12C-185 17 169 17 56-12','#ffdf96',8),-21)+dot(421,239,28,'#9fd5ee')+
  repeat(4,i=>group(416+i*56,135+i*85%156,.16,starPic))
 return ''
}
function cabinInterior(theme=0){
 const [,wood,base,mat]=roomStyles[theme]||roomStyles[0]
 const brown='#633320',dark='#532c22',honey='#ffd184',cream='#fff1bd'
 const side=`<linearGradient id="sideLight"><stop stop-color="#58291f" stop-opacity=".5"/><stop offset=".25" stop-color="#eb9336" stop-opacity="0"/><stop offset=".5" stop-color="#ffffc1" stop-opacity=".35"/><stop offset=".77" stop-color="#f8a542" stop-opacity=".04"/><stop offset="1" stop-color="#663222" stop-opacity=".55"/></linearGradient>`
 const glow=(name,col)=>`<radialGradient id="${name}"><stop stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`
 const paint=side+glow('sunShine','#fff8b4')+glow('bulb','#ffdc60')+
 grad('boards',...wood)+grad('floor',...base)+
 grad('boardEdge','#ffde91','#f1a448','#bd6134')+grad('sill','#d77c40','#913f20')+
 grad('blueDay','#4dbbeb','#a0ebfd','#fff5cc')+grad('awning','#6d3524','#b36235','#9a4526')+
 grad('trunk','#723520','#a35832','#6a3426')+grad('rug',...mat)+
 '<clipPath id="roundGlass"><circle cx="514" cy="213" r="144"/></clipPath>'
 const nail=(x,y)=>dot(x,y,5,'#753719')+dot(x,y-1,3.7,'#ad5f30')+dot(x-1,y-2,1.8,'#faca75')
 const knot=(x,y,w)=>group(x,y,w,oval(0,0,22,6,'#9c432232')+oval(0,-1,12,3,'#97422344')+line('M-54 0Q-30-1-16-7Q0-15 28-5Q42 0 67-1','#a1442535',2)+line('M-40 1Q-18 13 6 10Q36 6 40 3','#ffe8a53d',2))
 const wall=repeat(8,i=>group(0,i*59,1,box(0,0,1100,60,'url(#boards)')+box(0,0,1100,4,theme?'#30295965':'#9b502b')+box(0,4,1100,3,theme?'#ffffff65':'#ffce80')+
   line('M10 17Q162 10 224 23T526 22T886 19T1122 22M0 38Q166 49 365 38T950 44T1180 40','#ffe09a44',2)+
   line('M31 29Q128 36 249 31M650 50Q793 38 918 52M773 16Q918 5 1079 15','#84351829',2)+
   knot(90+i*163%236,29+i%3*6,.8)+knot(755+i*121%300,37-i%4*4,1.1)+nail(54,32)+nail(1045,32)))
 const floor=box(0,463,1100,187,'url(#floor)')+
   [493,531,584,645].map(y=>box(0,y,1100,3,'#a65a32')+box(0,y+3,1100,3,'#ffcf7780')).join('')+
   repeat(4,j=>repeat(5,i=>group(i*302-190+(j%2)*145,[463,496,534,587][j],1,
    line('M0 0l'+(i-2)*11+' '+[30,35,50,58][j],'#a65a32',3)+line('M24 10Q117 17 174 9T276 14M50 22Q110 18 149 23T272 20','#ffe7a644',2))))+
   knot(870,611,.98)+knot(264,574,.8)+knot(88,634,1.4)+knot(803,513,.7)+knot(32,510,.8)+
   box(0,456,1100,39,'#76341f4d')+box(0,446,1100,37,brown,3)+box(0,449,1100,30,'url(#sill)')+box(0,449,1100,5,honey)+
   box(0,0,1100,650,'url(#sideLight)')
 const post=shape('M-10 0L86 0Q29 88 51 243T84 483L-10 537Z','url(#trunk)',dark,6)+
   line('M56 10Q19 88 41 240T59 478','#e38c48',6)+line('M36 0Q5 95 23 163T37 317Q44 440 28 483','#552a244d',9)+
   shape('M3 28Q20 165 47 192Q51 106 185 33Z','url(#awning)',brown,6)+line('M52 170Q61 91 178 28','#d78040',5)
 const rafters=post+'<g transform="translate(1100) scale(-1 1)">'+post+'</g>'+
   shape('M0-4H1100V76Q540 5 0 79Z','#6e2f1f44')+shape('M0-5H1100V61Q539-6 0 64Z','url(#awning)',dark,6)+
   line('M0 52Q530-12 1100 48','#efad63',5)+line('M8 23Q202 14 264 10M820 5Q1011 14 1122 31','#5c2c20',4)+nail(77,27)+nail(1024,24)
 const glass=viewOutside(theme)||box(365,66,299,293,'url(#blueDay)')+dot(576,154,70,'url(#sunShine)')+dot(576,154,24,'#fff7aa')+
   shape('M371 161Q401 149 421 157Q426 139 440 144Q456 120 475 147Q498 145 501 163Z M548 191Q567 180 580 185Q593 163 613 176Q644 165 665 191Z','#fffcdf')+
   shape('M352 278L443 177L496 230L535 189L609 257L682 199V386H344Z','#4694b1')+
   shape('M391 236L443 177L458 192L440 190L446 211L429 203L426 217L417 212Z M501 225L535 189L567 219L539 210L533 217L528 207Z','#fffde6')+
   shape('M445 177L496 230L471 258L478 224Z M535 189L608 257L573 262Z','#317599')+
   shape('M350 287Q427 228 491 260Q568 226 686 232V368H355Z','#81bf68')+
   shape('M366 288Q484 219 691 321V385H359Z','#bade62')+
   group(568,268,.27,cottage())+group(598,268,.13,use('pine'))+
   repeat(7,i=>use('pine',365+i*17,315+i%3*7,.62-.055*i))+
   repeat(5,i=>use('pine',611+i*16,338-i*7,.37+i*.07))+
   line('M465 117q6-3 11 4q3-7 11-7M492 137q4-2 8 2q3-6 9-6','#26647e',2.6)+
   shape('M372 252L478 66H504L372 293Z M387 313L515 66H527L399 314Z','#fffdeb42')+
   line('M514 55V360M345 213H663','#713821',14)+line('M511 55V360M345 210H663','#f1aa58',5)
 const pane=dot(514,222,171,'#8c41284a')+dot(514,213,168,brown)+dot(514,212,163,'url(#boardEdge)')+
   dot(514,213,151,'#703622')+'<g clip-path="url(#roundGlass)">'+glass+'</g>'+
   repeat(8,i=>group(514,213,1,nail(0,-157),i*45+22.5))+
   shape('M442 260L519 265L350 555L94 578Z','#fff0ac23')+shape('M555 242L629 236L838 567L631 584Z','#fff0ac29')
 const bracket=shape('M0 0V46Q0 54 9 50L57 0Z','#a65a33',brown,4)+line('M9 36L42 3','#e8944e',4)+nail(9,14)
 const shelf=(x,y)=>group(x,y,1,box(-3,4,261,31,'#732e214d',10)+group(22,13,.83,bracket)+'<g transform="translate(233 13) scale(-.83 .83)">'+bracket+'</g>'+
   shape('M9-5H246L257 2V16Q257 21 251 21H5Q0 21 0 15V1Z','url(#sill)',brown,4)+
   box(2,0,253,5,'#f9b260',2)+shape('M10-4H246L254 1H2Z',honey)+line('M32 11Q80 9 115 13T225 11','#e78743',2)+nail(13,11)+nail(242,11))
 const rack=box(714,293,335,55,'#63221645',14)+box(712,285,336,54,brown,14)+box(716,289,328,46,'url(#boardEdge)',11)+
   line('M726 299H1032','#fff2b9',3)+nail(728,313)+nail(1031,313)+repeat(4,i=>group(764+i*77,311,1,
    dot(3,6,15,'#87372870')+line('M0 4V-9',brown,13)+dot(0,-6,12,brown)+dot(0,-8,9,'#c4773f')+dot(-2,-11,4,honey)))
 const book=(y,c,h)=>group(0,y-h,1,box(-1,-1,20,h+2,brown,3)+box(1,1,16,h-2,c,2)+box(4,3,3,h-6,'#ffffff50')+
   box(1,7,16,4,cream)+box(1,h-12,16,3,cream))
 const books=group(81,400,1,book(0,'#247c84',78)+group(19,0,1,book(0,'#dc5540',66))+group(37,0,1,book(0,'#f4aa24',74),13))
 const rug=oval(534,558,274,77,'#71352455')+oval(534,551,269,77,'#583526')+oval(534,550,265,73,'url(#rug)')+
   oval(534,549,254,67,'#b3ebb5')+oval(534,549,249,65,'#1f8081')+oval(534,549,214,55,'#fbe8a6')+oval(534,549,207,52,'url(#rug)')+
   repeat(44,i=>{const angle=i*Math.PI/22;return group(534+Math.sin(angle)*231,549+Math.cos(angle)*60,1,shape('M-10 0L0-4L10 0L0 4Z',i%2?'#ffd675':'#c9ffe4'),-i*180/22)})+
   oval(534,546,145,27,'#15575c46')
 const leaf=shape('M0 0Q-12-33 30-32Q31-4 0 0','#36814c','#28553b',2)+shape('M0-1Q-6-23 29-31Q10-19 0-1','#93bd3e')+line('M0-1L16-18','#bdde70',1.6)
 const green=theme===4?repeat(6,i=>group(15+i*42,39+(5-i)*11,.28,starPic)):theme===2?
  repeat(10,i=>shape('M'+(i*24)+' 25l12 '+(44+37*Math.sin(i))+'l14 -'+(44+37*Math.sin(i))+'Z','#ddfbff')):theme===3?
  repeat(8,i=>dot(30+i*23,142-i*13,7+i%4*4,'#a5edf6bb')):line('M-6 192Q9 79 61 44T213-5','#335523',5)+
   repeat(11,i=>{let t=i/10;return group(t*t*191,200*(t-1)**2,1.05+i%3*.23,leaf,i%2?112:10)})+
   repeat(6,i=>group(i*32,18-i*4,1.32,leaf,102-i%3*26))
 const lights=repeat(4,i=>group(30+260*i,6,1,
   line('M0 0Q130 '+(i===0||i===3?140:63)+' 260 0','#462c22',4)+
   repeat(5,j=>{const t=(j+.6)/5;return group(t*260,t*(1-t)*(i===0||i===3?280:126),1,
    box(-4,0,8,14,'#492a1a',3)+dot(0,18,23,'url(#bulb)')+oval(0,17,6.5,8.5,'#ffe47a')+dot(-1,15,4,'#fffce1'),(t-.5)*24)})))
 return '<defs>'+paint+'</defs>'+wall+floor+rafters+pane+lights+green+'<g transform="translate(1100) scale(-1 1)">'+green+'</g>'+
  shelf(66,237)+shelf(66,403)+books+rack+rug
}
