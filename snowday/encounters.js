jobs.lungs=[0,'Breathing sounds','Compare both sides of the chest. Hold the stethoscope until each sound finishes.','The team listens on both sides. A whistle is called a wheeze. Sound alone does not tell us why.']
equipment.push('Exam lens')
jobs.look=[16,'Skin exam','Use a lens on the practice model. Look for cuts, heat marks or anything stuck.','The team checks what caused the injury and how deep it goes before choosing care.']
labs.push(['Breathing','lungs sensor'])
const plans=[
 ['Routine screen','Record the results for the school nurse.'],
 ['Fracture care','Send the scan to the bone team. Practise fitting a cast.'],
 ['Breathing emergency','Stay with the emergency team and check oxygen again.'],
 ['Surface scrape','Clean away dirt and protect the scrape.'],
 ['Small scald','Review cooling and covering a burn with the nurse.'],
 ['Unresponsive patient','Keep the emergency team here for investigation.'],
 ['Wood splinters','A specialist removes the tiny pieces and cleans the area.'],
 ['Major bleeding','Stay with the trauma team for bleeding control and monitoring.'],
 ['Deep wound','Ask the surgical team to check for fragments and close the wound.'],
 ['Vision concern','Arrange a full exam with the eye team.'],
 ['Ear pain','Share the ear exam and temperature with the doctor.'],
 ['Possible soft tissue injury','Ask the injury team to reassess tenderness and swelling.']
]
// History, follow-up, two relevant checks, matching plan, simulated practice, reassessment.
const profiles=[
 ['I need my school health form signed.','I see the board and hear my teacher.','eyes ears',0,'pulse','The nurse recorded the school checks.'],
 ['I landed on my arm at the rink.','My forearm is swollen. I can feel my fingers.','arm pulse',1,'align cast','The bone team checked the cast and my fingers.'],
 ['Breathing got harder after a run.','We heard a whistle. They could hardly speak.','lungs sensor',2,'pulse','The team is here. Breathing is easier. We still need to watch.'],
 ['I slid on the rough ice at the rink.','I can walk easily. It stings where the skin rubbed off.','look temp',3,'wash patch','My scrape is clean and covered.'],
 ['Hot cocoa splashed on my arm.','An adult started cooling it right away.','look pulse',4,'cool press','The nurse checked the dressing. The sting has eased.'],
 ['They collapsed while we were walking.','They did not respond to their name.','pulse pressure',5,'sensor','The team is checking what happened.'],
 ['I ran my fingers along a wooden railing.','I see tiny dark lines and feel a prick.','look temp',6,'pull wash patch','The team found the slivers. My finger feels better.'],
 ['I fell skating and hurt my shin.','It hurts too much to stand. My toes feel normal.','leg pulse',1,'align cast','The specialist checked my toes after fitting the cast.'],
 ['A broken window left a deep cut.','Blood kept soaking through the cloth.','pulse sensor',7,'press pressure','The team controlled the bleeding and continues to monitor.'],
 ['My teacher asked me to get a checkup.','I hear her, but I have to sit close to read the board.','eyes ears',9,'temp','My family has a follow-up with the eye team.'],
 ['My arm caught on a broken decoration.','The bleeding stopped. A piece of the decoration is missing.','look pulse',8,'hands op stitch cut','The surgical team checked and closed the cut.'],
 ['Their breathing changed while waiting.','They cannot finish a sentence. It happened very suddenly.','sensor lungs',2,'pulse','The team has taken over and will keep watching breathing.'],
 ['My ear kept me awake.','It hurts inside and I felt hot overnight.','ears temp',10,'pulse','The doctor will review the ear exam with my family.'],
 ['I landed on my arm at the rink.','My forearm is swollen. I can feel my fingers.','arm pulse',11,'pressure','The doctor will check again. A clear scan does not explain all pain.'],
 ['I tripped at the rink and hit my leg.','My lower leg is sore and swollen.','leg pulse',11,'pressure','The doctor wants to check the swelling again.']
]
cases.push(['After school','Ear pain. Talking and drinking normally.',0],['Rink fall','Pain and swelling in an arm. Alert and breathing comfortably.',1],['Rink fall','Swollen lower leg after a fall. Alert and breathing comfortably.',1])
cases[1]=cases[13].slice();cases[5][0]='Collapse';cases[9]=cases[0].slice()
cases[3][0]='Rink fall';cases[6][1]='Sore fingertip after playing outside. Still playing happily.'
cases[4][1]='A small hot spill. Cooling already started. Awake and talking.'
const testKeys=['pulse','temp','pressure','sensor','lungs','look','arm','leg','ears','eyes']
const testNames=['Pulse','Temp','Blood pressure','Oxygen','Lungs','Skin','Arm X-ray','Leg X-ray','Ears','Vision']
const testIcons=['heart-pulse','thermometer','heart','scan-line','stethoscope','search','bone','bone','ear','eye']
const prof=()=>profiles[g.mission],needed=()=>prof()[2].split(' '),askLabels=['What happened?','What else changed?','How can I help you feel safe?']
const intro=['First rounds','Winter rush','Emergency team','Night shift']
function finding(k){
 let s=g,m=s.mission
 return ({pulse:s.bpm+' bpm',sensor:(s.oxygen||98)+'% oxygen',pressure:s.bp||'108/68 mmHg',temp:s.temp+' °C',lungs:m===2?'Wheeze on both sides':'Breath sounds on both sides',
 arm:m===13?'No break seen on this film':'Forearm fracture seen',leg:m===14?'No break seen on this film':'Lower leg fracture seen',
 ears:m===12?'Red, sore ear needs review':'No concern on this check',eyes:m===9?'Distant letters look blurry':'Read the full chart',
 look:({3:'Shallow scrape with grit',4:'Small heat mark',6:'Wood slivers seen',10:'Deep cut with fragments'})[m]||'Skin checked'})[k]||''
}
function arrive(s){let m=s.deck.shift();if(m==null)return
 let ids=range(6).filter(i=>!s.queue.some(u=>u.person===i)&&!s.recent.includes(i))
 s.queue.push({case:m,person:ids[rnd(ids.length)]})}
