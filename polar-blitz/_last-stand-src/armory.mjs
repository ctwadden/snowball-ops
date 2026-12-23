// Weapon numbers are inventory slots. Mesh numbers index the shared model family.
export const guns=[
 {name:'Vektor',kind:'Assault rifle',dmg:23,cap:32,delay:.105,load:2,mesh:0},
 {name:'Lynx 6',kind:'6× sniper',dmg:97,cap:6,delay:1.12,load:2.7,mesh:1},
 {name:'Mistral',kind:'SMG',dmg:16,cap:48,delay:.071,load:1.6,mesh:2},
 {name:'Boreal 12',kind:'Slug shotgun',dmg:116,cap:8,delay:.66,load:2.3,mesh:3},
 {name:'Vigil',kind:'4× marksman',dmg:63,cap:14,delay:.29,load:2.1,mesh:8},
 {name:'Goliath',kind:'Heavy MG',dmg:29,cap:75,delay:.119,load:3.6,mesh:9},
 {name:'Avalanche',kind:'Anti-vehicle',dmg:128,cap:1,delay:1.6,load:3.9,mesh:5}]
export const mods=[
 ['Optic',['Factory','2× reflex','4× scope','8× recon'],['Original sight','Wider field','Mid range','Long range']],
 ['Muzzle',['Standard','Suppressor','Brake'],['Full report','Off gunfire radar','Faster follow-up']],
 ['Magazine',['Standard','Extended','Fast mag'],['Regular capacity','50% more rounds','35% faster reload']],
 ['Rounds',['Standard','Piercing','Soft point'],['General purpose','Armor & vehicles','Unarmored targets']]]
const bit=(slot,id)=>1<<(slot*4+id)
export const owned=(p,s,n)=>!n||!!(p.parts&bit(s,n))
export const equipped=(p,s)=>p.gun===6?0:(p.builds[p.gun]>>(s*2))&3
export const zoom=p=>[p.gun===1?6:p.gun===4?4:1.5,2,4,8][equipped(p,0)]
export const capacity=p=>Math.floor(guns[p.gun].cap*(equipped(p,2)===1?1.5:1))
export const loadTime=p=>guns[p.gun].load*(equipped(p,2)===2?.65:1)
export function arm(p,n){
 if(!guns[n]||!(p.bag&(1<<n))||p.gun===n)return
 p.gun=n;p.reload=0;p.cd=Math.max(p.cd,.25)
}
export function configure(p,code){
 if(!Number.isInteger(code)||code<0||code>15||p.gun===6)return
 const slot=code>>2,id=code%4,k=p.gun
 if(!mods[slot][1][id]||!owned(p,slot,id))return
 p.builds[k]=(p.builds[k]&~(3<<(2*slot)))|(id<<(2*slot))
 p.ammo[k]=Math.min(capacity(p),p.ammo[k])
}
export function stock(p){
 p.ammo=guns.map((gun,i)=>capacity({...p,gun:i}))
 p.reload=0
}
export function salvage(p,body){
 for(let i=0;i<guns.length;i++)if(!(p.bag&(1<<i)))p.builds[i]=body.builds[i]
 p.parts|=body.parts;p.bag|=body.bag;body.looted=true
 stock(p);p.shield=Math.min(100,p.shield+25)
}
export function contents(g,i){
 const n=(i+g.cfg.seed)%12
 const k=[3,4,5,6,1,2,4,5,6,3,2,1][n]
 const part=[1,5,9,13,2,6,10,14,3][(i+Math.floor(g.cfg.seed/13))%9]
 return {k,part}
}
export function addKit(p,k,part,elite=false){
 p.bag|=1<<k;p.parts|=1<<part
 if(elite){p.parts|=(1<<3)|(1<<9)|(1<<13);p.bag|=1<<6}
 stock(p)
}
export function describe(part){return mods[part>>2][1][part%4]}

export const power=(p,input)=>zoom(p)>=4?Math.min(zoom(p),input?.magnify||zoom(p)):zoom(p)
