// Independent DEFLATE frames allow the sender to skip a congested update.
// A guest must explicitly advertise support. No save format changes.
import {deflateSync,inflateSync} from 'three/addons/libs/fflate.module.js'
const utf=new TextEncoder(),reader=new TextDecoder()
const frameLimit=300000,tag=82
export function encode(msg,compress){
 const src=utf.encode(JSON.stringify(msg))
 if(!compress||msg.kind!=='frame'||src.length<1024||src.length>frameLimit)return src
 const body=deflateSync(src,{level:1,mem:4})
 if(body.length+4>=src.length)return src
 const data=new Uint8Array(body.length+4)
 data.set([tag,src.length>>>16,src.length>>>8,src.length],0)
 data.set(body,4)
 return data
}
export function decode(packet,fromHost){
 let data=ArrayBuffer.isView(packet)?new Uint8Array(packet.buffer,packet.byteOffset,packet.byteLength):new Uint8Array(packet)
 if(!data.length||data.length>(fromHost?frameLimit:4096))throw Error('Bad packet length')
 if(data[0]===tag){
  const size=data[1]*65536+data[2]*256+data[3]
  if(!fromHost||!Number.isInteger(size)||size<1024||size>frameLimit)throw Error('Bad frame size')
  data=inflateSync(data.subarray(4),{out:new Uint8Array(size+1)})
  if(data.length!==size)throw Error('Partial frame')
 }
 return JSON.parse(reader.decode(data))
}
