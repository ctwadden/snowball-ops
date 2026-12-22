const names='Pip Jax Ruby Finn Ivy Kit Holly Dash Belle Nico Poppy Milo Luna Remy Tilly Sunny'.split(' ')
const traits=['Glasses','Blond hair','Black hair','Red hair','Red hat','Green hat','Blue hat','Purple hat','Braids','Winking','Open smile','Mint backdrop']
const groups=[[0,2,4,6,8,10,12,14],[0,3,4,7,8,11,12,15],[1,5,9,13],[2,6,10,14],...range(4).map(i=>range(4).map(j=>4*i+j)),[0,4,6,15],[5,10],[0,1,3,4,6,7,12,13,14],[0,2,5,7,8,10,13,15]]
const face=i=>'<div class="face" style="background-position:'+(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></div>'
const player=i=>mode==='local'?'Player '+(i+1):i===me?'You':mode==='net'?'Friend':'Computer'
function elfInit(){return {id:1,turn:0,secret:[-1,mode==='solo'?rnd(16):-1],left:[range(16),range(16)],log:[],won:0,pass:false}}
function elfAct(t,n,p){let s=g,k=s.turn;if(mode==='net'&&p!==k||s.won)return false
if(t==='ready'&&s.pass){s.pass=false;return true}if(s.pass||!Number.isInteger(n)||n<0||n>15)return false
if(t==='hide'&&s.secret[k]<0){s.secret[k]=n;s.turn=s.secret[1]<0?1:0;s.pass=mode==='local';return true}
if(s.secret.includes(-1))return false
let secret=s.secret[1-k]
if(t==='guess'&&s.left[k].includes(n)){s.won=1+(n===secret?k:1-k);s.final=[k,n];return true}
if(t!=='ask'||n>=traits.length||!splits(k,n))return false
let yes=groups[n].includes(secret);s.left[k]=s.left[k].filter(x=>groups[n].includes(x)===yes);s.log.unshift([k,n,yes]);s.turn=1-k;s.pass=mode==='local';return true}
function splits(k,n){let count=g.left[k].filter(i=>groups[n].includes(i)).length;return count&&count!==g.left[k].length}
function elfBot(){if(g.left[1].length===1)return act('guess',g.left[1][0]);let options=range(traits.length).filter(i=>splits(1,i));act('ask',options[rnd(options.length)])}
function chooseElf(i){let hide=g.secret[g.turn]<0;modal('<h2>'+names[i]+'</h2><div class="portrait">'+face(i)+'</div><p>'+(hide?'Can you keep a secret?':'A wrong guess ends the round.')+'</p>'+btn(hide?'Hide this elf':'Guess '+names[i],'dismiss();act(\''+(hide?'hide':'guess')+'\','+i+')','wide sun'))}
function elves(){let s=g,k=s.turn,v=mode==='local'?k:me,mine=k===v,hide=s.secret.includes(-1)
if(s.won){frame('<div class="stage col"><div class="row">'+s.secret.map((i,j)=>'<div class="box portrait">'+face(i)+player(j)+' • '+names[i]+'</div>').join('')+finish(player(s.won-1)+(player(s.won-1)==='You'?' win!':' wins!'),player(s.final[0])+' guessed '+names[s.final[1]]+'.')+'</div>');return win()}
if(s.pass){frame('<div class="stage"><div class="box col"><h2>Pass to '+player(k)+'</h2>'+btn('I’m ready',"act('ready')",'blue wide')+'</div></div>');return}
if(!mine&&mode==='solo')job=setTimeout(elfBot,1800)
let board=range(16).map(i=>{let out=!s.left[v].includes(i);return '<button class="elf '+(out?'out':'')+'" '+(!mine||out?'disabled':'')+' onclick="chooseElf('+i+')">'+face(i)+'<span>'+names[i]+'</span></button>'}).join('')
let logs=s.log.slice(0,2).map(([who,n,y])=>'<div class="tiny">'+player(who)+' • '+traits[n]+'? <b>'+ (y?'Yes':'No')+'</b></div>').join('')
let side=hide?'<h2>'+(mine?'Pick a secret elf':player(k)+' is choosing…')+'</h2><p>Find the other secret elf first. Ask one question each turn. We’ll flip down the elves that don’t match.</p>':'<div class="bar"><div class="mini">'+face(s.secret[v])+'</div><div>My secret • '+names[s.secret[v]]+'<br><small>'+s.left[v].length+' suspects left</small></div></div><h3>'+(mine?'Ask a question':player(k)+' is thinking…')+'</h3><div class="questions">'+traits.map((a,i)=>btn(a+'?', "act('ask',"+i+")",'tiny','',!mine||!splits(v,i))).join('')+'</div><div>'+logs+'</div><small>Tap a face to make your final guess.</small>'
frame('<div class="stage detective"><div class="elves">'+board+'</div><div class="box side col">'+side+'</div></div>')}
const candy=['#f34c72','#28a1fa','#ffad24','#a266ef','#1ec499'],flavour=['Berry','Blue ice','Mango','Grape','Mint'],marks=['♥','●','▲','◆','★']
const course=range(35).map(i=>{let r=Math.floor(i/7),c=i%7;return [13+(r%2?6-c:c)*11.6,84-r*16+2.7*Math.sin(i*1.1)]})
function raceInit(){return {id:2,turn:0,pos:[0,0],last:null,won:0,stars:[0,0],card:shuffle(range(5)),moves:0}}
function raceAct(t,n,p){if(t!=='draw'||g.won||mode==='net'&&g.turn!==p||![0,1,2].includes(n))return false
let k=g.turn,from=g.pos[k],to=from+1,c=g.card[n],double=rnd(5)===0
while(to<34&&to%5!==c)to++
if(double)to=Math.min(34,to+5)
let boost=[5,12,20,27].includes(to);if(boost){to+=3;g.stars[k]++}
g.last={from,to,k,double,c,boost};g.pos[k]=to;g.card=shuffle(range(5));g.moves++;g.turn=1-k;if(to===34)g.won=k+1;return true}
let seenRace
function race(){const {turn:k,pos,last:l,won:w}=g,animate=l&&seenRace!==g.moves;seenRace=g.moves
const active=mode==='local'||me===k
let tiles='<svg width="100%" height="100%" style="position:absolute;inset:0" viewBox="0 0 1000 750" preserveAspectRatio="none"><polyline points="'+course.map(([x,y])=>x*10+','+y*7.5).join(' ')+'" fill="none" stroke="#fff" stroke-width="29" stroke-linejoin="round"/><polyline points="'+course.map(([x,y])=>x*10+','+y*7.5).join(' ')+'" fill="none" stroke="#ec659c" stroke-dasharray="9 9" stroke-width="13"/></svg>'+course.map(([x,y],i)=>'<div class="sweet" style="left:'+x+'%;top:'+y+'%;--sweet:'+(i===0||i===34?'#5a387f':candy[i%5])+'">'+(i===0?'GO':i===34?'♛':[5,12,20,27].includes(i)?'＋3':marks[i%5])+'</div>').join('')
function coords(i,j){let [x,y]=course[j];return 'left:'+(x+(i?2:-2))+'%;top:'+(y-3)+'%'}
let pawns=pos.map((j,i)=>'<div class="pawn" id="pawn'+i+'" style="'+coords(i,animate&&i===l.k?l.from:j)+'">'+(i?'🐻‍❄️':'🦊')+'</div>').join('')
let msg=l?'<div class="tag" style="background:'+candy[l.c]+';color:#102347">'+(l.k?'🐻‍❄️':'🦊')+' '+flavour[l.c]+(l.double?' × 2':'')+(l.boost?' +3':'')+'</div>':'<p>Draw a sweet to hop to its colour. A double skips ahead. Land on +3 for a boost!</p>'
let cards=[0,1,2].map(i=>btn('✦',"act('draw',"+i+")",'draw','',!active||animate)).join('')
frame('<div class="stage"><div class="board">'+tiles+pawns+'</div><div class="side col">'+(w?finish(player(w-1)+(player(w-1)==='You'?' win!':' wins!'),'You reached the castle in '+g.moves+' turns together.'):'<div class="box col wide"><h2>Candy castle</h2>'+pos.map((n,j)=>'<div class="bar tag '+(j===k?'active':'')+'"><span>'+(j?'🐻‍❄️':'🦊')+' '+player(j)+'</span><span>'+n+' / 34</span></div>').join('')+msg+'<h3>'+(animate?'Hopping…':active?(mode==='local'?player(k)+' • ':'')+'Pick a card':player(k)+'’s turn')+'</h3><div class="row">'+cards+'</div></div>')+'</div></div>')
if(animate){let i=l.from;function hop(){if(++i>l.to){race();return}$('#pawn'+l.k).style.cssText=coords(l.k,i);beep(360+i*16);job=setTimeout(hop,150)}job=setTimeout(hop,135)}
else if(w)win();else if(!active&&mode==='solo')job=setTimeout(()=>act('draw',rnd(3)),1100)}
