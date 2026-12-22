const names='Pip Effie Otto Ivy Jax Dot Holly Dash Ruby Finn Lars Mei Kit Luna Alfie Nico Belle Gus Max Tilly Pearl Remy Poppy Ross'.split(' ')
const features={
'Red hat':[0,1,3,5,14,18,19,23],'Green hat':[2,4,6,13,14,16,18,21,23],'Blue hat':[7,10,15,17,22],'Purple hat':[9,12,20],
'Glasses':[2,4,5,8,12,15,19],'Holly berries':[0,2,5,8,10,13,19],'Striped hat':[1,14,15,18],'Bell on hat':[1,2,3,4,6,9,12,13,14,15,17,18,19,20,21,22,23],
'Ginger hair':[0,8,14,23],'Blond hair':[1,9,16],'White hair':[2,5,10,12,17,20],'Dark hair':[3,4,6,7,11,13,15,18,19,21,22],
'Scarf':[4,7,12,20,21],'Moustache':[2,10,17,23],'Earrings':[3,5,6,13,19,20,22],'Bow or bow tie':[1,6,16,19,23],'Braids':[1,13,19,20],'Pom-pom':[0,5,7],'Winking':[1,9],'Both eyes shut':[10,14,18,20],
'Teeth showing':[0,2,3,4,6,7,8,10,11,12,14,15,17,18,20,21,22],'White hat trim':[0,5,16,20],'Red shirt':[1,2,6,10,14,16,21],'Yellow shirt':[12,15],'Earmuffs':[11],'Goggles':[21],'Beard':[2,17]}
const traits=Object.keys(features),allElves=range(24),pairs=allElves.flatMap(i=>allElves.slice(i+1).map(j=>[i,j]))
const face=i=>'<div class="mug" style="background-position:'+(i%6*20)+'% '+Math.floor(i/6)*100/3+'%"></div>'
const player=i=>mode==='local'?'Player '+(i+1):i===me?'You':mode==='net'?'Friend':'Computer'
const howMany=(ids,q)=>ids.filter(i=>q.every(n=>features[traits[n]].includes(i))).length
const labelQ=q=>q.map(n=>traits[n]).join(' + ')
function answers(s,k){return (s.count===2?pairs:allElves.map(i=>[i])).filter(ids=>s.history[k].every(([q,n])=>howMany(ids,q)===n))}
function elfInit(){return {id:1,turn:0,count:0,secret:[[],[]],history:[[],[]],down:[[],[]],order:shuffle(range(24)),won:0,pass:false,level:1,phase:'setup'}}
function elfAct(t,v,p){
let s=g,k=s.turn;if(s.won||mode==='net'&&p!==k)return false
if(t==='setup'&&s.phase==='setup'&&[1,2,3].includes(v)){s.count=v===1?1:2;s.level=v;s.phase='hide';if(mode==='solo')s.secret[1]=shuffle(range(24)).slice(0,s.count);return true}
if(s.pass){if(t!=='ready')return false;s.pass=false;return true}
let legal=Array.isArray(v)&&v.length===s.count&&new Set(v).size===v.length&&v.every(x=>allElves.includes(x))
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
let s=g,k=s.turn,v=mode==='local'?k:me,active=v===k,hide=s.phase==='hide'
if(!s.count){marked=[];guessing=false;frame('<div class="stage"><div class="box col choice"><div class="parade">'+s.order.slice(0,5).map(face).join('')+'</div><h2>Pick your mystery</h2><p>Ask a question, study the answer and flip down the faces yourself. One wrong final guess ends the round.</p>'+['One secret elf','Double mystery • 2 elves','Expert duo • 2 elves'].map((a,i)=>btn(a,"act('setup',"+(i+1)+")",i===1?'wide sun':'wide','search',!!me)).join('')+'<small>'+(me?'Your friend chooses.':mode==='solo'?'The expert computer searches for the question that rules out the most pairs.':'Expert mode hides the automatic clue summaries. Use your clue book.')+'</small></div></div>');return}
if(s.won){frame('<div class="stage col"><div class="row">'+s.secret.map((a,i)=>'<div class="box"><h3>'+player(i)+'</h3><div class="row">'+a.map(j=>'<div class="reveal">'+face(j)+names[j]+'</div>').join('')+'</div></div>').join('')+'</div>'+finish(player(s.won-1)+(player(s.won-1)==='You'?' win!':' wins!'),player(s.final[0])+' guessed '+s.final[1].map(i=>names[i]).join(' and ')+'.')+'</div>');marked=[];guessing=false;return win()}
if(s.pass){marked=[];guessing=false;frame('<div class="stage"><div class="box col"><h2>Pass to '+player(k)+'</h2>'+btn('Ready',"act('ready')",'sun')+'</div></div>');return}
if(!active){marked=[];guessing=false;if(mode==='solo')job=setTimeout(()=>act(...botPlan(g)),1650)}
let board=s.order.map(i=>{let down=s.down[v].includes(i)&&!guessing;return '<button aria-label="'+names[i]+(down?' down':'')+'" onclick="elfPick('+i+')" class="flipper '+(down?'folded':'')+(marked.includes(i)?' picked':'')+'" '+(!active?'disabled':'')+'><span class="tilefront">'+face(i)+'<span>'+names[i]+'</span></span><span class="hinge"></span></button>'}).join('')
let control=!active?'<h3>'+player(k)+' is '+(hide?'choosing':'thinking')+'…</h3>':hide||guessing?'<h2>'+(guessing?'Final guess':'Keep it secret')+'</h2><p>Pick '+s.count+' '+(s.count>1?'elves':'elf')+'.</p>'+btn('Confirm '+marked.length+' / '+s.count,'lockElf()','sun wide','check',marked.length!==s.count)+(guessing?btn('Cancel','guessing=false;marked=[];elves()'):''):btn('Ask a question','chooseQuestion()','sun wide','search')+btn('Make a guess','guessing=true;marked=[];elves()','blue wide')
let hist=s.history[v]
let side=(!hide?'<div class="row">'+s.secret[v].map(i=>'<div class="secretmini">'+face(i)+names[i]+'</div>').join('')+'<small>My secret<br>'+ (24-s.down[v].length)+' up</small></div>':'')+control
if(!hide)side+='<div class="notes">'+(hist.length?hist.slice(0,s.level===3?1:3).map(([q,n])=>'<p>'+labelQ(q)+'? <strong>'+clueWord(n)+'</strong></p>').join(''):'Tap a face to flip it down or back up.')+'</div><div class="row">'+btn('Clues ('+hist.length+')','clueBook('+v+')','tiny')+btn('Stand all',"act('restore')",'tiny','',!active)+'</div>'
frame('<div class="stage myst"><div class="rack '+(v?'redrack':'')+'">'+board+'</div><div class="side box col">'+side+'</div></div>')}
const candy=['#f54b73','#188ff4','#fc9c1b','#9251d8','#12bd92'],flavour=['Berry','Blue ice','Mango','Grape','Mint'],marks=['♥','●','▲','◆','★']
const mascots=['🦊','🐻‍❄️','🐼','🐰','🐯','🐸'],botNames=['Maple','Frost','Pip','Honey','Mochi','Mint']
const raceName=i=>i<g.humans?player(i):botNames[i]
function raceInit(){return {id:2,setup:true,humans:mode==='solo'?1:2,bots:4,dim:11}}
function deal(){return shuffle(range(5)).slice(0,3)}
function destination(i,c,s=g){let p=s.pos[i],d=p+1;while(d<s.end&&d%5!==c)d++;return d}
function hopMove(s,d,notice){let k=s.turn,from=s.pos[k],to=Math.min(s.end,Math.max(0,d)),path=[to],kind=s.extra[to],bonus=false
if(kind===1){to=Math.min(s.end,to+4);notice+=' • Slide +4';path.push(to)}
if(kind===2){if(s.shield[k]){s.shield[k]--;notice+=' • Shield saved you'}else{to=Math.max(0,to-5);notice+=' • Sticky −5';path.push(to)}}
if(kind===3){s.shield[k]++;notice+=' • Shield +1'}
let gate=Math.floor(to/18)
if(gate>s.gates[k]&&to<s.end){s.gates[k]=gate
 if(k<s.humans){s.trial=range(Math.min(3+gate,6)).map(()=>rnd(4));s.challengeStep=0;bonus=true}
 else if(rnd(3)){to=Math.min(to+3,s.end);path.push(to);notice+=' • Memory +3'}}
s.pos[k]=to;s.last={from,k,path,notice,to};s.moves++
if(to===s.end)s.won=k+1;else if(!bonus)s.turn=(k+1)%s.pos.length;s.cards=deal()}
function raceAct(t,n,p){
let s=g,k=s.turn;if(s.setup){
 if(p)return false
 if(t==='size'&&[9,11,13].includes(n)){s.dim=n;return true}
 if(t==='bots'&&[0,1,2,3,4].includes(n)&&s.humans+n>=2){s.bots=n;return true}
 if(t!=='race')return false
 let total=s.humans+s.bots,end=s.dim*s.dim-1,extra=range(end+1).map(i=>i<6||i>end-4?0:i%13===7?1:i%11===3?2:i%9===4?3:0)
 Object.assign(s,{setup:false,turn:0,pos:range(total).fill(0),shield:range(total).fill(0),gates:range(total).fill(0),moves:0,draws:0,end,extra,cards:deal(),won:0,trial:null});return true}
if(s.won||mode==='net'&&k<s.humans&&p!==k||p&&k>=s.humans)return false
if(s.trial){
 if(t!=='repeat'||!Number.isInteger(n)||n<0||n>3)return false
 let good=s.trial[s.challengeStep]===n
 if(good&&++s.challengeStep<s.trial.length)return true
 let from=s.pos[k],to=Math.min(s.end,from+(good?3:0));s.last={from,to,k,path:[to],notice:good?'Memory match +3':'Missed the bonus'};s.pos[k]=to;s.trial=null;s.moves++;if(to===s.end)s.won=k+1;else s.turn=(k+1)%s.pos.length;return true}
if(t!=='draw'||![0,1,2].includes(n))return false
s.draws++;let c=s.cards[n],d=destination(k,c);hopMove(s,d,flavour[c]+' +'+(d-s.pos[k]));return true}
function raceBot(){let s=g,k=s.turn;let choices=range(3).map(i=>{let p=destination(k,s.cards[i]),kind=s.extra[p];return [i,p+(kind===1?4:kind===2&&!s.shield[k]?-5:kind===3?1:0)+Math.random()*(k%2?2:5)]})
return choices.sort((a,b)=>b[1]-a[1])[0][0]}
function candyHelp(){modal('<h2>Race to the castle</h2><p>Pick one of three cards to move to the next matching colour. Count the steps and check the spaces ahead.</p><p>↑ Take a shortcut of 4 spaces.<br>↓ Slide back 5 spaces.<br>⬟ Collect a shield to block one slide.</p><p>Every 18 spaces, repeat a pattern to earn 3 bonus hops. The first racer to the crown wins!</p>'+btn('Got it','dismiss()','blue wide'))}
let seenRace=-1
function race(){
let s=g,k=s.turn,l=s.last
if(s.setup){seenRace=-1;frame('<div class="stage"><div class="box choice col"><img class="art" src="g2.webp" alt=""><h2>Race to the castle</h2><p>Choose your colour at each turn. Watch for shortcuts, traps and memory challenges.</p><h3>Course length</h3><div class="row">'+[9,11,13].map(n=>btn((n*n-1)+' hops',"act('size',"+n+")",s.dim===n?'on':'',null,!!me)).join('')+'</div><h3>Computer racers</h3><div class="row">'+range(5).slice(s.humans===1?1:0).map(n=>btn(n+'',"act('bots',"+n+")",s.bots===n?'on':'',null,!!me)).join('')+'</div><div class="big">'+mascots.slice(0,s.bots+s.humans).join(' ')+'</div>'+btn(me?'Waiting for host':'Start race',"act('race')",'wide sun','play',!!me)+'</div></div>');return}
let dim=s.dim,active=k<s.humans&&(mode!=='net'||k===me),animate=l&&s.moves!==seenRace;seenRace=s.moves
let step=86/(dim-1),path=range(s.end+1).map(i=>{let r=Math.floor(i/dim);return [7+(r%2?dim-1-i%dim:i%dim)*step,94-86*r/(dim-1)]})
let bg='<svg class="track" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="'+path.map(x=>x.join(',')).join(' ')+'" fill="none" stroke="#fffcf6" stroke-width="3"/><polyline points="'+path.map(x=>x.join(',')).join(' ')+'" fill="none" stroke="#ee6e94" stroke-width="1.1" stroke-dasharray="1 1"/></svg>'
let tiles=path.map(([x,y],i)=>'<div class="drop" style="left:'+x+'%;top:'+y+'%;--sweet:'+(i===0||i===s.end?'#553276':candy[i%5])+'">'+(i===0?'GO':i===s.end?'♛':[marks[i%5],'↑','↓','⬟'][s.extra[i]])+'</div>').join('')
let coords=(i,p)=>{let [x,y]=path[p],crowd=s.pos.filter(v=>v===p).length>1;return 'left:'+(x+(crowd?(i%3-1)*step*.25:0))+'%;top:'+(y+step*(crowd?Math.floor(i/3)*.33-.25:-.15))+'%'}
let pawns=s.pos.map((p,i)=>'<div id="token'+i+'" class="token '+(i===k?'leader':'')+'" style="'+coords(i,animate&&l.k===i?l.from:p)+'">'+mascots[i]+'</div>').join('')
let list=s.pos.map((p,i)=>'<div class="rank '+(k===i?'next':'')+'"><span>'+mascots[i]+' '+raceName(i)+(s.shield[i]?' ⬟'+s.shield[i]:'')+'</span><b>'+p+' / '+s.end+'</b></div>').join('')
let side=s.won?finish(raceName(s.won-1)+(raceName(s.won-1)==='You'?' win!':' wins!'),'The castle was reached in round '+Math.ceil(s.draws/s.pos.length)+'.'):'<div class="box racers col"><div class="bar"><h3>Castle race</h3>'+btn('Rules','candyHelp()','tiny')+'</div><div class="wide">'+list+'</div><small>'+(l?mascots[l.k]+' '+l.notice:'↑ +4　 ↓ −5　 ⬟ Shield')+'</small><h3>'+(animate?'Hopping…':!active?raceName(k)+'’s turn':s.trial?'Memory bonus':mode==='local'?player(k)+' • Pick':'Pick a colour')+'</h3><div class="row">'+s.cards.map((c,i)=>'<button class="candyPick" aria-label="'+flavour[c]+'" onclick="act(\'draw\','+i+')" style="--pick:'+candy[c]+'" '+(!active||animate||s.trial?'disabled':'')+'>'+marks[c]+'<small>'+flavour[c]+'</small></button>').join('')+'</div></div>'
frame('<div class="stage trackStage"><div class="trackboard" style="--unit:'+step+'cqw">'+bg+tiles+pawns+'</div><div class="side">'+side+'</div></div>')
if(animate){let i=l.from,targets=l.path.slice();function hop(){while(targets.length&&targets[0]===i)targets.shift();if(!targets.length)return race();i+=Math.sign(targets[0]-i);$('#token'+l.k).style.cssText=coords(l.k,i);beep(320+i%12*36,.07);job=setTimeout(hop,l.k<s.humans?112:58)}job=setTimeout(hop,60)}
else if(s.won)win()
else if(s.trial&&active)memoryBonus()
else if(k>=s.humans&&!me)job=setTimeout(()=>act('draw',raceBot()),490)}
function memoryBonus(){let j=g.challengeStep
let buttons=range(4).map(i=>'<button class="candyPick" style="--pick:'+candy[i]+'" onclick="dismiss();act(\'repeat\','+i+')">'+marks[i]+'</button>').join('')
function play(){modal('<h2>Repeat the pattern</h2><p>'+j+' / '+g.trial.length+' matched • Win 3 hops</p><div class="row">'+buttons+'</div>',false)}
if(j)return play()
modal('<h2>Remember these</h2><p>Repeat from left to right for 3 bonus hops.</p><div class="row">'+g.trial.map(i=>'<span style="color:'+candy[i]+';font-size:42px">'+marks[i]+'</span>').join('')+'</div>',false);job=setTimeout(play,1400+370*g.trial.length)}
