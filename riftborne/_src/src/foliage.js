import * as T from 'three';

// Riftborne ground flora. Metres, +Y up. No textures, alpha sorting, or CPU animation.
const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const profiles = [
  {root:0x274435, tip:0x9ab26a, h:.65, w:1.0, bend:.20},
  {root:0x645035, tip:0xc4ae72, h:.47, w:.65, bend:.25},
  {root:0x4a737e, tip:0xc7e5df, h:.43, w:.85, bend:.16},
  {root:0x33345d, tip:0x7fc1bf, h:.91, w:2.6, bend:.32},
  {root:0x211d25, tip:0x5e4542, h:.68, w:.60, bend:.10},
  {root:0x6b6535, tip:0xd7b759, h:1.18, w:.76, bend:.24}
];

// Local construction helper: all triangles carry smooth, deliberately plump leaf normals.
function builder() {
  const p=[], n=[], u=[], glow=[], c=[];
  function vertex(v, normal, uv, emission=0, color=0xffffff) {
    p.push(...v);n.push(...normal);u.push(...uv);glow.push(emission);
    const col = new T.Color(color);c.push(col.r,col.g,col.b);
  }
  function tri(a,b,d,normal=[0,1,0],emission=0,color=0xffffff) {
    for(const v of [a,b,d])vertex(v,normal,[v[0]*8+.5,v[1]],emission,color);
  }
  function quad(a,b,d,e,normal=[0,1,0],emission=0,color=0xffffff) {
    tri(a,b,d,normal,emission,color);tri(a,d,e,normal,emission,color);
  }
  function tube(a,b,r1,r2,color=0xffffff,sides=5,emission=0) {
    const axis=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize();
    const side=new T.Vector3(Math.abs(axis.y)>.9?1:0,Math.abs(axis.y)>.9?0:1,0).cross(axis).normalize();
    const other=new T.Vector3().crossVectors(axis,side);
    for(let j=0;j<sides;j++){
      const ring=(v,r,k)=>{
        const angle=TAU*k/sides;
        return [v[0]+r*(side.x*Math.cos(angle)+other.x*Math.sin(angle)),v[1]+r*(side.y*Math.cos(angle)+other.y*Math.sin(angle)),v[2]+r*(side.z*Math.cos(angle)+other.z*Math.sin(angle))];
      };
      const angle=TAU*(j+.5)/sides;
      const norm=[side.x*Math.cos(angle)+other.x*Math.sin(angle),side.y*Math.cos(angle)+other.y*Math.sin(angle),side.z*Math.cos(angle)+other.z*Math.sin(angle)];
      quad(ring(a,r1,j),ring(b,r2,j),ring(b,r2,j+1),ring(a,r1,j+1),norm,emission,color);
    }
  }
  function finish(){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));
    geo.setAttribute('leafGlow',new T.Float32BufferAttribute(glow,1));
    geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
    return geo;
  }
  return {vertex,tri,quad,tube,finish};
}

function bladeGeometry(world,quality) {
  const b=builder(), steps=quality>1?5:3, curve=profiles[world].bend;
  // A shallow folded ribbon has a narrow central ridge, never a rectangular billboard.
  const row=(j,k)=>{
    const y=j/steps, taper=Math.pow(1-y,.78), x=k*.045*taper;
    return [x,y,curve*y*y+(k===0?.012:0)*taper];
  };
  const indices=[];
  for(let j=0;j<steps;j++)for(let k=-1;k<=1;k++){
    const v=row(j,k);b.vertex(v,[k*.38,.48,1.0],[k*.5+.5,v[1]],world===4?Math.pow(v[1],18):0);
    if(j<steps-1&&k<1){
      const i=j*3+k+1;indices.push(i,i+1,i+4,i,i+4,i+3);
    }
  }
  b.vertex(row(steps,0),[0,.48,1.0],[.5,1.0],world===4?1:0);
  const last=(steps-1)*3,tip=steps*3;
  indices.push(last,last+1,tip,last+1,last+2,tip);
  const geo=b.finish();geo.setIndex(indices);return geo;
}

function wheatGeometry(){
  const b=builder(),curve=profiles[5].bend;
  // Only mature shoots carry ears: a second, smaller instance batch, sharing their roots.
  for(let j=0;j<5;j++)for(const side of [-1,1]){
    const y=.78+j*.052,z=curve*y*y,spread=.047*(1-j*.14);
    b.quad([0,y,z],[side*spread,y+.022,z-.016],[side*spread*.72,y+.070,z-.005],[0,y+.060,z+.01],[side*.4,.6,.65],0,0xe5bf70);
    b.tri([side*spread,y+.046,z],[side*(spread+.011),y+.15,z-.009],[side*(spread+.005),y+.047,z+.002],[0,.4,1],0,0xe3cf97);
  }
  return b.finish();
}

