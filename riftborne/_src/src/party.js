import {fresh,encounter,deploy,hullMax,guardMax} from './campaign.js'
import {tick} from './sim.js'
export const options=['coop','dogfight','duel','campaign','rivals','siege']
export const titles=['Co-op · Colony invasion','Rivals · Space dogfight','Rivals · Ground battle','Co-op · Host campaign','Rivals · Host campaign','Co-op · Rift Siege']
export const modeLabel=m=>titles[options.indexOf(m)]||'Squad'
export const versus=m=>['dogfight','duel','rivals'].includes(m)
export const arena=m=>m==='dogfight'||m==='duel'
export const enemySeat=(mode,id)=>versus(mode)&&id%2===1
export function roomUrl(base,code,mode,local=false){
 try{
  const url=new URL(base)
  if(!['https:','http:'].includes(url.protocol)||!/^[A-Z2-9]{6}$/.test(code))return ''
  url.search='';url.hash='';url.searchParams.set('room',code)
  url.searchParams.set('play',options.includes(mode)?mode:'coop')
  if(local)url.searchParams.set('tabs','1')
  return url.href
 }catch{return ''}
}
export function readInvite(query){
 const params=new URLSearchParams(query),code=params.get('room')?.toUpperCase()
 if(!/^[A-Z2-9]{6}$/.test(code))return null
 return {code,mode:options.includes(params.get('play'))?params.get('play'):'coop',local:params.get('tabs')==='1'}
}
export function match(mode,world=3){
 const s=fresh()
 s.drill=true;s.world=world;s.owners[world]=1;s.cleared[world]=true;s.guns=[0,1,2,3];s.cache=-1
 s.match={score:[0,0],limit:5,winner:-1,mode,go:3}
 encounter(s,mode==='duel'?'ground':'orbit');s.cache=-1
 position(s,s.pilots[0]);return s
}
export function position(s,p){
 deploy(s,p)
 const side=p.evil?-1:1,space=s.phase==='orbit'
 Object.assign(p,{x:p.id>1?10:-2,y:space?1:1.7,z:space?side*57:-16+side*12,yaw:p.evil?Math.PI:0,pitch:0,
  hp:space?hullMax(s):100,shield:space?guardMax(s):50,throttle:0,protection:s.time+1.2})
}
export function matchStep(s,keys,dt,obs){
 const m=s.match
 if(m.winner>=0)return
 if(!s.pilots.some(p=>p.evil)){m.go=3;return}
 if(m.go>0){m.go=Math.max(0,m.go-dt);return}
 const down=s.pilots.map(p=>p.dead)
 tick(s,keys,dt,obs)
 for(const [i,p] of s.pilots.entries()){
  if(down[i]&&!p.dead)position(s,p)
  if(!down[i]&&p.dead){
   const team=p.evil?0:1
   m.score[team]++
  }
 }
 const [home,away]=m.score
 if(Math.max(home,away)>=m.limit)m.winner=home===away?2:home>away?0:1
}
