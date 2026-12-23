const rooms=['Behind the Curtain','Room 2','Trauma Room 3'],roomDesc=['Small injuries & checkups','Stable injuries needing treatment','Emergency team'],kids=['Maya','Leo','Zoe','Dev','Alice','Finn'],roomInk=['#007967','#125ebf','#ba2049']
const equipment=['Stethoscope','Thermometer','Pressure cuff','Otoscope','Gauze','Tweezers','Water','Plaster','X-ray','Cast roll','Sutures','Scissors','Soap','Finger sensor','Cold pack','Chart']
const toolPic=i=>i===16?'<span class=instrumentLens>'+icon('search')+'</span>':'<span class="instrument" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></span>'
const patient=i=>g.hospital9?portrait9(i):'<img src="child'+i+'.webp" draggable="false" alt="'+kids[i]+'">'
const jobs={
pulse:[0,'Heart sounds','Listen to the heartbeat. Find the heart on the chest, then match its rhythm.','A stethoscope makes sounds inside the body easier to hear.'],
temp:[1,'Temperature','Measure body temperature. Hold the tip on the forehead until the reading settles.','A thermometer measures temperature. A single reading cannot explain an illness.'],
pressure:[2,'Pressure check','Fit the arm cuff, then pump to keep the gauge in its green band.','The cuff helps measure the force of blood against artery walls. The green band is a game target.'],
ears:[3,'Ear exam','Examine the ear model. Move the light to centre each tiny target on the model.','An otoscope uses light and magnification. Only a trained adult should examine inside an ear.'],
press:[4,'Dressing station','Protect the practice pad. Cover the marked areas in the order they glow.','Clean gauze helps protect an injury.'],
pull:[5,'Splinter removal','Grip each sliver and follow its angle into the green circle on the model.','A splinter is a tiny piece of material under the skin. Get an adult for a real one.'],
wash:[6,'Clean a scrape','Rinse away all the dirt on the practice pad. Move slowly over each speck.','Water can help wash dirt out of a small scrape.'],
cool:[6,'Burn care','Choose how to cool a small heat burn. Keep the pretend hot spots cool together.','Use cool running water and get adult help. Never put ice on a burn. Game time is sped up.'],
patch:[7,'Plaster station','Cover the practice scratches. Drag each plaster to a matching outline.','A clean dressing helps protect a minor scrape.'],
arm:[8,'Forearm scan','Look for a break. Sweep the scanner up and down and stop over the crack.','An X-ray shows the bones beneath skin. A fracture is a broken bone.'],
leg:[8,'Leg scan','Find the break in the lower leg. Sweep the scanner and stop over the crack.','The larger bone in the lower leg is the tibia. A doctor checks the scan.'],
cast:[9,'Cast room','The specialist has set the bone. Wrap the model from blue to gold, following each stripe.','A cast holds an injured part still so bone can heal. Leave real fractures still and get help.'],
stitch:[10,'Suture simulator','Join the edges on this practice pad. Match the blue and gold holes without straying.','Sutures are stitches. Surgeons use them to bring wound edges together.'],
cut:[11,'Trim the thread','Stop the sliding scissors in the gold zone to trim each model thread.','A surgical team uses special tools to handle suture thread.'],
hands:[12,'Scrub in','Clean both hands. Rub away the germ symbols, including those on the thumbs.','Hand hygiene reduces the spread of germs. This is a shortened simulation.'],
sensor:[13,'Monitor setup','Clip the oxygen monitor onto a finger. Keep the signal in range.','A pulse oximeter uses light to estimate how much oxygen the blood is carrying.'],
eyes:[15,'Vision chart','Open the eye test chart. Swipe in the direction the open side of each E faces.','An eye chart checks how clearly someone sees at a distance. This game is not a vision test.'],
op:[5,'Steady hands','On the training pad, use the grasper to guide each fragment along the channel. Avoid the red edges.','Surgeons practise precise movements on simulators.'],
align:[8,'Bone puzzle','Rebuild the X-ray puzzle. Slide the loose piece into the missing space.','A specialist checks the position of a broken bone. Never try adjusting a real injury.'],
call:[-1,'Emergency call','Press and hold the team alarm until help arrives.','The emergency team takes over. For a real emergency get an adult and call 911.']}
const cases=[
['Checkup','Here for a regular school checkup. Feels well.',0,'hands temp pulse ears eyes'],
['Sled crash','Awake and breathing normally. A painful swollen forearm after a fall.',1,'pulse arm align cast'],
['Breathing','Struggling for breath and cannot speak clearly.',2,'call sensor pulse pressure'],
['Playground','A tiny scrape with dirt in it. Bleeding has stopped.',0,'hands wash patch temp'],
['Hot drink','Small burn from spilled cocoa. Awake and speaking normally.',1,'cool press temp pulse'],
['Fainting','Collapsed in the hallway and will not wake up.',2,'call pulse sensor pressure temp'],
['Wooden sled','Small wood slivers in a finger. Playing happily.',0,'hands pull wash patch'],
['Rink fall','Cannot stand after a fall. Lower leg hurts. Breathing normally.',1,'pressure leg align cast'],
['Deep cut','Bleeding will not stop. Someone is calling for help.',2,'call sensor pulse press stitch cut'],
['Ear check','Routine hearing and vision visit. Comfortable and alert.',0,'hands ears eyes temp'],
['Workshop','A deep cut needs a specialist. Bleeding is controlled.',1,'hands pressure op stitch cut press'],
['Sudden change','A patient suddenly cannot breathe normally.',2,'call sensor pulse pressure']
]
const labs=[['Heart & vitals','pulse temp sensor pressure'],['Ears & eyes','ears eyes'],['Splinters','pull wash patch'],['Scrapes','hands wash patch'],['Burns','cool press'],['Broken arm','arm align cast'],['Broken leg','leg align cast'],['Stitches','stitch cut'],['Surgery','hands op stitch cut']]
function clinicInit(){return {id:3,view:'desk',shift:0,score:0,miss:0,done:0,seed:rnd(600),lab:-1,queue:[],alert:false}}
const caseOf=u=>cases[u.case],unit=()=>g.queue.find(u=>u.person===g.focus)
function resetTask(s){s.parts=0;s.equipped=false;s.msg='';s.seed=rnd(600);s.loss=0;s.failures=0;s.clock=0;let tool=jobs[s.plan[s.step]][0];let bag=shuffle(range(17).filter(i=>i!==tool));s.tray=shuffle([tool,...bag.slice(0,5+s.shift*2)]);s.equipped=tool===-1;if(s.equipped)s.clock=Date.now()}
function loadCase(s,list){s.plan=list.split(' ');s.step=0;s.view='care';s.bpm=[72,80,84,90,96][rnd(5)];s.temp=[36.5,36.7,36.9,37.1,37.2][rnd(5)];resetTask(s)}
function penalty(s,note,amount=5){s.miss++;s.loss=Math.min(20,(s.loss||0)+amount);s.msg=note;s.failures=(s.failures||0)+1;return true}
function skillsAct(t,v,p){let s=g
if(s.view==='care'){
 let type=s.plan[s.step],tool=jobs[type][0]
 if(!s.equipped){if(t!=='equip'||!s.tray.includes(v))return false
 if(tool!==v)return penalty(s,'Try another instrument. '+(s.failures>=1?'You need the '+equipment[tool].toLowerCase()+'.':'Read the task above the tray.'))
 s.equipped=true;s.msg='';s.clock=Date.now();return true}
 if(t==='oops')return penalty(s,'Steady hands. Try this part again.',3)
 if(t==='part'&&s.parts<({lungs:4,look:3,hands:7+s.shift,eyes:4+s.shift,op:2+s.shift,press:3+s.shift,ears:3+s.shift,pull:2+s.shift,cast:4+s.shift,stitch:4+s.shift,cut:2+s.shift,patch:3}[type]||1)-1){s.parts++;s.msg='';return true}
 if(t!=='task')return false
 s.earned=30-s.loss+(s.clock&&Date.now()-s.clock<30000+10000*(3-s.shift)?5:0);s.score+=s.earned;s.view='report';s.msg='';return true}
return false}
function medBtn(label,t,v=0,c='blue wide',i=''){return btn(label,"act('"+t+"',"+v+")",c,i)}
function dept(i){return '<div class="roomTitle" style="--room:'+roomInk[i]+'">'+icon(['bandage','stethoscope','heart-pulse'][i])+rooms[i]+'</div>'}
function toDesk(){modal('<h2>End this round?</h2><p>You’ll keep your best completed shift scores.</p>'+btn('Triage desk',"dismiss();act('desk')",'wide blue')+btn('Keep playing','dismiss()','wide'))}
function careScreen(head){let s=g,L=s.lab>=0,v=s.view,feedback=s.msg?'<div class="hint">'+s.msg+'</div>':''
let type=s.plan[s.step],[id,name,instruction,explain]=jobs[type],report=v==='report',value=finding(type)
let tools=s.tray.map(i=>medBtn(toolPic(i)+'<small>'+equipment[i]+'</small>','equip',i,'equip')).join('')
if(['arm','leg'].includes(type))instruction='Move the X-ray window from the very top to the very bottom. Read the film report.';let chart='<div class="box chart simChart col">'+(L?'<span class="tag">Practice model</span>':dept(s.room))+'<div class="bar"><span>'+kids[s.focus]+' • '+(s.step+1)+' of '+s.plan.length+'</span><span class="steps">'+s.plan.map((_,i)=>i<s.step||i===s.step&&report?'●':'○').join('')+'</span></div><h2>'+name+'</h2><p>'+ (report?explain:instruction)+'</p>'+(report?'<h3 class="tag">+'+s.earned+' points</h3>'+medBtn(s.step+1<s.plan.length?'Next task':L?'Lab results':'Back to chart','next',0,'sun wide','arrow-right'):!s.equipped?'<small>Pick your instrument</small><div class="tools">'+tools+'</div>':'<div class="row">'+(id>=0?toolPic(id):'')+'<span id="progress" class="tag">Ready</span></div><div class="timebar"><i style="animation-duration:'+(30+10*(3-s.shift))+'s;animation-delay:-'+Math.max(0,(Date.now()-s.clock)/1000)+'s"></i></div><small>Finish before the bar runs out for 5 bonus points.</small>')+feedback+(!L&&!report&&s.phase==='exam'?medBtn('Change test','unpick',0,'changeTest'):'')+'</div>'
let display=report||!s.equipped?'<div class="bed">'+patient(s.focus)+'<div class="monitor"><div class="pulseTrace"></div>'+(report?(value?'Chart this • '+value:'Task complete ✓'):L?'Skills lab':kids[s.focus]+' • '+rooms[s.room])+'</div></div>':'<div id="procedure"></div>'
frame(head+'<div class="procedure"><div class="playArea">'+display+'</div>'+chart+'</div>')
if(report)beep(850,.2);else if(s.equipped)procedure(type)}
function procedure(type){
let el=$('#procedure'),seed=g.seed,h=g.shift,j=g.parts,alive=true,drag=false,pt=[0,0],start=null,amount=0,target=[],state=0,scanned=false,lastBeat=-1,missed=false,phase=0,raf,now=performance.now(),prev=now,origin=now,tapAt=-1
let sim=type==='arm'||type==='leg',loc=type==='leg'||['cast','align'].includes(type)&&(g.mission===7||g.lab===6)?1:0
let modePic=['pulse','temp','call','lungs'].includes(type)?-1:type==='ears'?3:['look','wash','press','op','pull','patch','stitch','cut','cool'].includes(type)?2:type==='eyes'?4:loc
let total=({lungs:4,look:3,hands:7+h,pulse:4+h,ears:3+h,eyes:4+h,press:3+h,pull:2+h,patch:3,op:2+h,cast:4+h,stitch:4+h,cut:2+h})[type]||1
if(g.hospital9&&type==="pulse")total=3
let instruction=$( '#progress'),hint=t=>{if(instruction.textContent!==t)instruction.textContent=t}
function end(t){if(!alive)return;alive=false;cancelAnimationFrame(raf);beep(t==='oops'?155:740,.14);act(t)}
function good(){end(j+1<total?'part':'task')}
function bad(){end('oops')}
clean=()=>{alive=false;cancelAnimationFrame(raf)}
el.innerHTML=(modePic===-1?patient(g.focus):modePic===4?'<div class="whitechart"></div>':'<div class="model model'+modePic+'"></div>')+'<canvas width="1000" height="1000"></canvas>'
let canvas=el.querySelector('canvas'),z=canvas.getContext('2d');z.scale(2,2);z.lineCap=z.lineJoin='round'
const white='#fff',navy='#103664',teal='#00aa85',red='#e43d5e',yellow='#ffcb37',blue='#176cda'
let dot=(x,y,r,c,stroke,w=3)=>{z.beginPath();z.arc(x,y,r,0,Math.PI*2);z.fillStyle=c;z.fill();if(stroke){z.lineWidth=w;z.strokeStyle=stroke;z.stroke()}}
let line=(a,b,c,w=5)=>{z.beginPath();z.moveTo(...a);z.lineTo(...b);z.strokeStyle=c;z.lineWidth=w;z.stroke()}
let box=(x,y,w,b,c,r=10)=>{z.beginPath();z.roundRect(x,y,w,b,r);z.fillStyle=c;z.fill()}
let text=(a,x,y,size=22,c=white)=>{z.textAlign='center';z.textBaseline='middle';z.font=size+'px Pop';z.fillStyle=c;z.fillText(a,x,y,476)}
let label=(s,y=466)=>{box(12,y-23,476,46,'#08254bea',17);text(s,250,y,20)}
let near=(a,b,r=36)=>Math.hypot(a[0]-b[0],a[1]-b[1])<=r
let ring=(p,c=blue,r=26)=>{dot(...p,r,'#ffffff6b',white,7);dot(...p,r,'#0000',c,4)}
let bar=(n)=>{box(55,390,390,23,navy);box(58,393,Math.max(1,384*Math.min(1,n)),17,'#45f7cb')}
function marker(a,b,c=teal){z.setLineDash([7,10]);line(a,b,white,5);z.setLineDash([]);ring(a);ring(b,c)}
function spot(p){return [p[0],p[1]]}
let angle=(seed+Math.floor(Math.abs(Math.sin(seed+j*41))*97))%4,goal=breakPosition(seed),centre=150+seed%175
let coords=[[85,121],[196,172],[381,124],[318,225],[115,270],[397,327],[226,354],[217,86],[256,256],[90,387]]
let micro=coords.slice(0,5+h).map(([x,y])=>[x,y,1])
let fingers=[[190,112],[219,56],[260,34],[292,52],[150,152],[261,118],[215,153],[295,156],[249,204],[201,199]]
let germ=fingers[(j+seed)%10]
let targetBand=34-h*5,cycle=60000/g.bpm
if(type==='pull'){let x=[130,240,170,300,330][j],y=[166,109,339,244,370][j];target=[[x,y],[x+87,y-62]]}
if(type==='patch')target=[[250,403],[[112,138],[350,181],[196,287]][j]]
if(type==='stitch'||type==='cast'){
let stretch=type==='cast'?62:66,y=type==='cast'?(loc?105:228)+j*(loc?193:189)/(total-1):110+j*260/(total-1)
let mid=type==='cast'?250:250+Math.sin(j*2)*17
target=[[mid-stretch,y],[mid+stretch,y+(type==='cast'?8:0)]];if(j%2)target.reverse()}
if(type==='sensor')target=[[400,360],[260,44]]
if(type==='pressure')target=[[99,352],[252,339]]
if(type==='align')target=[[393,385],[245,247]]
let low=500,high=0,beam=230,scope=[245,245],hidden=[[220,210],[174,287],[280,156],[302,277],[192,162],[249,315]][(seed+j)%6]
let operationPath=[[108,347],[108,235],[220,235],[220,140],[377,140]]
if(j%2)operationPath=operationPath.map(([x,y])=>[500-x,y])
if(j%3===2)operationPath=operationPath.map(([x,y])=>[x,490-y])
function pathDistance(p,a,b){let dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)}
function validPath(p){return operationPath.slice(1).some((b,i)=>pathDistance(p,operationPath[i],b)<33-h*4)}
function draw(){
if(!alive)return
now=performance.now();let dt=Math.min(55,now-prev);prev=now;let t=now-origin
z.clearRect(0,0,500,500)
if(type==='lungs'){
 let pts=[[185,322],[325,322],[177,390],[330,390]],a=pts[j],wheeze=g.mission===2&&!g.treated
 pts.forEach((p,i)=>{if(i<j)dot(...p,14,teal,white);else if(i===j)ring(p,yellow,34)})
 if(drag){
 line([pt[0]+80,508],pt,navy,10);dot(...pt,27,'#aec5ca',white,3);dot(...pt,21,navy);dot(...pt,16,'#628093')
 if(near(pt,a,40)){
 if(!amount&&g.hospital9&&sound&&(now-tapAt>1200||tapAt<0)){tapAt=now
  try{
   audio??=new AudioContext()
   let n=audio.createBuffer(1,Math.floor(audio.sampleRate*1.25),audio.sampleRate),data=n.getChannelData(0),soft=0
   for(let k=0;k<data.length;k++){
    let sec=k/audio.sampleRate
    soft=soft*.82+(Math.random()-.5)*.18
    data[k]=Math.sin(Math.PI*k/data.length)**2*(soft*.58+(wheeze?.045*Math.sin(6.283*(530*sec-53*sec*sec)):0))
   }
   let src=audio.createBufferSource();src.buffer=n;src.connect(audio.destination);src.start()
  }catch{}
 }
 amount+=dt
 }else amount=0
 }else amount=0
 box(19,15,462,62,'#08243edf');if(!amount)text('Breathing monitor',250,45,19);else if(amount>660)text(wheeze?'Whistling sound':'Air moving',250,109,19,navy)
 for(let i=0;i<420;i++){let q=i/420;line([40+i,47],[40+i,47+Math.sin(i*.78)*Math.sin(q*6.28)*Math.min(1,amount/700)*22*(wheeze?1:Math.sin(i*.094))],teal,2)}
 label('Hold the stethoscope in each ring');hint(j+' / 4 areas • '+Math.floor(Math.min(100,amount/14))+'%');if(amount>1400)return good()
}
else if(type==='look'){
 let style=({6:1,4:2,8:3,10:3})[g.mission]||0
 for(let k=0;k<3;k++){
 let a=[[142,171],[341,214],[234,325]][k], [x,y]=a
 dot(x,y,38,style===2?'#dd705299':'#e58d7455')
 if(style===1)line([x-19,y+16],[x+19,y-16],'#603818',7)
 else if(style===2)dot(x+2,y-5,25,'#f59c7888')
 else for(let l=0;l<(style===3?1:3);l++)line([x-32,y-16+l*10],[x+32,y+4+l*10],style===3?'#a64a42':'#b66256',style===3?10:3)
 if(k===j)ring(a,yellow,46);else if(k<j)text('✓',x,y,36,teal)
 if(k===j&&drag&&near(pt,a,38))amount+=dt
 }
 if(drag){line([pt[0]+37,pt[1]+37],[pt[0]+82,pt[1]+82],navy,17);dot(...pt,60,'#b1efff44',navy,7)}
 bar(amount/1000);label('Hold the lens on the marked area');hint(j+' / 3 skin checks');if(amount>=1000)return good()
}
else if(type==='pulse'){
 if(!state){let heart=[286,355];if(drag&&near(pt,heart,h?47:63)){amount+=dt;dot(...pt,25,'#a8b6c4',navy,5);dot(...pt,15,white);if(amount>760){state=1;origin=now;amount=0;drag=false}}else{amount=0;if(!h||t>5500)ring(heart,teal,39)}
 label('Hold over the heart until you hear it');bar(amount/760);hint('Locate the heart')}
 else{let beat=Math.floor(t/cycle),f=t%cycle/cycle;phase=Math.min(f,1-f)
 if(lastBeat!==beat){lastBeat=beat;beep(98,.21,.22);setTimeout(()=>beep(74,.15,.2),135)}
 box(28,300,444,184,navy,25);dot(250,380,48+18*Math.max(0,1-phase*6),phase<.22-h*.025?teal:'#385b7b',white,4);text('♥',250,380,54);text('Tap the heart on each beat',250,458);hint(amount+' / '+total+' beats')}}
else if(['temp','call','sensor'].includes(type)){
 let call=type==='call',sensor=type==='sensor'
 if(sensor&&!state){marker(...target);let [x,y]=drag?pt:target[0];box(x-43,y-26,86,52,'#268fff');box(x-28,y-17,56,34,navy);text('O₂',x,y,19);label('Slide the clip onto the fingertip');hint('Attach clip')}
 else{
 let a=call?[250,333]:sensor?[250,304]:[250,g.hospital9?111:80],r=call?64:43
 if(call){dot(...a,79,red,white,6);text('CALL',...a,36);label('Hold for the emergency team')}
 else if(sensor){box(211,22,80,48,blue);text('O₂',250,46);box(28,210,444,158,navy,22);let x=250+Math.sin(t*.002)*98;dot(x,290,47,teal,white,4);a=[x,290];label('Follow the moving signal with your finger')}
 else{ring(a,teal);label('Keep the thermometer on the forehead');if(drag){line(pt,[pt[0]+113,pt[1]-68],white,22);dot(...pt,10,blue)}}
 if(drag&&near(pt,a,r)){amount+=dt}else amount=Math.max(0,amount-dt*1.2)
 let needed=call?1300:sensor?3600:2400;bar(amount/needed);hint(Math.floor(100*amount/needed)+'% steady');if(amount>=needed)return good()}}
else if(type==='pressure'){
 if(!state){marker(...target);let [x,y]=drag?pt:target[0];box(x-60,y-41,120,82,'#7435b3');box(x-60,y-15,120,30,'#ac81de');label('Drag the cuff onto the arm');hint('Fit cuff')}
 else{box(28,50,444,397,navy,24);box(55,136,390,46,'#7d4054');box(250-targetBand*1.65,136,targetBand*3.3,46,'#31d9a6');phase=Math.max(0,phase-dt*.019);let x=60+phase*3.8;line([x,126],[x,194],white,8);text('Tap PUMP to stay in the green',250,97);dot(250,296,69,'#9766ea',white,5);text('PUMP',250,296,27);if(Math.abs(phase-50)<targetBand*.43)amount+=dt;bar(amount/3000);hint(Math.floor(amount/30)+'% in range');if(amount>=3000)return good()}}
else if(type==='ears'){
 z.fillStyle='#092a48b5';z.fillRect(0,0,500,500);z.save();z.beginPath();z.arc(...scope,65,0,Math.PI*2);z.clip();z.clearRect(0,0,500,500);ring(hidden,yellow,12);z.restore();dot(...scope,65,'#0000',navy,11);dot(...scope,10,'#fff6',teal,3)
 if(drag&&near(scope,hidden,26-h*2))amount+=dt;else amount=0;bar(amount/650);label('Move the lens. Hold its centre on a target.');hint(j+' / '+total+' found');if(amount>650)return good()}
else if(type==='eyes'){
 text('VISION CHECK',250,52,25,navy)
 z.save();z.translate(250,205);z.rotate(angle*Math.PI/2);let u=36-j*4;for(let i of [-1,0,1])line([-u,i*u],[u,i*u],navy,u*.41);line([-u,-u],[-u,u],navy,u*.41);z.restore()
 for(let i=0;i<4;i++){dot(70+i*120,360,43,blue);text('→↓←↑'[i],70+i*120,360,39)}
 label('Swipe or tap the matching arrow');hint(j+' / '+total+' read')}
else if(type==='hands'){for(let i=j;i<total;i++){let a=fingers[(i+seed)%10];dot(...a,18,'#52d68b',navy,2);text('✳',...a,24,navy)}ring(germ,yellow,22);label('Scrub the glowing germ back and forth');bar(amount/145);hint(j+' / '+total+' clean')}
else if(type==='press'){let p=coords[(seed+j)%7];for(let i=0;i<j;i++){let [x,y]=coords[(seed+i)%7];box(x-32,y-32,64,64,'#fff9ee');text('✓',x,y,33,teal)}
ring(p,teal,34);if(drag&&near(pt,p,38))amount+=dt;else amount=0;bar(amount/920);label('Hold the gauze on the glowing spot');hint(j+' / '+total+' covered');if(amount>=920)return good()}
else if(type==='op'){
 let width=2*(33-h*4)
 for(let [color,w] of [[red,width+18],[navy,width]])for(let i=1;i<operationPath.length;i++)line(operationPath[i-1],operationPath[i],color,w)
 dot(...operationPath.at(-1),width/2,teal);text('✓',...operationPath.at(-1),26);let a=drag?pt:operationPath[0];dot(...a,17,yellow,white);line([a[0]+78,a[1]+108],[a[0]+12,a[1]+17],'#c4e0ee',11);line([a[0]+12,a[1]+17],[a[0]-16,a[1]+4],white,5);line([a[0]+12,a[1]+17],[a[0]+10,a[1]-11],white,5)
 label('Guide the fragment to the green exit');hint(j+' / '+total+' pieces')}
else if(type==='cut'){let x=250+Math.sin(t*(.0025+h*.0004))*172;phase=x;let goal=140+((seed+j*113)%220);line([51,252],[449,252],navy,6);box(goal-targetBand,180,targetBand*2,140,'#ffdd48bc');dot(x,248,34,white,navy,3);text('✂',x,248,44,navy);label('Tap when the scissors reach gold');hint(j+' / '+total+' trimmed')}
else if(type==='wash'||type==='cool'){
 let hot=type==='cool';for(let m of micro){if(drag&&near(pt,m,46))m[2]=Math.max(0,m[2]-dt/(hot?380:210));else if(hot)m[2]=Math.min(1,m[2]+dt*.000049)
 let [x,y,r]=m;if(r<(hot?.5:.01)){dot(x,y,21,'#8cdeefc8');text('✓',x,y,24,teal)}else if(hot){dot(x,y,26*r+10,'#f25955aa');text('≈',x,y,39,white)}else{dot(x,y,20*r,'#84522f');dot(x+18,y+12,10*r,'#995c31')}}
 if(drag)dot(...pt,27,'#39bfff88',white,3)
 let left=micro.filter(m=>m[2]>=(hot?.5:.01)).length;hint(left+' left');label(hot?'Cool all spots before they warm up':'Hold water over each dirt spot');if(!left)return good()}
else if(sim||type==='align'){
 if(sim){if(drag){low=Math.min(low,pt[1]);high=Math.max(high,pt[1])}beam=drag?Math.min(400,Math.max(96,pt[1])):beam;z.save();z.beginPath();z.rect(15,beam-70,470,140);z.clip()}
 box(0,0,500,500,navy);for(let i=0;i<500;i+=25){line([i,0],[i,500],'#ffffff19',1);line([0,i],[500,i],'#ffffff19',1)}
 for(let x of [247,309]){let w=x===247?40:26;line([x,79],[x,417],'#b6eeff',w);line([x,79],[x,417],'#75a5cf',w*.5);for(let y of [78,420])dot(x,y,w*.73,'#b6eeff')}
 if(sim){let x=seed%2?247:309;let jag=[[x-22,goal-8],[x-2,goal+6],[x+8,goal-7],[x+23,goal+10]];if(filmBreak(g))for(let i=1;i<4;i++)line(jag[i-1],jag[i],navy,8);z.restore()
 line([15,beam],[485,beam],yellow,2);label('Sweep top to bottom in one stroke');hint(Math.max(0,Math.min(100,Math.round((high-low)/3.1)))+'% scanned')}
 else{box(216,187,59,120,navy,0);let [x,y]=drag?pt:target[0];line([x,y-43],[x,y+43],'#b6eeff',40);line([x,y-43],[x,y+43],'#75a5cf',19);label('Fit the missing piece into the scan');hint('X-ray puzzle')}}
else if(type==='cast'||type==='stitch'){
 let stitch=type==='stitch'
 if(stitch){line([247,86],[250,394],'#ba735a',10)}
 for(let i=0;i<j;i++){let y=stitch?110+i*260/(total-1):(loc?105:228)+i*(loc?193:189)/(total-1);line([190,y],[310,y+5],stitch?navy:i%2?'#e360ad':'#904fc9',stitch?5:(loc?193:189)/(total-1)+6)}
 marker(...target,yellow);if(drag)line(target[0],pt,stitch?blue:'#a465e1',stitch?5:22)
 label('Trace from blue to gold. Stay on the line.');hint(j+' / '+total+' done')}
else if(type==='pull'){marker(...target);let [x,y]=drag?pt:target[0];line([x-19,y+13],[x+21,y-15],'#703e1b',9);line([x+55,y+64],[x,y],'#b8cde1',10);line([x+55,y+64],[x+12,y-6],white,6);label('Pull in a straight line to the green ring');hint(j+' / '+total+' removed')}
else if(type==='patch'){
 for(let i=j;i<3;i++){let [x,y]=[[112,138],[350,181],[196,287]][i];line([x-36,y-7],[x+36,y+7],'#bd6462',6)}
 let plaster=([x,y])=>{box(x-63,y-22,126,44,'#4187c3',22);box(x-21,y-22,42,44,'#d0f2ff',6);text('♥',x,y,21,red)}
 for(let i=0;i<j;i++)plaster([[112,138],[350,181]][i]);ring(target[1],teal);plaster(drag?pt:target[0]);label('Centre the plaster over the next scratch');hint(j+' / '+total+' covered')}
raf=requestAnimationFrame(draw)}
function xy(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*500/r.width,(e.clientY-r.top)*500/r.height]}
el.onpointerdown=e=>{if(!alive||!e.isPrimary)return
let p=xy(e);if(sim){low=Math.min(low,p[1]);high=Math.max(high,p[1])}
if(type==='pulse'&&state){let mark=Math.round((performance.now()-origin)/cycle);if(mark===tapAt)return;tapAt=mark;if(near(p,[250,380],84)&&phase<.24-h*.025){beep(500);amount++;if(amount>=total)end('task')}else{if(!g.hospital9)amount=Math.max(0,amount-1);beep(155)}return}
if(type==='pressure'&&state){if(near(p,[250,296],80)){phase=Math.min(100,phase+11);beep(220)}return}
if(type==='cut')return Math.abs(phase-(140+(seed+j*113)%220))<targetBand?good():bad()
if(type==='op'&&!near(p,operationPath[0],32))return hint('Start on the fragment')
if(target.length&&!state&&!near(p,target[0],type==='patch'||type==='pressure'||type==='align'?65:36))return hint('Start on the movable piece')
drag=true;pt=start=p;el.setPointerCapture(e.pointerId);if(type==='ears')scope=p}
el.onpointermove=e=>{if(!alive||!drag||!e.isPrimary)return
let p=xy(e);if(sim){low=Math.min(low,p[1]);high=Math.max(high,p[1])}
if(type==='hands'&&near(p,germ,34)){amount+=Math.min(26,Math.hypot(pt[0]-p[0],pt[1]-p[1]));if(amount>=145)return good()}
if(type==='op'){let steps=Math.ceil(Math.hypot(p[0]-pt[0],p[1]-pt[1])/4);for(let i=1;i<=steps;i++)if(!validPath(pt.map((v,k)=>v+(p[k]-v)*i/steps)))return bad();if(near(p,operationPath.at(-1),22))return good()}
if(type==='ears')scope=p
if(target.length&&!state){
 if(['cast','stitch','pull'].includes(type)&&pathDistance(p,...target)>44-6*h)return bad()
 if(near(p,target[1],type==='align'?21:31-h*3)){
 if(type==='sensor'||type==='pressure'){drag=false;state=1;amount=0;return}
 return good()}}
pt=p}
el.onpointerup=e=>{if(!drag||!e.isPrimary||!alive)return;drag=false;let p=xy(e);if(sim){low=Math.min(low,p[1]);high=Math.max(high,p[1])}
if(sim){high=Math.max(high,p[1]);if(low<=100&&high>=410)return good();low=500;high=0;return hint('Start above the bone. Sweep past the bottom.')}

if(type==='eyes'){let dx=p[0]-start[0],dy=p[1]-start[1],a=Math.max(Math.abs(dx),Math.abs(dy))>26?Math.abs(dx)>Math.abs(dy)?dx>0?0:2:dy>0?1:3:p[1]>309&&p[1]<410?Math.floor((p[0]-10)/120):-1;if(a>=0)return a===angle?good():bad()}
if(type==='op'||target.length&&!state)return bad()}
el.onpointercancel=()=>{drag=false}
draw()}