function flowerGeometry(){
  const b=builder();
  b.tube([0,0,0],[.035,.74,.035],.012,.007,0x547443,4);
  for(const s of [-1,1])b.quad([0,.25,0],[s*.13,.40,.035],[s*.17,.49,0],[0,.37,0],[s*.35,.7,.2],0,0x698849);
  for(let j=0;j<5;j++){
    const a=j*TAU/5,point=(r,ang,y)=>[.035+Math.cos(ang)*r,y,.035+Math.sin(ang)*r];
    b.quad(point(.018,a,.754),point(.073,a-.43,.78),point(.135,a,.756),point(.073,a+.43,.78),[Math.cos(a)*.2,.95,Math.sin(a)*.2]);
  }
  for(let j=0;j<7;j++)b.tri([.035,.784,.035],[.035+Math.cos(j*TAU/7)*.029,.775,.035+Math.sin(j*TAU/7)*.029],[.035+Math.cos((j+1)*TAU/7)*.029,.775,.035+Math.sin((j+1)*TAU/7)*.029],[0,1,0],0,0xe4a230);
  return b.finish();
}

function fernGeometry(){
  const b=builder();
  for(let frond=0;frond<4;frond++){
    const a=frond*2.399, ca=Math.cos(a),sa=Math.sin(a);
    const pt=(x,y,z)=>[ca*x+sa*z,y,-sa*x+ca*z];
    const spine=y=>pt(0,y,.55*y*y);
    for(let j=0;j<7;j++){
      const y=.12+j*.115, next=y+.115;
      const v=spine(y),w=spine(next);
      b.quad([v[0]-.006,v[1],v[2]],[v[0]+.006,v[1],v[2]],[w[0]+.004,w[1],w[2]],[w[0]-.004,w[1],w[2]],[0,.65,1],0,0x88a766);
      for(const s of [-1,1]){
        const width=.26*Math.sin((j+1)/9*Math.PI)*(1-j*.08);
        const base=spine(y),end=pt(s*width,y+.09,.55*y*y+.065);
        const mid=pt(s*width*.6,y+.11,.55*y*y+.025);
        b.tri(base,end,mid,[s*.16,.82,.38]);
        b.tri(base,mid,pt(s*width*.6,y+.025,.55*y*y+.08),[s*.16,.82,.38],0,0x73924e);
      }
    }
  }
  return b.finish();
}

function scrubGeometry(){
  const b=builder();
  b.tube([0,0,0],[.02,.75,0],.035,.01,0x9d8262,5);
  for(let j=0;j<7;j++){
    const a=j*2.4,y=.15+j*.075,x=Math.cos(a)*.32,z=Math.sin(a)*.32;
    b.tube([0,y,0],[x,y+.23,z],.018,.002,0x9b7953,4);
    b.tri([x*.68,y+.16,z*.68],[x*.85,y+.36,z*.85],[x*.82+.015,y+.20,z*.82],[0,.6,1],0,0xd6b07e);
  }
  return b.finish();
}

function crystalGeometry(){
  const b=builder();
  for(let j=0;j<3;j++){
    const x=j===0?0:Math.cos(j*3.1)*.13,z=Math.sin(j*3.1)*.13,h=j===0?.83:.48;
    for(let k=0;k<5;k++){
      const point=(a,y,r)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];
      const a=k*TAU/5,c=(k+1)*TAU/5;
      b.quad(point(a,0,.075),point(c,0,.075),point(c,h*.76,.057),point(a,h*.76,.057),[Math.cos(a),.25,Math.sin(a)],.12,k%2?0x9ccfe0:0xd3f1f6);
      b.tri(point(a,h*.76,.057),point(c,h*.76,.057),[x-.03,h,z],[Math.cos(a),.65,Math.sin(a)],.25,0xd7f7ff);
    }
  }
  return b.finish();
}

