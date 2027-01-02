import {createRequire} from 'node:module'
import test from 'node:test'
import assert from 'node:assert/strict'
const {makeSession,findHost}=createRequire(import.meta.url)('../ipad/support/host.cjs')
test('iPad launcher chooses a private address, scopes the QR page and serves only the game',()=>{
 const ip='192.168.1.17',v4=address=>[{family:'IPv4',address}]
 assert.equal(findHost({en0:v4('198.51.100.1'),en1:v4(ip),utun0:v4('10.1.1.1')}),ip)
 assert.equal(findHost({en0:v4('203.0.113.8')}),undefined)
 const s=makeSession(ip,'<html>game</html>'),url=new URL(s.play),qr=new URL(s.guide)
 function check(path,host=url.host,client='192.168.1.2',method='GET'){
  const res={writeHead(status){this.status=status},end(body){this.body=body}}
  s.handle({headers:{host},url:path,method,socket:{remoteAddress:client}},res)
  return res
 }
 assert.equal(check(url.pathname+'?room=ABCDEF').body,'<html>game</html>')
 assert.equal(check(qr.pathname).status,404)
 assert.ok(check(qr.pathname,url.host,ip).body.includes('<svg'))
 for(let path of ['/','/support/host.cjs','/Riftborne.html',url.pathname+'/../secret'])assert.equal(check(path).status,404)
 assert.equal(check(url.pathname,'bogus').status,404)
 assert.equal(check(url.pathname,url.host,'198.51.100.7').status,404)
 assert.equal(check(url.pathname,url.host,ip,'POST').status,404)
 assert.notEqual(makeSession(ip,'test').play,s.play)
})
