const fs=require('fs'),{buildSync}=require('esbuild'),assert=require("assert")
const source=fs.readFileSync('scene.js','utf8').replace(/new T.WebGLRenderer\([^\n]+/, 'fakeRender').replace("const loader=new T.TextureLoader()", "const loader={load:()=>new T.Texture()}")+ `
import {start,step} from './match.mjs'
const data=start({seed:1,count:5,human:2,coop:true,seconds:600}),render=renderer({})
for(const q of [0,1,2]){
render.init(data);render.resize(q)
for(let j=0;j<190;j++)step(data,[],1/30)
let a=data.players[0];render.draw(data,a,a,.03,false)
render.burst({k:'shot',x:0,y:0,z:1,sx:0,sy:0,sz:0})
render.draw(data,a,a,.03,true)
}
`
const src=buildSync({stdin:{contents:source,resolveDir:__dirname},write:false,bundle:true,format:'iife'}).outputFiles[0].text
let triangles=0
global.window={assets:{}}
global.document={createElement:()=>({getContext:()=>new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}})})}
Object.assign(global,{innerWidth:1024,innerHeight:768,devicePixelRatio:2,fakeRender:{setPixelRatio(){},setSize(){},clear(){},clearDepth(){},render(scene){scene.traverseVisible(o=>{
if(!o.geometry)return
let a=o.geometry.attributes;for(let k of Object.keys(a))assert(a[k].count>=a.position.count,k);triangles+=((o.geometry.index?.count||a.position.count)/3)*(o.count||1)
assert(!a.position.array.some(x=>!Number.isFinite(x)))
})}}})
eval(src)
console.log('Geometry, quality changes, actor pose and effects OK')
