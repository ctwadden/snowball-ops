// A reusable card finds a fresh Whiteout room. Only an unlocked host can sign
// the guest's challenge. Neither the host card nor PIN goes to the peer server.
const curve={name:'ECDSA',namedCurve:'P-256'}
const algorithm={name:'ECDSA',hash:'SHA-256'}
const bytes=s=>new TextEncoder().encode(s)
export const pack=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
const unpack=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
const random=n=>crypto.getRandomValues(new Uint8Array(n))
export async function wrapping(pin,salt){
 const raw=await crypto.subtle.importKey('raw',bytes(pin),'PBKDF2',false,['deriveKey'])
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function identity(pub){
 const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes('classic-room-1/'+pub)))
 const hex=b=>Array.from(b,n=>n.toString(16).padStart(2,'0')).join('')
 return {pub,id:'wo-club-'+hex(hash.slice(0,16)),proof:hex(hash.slice(16))}
}
export async function unlockCard(card,pin){
 const data=unpack(card)
 if(data.length!==140||!/^\d{4}$/.test(pin))throw Error('Invalid card or PIN')
 const key=await wrapping(pin,data.slice(0,16))
 const raw=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(16,28)},key,data.slice(28)))
 const jwk={kty:'EC',crv:'P-256',x:pack(raw.slice(0,32)),y:pack(raw.slice(32,64)),d:pack(raw.slice(64))}
 const signer=await crypto.subtle.importKey('jwk',jwk,curve,false,['sign'])
 return {...await identity(pack(raw.slice(0,64))),signer}
}
export async function guestCard(pub){
 const xy=unpack(pub)
 if(xy.length!==64||pack(xy)!==pub)throw Error('Invalid guest card')
 const verifier=await crypto.subtle.importKey('raw',new Uint8Array([4,...xy]),curve,false,['verify'])
 return {...await identity(pub),verifier}
}
// Keep the original Classic signature so previously saved cards still work.
const payload=(nonce,key,mode)=>bytes((mode==='last-stand'?'whiteout-basin-1/':'whiteout-lobby-1/')+nonce+'/'+key)
const options={secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}]}}
export function announceClub(owner,key,update,mode='whiteout'){
 let peer,ended=false,timer,timeout
 function clear(){
  clearTimeout(timer);clearTimeout(timeout)
  const p=peer;peer=null;p?.destroy()
 }
 function open(){
  if(ended)return
  let p
  const retry=e=>{
   if(ended||peer!==p)return
   clear()
   update(e?.type==='unavailable-id'?'Room in use. Close the other host tab. Retrying…':'Restoring friend link…')
   timer=setTimeout(open,3800)
  }
  try{p=peer=new Peer(owner.id,options)}catch{update('Room unavailable. Reopen in Safari.');return}
  timeout=setTimeout(retry,15000)
  p.on('open',()=>{if(p===peer){clearTimeout(timeout);update('Friend link active')}})
  p.on('error',e=>{if(!p.open||p.disconnected||e.type==='unavailable-id')retry(e)})
  p.on('close',retry);p.on('disconnected',retry)
  p.on('connection',c=>{
   if(p!==peer||c.metadata?.proof!==owner.proof||!/^[\w-]{22}$/.test(c.metadata?.nonce||''))return c.close()
   const close=setTimeout(()=>c.close(),12000)
   c.on('close',()=>clearTimeout(close));c.on('error',()=>c.close())
   c.on('open',async()=>{
    try{
     const signature=pack(await crypto.subtle.sign(algorithm,owner.signer,payload(c.metadata.nonce,key,mode)))
     if(peer===p&&c.open)c.send({key,signature,mode})
    }catch{c.close()}
   })
  })
 }
 open()
 return ()=>{ended=true;clear()}
}
export function findClub(guest,update,found){
 let peer,ended=false,timer,timeout
 function clear(){
  clearTimeout(timer);clearTimeout(timeout)
  const p=peer;peer=null;p?.destroy()
 }
 function stop(){ended=true;clear()}
 function look(){
  if(ended)return
  let p
  const nonce=pack(random(16))
  const retry=e=>{
   if(ended||p!==peer)return
   clear()
   update(e?.type==='peer-unavailable'?'Waiting for the host to open the lobby…':'Looking for the room again…')
   timer=setTimeout(look,5500)
  }
  try{p=peer=new Peer(undefined,options)}catch{update('Connection unavailable. Reopen in Safari.');return}
  timeout=setTimeout(retry,16000)
  p.on('error',retry);p.on('close',retry);p.on('disconnected',retry)
  p.on('open',()=>{
   if(p!==peer)return
   let c
   try{c=p.connect(guest.id,{serialization:'json',reliable:true,metadata:{nonce,proof:guest.proof}})}catch{return retry()}
   if(!c)return retry()
   c.on('error',retry);c.on('close',retry)
   c.on('data',async m=>{
    if(p!==peer)return
    try{
     if(!/^[a-f0-9]{32}$/.test(m?.key)||!/^[\w-]{86}$/.test(m.signature))return retry()
     const mode=m.mode??'whiteout'
     if(mode!=='whiteout'&&mode!=='last-stand')return retry()
     const valid=await crypto.subtle.verify(algorithm,guest.verifier,unpack(m.signature),payload(nonce,m.key,mode))
     if(p!==peer)return
     if(!valid)return retry()
     stop();found(m.key,mode)
    }catch{retry()}
   })
  })
 }
 look()
 return stop
}
