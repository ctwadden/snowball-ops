// A shared shift. Only the host commits decisions and schedules lab results.
const wards9=['Curtain 1','Room 2','Trauma 3'], signs9=['Blood pressure','Temp','Pulse'], tests9=['Blood work','X-ray','Ultrasound','Listen to lungs','Check the skin','No more tests'], routes9=['ICU','Recovery','Home']
const rx9=['Breathing team','Surgery team','Fit a cast','Clean and stitch','Clean and cover','Fluids with the nurse','Remove splinters']
const next9=['Check breathing with the ICU nurse','Check the belly with the surgery team','Visit the bone clinic','Check the stitches with a nurse','Check the scrape with a grown-up','Check drinks and pee with the nurse','Check the skin with a grown-up']
const info9=[
 {room:2,m:2,sick:true,clue:'Gasping. Can only say one word.',story:'“Air…” Each breath is hard. The team is helping now. Check for a whistle in the chest.',v:['106/69','37.3',138],tests:[3],find:['You hear a whistle. The team says oxygen is still low.'],tip:'Listen for a wheeze while the team helps.',tasks:['sensor','lungs'],after:'Breathing is easier with help. The ICU team must watch every breath, day and night.',route:0,follow:'The ICU nurse says breathing is steady with support.',options:[0,5,1]},
 {room:1,m:15,sick:true,clue:'Belly hurts more and more. Feels hot.',story:'“It started near my belly button. Now it hurts low on my right.” Check the blood for clues. Use sound to see inside the belly.',v:['103/66','38.7',119],tests:[0,2],find:['Lots of white blood cells. The body may be fighting germs. We need a scan too.','The sound scan shows a swollen appendix. The surgeon says it needs to come out.'],tip:'Blood work looks for clues. An ultrasound uses sound to see inside the belly.',tasks:['hands','op','stitch','cut'],after:'The surgeon removed the sore appendix. Still sleepy after the operation. Needs a place to wake up with a nurse.',route:1,follow:'Awake now. The surgery team says the belly is healing well.',options:[1,5,3]},
 {room:1,m:1,sick:true,clue:'Fell on the ice. Holding a sore arm.',story:'“My arm really hurts when I move.” The nurse is keeping it still. Look inside to see if a bone broke.',v:['108/68','36.8',104],tests:[1],find:['The bone team found a break. The pieces line up well.'],tip:'An X-ray shows bones.',tasks:['align','cast'],after:'The bone doctor checked the cast and fingers. Pain is better. A grown-up is here and the doctor says it is safe to leave.',route:2,follow:'The bone clinic checked the cast. The break is healing.',options:[2,3,1]},
 {room:0,m:8,clue:'A cut on the knee. Bleeding stopped.',story:'“I fell on a step.” The nurse stopped the bleeding. Have a close look at the cut on the practice pad.',v:['102/64','36.9',95],tests:[4],find:['The edges stay apart. The doctor says the clean cut needs stitches.'],tip:'Use the lens to check the skin.',tasks:['wash','stitch','cut','press'],after:'The cut is closed. The doctor says it is safe to leave with family.',route:2,follow:'The nurse checked the stitches. The edges are healing together.',options:[3,2,4]},
 {room:0,m:3,clue:'A scraped elbow. Talking and playing.',story:'“I slid on the path.” The nurse checked a small scrape. Only the top of the skin is hurt. There is a little dirt.',v:['100/63','36.7',88],tests:[5],find:['The doctor agrees. No scan or blood work is needed.'],tip:'The nurse has checked the scrape. You have enough clues.',tasks:['wash','patch'],after:'The scrape is clean and covered. The doctor says it is safe to leave with family.',route:2,follow:'The family checked the scrape. It looks much better.',options:[3,4,2]},
 {room:2,m:15,sick:true,clue:'Very sleepy. Hard to wake up.',story:'“He kept throwing up,” says Dad. The team is already giving care. Check the salts in his blood.',v:['84/51','38.1',132],tests:[0],find:['The salt levels are off. The doctor says he lost too much water and needs more fluid through a tiny tube.'],tip:'Blood work can check salt levels. The team keeps helping while we wait.',tasks:['pressure','sensor'],after:'Awake and talking again. The doctor wants a nurse to watch him drink and rest for a while.',route:1,follow:'The nurse says he can drink again. The team will keep checking.',options:[5,0,1]},
 {room:0,m:6,clue:'A sore hand after touching wood.',story:'“There are dots in my hand.” The nurse sees two tiny marks. Take a close look at the skin.',v:['104/66','37.0',92],tests:[4],find:['Tiny bits of wood sit near the top of the skin. The doctor can take them out.'],tip:'Look at the skin with a lens.',tasks:['pull','wash','patch'],after:'The hand is clean and covered. The doctor says it is safe to leave with family.',route:2,follow:'A grown-up checked the hand. It is healing well.',options:[6,3,4]}
]
const recheck9=[['105/66','37.2',108],['102/67','37.8',99],['102/63','36.8',88],['101/65','36.9',85],['100/62','36.7',82],['99/61','37.6',102],['102/66','37.0',86]]
const case9=u=>info9[u.dx],name9=u=>kids[u.i],bed9=r=>g.list.find(u=>u.stage==='bed'&&case9(u).room===r),waiting9=()=>g.list.filter(u=>u.stage==='wait'),urgent9=()=>waiting9().find(u=>case9(u).room===2&&!u.called)
const delays9=[24,18,28], countdown9=(end)=>'<span data-until="'+end+'">'+Math.max(0,Math.ceil((end-g.now)/1000))+' s</span>'
function shiftInit9(level,shared){
 let career=shared||(mode==='solo'?career10():{wallet:0,shifts:0,seen:[],toys:[0],best:0,pet:0,total:0})
 level=Number.isInteger(level)?Math.min(2,level):Math.min(2,career.shifts)
 let a=rnd(2),b=rnd(2),ids=[a?4:0,b?3:1,2,b?1:3,a?0:4,5]
 // Give new doctors the signature surgery and fracture, then favour unseen conditions.
 function pick(pool){let fresh=pool.filter(n=>!career.seen.includes(n)),bag=fresh.length?fresh:pool;return bag[rnd(bag.length)]}
 let deck=level===0?[0,1,2,3,pick([4,6,9]),5]:[pick([0,7]),pick([1,12]),pick([2,8]),pick([3,6,10]),pick([4,9,11]),5]
 let list=ids.map((i,k)=>({i,dx:deck[k],stage:k===5?'coming':'wait',seed:rnd(600),checked:[],orders:{},read:[],talk:[],coins:0,errors:0,task:0}))
 return {id:3,hospital9:true,career,shift:level,lab:-1,list:shuffle(list),opened:[false,false,false],view:'triage',focus:-1,msg:'',now:Date.now(),score:0,done:0,walk:0,visit:0,mistakes:0,bonus:0}
}
function shiftAct9(t,v,p){
 if(!g.hospital9){if(t==='mainER'&&g.view==='desk'){g=resume10();return true}return clinicAct(t,v,p)}
 let s=g,u=s.list.find(x=>x.i===s.focus),d=u&&case9(u),view=s.view,now=Date.now(),old=s.msg
 s.now=now;s.msg=''
 function say(msg){s.msg=msg;return true}
 function retry(msg){s.mistakes++;if(u)u.errors++;return say(msg)}
 function pay(n){
 let pending=s.list.find(x=>x.i!==u.i&&x.stage==='bed'&&!x.covered&&Object.values(x.orders).some(end=>end>now))
 if(pending){pending.covered=true;s.bonus+=5;s.career.wallet+=5;u.coins+=5;s.score+=5}
 let earned=Math.max(1,n-Math.min(u.errors*2,n-1));s.score+=earned;s.career.wallet+=earned;u.coins+=earned;u.errors=0}
 function go(screen,id=-1){s.focus=id;s.view=screen;s.visit++;return true}
 function work(skill,why){Object.assign(s,{seed:u.seed,parts:0,skill,why,mission:d.m,bpm:u.treated?recheck9[u.dx][2]:d.v[2],treated:!!u.treated,temp:d.v[1],plan:[skill],backTo:why==='treat'?'chart':view});return go('work',u.i)}
 function dispatch(){
 let late=s.list.find(x=>x.stage==='coming')
 if(!late)return false
 late.stage='wait';s.radio=true;go('triage')
 return say('The ambulance is here. Finn is hard to wake. Who needs help first?')
 }
 function admit(){
 let r=d.room,other=bed9(r)
 if(other){u.stage='line';u.since=now;if(s.list.filter(x=>['bed','check','done','line'].includes(x.stage)).length>=3&&dispatch())return true;go('triage');return say(name9(u)+(d.room===2?' has the emergency team in a spare bay. Finish':' is with a nurse. Finish')+' care for '+name9(other)+' to open '+wards9[r]+'.')}
 s.opened[r]=true;u.stage='bed';go('triage')
 if(s.list.filter(x=>['bed','check','done','line'].includes(x.stage)).length>=3&&dispatch())return true
 return say(name9(u)+' is in '+wards9[r]+'. '+(waiting9().length?'Check the next child or walk to a room.':'Walk to a room to read the chart.'))
 }
 if(t==='replay'&&view==='end'){g=shiftInit9(Math.min(2,s.shift+1),s.career);return true}
 if(t==='classic'&&view==='triage'){if(mode==='solo')remember10();g=clinicInit();return true}
 if(view==='end')return false
 if(t==='reset10'&&view==='triage'&&Number.isInteger(v)&&v>=0&&v<=2){g=shiftInit9(v,s.career);return true}
 if(t==='cart'&&['triage','chart','hall'].includes(view)&&!urgent9()){s.previous=[view,s.focus];return go('shop')}
 if(view==='shop'){
  if(t==='return10'){s.walk=-1;return go(...s.previous)}
  if(t!=='buddy'||!Number.isInteger(v)||!toys10[v])return false
  let c=s.career
  if(!c.toys.includes(v)){if(c.wallet<prices10[v])return false;c.wallet-=prices10[v];c.toys.push(v)}
  c.pet=v;return say(toys10[v]+' will visit your patients.')
 }
 if(t==='pauseTask'&&view==='work')return go(s.backTo,u.i)
 if(view==='work'&&!['triage','hall','walk'].includes(t)){
  if(t==='oops')return say('Try that part again. Go slowly. You keep the parts you finished.')
  if(t==='part'){s.parts++;return true}
  if(t!=='task')return false
  go(s.backTo,u.i)
  switch(s.why){
   case 'quick':pay((3-u.checked.length)*2);u.checked=['pressure','pulse','temp'];return say('All three readings are on the chart. Pick a room.')
   case 'sample':case 'ultrasound':{
    let n=s.why==='sample'?0:2
    u.orders[n]=now+delays9[n]*1000;pay(4)
    if(s.list.filter(x=>x.stage==='bed').length>=2&&dispatch())return true
    return say('Sent! Check the timer above. You can visit another patient.')
   }
   case 'cells':u.read.push(0);pay(5);return say('The lab checked the sample. Read the report below.')
   case 'call':u.called=true;s.radio=false;pay(6);if(u.dx===7)return say('The team gave emergency allergy medicine right away. Check the readings together.');return say('Help is here! The team is treating '+name9(u)+'. Take the readings with them.')
   case 'vital':u.checked.push(s.skill);pay(3);return true
   case 'round':u.round=true;pay(5);return say('You checked in! '+(u.dx===1?'Still sore. The nurse stays close.':[2,8].includes(u.dx)?'The arm is resting on a pillow.':'The team is watching closely.'))
   case 'exam':u.read.push(s.which);pay(4);return true
   case 'scan':u.orders[1]=now+delays9[1]*1000;pay(4);return say('Scan sent. You can see another child while you wait.')
   case 'treat':u.task++;pay(3);if(u.task===d.tasks.length){u.treated=true;return true}return work(d.tasks[u.task],'treat')
   case 'again':u.review=true;pay(4);return true
  }
 }
 if(t==='triage')return go('triage')
 if(t==='hall'||t==='walk'){
  if(urgent9()){go('triage');return say('Call for help before you leave. Who is in danger?')}
  if(t==='walk'&&(!Number.isInteger(v)||!bed9(v)))return false
  s.walk=t==='walk'?v:-1;return go('hall')
 }
 if(view==='hall'&&t==='enter'&&Number.isInteger(v)&&bed9(v))return go('chart',bed9(v).i)
 if(view==='triage'&&t==='choose'){
  let target=waiting9().find(x=>x.i===v)
  if(!target)return false
  let first=urgent9()||waiting9().find(x=>case9(x).room===2)||waiting9().find(x=>[1,12].includes(x.dx))
  if(first&&target!==first){first.errors++;s.mistakes++;return say([0,7].includes(first.dx)?'Who is having trouble breathing? Call the team first.':first.dx===5?'Who is hard to wake up? Check him first.':'Check the hot, sore belly first. The pain is getting worse.')}
  return go('intake',v)
 }
 if(view==='intake'){
  if(d.room===2&&!u.called)return t==='help'?work('call','call'):false
  if(t==='quick'&&u.checked.length<3)return work('quick','quick')
  if(t==='vital'&&['temp','pressure','pulse'].includes(v)&&!u.checked.includes(v))return work(v,'vital')
  if(t==='assign'&&u.checked.length===3){
   if(v!==d.room)return retry(['Stable checkups and small skin injuries go behind the curtain.','The scan team is in Room 2.','The emergency team works in Trauma 3.'][d.room])
   if(!u.assigned){pay(10);u.assigned=true}
   if(!s.opened[v])return go('handoff',u.i)
   return admit()
  }
 }
 if(view==='handoff'&&t==='transfer'){
  if(v!==[2,1,0][d.room])return retry('Check the signed order. Where did the doctor say to go?')
  pay(4);return admit()
 }
 if(view==='film'){
  if(t==='chart')return go('chart',u.i)
  if(t!=='film')return false
  if(v!==(d.m===13?3:Math.floor(breakPosition(u.seed)*3/500)))return retry('Check each bone. If both are smooth, choose No crack.')
  pay(5);u.read.push(1);return go('chart',u.i)
 }
 if(view==='chart'){
  if(t==='talk'&&[1,2,3].includes(v)){
   if(!u.talk.includes(v)){u.talk.push(v);pay(2)}
   return say(name9(u)+' and family • “'+details10[u.dx][v]+'”')
  }
  if(t==='give'&&u.gift===undefined){u.gift=s.career.pet;pay(3);return say('“Thanks! I feel braver with '+toys10[u.gift]+'.”')}
  if(t==='diagnose'&&!u.solved&&d.tests.every(n=>u.read.includes(n))&&details10[u.dx][4].includes(v)){
   if(v!==u.dx)return retry('Try again. '+d.find.at(-1))
   u.solved=true;pay(10);return say('Good detective work! Now choose the care team.')
  }
  if(!d.tests.every(n=>u.read.includes(n))){
   if(t==='round'&&!u.round&&Object.keys(u.orders).length)return work('pulse','round')
   if(t==='order'&&Number.isInteger(v)&&tests9[v]&&!u.orders[v]&&!u.read.includes(v)){
    if(!d.tests.includes(v))return retry(d.tip)
    if(v===5){u.read.push(v);pay(4);return true}
    if(v>2){s.which=v;return work(({3:'lungs',4:'look',6:'ears',7:'eyes'})[v],'exam')}
    if(v===1)return work(d.m===7?'leg':'arm','scan')
    return v===0?work('tubes','sample'):work('ultrasound','ultrasound')
   }
   if(t==='result'&&Number.isInteger(v)&&d.tests.includes(v)&&u.orders[v]<=now&&!u.read.includes(v)){
    if(v===0&&u.dx!==5)return work('cells','cells')
    if(v===1){s.plan=[d.m===7?'leg':'arm'];s.seed=u.seed;s.mission=d.m;return go('film',u.i)}
    u.read.push(v);pay(5);return true
   }
  }else if(u.solved&&!u.plan&&t==='rx'&&d.options.includes(v)){
    if(v!==u.dx)return retry('Read the last finding again. Which team or tool can help with that problem?')
    u.plan=true;pay(12);return true
  }else if(u.plan&&!u.treated&&t==='treat')return work(d.tasks[u.task],'treat')
  else if(u.treated&&!u.review&&t==='againCheck')return work(d.room===2?'sensor':'pulse','again')
  else if(u.review&&t==='sign'){
   if(v!==d.route)return retry(['This child still needs help with every breath. Choose the ICU.','This child needs more time with a nurse before going home.','The doctor cleared this child to leave with family.'][d.route])
   pay(8);u.stage='check';u.due=now+18000
   let next=s.list.filter(x=>x.stage==='line'&&case9(x).room===d.room).sort((a,b)=>a.since-b.since)[0]
   if(next)next.stage='bed'
   go('triage')
   return say('Signed for '+routes9[v]+'. '+(next?name9(next)+' is now in '+wards9[d.room]+'. ':'')+'Check back when the bell lights up.')
  }
 }
 if(t==='follow'&&view==='triage'&&!urgent9()&&s.list.some(x=>x.i===v&&x.stage==='check'&&x.due<=now))return go('follow',v)
 if(view==='follow'&&t==='finish9'){
  if(v!==u.dx)return retry('Match the check to the care on the chart.')
  pay(10);s.done++;s.career.total++;if(!s.career.seen.includes(u.dx))s.career.seen.push(u.dx);u.stage='done';go(s.done===s.list.length?'end':'triage');return say(name9(u)+' • '+d.follow+' +'+u.coins+' coins in all.')
 }
 s.msg=old;return false
}

