// Local-only, ephemeral transport. Pilot zero is authoritative for every room.
const {WebSocketServer}=require('./ws')
function router(){
 const rooms=new Map()
 const send=(s,data)=>{if(s?.readyState===1&&s.bufferedAmount<300000)s.send(JSON.stringify(data))}
 return function connect(socket){
  let group,id,left=false
  const error=message=>{send(socket,{kind:'error',message});socket.close()}
  socket.on('message',raw=>{
   if(left)return
   let a
   try{a=JSON.parse(raw)}catch{return error('Invalid room message.')}
   if(!group){
    if(typeof a?.room!=='string'||!/^[A-Z2-9]{6}$/.test(a.room))return error('Check the room code.')
    const room=rooms.get(a.room)
    if(a.kind==='create'){
     if(room)return error('Code in use. Please create a new room.')
     group={name:a.room,next:1,peers:new Map([[0,socket]])};id=0
     rooms.set(a.room,group);send(socket,{kind:'ready'})
    }else if(a.kind==='join'){
     if(!room)return error('Room not found. Check the code and host.')
     if(room.peers.size>=4)return error('This squad is full.')
     group=room;id=room.next++;room.peers.set(id,socket)
     send(room.peers.get(0),{kind:'join',from:id})
    }else return error('Select Create room or Join room.')
    return
   }
   if(!a?.msg||!Number.isInteger(a.to)||(id===0?a.to<=0:a.to!==0))return
   send(group.peers.get(a.to),{from:id,msg:a.msg})
   if(id===0&&a.msg.kind==='full')group.peers.get(a.to)?.close()
  })
  socket.on('error',()=>socket.close())
  socket.on('close',()=>{
   left=true
   if(!group)return
   group.peers.delete(id)
   if(id===0){
    rooms.delete(group.name)
    for(const other of group.peers.values()){send(other,{kind:'bye',from:0});other.close()}
   }else send(group.peers.get(0),{kind:'bye',from:id})
  })
 }
}
function attach(server,play){
 const url=new URL(play),connect=router(),ws=new WebSocketServer({noServer:true,maxPayload:300000})
 server.on('upgrade',(req,socket,head)=>{
  if(req.url!==url.pathname+'/squad'||req.headers.origin!==url.origin||req.headers.host!==url.host||
    !/^(?:192\.168\.|10\.|172\.(?:1[6-9]|2[0-9]|3[01])\.)/.test(req.socket.remoteAddress))return socket.destroy()
  ws.handleUpgrade(req,socket,head,connect)
 })
}
module.exports={attach,router}
