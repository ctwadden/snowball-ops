// A host owns the room. Playing and watching are independent of hosting.
let room=null,peer=null,conn=null,pin='',target=-1
const isHost=()=>!room||room.host
const playerCount=()=>room?.roster?.filter(a=>!a.watch).length??2
const spectatorCount=()=>room.roster.length-playerCount()
function friends(i=-1){
 target=i
 modal('<h2>Play together</h2><p>Up to 4 players and 2 watchers. Share the PIN only with family or friends.</p>'+btn('Create & play','connectRoom()', 'wide sun familyBtn','plus')+btn('Host & watch','connectRoom(null,true)','wide familyBtn','eye')+btn('Join with PIN','joinPage()','wide blue familyBtn','users-round')+'<small>Keep the host’s screen awake while you play.</small>')
}
function joinPage(){
 modal('<h2>Join a room</h2><form class="wide col" onsubmit="event.preventDefault();connectRoom(this.pin.value,event.submitter?.value===\'watch\')"><input name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="6-digit PIN" aria-label="Room PIN" required><button class="wide familyBtn sun" value="play">Join to play</button><button class="wide familyBtn" value="watch">'+icon('eye')+'Just watch</button></form>')
 $('input').focus()
}
function roomMenu(){
 if(!room)return
 let host=isHost()
 modal('<h2>Room '+pin+'</h2><p>'+playerCount()+' playing • '+spectatorCount()+' watching</p><p>'+(me<0?'You are watching.':'You are '+token(me)+'.')+'</p>'+btn('Keep playing','dismiss()','wide sun')+(host&&g.id>=0?btn('End round & return to room','start(-1)','wide'):'')+btn(host?'Close room for everyone':'Leave room','leave()','wide'))
}
function leave(msg=''){
 let old=room
 if(old?.host)for(let a of old.members.slice(1))sendRoom(a.c,{closed:'The host closed the room.'})
 else sendRoom(conn,{bye:true})
 clearInterval(old?.timer)
 room=null;let host=peer;peer=conn=null;pin='';me=0;mode='solo';target=-1
 removeRequest();start(-1);setTimeout(()=>host?.destroy(),250)
 if(msg)modal('<h2>Room closed</h2><p>'+msg+'</p>'+btn('Try again','friends()','wide blue'))
}
function waiting(s){modal('<h2>Play together</h2>'+s+btn('Cancel','leave()','wide'),false)}
function lobby(){
 let h=isHost(),n=playerCount(),w=spectatorCount(),ready=n>=2,wait=room.roster.some(a=>!a.live&&!a.watch)
 let spots=room.roster.map((a,i)=>'<div class="familySeat"><b>'+(a.watch?'👀 Watcher':token(a.seat))+'</b><small>'+(i===room.index?'You • ':'')+(i===0?'Host':a.live?'Joined':'Offline')+'</small>'+(h&&i>0?btn('Remove','removeMember('+i+')','kick'):'')+'</div>').join('')
 let choices=[1,2,0,3].map(i=>btn('<img alt="" src="'+pics[i]+'.webp"><span>'+games[i]+(i===1?'<small>Easy • 12 faces</small>':'')+'</span>','launchRoom('+i+')','familyGame '+(target===i||i===1&&target===-1?'selectedGame':''),'',!ready||wait)).join('')
 let help=wait?'Waiting for a player to reconnect.':!ready?'Invite '+(2-n)+' more player'+(n===1?'':'s')+'.':h?'Everyone here? Pick a game.':'Wait for the host to pick a game.'
 let content='<div class="bar">'+btn(h?'Close room':'Leave room','roomMenu()','glass')+'<h1>Family room</h1><div id="sound">'+speaker()+'</div></div><div class="roomCards"><div class="box familyRoster"><p>Share this room PIN</p><div class="num">'+pin+'</div><h3>'+n+' / 4 players • '+w+' / 2 watching</h3>'+spots+(h?btn(me<0?'Switch to playing':'Switch to watching','switchHost()','wide','',me<0?n===4:w===2):'')+'</div><div class="box familyChoice col"><h2>'+(h?me<0?'You’re hosting & watching':'You’re hosting & playing':me<0?'You’re watching':'You are '+token(me))+'</h2><p>'+help+'</p>'+(h?'<div class="familyGames">'+choices+'</div>'+(n===2?btn('Elf Detectives • Classic & expert','launchRoom(1,true)','wide','',wait):'')+'<small>Keep this screen open. Watchers can join during play.</small>':'<p>Keep this page open. Your game will start here.</p>')+'</div></div>'
 app.innerHTML='<section class="game family">'+content+'</section>'
}
function launchRoom(id,classic=false){
 if(room?.requests.some(c=>!c.metadata.watch))return toast('Answer the player request first.');if(!room?.host||g.id>=0||playerCount()<2||room.roster.some(a=>!a.live&&!a.watch)||classic&&playerCount()!==2)return
 start(id,id===1&&!classic?playerCount():undefined)
}
function switchHost(){
 if(!room?.host||g.id>=0||(me<0?playerCount()>=4:spectatorCount()>=2))return
 room.members[0].watch=!room.members[0].watch;rosterChange()
}
function removeMember(i){
 if(!room?.host||g.id>=0||i<1||!room.members[i])return
 let [a]=room.members.splice(i,1);sendRoom(a.c,{closed:'The host removed this device.'});setTimeout(()=>a.c?.close(),200);rosterChange()
}
function clearEmptySeats(){room.members=room.members.filter((a,i)=>!i||a.c?.open);indexRoom()}
function indexRoom(){
 let n=0
 room.roster=room.members.map((a,i)=>({seat:a.watch?-1:n++,watch:a.watch,live:!i||!!a.c?.open}))
 me=room.roster[0].seat
}
function rosterChange(){
 indexRoom()
 if(g.id<0)render()
 sync();showRequest()
}
function sendRoom(c,msg){if(c?.open)try{c.send(msg)}catch{c.close()}}
function viewFor(seat){
 if(g.id!==1||g.won)return g
 if(g.easy){let {targets,...visible}=g;return visible}
 return {...g,secret:g.secret.map((ids,i)=>i===seat?ids:ids.map(()=>99)),down:g.down.map((ids,i)=>seat===i||seat<0?ids:[]),history:g.history.map((rows,i)=>seat===i||seat<0?rows:[])}
}
function sync(){
 if(mode!=='net'||!room?.host)return
 room.members.forEach((a,i)=>{if(i&&a.c?.open)sendRoom(a.c,{state:viewFor(room.roster[i].seat),roster:room.roster,index:i})})
}
function removeRequest(){document.getElementById('invite7')?.remove()}
function showRequest(){
 removeRequest()
 if(!room?.host)return
 room.requests=room.requests.filter(c=>c.open)
 let c=room.requests[0];if(!c)return
 let watch=c.metadata.watch,canPlay=g.id<0&&playerCount()<4,canWatch=spectatorCount()<2
 let el=document.createElement('aside');el.id='invite7'
 el.innerHTML='<div><b>Request '+c.metadata.tag+' • '+(watch?'Watch':'Play')+'</b><p>Match the number on their screen.</p></div><div class="wrap">'+(watch?canWatch?btn('Let them watch','answerRequest(1)','sun'):'Watchers full':canPlay?btn('Let them play','answerRequest(0)','sun'):g.id>=0?'Round started':'Players full')+btn('Decline','answerRequest(-1)')+'</div>'
 document.body.append(el)
}
function answerRequest(choice){
 let c=room?.requests.shift()
 if(!c?.open)return showRequest()
 if(choice<0||!!choice!==c.metadata.watch||(choice===0&&(g.id>=0||playerCount()>=4))||(choice===1&&spectatorCount()>=2)){
 sendRoom(c,{closed:'The host did not admit this request.'});setTimeout(()=>c.close(),300);showRequest();return}
 room.members.push({key:c.metadata.key,watch:!!choice,c});rosterChange()
}
function connectRoom(code=null,watch=false){
 if(room)return
 if(!window.Peer)return leave('Room service unavailable.')
 let guest=!!code
 pin=code||String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
 let r=room={host:!guest,members:[{watch}],index:0,roster:[],requests:[],key:crypto.randomUUID(),tag:String(100+rnd(900)),pending:false,since:Date.now()}
 waiting('<p>Connecting…</p>')
 const name='snowday-family-7-'+pin,server=peer=new Peer(guest?undefined:name,{debug:0})
 let opened=false
 function dial(){
 if(room!==r||r.pending||conn?.open||server.disconnected)return
 r.pending=true
 const c=server.connect(name,{reliable:true,metadata:{key:r.key,watch,tag:r.tag}})
 conn=c;bind(c)
 setTimeout(()=>{if(room===r&&conn===c&&!c.open){r.pending=false;conn=null;c.close()}},9500)
 }
 function bind(c){
 c.on('open',()=>{
 if(room!==r)return c.close()
 c.lastBeat7=Date.now()
 if(guest){
 if(conn!==c)return c.close()
 r.pending=false
 waiting('<p>'+(r.accepted?'Reconnecting…':'Show the host your request number.')+'</p><div class="num">'+r.tag+'</div><p>'+(watch?'Joining to watch':'Joining to play')+'</p>');return}
 let m=c.metadata
 if(!m||typeof m.key!=='string'||m.key.length!==36||typeof m.watch!=='boolean'||!/^\d{3}$/.test(String(m.tag)))return c.close()
 let prev=r.members.find(a=>a.key===m.key)
 if(prev){let old=prev.c;prev.c=c;old?.close();rosterChange();return}
 if(r.requests.length>=6||r.requests.some(q=>q.metadata.key===m.key))return c.close()
 if(m.watch?spectatorCount()>=2:g.id>=0||playerCount()>=4){
 sendRoom(c,{closed:m.watch?'watchFull':g.id>=0?'started':'full'});setTimeout(()=>c.close(),250);return}
 r.requests.push(c);showRequest()
 })
 c.on('data',m=>{
 if(room!==r||!m)return
 c.lastBeat7=Date.now()
 if(m.ping)return
 if(guest){
 if(c!==conn)return
 if(m.closed)return leave(({watchFull:'Both watching spots are taken.',started:'The round has started. Join to watch or wait for the next round.',full:'All four seats are taken. You can still ask to watch.'})[m.closed]||'Your room session has ended.')
 if(!m.state||!m.roster?.[m.index])return
 let changed=!r.accepted||g.rev!==m.state.rev||g.id<0||g.id!==m.state.id
 r.accepted=true;mode='net';r.roster=m.roster;r.index=m.index;me=r.roster[r.index].seat
 if(!changed&&!r.retrying)return
 r.retrying=false;dismiss();g=m.state;render();return
 }
 let i=r.members.findIndex(a=>a.c===c)
 if(i<=0)return
 if(m.bye){lost();c.close();return}
 let seat=r.roster[i].seat
 if(seat<0||typeof m.type!=='string'||g.id<0)return
 if(g.rev!==m.rev&&g.id!==0){sync();return}
 if(g.id===2&&g.stage!=='setup'&&decisionPlayer()>=g.humans)return
 update(m.type,m.value,seat)
 })
 function lost(){
 if(room!==r)return
 if(guest){
 if(conn!==c)return
 conn=null;r.pending=false;r.retrying=true;r.since=Date.now();waiting('<p>Reconnecting to your host…</p>');return}
 let at=r.members.findIndex(a=>a.c===c)
 if(at>0){
 let a=r.members[at];a.c=null
 if(g.id<0||a.watch)r.members.splice(at,1)
 else toast(seatName(r.roster[at].seat)+' disconnected. Wait or return to the room.')
 rosterChange()
 }else{r.requests=r.requests.filter(q=>q!==c);showRequest()}
 }
 c.on('close',lost);c.on('error',lost)
 }
 server.on('open',()=>{if(room!==r||opened)return;opened=true;if(guest)dial();else{mode='net';indexRoom();start(-1)}})
 server.on('connection',c=>guest?c.close():bind(c))
 server.on('error',e=>{if(room!==r)return
 if(!opened||e.type==='unavailable-id'||guest&&!r.accepted&&e.type==='peer-unavailable')return leave('Room unavailable. Check the PIN and internet connection, then try again.')
 if(guest&&!conn?.open)r.pending=false})
 r.timer=setInterval(()=>{
 if(room!==r)return
 if(server.disconnected&&!server.destroyed)try{server.reconnect()}catch{}
 let now=Date.now()
 for(let c of guest?[conn]:[...r.members.map(a=>a.c),...r.requests]){
 if(!c?.open)continue
 if(now-c.lastBeat7>30000)c.close()
 else sendRoom(c,{ping:1})
 }
 if((!opened||guest&&!conn?.open)&&now-r.since>(r.accepted?90000:25000))return leave('Lost the connection. Check your internet and rejoin.')
 if(guest&&opened&&!conn?.open)dial()
 },2500)
}