function portrait9(i,smile=false){
 let u=g.list.find(x=>x.i===i)
 let state=smile||u.stage==='done'?'better':case9(u).sick&&!u.treated?'sick':''
 return '<span class="face9" role="img" aria-label="'+kids[i]+'" style="background-image:url('+(state?state+'9':'child'+i)+'.webp);'+(state?'background-size:302% 202%;background-position:'+[0.3,50,99.7][i%3]+'% '+(i<3?0.5:99.5)+'%':'')+'"></span>'
}
const button9=(label,t,v=0,c='',off=false)=>btn(label,"act('"+t+"',"+(typeof v==='string'?"'"+v+"'":v)+")",c,'',off)
const occupancy9=r=>g.opened[r]?'Open bed':'Full · transfer signed'
function tray9(u){
 let result=Object.keys(u.orders).filter(n=>!u.read.includes(+n)).sort((a,b)=>u.orders[a]-u.orders[b])
 return result.length?tests9[result[0]]+' '+countdown9(u.orders[result[0]]):u.review?'Sign chart':u.treated?'Check again':u.plan?'Give care':'Read chart'
}
function nav9(){
 let busy=g.list.filter(u=>u.stage==='check'),n=waiting9().length
 return '<header class="nav9">'+button9('Triage · '+n,'triage',0,g.view==='triage'?'active9':'')+button9('Walk rounds','hall',0,g.view==='hall'?'active9':'',!!urgent9()||!g.list.some(u=>u.stage==='bed'))+
 (busy.length?button9('Follow-up '+countdown9(Math.min(...busy.map(u=>u.due))),'triage',0,'bell9'):'')+
 '<span class="cash9">'+btn('Guide','coach10()','guideBtn10','volume-2')+( ['triage','hall','chart'].includes(g.view)&&!urgent9()?button9(pet10(g.career.pet)+g.career.wallet,'cart',0,'store10'):icon('star')+' '+g.score)+'</span></header>'+
 '<div class="beds9">'+wards9.map((label,r)=>{
 let u=bed9(r),line=g.list.filter(x=>x.stage==='line'&&case9(x).room===r)
 return button9('<i style="background:'+roomInk[r]+'"></i><span>'+label+(u?' · '+name9(u):'')+'<small>'+(u?tray9(u):occupancy9(r))+(line.length?' + '+line.length+' waiting':'')+'</small></span>','walk',r,'bed9',!u||!!urgent9())
 }).join('')+'</div>'
}
function note9(){return g.msg?'<div class="note9" role="status">'+g.msg+'</div>':''}
function triage9(){
 let waiting=waiting9(),line=g.list.filter(u=>u.stage==='line'),checks=g.list.filter(u=>u.stage==='check')
 let full=wards9.every((_,r)=>bed9(r)||!g.opened[r])
 let top=hero10(waiting,full)
 return top+note9()+(checks.length?'<div class="checks9">'+checks.map(u=>button9('Follow up · '+name9(u)+' '+countdown9(u.due),'follow',u.i,'bell9',u.due>g.now||!!urgent9())).join('')+'</div>':'')+
 '<div class="queue9">'+waiting.map(u=>button9(portrait9(u.i)+'<span><b>'+name9(u)+'</b>'+case9(u).clue+(u.called?'<small>Team here</small>':'')+'</span>','choose',u.i,'kid9')).join('')+'</div>'+
 line.map(u=>'<p class="line9">'+name9(u)+(case9(u).room===2?' has an emergency team while waiting for ':' waits with a nurse for ')+wards9[case9(u).room]+'. See '+name9(bed9(case9(u).room))+' to free the bed.</p>').join('')+
 '<footer>Game only. Get an adult for real injuries. Call 911 in an emergency.'+btn('Shift options','options10()','small9')+'</footer>'
}
function leaveShift9(){
  modal('<h2>Open the skills lab?</h2><p>Solo shifts save on this device.</p>'+button9('Open skills lab','classic',0,'blue wide').replace('onclick="','onclick="dismiss();')+btn('Keep playing','dismiss()','wide'))
}
function values9(u){
 let d=case9(u),show=u.review
 return '<div class="read9">'+['pressure','temp','pulse'].map((k,i)=>'<div>'+signs9[i]+'<b>'+(u.checked.includes(k)?(show?recheck9[u.dx][i]:d.v[i])+['','°C',' bpm'][i]:'—')+'</b></div>').join('')+'</div>'
}
function bedside9(u,html){
 let d=case9(u)
 return '<div class="bedside9"><div class="person9">'+portrait9(u.i,u.review&&d.route!==0||g.view==='follow'&&d.route!==0)+(u.gift!==undefined?pet10(u.gift):'')+'<div class="board9">'+
 '<div class="pulseTrace" style="animation-duration:'+60/(u.review?recheck9[u.dx][2]:d.v[2])+'s"></div>'+values9(u)+'</div></div><div class="chart9"><div class="eyebrow9">'+({intake:'TRIAGE NURSE',handoff:'BED MANAGER',chart:'DOCTOR · '+wards9[d.room],follow:'FOLLOW-UP · '+routes9[d.route]}[g.view])+' · '+u.coins+' coins</div><h2>'+name9(u)+' <small>Age 9</small></h2>'+note9()+html+'</div></div>'
}
function dest9(t){
 return '<div class="grid9">'+routes9.map((n,r)=>button9(n+'<small>'+['Constant care','Wake up or rest','Leave with family'][r]+'</small>',t,r)).join('')+'</div>'
}
function intake9(u){
 let d=case9(u),checked=u.checked.length
 if(g.view==='handoff')return bedside9(u,'<h3>'+wards9[d.room]+' is full</h3><p>A team stays with '+name9(u)+'. Move the child already in this bed. The doctor signed this order.</p><p class="find9">'+['Sam can go home with Dad.','Jo needs to wake up in recovery.','Ari needs the ICU for constant care.'][d.room]+'</p><h3>Send '+['Sam','Jo','Ari'][d.room]+' to…</h3>'+dest9('transfer'))
 return bedside9(u,'<p>'+d.clue+'</p>'+(d.room===2&&!u.called?'<h3>Get help now!</h3><p>Call before you take any readings.</p>'+button9('Call emergency team','help',0,'red9'):checked<3?'<h3>Take three readings · '+checked+'/3</h3>'+button9('Quick monitor · All readings','quick',0,'go9')+'<small>Or use each tool for extra coins</small>'+['pressure','temp','pulse'].map((k,i)=>button9(toolPic([2,1,0][i])+signs9[i]+(u.checked.includes(k)?' ✓':''),'vital',k,'test9',u.checked.includes(k))).join(''):
 '<h3>Where should '+name9(u)+' go?</h3>'+wards9.map((n,r)=>button9(n+'<small>'+['Small cuts and checks','Scan and treatment','Emergency team'][r]+(bed9(r)?(r===2?' · Spare bay':' · Join line'):g.opened[r]?' · Open':' · Full')+'</small>','assign',r,'pick9')).join('')))
}
const mix9=(a,u)=>a.map((_,i)=>a[(i+u.seed)%a.length])
function chart9(u){
 let d=case9(u),remaining=d.tests.filter(n=>!u.read.includes(n)),body='<p>'+d.story+'</p>'+talk10(u)
 if(!u.plan)body+=d.tests.map((n,i)=>u.read.includes(n)?'<p class="find9">'+tests9[n]+' ✓　'+d.find[i]+'</p>':'').join('')
 if(remaining.length){
  let needed=remaining.filter(n=>!u.orders[n])
  body+=remaining.filter(n=>u.orders[n]).map(n=>button9('Read '+tests9[n].toLowerCase()+' '+countdown9(u.orders[n]),'result',n,'bell9',u.orders[n]>g.now)).join('')
  if(needed.length)body+='<h3>Choose a check</h3><div class="grid9">'+checks10(u).map(i=>button9(tests9[i],'order',i,'',!!u.orders[i]||u.read.includes(i))).join('')+'</div>'
  else body+='<p>Come back when the report is ready.'+(!u.covered&&g.list.some(x=>x!==u&&["wait","bed"].includes(x.stage))?' Help another child while you wait for 5 bonus coins.':'')+'</p>'
  if(!u.round&&Object.keys(u.orders).length)body+=button9('Check in · Listen to the heart','round',0,'go9')
 }else if(!u.solved)body+='<h3>What do the clues point to?</h3>'+mix9(details10[u.dx][4],u).map(n=>button9(details10[n][0],'diagnose',n)).join('')
 else if(!u.plan)body+='<h3>'+details10[u.dx][0]+' · Which care fits?</h3>'+mix9(d.options,u).map(n=>button9(rx9[n],'rx',n)).join('')
 else if(!u.treated){
  let j=jobs[d.tasks[u.task]]
  body='<h3>'+rx9[u.dx]+' · '+(u.task+1)+' of '+d.tasks.length+'</h3><p>'+[
   'The breathing team gives care. Fit the mask, track oxygen and listen for changes.',
   'The surgeon does the operation. You help on a practice pad. Scrub in, guide the tool, then practise stitches.',
   'The bone team checks the break. Solve the bone puzzle and wrap the model.',
   'Clean the pad. Make stitches, trim the threads and cover the cut.',
   'Wash the practice pad, then cover the scrapes.',
   'The nurse gives fluids. Keep an eye on blood pressure and oxygen.',
   'Work on a practice pad. Pull out the bits of wood, wash and cover.',...extraCare10
  ][u.dx]+'</p>'+d.tasks.map((k,i)=>'<div class="step9">'+(i<u.task?'✓ ':i===u.task?'➜ ':'○ ')+jobs[k][1]+'</div>').join('')+button9('Start '+j[1].toLowerCase(),'treat',0,'go9')
 }else if(!u.review)body='<h3>How is '+name9(u)+' now?</h3><p>The team finished care. Check '+(d.room===2?'oxygen':'the heartbeat')+' again before you sign.</p>'+button9('Check again','againCheck',0,'go9')
 else body='<p class="find9">Pulse went from '+d.v[2]+' to '+recheck9[u.dx][2]+'.'+(d.room===2?(u.dx===0?' Oxygen is 95% with help.':' Oxygen is 98%.'):'')+'</p><p>'+d.after+'</p><h3>Sign the chart</h3>'+dest9('sign')
 return bedside9(u,body)
}
function follow9(u){
 let d=case9(u)
 return bedside9(u,'<p>'+rx9[u.dx]+' ✓　'+d.after+'</p><h3>What will you check?</h3>'+mix9([u.dx,(u.dx+1)%13,(u.dx+3)%13],u).map(n=>button9(next9[n],'finish9',n)).join(''))
}
function work9(u){
 let [i,title,hint]=jobs[g.skill],extra=['arm','leg'].includes(g.skill)?'Slide from the very top to the bottom in one move.':g.skill==='pressure'?'Slide the cuff to the arm. Tap PUMP until the line is green. Tap again when it drifts left.':hint
 return '<div class="bedside9"><div class="playArea"><div id="procedure" class="tool9 '+g.skill+'"></div></div><div class="chart9"><div class="eyebrow9">'+name9(u)+' · '+(g.why==='treat'?'CARE '+(u.task+1)+' / '+case9(u).tasks.length:'CARE TEAM')+'</div><h2>'+title+'</h2>'+note9()+'<p>'+extra+'</p><div id="progress" class="find9">Ready</div>'+button9('Back to chart','pauseTask')+'</div></div>'
}
function end9(){
 let best=Math.max(read('shift9best',0),g.score)
 save('shift9best',best)
 return '<section class="chart9 summary9"><h2>Shift complete! '+g.score+' coins</h2><p>'+badge10()+' · Best shift on this device · '+best+' coins. Good decisions and careful follow-ups earn more. Extra tests never earn coins.</p>'+g.list.map(u=>'<div>'+portrait9(u.i)+'<span>'+name9(u)+' · '+routes9[case9(u).route]+'<small>'+case9(u).follow+'</small></span><b>+'+u.coins+'</b></div>').join('')+button9(g.shift<2?'Next shift · harder tools':'Play another shift','replay',0,'go9')+'</section>'
}