function capGeometry(){
  const b=builder();
  b.tube([0,0,0],[.025,.70,.02],.035,.021,0x8372a9,6,.1);
  for(let j=0;j<10;j++){
    const a=j*TAU/10,c=(j+1)*TAU/10;
    const pt=(r,y,ang)=>[.025+Math.cos(ang)*r,y,.02+Math.sin(ang)*r];
    b.tri(pt(0,.91,a),pt(.18,.86,c),pt(.18,.86,a),[Math.cos(a)*.35,.9,Math.sin(a)*.35],.25,0xc58be5);
    b.quad(pt(.18,.86,a),pt(.18,.86,c),pt(.30,.73,c),pt(.30,.73,a),[Math.cos(a)*.7,.65,Math.sin(a)*.7],.43,0x7663a8);
    b.tri(pt(.30,.73,a),pt(.30,.73,c),pt(0,.70,a),[0,-1,0],1.0,0x90ffe2);
  }
  return b.finish();
}

const plantVertex = `
attribute vec3 plantOffset;
attribute vec4 plantShape;
attribute vec3 plantTint;
attribute float leafGlow;
uniform float floraTime;
uniform vec3 floraPlayer;
uniform vec2 floraWind;
varying vec4 vFlora;
varying vec3 vFloraTint;
varying float vFloraGlow;
vec2 floraRotate(vec2 p) {
  float c=cos(plantShape.z),s=sin(plantShape.z);
  return mat2(c,-s,s,c)*p;
}
`;

function plantMaterial(uniforms,root,tip,kind,world){
  const material=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,roughness:.96,metalness:0,precision:'highp'});
  material.customProgramCacheKey=()=>`rift-flora-4-${kind}-${world}`;
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms,{floraRoot:{value:new T.Color(root)},floraTip:{value:new T.Color(tip)},floraWorld:{value:world},floraKind:{value:kind}});
    shader.vertexShader=plantVertex+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      objectNormal.xz=floraRotate(objectNormal.xz);
      objectNormal=normalize(objectNormal);
    `);
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
      vec3 transformed=position*vec3(plantShape.y,plantShape.x,plantShape.y);
      transformed.xz=floraRotate(transformed.xz);
      vec2 toPlayer=plantOffset.xz-floraPlayer.xz;
      float dist=length(toPlayer);
      float fade=1.0-smoothstep(34.0,50.0,dist);
      float h=clamp(position.y,0.0,1.2);
      float gust=0.45+0.55*sin(dot(plantOffset.xz,vec2(0.125,0.18))-floraTime*1.65);
      float wave=sin(floraTime*2.2+plantShape.w+dot(plantOffset.xz,vec2(0.41,0.19)));
      float flutter=sin(floraTime*8.3+plantShape.w*3.7+position.y*4.0);
      vec2 bend=floraWind*(0.10+0.19*gust+0.075*wave)*h*h*plantShape.x;
      bend+=vec2(floraWind.y,-floraWind.x)*flutter*0.027*h*h;
      float press=1.0-smoothstep(0.12,1.2,dist);
      bend+=toPlayer/max(dist,0.001)*press*0.67*h*h;
      transformed.xz+=bend;
      transformed.y*=1.0-0.44*press*h;
      transformed=plantOffset+transformed*fade;
      vFlora=vec4(uv,h,plantShape.w);
      vFloraTint=plantTint;
      vFloraGlow=leafGlow;
    `);
    shader.fragmentShader=`
      uniform float floraNight,floraTime,floraWorld,floraKind;
      uniform vec3 floraRoot,floraTip;
      varying vec4 vFlora;
      varying vec3 vFloraTint;
      varying float vFloraGlow;
    `+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float tipWeight=smoothstep(0.0,1.0,vFlora.z);
      diffuseColor.rgb*=mix(floraRoot,floraTip,tipWeight)*vFloraTint;
      // Root occlusion and a narrow, subtle central vein make many ribbons read as volume.
      float vein=1.0-0.12*exp(-65.0*abs(vFlora.x-0.5));
      diffuseColor.rgb*=mix(0.48,1.10,tipWeight)*vein*(1.0-0.30*floraNight);
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      // Keep the back of a folded blade softly sky-facing, like a bundle of fine leaves.
      if(floraKind<0.5){
        vec3 floraUp=normalize(mat3(viewMatrix)*vec3(0.0,1.0,0.0));
        normal=normalize(normal+floraUp*max(0.0,0.36-dot(normal,floraUp)));
      }
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
      #include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        float scatter=pow(max(0.0,dot(geometryViewDir,-directionalLights[0].direction)),3.0);
        reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*scatter*(0.12+0.22*vFlora.z)*(1.0-0.65*floraNight);
      #endif
    `);
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      if(floraWorld>2.5&&floraWorld<3.5){
        float pulse=0.82+0.18*sin(floraTime*1.4+vFlora.w);
        vec3 bio=mix(vec3(0.10,0.95,0.68),vec3(0.45,0.10,0.80),step(0.95,vFloraTint.r));
        float edge=pow(clamp(abs(vFlora.x-0.5)*2.0,0.0,1.0),5.0)*0.07*vFlora.z;
        edge*=1.0-step(0.5,floraKind);
        totalEmissiveRadiance+=bio*(vFloraGlow*1.25+edge)*(0.16+floraNight*0.84)*pulse;
      }
      if(floraWorld>3.5&&floraWorld<4.5){
        totalEmissiveRadiance+=vec3(2.6,0.29,0.018)*vFloraGlow*(0.78+0.22*sin(floraTime*2.1+vFlora.w));
      }
    `);
  };
  return material;
}

