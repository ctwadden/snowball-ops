'use strict'
const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop')
const games=['Snow Studio','Elf Detectives','Holiday Tycoon','Little Hospital'],pics=['g0','g1','town','central'],symbols=['palette','search','sparkles','heart-pulse']
const colors=[['#1464d1','#28a7eb'],['#05815a','#28ba73'],['#9e36bb','#eb57ad'],['#ca3053','#fa6861']]
const rnd=n=>Math.floor(Math.random()*n),range=n=>Array.from({length:n},(_,i)=>i),shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const icon=n=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>'
const btn=(t,fn,c='',i='',off=false)=>'<button class="'+c+'" onclick="'+fn+'" '+(off?'disabled':'')+'>'+(i?icon(i):'')+t+'</button>'
const circle=(i,t,fn)=>'<button class="round glass" aria-label="'+t+'" title="'+t+'" onclick="'+fn+'">'+icon(i)+'</button>'
function read(k,d){try{return JSON.parse(localStorage.getItem('snowday:'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('snowday:'+k,JSON.stringify(v))}catch{toast('Device storage full. Save your picture before leaving.')}}
let audio,sound=read('sound',true),toastTimer,job,g={id:-1},mode='solo',me=0,clean=()=>{}
function beep(f=630,d=.09,vol=.05){if(!sound)return;try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume();let a=audio.createOscillator(),b=audio.createGain();a.frequency.value=f;a.connect(b);b.connect(audio.destination);b.gain.setValueAtTime(vol,audio.currentTime);b.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+d);a.start();a.stop(audio.currentTime+d)}catch{}}
function win(){[523,659,784,1046].forEach((v,i)=>setTimeout(()=>beep(v,.42),i*125));let d=document.createElement('div');d.className='confetti';d.innerHTML=range(55).map(i=>'<i style="background:hsl('+rnd(360)+' 95% 65%);left:'+rnd(98)+'%;animation-delay:'+rnd(700)+'ms"></i>').join('');(pop.open?pop:document.body).append(d);setTimeout(()=>d.remove(),3200)}
function toast(s){clearTimeout(toastTimer);$('#toast').textContent=s;toastTimer=setTimeout(()=>$('#toast').textContent='',2400)}
function modal(s,close=true){pop.innerHTML=(close?btn(icon('x'),'dismiss()','round close'):'')+'<div class="col">'+s+'</div>';pop.dataset.lock=close?'':'1';if(!pop.open)pop.showModal();pop.scrollTop=0}
function dismiss(){pop.close();pop.innerHTML=''}
function boot(){pop.oncancel=e=>{e.preventDefault();if(!pop.dataset.lock)dismiss()};document.addEventListener('click',e=>{if(e.target.closest('button'))beep(490,.055,.018)},true)
$('#weather').innerHTML=range(56).map(i=>'<i style="left:'+rnd(102)+'%;width:'+(2+i%4)+'px;aspect-ratio:1;animation-delay:-'+rnd(20)+'s;animation-duration:'+(7+rnd(13))+'s"></i>').join('');render()}
function toggle(){sound=!sound;if(!sound&&g.id===3)window.speechSynthesis?.cancel();save('sound',sound);$('#sound').innerHTML=speaker();beep()}
const speaker=()=>circle(sound?'volume-2':'volume-x',sound?'Mute':'Sound on','toggle()')
const crew=()=>mode==='net'?btn((me<0?'Watching • ':'')+pin,'roomMenu()','sun','users-round'):btn('Play together','friends()','sun','users-round')
function home(){app.innerHTML='<section class="home"><div class="bar homebar"><div class="row"><div id="sound">'+speaker()+'</div>'+circle('qr-code','Scan to play','qr()')+'</div>'+crew()+'</div><h1 class="logo">'+icon('snowflake')+'Snowday <span>Arcade</span>'+icon('snowflake')+'</h1><div class="cards">'+games.map((n,i)=>'<button class="card" style="--tone:'+colors[i][0]+';--shine:'+colors[i][1]+'" onclick="pick('+i+')"><img src="'+pics[i]+'.webp" alt=""><span class="caption">'+icon(symbols[i])+n+'<span class="go">'+icon('play')+'</span></span></button>').join('')+'</div>'+(mode==='net'?'<div class="tag">'+(me?'Your friend picks the game':'Friend connected • Pick a game')+'</div>':'')+'</section>'}
function qr(){let q=qrcode(0,'M');q.addData('https://ctwadden.github.io/snowball-ops/snowday/');q.make();modal('<h2>Scan to play</h2><div class="qr">'+q.createSvgTag(6,4)+'</div><p>Open Snowday Arcade on another iPad. For a shared game, choose Play together.</p>'+btn('Done','dismiss()','blue wide'))}
function frame(s){app.innerHTML='<section class="game"><div class="bar top">'+btn('<span class="word">'+(mode==='net'?'Room':'Games')+'</span>','back()','glass','house')+'<h1>'+games[g.id]+'</h1><div class="row">'+(mode==='net'?crew():'')+'<div id="sound">'+speaker()+'</div></div></div>'+s+'</section>'}
function back(){
 if(mode==='net')return roomMenu()
 modal('<h2>Back to games?</h2><p>'+(g.id===0?'Your solo pictures save on this device.':g.id===3?'Your solo ER shift saves on this device.':'This round will end.')+'</p>'+btn('Back to games','start(-1)','wide blue','house')+btn('Keep playing','dismiss()','wide'))
}
function pick(i){
 if(mode==='net')return launchRoom(i)
 if(i===0||i===3)return start(i)
 if(i===1)return modal('<h2>Elf Detectives</h2><div class="parade">'+[4,13,0,7,20].map(face).join('')+'</div><h3>Find the secret elf!</h3><p>Tap a question. I’ll flip the cards for you. Find your elf first to win!</p>'+btn('Play computer',"start(1,2)",'wide sun familyBtn','bot')+btn('Share one iPad','passChoice()','wide familyBtn','tablet')+btn('Play online','friends(1)','wide blue familyBtn','users-round')+btn('Classic & expert','classicChoice()','wide'))
 modal('<h2>'+games[i]+'</h2><img class="art" src="'+pics[i]+'.webp" alt="">'+btn('Play computer','start('+i+')','wide sun','bot')+btn('Share one iPad','localGame('+i+')','wide','tablet')+btn('Play online','friends('+i+')','wide blue','users-round'))
}
function passChoice(){modal('<h2>How many players?</h2><p>Share this iPad. Pass it when the animal changes.</p>'+[2,3,4].map(n=>btn(n+' players　'+faces.slice(0,n).join(' '),'localGame(1,'+n+')','wide familyBtn '+(n===2?'sun':''))).join(''))}
function classicChoice(){modal('<h2>Classic & expert</h2><p>24 faces. Choose your secret and flip the cards yourself.</p>'+btn('Play computer','start(1)','wide sun','bot')+btn('Share one iPad','localGame(1)','wide','tablet')+btn('Play online','friends(1)','wide blue','users-round')+btn('Back to easy play','pick(1)','wide'))}
function localGame(i,n){mode='local';start(i,n)}
function start(id,arg){
 if(!isHost())return
 dismiss()
 if(id===-1&&mode==='local')mode='solo'
 if(mode==='net'&&id<0)clearEmptySeats()
 marked=[];guessing=false;clues=[]
 g=id===1&&arg?easyInit(arg):[paintInit,elfInit,raceInit,resume10][id]?.(arg)??{id:-1}
 g.rev=++generation
 render();sync()
}
function render(){
 document.body.dataset.game=g.id;document.body.dataset.viewer=String(mode==='net'&&me<0);clean();clean=()=>{};clearTimeout(job)
 if(g.id<0)return mode==='net'?lobby():home()
 ;[studio,elves,race,shiftView9][g.id]()
 if(mode==='net'&&me<0)guardViewer()
}
function guardViewer(){
 if(g.id<0||g.id===1||g.id===2)return
 for(const child of app.querySelectorAll('.game > :not(.top)'))child.inert=true
}
function act(type,value){
 if(mode==='net'){
 if(me<0)return toast('You are watching.')
 if(!isHost()){
 if(!conn?.open)return toast('Reconnecting…')
 conn.send({type,value,rev:g.rev})
 return
 }}
 update(type,value,me)
}
function update(type,v,p){
 if(g.id<0||![paintAct,elfAct,raceAct,shiftAct9][g.id](type,v,p))return
 g.rev=++generation;render();sync()
}
function again(){start(g.id,g.easy?g.total:undefined)}
function finish(title,detail){return '<div class="box col appear"><h2>'+title+'</h2><p>'+detail+'</p>'+(isHost()?btn('Play again','again()','sun wide','rotate-ccw')+btn(mode==='net'?'Room':'Games','start(-1)','wide','house'):'<p>Waiting for the host…</p>')+'</div>'}
let generation=0

