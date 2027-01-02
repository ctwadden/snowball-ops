import fs from 'node:fs'
import path from 'node:path'
import {build} from 'esbuild'
// Two outputs from one source:
//  outputs/Riftborne-Frontier.html  one portable file with every asset inside
//  ../index.html + ../art + media   the hosted page, which loads art separately and caches it
const read=f=>fs.readFileSync(f,'utf8'),version=JSON.parse(read('package.json')).version
const credits=['Three','PeerJS','fflate'].map(lib=>read('assets/'+lib+'-LICENSE')).join('\n')+'\nQRCode for JavaScript, Copyright (c) 2009 Kazuhiko Arase\n'+read('assets/Three-LICENSE').split('Permission is hereby')[1].replace(/^/,'Permission is hereby')+'\n'+read('ipad/support/qrcode-terminal-LICENSE')
const template=read('src/index.html').replace('</head>',()=>'<!--\n'+credits+'\n--></head>')
const script=code=>code.replace(/<\/script/gi,'<\\/script')
const paintings=fs.readdirSync('assets/art').filter(f=>f.endsWith('.webp'))
const mime={'.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg'}
const inline=f=>'data:'+mime[path.extname(f)]+';base64,'+fs.readFileSync(f).toString('base64')
async function page(locate,probe=false){
 const art=Object.fromEntries(paintings.map(f=>[f.replace('.webp',''),locate('assets/art/'+f)]))
 const body=await build({define:{__VALE__:JSON.stringify(locate('assets/vale.mp3')),__ART__:JSON.stringify(art),__INVITE_TEMPLATE__:JSON.stringify(template),__PROBE__:probe?'true':'false'},entryPoints:['src/main.js'],bundle:true,minify:true,write:false,format:'iife',target:['es2020'],legalComments:'none'})
 const style=(read('src/theme.css')+read('src/front.css')+read('src/siege.css')).replace('ARTWORK',()=>locate('assets/haven.webp')).replace('STRIKEPIC',()=>locate('assets/blackwake.jpg'))
 return template.replace('/*STYLE*/',()=>style).replace('/*PEER*/',()=>script(read('assets/peerjs.min.js').split('//# sourceMappingURL')[0])).replace('/*GAME*/',()=>script(body.outputFiles[0].text))
}
if(process.argv.includes('--probe')){
 fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/probe.html',await page(f=>'../'+f,true));console.log('Test page: dist/probe.html');process.exit()
}
const single=await page(inline)
for(const dir of ['dist','outputs'])fs.mkdirSync(dir,{recursive:true})
fs.writeFileSync('dist/index.html',single);fs.writeFileSync('outputs/Riftborne-Frontier.html',single)
console.log('Single file build:',Buffer.byteLength(single),'bytes')
if(!process.argv.includes('--single')){
 const host=path.resolve('..'),names={'assets/vale.mp3':'vale-23.mp3','assets/haven.webp':'haven.webp','assets/blackwake.jpg':'blackwake.jpg'}
 fs.mkdirSync(path.join(host,'art'),{recursive:true})
 const hosted=await page(f=>{const to=names[f]||'art/'+path.basename(f);fs.copyFileSync(f,path.join(host,to));return './'+to+(names[f]?'':'?v='+version)})
 fs.writeFileSync(path.join(host,'index.html'),hosted)
 console.log('Hosted page:',Buffer.byteLength(hosted),'bytes +',paintings.length+3,'media files')
}
