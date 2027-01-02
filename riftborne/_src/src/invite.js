import {options} from './party.js'

// Rebuild from the clean page skeleton and static assets. Never export live DOM,
// current location, browser storage, game progress, or lobby messages.
export function portableInvite(code,mode,template,style,library,game){
 if(!/^[A-Z2-9]{6}$/.test(code)||!options.includes(mode)||!style||!library||!game)throw Error('Missing invite assets')
 return template.replace('name="squad" content=""','name="squad" content="room='+code+'&amp;play='+mode+'"')
  .replace('/*STYLE*/',()=>style).replace('/*PEER*/',()=>library).replace('/*GAME*/',()=>game)
}
export function downloadInvite(net){
 if(!net.online||net.side!=='host'||!net.peer)return false
 try{
  const scripts=Array.from(document.scripts).filter(s=>!s.src)
  if(scripts.length!==2)return false
  const html=portableInvite(net.code,net.mode,__INVITE_TEMPLATE__,document.querySelector('style').textContent,scripts[0].textContent,scripts[1].textContent)
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
  link.download='Riftborne-Join-'+net.code+'.html'
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000)
  return true
 }catch{return false}
}
