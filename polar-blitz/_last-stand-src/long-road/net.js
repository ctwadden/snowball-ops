// Star network over PeerJS: the host in the middle, up to three friends. The invite link holds the
// room key. Each tab keeps its own ticket so a dropped friend gets the same seat back.
export const BUILD=1,SEATS=4
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
const PART=12000,TO_FRIEND=['lobby','round','state'],TO_HOST=['me','loaded','input']
export function room({invite,ready,receive,failed,status}){
 const key=invite||token(),id='lr-v1-'+key.slice(0,20),proof=key.slice(20),url=location.href.split(/[?#]/)[0]+'#join='+key
 const options={secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}],sdpSemantics:'unified-plan'}}
 const now=()=>performance.now(),links=new Map(),tickets=new Map(),waiting=new Set()
 let peer,closed=false,announced=false,met=false,retry,deadline,signal,tries=0,ticket=token()
 if(invite)try{ticket=sessionStorage.getItem(id)||ticket;sessionStorage.setItem(id,ticket)}catch{}
 function put(q,m){
  if(!q?.c.open||closed)return false
  // PeerJS refuses JSON messages over 16 KB, so long ones travel in pieces.
  try{const s=JSON.stringify(m);if(s.length<PART)q.c.send(m);else for(let i=0;i<s.length;i+=PART)q.c.send({type:'part',s:s.slice(i,i+PART),end:i+PART>=s.length});return true}catch{drop(q);return false}
 }
 const send=(m,to)=>{if(invite||to!==undefined)return put(links.get(invite?0:to),m);for(const q of [...links.values()])put(q,m)}
 function clear(){
  clearTimeout(deadline);clearTimeout(signal);const old=peer,all=[...[...links.values()].map(q=>q.c),...waiting];peer=null;links.clear();waiting.clear();for(const c of all)c.close();old?.destroy()
 }
 function close(){if(closed)return;if(!invite)send({type:'bye'});closed=true;clearTimeout(retry);clearInterval(timer);removeEventListener('pagehide',close);if(invite||!links.size)clear();else setTimeout(clear,250);removeEventListener('online',wake)}
 function fail(msg){if(!closed){close();failed(msg)}}
 function schedule(){
  if(closed||retry)return
  if(!invite)for(const i of [...links.keys()])receive({type:'left'},i)
  clear();if(++tries>10&&(invite||!announced))return fail(met?'The host has left, so the match is over.':invite?'Could not reach the room. Ask the host to keep their tab open, then open the link again. Some school and work networks block games like this.':'Could not open a room. Check your connection and try again.')
  status(invite?(met||tries>1?'Looking for the host…':'Connecting…'):'Restoring the room…');retry=setTimeout(boot,Math.min(6000,1000*tries))
 }
 const wake=()=>{if(!closed&&retry){clearTimeout(retry);boot()}}
 function drop(q){if(links.get(q.i)!==q)return;links.delete(q.i);q.c.close();if(closed)return;if(invite)schedule();else receive({type:'left'},q.i)}
 function attach(c){
  if(!c)return schedule()
  waiting.add(c);let q,parts='';const limit=setTimeout(()=>{if(waiting.delete(c)){c.close();if(invite)schedule()}},15000)
  const gone=()=>{clearTimeout(limit);if(waiting.delete(c)&&invite)schedule();if(q)drop(q)}
  const admit=i=>{waiting.delete(c);clearTimeout(limit);q={c,i,at:now(),ping:now()};links.set(i,q);tries=0;met=true;clearTimeout(deadline);status('')}
  const refuse=reason=>{c.send({type:'busy',reason});setTimeout(()=>c.close(),400)}
  for(const n of ['close','error'])c.on(n,gone)
  c.on('open',()=>{if(!invite&&waiting.has(c))c.send({type:'challenge',build:BUILD})})
  function accept(){
   const t=c.metadata?.ticket;if(c.metadata?.build!==BUILD)return refuse('update')
   if(c.metadata?.proof!==proof||typeof t!=='string'||!/^[a-f0-9]{32}$/.test(t))return c.close()
   let i=tickets.get(t);if(i&&links.has(i)){const old=links.get(i);links.delete(i);old.c.close();receive({type:'left'},i)}
   if(!i){const held=new Set(tickets.values()),free=[1,2,3].filter(n=>!links.has(n));i=free.find(n=>!held.has(n))??free[0];if(!i)return refuse('full');for(const [k,v] of tickets)if(v===i)tickets.delete(k);tickets.set(t,i)}
   admit(i);put(q,{type:'hello',i});receive({type:'joined'},i)
  }
  c.on('data',m=>{
   if(closed||!m||typeof m!=='object')return
   if(!q){
    if(!waiting.has(c))return
    if(!invite){if(m.type==='accept')accept();return}
    if(m.type==='challenge'){if(m.build!==BUILD)return fail('The game was updated. Refresh this page on every device, then open a new link.');c.send({type:'accept'})}
    else if(m.type==='busy')fail(m.reason==='full'?'That room already has four players.':'The game was updated. Refresh this page and open the link again.')
    else if(m.type==='hello'){admit(0);receive({type:'hello',i:m.i},0)}
    return
   }
   if(links.get(q.i)!==q)return
   q.at=now()
   if(m.type==='part'){if(typeof m.s!=='string'||parts.length>4e5){parts='';return}parts+=m.s;if(!m.end)return;try{m=JSON.parse(parts)}catch{return}finally{parts=''}}
   if(m.type==='ping')return
   if(invite&&m.type==='bye')return fail('The host has left, so the match is over.')
   if((invite?TO_FRIEND:TO_HOST).includes(m.type))receive(m,q.i)
  })
 }
 function boot(){
  retry=null;if(closed)return
  let p;try{p=peer=new Peer(invite?undefined:id,options)}catch{return fail('This browser cannot play online. Try a current version of Chrome, Safari or Edge.')}
  deadline=setTimeout(schedule,15000)
  p.on('open',()=>{
   if(peer!==p||closed)return
   clearTimeout(signal)
   if(invite){if(!links.size&&!waiting.size)try{attach(p.connect(id,{reliable:true,serialization:'json',metadata:{proof,ticket,build:BUILD}}))}catch{schedule()}}
   else{clearTimeout(deadline);tries=0;status('');if(!announced){announced=true;ready(url)}}
  })
  p.on('connection',c=>{if(peer===p&&!invite&&waiting.size<8)attach(c);else c.close()})
  p.on('error',()=>{if(peer===p&&!links.size&&(invite||!announced||!p.open))schedule()})
  p.on('close',()=>{if(peer===p)schedule()})
  // Losing the meeting server does not end a match that is already connected.
  p.on('disconnected',()=>{if(peer!==p)return;if(!links.size&&invite)return schedule();clearTimeout(signal);signal=setTimeout(()=>{if(peer===p&&p.disconnected)try{p.reconnect()}catch{}},2000)})
 }
 const timer=setInterval(()=>{
  if(!invite)for(const c of waiting)if(c.open)try{c.send({type:'challenge',build:BUILD})}catch{}
  for(const q of [...links.values()]){const t=now();if(t-q.at>15000)drop(q);else if(t-q.ping>=2000){q.ping=t;put(q,{type:'ping'})}}
 },1000)
 addEventListener('online',wake);addEventListener('pagehide',close);status(invite?'Connecting…':'Opening a room…');boot()
 return {send,url,close,host:!invite,online:i=>links.has(i),clear:i=>(links.get(i)?.c.dataChannel?.bufferedAmount||0)<40000}
}
