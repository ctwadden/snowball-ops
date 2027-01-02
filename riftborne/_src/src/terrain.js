import {sites} from './sites.js'
import {altitude} from './flight.js'
/** Riftborne planetary surface. All texture and geometry seeds are stable per world. */
import {enrich,weather} from './materials.js'
import {meadow,conifers} from './foliage.js'
import * as T from 'three';

const TAU=Math.PI*2, {sin,cos,abs,max,min,floor,pow}=Math;
const palettes=[
 // zenith, middle sky, horizon, clouds, sun, companion, haze, soil, rock, peaks, water, motes
 [0x102343,0x4a8bbb,0xffb590,0xffceb5,0xffdaab,0x8bbce6,0x99b7cc,0x566854,0x4d5967,0xd9eefc,0x138d91,0xffe4ac],
 [0x251738,0xa34e3c,0xffb75b,0xffcc7e,0xffcc8c,0xefe0bc,0xe79263,0xb67349,0x813b28,0xe99964,0xa75e3b,0xffcc7c],
 [0x061335,0x326394,0x6bc8e0,0xaee5ff,0xe3f3ff,0x6c9cfa,0x86b6d6,0xafcdd9,0x4579a3,0xebfafc,0x3b87bc,0xdff9ff],
 [0x130d38,0x583a94,0xef7bad,0xffb5db,0xffbfcf,0x42f9d3,0xa97ebd,0x4b3767,0x482c60,0x8e599f,0x26747a,0x5effe9],
 [0x080815,0x47202a,0xfc4925,0xbd5c38,0xff8c51,0xf5985f,0x953322,0x423b40,0x2d2432,0x73402d,0xff3304,0xff7f27],
 [0x091c35,0x326675,0xffc563,0xf4ddab,0xffdd9b,0xe7b363,0xad9c83,0x867351,0x514b42,0xfac174,0x35565b,0xffd968]
];
const color=x=>new T.Color(x);
const clamp=x=>max(0,min(1,x));
function seedRand(s) {
 return ()=>((s=(Math.imul(1664525,s)+1013904223)>>>0)/4294967296);
}
function noiseMap(rand){
 const data=new Uint8Array(256*256);
 for(let i=0;i<data.length;i++)data[i]=floor(rand()*256);
 const tex=new T.DataTexture(data,256,256,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.magFilter=T.LinearFilter;
 tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;
 tex.needsUpdate=true;
 return tex;
}
const noiseGLSL=`
uniform sampler2D noiseTex;
uniform float t;
uniform vec3 sunlight;
float grain(vec2 p){return texture2D(noiseTex,(p+.5)/256.).r;}
float fbm(vec2 p){
 mat2 m=mat2(1.69,1.21,-1.21,1.69);
 float a=.51*grain(p); p=m*p;
 a+=.26*grain(p); p=m*p;
 a+=.135*grain(p); p=m*p;
 a+=.067*grain(p); p=m*p;
 return a+.034*grain(p);
}
`;
function skyAndSea(scene,P,world,noise,sun,air=false){
 const time={value:0};
 time.night={value:0};time.flicker={value:0};
 const shared={night:time.night,flicker:time.flicker,noiseTex:{value:noise},t:time,sunlight:{value:sun},sunC:{value:color(P[4])},horizon:{value:color(P[2])}};
 const dome=new T.Mesh(new T.SphereGeometry(1,32,24),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   uniforms:{...shared,zenith:{value:color(P[0])},midSky:{value:color(P[1])},cloud:{value:color(P[3])},moon:{value:color(P[5])},num:{value:world}},
   vertexShader:`
    varying vec3 dir;
    void main(){
      dir=position;
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
    }`,
   fragmentShader:noiseGLSL+`
    varying vec3 dir;
    uniform vec3 zenith,midSky,horizon,cloud,sunC,moon;
    uniform float num,night,flicker;
    float star(vec2 p){
      vec2 id=floor(p);
      float h=grain(id);
      return smoothstep(.972,1.,h)*(1.-smoothstep(.0,.16,length(fract(p)-.5)));
    }
    void main(){
      vec3 d=normalize(dir);
      float h=clamp(d.y,0.,1.);
      float s=max(0.,dot(d,sunlight));
      vec3 rgb=mix(horizon,midSky,smoothstep(-.06,.36,h));
      rgb=mix(rgb,zenith,smoothstep(.1,.86,h));
      rgb+=sunC*(.28*pow(s,7.)+.55*pow(s,60.)+2.1*pow(s,580.)+8.*smoothstep(.9996,.99981,s));
      vec2 st=d.xz/(h+.35);
      rgb+=vec3(.9,1.,1.25)*star(st*190.)*smoothstep(.1,.75,h);
      // Planar annulus intersected with the view ray. Depth gives the front and rear arcs.
      vec3 cd=normalize(vec3(.515-.16*sin(num*3.),.38+.095*sin(num*7.2),-1.));
      float rad=.213+.043*sin(num*2.);
      vec3 nRing=normalize(vec3(-.35,.94,-.31+.19*cos(num*2.)));
      float tRing=dot(nRing,cd)/max(dot(d,nRing),.0001);
      float r=length(tRing*d-cd)/rad;
      float cr=dot(d,cd);
      float disc=rad*rad-1.+cr*cr;
      bool hit=disc>0.&&cr>0.;
      float distBody=cr-sqrt(max(disc,0.));
      if(hit){
        vec3 n=normalize(distBody*d-cd);
        float fres=pow(1.-clamp(dot(-d,n),0.,1.),2.6);
        float lit=smoothstep(-.18,.75,dot(n,normalize(vec3(-1.,.43,-.28))));
        vec2 p=vec2(atan(n.x,-n.z),n.y-.24*n.x);
        float e=fbm(3.7*p+num);
        float bands=fbm(vec2(3.*p.x,45.*p.y+3.*e));
        vec3 surface=moon*(.14+.83*bands+.35*e);
        surface=mix(surface,vec3(1.),.55*smoothstep(.55,.73,e));
        rgb=mix(rgb*.46+moon*.03,surface,lit*.87);
        rgb+=fres*(.24+lit*.75)*moon+midSky*.15;
      }else if(cr>0.)rgb+=moon*.29*exp(min(0.,disc)*202.);
      if(tRing>0.&&r>1.28&&r<2.0&&(!hit||tRing<distBody)&&num!=1.&&num!=4.){
        float opacity=(.11+.43*grain(vec2(180.*r,0.))+.18*sin(62.*r));
        opacity*=smoothstep(1.28,1.39,r)*(1.-smoothstep(1.82,2.,r))*smoothstep(.002,.021,abs(r-1.69));
        rgb=mix(rgb,moon*.83+sunC*.29,opacity);
      }
      // High thin wind-sheared wisps, underlit from the setting sun.
      if(d.y>0.){
        vec2 uv=d.xz/(.10+h)*vec2(1.4,2.8)+num*4.+vec2(t*.009,0.);
        float f=fbm(uv);
        float rip=fbm(uv*3.3+f*.76);
        float c=smoothstep(.44,.70,f+.32*(rip-.51))*smoothstep(.0,.10,h);
        c*=1.-smoothstep(.15,.75,h)*.79;
        vec3 shade=mix(midSky*.78,cloud*(.8+pow(s,7.)),smoothstep(.23,.73,rip));
        rgb=mix(rgb,shade,c*.76);
        if(num==2.||num==3.){
          float band=h-.43-.11*sin(4.*d.x+1.7*d.z+.09*t);
          rgb+=vec3(.08,.78,.46)*exp(-8.*abs(band))*(.1+.65*grain(vec2(d.x*35.+d.z*12.,t*.014)))*smoothstep(.12,.5,h);
        }
      }
      rgb=mix(horizon,rgb,smoothstep(-.13,.07,d.y));
      rgb=mix(rgb,rgb*vec3(.052,.087,.235)+vec3(.002,.006,.024)+vec3(.19,.22,.42)*star(st*149.)*smoothstep(.09,.6,h),night);
      rgb+=flicker*vec3(.19,.26,.45)*pow(max(0.,dot(d,normalize(vec3(-.5,.42,-1.)))),4.);
      gl_FragColor=vec4(rgb,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 }));
 dome.frustumCulled=false;dome.renderOrder=-100;scene.add(dome);
 const sea=new T.Mesh(new T.PlaneGeometry(air?9500:1100,air?9500:1100),new T.ShaderMaterial({
  uniforms:{...shared,water:{value:color(P[10])},lava:{value:world===4?1:0}},
  vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:noiseGLSL+`
    varying vec3 p;
    uniform vec3 sunC,water,horizon;
    uniform float lava;
    void main(){
      vec3 v=normalize(cameraPosition-p);
      vec2 uv=p.xz*vec2(.26,.65);
      float a=fbm(uv+vec2(.0,t*.21));
      float b=fbm(uv*1.43+vec2(t*.18,a));
      vec3 n=normalize(vec3((a-.5)*.66,1.,(b-.5)*.81));
      float sp=pow(max(dot(n,normalize(sunlight+v)),0.),280.);
      vec3 col=mix(water,vec3(.48,.63,.75),.34*a)+2.1*sp*sunC;
      if(lava>.5)col=mix(vec3(.045,.007,.013),water*3.8,smoothstep(.42,.53,a+b*.2));
      col=mix(col,horizon,.62*smoothstep(${air?'550.,2500.':'84.,320.'},distance(cameraPosition,p)));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 }));
 sea.rotation.x=-Math.PI/2;sea.position.y=-1.75;scene.add(sea);
 return time;
}
function textured(noise,scale,extra={},basalt=false) {
 const m=new T.MeshStandardMaterial({roughness:.88,vertexColors:true,...extra});
 m.customProgramCacheKey=()=>String(scale)+basalt;
 m.onBeforeCompile=s=>{
  s.uniforms.noiseTex={value:noise};
  s.vertexShader='varying vec3 posField;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
      posField=(instanceMatrix*vec4(position,1.)).xyz;
    #else
      posField=position;
    #endif
  `);
  s.fragmentShader='uniform sampler2D noiseTex; varying vec3 posField;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 u=(posField.xz+vec2(.45,.73)*posField.y)*.00390625;
   float grit=(texture2D(noiseTex,u*69.).r-.5)*.45+(texture2D(noiseTex,u*11.).r-.5)*.32+(texture2D(noiseTex,u*1.8).r-.5)*.5+(texture2D(noiseTex,u*.38).r-.5)*.75;
   diffuseColor.rgb*=max(.23,1.+grit*${scale.toFixed(2)});
  `);
  if(basalt)s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec2 fault=(posField.xz+vec2(.1,.24)*posField.y)*.00031;
    float valley=texture2D(noiseTex,fault).r+.28*texture2D(noiseTex,4.*fault).r+.075*texture2D(noiseTex,17.*fault).r;
    float lava=(1.-smoothstep(.012,.044,abs(valley-.69)))*smoothstep(47.,69.,length(posField.xz));
    totalEmissiveRadiance+=vec3(4.,.49,.031)*lava;
  `);
 };
 return m;
}
function landscape(scene,P,world,rand,noise,far=false) {
 const geom=new T.BufferGeometry(), vertex=[],rgb=[],idx=[];
 function strip(N,D,generate){
  const offset=vertex.length/3;
  for(let j=0;j<=D;j++)for(let i=0;i<=N;i++){
   let [x,y,z,c]=generate((i%N)*TAU/N,j/D,i%N,j);
   if(i===N){
    const start=3*(offset+(N+1)*j);
    vertex.push(vertex[start],vertex[start+1],vertex[start+2]);rgb.push(rgb[start],rgb[start+1],rgb[start+2]);
   }else{
    vertex.push(x,y,z);rgb.push(c.r,c.g,c.b);
   }
   if(j<D&&i<N){
    const a=offset+i+(N+1)*j,b=a+N+1;
    idx.push(a,b,a+1,b,b+1,a+1);
   }
  }
 }
 const soil=color(P[7]),rock=color(P[8]),peak=color(P[9]);
 if(!far)strip(128,12,(a,t,i,j)=>{
  const r=55*t+max(0,j-10)*rand(),x=r*sin(a),z=r*cos(a);
  const c=soil.clone().multiplyScalar(.85+rand()*.27+.15*sin(x*.45)+.08*cos(z*.47));
  return [x,0,z,c];
 });
 // Sloping island apron starts outside the collision boundary.
 const floorEnd=idx.length
 if(!far)strip(128,9,(a,t,i,j)=>{
   let r=54+t*(11+2*sin(7*a)+3*cos(9*a));
   let y=-4*t+(j===0?-.07:rand()*min(t*5,1)*2.3);
   return [r*sin(a),y,r*cos(a),rock.clone().lerp(soil,1-t).multiplyScalar(.65+rand()*.55)];
 });
 // Ridgelines are continuous periodic functions, leaving a low fjord between opposing peaks.
 for(let k=far?2:0;k<3;k++){
   const phase=rand()*TAU;
   const base=far?2650:[79,146,268][k],height=far?1170:[43,83,147][k];
   function ridge(a) {
    return .57+.19*sin(8*a+phase)+.16*cos(15*a-phase)+.094*sin(29*a+3*phase)+.065*cos(56*a)+.032*sin(121*a);
   }
   strip(416,18,(a,t,i,j)=>{
    let a1=a+.026*sin(a*12.+t*6.+phase);
    const gap=clamp(.36+.51*cos(3*a+phase)+.20*sin(a*6));
    let high=height*(.43+.96*gap)*pow(max(0,ridge(a1)),1.2);
    if(k===0)high*=clamp((abs(sin(a))-.24)*3.7);
    if(k===1)high*=.68;
    const r=base*(1.+.47*t+.047*sin(7*a)+.053*cos(10*a+phase)+.014*rand());
    const edge=.72+.12*sin(a*7.);
    let profile=t<edge?pow(t/edge,1.25):1.-(t-edge)*2.31;
    if(world===1)profile=min(1.,floor(profile*8.)/7.+t*.1);
    if(world===2)profile=pow(max(profile,0),1.65);
    let h=(far?-92.:-4.)+high*profile+(rand()-.5)*(.023*height+high*.082);
    if(world===1)h=3*floor(h/3.)+rand()*.6;
    const snowLine=world===2?.12:world===0?.33:.62;
    let c=rock.clone().lerp(peak,clamp((h/height-snowLine+.048*cos(26.*a)+.064*rand())*12.));
    if(world===0&&k===0)c.lerp(soil,clamp(1-h/7.));
    if(world===1)c.multiplyScalar(.87+.19*cos(h*1.1));
    return [r*sin(a),h,r*cos(a),c.multiplyScalar(.83+rand()*.32)];
   });
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(vertex,3));
 geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 geom.setIndex(idx);geom.computeVertexNormals();
 if(!far)geom.addGroup(0,floorEnd,0)
 geom.addGroup(far?0:floorEnd,idx.length-(far?0:floorEnd),far?0:1)
 const cliffs=enrich(textured(noise,.62,{side:T.DoubleSide},world===4),{surface:'rock',space:'world',scale:far?.012:.055,far:true})
 const land=new T.Mesh(geom,far?[cliffs]:[enrich(textured(noise,.6,{side:T.DoubleSide},world===4),{surface:'ground',space:'world',scale:.34,bump:1.1,wet:.7}),cliffs]);
 land.receiveShadow=true;scene.add(land);
}

function factory(scene,noise){
 const box=new T.BoxGeometry(1,1,1);
 const hex=new T.CylinderGeometry(1,1,1,8);
 const tube=new T.CylinderGeometry(1,1,1,16);
 const rock=new T.DodecahedronGeometry(1,0);
 const cone=new T.ConeGeometry(1,1,7);
 const pyramid=new T.CylinderGeometry(.34,1,1,6);
 const round=new T.SphereGeometry(1,12,7);
 let site=-1
 const sections=[]
 const groups=new Map(),matrix=new T.Matrix4(),q=new T.Quaternion(),p=new T.Vector3(),s=new T.Vector3(),e=new T.Euler();
 // Lit, self-lit, and unshadowed scenery use separate instance buffers.
 function part(shape,x,y,z,w,h,d,tint,ry=0,rx=0,rz=0,kind='hull'){
  const key=shape.id+kind;
  if(!groups.has(key))groups.set(key,{shape,kind,instances:[]});
  matrix.compose(p.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz,'YXZ')),s.set(w,h,d));
  groups.get(key).instances.push([matrix.clone(),color(tint),site]);
 }
 function finish(){
  const mats={hull:enrich(textured(noise,.19,{metalness:.23,roughness:.49,vertexColors:false}),{surface:'hull',space:'world',scale:.3,wear:.4,wet:.6}),stone:enrich(textured(noise,.5,{vertexColors:false}),{surface:'rock',space:'world',scale:.45,bump:1.2,wet:.5}),light:new T.MeshBasicMaterial({color:color(0xffffff).multiplyScalar(2.25)}),far:new T.MeshLambertMaterial(),decal:new T.MeshStandardMaterial({roughness:.81})};
  for(const {shape,kind,instances} of groups.values()){
   const batch=new T.InstancedMesh(shape,mats[kind],instances.length);
   instances.forEach(([matrix,c,id],i)=>{
    batch.setMatrixAt(i,matrix);batch.setColorAt(i,c)
    if(id>=0)(sections[id]??=[]).push({batch,i,matrix})
   })
   batch.castShadow=kind==='hull'||kind==='stone';
   batch.receiveShadow=kind!=='far'&&kind!=='light';
   scene.add(batch);
  }
 }
 const last=[]
 function collapse(id,f,base){
  if(last[id]===f)return
  last[id]=f
  const crush=new T.Matrix4().makeScale(1,1-f*.94,1)
  crush.elements[13]=base*.94*f
  for(const {batch,i,matrix:original} of sections[id]||[]){
   batch.setMatrixAt(i,matrix.multiplyMatrices(crush,original));batch.instanceMatrix.needsUpdate=true
  }
 }
 return {part,box,hex,tube,cone,pyramid,rock,round,finish,select:id=>site=id,collapse};
}

const dark=0x222b37,metal=0x65717f,white=0xc9d4d6,orange=0xf85a21,mint=0x55e7ff;
function landingPad(scene,P,noise,F){
 const {part,box,tube}=F;
 // Recessed runway with separate concrete panels and worn painted markings.
 const pad=new T.CircleGeometry(9.4,96);
 pad.rotateX(-Math.PI/2);pad.translate(0,.013,4);
 const deck=new T.Mesh(pad,enrich(textured(noise,.5,{color:0x596472,metalness:.15,vertexColors:false}),{surface:'deck',space:'world',scale:.3,wear:.3,wet:1}));
 deck.receiveShadow=true;scene.add(deck);
 const annulus=(a,b,y,c,arc=TAU,start=0)=>{
  const g=new T.RingGeometry(a,b,96,1,start,arc);
  g.rotateX(-Math.PI/2);g.translate(0,y,4);
  const band=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:.25}));
  band.receiveShadow=true;scene.add(band);
 };
 annulus(9.1,9.52,.017,dark);annulus(7.6,7.88,.018,0xc9c7b6);
 annulus(8.86,9.04,.019,orange);annulus(5.69,5.78,.018,white);annulus(6.97,7.04,.018,dark);
 const mark=(x,z,w,d,col,rot=0,y=.025)=>part(box,x,y,z,w,.006,d,col,rot,0,0,'decal');
 for(let i=0;i<24;i++){
  let a=i*TAU/24;
  const radial=(r,y,w,d,c,kind='decal')=>part(box,r*sin(a),y,4+r*cos(a),w,.014,d,c,a,0,0,kind);
  radial(7.52,.031,.032,3.6,dark);
  radial(8.32,.032,.68,.14,dark);
  radial(8.32,.04,.48,.095,i%3===0?0xffad52:mint,'light');
  if(i%3===0)radial(6.33,.034,.79,.42,orange);
  if(i%6===3){
   let x=9.47*sin(a),z=4+9.47*cos(a);
   part(tube,x,.125,z,.22,.25,.22,dark);
   part(tube,x,.275,z,.14,.13,.14,mint,0,0,0,'light');
  }
 }
 for(let i=-3;i<=3;i++){
  let l=2*Math.sqrt(5.6**2-(i*1.69)**2);
  mark(i*1.69,4,.029,l,0x36444e);
  mark(0,4+i*1.69,l,.029,0x36444e);
 }
 for(let side of [-1,1]){
  mark(2.96*side,4,.12,9,white,0,.032);
  for(let j=0;j<18;j++)mark(3.33*side,8.25-j*.5,.32,.17,orange,side*.48,.032);
  for(let z of [-2,9.43,10.18])mark(.38*side,z,.88,.19,white,-side*.46,.042);
 }
 for(let j=0;j<9;j++){
  const z=-6.76-j*2.08;
  mark(0,z,3.4,2.02,0x565c60,0,.016);
  for(let side of [-1,1]){
    mark(1.48*side,z,.063,1.9,white);
    mark(1.28*side,z-.78,.26,.12,orange);
  }
 }
}

// Hexagonal pressurized habitat stacks with glazed decks, floodlights, external structural ribs and aerials.
function outpost(scene,F,world,obstacles,rand){
 const {part,box,hex,pyramid,tube,round,cone}=F;
 const accent=world===5?0xf5b843:world===2?0x3373a1:orange;
 const shell=world===5?0xb99045:white;
 const sweeping=[];let id=0;
 function lab(x,z,r,levels,antenna=0){
  const height=levels*3.25+.75;
  F.select(id);obstacles.push({x,z,r:r+.18,h:height,site:id++});
  const drum=(y,w,h,c,mode='hull')=>part(hex,x,y,z,w,h,w,c,Math.PI/8,0,0,mode);
  drum(.35,r,.70,dark);
  drum(height-.15,r,.32,shell);
  drum(height+.095,r*.83,.19,metal);
  drum(height+.37,r*.51,.41,dark);
  for(let level=0;level<levels;level++){
   const y=.64+level*3.25;
   drum(y+.68,r,1.36,shell);
   drum(y+1.96,r*.95,1.2,0x152a3a);
   drum(y+2.76,r,.42,shell);
   drum(y+3.06,r*.985,.21,dark);
   drum(y+3.19,r,.19,accent);
   for(let k=0;k<8;k++){
    const a=k*TAU/8;
    const face=(off,elev,radius,w,h,d,c,mode='hull')=>part(box,x+sin(a)*radius+cos(a)*off,y+elev,z+cos(a)*radius-sin(a)*off,w,h,d,c,a,0,0,mode);
    for(let j=-2;j<=2;j++){
     face(j*r*.126,2.28,r*.881,r*.11,rand()<.48?.29:.53,.04,rand()<.72?0x54c8e0:0x194158,'light');
     if(j%2===0)face(j*r*.126,1.82,r*.89,.033,.94,.11,metal);
    }
    face(0,.69,r*.927,.58*r,.79,.06,metal);
    face(0,.70,r*.94,.54*r,.71,.065,shell);
    face(.22*r,.7,r*.954,.062*r,.71,.087,accent);
    face(-.34*r,1.46,r*.92,.21,3.2,.26,dark);
    face(-.34*r,1.62,r*.97,.16,2.32,.105,metal);
    face(-.34*r,2.07,r*.99,.046,1.17,.074,mint,'light');
    if(k%3===0&&level===0){
     face(0,.48,r*.975,1.63,2.17,.22,dark);
     for(let s of [-1,1])face(s*.345,.42,r*.998,.64,1.96,.14,metal);
     face(0,1.49,r*1.027,1.22,.14,.12,0xffc37e,'light');
    }
   }
  }
  for(let i=0;i<3;i++){
   const X=x-r*.44+i*.67,Z=z-.42;
   part(tube,X,height+.58,Z,.275,.82,.275,metal);
   part(tube,X,height+.98,Z,.292,.2,.292,dark);
  }
  if(antenna>0){
   const bx=x+.3*r,bz=z+.14*r,base=height+.23;
   part(pyramid,bx,base+1.3,bz,.69,2.6,.69,metal);
   part(tube,bx,base+antenna*.5,bz,.074,antenna,.074,metal);
   for(let j=0;j<3;j++){
    const y=base+2.5+1.02*j;
    part(box,bx,y,bz,1.63-j*.36,.13,.16,shell);
    for(let s of [-1,1])part(box,bx+(.71-j*.18)*s,y+.28,bz,.095,.68,.13,metal);
   }
   part(round,bx,base+antenna,bz,.123,.12,.123,0xff3518,0,0,0,'light');
   const station=new T.Group();
   station.position.set(x-.24*r,height+1.47,z+.04*r);
   const panel=new T.Mesh(new T.SphereGeometry(1.1,12,6,0,TAU,0,1.22),new T.MeshStandardMaterial({color:shell,side:T.DoubleSide}));
   panel.rotation.x=-1.04;panel.scale.y=.55;station.add(panel);
   const rod=new T.Mesh(new T.CylinderGeometry(.049,.049,1.7),new T.MeshStandardMaterial({color:metal}));
   rod.rotation.x=-1.04;station.add(rod);
   station.userData.site=id-1;sweeping.push(station);scene.add(station);
  }
 }
 // Offset structures to ensure the approach down the central axis is always clear.
 lab(-21,-8,5.1,2,8.4);lab(24,-8.5,5.2,1,5.9);
 lab(-27,13,5.3,1);lab(17,29,4.4,2,7.7);
 lab(20,-34,4.2,2);lab(-13,-39,3.8,1);
 // Launch gantry and illuminated trusses.
 function gantry(x,z,h){
   F.select(id);obstacles.push({x,z,r:2.7,h,site:id++});
   part(hex,x,.51,z,2.7,1.03,2.7,metal);
   part(box,x,h*.5,z,1.77,h,1.72,dark);
   part(box,x,h*.51,z,1.5,h*.9,1.95,shell);
   for(let s of [-1,1]){
    part(box,x+1.18*s,h*.5,z,.22,h,2.05,metal);
    part(box,x+s*.84,h*.55,z+1.04,.099,h*.83,.073,mint,0,0,0,'light');
    part(tube,x+s*1.12,h+1.45,z,.07,3.1,.07,metal);
    part(round,x+s*1.12,h+3.1,z,.102,.11,.102,0xff4923,0,0,0,'light');
   }
   for(let j=0;j<6;j++){
    const y=1+j*h*.16;
    part(box,x,y,z,2.72,.28,2.5,accent);
    for(let k=0;k<8;k++)part(box,x+.12,y+.48+k*.16,z+1.01,.92,.075,.08,dark);
   }
   for(let i=0;i<3;i++){
    const y=h-(i+1)*2.5;
    part(box,x+2.44,y,z,4.7,.35,.62,metal);
    part(box,x+2.3,y-.81,z,3.4,.26,.64,accent,0,0,.48);
    part(box,x+4.54,y-.14,z,.5,.59,.81,shell);
    part(box,x+4.54,y-.22,z+.42,.31,.17,.08,0xffba68,0,0,0,'light');
   }
 }
 gantry(-21,-34,24);gantry(34,11,19);F.select(-1);
 // Armoured field containers in varied low and stacked cover configurations.
 function crate(x,z,stack,rot){
   obstacles.push({x,z,r:1.25,h:1.36*stack});
   for(let i=0;i<stack;i++){
    const cy=.68+1.36*i,c=i?metal:rand()>.5?accent:0x667885;
    const panel=(dx,dy,dz,w,h,d,o,kind='hull')=>part(box,x+cos(rot)*dx+sin(rot)*dz,cy+dy,z-sin(rot)*dx+cos(rot)*dz,w,h,d,o,rot,0,0,kind);
    panel(0,0,0,2,1.23,1.49,c);
    for(let s of [-1,1]){
     panel(0,0,.753*s,1.61,.81,.06,dark);
     panel(.14,0,.785*s,1.19,.59,.06,c);
     panel(-.58,.04,.797*s,.18,.18,.082,mint,'light');
     panel(0,s*.574,0,2.04,.135,1.54,dark);
     panel(.91*s,0,0,.17,1.33,1.61,metal);
     panel(.61*s,0,0,.092,1.356,1.63,dark);
     panel(.13*s,.645,0,.085,.045,1.04,white);
    }
   }
 }
 for(const [x,z,n] of [[-9.1,-7,1],[-9.5,-9.8,2],[8.6,-11,1],[10.8,-10,2],[5.2,-18,1],[-5.4,-26,2],[-7.6,-27,1],[13,-21,2],[-15,5,1],[11.8,15,2],[-8,22,1],[26,6,1],[-22,26,2]]){
  crate(x,z,n,rand()*.42-.21);
 }
 return sweeping;
}

function ecology(F,P,world,rand,obstacles,pines=null){
 const {part,box,hex,cone,rock,tube,round,pyramid}=F;
 // Each planet has its own skyline, geology and vegetation density.
 for(let i=0;i<[153,26,80,46,58,60][world];i++){
  let a=TAU*rand(),r=world===0?52+rand()*9:60+rand()*34;
  let x=r*sin(a),z=r*cos(a);
  if(z<0&&abs(sin(a))<.32)continue;
  let h=(.2+rand()**2)*[10,35,33,22,32,54][world];
  if(world===0&&pines){pines.push({x,y:-.4,z,h:h*1.05});rand();rand()}
  else if(world===0){
   part(cone,x,h*.35,z,h*.046,h*.82,h*.046,0x423830,a,0,0,'far');
   const c=color(0x23554c).multiplyScalar(.42+.64*rand());
   for(let j=0;j<4;j++){
    const w=h*(.18-j*.029);
    part(cone,x,h*(.28+j*.166),z,w,h*.44,w,c,a+j*.92,0,0,'far');
   }
  }else if(world===1){
   const w=4.8+rand()*5;
   for(let j=0;j<5;j++)part(hex,x,-2+h*(.1+j*.2),z,w*(1.3-j*.09),h*.21,w,color(P[8]).multiplyScalar(1.+rand()*.7),a,0,0,'far');
   part(hex,x,h-2,z,w,.79,w,P[9],a,0,0,'far');
  }else if(world===2){
   part(pyramid,x,h*.32,z,3.7,h,3.7,color(P[8]).lerp(color(P[9]),rand()),a,.41*rand(),.39*rand(),'far');
  }else if(world===3){
   part(pyramid,x,h*.37,z,h*.12,h,h*.13,0x423153,a,0,0,'far');
   part(round,x,h*.78,z,h*.36,h*.063,h*.36,0x57ffe3,a,0,0,'light');
   part(round,x,h*.82,z,h*.39,h*.13,h*.39,0x7f4193,a,0,0,'far');
   for(let n=0;n<9;n++){
    const b=n*TAU/9;
    part(round,x+h*.3*sin(b),h*.87,z+h*.3*cos(b),.16,.22,.16,mint,b,0,0,'light');
   }
  }else if(world===4){
   part(hex,x,h*.33,z,3,h,3,0x231b27,a,.18,0,'far');
   part(hex,x,h*.57,z,3.1,.32,3.1,0xff420b,a,.18,0,'light');
  }else{
   let w=2.+2.*rand();
   part(hex,x,h*.37,z,w,h,w,0x6d583d,a,0,0,'far');
   part(cone,x,h*.96,z,w,h*.24,w,P[9],a,0,0,'far');
   part(hex,x,h*.85,z,w*1.02,.3,w*1.02,0xffce74,a,0,0,'light');
   for(let k=0;k<5;k++){
    let b=TAU*k/5;
    part(box,x+w*sin(b),h*.49,z+w*cos(b),.11,h*.62,.12,0xffd87d,b,0,0,'light');
   }
  }
 }
 for(let j=0;j<52;j++){
  let a=rand()*TAU,r=34+rand()*19,x=r*sin(a),z=r*cos(a),w=.9+2.35*rand(),h=w*(.37+rand());
  if(obstacles.some(o=>Math.hypot(o.x-x,o.z-z)<w+o.r+.5))continue;
  if(abs(x)<4.3||abs(x)<28+w&&z>-31-w&&z<0)continue;
  part(rock,x,.08,z,w,h,w,color(P[8]).multiplyScalar(.85+rand()*.64),a,0,.22,'stone');
  obstacles.push({x,z,r:w*.9,h:h*.88});
  if(world===4)part(rock,x,.12,z,w*1.34,.12,w*.85,0xff560a,a,0,0,'light');
 }
 // Fine-scale ground scatter with clear lanes around all interactive fixtures.
 for(let i=0;i<570;i++){
  let a=rand()*TAU,r=10.35+43*rand(),x=sin(a)*r,z=cos(a)*r;
  if(Math.hypot(x,z-4)<10||Math.hypot(x-10,z-7)<3.8||abs(x)<3&&z<0)continue;
  const w=.035+.19*rand();
  part(rock,x,0,z,w,.64*w,w*.82,color(P[8]).multiplyScalar(.63+rand()),a,.35,.41,'stone');
  if(!pines&&(world===0||world===3||world===2)){
   const c=world===0?color(rand()<.75?0x889955:0xcb9a57):color(world===2?0xc3ecff:0xb267b6);
   for(let k=0;k<3;k++)part(cone,x+rand()*.49,w*.72,z+rand()*.44,w*.38,w*(1.2+rand()*.89),.042,c,a+k,.35,.24,'far');
   if(world===3&&rand()<.23)part(round,x,w*1.6,z,w*.45,.063,w*.48,0x42ffe2,0,0,0,'light');
  }
 }
}

// Small coastal gliders bank around the fjord. Articulate each wing independently
// of the flock's path so the motion still reads clearly against the bright sky.
function gliders(scene,rand){
 const birds=Array.from({length:11},(_,i)=>({
   phase:rand()*TAU,size:.56+rand()*.47,lag:i*1.51,offset:(i%2?1:-1)*i*1.3,alt:rand()*3.6,
 }));
 const geom=new T.BufferGeometry();
 const pos=new T.BufferAttribute(new Float32Array(birds.length*12*3),3).setUsage(T.DynamicDrawUsage);
 geom.setAttribute('position',pos);
 const flock=new T.Mesh(geom,new T.MeshBasicMaterial({color:0x172134,side:T.DoubleSide}));
 flock.frustumCulled=false;
 scene.add(flock);
 const write=(t)=>{
   let j=0;
   for(const {phase,size,lag,offset,alt} of birds){
    const angle=t*.091-.21-lag*.018,r=67+offset;
    const x=sin(angle)*r,z=-cos(angle)*r,y=16+alt+sin(t*.81+phase)*.65+3.*sin(angle*4.);
    const flap=sin(t*6.2+phase)*.61*max(0,sin(t*1.2+phase))+.24;
    const point=(a,b,h)=>pos.setXYZ(j++,x+size*(a*cos(angle)-b*sin(angle)),y+h*size,z+size*(a*sin(angle)+b*cos(angle)));
    for(const side of [-1,1]){
      point(.27,0,0);point(-.5,0,-.04);point(.12,side*.52,flap*.64);
      point(.12,side*.52,flap*.64);point(-.31,0,-.024);point(-.29,side*1.17,flap-.11);
    }
   }
   pos.needsUpdate=true;
 };
 write(0);
 return write;
}

function dust(scene,P,world,rand){
 const arr=new Float32Array((world===2?820:350)*3);
 const spread=48;
 for(let i=0;i<arr.length;i+=3){
  arr[i]=(rand()-.5)*2*spread;
  arr[i+1]=rand()*22;
  arr[i+2]=(rand()-.5)*2*spread;
 }
 const g=new T.BufferGeometry(),attr=new T.BufferAttribute(arr,3);
 g.setAttribute('position',attr.setUsage(T.DynamicDrawUsage));
 const cloud=new T.Points(g,new T.PointsMaterial({color:P[11],transparent:true,opacity:world===0?.52:.79,depthWrite:false,size:world===2?.112:.072,blending:T.AdditiveBlending}));
 scene.add(cloud);
 const dx=[.61,2.12,1.41,.37,.83,1.13][world],dy=[-.28,-.11,-1.82,.47,1.2,-.36][world];
 return (t,dt)=>{
  for(let i=0;i<arr.length;i+=3){
   arr[i]+=dt*(dx+.21*sin(i+t));
   arr[i+1]+=dy*dt*(1+.28*sin(.63*t+i));
   if(arr[i]>spread)arr[i]-=spread*2;
   if(arr[i+1]>22)arr[i+1]-=22;
   if(arr[i+1]<0)arr[i+1]+=22;
  }
  attr.needsUpdate=true;
 };
}

export function surface(scene,world=0,air=false,quality=2){
 const P=palettes[world],rand=seedRand(141627+world*9721),noise=noiseMap(rand);
 const obstacles=[];
 const sunDirection=new T.Vector3(-.72+.19*sin(3.*world),.27+.08*sin(world),-1).normalize();
 const light=new T.DirectionalLight(P[4],world===4?3.4:4.2);
 light.position.copy(sunDirection).multiplyScalar(98);
 light.castShadow=!air;light.shadow.mapSize.set(2048,2048);
 Object.assign(light.shadow.camera,{left:-48,right:48,bottom:-48,top:48,near:1,far:190});
 light.shadow.camera.updateProjectionMatrix();
 light.shadow.normalBias=.026;light.shadow.bias=-.00022;light.shadow.radius=2;
 const fill=new T.HemisphereLight([0xbcdcff,0xffdeb1,0xbddeff,0xc4b5ff,0xc5bbd8,0xe9edff][world],P[7],world===4?1.31:1.94);
 const bounce=new T.DirectionalLight(world===4?0xf28261:0xd2e1ff,.64);
 bounce.position.set(6,5,5);
 scene.add(light,fill,bounce);
 scene.fog=new T.FogExp2(P[6],air?.00061:world===4?.0058:.0041);
 const time=skyAndSea(scene,P,world,noise,sunDirection,air);
 if(!air)landscape(scene,P,world,rand,noise);
 const F=factory(scene,noise),pines=air||quality<1?null:[];
 landingPad(scene,P,noise,F);
 const sweep=outpost(scene,F,world,obstacles,rand);
 if(air){flightTerrain(scene,world,P,noise,F,rand);cloudBanks(scene,world,P,noise,time,rand)}else ecology(F,P,world,rand,obstacles,pines);
 const grow=seedRand(5501+world*771)
 const forest=pines?.length?conifers({rand:grow,points:pines,quality}):null
 const field=pines?meadow({world,rand:grow,radius:53,quality,blocked:(x,z)=>Math.hypot(x,z-4)<10.2||abs(x)<19.4&&z>-36&&z<-2.6||Math.hypot(x-10,z-7)<3.8||obstacles.some(o=>Math.hypot(o.x-x,o.z-z)<o.r*.86)}):null
 if(forest)scene.add(forest.group)
 if(field)scene.add(field.group)
 let night=0
 if(air)for(const a of sites(world).slice(8)){
  F.select(a.index)
  const {x,z,base,r,h}=a
  F.part(F.hex,x,base+h*.42,z,r,h*1.05,r,dark)
  for(let i=0;i<5;i++){
   F.part(F.hex,x,base+h*(.18*i+.12),z,r*1.035,3,r*1.035,metal)
   F.part(F.hex,x,base+h*(.18*i+.17),z,r*1.04,.59,r*1.04,0xff481b,0,0,0,'light')
  }
  F.part(F.tube,x,base+h*.93,z,r*.74,4,r*.74,orange)
  F.part(F.round,x,base+h,z,4,5,4,0xff4c28,0,0,0,'light')
  for(let k=0;k<6;k++){
   const X=x+r*cos(k*TAU/6),Z=z+r*sin(k*TAU/6)
   F.part(F.tube,X,base+h*.47,Z,1.3,h*1.03,1.3,white)
   F.part(F.tube,X,base+h,Z,.81,3,.81,0xff4822,0,0,0,'light')
  }
  F.select(-1)
 }
 F.finish();
 const wind=dust(scene,P,world,rand);
 const flock=world===0?gliders(scene,rand):null;
 // Release the shared generated texture along with the scene's geometry.
 scene.children.find(o=>o.material?.uniforms?.noiseTex?.value===noise)?.material.addEventListener('dispose',()=>noise.dispose());
 return {
  obstacles,
  night:()=>night,
  twilight(n,f){
   time.night.value=n;time.flicker.value=f;night=n
   light.intensity=(world===4?3.4:4.2)*(1-.88*n)+2*f;fill.intensity=1.94-.99*n+f
   bounce.intensity=.65;scene.fog.color.set(P[6]).lerp(new T.Color(0x12213d),n)
   scene.fog.density=air?.00074:.004+n*.003
  },
  damage(s){
   const hp=s.integrity[s.world]
   for(let a of sites(s.world)){
    const fall=hp[a.index]<=0?s.events.find(e=>e.site===a.index):null
    const f=hp[a.index]>0?0:fall?min(1,(s.time-fall.at)**2*1.7):1
    F.collapse(a.index,f,a.base)
   }
   for(const dish of sweep)dish.visible=hp[dish.userData.site]>0
  },
  update(t,dt=.016,cam){
   time.value=t;weather.time.value=t
   forest?.update(t);if(field&&cam)field.update(t,cam.position,night,.6+night)
   wind(t,dt);
   flock?.(t);
   sweep.forEach((dish,i)=>{dish.rotation.y=.95*sin(t*.39+i*1.47)+i;});
  }
 };
}

// A 6.4 km landscape surrounds the station. The flight computer reads the same height field.
function flightTerrain(scene,world,P,noise,F,rand){
 const N=320,spacing=20,geom=new T.PlaneGeometry(N*spacing,N*spacing,N,N)
 geom.rotateX(-Math.PI/2)
 const pos=geom.attributes.position,clr=new T.BufferAttribute(new Float32Array(3*pos.count),3)
 const soil=color(P[7]),rock=color(P[8]),snow=color(P[9]),sand=color([0xd4ab80,0xdda45a,0x80b9dc,0xd8a3af,0x70331e,0xceb180][world])
 const ore=color([0x74934d,0xb25c36,0x80c2d9,0x684097,0x3e2925,0x938340][world]), c=color(0)
 for(let j=0;j<pos.count;j++){
  const x=pos.getX(j),z=pos.getZ(j),y=altitude(x,z,world)
  pos.setY(j,y)
  let grad=Math.hypot(altitude(x+7,z,world)-y,altitude(x,z+7,world)-y)/7
  const f=.48+.28*sin(x*.024+cos(z*.042))+.2*sin(.021*z+.017*x)
  c.copy(soil).lerp(ore,f).lerp(rock,clamp((grad-.45)*.74))
  if(world!==4)c.lerp(snow,clamp((y-135+35*sin(.005*x+.013*z)+rand()*19)/62))
  if(Math.hypot(x,z)>100)c.lerp(sand,clamp((4-y)*.26))
  c.multiplyScalar((.83+rand()*.26)*(.95+.06*sin(.23*y)))
  clr.setXYZ(j,c.r,c.g,c.b)
 }
 geom.setAttribute('color',clr);geom.computeVertexNormals()
 const land=new T.Mesh(geom,enrich(textured(noise,.7,{side:T.DoubleSide},world===4),{surface:'rock',space:'world',scale:.03,far:true}))
 scene.add(land)
 const {part,cone,box,hex,pyramid,rock:stone}=F
 // Group vegetation into groves to give speed and scale at low altitude.
 const tint=[0x234f39,0x9e432b,0xb4ebff,0x42fcda,0x3b343b,0xf2b647][world]
 for(let j=0;j<460;j++){
  let a=rand()*TAU,d=150+2150*rand(),x=d*sin(a),z=d*cos(a)
  for(let k=0;k<13;k++){
   let X=x+(rand()-.5)*110,Z=z+(rand()-.5)*110,y=altitude(X,Z,world)
   if(y<.45||y>162||Math.hypot(X,Z)<103||abs(y-altitude(X+2,Z,world))>2.2)continue
   const w=1.5+rand()*4.2,h=w*(world===1||world===4?1.25:2.6)
   part(world===0?cone:world===2?pyramid:world===1||world===4?stone:hex,X,y+.27*h,Z,w,h*1.4,w,color(tint).multiplyScalar(.45+rand()*.8),a,.08,0,'far')
   if(world===0){
    part(cone,X,y+.61*h,Z,w*.79,h*.97,w*.79,color(tint).multiplyScalar(.64+rand()*.59),a+.3,.04,0,'far')
    part(cone,X,y+.99*h,Z,w*.51,h*.73,w*.51,color(tint).multiplyScalar(1.04+rand()*.5),a-.14,.06,0,'far')
   }
   if(world===3)part(cone,X,y+h*.9,Z,w*1.7,h*.45,w*1.7,0x90357d,a,0,0,'far')
   if(world===5)part(hex,X,y+h*.67,Z,w*1.05,.68,w*1.05,0xffaf62,0,0,0,'light')
  }
 }
 // Remote comms facilities with illuminated landing strips.
 for(let j=0;j<42;j++){
  const a=rand()*TAU,r=300+rand()*1700,x=r*sin(a),z=r*cos(a),y=altitude(x,z,world)
  if(y<2||abs(y-altitude(x+14,z,world))>12)continue
  part(hex,x,y,z,25,10,25,metal,a,0,0,'far')
  part(hex,x,y+5,z,24,.7,24,0xacc9cb,a,0,0,'far')
  for(let k=0;k<4;k++){
   const X=x+11*sin(a+k*1.57),Z=z+11*cos(a+k*1.57),h=7+rand()*9
   part(box,X,y+5+h*.5,Z,9,h,9,white,a,0,0,'far')
   part(box,X,y+4+h,Z,9.4,1.6,9.4,dark,a,0,0,'far')
   part(box,X,y+5+h,Z,9.4,.42,9.4,mint,a,0,0,'light')
  }
 }
 landscape(scene,P,world,rand,noise,true)
}

// Soft, wind-driven fog banks stay in world space so a passing ridge can occlude them.
function cloudBanks(scene,world,P,noise,time,rand){
 const geometry=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 const instances=145,field=new Float32Array(instances*4)
 for(let i=0;i<instances;i++){
  let a=rand()*TAU,r=450+rand()*2360
  field.set([r*sin(a),i%3===0?275+rand()*129:80+rand()*110,r*cos(a),180+rand()*580],4*i)
 }
 geometry.instanceCount=instances
 geometry.setAttribute('zone',new T.InstancedBufferAttribute(field,4))
 const mist=new T.Mesh(geometry,new T.ShaderMaterial({
  uniforms:{noiseTex:{value:noise},t:time,haze:{value:color(P[6])},warm:{value:color(P[3])}},
  transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec4 zone;
   uniform float t;
   varying vec2 v;
   varying float fade;
   varying float offset;
   void main(){
    v=uv;offset=zone.x*.013;
    vec3 loc=zone.xyz+vec3(64.*sin(offset+t*.04),0.,0.);
    vec4 pt=modelViewMatrix*vec4(loc,1.);
    fade=smoothstep(100.,430.,-pt.z)*(1.-smoothstep(1200.,2400.,-pt.z));
    pt.xy+=position.xy*vec2(1.,.16)*zone.w;
    gl_Position=projectionMatrix*pt;
   }`,
  fragmentShader:`
   uniform sampler2D noiseTex;
   uniform float t;
   uniform vec3 haze,warm;
   varying vec2 v;
   varying float fade;
   varying float offset;
   void main(){
    vec2 uv=(v*vec2(13.,3.)+vec2(t*.064,0.)+offset)/256.;
    float n=.57*texture2D(noiseTex,uv).r+.3*texture2D(noiseTex,uv*2.52).r+.13*texture2D(noiseTex,uv*7.).r;
    float d=length(v*2.-1.);
    float m=smoothstep(.0,.52,n*.85+.22-d*.71);
    gl_FragColor=vec4(mix(haze,warm,v.y*.63)+.12,fade*m*.46*(1.-smoothstep(.7,1.,d)));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 }))
 mist.frustumCulled=false;scene.add(mist)
}
