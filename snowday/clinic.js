const rooms=['Behind the Curtain','Room 2','Trauma Room 3'],roomDesc=['Small injuries & checkups','Stable patients who need more care','Emergency help now'],kids=['Maya','Leo','Zoe'],roomInk=['#057663','#135abd','#bc2e54']
const tasks={
help:['Call for help','What should you do first in this emergency?',['Wait for the next shift','Call the emergency team','Start an eye test'],1,'The emergency team takes over right away. In real life, get an adult and call 911 for an emergency.'],
heart:['Heart check','Choose the tool that lets you hear a heartbeat.',['Stethoscope','Thermometer','Eye chart'],0,'A stethoscope lets us hear sounds inside the body, like a beating heart.'],
pulse:['Listen closely','Touch the glowing spot on the chest and hold until the heart fills up.','pulse',0,'You heard a heartbeat. Heart rate is the number of beats in one minute.'],
count:['Pulse puzzle','The monitor counted 20 beats in 15 seconds. How many beats in one minute?',['20 bpm','40 bpm','80 bpm'],2,'Four groups of 15 seconds make a minute. Four times 20 is 80 beats per minute.'],
ear:['Ear exam','Which tool shines a light so a doctor can see inside an ear?',['Bandage','Otoscope','Stethoscope'],1,'The light and magnifier on an otoscope help a clinician see the eardrum.'],
look:['Ear check','Find both ears. Hold the light over each ring until the circle fills.','ears',0,'A doctor checks both ears to compare them. Never put things in your own ears.'],
eyes:['Eye chart','Read the highlighted row. Tap the matching letters below.','eyes',0,'An eye chart checks how clearly you can see shapes at a distance. This is a pretend chart.'],
comfort:['Kind words','Your patient looks worried. What could you say?',['Stop worrying.','I’ll explain each step. You can ask me questions.','Hurry up!'],1,'Explaining what comes next helps patients feel safe.'],
clean:['Clean hands','Before a routine exam, what comes first?',['Choose a sticker','Clean your hands','Put on a cast'],1,'Clean hands help keep germs from spreading.'],
rinse:['Clean the scrape','The little scrape has stopped bleeding. Wash away all the dirt with the water tool.','wash',0,'Clean running water helps rinse dirt out of a small scrape.'],
dress:['Cover the scrape','Drag the clean plaster from the tray to the dotted outline.','patch',0,'A clean dressing helps protect a small cut while it heals.'],
cool:['Burn care','A grown-up is helping with a small heat burn. What can cool it safely?',['Butter','Ice cubes','Cool running water'],2,'Cool running water helps remove heat. Never put ice or butter on a burn. Always get an adult.'],
water:['Cooling station','Move the water drops across the warm spots on the practice pad.','cool',0,'The game speeds up time. Real burns need an adult to help and decide what care is needed.'],
splinter:['Splinter lab','On the practice pad, drag each splinter from its blue ring to its green ring.','pull',0,'A splinter is a tiny piece of material under the skin. Ask an adult for help with a real splinter.'],
xray:['Imaging','Which picture helps a doctor see a break inside a bone?',['X-ray','Eye chart','Photo of the skin'],0,'An X-ray helps the doctor see the bones inside an arm or leg.'],
arm:['Arm X-ray','Find the break in the forearm. Tap the zigzag gap on the scan.','arm',0,'A fracture means a broken bone. Leave it still and get an adult to help.'],
leg:['Leg X-ray','Find the break in the lower leg. Tap the zigzag gap on the scan.','leg',0,'Lower legs have two long bones. The larger one is called the tibia.'],
cast:['Cast room','The doctor has set the bone. Swipe across each stripe on the model to finish the cast.','cast',0,'A cast holds the injured part still so the bone can heal. Only the care team sets bones.'],
stitch:['Stitch lab','Drag from each glowing blue dot to its gold partner on the practice pad.','stitch',0,'Doctors use stitches to hold the edges of a cut together as it heals.'],
op:['Steady hands','Guide the star through the channel to the green circle. Stay off the red edges!','op',0,'Surgeons practise precise movements on models before caring for people.'],
scan:['Monitor match','The team is helping. Which trace matches the patient’s monitor?','trace',0,'Monitors help the team keep track of changes. Matching a shape is just a game, not a diagnosis.'],
report:['Nurse handoff','What should you tell the next nurse first?',['The change in breathing','The colour of the bed','The room decorations'],0,'The next nurse needs to hear about important changes right away.'],
check:['Check again','A waiting patient suddenly has trouble breathing. What should happen?',['Keep the old order','Finish all checkups first','Alert the emergency team now'],2,'Triage can change. Tell the team immediately when someone gets worse.']}
const shifts=[
[['Routine checkup. Feeling well.','clean heart pulse eyes'],['Fell skating. A sore, swollen arm. Awake and breathing normally.','comfort xray arm cast'],['Struggling to breathe. Needs help now.','help scan report']],
[['A tiny scrape. Bleeding has stopped.','clean rinse dress'],['A small hot drink burn. Awake and talking normally.','cool water comfort'],['Collapsed and won’t wake up.','help heart pulse scan']],
[['Ear checkup. No pain today.','ear look eyes'],['Leg injured on a slide. Cannot stand. Breathing normally.','xray leg cast comfort'],['Heavy bleeding that won’t stop.','help scan op stitch']],
[['A tiny splinter. Playing happily.','clean splinter dress'],['A deep cut. Bleeding is controlled. A doctor needs to close it.','comfort stitch check'],['Suddenly struggling for air in the waiting area.','help report pulse count scan op']]
]
const labs=[['Heart rate','heart pulse count'],['Ears & eyes','ear look eyes'],['Splinters','splinter'],['Cuts','rinse dress'],['Burns','cool water'],['Broken arm','xray arm cast'],['Broken leg','xray leg cast'],['Stitches','stitch'],['Surgery','op stitch']]
function clinicInit(){return {id:3,view:'desk',shift:0,score:0,miss:0,round:0,done:0,select:-1,seed:rnd(600),lab:-1}}
function beginTasks(list){g.list=list.split(' ');g.step=0;g.parts=0;g.view='care';g.feedback='';g.penalty=0}
function medResult(ok,reason){if(!ok){g.feedback=reason;g.miss++;g.penalty=Math.min(15,(g.penalty||0)+5);return true}
g.score+=25-(g.penalty||0);g.earned=25-(g.penalty||0);g.penalty=0;g.feedback=reason;g.view='explain';return true}
function clinicAct(t,v,p){
let s=g;if(t==='desk'){g=clinicInit();return true}
if(t==='shift'&&Number.isInteger(v)&&shifts[v]){g={...clinicInit(),shift:v,view:'triage',order:shuffle([0,1,2]),who:shuffle([0,1,2])};return true}
if(t==='lab'&&Number.isInteger(v)&&labs[v]){g={...clinicInit(),lab:v,shift:2,patient:v%3};beginTasks(labs[v][1]);return true}
if(s.view==='triage'&&Number.isInteger(v)&&v>=0&&v<3){
if(t==='select'&&s.select<0){if(v!==2-s.done)return medResult(false,s.done===0?'Who needs emergency help right now?':'Look for the injury that needs more care before a small injury or checkup.')
s.select=v;s.feedback='';return true}
if(t==='room'&&s.select>=0){if(v!==s.select)return medResult(false,'Try again. Look for the room marked “'+roomDesc[s.select]+'”.')
s.patient=s.who[v];let penalty=s.penalty||0;beginTasks(shifts[s.shift][v][1]);s.view='assigned';s.earned=25-penalty;s.score+=s.earned;s.penalty=0;return true}}
if(t==='enter'&&s.view==='assigned'){s.view='care';return true}
if(s.view==='care'){let item=tasks[s.list[s.step]];if(t==='try'&&Array.isArray(item[2])&&Number.isInteger(v)&&v>=0&&v<=2)return medResult(v===item[3],v===item[3]?item[4]:'Take another look. '+item[1])
if(t==='part'&&typeof item[2]==='string'&&s.parts<12){s.parts++;return true}
if(t==='task'&&typeof item[2]==='string')return medResult(true,item[4])
if(t==='oops')return medResult(false,'Slow and steady. Try that part again.')}
if(s.view==='explain'&&t==='next'){s.feedback='';s.parts=0;s.seed=rnd(600);if(++s.step<s.list.length)s.view='care'
else if(s.lab>=0||++s.done===3)s.view='result'
else{s.view='triage';s.select=-1}return true}
return false}
function medBtn(label,t,v=0,c='blue wide',i=''){return btn(label,"act('"+t+"',"+v+")",c,i)}
function dept(i){return '<div class="roomTitle" style="--room:'+roomInk[i]+'">'+icon(['bandage','stethoscope','heart-pulse'][i])+rooms[i]+'</div>'}
const patient=i=>'<img src="p'+i+'.webp" alt="'+kids[i]+'">'
function clinic(){
let s=g,v=s.view,d=s.shift,L=s.lab>=0,head='<div class="bar medical"><div class="row">'+btn('Desk','toDesk()','glass','arrow-left')+'<span>'+(L?'Skills lab':'Shift '+(d+1)+' • '+(Math.min(s.done+1,3))+' of 3')+'</span></div><span class="tag">'+icon('star')+s.score+' points</span></div>'
let feedback=s.feedback?'<div class="hint">'+s.feedback+'</div>':''
if(v==='desk'){let best=read('med',[])
frame('<div class="ward box"><div class="intro"><img class="doctor" src="doc.webp" alt=""><div class="col"><h2>Welcome to triage</h2><p>Be the nurse at the front desk. See who needs help first, choose a room, then join the doctor for treatment.</p><small>Play pretend only. Always get an adult for real injuries.</small></div></div><div class="shifts">'+['First rounds','Wound care','Emergency team','Chief resident'].map((n,i)=>medBtn('<small>SHIFT '+(i+1)+'</small>'+n+'<small>'+(best[i]?'★ Best '+best[i]:'Start shift →')+'</small>','shift',i,'shift')).join('')+'</div><h3>Skills lab</h3><div class="wrap">'+labs.map(([n],i)=>medBtn(n,'lab',i,'lab',['heart-pulse','ear','crosshair','bandage','droplets','bone','bone','scissors','stethoscope'][i])).join('')+'</div>');return}
if(v==='triage'){
let question=s.select<0?'Who needs help first?':'Where should '+kids[s.who[s.select]]+' go?'
let cards=s.order.filter(i=>i<=2-s.done).map(i=>medBtn(patient(s.who[i])+'<div><h3>'+kids[s.who[i]]+'</h3><p>'+shifts[d][i][0]+'</p></div>','select',i,'caseCard '+(s.select===i?'chosen':s.select>=0?'dim':''))).join('')
frame(head+'<div class="box ward"><h2>'+question+'</h2><p>'+(s.select<0?'Triage means the sickest patient goes first, even if they arrived last.':'Tap a room to send your patient there.')+'</p><div class="triage">'+cards+'</div>'+feedback+'<div class="rooms">'+rooms.map((n,i)=>btn(dept(i)+'<small>'+roomDesc[i]+'</small>',"act('room',"+i+")",'door','',s.select<0)).join('')+'</div></div>');return}
if(v==='result'){let best=read('med',[]),score=s.score,max=25*(L?s.list.length:3+shifts[d].reduce((a,b)=>a+b[1].split(' ').length,0));if(!L){best[d]=Math.max(best[d]||0,score);save('med',best)}
frame('<div class="stage"><div class="box col result"><h1>★ ★ ★</h1><h2>'+(L?'Lab complete!':'Three patients cared for!')+'</h2><div class="num">'+score+' / '+max+'</div><p>'+(!s.miss?'Perfect round!':'You kept trying. Every patient got care.')+'</p>'+(!L&&d<3?medBtn('Next shift','shift',d+1,'sun wide','arrow-right'):'')+medBtn('Play again',L?'lab':'shift',L?s.lab:d)+medBtn('Triage desk','desk',0,'wide')+'</div></div>');win();return}
let item=tasks[s.list[s.step]],asking=Array.isArray(item[2]),ex=v==='explain',assigned=v==='assigned'
let left=assigned||asking||ex?'<div class="bed">'+patient(s.patient)+'</div>':'<div id="procedure"></div>'
let title=assigned?'Good call!':ex?'Well done!':item[0],desc=assigned?['Minor care can wait until the urgent cases are safe.','This patient needs treatment and is stable enough for Room 2.','An emergency comes first. The emergency team is here to help.'][s.select]:ex?s.feedback:item[1]
let options=assigned||ex?'<span class="tag">+'+s.earned+' points</span>'+medBtn(assigned?'Open room':s.step+1<s.list.length?'Continue':L?'Lab results':s.done===2?'Shift results':'Back to triage',assigned?'enter':'next',0,'sun wide','arrow-right'):asking?shuffleAnswers(item):'<div id="progress" class="tag">Your turn</div>'
frame(head+'<div class="procedure"><div class="playArea">'+left+'</div><div class="box col chart">'+(L?'<span class="tag">Practice model</span>':dept(s.select))+'<div class="row">'+patient(s.patient)+'<div>'+kids[s.patient]+'<br><small>'+(assigned?'Patient assigned':'Task '+(s.step+1)+' of '+s.list.length)+'</small></div></div><h2>'+title+'</h2><p>'+desc+'</p>'+options+(ex?'':feedback)+'</div></div>')
if(!asking&&!ex&&!assigned)procedure(item[2]);if(ex||assigned){beep(680);setTimeout(()=>beep(960),130)}}
function shuffleAnswers(a){let b=[0,1,2];if(g.seed%2)b.reverse();b.push(...b.splice(0,g.seed%3));return b.map(i=>medBtn(a[2][i],'try',i,'wide')).join('')}
function toDesk(){modal('<h2>End this round?</h2><p>You’ll keep your best completed shift scores.</p>'+btn('Triage desk',"dismiss();act('desk')",'wide blue')+btn('Keep playing','dismiss()','wide'))}
function procedure(type){
let el=$('#procedure'),seed=g.seed,hard=g.lab<0?g.shift:2,complete=()=>act('task'),oops=()=>{beep(195);act('oops')},progress=t=>$('#progress').textContent=t
let timer,finished=false,step=0,total=1,hold=0,down=false,point,items=[],removed=new Set()
clean=()=>{finished=true;clearInterval(timer)}
const pic=patient(g.patient),blue='#146be4',white='#fff',gold='#ffbc20',mint='#00ac89',navy='#12417d'
const dot=(x,y,r,c,e='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+e+'/>'
const ring=(x,y,r,c=blue)=>dot(x,y,r,c+'40','stroke="white" stroke-width="7"')+dot(x,y,r,'none','stroke="'+c+'" stroke-width="5" stroke-dasharray="9 5"')
const line=(x,y,X,Y,c,w=6,e='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'" '+e+'/>'
const txt=(x,y,t,f=25,c=navy)=>'<text x="'+x+'" y="'+y+'" font-family="Pop" text-anchor="middle" font-size="'+f+'" fill="'+c+'">'+t+'</text>'
const path=(d,c,w)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
const label=(x,y,s)=>dot(x,y,23,white)+txt(x,y+9,s,27)
const pill=(x,y,w,h,c,r=15)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
function pad(){return pill(46,82,408,330,'#b66b58',48)+pill(46,69,408,330,'url(#skin)',48)+txt(250,465,'PRACTICE PAD',21)}
const defs='<defs><linearGradient id="skin" x2="0.3" y2="1"><stop stop-color="#ffe5bb"/><stop offset="1" stop-color="#efa177"/></linearGradient><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#7ddfff" opacity=".14" stroke-width="2"/></pattern></defs>'
let faceMode=['pulse','ears'].includes(type)
el.innerHTML=(faceMode?pic:'')+'<svg viewBox="0 0 500 500">'+defs+'<g id="display"></g></svg>'
const display=$('#display')
function next(){beep(710+step*50);point=null;down=false;if(++step>=total){finished=true;complete()}else if(mode==='net'){finished=true;act('part')}else{progress(step+' / '+total);draw()}}
if(mode==='net'&&['cast','pull','stitch','ears','eyes','trace'].includes(type)){step=g.parts;if(step)progress(step+' done together')}
if(type==='trace'||type==='eyes'){
total=type==='eyes'?3:1+Math.floor(hard/2)
let options=type==='eyes'?['O K V','C R T','T K O','R V C','V O R','K T C']:['M0 50H30L45 35L62 65L75 50H108L122 14L139 88L154 50H200','M0 50H38L54 10L74 85L89 50H130L142 31L164 50H200','M0 50H30L52 25L76 50L104 25L132 50L156 77L181 50H200']
function puzzle(){let correct=(seed+step*2)%options.length,answers=[correct,(correct+1)%options.length,(correct+2)%options.length],offset=(seed*5+step)%3;answers.push(...answers.splice(0,offset))
let trace=i=>'<svg viewBox="0 0 200 100">'+path(options[i],'#40ffd0',4)+'</svg>'
let visual=type==='eyes'?'<div class="eyeChart"><b>E</b><b>F P</b><b>L Z D</b><span style="font-size:'+(2.3-step*.45)+'em">'+options[correct]+'</span><small>P E C F D</small></div>':'<div class="ecg">'+trace(correct)+'</div>'
el.innerHTML='<div class="puzzle">'+visual+'<div class="row">'+answers.map(i=>'<button class="'+(type==='eyes'?'':'ecg')+'">'+(type==='eyes'?options[i]:trace(i))+'</button>').join('')+'</div></div>'
el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(answers[i]!==correct)return oops();beep(830);if(++step===total)complete();else if(mode==='net')act('part');else{progress(step+' / '+total);puzzle()}})}
puzzle();return}
let hit=(a,b,r=38)=>Math.hypot(a[0]-b[0],a[1]-b[1])<=r
let isX=type==='arm'||type==='leg',gap=195+seed%112,axis=type==='leg'?208:285
if(type==='ears')items=[[[170,164],[333,164]],[[146,170],[354,170]],[[165,168],[336,168]]][g.patient]
if(type==='pulse')items=[[277,284]]
if(type==='pull')items=[[128,151,224,94],[225,250,324,193],[137,348,239,291],[305,340,408,281]].slice(0,2+Math.min(2,hard))
if(type==='patch')items=[[250,415,250,211]]
if(type==='stitch')items=range(3+hard).map((j,a)=>[176+(j%2)*12,119+j*234/(2+hard),324-(j%2)*12,119+j*234/(2+hard)])
if(type==='cast')items=range(4+hard).map(j=>[161,108+j*268/(3+hard),339,108+j*268/(3+hard)])
if(type==='op')items=[ [82,400],[82,269],[241,269],[241,374],[406,374],[406,145],[283,145],[283,74],[112,74] ].slice(0,6+Math.min(3,hard))
if(['cool','wash'].includes(type))items=[[115,143],[247,117],[363,164],[175,227],[294,259],[128,333],[255,348],[386,326]].slice(0,5+hard)
total=items.length||1
let limit=35-hard*4
function draw(){
let a=items[step],d=''
if(faceMode){let [x,y]=a;d=ring(x,y,36)+dot(x,y,31,'#1ac59a','opacity="'+hold/100+'"')+txt(x,y+10,Math.floor(hold)+'%',22,white);if(hold>0)d+=pill(60,412,380,55,'#0b2a50',20)+pill(72,425,hold*3.56,29,'#4af3b4',14)}
else if(isX){d=pill(0,0,500,500,'#09294c')+pill(0,0,500,500,'url(#grid)')+txt(250,46,(type==='arm'?'FOREARM':'LOWER LEG')+'   •   X-RAY',21,'#68e4ff')
for(let x of [208,285]){let w=type==='leg'&&x===208?58:37,clr='#c5efff'
d+=line(x,104,x,398,'#4185af',w+13)+line(x,102,x,400,clr,w)+line(x,115,x,384,'#87c5df',w*.5)
for(let y of [99,401])d+=dot(x-11,y,w*.56,clr)+dot(x+11,y,w*.56,clr)}
d+=path('M'+(axis-33)+' '+(gap-12)+'l24 21 15 -22 27 21','#09294c',10)+txt(250,474,'TAP THE BREAK',18,'#68e4ff')}
else if(type==='op'){let track='M'+items.map(i=>i.join(' ')).join('L');d=pill(0,0,500,500,'#133558')+pill(0,0,500,500,'url(#grid)')+path(track,'#ff647b',limit*2+16)+path(track,'#ccf3ff',limit*2)+dot(...items.at(-1),limit,mint)+txt(...[items.at(-1)[0],items.at(-1)[1]+7],'✓',20,white);let [x,y]=point||items[0];d+=dot(x,y,20,'#11508a')+txt(x,y+11,'★',31,gold)+txt(250,468,'SURGERY SIMULATOR',20,'#a0eaff')}
else if(type==='cast'||type==='stitch'){
if(type==='stitch'){d=pad()+path('M250 92q-15 51 0 100t0 94t0 92','#b04e54',12)}
else{d=pill(168,5,164,490,'url(#skin)',68)+pill(136,67,228,351,white,47)+txt(250,461,'CAST MODEL',20)}
items.forEach(([x,y,X,Y],j)=>{if(type==='cast')d+=line(x,y,X,Y,j<step?['#8461e8','#3cb8ed'][j%2]:'#dbe9f8',259/total)
else if(j<step)d+=line(x,y,X,Y,navy,6)+dot(x,y,6,navy)+dot(X,Y,6,navy)
if(j===step){d+=ring(x,y,23)+ring(X,Y,23,gold)+line(x,y,X,Y,white,5,'stroke-dasharray="8 10"');if(point)d+=line(x,y,...point,blue,type==='cast'?27:6)}})}
else if(type==='pull'){d=pad();items.forEach(([x,y,X,Y],i)=>{if(i<step)return;if(i===step)d+=line(x,y,X,Y,'#fff',5,'stroke-dasharray="5 9"')+ring(X,Y,24,mint)+ring(x,y,26);let [u,v]=i===step&&point?point:[x,y];d+=line(u-19,v+14,u+20,v-12,'#80461c',10)+line(u-18,v+11,u+18,v-12,'#ca803d',4)})}
else if(type==='patch'){let [x,y]=point||a;d=pad()+path('M195 214Q232 188 307 222','#bd5554',7)+pill(137,163,226,96,'#ffffff60',28)+ring(250,211,40,mint)+pill(x-97,y-34,194,68,'#148ccc',30)+pill(x-31,y-34,62,68,'#b5e5ff',8)+txt(x,y+10,'♥',32,'#f34271')}
else{d=pad();if(type==='wash')d+=path('M185 198l38 22 45 -38 50 28','#c75e62',7)
items.forEach(([x,y],j)=>{if(!removed.has(j))d+=type==='cool'?dot(x,y,37,'#ff7c6155')+dot(x,y,27,'#fa694c')+txt(x,y+10,'≈',32,white):dot(x,y,21,'#965537')+dot(x+20,y-14,9,'#aa724c')+dot(x-21,y+11,8,'#794126')
else d+=dot(x,y,24,'#7be1ffbb')+txt(x,y+9,'✓',24,blue)})
if(point)d+=dot(...point,26,'#48caffb0')}
display.innerHTML=d}
function nearTrack(p){for(let i=1;i<items.length;i++){let [x,y]=items[i-1],[X,Y]=items[i],dx=X-x,dy=Y-y,t=Math.max(0,Math.min(1,((p[0]-x)*dx+(p[1]-y)*dy)/(dx*dx+dy*dy)));if(hit(p,[x+dx*t,y+dy*t],limit))return true}return false}
function move(p){if(!down||finished)return
if(faceMode){if(!hit(p,items[step],56))release();return}
if(type==='op'){let dist=Math.ceil(Math.hypot(p[0]-point[0],p[1]-point[1])/5);for(let i=1;i<=dist;i++){if(!nearTrack(point.map((v,k)=>v+(p[k]-v)*i/dist))){finished=true;return oops()}}point=p;if(hit(p,items.at(-1),limit))return complete()}
else if(type==='wash'||type==='cool'){point=p;items.forEach((a,j)=>{if(hit(p,a,43)&&!removed.has(j)){removed.add(j);beep(440+j*70);progress(removed.size+' / '+total)}});if(removed.size===total)return complete()}
else{point=p;if(hit(p,items[step].slice(2),38))return next()}
draw()}
function release(){if(finished)return;down=false;point=null;hold=0;clearInterval(timer);draw()}
function xy(e){let r=el.getBoundingClientRect();return [(e.clientX-r.left)*500/r.width,(e.clientY-r.top)*500/r.height]}
el.onpointerdown=e=>{if(!e.isPrimary||finished)return
let p=xy(e);if(isX)return hit(p,[axis,gap],42)?complete():oops()
if(!['wash','cool'].includes(type)&&!hit(p,items[step],48))return progress('Start on the glowing spot')
el.setPointerCapture(e.pointerId);down=true;point=p
if(faceMode){timer=setInterval(()=>{hold+=2;if(hold%40===2){beep(110,.17,.2);setTimeout(()=>beep(86,.16,.13),150)}if(hold>=100){clearInterval(timer);hold=0;return next()}draw()},type==='pulse'?45:25)}else move(p)}
el.onpointermove=e=>{if(e.isPrimary)move(xy(e))};el.onpointerup=el.onpointercancel=e=>{if(e.isPrimary)release()};draw()}
