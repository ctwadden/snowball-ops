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
function toggle(){sound=!sound;save('sound',sound);$('#sound').innerHTML=speaker();beep()}
const speaker=()=>circle(sound?'volume-2':'volume-x',sound?'Mute':'Sound on','toggle()')
const crew=()=>mode==='net'?btn(pin,'roomMenu()','sun','users-round'):btn('Play together','friends()','sun','users-round')
function home(){app.innerHTML='<section class="home"><div class="bar homebar"><div class="row"><div id="sound">'+speaker()+'</div>'+circle('qr-code','Scan to play','qr()')+'</div>'+crew()+'</div><h1 class="logo">'+icon('snowflake')+'Snowday <span>Arcade</span>'+icon('snowflake')+'</h1><div class="cards">'+games.map((n,i)=>'<button class="card" style="--tone:'+colors[i][0]+';--shine:'+colors[i][1]+'" onclick="pick('+i+')"><img src="'+pics[i]+'.webp" alt=""><span class="caption">'+icon(symbols[i])+n+'<span class="go">'+icon('play')+'</span></span></button>').join('')+'</div>'+(mode==='net'?'<div class="tag">'+(me?'Your friend picks the game':'Friend connected • Pick a game')+'</div>':'')+'</section>'}
function qr(){let q=qrcode(0,'M');q.addData('https://ctwadden.github.io/snowball-ops/snowday/');q.make();modal('<h2>Scan to play</h2><div class="qr">'+q.createSvgTag(6,4)+'</div><p>Open Snowday Arcade on another iPad. For a shared game, choose Play together.</p>'+btn('Done','dismiss()','blue wide'))}
function frame(s){app.innerHTML='<section class="game"><div class="bar top">'+btn('<span class="word">Games</span>','back()','glass','house')+'<h1>'+games[g.id]+'</h1><div class="row">'+(mode==='net'?crew():'')+'<div id="sound">'+speaker()+'</div></div></div>'+s+'</section>'}
function back(){if(location.pathname.endsWith('legacy.html'))return location.replace('./');if(me)return roomMenu();modal('<h2>Back to games?</h2><p>'+(g.id===0?'Your solo pictures save on this device.':g.id===3?'Completed shift scores stay on this device.':'This round will end.')+'</p>'+btn('Back to games','start(-1)','wide blue','house')+btn('Keep playing','dismiss()','wide'))}
function pick(i){if(mode==='net'){if(me)return toast('Your friend picks the game');start(i);return}
if(i===0||i===3)return start(i)
modal('<h2>'+games[i]+'</h2><img class="art" src="'+pics[i]+'.webp" alt="">'+btn('Play computer','start('+i+')','wide sun','bot')+btn('Share one iPad','localGame('+i+')','wide','tablet')+btn('Play online','friends('+i+')','wide blue','users-round'))}
function localGame(i){mode='local';start(i)}
function start(id,arg){if(me)return;dismiss();if(id===-1&&mode==='local')mode='solo';g=[paintInit,elfInit,raceInit,clinicInit][id]?.(arg)??{id:-1};g.rev=0;render();sync()}
function render(){document.body.dataset.game=g.id;clean();clean=()=>{};clearTimeout(job);if(g.id<0)home();else [studio,elves,race,clinic][g.id]()}
function act(type,value){if(me){if(!conn?.open)return toast('Reconnecting…');conn.send({type,value,rev:g.rev??0});return}update(type,value,0)}
function update(type,v,p){if(g.id<0||![paintAct,elfAct,raceAct,clinicAct][g.id](type,v,p))return;g.rev=(g.rev||0)+1;render();sync()}
function sync(){if(mode!=='net'||me||!conn?.open)return;let view={...g};if(g.id===1&&!g.won){view.secret=[g.secret[0].map(()=>99),g.secret[1]];view.down=[[],g.down[1]];view.history=[[],g.history[1]]}conn.send({state:view})}
function again(){start(g.id)}
function finish(title,detail){return '<div class="box col appear"><h2>'+title+'</h2><p>'+detail+'</p>'+(me?'<p>Waiting for your friend…</p>':btn('Play again','again()','sun wide','rotate-ccw')+btn('Games','start(-1)','wide','house'))+'</div>'}
let peer,conn,pin='',guestKey='',key='',target=-1,watch,retry,lastSeen
function friends(i=-1){target=i;modal('<h2>Play together</h2><p>Two iPads, one game. One player creates a room. The other joins with the PIN.</p>'+btn('Create a room','connectRoom()','wide sun','plus')+btn('Join with PIN','joinPage()','wide blue','users-round')+'<small>Share the PIN only with a friend you know. No chat or sign-up.</small>')}
function joinPage(){modal('<h2>Join a room</h2><form class="wide col" onsubmit="event.preventDefault();connectRoom(this.pin.value)"><input name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="6-digit PIN" aria-label="Room PIN" required><button class="wide sun">Join game</button></form>');$('input').focus()}
function roomMenu(){modal('<h2>Room '+pin+'</h2><p>'+(me?'Your friend controls the game menu.':'Your friend is connected.')+'</p>'+btn('Keep playing','dismiss()','wide sun')+btn('Leave room','leave()','wide'))}
function leave(msg=''){clearInterval(watch);clearTimeout(retry);let old=peer;peer=conn=null;guestKey='';me=0;mode='solo';old?.destroy();start(-1);if(msg)modal('<h2>Room closed</h2><p>'+msg+'</p>'+btn('Try again','friends()','wide blue'))}
function waiting(s){modal('<h2>Play together</h2>'+s+btn('Cancel','leave()','wide'),false)}
function connectRoom(code){let guest=!!code;pin=code||String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);key=crypto.randomUUID();waiting('<p>Connecting…</p>');if(!window.Peer)return leave('Room service unavailable.');const id='snowday-arcade-42-'+pin,host=peer=new Peer(guest?undefined:id,{debug:0});let opened=false,began=Date.now(),pending=false
const fail=()=>{if(peer===host)leave('Could not reach the other iPad. Check your PIN and internet, then try again.')}
function dial(){if(peer!==host||pending||conn?.open)return;pending=true;const c=host.connect(id,{reliable:true,metadata:{key}});bind(c);setTimeout(()=>{if(!c.open&&peer===host){pending=false;c.close()}},8500)}
function bind(c){c.on('open',()=>{if(peer!==host)return c.close();if(!guest&&(conn?.open||guestKey&&guestKey!==c.metadata?.key||!c.metadata?.key))return c.close();conn=c;lastSeen=Date.now();pending=false
if(!guest){if(guestKey){dismiss();sync()}else modal('<h2>Friend joining</h2><p>Is this the friend you shared PIN '+pin+' with?</p>'+btn('Let them in','admit()','wide sun')+btn('Close room','leave()','wide'),false)}})
c.on('data',m=>{if(peer!==host||conn!==c||!m)return;lastSeen=Date.now();if(m.ping)return;if(guest&&m.state){mode='net';me=1;dismiss();g=m.state;render()}else if(!guest&&mode==='net'&&typeof m.type==='string'&&((m.rev??0)===(g.rev??0)||g.id===0))update(m.type,m.value,1)})
function lost(){if(peer!==host)return;pending=false;if(c!==conn)return;conn=null;began=Date.now();if(mode==='net')waiting('<p>Reconnecting to your friend…</p>');else if(!guest)showCode()}
c.on('close',lost);c.on('error',lost)}
function showCode(){waiting('<div class="num">'+pin+'</div><p>On the other iPad choose <b>Play together</b>, then <b>Join with PIN</b>.</p>')}
host.on('open',()=>{if(host!==peer)return;opened=true;if(guest)dial();else if(!guestKey)showCode()});host.on('connection',c=>guest?c.close():bind(c));host.on('error',e=>{pending=false;if(!opened||(!guest&&e.type==='unavailable-id'))fail()})
watch=setInterval(()=>{if(peer!==host)return;if(host.disconnected&&!host.destroyed)try{host.reconnect()}catch{}
if(conn?.open){if(Date.now()-lastSeen>22000)conn.close();else conn.send({ping:1});return}
if(Date.now()-began>(!opened?18000:mode==='net'?85000:guest?25000:900000))return fail();if(guest&&opened)dial()},2000)}
function admit(){if(!conn?.open)return leave('Your friend disconnected.');guestKey=conn.metadata.key;mode='net';start(target)}
