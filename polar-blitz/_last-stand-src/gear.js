import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
let mats=new Map(),geo=new Map()
function group(parent,x=0,y=0,z=0){
 let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
function mesh(p,k,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!geo.has(k))geo.set(k,k==='edge'?new RoundedBoxGeometry(1,1,1,1,.095):k==='box'?new T.BoxGeometry():k==='orb'?new T.SphereGeometry(1,16,12):k==='puff'?new T.IcosahedronGeometry(1,0):k==='ring'?new T.TorusGeometry(.54,.105,9,32):k==='cyl'?new T.CylinderGeometry(1,1,1,16):new T.ConeGeometry(1,1,k==='peak'?5:12))
 if(!mats.has(c))mats.set(c,c===light?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
 let a=new T.Mesh(geo.get(k),mats.get(c));p.add(a);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,rz);return a
}
const edge=(p,...a)=>mesh(p,'edge',...a),box=(p,...a)=>mesh(p,'box',...a),orb=(p,...a)=>mesh(p,'orb',...a),cyl=(p,...a)=>mesh(p,'cyl',...a),cone=(p,...a)=>mesh(p,'cone',...a),ring=(p,...a)=>mesh(p,'ring',...a)
function batch(p){
 let parts=[],inv=p.matrixWorld.clone()
 p.updateWorldMatrix(true,true);inv.copy(p.matrixWorld).invert()
 p.traverse(a=>{
 if(!a.isMesh)return
 let b=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()
 b.applyMatrix4(inv.clone().multiply(a.matrixWorld));b.deleteAttribute('uv')
 let arr=new Float32Array(b.attributes.position.count*3),c=a.material.color.clone();if(a.material.isMeshBasicMaterial)c.multiplyScalar(2.9)
 for(let i=0;i<arr.length;i+=3)c.toArray(arr,i)
 b.setAttribute('color',new T.BufferAttribute(arr,3));parts.push(b)
 })
 p.clear()
 let m=new T.Mesh(mergeGeometries(parts),new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=m.receiveShadow=true;p.add(m)
 return m
}
const light=0xffbe5c,snow=0xe1edfa,steel=0x566575,rubber=0x131a20,ink=0x24303d,black=0x0e151e,glass=0x22465a,accent=0xef6522,white=0xc1cdda,brass=0xb68852,pi=Math.PI
function bar(g,c,a,b,w,d=w){
 const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p)
 const m=box(g,c,...p.addScaledVector(v,.5).toArray(),w,v.length(),d)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
}
function tank(p){
 const root=group(p),h=group(root),olive=0x53665f,frost=0xb4c2c2
 // Laminated glacis and individual shoes on the two tracks.
 edge(h,ink,0,.8,0,3.52,1.14,5.45)
 edge(h,olive,0,1.26,0,3.85,.56,5.64)
 edge(h,frost,0,1.36,-2.77,3.68,.26,.94,-.42)
 edge(h,steel,0,.97,-2.91,2.46,.35,.25)
 for(let s of [-1,1]){
  edge(h,rubber,1.59*s,.57,0,.94,1.03,5.43)
  for(let j=-3;j<=3;j++){
   cyl(h,steel,2.056*s,.57,j*.737,.378,.086,.378,0,0,pi/2)
   cyl(h,ink,2.111*s,.57,j*.737,.184,.06,.184,0,0,pi/2)
  }
  for(let n=0;n<17;n++)edge(h,black,1.64*s,.082,(n-8)*.33,.99,.14,.26)
  for(let j=-2;j<=2;j++){
   edge(h,j===0?frost:olive,2.07*s,1.22,j*1.05,.19,.74,1)
   edge(h,ink,2.17*s,1.3,j*1.05,.045,.073,.82)
  }
  edge(h,light,1.52*s,1.36,-3.03,.33,.17,.1)
  edge(h,accent,1.44*s,1.26,2.85,.39,.135,.081)
 }
 for(let n=0;n<10;n++)edge(h,rubber,0,1.56,1.24+n*.14,2.1,.05,.07)
 batch(h)
 const turret=group(root,0,1.52,0)
 root.turret=turret
 cyl(turret,ink,0,.12,0,1.49,.28,1.55)
 edge(turret,olive,0,.59,.19,2.67,.87,2.82)
 edge(turret,frost,0,1.02,.19,2.64,.11,2.79)
 for(let s of [-1,1]){
  edge(turret,steel,s*1.32,.57,0,.34,.79,2.6,0,s*.11,s*.23)
  edge(turret,frost,s*.77,.68,-1.25,1.16,.65,.43,-.28,-s*.22)
  edge(turret,accent,s*1.51,.58,.52,.088,.48,.33)
  cyl(turret,black,s*.67,1.21,1.15,.023,1.97,.023)
 }
 cyl(turret,ink,.46,1.13,.49,.56,.16,.56)
 edge(turret,glass,-.51,1.23,-.49,.77,.32,.43)
 batch(turret)
 const gun=group(turret,0,.61,-1.26)
 root.gun=gun
 cyl(gun,ink,0,0,-1.72,.165,3.94,.165,pi/2)
 for(let n of [.2,.81,2.86,3.56])cyl(gun,n===2.86?accent:steel,0,0,-n,.217,.24,.217,pi/2)
 cyl(gun,black,0,0,-3.7,.119,.024,.119,pi/2)
 batch(gun)
 return root
}
function transport(p,type){
 if(type==='tank')return tank(p)
 let root=group(p),g=group(root),heli=type==='heli'
 if(heli){
  orb(g,ink,0,1.62,-.34,1.39,1.31,2.48)
  orb(g,glass,0,1.87,-1.06,1.34,1.08,1.87)
  edge(g,ink,0,1.38,.24,2.72,1.63,2.37)
  edge(g,steel,0,1.27,-1.96,2,.31,1.53,.08)
  bar(g,ink,[0,1.57,-2.93],[0,2.87,-1.86],.13)
  bar(g,ink,[0,1.66,1],[0,2.46,6.65],.47,.52)
  bar(g,ink,[0,2.17,6.06],[0,3.94,6.92],.23,.57)
  edge(g,accent,0,3.76,6.84,.25,.24,.59)
  edge(g,steel,0,2.54,5.76,3,.12,.48)
  for(let j of [-1,1]){
   edge(g,steel,1.38*j,1.42,.18,.078,1.52,1.72)
   edge(g,black,1.419*j,1.916,.14,.054,.794,1.62)
   for(let a of [-1,1])edge(g,glass,1.45*j,1.92,.14+a*.39,.052,.676,.718)
   edge(g,rubber,j*1.438,1.48,.734,.044,.067,.27)
   for(let b=0;b<8;b++)box(g,steel,j*1.177,2.71,.33+.105*b,.05,.442,.046,.27)
   edge(g,light,j*1.46,1.03,-.51,.04,.1,.21)
   edge(g,accent,j*1.437,1.07,.22,.04,.069,1.14)
   bar(g,steel,[1.57*j,.39,-.89],[1.57*j,.39,.98],.078)
   bar(g,ink,[1.42*j,1.34,-1.24],[j,2.84,-.83],.15)
   edge(g,accent,1.38*j,1.24,.14,.035,.23,2.52)
   cyl(g,rubber,j*.75,2.7,.93,.42,2.5,.42,pi/2)
   cyl(g,steel,j*.75,2.7,2.04,.43,.13,.43,pi/2)
   for(let z of [-1.13,1.13])bar(g,steel,[1.5*j,.21,z],[.85*j,.94,z],.13)
   bar(g,ink,[j*1.55,.13,-2],[j*1.55,.13,2.2],.16)
   bar(g,ink,[j*1.55,.13,-2],[j*1.55,.43,-2.56],.16)
   edge(g,light,j*.7,1.1,-2.46,.4,.15,.13)
  }
  cyl(g,steel,0,3.16,0,.18,1.1,.18)
 }else{
  edge(g,black,0,.31,.58,.71,.54,1.65)
  for(let i=0;i<13;i++)edge(g,ink,0,.29,i*.126-.1,.78,.57,.06)
  edge(g,rubber,0,.73,.64,.75,.32,1.4)
  edge(g,ink,0,.63,-.51,1.26,.52,1.48,.18)
  edge(g,accent,0,.87,-.57,1.17,.33,1.23,.28)
  edge(g,glass,0,1.19,-.52,.96,.59,.08,.61)
  edge(g,ink,0,1.23,-.04,1.14,.09,.1)
  edge(g,rubber,0,1.03,-.04,.14,.46,.17)
  for(let j of [-1,1]){
   edge(g,ink,j*.74,.09,-.77,.23,.12,1.59)
   edge(g,ink,j*.74,.19,-1.76,.23,.12,.52,.45)
   edge(g,light,j*.31,.72,-1.26,.38,.21,.06,.2)
   bar(g,steel,[j*.74,.15,-.7],[j*.35,.63,-.5],.16)
   bar(g,accent,[j*.74,.15,-1.2],[j*.52,.76,-.61],.07)
   edge(g,steel,j*.53,.48,.56,.32,.09,1.34)
  }
  edge(g,ink,0,.61,1.38,.79,.24,.12)
  edge(g,0xe03512,0,.69,1.446,.54,.087,.042)
  edge(g,0x30383b,0,.938,.312,.611,.22,.945,.1)
  edge(g,rubber,0,1.071,-.445,.82,.14,.336,.28)
  edge(g,steel,0,1.294,-.445,.85,.044,.09,.54)
  for(let s of [-1,1]){
   bar(g,ink,[.48*s,.92,-.684],[.44*s,1.41,-.327],.06)
   edge(g,black,s*.56,1.212,-.02,.304,.108,.123)
   edge(g,accent,s*.625,.723,-.458,.094,.42,.87,.29,0,-s*.25)
   for(let b=0;b<4;b++)box(g,rubber,s*.671,.73,-.8+.12*b,.052,.24,.065,.54)
   for(let a=0;a<3;a++){
    cyl(g,steel,.39*s,.28,.16+a*.49,.202,.055,.202,0,0,pi/2)
    cyl(g,ink,.425*s,.28,.16+a*.49,.122,.05,.122,0,0,pi/2)
   }
   bar(g,steel,[s*.36,.49,1.41],[s*.31,.99,1.114],.063)
   edge(g,ink,s*.33,.949,.955,.067,.084,.392,.15)
  }
  edge(g,rubber,0,.976,1.115,.706,.063,.09)
 }
 batch(g)
 if(heli){
  root.rotor=group(root,0,3.72,0)
  root.tail=group(root,.24,3,6.68)
  for(let i=0;i<2;i++){
   edge(root.rotor,black,0,0,0,12,.07,.25,0,i*pi/2)
   edge(root.tail,steel,0,0,0,.07,2,.13,i*pi/2)
  }
 }
 return root
}
function mitten(parent,s){
 const g=group(parent)
 bar(g,0x8899a5,[s*.39,-.385,.63],[s*.049,-.065,.07],.165,.185)
 bar(g,0x455362,[s*.26,-.26,.386],[s*.195,-.212,.31],.182,.198)
 bar(g,ink,[s*.118,-.128,.208],[s*.037,-.047,.051],.173,.18)
 bar(g,steel,[s*.112,-.12,.196],[s*.087,-.099,.156],.18,.188)
 bar(g,accent,[s*.064,-.078,.115],[s*.059,-.074,.104],.178,.182)
 orb(g,0x303b43,0,0,0,.091,.083,.121)
 edge(g,black,.074*s,.013,.004,.03,.082,.134,-.06,.1*s,-.24*s)
 for(let j=0;j<4;j++){
  orb(g,rubber,.008*s,.045,.057-j*.038,.074,.052,.023)
  orb(g,0x485560,.057*s,.072,.057-j*.038,.025,.023,.018)
 }
 orb(g,0x212933,-s*.047,.049,.069,.045,.04,.081,-.46,.32*s)
 batch(g)
 return g
}
function dress(g,k){
 batch(g)
 const mag=g.mag=group(g)
 if(k===5||k===3){
  const r=k===5?.088:.029
  cyl(mag,k===5?steel:0x993722,0,0,0,r,.24,r,pi/2)
  cyl(mag,brass,0,0,.104,r*1.06,.035,r*1.06,pi/2)
 }else{
  edge(mag,rubber,0,0,0,.092,.265,.144)
  for(let j=-1;j<=1;j++)edge(mag,ink,0,0,j*.038,.097,.21,.021)
  edge(mag,steel,0,-.122,0,.102,.022,.154)
  edge(mag,brass,0,.126,0,.075,.036,.13)
 }
 batch(mag)
 g.palm=mitten(g,-1);mitten(g,1).position.set(.059,-.133,-.116)
 const frost=g.frost=group(g,0,k===5?.087:.078,0)
 for(let j=0;j<28;j++){
  const z=j/28*(k===1?.95:k===2?.52:.77)
  if(z>.145&&z<.37)continue
  mesh(frost,'puff',snow,.023*Math.sin(j*13),.002,-z,.027,.007+.012*(j%5)/5,.031)
 }
 batch(frost);g.powder=0
 if(k!==5){
  const scope=k===1
  const lens=new T.Mesh(scope?new T.CircleGeometry(.072,48):new T.PlaneGeometry(.107,.081),new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`
  }))
  lens.position.set(0,scope?.181:.177,scope?.089:-.242);g.add(lens)
 }
 return g
}
function handle(m,k,a,dt,inside,load){
 const p=a.reload?clamp(1-a.reload/load,0,1):0
 const reach=smooth(p/.24)*(1-smooth((p-.76)/.24))
 const pull=Math.pow(Math.max(0,Math.sin(pi*(p-.24)/.52)),2)
 const loose=k===5||k===3
 m.mag.visible=!loose||reach>.04
 m.mag.position.set(-.12*pull,loose?-.148-.32*pull:-.135-.36*pull,k===5?-.89-.25*pull:-.312+.1*pull)
 m.mag.rotation.set(loose?-.16*pull:-.19-.23*pull,0,-.3*pull)
 m.palm.position.set(-.094-.12*pull,(k===5?-.169:-.105)-reach*.086-.36*pull,-.52+reach*(k===5?-.37:.208)+.1*pull)
 m.palm.rotation.set(.4*pull,.1*reach,-.28*reach)
 m.powder=clamp(m.powder+dt*(a.shot?-1.95:a.reload?-.44:inside?-.12:.067),0,1)
 m.frost.scale.y=m.powder;m.frost.visible=m.powder>.04
}
function weapon(p,k){
 let g=group(p),long=k===1,smg=k===2,shot=k===3,c=long?0x847868:smg?steel:shot?0x7d4831:0x46515b
 if(k===5){
  cyl(g,0x486371,0,-.045,-.31,.124,.98,.124,pi/2)
  for(let i=0;i<10;i++)cyl(g,i===3||i===8?accent:ink,0,-.045,.13-i*.096,.131,i===0||i===9?.108:.022,.131,pi/2)
  for(let s of [-1,1]){
   edge(g,black,.133*s,-.052,-.43,.019,.084,.41)
   edge(g,steel,.101*s,.11,-.31,.032,.149,.114)
   edge(g,light,.101*s,.12,-.25,.01,.055,.012)
  }
  edge(g,rubber,0,.193,-.31,.234,.027,.114)
  edge(g,ink,0,.071,-.31,.212,.04,.17)
  edge(g,light,0,.12,-.31,.012,.012,.012)
  return dress(g,k)
 }
 let len=long?1.02:smg?.57:k===8?1.17:k===9?.96:.84
 if(k===8||k===9)c=k===8?0x537e7c:0x81704b
 if(k===7){
  edge(g,ink,0,-.09,-.36,.31,.182,.69)
  edge(g,steel,0,-.03,-.76,.216,.186,.52)
  cyl(g,black,0,.008,-1.098,.068,.94,.068,pi/2)
  for(let n=0;n<9;n++)cyl(g,n===7?accent:steel,0,.008,-.94-n*.079,.083,.036,.083,pi/2)
  for(let j of [-1,1]){
   edge(g,steel,j*.116,-.007,-.31,.095,.134,.465)
   edge(g,accent,j*.118,.054,-.31,.081,.024,.33)
   bar(g,ink,[j*.112,-.128,-.51],[j*.37,-.315,-.455],.078)
   edge(g,black,j*.119,.104,-.46,.091,.207,.021,0,j*.3)
   edge(g,brass,j*.121,.173,-.449,.066,.02,.012)
  }
  edge(g,0x5c644c,-.241,-.105,-.415,.19,.192,.376)
  for(let j=0;j<6;j++)cyl(g,brass,-.15-.03*j,.02,-.428,.014,.146,.014,pi/2)
 }
 if(k===9){
  edge(g,ink,-.115,-.064,-.36,.19,.192,.24)
  for(let i=0;i<5;i++)cyl(g,brass,-.083-i*.026,.024,-.389,.012,.136,.012,pi/2)
 }
 if(k===8)for(let i=0;i<7;i++)edge(g,0x92c9c2,0,.025,-.53-.057*i,.124,.042,.025)
 // Receiver, hand guard, barrel, muzzle and rails.
 edge(g,black,0,-.04,-.25,.128,.14,.6)
 edge(g,c,0,.016,-.23,.132,.089,.53)
 edge(g,c,0,0,-.5-(len-.5)/2,.104,.119,len-.5)
 
 cyl(g,steel,0,.007,-len,.031,.34,.031,pi/2)
 cyl(g,black,0,.007,-len-.19,.049,.182,.049,pi/2)
 if(shot)cyl(g,ink,0,-.052,-len,.032,.28,.032,pi/2)
 for(let i=0;i<Math.floor(len*31);i++){
  edge(g,i%5===0?steel:rubber,0,.068,-i*.031,.078,.022,.019)
  if(i>14)edge(g,black,0,.018,-i*.031,.11,.029,.016)
 }
 for(let j of [-1,1]){
  edge(g,steel,j*.068,-.023,-.187,.018,.013,.28)
  edge(g,rubber,j*.068,.021,-.27,.008,.046,.14)
  for(let i=0;i<4;i++)cyl(g,black,j*.071,-.044,-i*.129,.009,.004,.009,0,0,pi/2)
  edge(g,accent,.068*j,.024,-.076,.009,.017,.062)
 }
 edge(g,black,0,.108,-.248,.127,.06,.182)
 // Captive rail screws, side plates and ocular adjustment drum.
 for(let j of [-1,1]){
  edge(g,ink,j*.068,.022,-.109,.024,.061,.163)
  for(let i=0;i<5;i++)box(g,0x8293a2,j*.081,.032,-.075-i*.014,.004,.023,.006,-.26)
  for(let z of [-.048,-.154,-.211,-.318]){
   cyl(g,0x899496,.082*j,.006,z,.009,.009,.009,0,0,pi/2)
   cyl(g,black,.088*j,.006,z,.005,.004,.005,0,0,pi/2)
  }
 }
 cyl(g,steel,-.072,.108,-.23,.033,.024,.033,0,0,pi/2)
 cyl(g,black,-.089,.108,-.23,.029,.018,.029,0,0,pi/2)
 cyl(g,steel,-.1,.108,-.23,.02,.006,.02,0,0,pi/2)
 for(let i=0;i<16;i++)box(g,ink,-.086,.108+.032*Math.cos(i*pi/8),-.23+.032*Math.sin(i*pi/8),.024,.006,.006,i*pi/8)
 box(g,rubber,-.104,.108,-.23,.005,.034,.005,.63)
 if(long){
  cyl(g,rubber,0,.181,-.258,.072,.536,.072,pi/2)
  for(let t of [0,-.48])cyl(g,ink,0,.181,t,.096,.137,.096,pi/2)
  cyl(g,black,0,.181,.071,.084,.01,.084,pi/2)
  cyl(g,0x14334a,0,.181,.078,.071,.006,.071,pi/2)
  cyl(g,0x254e68,0,.181,.082,.059,.004,.059,pi/2)
  cyl(g,0x152938,0,.181,.085,.055,.004,.055,pi/2)
  for(let i=0;i<24;i++)box(g,steel,.097*Math.sin(i*pi/12),.181+.097*Math.cos(i*pi/12),.039,.009,.006,.047,0,0,-i*pi/12)
  cyl(g,rubber,0,.26,-.233,.054,.096,.054)
  for(let i=0;i<6;i++)cyl(g,steel,0,.181,-i*.015,.098,.004,.098,pi/2)
  cyl(g,brass,0,.181,-.4,.079,.016,.079,pi/2)
 }else{
  for(let j of [-1,1])edge(g,rubber,j*.06,.17,-.238,.018,.114,.069,0,0,j*.12)
  edge(g,black,0,.225,-.238,.129,.018,.069)
 
  edge(g,steel,0,.109,-.155,.121,.058,.014)
  edge(g,rubber,0,.109,-.147,.11,.051,.009)
  for(let j of [-1,1]){
   edge(g,ink,j*.023,.111,-.141,.038,.03,.007)
   box(g,white,j*.023,.111,-.136,.018,.003,.002)
   if(j>0)box(g,white,j*.023,.111,-.136,.003,.018,.002)
   for(let v of [.096,.124,.212]){
    let u=v>.2?.055:.048
    cyl(g,steel,j*u,v,v>.2?-.202:-.141,.004,.006,.004,pi/2)
    box(g,black,j*u,v,v>.2?-.198:-.137,.005,.001,.001,0,0,.5)
   }
   edge(g,0x404951,j*.059,.177,-.209,.016,.086,.021,0,0,j*.12)
   bar(g,ink,[j*.044,.221,-.238],[j*.056,.205,-.238],.012,.068)
  }
  edge(g,ink,0,.222,-.204,.094,.014,.012)
  for(let n=0;n<4;n++)box(g,n===3?ink:0x4fe8c3,-.012+n*.008,.131,-.14,.006,.003,.002)
  edge(g,ink,0,.09,-len+.019,.061,.072,.042)
 }
 return dress(g,k)
}
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
export function equipment(mat,metal,wrap){
 mat.customProgramCacheKey=()=> 'whiteout-hardware16'
 mat.onBeforeCompile=s=>{
  s.uniforms.weather={value:metal};s.uniforms.snowWrap=wrap
  s.vertexShader='varying vec3 vLocal; varying vec3 vPartN;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vLocal=position;vPartN=normal;`)
  s.fragmentShader='uniform sampler2D weather;uniform float snowWrap;varying vec3 vLocal;varying vec3 vPartN;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 surf=vec2(vLocal.x+vLocal.z,vLocal.y+.47*vLocal.x-.44*vLocal.z);
   float fleck=texture2D(weather,surf*3.2).r;
   float patina=texture2D(weather,surf*.84).r;
   float curve=1.-max(abs(vPartN.x),max(abs(vPartN.y),abs(vPartN.z)));
   float edge=smoothstep(.025,.24,curve);
   float nick=smoothstep(.615,.69,fleck+.32*(patina-.62));
   float led=step(1.28,diffuseColor.r);
   diffuseColor.rgb*=clamp(1.+5.9*(fleck-.595)+2.8*(patina-.596),.36,1.48);
   diffuseColor.rgb+=vec3(.26,.28,.3)*nick*(.49+edge*.81);
   if(snowWrap>0.){
    vec2 tile=floor(surf*88.)/88.;float m=sin(tile.x*37.+sin(tile.y*41.))+cos(tile.y*27.+cos(tile.x*45.));
    vec3 tint=m<-.91?vec3(.12,.17,.23):m<.26?vec3(.41,.52,.62):vec3(.84,.91,.96);
    diffuseColor.rgb=mix(diffuseColor.rgb,tint*(.43+.78*fleck),snowWrap*.89);
   }`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(fleck),dFdy(fleck),0.)*1.35);`)
   .replace('#include <opaque_fragment>',`
   vec3 vv=normalize(vViewPosition);
   float rim=pow(1.-abs(dot(normal,vv)),3.4);
   vec3 R=reflect(-vv,normal);
   float response=pow(max(0.,dot(R,normalize(vec3(-.48,.81,.29)))),24.);
   outgoingLight+=vec3(.095,.132,.185)*(rim+.72*edge)*(.45+fleck);
   outgoingLight+=vec3(.38,.44,.53)*response*(.24+edge+.45*nick);
   outgoingLight+=led*vec3(.7,.34,.06);
   #include <opaque_fragment>`)
 }
}
export {T,group,batch,box,orb,edge,bar,cyl,weapon,transport,handle}
const clamp=(x,a,b)=>Math.min(b,Math.max(x,a))

