// Extra cases for the rounds game. The team stays with every patient in danger.
tests9.push('Ear scope','Eye chart')
rx9.push('Allergy team','Support the wrist','Ear care team','Leg cast','Eye clinic','Rest and watch')
next9.push('Review the allergy plan','Check the wrist with the doctor','Ask about ear pain','Visit the leg clinic','Check the new glasses','Check the belly with the nurse')
recheck9.push(['106/65','36.9',99],['103/64','36.8',84],['105/64','37.5',88],['105/67','37.2',91],['102/62','36.9',81],['104/63','37.5',90])
info9.push(
 {room:2,m:2,sick:true,clue:'Gasping. Lips swelled after a snack.',story:'A snack, then hives and a tight throat. The team gave emergency allergy medicine right away. How does the chest sound now?',v:['91/52','36.9',141],tests:[3],find:['You hear a whistle. The family says a nut allergy is on the chart.'],tip:'Listen to air moving through the chest.',tasks:['mask','sensor'],after:'Breathing is easier. The doctor wants a nurse to stay close in case symptoms come back.',route:1,follow:'No new symptoms. The family has a plan for future reactions.',options:[7,1,4]},
 {room:1,m:13,sick:true,clue:'Fell on the ice. Holding a sore arm.',story:'“My wrist hurts a lot.” The doctor suspects a break. We need to see the bones.',v:['108/67','36.8',103],tests:[1],find:['No crack shows up. After an exam the bone team thinks the wrist is sprained.'],tip:'An X-ray shows the bones.',tasks:['support'],after:'The doctor checked the wrist and fitted a support. Safe to leave with a grown-up and come back for a check.',route:2,follow:'The doctor checked the wrist again. It hurts less.',options:[8,2,1]},
 {room:0,m:0,clue:'Tugging one ear. Wide awake and talking.',story:'“Sounds are muffled on my left.” Look at the eardrum, a thin layer inside the ear.',v:['103/63','38.1',98],tests:[6],find:['The eardrum bulges. The doctor sees fluid behind it.'],tip:'An ear scope shines a light inside the ear.',tasks:['comfort'],after:'The doctor made a plan for the ear pain. A grown-up can take over at home.',route:2,follow:'The family says the ear feels better. Hearing is clearer too.',options:[9,11,5]},
 {room:1,m:7,clue:'A sled hit one leg. Too sore to stand.',story:'“My shin hurts even when I rest.” The team keeps it still. Check the bones below the knee.',v:['104/64','37.2',110],tests:[1],find:['The bone doctor confirms a break in the lower leg. The bones line up.'],tip:'Look at the bones with an X-ray.',tasks:['align','cast'],after:'The doctor checked the cast and toes. The family knows how to help at home.',route:2,follow:'The bone team checked the leg. It is healing in its cast.',options:[10,8,3]},
 {room:0,m:0,clue:'Squinting at signs. Here for an eye check.',story:'“I can read my book but the board at school has looked fuzzy for weeks.” Check sight at a distance.',v:['101/61','36.9',85],tests:[7],find:['The eye doctor finds the small letters are blurry from far away. Close words are clear.'],tip:'An eye chart tests sight at a distance.',tasks:['focus'],after:'The eye doctor finished the exam. The family can go home and pick up glasses later.',route:2,follow:'With the new glasses, the board looks clear again.',options:[11,9,5]},
 {room:1,m:15,sick:true,clue:'Belly hurts more and more. Feels hot.',story:'“I have cramps.” The doctor wants a blood test and a sound scan before deciding.',v:['105/64','38.2',111],tests:[0,2],find:['No big rise in white cells. The team needs the scan and another belly check.','The scan shows a normal appendix. On a second exam the pain is easing. The team thinks it may be a stomach bug.'],tip:'Check the blood and use sound waves to see inside the belly.',tasks:['comfort','pulse'],after:'Feeling better. The doctor wants a nurse to keep watching the belly for now.',route:1,follow:'The nurse reports that the pain has settled.',options:[12,1,3]}
)
const details10=[
 ['Trouble moving air','My chest felt tight after running. I could hardly get a word out.','I have asthma. My grown-up brought my breathing plan.','I need someone to stay next to me.',[0,7,9]],
 ['Swollen appendix','It started near my belly button. Now the lower right side hurts.','Even a bump in the car hurt. I do not feel like eating.','Will someone explain the operation?',[1,12,5]],
 ['Broken arm','I landed on my hand. Now my arm is swollen.','I can wiggle my fingers. The nurse is keeping my arm still.','Can my family sign the cast?',[2,8,10]],
 ['A cut with open edges','I slipped on a step and cut my knee.','The nurse stopped the bleeding. The sides still pull apart.','Tell me before you start, please.',[3,4,6]],
 ['Small scrape','My elbow slid on the path. It stings.','Just the top of the skin got scratched.','I would like a fun bandage.',[4,3,6]],
 ['Lost too much fluid','Dad says I kept throwing up and could not keep drinks down.','I barely peed today. The team started helping me right away.','Can Dad stay with me?',[5,7,1]],
 ['Wood splinters','The wooden railing felt rough.','I see little brown lines where it hurts.','I want to look away while you help.',[6,3,4]],
 ['Severe allergy','My lips swelled just after I ate a cookie.','I am allergic to nuts. The team gave me medicine right away.','I would like my grown-up close.',[7,0,9]],
 ['Wrist sprain','I fell on my hand while skating.','My wrist aches. The doctor wants a second check later.','Can someone help with my coat?',[8,2,10]],
 ['Ear infection','My ear started aching last night.','Sounds are dull on one side. I just had a cold.','Could you show me the light first?',[9,11,4]],
 ['Broken leg','My sled spun and hit my shin.','The team helped me off the hill. I could not put weight on my leg.','Could my friend visit?',[10,2,8]],
 ['Blurry distance vision','I sit close to the screen so I can see.','Books look clear in my hands. Distant signs look fuzzy.','Will I get to pick my frames?',[11,9,7]],
 ['Belly pain easing','The cramps come and go. My brother felt sick too.','I am starting to feel hungry again.','Can you tell me when my scan is ready?',[12,1,5]]
]
info9[0].tasks=['mask','sensor','lungs']
info9[1].tasks=['hands','scope','stitch','cut']
info9[1].find[1]='The sound scan shows a swollen appendix. The surgery team has checked both tests.'
info9[1].story='“My belly really hurts.” The doctor wants blood work and a sound scan. Ask where the pain moved.'
info9[2].find[0]='The bone doctor sees a crack across the forearm bone. The pieces line up.'
info9[3].find[0]='The nurse stopped the bleeding. The edges still pull apart.'
info9[5].tasks=['fluids','sensor']
info9[5].find[0]='Blood salts are out of balance. The team started giving fluid through a small tube.'
info9[6].find[0]='Little brown lines sit just under the skin where the wood rubbed.'
const extraCare10=[
 'The allergy team has given medicine. Help fit the mask on the model and check oxygen.',
 'The doctor picked a support for the wrist. Fasten the straps on the model.',
 'The doctor has made a care plan. Help the child feel safe during the exam.',
 'The bone doctor checks the leg. Match the bone piece and wrap the model.',
 'Help the eye doctor line up the lenses on the machine.',
 'The nurse will keep watch. Help the child settle, then check the pulse.'
]
const special10={
 quick:['Bedside monitor','Hold each glowing ring until it fills. Lift your finger and move to the next one.'],
 tubes:['Lab check','Read the wristband. Drag the tube with the same code into the lab slot.'],
 cells:['Microscope','Tap each purple cell with a dark centre. Leave the red discs alone.'],
 ultrasound:['Ultrasound','Slide the probe along the track. When the picture sharpens, hold still to save each view.'],
 mask:['Breathing support','Fit the mask over the glowing ring. Slide its two straps to the matching clips.'],
 scope:['Surgery simulator','Steer the grabber to the glowing piece. Carry it to the tray without touching the red bumpers.'],
 support:['Wrist support','Slide each blue strap across to its gold buckle on the model.'],
 fluids:['Fluid monitor','Follow the glowing drops down the tube with your finger. The nurse sets the flow.'],
 comfort:['Calm together','Keep a finger inside the moving star as it floats around the ring.'],
 focus:['Lens station','Slide the lens along the track until all the letters line up. Hold it steady.']
}
for(let [k,[title,hint]] of Object.entries(special10))jobs[k]=[-1,title,hint,'Practice model']
const shiftNames10=['First watch','Snowstorm','Night watch']
const toys10=['Pip the seal','Ember the fox','Lulu the bunny','Pebble the penguin','Dr. Bear','Nova the unicorn']
const prices10=[0,45,80,120,180,260]
const pet10=n=>'<span class="pet10" role="img" aria-label="'+toys10[n]+'" style="background-position:'+['0.3%','50%','99.7%'][n%3]+' '+(n<3?'0.5%':'99.5%')+'"></span>'
function career10(){return read('hospitalCareer10',{wallet:0,shifts:0,seen:[],toys:[0],best:0,pet:0,total:0})}
function remember10(){
 if(mode!=='solo')return
 let c=g.career
 if(g.view==='end'&&!g.paid){c.shifts++;c.best=Math.max(c.best,g.score);g.paid=true}
 save('hospitalCareer10',c)
 save('ongoingER10',g.view==='end'?null:g)
}
function resume10(){
 let last=mode==='solo'&&read('ongoingER10',null)
 if(last?.hospital9&&last.career&&last.list?.length===6){
  last.now=Date.now()
  if(last.view==='work')last.view=last.backTo
  if(last.view==='hall')last.walk=-1
  last.msg='Welcome back! Your shift was saved.'
  return last
 }
 return shiftInit9()
}
function closet10(){
 let c=g.career
 return '<div class="chart9 collection10"><h2>Comfort cart · '+c.wallet+' coins</h2><p>Choose a buddy to bring on rounds. Once unlocked, a buddy can visit every child.</p>'+note9()+
 '<div class="shop10">'+toys10.map((n,i)=>button9(pet10(i)+'<strong>'+n+'</strong><small>'+(c.pet===i?'On duty ✓':c.toys.includes(i)?'Choose buddy':prices10[i]+' coins')+'</small>','buddy',i,c.pet===i?'go9':'',!c.toys.includes(i)&&c.wallet<prices10[i])).join('')+'</div>'+
 '<p>'+c.total+' patients helped · '+c.shifts+' shifts · '+c.seen.length+' / '+info9.length+' cases found</p>'+button9('Back to shift','return10',0,'go9')+'</div>'
}