function instancePlants(base,records,material){
  const geo=new T.InstancedBufferGeometry();
  geo.index=base.index;
  for(const name of Object.keys(base.attributes))geo.setAttribute(name,base.attributes[name]);
  const count=records.length/10,offset=new Float32Array(count*3),shape=new Float32Array(count*4),tint=new Float32Array(count*3);
  let minY=Infinity,maxY=-Infinity,maxR=0;
  for(let i=0;i<count;i++){
    const k=i*10;
    offset.set(records.slice(k,k+3),i*3);shape.set(records.slice(k+3,k+7),i*4);tint.set(records.slice(k+7,k+10),i*3);
    minY=Math.min(minY,records[k+1]);maxY=Math.max(maxY,records[k+1]+records[k+3]*1.5);
    maxR=Math.max(maxR,Math.hypot(records[k],records[k+2]));
  }
  geo.setAttribute('plantOffset',new T.InstancedBufferAttribute(offset,3));
  geo.setAttribute('plantShape',new T.InstancedBufferAttribute(shape,4));
  geo.setAttribute('plantTint',new T.InstancedBufferAttribute(tint,3));geo.instanceCount=count;
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,count?(minY+maxY)*.5:0,0),count?Math.hypot(maxR+3,(maxY-minY)*.5):0);
  const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;mesh.name='instanced-flora';
  base.dispose();return mesh;
}

// Continuous, seeded value noise: clustered clearings, without a texture or grid of tufts.
function patchNoise(rand){
  const side=32,data=new Float32Array(side*side);
  for(let i=0;i<data.length;i++)data[i]=rand();
  return (x,z)=>{
    x=x*.11+128;z=z*.11+128;
    const ix=Math.floor(x),iz=Math.floor(z);let a=x-ix,b=z-iz;
    a=a*a*(3-2*a);b=b*b*(3-2*b);
    const at=(i,j)=>data[(i&31)+(j&31)*side];
    return (at(ix,iz)*(1-a)+at(ix+1,iz)*a)*(1-b)+(at(ix,iz+1)*(1-a)+at(ix+1,iz+1)*a)*b;
  };
}

/**
 * Seeded, stationary patch around local (0,0). heightAt / blocked sample local X,Z.
 * update accepts a world-space player position, night in [0,1], and wind as either
 * a strength number or {x,z[,strength]}; vector magnitude is the wind strength.
 * quality <= 1: at most 9,000 blades; quality >= 2: at most 26,000.
 */
