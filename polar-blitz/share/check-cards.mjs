// The printed cards are in circulation. Run node polar-blitz/share/check-cards.mjs
// before publishing. If a game moves, retain a working entry point at the old URL.
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const cards=[
 ['Polar-Blitz','','77026d93a8797c2d65017f8c3b0873dc8fc2abe990b91a55e866089aea919123'],
 ['Whiteout','whiteout/','c728ad24b0941dc2e3a2b36d7acb8d9b59bfd880b5956c046332343b801a5ca5'],
 ['Last-Stand','last-stand/','ef9f76cc0f27ba92bfba0d81efebcb689ce624d61d61c2630a631fc8133ce199']
]
const read=file=>readFileSync(new URL(file,import.meta.url))
const share=read('index.html').toString()
for(const [game,path,digest] of cards){
 const image=game+'-QR.png'
 const live='https://ctwadden.github.io/snowball-ops/polar-blitz/'+path
 assert.equal(createHash('sha256').update(read(image)).digest('hex'),digest,'Printed card changed: '+game)
 assert(share.includes('href="../'+path+'"><img')&&share.includes('src="'+image+'"'),live)
 const entry=read('../'+path+'index.html').toString()
 assert.match(entry,/id="host"|http-equiv="refresh"/i,live)
 if(process.argv.includes('--live')){
  const result=await fetch(live,{cache:'no-store'})
  assert(result.ok && /id="host"/.test(await result.text()),live)
 }
 console.log('Card verified',live)
}
