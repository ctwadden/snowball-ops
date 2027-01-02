// This optional local launcher serves the game only. No static directory or filesystem routes.
const fs=require('node:fs'),os=require('node:os'),http=require('node:http'),path=require('node:path')
const {randomBytes}=require('node:crypto')
const {execFile}=require('node:child_process')
const QRCode=require('./QRCode')
const privateIP=address=>/^(?:192\.168\.|10\.|172\.(?:1[6-9]|2[0-9]|3[01])\.)/.test(address)
function findHost(interfaces){
 for(const name of Object.keys(interfaces).filter(n=>/^en\d+$/.test(n)).sort((a,b)=>+a.slice(2)- +b.slice(2))){
  const usable=interfaces[name].find(x=>x.family==='IPv4'&&!x.internal&&privateIP(x.address))
  if(usable)return usable.address
 }
}
function qrPage(url){
 const qr=new QRCode(-1,require('./QRCode/QRErrorCorrectLevel').M)
 qr.addData(url);qr.make()
 const w=qr.getModuleCount()+8
 let d=''
 qr.modules.forEach((row,i)=>row.forEach((dark,j)=>{if(dark)d+='M'+(j+4)+' '+(i+4)+'h1v1h-1z'}))
 return '<!doctype html><html lang="en"><meta charset="utf-8"><title>Riftborne / Frontier</title><style>body{margin:0;display:grid;place-items:center;text-align:center;min-height:100vh;background:radial-gradient(ellipse at 50% 0%,#173f58,#050f1a 74%);font:17px/1.45 system-ui;color:#d4e9f6}main{padding:28px}b{letter-spacing:.38em;color:#ffab65;font-size:14px}h1{color:white;margin:.4em 0;font-size:clamp(28px,4vw,52px);letter-spacing:-.045em}a{color:#9feefc;font-family:monospace}svg{display:block;margin:24px auto;width:min(78vw,48vh,395px);border:6px solid white;border-radius:6px}small{display:block;color:#adc1d0;margin-top:1.4em}</style><main><b>RIFTBORNE</b><h1>Scan to fly on iPad</h1>Use the iPad camera on the same Wi-Fi, then open the link in Safari.<svg viewBox="0 0 '+w+' '+w+'" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'"/></svg><a href="'+url+'">'+url+'</a><small>Open the link on your Mac or iPad. Choose Play with friends, create a room and send its invite on this Wi-Fi.<br>Keep this Mac awake. In Terminal, press Control + C to close the link.</small></main></html>'
}
function makeSession(ip,game){
 const origin=ip+':8765',token='/'+randomBytes(12).toString('hex'),play='http://'+origin+token,guide=play+'/connect',qr=qrPage(play)
 return {play,guide,handle(req,res){
  const target=req.url.split('?')[0]
  const self=req.socket.remoteAddress===ip
  const ok=req.headers.host===origin&&['HEAD','GET'].includes(req.method)&&privateIP(req.socket.remoteAddress)
  const body=ok&&(target===token?game:self&&target===token+'/connect'?qr:null)
  res.writeHead(body?200:404,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'})
  res.end(req.method==='HEAD'?'':body||'Flight link unavailable')
 }}
}
if(require.main===module){
 const ip=findHost(os.networkInterfaces())
 if(!ip){console.error('Connect the Mac to a private home Wi-Fi network, then open the launcher again.');process.exit(1)}
 const location=path.resolve(__dirname,'../Riftborne-Frontier.html')
 const session=makeSession(ip,fs.readFileSync(fs.existsSync(location)?location:path.resolve(__dirname,'../../dist/index.html')))
 const server=http.createServer(session.handle)
 require('./relay.cjs').attach(server,session.play)
 server.on('error',err=>{console.error(err.code==='EADDRINUSE'?'Port 8765 is busy. If Riftborne is already running, use its Terminal window.':'Cannot start flight link. '+err.message);process.exitCode=1})
 server.listen(8765,ip,()=>{
  console.log('\nRIFTBORNE    /    IPAD FLIGHT LINK\n\nScan the QR in your Mac browser or type this link in iPad Safari on the same Wi-Fi.\n\n'+session.play+'\n\nQR page on this Mac\n'+session.guide+'\n\nLeave this window open. Press Control + C to stop.\n')
  execFile('/usr/bin/open',[session.guide],err=>{if(err)console.log('Open the QR page above in your Mac browser.')})
 })
}
module.exports={makeSession,findHost}