export function meadow({world=0,rand,radius=56,quality=2,heightAt=(x,z)=>0,blocked=(x,z)=>false}){
  if(typeof rand!=='function')throw new TypeError('meadow requires a seeded rand function');
  world=clamp(Math.floor(world),0,5);radius=Math.max(0,Number.isFinite(radius)?radius:56);
  const group=new T.Group();group.name=`meadow-world-${world}`;
  const uniforms={floraTime:{value:0},floraPlayer:{value:new T.Vector3()},floraNight:{value:0},floraWind:{value:new T.Vector2(.8,.45)}};
  const p=profiles[world],noise=patchNoise(rand),grass=[],extra=[],flowers=[];
  const cap=quality>1?26000:9000,target=radius>0?Math.floor(cap*[1,.38,.74,.86,.54,1][world]):0;
  const clumpSize=quality>1?22:13,patches=Math.ceil(target/clumpSize),maxAttempts=patches*9;
  const add=(out,x,z,h,w,color)=>{
    if(x*x+z*z>radius*radius||blocked(x,z))return false;
    const y=heightAt(x,z);if(!Number.isFinite(y))return false;
    out.push(x,y-.012,z,h,w,rand()*TAU,rand()*TAU,color[0],color[1],color[2]);return true;
  };
  let planted=0;
  for(let attempt=0;attempt<maxAttempts&&planted<target;attempt++){
    const a=rand()*TAU,r=radius*Math.pow(rand(),.83),x=Math.cos(a)*r,z=Math.sin(a)*r;
    const n=noise(x,z);
    if(n<.30||rand()>.17+.83*n||blocked(x,z))continue;
    const h=p.h*(.55+rand()*.85),spread=.18+rand()*.43;
    const tint=world===3?(rand()<.52?[.64,1.15,1.06]:[1.21,.66,1.35]):[.79+rand()*.32,.85+rand()*.24,.77+rand()*.27];
    const blades=Math.min(target-planted,Math.floor(clumpSize*(.65+.7*rand())));
    for(let k=0;k<blades;k++){
      const angle=rand()*TAU,d=Math.sqrt(rand())*spread;
      if(add(grass,x+Math.cos(angle)*d,z+Math.sin(angle)*d,h*(.64+.52*rand()),p.w*(.67+.7*rand()),tint))planted++;
    }
    if(world===0&&rand()<.34){
      for(let j=0;j<3;j++)add(flowers,x+(rand()-.5)*.75,z+(rand()-.5)*.75,.48+rand()*.39,.73+rand()*.5,rand()<.29?[1.35,.49,.13]:[1.13,1.11,.98]);
    }
    if(rand()<(world===0?.19:world===3?.32:.22)){
      const hExtra=world===0?.52+rand()*.5:world===3?.75+rand()*.75:world===2?.4+rand()*.6:.65+rand()*.6;
      add(extra,x+(rand()-.5),z+(rand()-.5),hExtra,world===3?1.0:world===0?1.0:.8+rand()*.5,[.86+rand()*.22,.90+rand()*.2,.9+rand()*.2]);
    }
  }
  const own=[];
  const install=(base,records,root,tip,kind)=>{
    if(!records.length){base.dispose();return;}
    const mat=plantMaterial(uniforms,root,tip,kind,world),mesh=instancePlants(base,records,mat);
    group.add(mesh);own.push(mesh.geometry,mat);
  };
  install(bladeGeometry(world,quality),grass,p.root,p.tip,0);
  if(world===0){
    install(flowerGeometry(),flowers,0xa2bb83,0xfff5da,1);
    install(fernGeometry(),extra,0x284c32,0x83a462,2);
  }else if(world===1)install(scrubGeometry(),extra,0x8a7153,0xd2b587,3);
  else if(world===2)install(crystalGeometry(),extra,0x6a9bb9,0xd5f5ff,4);
  else if(world===3)install(capGeometry(),extra,0x4b426f,0xc1b2dd,5);
  else if(world===5){
    const heads=[];for(let i=0;i<grass.length;i+=30)heads.push(...grass.slice(i,i+10));
    install(wheatGeometry(),heads,p.root,p.tip,6);
  }
  const localPlayer=new T.Vector3();let disposed=false;
  return {
    group,
    update(t,playerPosition,night=0,wind=1){
      if(disposed)return;
      uniforms.floraTime.value=Number.isFinite(t)?t%4096:0;
      uniforms.floraNight.value=clamp(Number.isFinite(night)?night:0,0,1);
      if(playerPosition){
        localPlayer.copy(playerPosition);group.worldToLocal(localPlayer);uniforms.floraPlayer.value.copy(localPlayer);
      }
      if(typeof wind==='number')uniforms.floraWind.value.set(.87,.49).multiplyScalar(Number.isFinite(wind)?clamp(wind,0,3):0);
      else if(wind){
        const x=Number.isFinite(wind.x)?wind.x:0,z=Number.isFinite(wind.z)?wind.z:0;
        const length=Math.hypot(x,z),strength=Number.isFinite(wind.strength)?clamp(wind.strength,0,3):Math.min(length,3);
        uniforms.floraWind.value.set(x,z).multiplyScalar(length>0?strength/length:0);
      }
    },
    dispose(){if(disposed)return;disposed=true;for(const resource of own)resource.dispose();group.clear();group.removeFromParent();}
  };
}