export function cabin(p){
 const root=group(p),dash=group(root),mint=0x85f3cc
 // Hull around a recessed, armoured vision port.
 box(dash,black,0,.56,-.82,3.4,.43,.24)
 box(dash,ink,0,.39,-.738,2.75,.087,.12)
 box(dash,rubber,0,-.5,-.82,3.6,.47,.22)
 box(dash,steel,0,-.293,-.73,2.5,.07,.17)
 box(dash,ink,0,-.351,-.673,1.96,.105,.18,-.26)
 for(const s of [-1,1]){
  box(dash,ink,.97*s,0,-.79,.44,1.1,.19,0,.22*s,-.15*s)
  bar(dash,steel,[s*.69,.38,-.75],[s*.815,-.31,-.75],.061,.075)
  for(let j=-4;j<=4;j++)cyl(dash,steel,j*.16,.374,-.661,.015,.034,.015,pi/2)
  box(dash,black,s*.414,-.337,-.577,.335,.184,.036,-.21)
  box(dash,glass,s*.414,-.329,-.549,.286,.14,.024,-.21)
  for(let j=0;j<10;j++)box(dash,j>7?light:mint,s*(.3+j*.026),-.3,-.534,.018,.037,.01)
  for(let j=0;j<3;j++){
   box(dash,steel,s*.394,-.338-j*.013,-.521,.19-.031*j,.006,.008)
   box(dash,accent,s*(.196+j*.027),-.329,-.54,.018,.034,.013)
  }
  for(let j=0;j<7;j++)box(dash,black,s*(.56+j*.019),-.317,-.542,.012,.079,.054,-.23)
  for(let j=0;j<3;j++)cyl(dash,j===2?accent:steel,s*(.072+j*.052),-.305,-.56,.018,.061,.018,pi/2)
  for(let j=0;j<8;j++)box(dash,j%3?ink:light,s*(.29+j*.035),.339,-.69,.024,.012,.01)
 }
 box(dash,black,0,.347,-.655,.36,.095,.077)
 for(let j=-5;j<=5;j++)box(dash,j===0?light:mint,.022*j,.331,-.611,.006,j%2?.013:.024,.005)
 batch(dash)
 const barrel=group(root,0,-.33,0);root.barrel=barrel
 cyl(barrel,steel,0,0,-1.83,.104,1.7,.104,pi/2)
 for(let z of [-1.15,-1.71,-2.12,-2.54])cyl(barrel,z===-2.12?accent:ink,0,0,z,.118,.087,.118,pi/2)
 batch(barrel)
 return root
}

export function dash(p,heli){
 let g=group(p)
 for(let s of [-1,1]){
  if(heli)bar(g,ink,[s*.54,-.45,-.78],[s*.75,.57,-.82],.078)
  else bar(g,rubber,[0,-.37,-.74],[s*.5,-.31,-.66],.053)
  box(g,heli?ink:accent,.32*s,-.48,-.8,.48,.15,.28,0,0,s*.14)
 }
 box(g,ink,0,-.462,-.781,.384,.284,.22,-.42)
 box(g,glass,0,-.438,-.67,.294,.182,.033,-.42)
 for(let i=0;i<11;i++)box(g,i<8?0x75eccc:light,-.12+i*.024,-.391,-.668,.017,.014,.015)
 batch(g);return g
}
