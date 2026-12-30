// Neither analyser feeds a speaker. Only the remote audio element is audible.
function probe(){
 let source,stream,analyser,value=0
 const samples=new Uint8Array(512)
 return (ac,input)=>{
  if(stream!==input){
   source?.disconnect();analyser?.disconnect()
   analyser=source=null;stream=input;value=0
   if(ac&&input)try{
    source=ac.createMediaStreamSource(input)
    analyser=ac.createAnalyser();analyser.fftSize=samples.length
    source.connect(analyser)
   }catch{analyser=null}
  }
  if(!analyser)return 0
  analyser.getByteTimeDomainData(samples)
  let sum=0
  for(let n of samples)sum+=(n-128)**2
  value=Math.min(1,Math.max(value*.82,(Math.sqrt(sum/samples.length)-.55)/10))
  return value
 }
}
export function meters(){
 const read=[probe(),probe()]
 let next=0
 return (ac,link,now)=>{
  if(link&&now<next)return
  next=now+64
  let info=link?.voice,button=document.getElementById('mic'),meter=document.getElementById('levels')
  const title=info?.state||'Mic off'
  if(button.textContent!==title)button.textContent=title
  button.classList.toggle('talking',title==='Voice live')
  button.classList.toggle('blocked',title==='Enable audio'||title==='Join voice')
  meter.hidden=!info?.local
  for(let i=0;i<2;i++){
   let value=read[i](ac,i?info?.other:info?.local)
   meter.children[i].style.setProperty('--signal',Math.round(100*value)+'%')
  }
 }
}
