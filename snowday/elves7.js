const names='Pip Effie Otto Ivy Jax Dot Holly Dash Ruby Finn Lars Mei Kit Luna Alfie Nico Belle Gus Max Tilly Pearl Remy Poppy Ross'.split(' ')
const features={
'Red hat':[0,1,3,5,14,18,19,23],'Green hat':[2,4,6,13,14,16,18,21,23],'Blue hat':[7,10,15,17,22],'Purple hat':[9,12,20],
'Glasses':[2,4,5,8,12,15,19],'Holly berries':[0,2,5,8,10,13,19],'Striped hat':[1,14,15,18],'Bell on hat':[1,2,3,4,6,9,12,13,14,15,17,18,19,20,21,22,23],
'Ginger hair':[0,8,14,23],'Blond hair':[1,9,16],'White hair':[2,5,10,12,17,20],'Dark hair':[3,4,6,7,11,13,15,18,19,21,22],
'Scarf':[4,7,12,20,21],'Moustache':[2,10,17,23],'Earrings':[3,5,6,13,19,20,22],'Bow or bow tie':[1,6,16,19,23],'Braids':[1,13,19,20],'Pom-pom':[0,5,7],'Winking':[1,9],'Both eyes shut':[10,14,18,20],
'Teeth showing':[0,2,3,4,6,7,8,10,11,12,14,15,17,18,20,21,22],'White hat trim':[0,5,16,20],'Red shirt':[1,2,6,10,14,16,21],'Yellow shirt':[12,15],'Earmuffs':[11],'Goggles':[21],'Beard':[2,17]}
const traits=Object.keys(features),allElves=range(24),pairs=allElves.flatMap(i=>allElves.slice(i+1).map(j=>[i,j]))
const face=i=>'<div class="mug" style="background-position:'+(i%6*20)+'% '+Math.floor(i/6)*100/3+'%"></div>'
const player=i=>mode==='local'?'Player '+(i+1):i===me?'You':mode==='net'?seatName(i):'Computer'
const howMany=(ids,q)=>ids.filter(i=>q.every(n=>features[traits[n]].includes(i))).length
const labelQ=q=>q.map(n=>traits[n]).join(' + ')
function answers(s,k){return (s.count===2?pairs:allElves.map(i=>[i])).filter(ids=>s.history[k].every(([q,n])=>howMany(ids,q)===n))}
function elfInit(){return {id:1,turn:0,count:0,secret:[[],[]],history:[[],[]],down:[[],[]],order:shuffle(range(24)),won:0,pass:false,level:1,phase:'setup'}}
function elfAct(t,v,p){
if(g.easy)return easyAct(t,v,p)
let s=g,k=s.turn;if(s.won||mode==='net'&&p!==k)return false
if(t==='setup'&&s.phase==='setup'&&[1,2,3].includes(v)){s.count=v===1?1:2;s.level=v;s.phase='hide';if(mode==='solo')s.secret[1]=shuffle(range(24)).slice(0,s.count);return true}
if(s.pass){if(t!=='ready')return false;s.pass=false;return true}
let legal=s.count>0&&Array.isArray(v)&&v.length===s.count&&new Set(v).size===v.length&&v.every(x=>allElves.includes(x))
if(t==='hide'&&legal&&s.phase==='hide'){s.secret[k]=v;s.turn=s.secret[1].length?0:1;if(!s.turn)s.phase='play';s.pass=mode==='local';return true}
if(s.phase!=='play')return false
if(t==='flip'&&allElves.includes(v)){let a=s.down[k];if(a.includes(v))a.splice(a.indexOf(v),1);else a.push(v);return true}
if(t==='restore'){s.down[k]=[];return true}
if(t==='guess'&&legal){s.won=1+(v.every(i=>s.secret[1-k].includes(i))?k:1-k);s.final=[k,v];return true}
if(t!=='ask'||!Array.isArray(v)||v.length<1||v.length>2||!v.every(i=>Number.isInteger(i)&&traits[i])||s.history[k].some(([q])=>q.join()===v.join()))return false
s.history[k].unshift([v,howMany(s.secret[1-k],v)]);s.turn=1-k;s.pass=mode==='local';return true}
function botPlan(s){
let a=answers(s,1)
if(a.length<=1)return ['guess',a[0]]
let qs=range(traits.length).map(j=>[j])
function rank(q){let b=[0,0,0];for(let c of a)b[howMany(c,q)]++;return b.reduce((x,n)=>x+n*n,0)}
function ordered(){return shuffle(qs).map(q=>[q,rank(q)]).filter(([,r])=>r<a.length*a.length).sort((x,y)=>x[1]-y[1])}
let b=ordered();if(!b.length||s.level===3&&a.length<24){qs=qs.concat(traits.flatMap((_,i)=>range(i).map(j=>[j,i])));b=ordered()}
return b.length?['ask',b[rnd(Math.min(b.length,s.level===3?1:s.level===2?6:9))][0]]:['guess',a[0]]}
let marked=[],guessing=false,clues=[]
function elfPick(i){if(g.phase==='play'&&!guessing)return act('flip',i)
if(marked.includes(i))marked=marked.filter(a=>a!==i);else{if(marked.length===g.count)marked.shift();marked.push(i)}
elves()}
function lockElf(){let ids=marked.slice(),t=guessing?'guess':'hide';modal('<h2>'+ids.map(i=>names[i]).join(' & ')+'</h2><div class="row">'+ids.map(i=>'<div class="portrait">'+face(i)+'</div>').join('')+'</div><p>'+(guessing?'A wrong guess loses this round.':'Keep your secret safe.')+'</p>'+btn(guessing?'Final guess':'Lock in',"dismiss();act('"+t+"',["+ids+"])","sun wide")+btn('Change','dismiss()','wide'))}
function chooseQuestion(q=-1){if(q<0)clues=[];else if(clues.includes(q))clues=clues.filter(i=>i!==q);else{if(clues.length===2)clues=[];clues.push(q);clues.sort((a,b)=>a-b)}
let used=g.history[g.turn].some(([a])=>a.join()===clues.join())
modal('<h2>Ask a question</h2><small>Pick one trait or combine two. Both traits must belong to the same elf.</small><div class="clueGrid">'+traits.map((a,i)=>btn(a,'chooseQuestion('+i+')',clues.includes(i)?'on':'')).join('')+'</div>'+btn(used?'Already asked':clues.length?labelQ(clues)+'?':'Choose a trait',"dismiss();act('ask',["+clues+"])","wide sun","",used||!clues.length))}
function clueBook(k){modal('<h2>Clue book</h2>'+g.history[k].map(([q,n])=>'<div class="bar"><span>'+labelQ(q)+'</span><span class="tag">'+clueWord(n)+'</span></div>').join('')+'<small>Tap a portrait to lower it. Tap the back to bring it up again.</small>'+btn('Close','dismiss()','blue'))}
const clueWord=n=>g.count===1?(n?'Yes':'No'):['Neither','One elf','Both elves'][n]
function elves(){
if(g.easy)return easyScreen()
let s=g,k=s.turn,v=mode==='local'||me<0?k:me,active=me>=0&&v===k,hide=s.phase==='hide'
if(!s.count){marked=[];guessing=false;frame('<div class="stage"><div class="box col choice"><div class="parade">'+s.order.slice(0,5).map(face).join('')+'</div><h2>Pick your mystery</h2><p>Ask a question, study the answer and flip down the faces yourself. One wrong final guess ends the round.</p>'+['One secret elf','Double mystery • 2 elves','Expert duo • 2 elves'].map((a,i)=>btn(a,"act('setup',"+(i+1)+")",i===1?'wide sun':'wide','search',!!me)).join('')+'<small>'+(me?'Player 1 chooses.':mode==='solo'?'The expert computer searches for the question that rules out the most pairs.':'Expert mode hides the automatic clue summaries. Use your clue book.')+'</small></div></div>');return}
if(s.won){frame('<div class="stage col"><div class="row">'+s.secret.map((a,i)=>'<div class="box"><h3>'+player(i)+'</h3><div class="row">'+a.map(j=>'<div class="reveal">'+face(j)+names[j]+'</div>').join('')+'</div></div>').join('')+'</div>'+finish(player(s.won-1)+(player(s.won-1)==='You'?' win!':' wins!'),player(s.final[0])+' guessed '+s.final[1].map(i=>names[i]).join(' and ')+'.')+'</div>');marked=[];guessing=false;return win()}
if(s.pass){marked=[];guessing=false;frame('<div class="stage"><div class="box col"><h2>Pass to '+player(k)+'</h2>'+btn('Ready',"act('ready')",'sun')+'</div></div>');return}
if(!active){marked=[];guessing=false;if(mode==='solo')job=setTimeout(()=>act(...botPlan(g)),1650)}
let board=s.order.map(i=>{let down=s.down[v].includes(i)&&!guessing;return '<button aria-label="'+names[i]+(down?' down':'')+'" onclick="elfPick('+i+')" class="flipper '+(down?'folded':'')+(marked.includes(i)?' picked':'')+'" '+(!active?'disabled':'')+'><span class="tilefront">'+face(i)+'<span>'+names[i]+'</span></span><span class="hinge"></span></button>'}).join('')
let control=!active?'<h3>'+player(k)+' is '+(hide?'choosing':'thinking')+'…</h3>':hide||guessing?'<h2>'+(guessing?'Final guess':'Keep it secret')+'</h2><p>Pick '+s.count+' '+(s.count>1?'elves':'elf')+'.</p>'+btn('Confirm '+marked.length+' / '+s.count,'lockElf()','sun wide','check',marked.length!==s.count)+(guessing?btn('Cancel','guessing=false;marked=[];elves()'):''):btn('Ask a question','chooseQuestion()','sun wide','search')+btn('Make a guess','guessing=true;marked=[];elves()','blue wide')
let hist=s.history[v]
let side=(!hide?'<div class="row">'+(me<0?[]:s.secret[v]).map(i=>'<div class="secretmini">'+face(i)+names[i]+'</div>').join('')+'<small>'+(me<0?'Watching':'My secret')+'<br>'+ (24-s.down[v].length)+' up</small></div>':'')+control
if(!hide)side+='<div class="notes">'+(hist.length?hist.slice(0,s.level===3?1:3).map(([q,n])=>'<p>'+labelQ(q)+'? <strong>'+clueWord(n)+'</strong></p>').join(''):'Tap a face to flip it down or back up.')+'</div><div class="row">'+btn('Clues ('+hist.length+')','clueBook('+v+')','tiny')+btn('Stand all',"act('restore')",'tiny','',!active)+'</div>'
frame('<div class="stage myst"><div class="rack '+(v?'redrack':'')+'">'+board+'</div><div class="side box col">'+side+'</div></div>')}

