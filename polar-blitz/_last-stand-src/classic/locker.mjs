export const gunsInPack=[0,1,2,3,8,9]
export const options=[
 ['Optic','Recon','Closer view when aiming',1],
 ['Muzzle','Suppressor','Hide gunfire on radar',2],
 ['Magazine','Extended','50% more rounds',4],
 ['Magazine','Quick','35% faster reload',8],
 ['Muzzle','Brake','Faster follow-up shots',16],
 ['Ammunition','Match','Tighter groups or +8% Lynx damage',32]
]
export function baseKit(a){
 a.classId=a.gun;a.weapons=1<<a.gun;a.parts=0;a.build=Array(10).fill(0)
}
export function findKit(a,p){
 const k=p.k===10?1:p.k
 a.weapons|=1<<k
 if(p.mod)a.parts|=options[p.mod-1][3]
}
export const capacity=(a,k,w)=>a.build?.[k]&4?Math.floor(1.5*w.cap):w.cap
function equip(a,k){
 if(!gunsInPack.includes(k)||!(a.weapons&(1<<k)))return false
 a.special=k>=8
 if(a.special)a.rare=k
 else a.gun=k
 a.cd=Math.max(a.cd,.23);a.knife=a.launcher=false;a.reload=a.lock=0
 return true
}
export function switchGun(a,select){
 const owned=gunsInPack.filter(k=>a.weapons&(1<<k))
 const k=a.special?a.rare:a.gun
 return equip(a,select?select-1:owned[(owned.indexOf(k)+1)%owned.length])
}
export function applyKit(a,fit){
 if(!Number.isInteger(fit.gun)||!Number.isInteger(fit.bits)||fit.bits<0||fit.bits>63||
   (fit.bits&~a.parts)||(fit.bits&12)===12||(fit.bits&18)===18||fit.life!==a.life||!equip(a,fit.gun))return
 a.build[fit.gun]=fit.bits
}
