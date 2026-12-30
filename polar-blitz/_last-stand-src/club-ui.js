import {guestCard,unlockCard,announceClub,findClub} from './club.mjs'
import qr from '../../vendor/qrcode.js'
const $=id=>document.getElementById(id)
export function clubUI({modal,btn,home,setup,join,unlock,mode='whiteout'}){
 const entry=location.hash.match(/^#(captain|squad)=([\w-]+)$/)
 const isHost=entry?.[1]==='captain'
 let owner,stop,generation=0,status,image
 const back=()=>{home();history.replaceState(null,'',location.pathname+location.search);location.reload()}
 const route=(name,hash)=>new URL('../'+name+'/?club'+hash,location.href).href
 const guestURL=()=>route('whiteout','#squad='+owner.pub)
 // Keep both bookmarks stable. A cross-game handoff is scoped to this tab
 // and consumed immediately. The PIN and hosting key stay out of storage.
 const handoff='whiteout-pending-squad'
 function follow(key,destination){
  if(destination===mode){join(key);return}
  try{sessionStorage.setItem(handoff,JSON.stringify({key,destination,pub:entry[2],until:Date.now()+30000}))}catch{}
  location.replace(route(destination,location.hash))
 }
 function acceptHandoff(){
  try{
   const pending=JSON.parse(sessionStorage.getItem(handoff))
   sessionStorage.removeItem(handoff)
   if(pending?.destination===mode&&pending.pub===entry[2]&&pending.until>Date.now()&&/^[a-f0-9]{32}$/.test(pending.key))return pending.key
  }catch{}
 }
 const games='<div id="clubModes" role="group" aria-label="Select your game">'+
  [['whiteout','Classic 2.0','Three maps'],['last-stand','Last Stand 2.0','Basin · 800 m']].map(([id,label,caption])=>
   '<button type="button" id="play-'+id+'" aria-pressed="'+(mode===id)+'"><b>'+label+'</b><small>'+caption+'</small></button>'
  ).join('')+'</div>'
 function clear(){
  generation++;stop?.();stop=owner=image=null
  status='Opening friend link…'
 }
 function update(message){
  status=message
  if($('clubStatus'))$('clubStatus').textContent=message
 }
 function entrance(){
  clear()
  if(!entry)return
  if(!crypto.subtle||entry[2].length!==(isHost?187:86)){
   modal('Check your card','<p>Scan the full QR again in Safari or open the original link.</p>'+btn('quitClub','Main menu'),{quitClub:back});return
  }
  if(!isHost){
   const key=acceptHandoff()
   if(key){join(key);return}
   modal('Join squad','<p class="clubFlag">Classic 2.0 &nbsp; / &nbsp; Last Stand 2.0</p><p>Use this same link for both games. Join Squad finds the game your host picked. If you arrive early, leave this page open.</p><p>Your mic starts off. Only join people you know.</p>'+btn('squadEnter','Join squad','hot')+btn('quitClub','Main menu','flat'),{squadEnter:search,quitClub:back})
   return
  }
  modal('Host sign-in','<p class="clubFlag">Choose a game</p>'+games+'<form id="pinForm"><label for="pinEntry">Four-digit host PIN</label><input id="pinEntry" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="– – – –" enterkeyhint="go"><div id="pinNote" role="status">Keep your host QR and PIN private.</div>'+btn('unlockClub','Unlock room','hot')+'</form><p>Bookmark this page on your iPad. Use the friend link inside the lobby to invite players.</p>'+btn('quitClub','Main menu','flat'),{quitClub:back})
  for(const id of ['whiteout','last-stand']){
   $('play-'+id).onclick=()=>{
    if(id!==mode)location.replace(route(id,location.hash))
   }
  }
  const pin=$('pinEntry'),note=$('pinNote'),submit=$('unlockClub'),current=generation
  pin.oninput=()=>{pin.value=pin.value.replace(/\D/g,'').slice(0,4)}
  $('pinForm').onsubmit=async e=>{
   e.preventDefault()
   if(submit.disabled)return
   if(pin.value.length!==4){note.textContent='Enter all four digits.';pin.focus();return}
   unlock()
   const value=pin.value;pin.value='';pin.blur()
   submit.disabled=true;note.textContent='Unlocking…'
   try{
    const id=await unlockCard(entry[2],value)
    if(current!==generation)return
    owner=id;setup()
   }catch{
    note.textContent='PIN did not match this card. Try again.'
    setTimeout(()=>{submit.disabled=false},1250)
   }
  }
 }
 async function search(){
  clear()
  const n=generation
  modal('Finding squad','<p id="clubStatus" role="status">Looking for the host…</p><p>This page checks automatically. Keep it open.</p>'+btn('cancelClub','Cancel'),{cancelClub:home})
  try{
   const guest=await guestCard(entry[2])
   if(n!==generation)return
   stop=findClub(guest,update,(key,destination)=>{if(n===generation)follow(key,destination)})
  }catch{if(n===generation)update('This link is incomplete. Open the original friend link.')}
 }
 function publish(url){
  if(!owner||stop)return
  stop=announceClub(owner,url.split('#join=')[1],update,mode)
 }
 function links(){
  if(!owner)return
  const url=guestURL()
  if(!image){
   const q=qr(0,'M');q.addData(url);q.make();image=q.createDataURL(6,24)
  }
  const block=document.createElement('div')
  block.className='clubInvite'
  block.innerHTML='<img alt="Reusable friend QR"><div><strong>Friend pass</strong><p role="status" id="clubStatus"></p><p>One saved link works for Classic and Last Stand.</p></div>'
  block.querySelector('img').src=image
  $('start').after(block)
  update(status)
  const buttons=document.createElement('div')
  buttons.className='row'
  buttons.innerHTML=(navigator.share?btn('textClub','Share friend link','selected'):'')+btn('copyClub','Copy friend link')
  block.after(buttons)
  const copy=async()=>{
   try{await navigator.clipboard.writeText(url);$('copyClub').textContent='Copied'}catch{prompt('Copy this friend link',url)}
  }
  $('copyClub').onclick=copy
  if($('textClub'))$('textClub').onclick=async()=>{
   try{await navigator.share({url})}catch(e){if(e.name!=='AbortError')await copy()}
  }
 }
 return {entrance,publish,links,guestURL,clear,get active(){return !!entry},get unlocked(){return !!owner}}
}