// Guided play. Every detective has a separate hidden target.
// The board and offered questions depend only on answers already given.
const seatName=i=>['Fox','Bear','Panda','Bunny'][i],token=i=>faces[i]+' '+seatName(i)
const kidQuestions=[
 'Is the hat red?', 'Is the hat green?', 'Is the hat blue?', 'Is the hat purple?',
 'Does the elf wear glasses?', 'Can you see holly berries?', 'Does the hat have stripes?', 'Is there a bell on the hat?',
 'Does the elf have red hair?', 'Does the elf have blond hair?', 'Does the elf have white hair?', 'Does the elf have dark hair?',
 'Is the elf wearing a scarf?', 'Does the elf have a moustache?', 'Is the elf wearing earrings?', 'Can you see a bow?',
 'Does the elf have braids?', 'Is there a pom-pom?', 'Is the elf winking?', 'Are both eyes closed?',
 'Can you see teeth?', 'Does the hat have white trim?', 'Is the shirt red?', 'Is the shirt yellow?',
 'Is the elf wearing earmuffs?', 'Can you see goggles?', 'Does the elf have a beard?']
const kidSymbols=['🔴','🟢','🔵','🟣','👓','🍒','🎩','🔔','🟠','🟡','⚪','⚫','🧣','🥸','💎','🎀','🎗️','❄️','😉','😌','🦷','☁️','👕','👕','🎧','🥽','🧔']
const easyPool=[4,0,1,2,3,12,6,9,10,11,16,19,26,13,8,24,25,5,17,7,14,15,18,20,21,22,23]
const matchesKid=(i,q)=>features[traits[q]].includes(i)
function easyInit(n){
 const order=shuffle(range(24)).slice(0,12)
 return {id:1,easy:true,total:n,order,targets:shuffle(order.slice()).slice(0,n),turn:0,won:0,last:-1,history:range(n).map(()=>[])}
}
function standing(s,k){return s.order.filter(i=>s.history[k].every(([q,yes])=>matchesKid(i,q)===yes))}
function choicesFor(ids){
 const splits=new Set(),out=[]
 for(let q of easyPool){
 let code=ids.map(i=>+matchesKid(i,q)),n=code.filter(Boolean).length
 if(!n||n===ids.length)continue
 let id=code[0]?code.map(i=>1-i).join(''):code.join('')
 if(splits.has(id))continue
 splits.add(id);out.push([q,Math.min(n,ids.length-n)])
 }
 return out.sort((a,b)=>b[1]-a[1]).map(a=>a[0])
}
function easyAct(t,v,p){
 let s=g,k=s.turn
 if(s.won||mode==='net'&&p!==k)return false
 let ids=standing(s,k)
 if(t==='found'&&ids.length===1&&ids[0]===v&&s.targets[k]===v){s.won=k+1;return true}
 if(t!=='clue'||!choicesFor(ids).includes(v))return false
 s.history[k].push([v,matchesKid(s.targets[k],v)])
 s.last=k
 if(standing(s,k).length>1||mode==='solo'&&k===1)s.turn=(k+1)%s.total
 return true
}
function guideName(k){
 if(mode==='solo')return k?'Computer':'You'
 return token(k)
}
function easyScreen(){
 const s=g,k=s.turn,watching=mode==='net'&&me<0,local=mode==='local',active=local||me===k
 const v=local||watching?k:me,ids=standing(s,v),last=s.history[v].at(-1),left=ids.length
 if(s.won){
 let w=s.won-1,elf=s.targets[w],winner=!local&&me===w?'You win!':guideName(w)+' wins!'
 frame('<div class="stage"><div class="box col kidWin"><h2>'+winner+'</h2><div class="prize">'+face(elf)+'</div><h2>It was '+names[elf]+'!</h2><p>'+s.history[w].length+' clues solved the mystery.</p>'+(isHost()?btn('Play again','again()','wide familyBtn sun','rotate-ccw')+btn(mode==='net'?'Back to room':'Games','start(-1)','wide'):'<p>Wait for the host to start again.</p>')+'</div></div>');win();return}
 let done=left===1,hot=done&&active
 let lead=watching?'Watching '+token(k):local?token(k)+'’s turn':active?'Your turn!':guideName(k)+'’s turn'
 let line=watching?(done?'One elf left!':'Watch the cards flip.'):active?done?'Tap '+names[ids[0]]+' to win!':'Tap one question.':mode==='solo'?'Wait for the computer.':'Wait for your turn.'
 let instruction=active&&!done?'I’ll flip the wrong cards for you.':watching?'You can watch every turn.':hot?'Only one elf fits all your clues.':'Your cards are safe.'
 let qs=choicesFor(ids).slice(0,3)
 let answer=last?'<div class="kidAnswer '+(last[1]?'yes':'no')+'">'+kidQuestions[last[0]]+' <b>'+(last[1]?'Yes!':'No!')+'</b></div>':''
 let other=s.last>=0&&s.last!==v?s.history[s.last].at(-1):null
 let past=other&&(!active||local)?'<div class="otherClue">'+guideName(s.last)+' asked “'+kidQuestions[other[0]]+'” <b>'+(other[1]?'Yes':'No')+'</b></div>':''
 let actions=active?(done?btn('Found '+names[ids[0]]+'!',"act('found',"+ids[0]+")",'kidFound sun wide','check'):qs.map(q=>btn('<span aria-hidden="true">'+kidSymbols[q]+'</span>'+kidQuestions[q],"act('clue',"+q+")",'kidQuestion')).join('')):''
 let track=range(s.total).map(i=>'<span class="'+(k===i?'turnKid':'')+'">'+(mode==='solo'?(i?'🤖':'🦊'):faces[i])+' '+(mode==='solo'?guideName(i):seatName(i))+' · '+standing(s,i).length+'</span>').join('')
 let board=s.order.map(i=>{
 let up=ids.includes(i)
 return '<button class="flipper '+(up?'':'folded')+(up&&hot?' finalKid':'')+'" aria-label="'+names[i]+(up?'':' out')+'" '+(hot&&up?'onclick="act(\'found\','+i+')"':'disabled')+'><span class="tilefront">'+face(i)+'<span>'+names[i]+'</span></span><span class="hinge"></span></button>'
 }).join('')
 let pane='<div class="kidPanel box'+(local?' passing':'')+'" aria-live="polite"><div class="guideTitle">'+lead+'</div><h2>'+line+'</h2><p>'+(active&&last&&!done?'':instruction)+'</p>'+answer+'<div class="kidActions">'+actions+'</div>'+past+'<div class="kidLeft">'+left+' '+(done?'elf':'elves')+' left</div></div>'
 let hand=local&&s.last<0?'Start with '+token(0):local&&s.last>=0&&s.last!==k?'Pass to '+token(k):!local&&!watching&&mode==='net'?'You are '+token(me):'Find your secret elf'
 frame('<div class="guided"><div class="kidStats"><b>'+hand+'</b><div>'+track+'</div></div><div class="kidMain">'+pane+'<div class="rack kidRack">'+board+'</div></div></div>')
 if(mode==='solo'&&k===1)job=setTimeout(()=>{let a=standing(g,1),opts=choicesFor(a);if(a.length===1)act('found',a[0]);else act('clue',opts.at(-1))},1550)
}