function hall9(){
 return '<section class="rounds9"><canvas width="1280" height="720" aria-label="Hospital hallway"></canvas>'+wards9.map((w,r)=>{
  let u=bed9(r)
  return btn(w+'<small>'+(u?name9(u)+' · '+tray9(u):occupancy9(r))+'</small>','walk9('+r+')','door9 door'+r,'',!u)
 }).join('')+'<div class="walk9">'+btn('←','step9(-1)','')+btn('Step forward','step9(2)')+btn('Back','step9(-2)')+btn('→','step9(1)')+'</div></section><p class="guide9">Tap a door to walk in. Use the arrows or drag to look around.</p>'
}
let walk9,step9
const corridor9=new Image()
function initHall9(){
 const canvas=$('.rounds9 canvas'),ctx=canvas.getContext('2d'),doors=[...app.querySelectorAll('.door9')],player=mode!=='net'||me>=0
 let x=0,z=0,a=0,b=0,raf,drag,travel=-1,start=0,dead=false,was=performance.now()
 // Reproject successive depth slices of the corridor from the vanishing point.
 function draw(t){
  if(dead)return
  let dt=Math.min(60,t-was);was=t
  let f=Math.min(1,(t-start)/1150),ease=f*f*(3-2*f)
  if(travel>=0){a=[-.44,.44,0][travel]*ease;b=[.38,.45,.85][travel]*ease}
  x+=(a-x)*Math.min(1,dt/90);z+=(b-z)*Math.min(1,dt/90)
  let bob=Math.sin(t/85)*Math.min(5,Math.abs(z-b)*55+Math.abs(a-x)*32)
  let W=corridor9.naturalWidth,H=corridor9.naturalHeight
  function map(q){let scale=1/(1-Math.min(.88,q*z));return [scale,640-x*q*1280*scale,316+bob]}
  if(W&&H){
   let [k,cx,cy]=map(1)
   ctx.drawImage(corridor9,cx-640*k,cy-316*k,1280*k,720*k)
   for(let n=69;n>=10;n--){
    let q=n/70,[k,cx,cy]=map(q)
    ctx.drawImage(corridor9,W*(1-q)*.5,H*(1-q)*316/720,W*q,H*q,cx-640*q*k,cy-316*q*k,1280*q*k,720*q*k)
   }
  }
  doors.forEach((el,r)=>{
   let [k,cx,cy]=map([.76,.68,.15][r])
   el.style.left=Math.max(16,Math.min(84,(cx+[-440,440,0][r]*k)/12.8))+'%'
   el.style.top=(r===2?35:56)+'%'
  })
  if(travel>=0&&f>=1){if(isHost())update('enter',travel,0);return}
  if(travel>=0||Math.abs(x-a)+Math.abs(z-b)>.0005)raf=requestAnimationFrame(draw)
 }
 function paint(){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
 walk9=r=>{if(player&&travel<0)act('walk',r)}
 step9=n=>{if(!player||travel>=0)return
  if(Math.abs(n)===1)a=Math.min(.29,Math.max(-.29,a+n*.14))
  else b=Math.min(.68,Math.max(0,b+Math.sign(n)*.18))
  paint()}
 canvas.onpointerdown=e=>{if(player&&travel<0){drag=[e.clientX,e.clientY,a,b];canvas.setPointerCapture(e.pointerId)}}
 canvas.onpointermove=e=>{if(drag){a=Math.min(.29,Math.max(-.29,drag[2]+(drag[0]-e.clientX)/canvas.clientWidth));b=Math.min(.68,Math.max(0,drag[3]+(drag[1]-e.clientY)/canvas.clientHeight));paint()}}
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 function key(e){let n={ArrowUp:2,ArrowDown:-2,ArrowLeft:-1,ArrowRight:1}[e.key];if(n&&!pop.open){e.preventDefault();step9(n)}}
 window.addEventListener('keydown',key)
 corridor9.onload=paint
 if(g.walk>=0){travel=g.walk;start=performance.now()-(window.matchMedia('(prefers-reduced-motion: reduce)').matches?1130:0);$('.rounds9').classList.add('walking9')}
 clean=()=>{dead=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',key);corridor9.onload=null}
 paint()
}
function timers9(){
 let prev=clean,base=Date.now(),offset=isHost()?0:g.now-base,els=[...app.querySelectorAll('[data-until]')]
 function tick9(){
  let chime=false
  els.forEach(el=>{
   let sec=Math.max(0,Math.ceil((Number(el.dataset.until)-Date.now()-offset)/1000))
   if(sec){el.textContent=sec+' s';return}
   if(el.textContent==='Ready')return
   if(Date.now()-base>500)chime=true
   el.textContent='Ready';el.classList.add('ready9')
   let button=el.closest('button')
   if(button?.classList.contains('bell9')&&!urgent9())button.disabled=false
  })
  if(chime)beep(850,.25)
 }
 let id=els.length?setInterval(tick9,300):0
 tick9();clean=()=>{prev();clearInterval(id)}
}
function shiftView9(){
 if(!g.hospital9){
  clinic()
  if(g.view==='desk')$('.admissions').insertAdjacentHTML('afterbegin',button9('Start full ER shift','mainER',0,'wide sun'))
  return
 }
 if(!corridor9.src)corridor9.src='hall9.webp'
 let u=g.list.find(x=>x.i===g.focus),v=g.view
 let body=v==='shop'?closet10():v==='triage'?triage9():v==='intake'||v==='handoff'?intake9(u):v==='work'?work9(u):v==='chart'?chart9(u):v==='hall'?hall9():v==='film'?'<div class="bedside9">'+film(g)+'<div class="chart9"><h2>Read the X-ray</h2>'+note9()+'<p>Tap the part with a dark zigzag across the bone. If both bones look smooth, choose No crack.</p>'+button9('No crack','film',3,'go9')+''+button9('Back to chart','chart')+'</div></div>':v==='follow'?follow9(u):end9()
 frame('<section class="hospital9 level'+g.shift+'">'+(['end','shop'].includes(v)?'':nav9())+body+'</section>')
 if(v==='work'){if(Object.hasOwn(special10,g.skill))lab10(g.skill,u);else procedure(g.skill)}
 if(v==='intake'&&u.checked.length)$('.chart9').classList.add('settle9')
 if(v==='hall')initHall9()
 remember10();if(v==='end')win();coachHooks10()
 timers9()
}