function hero10(waiting,full){
 let person=urgent9(),active=g.list.filter(x=>x.stage==='bed'),line=g.list.find(x=>x.stage==='line'),ready=g.list.find(x=>x.stage==='check'&&x.due<=g.now)
 let str=g.radio?'Ambulance at the door':waiting.length?(full&&!active.length&&g.done===0?'Full ER. Who needs help first?':'Who needs you next?'):active.length?'Make your rounds':'Check on your patients'
 let sub=g.radio?'The crew is helping Finn. Tap his picture to call the ER team.':waiting.length?'Look at each face. Read the clues. Tap the child who needs care first.':ready?'Tap Follow up to check on '+name9(ready)+'.':line?'Visit '+name9(bed9(case9(line).room))+' to free a bed for '+name9(line)+'.':active.length?'Tap a room to read a chart. Check for test results above.':'Tap each follow-up when it turns green.'
 return '<div class="banner10 '+(g.radio?'radio10':'')+'"><div><small>SNOWFALL CHILDREN’S　 /　'+shiftNames10[g.shift].toUpperCase()+'</small><h2>'+str+'</h2><p>'+sub+'</p><div class="meter10">'+range(6).map(i=>'<i class="'+(i<g.done?'filled10':'')+'"></i>').join('')+'<span>'+g.done+' of 6 helped</span></div></div></div>'
}
function checks10(u){
 let d=case9(u),m=[0,1,2,3,4,5,6,7].filter(i=>!d.tests.includes(i))
 return [...d.tests,...mix9(m,u).slice(0,(g.shift===2?8:6)-d.tests.length)].sort((a,b)=>a-b)
}
function talk10(u){
 if(u.plan)return ''
 return '<div class="talk10">'+btn('Talk to family'+(u.talk.length?' · '+u.talk.length+'/3':''),'chat10()','','users-round')+(u.gift===undefined?button9(pet10(g.career.pet)+'Give buddy','give',0,'gift10'):'')+'</div>'
}
function chat10(){
 let u=g.list.find(x=>x.i===g.focus)
 modal('<h2>'+name9(u)+' and family</h2>'+[1,2,3].map(n=>btn(['','What happened?','What else did you notice?','How can I help you feel safe?'][n]+(u.talk.includes(n)?' ✓':''),"dismiss();act('talk',"+n+")",'wide blue')+(u.talk.includes(n)?'<p>'+details10[u.dx][n]+'</p>':'')).join('')+btn('Back to chart','dismiss()','wide'))
}
function badge10(){
 let c=g.career
 return (g.mistakes===0?'Perfect decisions':g.mistakes<5?'Sharp detective':'Steady helper')+' · '+g.list.filter(x=>x.gift!==undefined).length+' buddy visits · '+g.bonus+' teamwork coins · '+c.seen.length+' of '+info9.length+' cases found'
}
function options10(){
 modal('<h2>Your hospital</h2><p>'+g.career.total+' patients helped · '+g.career.wallet+' coins · '+g.career.seen.length+' of '+info9.length+' cases found</p>'+(!urgent9()?btn('Comfort cart',"dismiss();act('cart')",'wide blue'):'')+btn('Skills lab & classic shifts','leaveShift9()','wide')+'<h3>Start a fresh shift</h3>'+shiftNames10.map((n,i)=>btn(n+' · '+['Guided','Mixed cases','Expert'][i],'fresh10('+i+')','wide')).join('')+btn('Keep playing','dismiss()','wide blue'))
}
function fresh10(n){
 modal('<h2>Restart at '+shiftNames10[n]+'?</h2><p>Your current rounds will end. You keep your coins and buddies.</p>'+btn('Start new shift',"dismiss();act('reset10',"+n+")",'blue wide')+btn('Keep playing','dismiss()','wide'))
}
function help10(){
 let v=g.view,u=g.list.find(x=>x.i===g.focus),d=u&&case9(u),urgent=urgent9()
 if(v==='triage'){
  if(urgent)return 'Look for danger first. '+name9(urgent)+' needs help now. Tap '+name9(urgent)+' and call the team.'
  if(waiting9().length){
   let n=waiting9().find(x=>case9(x).room===2)||waiting9().find(x=>[1,12].includes(x.dx))||waiting9()[0]
   return 'Try '+name9(n)+'. '+case9(n).clue+' Tap the picture to take readings.'
  }
  let n=g.list.find(x=>x.stage==='bed')
  return n?'Tap '+wards9[case9(n).room]+' to visit '+name9(n)+'. You can go back to a room any time.':'Wait for the green Ready light. Tap Follow up to hear how each child is doing.'
 }
 if(v==='work')return jobs[g.skill][2]
 if(v==='intake')return urgent?'Tap the emergency button now. The team can start helping before you take readings.':u.checked.length<3?'Tap Quick monitor and hold your finger on each circle. You can also pick each tool yourself.':'Choose '+wards9[d.room]+'. '+['The nurse here can do simple checks.','The scan team is here.','The emergency team works here.'][d.room]
 if(v==='handoff')return 'Read the signed order for the person already in the bed. Choose '+routes9[2-d.room]+'. A team stays with your patient.'
 if(v==='film')return 'A crack looks like a dark zigzag. Look at both bones from top to bottom.'
 if(v==='hall')return 'Tap a door with a name on it. I will walk there with you.'
 if(v==='follow')return 'What did the team help with? Choose a check for the same problem.'
 if(v==='shop')return 'Tap a buddy to unlock it with coins. Take your buddy on rounds to comfort the children.'
 if(v==='chart'){
  let needs=d.tests.filter(n=>!u.read.includes(n))
  if(needs.length)return needs.some(n=>!u.orders[n])?d.tip:'Check above for a green Ready light. Tap the result to read it. You can visit another room while you wait.'
  if(!u.solved)return 'Read the findings. '+d.find.at(-1)
  if(!u.plan)return 'The team found this problem. '+details10[u.dx][0]+'. Pick the care that fits.'
  if(!u.treated)return 'Start the next activity. '+jobs[d.tasks[u.task]][2]
  return u.review?d.after:'Tap Check again to see how the patient feels.'
 }
 return 'Well done! You finished this shift.'
}
let narrator10=false,spoken10=''
function speak10(s){
 if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined')return
 try{let utter=new SpeechSynthesisUtterance(s);utter.lang='en-CA';utter.rate=.91;window.speechSynthesis.cancel();window.speechSynthesis.speak(utter)}catch{}
}
function coach10(){
 let s=help10()
 modal('<div class="teacher10"></div><h2>Dr. Alex</h2><p>'+s+'</p>'+(window.speechSynthesis&&typeof SpeechSynthesisUtterance!=='undefined'?btn('Read this aloud','speak10(help10())','wide blue','volume-2')+btn(narrator10?'Turn off spoken guide':'Talk me through the shift','guideToggle10()','wide'):'')+btn('Got it','dismiss()','wide blue'))
}
function guideToggle10(){
 narrator10=!narrator10;dismiss();if(narrator10&&!sound)toggle()
 if(narrator10){spoken10='';speak10(help10())}else window.speechSynthesis?.cancel()
}
function coachHooks10(){
 let prev=clean,view=g.view
 if(g.radio&&view==='triage'&&g.msg?.startsWith('The ambulance')){beep(710,.18);setTimeout(()=>beep(530,.25),210)}
 if(narrator10&&sound){
  let el=$('.chart9'),s=view==='work'?jobs[g.skill][2]:el?[...el.querySelectorAll('h2,h3,p,button,.note9')].map(e=>e.innerText).join('. '):[g.msg,help10()].filter(Boolean).join(' ')
  if(s&&s!==spoken10){spoken10=s;speak10(s)}
 }
 clean=()=>{prev();if(narrator10&&g.id!==3){window.speechSynthesis?.cancel();narrator10=false;spoken10=''}}
}

