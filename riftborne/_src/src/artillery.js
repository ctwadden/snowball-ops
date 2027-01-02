// Moving assemblies share baked, vertex-coloured geometry across the field.
import * as T from 'three'
import {Parts,link,replica} from './models.js'
const iron=0x182133,gun=0x304053,edge=0x718798,onyx=0x10121d,salt=0xe1dbcb,yellow=0xffa837,
 heat=0xff472c,red=0x902336,cyan=0x52f5ff,core=0xffdb89
const {sin,cos,max,min,PI}=Math
export function walker(){
 const root=replica('harvester',()=>{
  const group=new T.Group(),b=link(group,'carriage',0,2.26,0),p=new Parts()
  p.fus(iron,[[-1.8,0,.47,.32],[-1.1,.06,1.12,.74],[.38,0,1.09,.8],[1.43,0,.93,.51],[1.7,.12,.74,.32]])
  p.fus(red,[[-1.93,.27,.63,.14],[-1.25,.54,1.13,.34],[.82,.48,1.03,.33],[1.58,.42,.66,.12]])
  p.fus(onyx,[[-1.965,.08,.55,.15],[-1.27,.05,1.01,.36]])
  for(let i=-3;i<=3;i++)p.light(i?heat:core,.135*i,.07,-1.97,.114,.072+.013*(3-Math.abs(i)),.03)
  p.disc(iron,0,-.32,-1.71,.32,.68)
  p.disc(edge,0,-.32,-2.05,.26,.08)
  p.disc(onyx,0,-.32,-2.11,.212,.07)
  p.disc(heat,0,-.32,-2.16,.119,.05,true)
  for(let side of [-1,1]){
   p.box(red,side*1.27,.25,.18,.61,1.04,1.98,.3)
   p.box(iron,side*1.31,.27,-.835,.59,.84,.255,.25)
   for(let j=0;j<4;j++)p.disc(j%3?heat:core,side*(1.19+.22*(j%2)),.1+Math.floor(j/2)*.28,-.979,.075,.06,true)
   for(let j=0;j<7;j++){
    p.box(onyx,side*1.58,.33,.94-j*.21,.031,.54,.14)
    p.light(heat,side*1.604,.32,.94-j*.21,.04,.35,.051)
   }
   p.tube(iron,[side*.62,.52,.72],[side*.93,1.47,1.35],.14,.04)
   p.light(heat,side*.93,1.45,1.35,.055,.14,.055)
   p.box(red,side*.55,-.42,-1.53,.38,.5,.72,.39)
   p.light(heat,side*.55,-.35,-1.905,.14,.061,.055)
   p.box(gun,side*.49,.818,.05,.44,.09,.81,.3)
   for(let j=0;j<6;j++)p.box(onyx,side*.49,.87,-.24+j*.115,.32,.03,.064)
   for(let row of [-1,1]){
    const leg=link(group,'leg'+side+row,side*.77,1.99,row*.78)
    const thigh=new Parts(),foot=new Parts()
    const a=[0,0,0],k=[side*1.02,.1,row*.47],ankle=[side*.56,-1.68,row*.65]
    thigh.tube(onyx,a,k,.37,.31,10)
    thigh.tube(red,[side*.29,.03,row*.14],[side*.88,.09,row*.42],.44,.39,8)
    thigh.disc(gun,...k,.395,.68)
    thigh.disc(heat,k[0],k[1],k[2]+row*.36,.158,.047,true)
    thigh.bake(leg)
    foot.tube(iron,[0,0,0],ankle,.26,.14)
    foot.tube(gun,[side*.1,-.3,row*.1],[side*.46,-1.34,row*.51],.34,.21,6)
    foot.tube(edge,[-side*.18,-.1,0],[side*.29,-1.58,row*.62],.078)
    foot.box(onyx,ankle[0],-1.87,ankle[2],.66,.39,.96,.35)
    foot.box(red,ankle[0],-1.63,ankle[2],.59,.18,.73,.38)
    foot.light(heat,ankle[0],-1.76,ankle[2]-.47,.27,.043,.033)
    foot.bake(link(leg,'shin',...k))
   }
  }
  p.bake(b);return group
 })
 const b=root.getObjectByName('carriage')
 root.userData.animate=(t,speed,kick)=>{
  b.position.y=2.26+.074*sin(t*4.4)*speed+.04*sin(t*2)
  b.rotation.set(.06*sin(t*1.6)+kick*.11,.05*cos(t*1.8),.022*sin(t*2.2))
  for(let side of [-1,1])for(let row of [-1,1]){
   const joint=root.getObjectByName('leg'+side+row),stride=t*3.6+PI*(side===row?1:0)
   joint.position.z=row*.78+.39*cos(stride)*speed
   joint.position.y=1.99+.35*speed*max(0,sin(stride))
   joint.children.at(-1).rotation.x=.1*speed*sin(stride)
  }
 }
 return root
}
export function batteryModel(type){
 const root=new T.Group(),p=new Parts(),flak=type===5
 for(let i=0;i<6;i++){
  p.at(0,0,0,0,PI*i/3,0,()=>{
   p.box(iron,0,.26,.83,.49,.45,1.3,.36)
   p.box(gun,0,.31,1.21,.57,.51,.57,.16)
   p.light(cyan,0,.48,1.51,.28,.045,.036)
  })
 }
 p.tube(gun,[0,.1,0],[0,.83,0],1,.71,12)
 p.tube(cyan,[0,.59,0],[0,.64,0],.85,.83,12,true)
 p.tube(onyx,[0,.8,0],[0,1.14,0],.61,.6,16)
 p.bake(root)
 const turret=link(root,'mount',0,1.18,0),b=new Parts()
 b.box(gun,0,.12,0,1.43,.69,.97,.27)
 b.light(cyan,0,.16,-.5,.47,.091,.05)
 for(const side of [-1,1]){
  b.box(salt,side*.68,.17,0,.39,.93,1.18,.31)
  b.at(side*(flak?.62:.44),.51,-.04,flak?.77:1.06,0,0,()=>{
   if(flak){
    b.box(iron,0,0,0,.82,.83,1.61,.19)
    b.box(salt,0,0,0,.86,.87,.87,.18)
    b.box(yellow,0,0,-.51,.85,.85,.11,.18)
    for(let j=0;j<4;j++){
     const x=j%2?.18:-.18,y=j>1?.18:-.18
     b.disc(edge,x,y,-.84,.159,.18)
     b.disc(onyx,x,y,-.947,.136,.067)
     b.disc(yellow,x,y,-.989,.054,.041,true)
    }
   }else{
    b.disc(onyx,0,0,-.38,.32,1.84)
    b.disc(salt,0,0,-.35,.356,.77)
    for(let j=0;j<4;j++)b.disc(edge,0,0,-.83-.113*j,.339,.051)
    b.disc(yellow,0,0,-1.25,.321,.13)
    b.disc(onyx,0,0,-1.33,.254,.063)
   }
  })
 }
 b.bake(turret);return root
}