function taskStart(s,phase,list){s.phase=phase;s.plan=list.split(' ');s.step=0;s.view='care';resetTask(s)}
function mistake(s,text){s.miss++;s.score=Math.max(0,s.score-5);s.msg=text;return true}
function clinicAct(t,v,p){
 let s=g,m=s.mission,pr=prof(),u=unit()
 if(t==='desk'){g=clinicInit();return true}
 if(t==='advance'&&s.view==='result'&&s.lab<0&&s.shift<3){v=s.shift+1;g=s=clinicInit();t='shift'}
 if(s.view==='desk'){
 if(t==='lab'&&Number.isInteger(v)&&labs[v]){s.lab=v;s.focus=v%6;s.shift=2;s.room=1;loadCase(s,labs[v][1]);return true}
 if(t!=='shift'||!Number.isInteger(v)||v<0||v>3)return false
 Object.assign(s,{shift:v,total:3+2*v,view:'ward',focus:-1,recent:[],log:[],msg:'',pages:0})
 let sets=[[[0,9],[1,13],[2]],[[3,6],[4,10],[5,11]],[[12,9],[7,14],[8,2]],[[6,12],[10,1],[11,8]]]
 let first=sets[v].map(a=>a[rnd(a.length)])
 s.deck=shuffle(first).concat(shuffle(range(profiles.length).filter(i=>!first.includes(i))).slice(0,s.total-3))
 for(let i=0;i<3;i++)arrive(s)
 return true}
 if(s.view==='ward'){
 if(t==='select'&&s.queue.some(a=>a.person===v)){s.focus=v;s.msg='';return true}
 if(t!=='room'||![0,1,2].includes(v))return false
 if(!u){s.msg='Read the patients below. Tap one first.';return true}
 if(caseOf(u)[2]<Math.max(...s.queue.map(a=>caseOf(a)[2]))){s.focus=-1;return mistake(s,'Someone needs help sooner. Check breathing, waking and bleeding first.')}
 if(v!==caseOf(u)[2])return mistake(s,'Try the team for '+roomDesc[caseOf(u)[2]].toLowerCase()+'.')
 let emergency=v===2
 Object.assign(s,{mission:u.case,room:v,score:s.score+25,view:'notes',notes:[],asked:[],talk:-1,treated:false,missStart:s.miss,msg:'',bpm:(emergency?108:78)+rnd(5)*4,oxygen:emergency&&[2,11].includes(u.case)?92:97+rnd(3),temp:u.case===12?38.4:(366+rnd(6))/10,bp:(102+rnd(12))+'/'+(62+rnd(10))+' mmHg'})
 let right=prof()[3],other=right===1?11:right===11?1:right===9?0:right===0?9:emergency?(right===2?5:2):right===8?3:8
 s.options=shuffle([right,other,...shuffle(range(plans.length).filter(i=>![right,other].includes(i))).slice(0,s.shift>1?3:1)])
 if(emergency)taskStart(s,'call','call')
 return true}
 if(s.view==='film'&&t==='film'&&[0,1,2,3].includes(v)){let correct=filmBreak(s)?Math.floor(breakPosition(s.seed)*3/500):3;if(v!==correct)return mistake(s,'Review both bones. Look for a dark jagged line across the shaft.');s.view='report';s.score+=15;s.msg='Radiologist agrees. +15 points';return true}
 if(s.view==='care'){
 if(t==='unpick'&&s.phase==='exam'){s.view='notes';s.msg='';return true}
 let ok=skillsAct(t,v,p);if(ok&&s.view==='report'&&['arm','leg'].includes(s.plan[s.step]))s.view='film';return ok;}
 if(s.view==='report'&&t==='next'){
 let k=s.plan[s.step]
 if(++s.step<s.plan.length){resetTask(s);s.view='care';return true}
 if(s.lab>=0){s.view='result';return true}
 s.view='notes';s.msg=''
 if(s.phase==='call'){s.msg='The emergency team is here. Ask the witness for clues.';return true}
 if(s.phase==='exam'){
 s.notes.push(k)
 if(s.shift>=2&&s.notes.length===1&&s.room<2&&s.pages<(s.shift-1)){
 let who=s.queue.find(a=>a!==u&&caseOf(a)[2]===0)
 if(who){s.alert=who.person;s.view='alert';s.pages++}
 }
 return true}
 if(s.phase==='treat'){
 s.treated=true;s.recheck=pr[3]===2?'sensor':'pulse'
 s.old=s.recheck==='sensor'?s.oxygen:s.bpm;s.view='review';return true}
 if(s.phase==='review'){s.view='trend';return true}
 return false}
 if(s.view==='alert'&&t==='respond'&&[0,1,2].includes(v)){
 if(v!==2)return mistake(s,'Sudden breathing trouble needs the emergency team now.')
 let other=s.queue.find(a=>a.person===s.alert);other.case=11;other.paged=true
 s.view='notes';s.score+=15;s.msg='The trauma team has taken over. Check on that patient at your next triage.';return true}
 if(s.view==='notes'){
 if(t==='ask'&&[0,1,2].includes(v)){if(!s.asked.includes(v)){s.asked.push(v);s.score+=5}s.talk=v;s.msg='';return true}
 if(t==='test'&&Number.isInteger(v)&&testKeys[v]){
 let k=testKeys[v]
 if(!s.asked.some(i=>i!==2)){s.msg='First ask what happened or what changed.';return true}
 if(s.notes.includes(k))return false
 if(!needed().includes(k))return mistake(s,'The supervising doctor held this order. '+testNames[v]+' isn’t one of today’s two checks. Review the story and the nurse’s note.')
 taskStart(s,'exam',k);return true}
 if(t==='assess'){
 if(s.notes.length<2||!s.asked.includes(0)||!s.asked.includes(1)){s.msg='Get both history clues and two exam results first.';return true}
 s.view='decision';s.msg='';return true}
 }
 if(s.view==='decision'){
 if(t==='chart'){s.view='notes';s.msg='';return true}
 if(t!=='plan'||!s.options.includes(v))return false
 if(v!==pr[3])return mistake(s,'The doctor paused that plan. Compare “'+finding(needed()[0])+'” with the story. What fits both?')
 s.score+=35;taskStart(s,'treat',pr[4]);return true}
 if(s.view==='review'&&t==='recheck'){
 if(s.recheck==='sensor')s.oxygen=97+rnd(2);else s.bpm-=rnd(3)*4
 taskStart(s,'review',s.recheck);return true}
 if(s.view==='trend'&&t==='trend'&&[-1,0,1].includes(v)){
 if(v!==Math.sign((s.recheck==='pulse'?s.bpm:s.oxygen)-s.old))return mistake(s,'Compare the first number with the new number. Which way did it move?')
 s.score+=20;s.msg='';s.view='closing';return true}
 if(s.view==='closing'&&t==='file'){
 s.log.push([s.focus,m,s.miss-s.missStart,s.asked.includes(2)])
 s.done++;s.recent=[s.focus,...s.recent.slice(0,1)];s.queue=s.queue.filter(a=>a!==u);arrive(s)
 s.view=s.queue.length?'ward':'result';s.focus=-1;s.msg='';return true}
 return false
}

function filmBreak(s){return s.lab>=0||[1,7].includes(s.mission)}
function breakPosition(seed){return [120,234,355][seed%3]+Math.floor(seed/3)%23}
