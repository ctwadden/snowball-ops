function nurseNote(){
 let [a,b]=needed(),hints={arm:'Look inside the forearm.',leg:'Look inside the lower leg.',look:'Inspect the skin closely.',sensor:'Check how much oxygen the blood carries.',ears:'Look inside the ear.',eyes:'Check distance sight.',pulse:'Listen to the heartbeat.',lungs:'Compare breathing sounds.',temp:'Check for fever.',pressure:'Check the force of blood in the arteries.'}
 return [a,b].map((k,i)=>g.notes.includes(k)?'✓ '+finding(k):i===0&&g.shift>=2?'Choose an exam from the story.':hints[k]).join('　')
}
function simHead(){
 let s=g
 return '<div class="bar medical">'+btn('Desk','toDesk()','glass','arrow-left')+'<span>'+(s.lab>=0?'Skills lab':intro[s.shift]+'　•　'+s.done+' / '+s.total+' cared for')+'</span><span class="tag">'+icon('star')+s.score+' pts</span></div>'
}
function caseHUD(s){
 let m=s.mission,seen=k=>s.notes.includes(k)||s.treated&&(k==='pulse'||s.room===2)
 return '<div class="erPatient">'+patient(s.focus)+'<div class="erName">'+kids[s.focus]+'　•　'+rooms[s.room]+'</div><div class="vitals"><div class="pulseTrace" style="animation-duration:'+60/s.bpm+'s"></div>'+['pulse','sensor','temp'].map((k,i)=>'<div style="color:'+['#5af4b9','#77d5ff','#ffc57c'][i]+'"><small>'+['HR · bpm','SpO₂ · %','TEMP · °C'][i]+'</small><strong>'+(seen(k)?[s.bpm,s.oxygen,s.temp][i]:'– –')+'</strong></div>').join('')+'</div></div>'
}
function clinic(){
 let s=g,v=s.view,d=s.shift,L=s.lab>=0,head=simHead(),mb=medBtn,fb=s.msg?'<div class="hint">'+s.msg+'</div>':'',u=unit(),pr=prof()
 if(v==='desk'){
 let best=read('er4',[])
 frame('<div class="admissions"><div class="hospitalArt"><div class="shiftTitle"><small>EMERGENCY DEPARTMENT　/　SIMULATION</small><h2>Snowfall Children’s Hospital</h2><p>Interview families, choose tests and help the care team.</p></div></div><div class="shifts">'+intro.map((n,i)=>mb('<small>SHIFT '+(i+1)+'　•　'+(3+2*i)+' patients</small>'+n+'<small>'+(best[i]?'★ Best '+best[i]:['Guided shift','More tests','Urgent pages','Expert shift'][i])+'　→</small>','shift',i,'shift')).join('')+'</div><div class="bar"><h3>Skills lab</h3><small>Game only • Practise on models. Get an adult for real injuries.</small></div><div class="labList">'+labs.map(([n,list],i)=>mb(toolPic(jobs[list.split(' ')[0]][0])+n,'lab',i,'lab')).join('')+'</div></div>');return}
 if(v==='film')return readFilm(s,head,fb)
 if(v==='care'||v==='report')return careScreen(head)
 if(v==='ward'||v==='alert'){
 let urgent=v==='alert'
 frame(head+'<div class="admissions"><div class="dispatch '+(urgent?'urgent':'')+'"><h2>'+(urgent?'Urgent page':u?'Choose a room for '+kids[s.focus]:'Who needs help first?')+'</h2><p class="erText">'+(urgent?kids[s.alert]+' suddenly has trouble breathing. Which team should respond?':u?caseOf(u)[1]:'Read the waiting list. Tap the sickest patient, then a room.')+'</p>'+btn('Help','erConsult()','glass')+'</div><div class="wardMap">'+rooms.map((r,i)=>mb(dept(i)+'<span>'+roomDesc[i]+'</span>',urgent?'respond':'room',i,'bay')).join('')+'</div>'+fb+(!urgent?'<div class="waitingList">'+s.queue.map(a=>mb(patient(a.person)+'<span><b>'+kids[a.person]+' • '+(a.paged?'Team called':caseOf(a)[0])+'</b><br>'+caseOf(a)[1]+'</span>','select',a.person,'waitingCard '+(s.focus===a.person?'chosen':''))).join('')+'</div>':'')+'</div>');if(urgent)beep(950,.5);return}
 if(v==='result'){
 let best=read('er4',[])
 if(!L){best[d]=Math.max(best[d]||0,s.score);save('er4',best)}
 frame('<div class="stage"><div class="box col shiftReport"><h2>'+(L?'Skills lab complete!':'Shift report')+'</h2><div class="num">'+s.score+' pts</div><p>'+s.miss+' retries • '+(L?'Practice complete':s.done+' patients • '+s.log.filter(a=>a[3]).length+' comfort checks')+'</p>'+(L?'':s.log.map(([id,m,n,c])=>'<div class="bar"><b>'+kids[id]+'</b><span>'+plans[profiles[m][3]][0]+'</span><small>'+(n?n+' retries':'★')+'</small></div>').join(''))+(!L&&d<3?mb('Next shift','advance',0,'sun wide','arrow-right'):'')+mb('Triage desk','desk',0,'wide')+'</div></div>');win();return}
 let title='',body='',story='',note='',talk=s.room===2?'Witness':'Patient',selected=s.asked.includes(2)
 let history=pr.slice(0,2).concat(['Tell us what the team is doing.','Please let my family stay close.','Explain the checks before you start.'][s.focus%3])
 let report=()=>s.notes.map(k=>'<span>'+icon(testIcons[testKeys.indexOf(k)])+' '+finding(k)+'</span>').join('')
 if(v==='notes'){
 title='Bedside chart'
 story=s.talk<0?caseOf(u)[1]:talk+' • “'+history[s.talk]+'”'
 note='Nurse • '+nurseNote()
 body='<div class="ask">'+askLabels.map((a,i)=>mb((s.asked.includes(i)?'✓ ':'')+a,'ask',i,s.talk===i?'on':'')).join('')+'</div><div class="bar"><b>Choose two checks</b><small>'+s.notes.length+' / 2</small></div><div class="checks">'+testKeys.map((k,i)=>btn(testNames[i],"act('test',"+i+")",s.notes.includes(k)?'checked':'',testIcons[i],s.notes.includes(k))).join('')+'</div>'+mb('Choose care plan','assess',0,s.notes.length===2?'sun wide':'wide','arrow-right')
 }else if(v==='decision'){
 title='What fits the evidence?';story=pr[0]+' '+pr[1]
 body='<div class="evidence">'+report()+'</div>'+s.options.map(i=>mb('<b>'+plans[i][0]+'</b><small>'+plans[i][1]+'</small>','plan',i,'planPick')).join('')+mb('Review chart','chart',0,'wide','arrow-left')
 }else if(v==='review'){
 title='Reassess the patient';story=pr[5];note='Team’s first reading • '+s.old+(s.recheck==='sensor'?'% oxygen':' bpm')
 body=mb(s.recheck==='sensor'?'Check oxygen again':'Listen to the heart again','recheck',0,'sun wide','stethoscope')
 }else if(v==='trend'){
 title='Give your handoff';story='Tell the next nurse how the '+(s.recheck==='pulse'?'heart rate':'oxygen reading')+' changed.'
 body='<div class="compare"><div>First<strong>'+s.old+'</strong></div>→<div>Now<strong>'+(s.recheck==='pulse'?s.bpm:s.oxygen)+'</strong></div></div>'+['It went down','It stayed the same','It went up'].map((a,i)=>mb(a,'trend',i-1,'wide')).join('')
 }else{
 title='Care team report';story=pr[5];note='A number is one clue. The team also checks how the patient feels.'
 body='<h3>'+plans[pr[3]][0]+'</h3><p>'+plans[pr[3]][1]+'</p><p>'+(selected?'★ You asked about comfort.':'Next time, ask what would help the family feel safe.')+'</p>'+mb('Sign chart & return','file',0,'sun wide','check')
 }
 frame(head+'<div class="bedside">'+caseHUD(s)+'<div class="erPanel"><div class="bar"><h2>'+title+'</h2>'+btn('Help','erConsult()','glass')+'</div><div class="erText">'+story+(note?'<div>'+note+'</div>':'')+'</div>'+fb+body+'</div></div>')

}
function erConsult(){
 let v=g.view,advice=v==='ward'?'Look first for trouble breathing, uncontrolled bleeding or someone who won’t wake up. Choose the most urgent case. Then match the patient to the team.':v==='alert'?'Which room has the emergency team?':v==='notes'?'Ask the first two questions. Choose these checks for this case. '+needed().map(k=>testNames[testKeys.indexOf(k)]).join(' and ')+'. You can do them in either order.':v==='decision'?'The team is looking for this clue. '+finding(needed()[0])+'. Compare it with the choices.':v==='review'?'Repeat the check to see whether the reading changed.':v==='trend'?'If the second number is smaller, the reading went down. If it is bigger, it went up.':'Sign the chart and return to the waiting list.'
 modal('<h2>Ask the nurse</h2><p>'+advice+'</p>'+btn('Thanks','dismiss()','wide blue'))
}
function film(s){
 const arm=s.plan[0]==='arm',hasBreak=[1,7].includes(s.mission),y=145+s.seed%195,x=s.seed%2?247:309
 let bones=[247,309].map((a,i)=>{
 let d=i?16:arm?20:29,f=i?1:-1
 return '<g transform="translate('+a+' 0) scale('+f+' 1)"><path d="M -'+d+' 80 C -44 20 45 20 '+d+' 100 Q '+(d-9)+' 240 '+(d+6)+' 388 C 48 451 -50 443 -'+d+' 393 Q -'+(d-10)+' 252 -'+d+' 80 Z" fill="url(#boneShade)" stroke="#ecf7ff" stroke-width="3"/><path d="M -22 67 Q 0 73 25 69 M-22 407 Q 0 402 25 408" stroke="#7995a7" stroke-width="3" fill="none"/></g>'
 }).join('')
 let crack=hasBreak?'<path d="M'+(x-24)+' '+(y-8)+'l20 14 12 -13 17 17" fill="none" stroke="#081824" stroke-width="6"/>':''
 return '<div class="film"><svg viewBox="0 0 500 500"><defs><linearGradient id="boneShade"><stop stop-color="#d7ebff"/><stop offset=".5" stop-color="#63849b"/><stop offset="1" stop-color="#d7ebff"/></linearGradient></defs><path d="M171 0 Q206 217 179 500 H372 Q335 271 378 0Z" fill="#c4eeff18"/>'+bones+crack+'<text x="22" y="45" fill="white" font-size="18">SIM • '+(arm?'FOREARM':'LOWER LEG')+'</text></svg>'+[0,1,2].map((n)=>btn(['Upper','Middle','Lower'][n],"act('film',"+n+")",'filmBand')).join('')+'</div>'
}
function readFilm(s,head,fb){
 frame(head+'<div class="bedside">'+film(s)+'<div class="erPanel"><h2>Read the X-ray</h2><p>The radiologist wants your first impression. Look for a dark zigzag across a bone. Tap the section with the break, or choose “No break seen”.</p><p>This is a simplified model. A specialist checks the real scan.</p>'+fb+medBtn('No break seen','film',3,'blue wide')+'</div></div>')
}