function pineGeometry(rand,quality){
  const b=builder(),segments=quality>1?16:12,layers=7;
  b.tube([0,0,0],[0,.99,0],.021,.004,0x62483a,6);
  for(let layer=0;layer<layers;layer++){
    const y=.16+layer*.106,r=(.235-layer*.027)*(1+(rand()-.5)*.14),phase=layer*.87;
    const outer=[],inner=[];
    for(let j=0;j<segments;j++){
      const a=j*TAU/segments+phase,tooth=(j%2===0?1.12:.70)*(.88+rand()*.23);
      outer.push([Math.cos(a)*r*tooth,y-.025-rand()*.025,Math.sin(a)*r*tooth]);
      inner.push([Math.cos(a)*r*.55,y+.064+(rand()-.5)*.025,Math.sin(a)*r*.55]);
    }
    for(let j=0;j<segments;j++){
      const next=(j+1)%segments,a=j*TAU/segments+phase;
      const normal=[Math.cos(a)*.65,.76,Math.sin(a)*.65];
      b.tri([0,y+.15,0],inner[next],inner[j],normal,0,0x356b56);
      b.tri(inner[j],inner[next],outer[next],normal,0,j%2?0x2c604b:0x42795c);
      b.tri(inner[j],outer[next],outer[j],normal,0,j%2?0x2b5b44:0x518165);
      b.tri(outer[j],outer[next],[0,y+.018,0],[Math.cos(a)*.25,-.9,Math.sin(a)*.25],0,0x193f34);
    }
  }
  b.tube([0,.84,0],[0,1.06,0],.033,0,0x649376,4);
  return b.finish();
}

/** Single instanced mesh, 468 triangles/tree at quality 2, including the trunk. */
export function conifers({rand,points,quality=2}){
  if(typeof rand!=='function')throw new TypeError('conifers requires a seeded rand function');
  const group=new T.Group();group.name='alpine-conifers';
  const base=pineGeometry(rand,quality),records=[];
  for(const point of points){
    if(!Number.isFinite(point.x)||!Number.isFinite(point.y)||!Number.isFinite(point.z)||!(point.h>0))continue;
    records.push(point.x,point.y,point.z,point.h,point.h*(.78+rand()*.39),rand()*TAU,rand()*TAU,.78+rand()*.34,.84+rand()*.22,.82+rand()*.25);
  }
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
  const time={value:0};
  const inject=shader=>{
    shader.uniforms.pineTime=time;
    shader.vertexShader=`attribute vec3 plantOffset;attribute vec4 plantShape;attribute vec3 plantTint;uniform float pineTime;varying vec3 vPineTint;\n`+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      float nc=cos(plantShape.z),ns=sin(plantShape.z);
      objectNormal.xz=mat2(nc,-ns,ns,nc)*objectNormal.xz;
    `);
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
      vec3 transformed=position*vec3(plantShape.y,plantShape.x,plantShape.y);
      float c=cos(plantShape.z),s=sin(plantShape.z);
      transformed.xz=mat2(c,-s,s,c)*transformed.xz;
      float sway=sin(pineTime*0.72+plantShape.w+plantOffset.x*0.08);
      transformed.x+=sway*0.013*position.y*position.y*plantShape.x;
      transformed.z+=sin(pineTime*0.53+plantShape.w)*0.007*position.y*position.y*plantShape.x;
      transformed+=plantOffset;vPineTint=plantTint;
    `);
    if(shader.fragmentShader.includes('#include <color_fragment>')){
      shader.fragmentShader='varying vec3 vPineTint;\n'+shader.fragmentShader;
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vPineTint;');
    }
  };
  material.onBeforeCompile=inject;material.customProgramCacheKey=()=> 'rift-pine-3';
  const mesh=instancePlants(base,records,material);mesh.name='drooping-pine-skirts';
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  depth.onBeforeCompile=inject;depth.customProgramCacheKey=()=> 'rift-pine-depth-3';
  mesh.customDepthMaterial=depth;mesh.castShadow=true;
  // Unlike ground cover, the alpine skyline remains visible beyond 50 metres.
  const box=new T.Box3();
  for(const p of points)if(Number.isFinite(p.h)&&p.h>0){
    box.expandByPoint(new T.Vector3(p.x-p.h*.4,p.y,p.z-p.h*.4));
    box.expandByPoint(new T.Vector3(p.x+p.h*.4,p.y+p.h*1.1,p.z+p.h*.4));
  }
  if(!box.isEmpty())mesh.geometry.boundingSphere=box.getBoundingSphere(new T.Sphere());
  group.add(mesh);let disposed=false;
  return {group,update(t){if(!disposed)time.value=Number.isFinite(t)?t%4096:0;},
    dispose(){if(disposed)return;disposed=true;mesh.geometry.dispose();material.dispose();depth.dispose();group.clear();group.removeFromParent();}};
}
