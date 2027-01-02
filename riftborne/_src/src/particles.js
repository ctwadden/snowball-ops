import * as T from 'three';

// Four instanced draws. All trajectories, cooling, billboarding and tumbling
// are evaluated from immutable spawn data; update never visits particles.
// Positions, normals and floor are WORLD SPACE. Call update(now) before emit
// when an exact birth timestamp is needed. RGB arrays / Color are linear HDR.
const STRIDE = 24, TAU = Math.PI * 2;
const vertex = /* glsl */`
precision highp float;
attribute vec3 origin, velocity;
attribute vec4 timing;
attribute vec3 tint;
attribute vec4 params;
attribute vec3 axis;
attribute vec4 shape;
uniform float clock;
varying vec2 tex;
varying vec3 rgb, litNormal;
varying vec4 state;
varying float distanceToEye, opacity;

mat3 turn(float a, float b) {
  float c=cos(a), s=sin(a), d=cos(b), e=sin(b);
  return mat3(d,e*s,-e*c, 0.0,c,s, e,-d*s,d*c);
}
void main() {
  float age=clock-timing.x, life=timing.y;
  tex=uv; rgb=tint; litNormal=vec3(0.0,1.0,0.0);
  state=vec4(0.0,params.x,timing.w,0.0); opacity=shape.w;
  distanceToEye=0.0;
  if(age<0.0 || age>=life || life<=0.0) {
    gl_Position=vec4(2.0,2.0,2.0,1.0); return;
  }
  float u=age/life, k=params.x, seed=timing.w;
  float drag=max(0.001,params.z);
  float travel=(1.0-exp(-drag*age))/drag;
  vec3 vel=velocity*exp(-drag*age);
  vec3 p=origin+velocity*travel;
  p.y-=0.5*params.y*age*age; vel.y-=params.y*age;
  // Analytic first floor contact followed by one damped bounce and rest.
  // Ballistic batches have drag=0.001; the bounded approximation is < 1 cm.
  if(params.y>0.0) {
    float ground=params.w+timing.z*0.08;
    float hit=(velocity.y+sqrt(max(0.0,velocity.y*velocity.y+
      2.0*params.y*max(0.0,origin.y-ground))))/params.y;
    if(age>hit) {
      float b=age-hit;
      float up=abs(velocity.y-params.y*hit)*0.32;
      float settle=2.0*up/params.y;
      float bt=min(b,settle);
      p.xz=origin.xz+velocity.xz*(hit+0.53*bt);
      p.y=ground+max(0.0,up*bt-0.5*params.y*bt*bt);
      vel=vec3(velocity.x*0.53,up-params.y*b,velocity.z*0.53);
      if(b>settle) vel=vec3(0.0);
    }
  }
  if(k==6.0) {
    float a=seed+age*3.8, r=shape.z*(1.0-u);
    p.xz+=vec2(cos(a),sin(a))*r;
    p.y+=age*0.7+u*u*0.6;
  }
  if(k==7.0 || (k>=10.0 && k<13.0)) {
    p.x+=sin(seed+age*1.4)*age*0.14;
    p.z+=cos(seed*1.7+age)*age*0.12;
  }
  if(k==24.0) {
    p.xz=mix(p.xz,axis.xz,u*u);
    p.y+=u*u*1.7;
  }
  vec4 view=viewMatrix*vec4(p,1.0);
  float size=timing.z;
  if(k<20.0 && k!=6.0 && k!=7.0) size*=0.55+shape.z*(1.0-exp(-age*4.0));
  state=vec4(u,k,seed,age);
  if(k>=30.0) {
    mat3 rot=turn(seed+age*(5.0+seed*0.3),seed*2.3+age*4.7);
    vec3 scale= k==31.0 ? vec3(0.35,1.0,0.35) : vec3(1.0,shape.x,0.15);
    vec3 local=position*scale;
    if(k==30.0) local.x+=position.y*0.24;
    view=viewMatrix*vec4(p+rot*local*size,1.0);
    litNormal=rot*normalize(normal/scale);
  } else if(k==2.0) {
    vec3 n=normalize(axis);
    vec3 right=normalize(cross(abs(n.y)>0.95?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0),n));
    vec3 up=cross(n,right);
    float radius=timing.z*(0.12+shape.z*sqrt(u));
    view=viewMatrix*vec4(p+(right*position.x+up*position.y)*radius,1.0);
  } else if(k>=20.0) {
    vec2 projected=(viewMatrix*vec4(vel,0.0)).xy;
    float speed=length(projected);
    vec2 along=speed>0.01?projected/speed:vec2(cos(seed),sin(seed));
    vec2 side=vec2(-along.y,along.x);
    float len=size+min(1.5,speed*shape.x)*(1.0-u*0.65);
    view.xy+=along*(position.y-0.35)*len+side*position.x*size;
  } else {
    float a=shape.y+age*(k>=10.0?0.14:0.4);
    vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy;
    if(k==5.0) q=position.xy;
    view.xy+=q*size*vec2(shape.x,1.0);
  }
  distanceToEye=-view.z;
  // Never blind the player: clouds thin out near the eye, debris vanishes.
  if(k<20.0&&k!=2.0) opacity*=k>=10.0?smoothstep(2.0,10.0,distanceToEye)*0.85+0.02:smoothstep(0.6,5.0,distanceToEye);
  if(k>=30.0&&distanceToEye<1.6) view.z=1.0;
  gl_Position=projectionMatrix*view;
}
`;

const common = /* glsl */`
precision highp float;
uniform sampler2D noiseMap;
uniform vec3 fogTint;
uniform float fogDensity;
varying vec2 tex;
varying vec3 rgb, litNormal;
varying vec4 state;
varying float distanceToEye, opacity;
float noise(vec2 p) { return texture2D(noiseMap,p).r; }
float cloud(vec2 p) {
  return 0.57*noise(p)+0.29*noise(p*2.13+0.17)+0.14*noise(p*4.31+0.41);
}
float fogAmount() { return 1.0-exp(-fogDensity*fogDensity*distanceToEye*distanceToEye); }
`;

const glowFragment = common + /* glsl */`
void main() {
  vec2 q=tex*2.0-1.0;
  float r=length(q), u=state.x, k=state.y, a=state.w;
  float alpha=0.0;
  vec3 col=rgb;
  if(k==1.0) {
    float star=exp(-abs(q.x)*40.0-abs(q.y)*4.0)+exp(-abs(q.y)*48.0-abs(q.x)*4.0);
    vec2 d=mat2(0.707,-0.707,0.707,0.707)*q;
    star+=0.48*(exp(-abs(d.x)*55.0-abs(d.y)*7.0)+exp(-abs(d.y)*55.0-abs(d.x)*7.0));
    alpha=(star+exp(-r*r*35.0))*(1.0-u)*(1.0-smoothstep(0.55,1.0,r));
    col=mix(rgb,vec3(7.0,6.0,3.5),exp(-r*12.0));
  } else if(k==2.0) {
    float ring=1.0-smoothstep(0.018+u*0.018,0.065+u*0.04,abs(r-0.78));
    float segments=0.74+0.26*sin(atan(q.y,q.x)*16.0+state.z);
    alpha=ring*segments*pow(1.0-u,1.6);
  } else if(k==3.0) {
    vec2 p=tex*0.37+state.z*0.13+vec2(0.0,-a*0.12);
    float n=cloud(p), edge=r+(n-0.5)*0.68;
    alpha=(1.0-smoothstep(0.58,0.99,edge))*pow(1.0-u,1.5);
    float heat=clamp((1.0-r)*0.65+n*0.7-u*0.9,0.0,1.0);
    col=mix(vec3(1.3,0.045,0.006),rgb,heat);
    col=mix(col,vec3(7.5,4.4,1.25),smoothstep(0.51,0.88,heat));
    alpha*=0.72;
  } else if(k==4.0) {
    float diamond=abs(q.x)*1.9+abs(q.y)*0.75;
    alpha=(1.0-smoothstep(0.35,0.9,diamond))*pow(1.0-u,1.2);
    col+=vec3(1.6,0.15,0.3)*exp(-diamond*9.0);
  } else if(k==5.0) {
    float n=cloud(vec2(tex.x*0.5+state.z,tex.y*0.3-a*0.3));
    float core=exp(-q.x*q.x*19.0);
    float ribs=pow(0.5+0.5*sin(tex.x*70.0+n*7.0-a*8.0),8.0);
    alpha=(core*0.15+ribs*core*0.7)*(1.0-q.y*q.y)*smoothstep(0.0,0.045,a)*pow(1.0-u,0.7);
    col+=vec3(3.0,0.1,0.2)*core;
  } else if(k==6.0) {
    float diamond=abs(q.x)+abs(q.y);
    alpha=(exp(-r*r*18.0)*0.35+pow(max(0.0,1.0-diamond),4.0))*(1.0-smoothstep(0.7,1.0,u));
    alpha*=0.7+0.3*sin(a*7.0+state.z);
  } else {
    alpha=(exp(-r*r*5.5)*0.28+exp(-r*r*38.0)*0.7)*(1.0-smoothstep(0.35,1.0,u));
    alpha*=1.0-smoothstep(0.65,1.0,r);
  }
  alpha*=opacity*(1.0-fogAmount());
  if(alpha<0.002) discard;
  gl_FragColor=vec4(col,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const smokeFragment = common + /* glsl */`
void main() {
  vec2 q=tex*2.0-1.0;
  float u=state.x, age=state.w;
  vec2 p=tex*0.39+state.z*0.19+vec2(age*0.013,-age*0.025);
  float n=cloud(p);
  vec2 warp=q+vec2(noise(p+0.13)-0.5,noise(p-0.23)-0.5)*0.3;
  float density=1.0-smoothstep(0.28,1.0,length(warp)+(0.5-n)*0.43);
  density*=smoothstep(0.19,0.62,n);
  float fade=smoothstep(0.0,0.07,age)*(1.0-smoothstep(0.35,1.0,u));
  float light=clamp(0.64+q.y*0.19-q.x*0.17+(cloud(p+vec2(-0.018,0.025))-n)*2.5,0.2,1.0);
  vec3 col=rgb*(0.46+light*0.85)*vec3(0.78,0.89,1.12);
  col+=vec3(0.16,0.045,0.01)*max(0.0,1.0-age*1.8)*step(state.y,10.0);
  col=mix(col,fogTint,fogAmount());
  float alpha=density*fade*opacity;
  if(alpha<0.005) discard;
  gl_FragColor=vec4(col,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const sparkFragment = common + /* glsl */`
void main() {
  float u=state.x, k=state.y;
  vec2 q=tex*2.0-1.0;
  float alpha=(1.0-smoothstep(0.08,1.0,abs(q.x)))*(1.0-smoothstep(0.3,1.0,abs(q.y)));
  alpha*=pow(1.0-u,0.85)*opacity*(1.0-fogAmount());
  vec3 col=rgb;
  if(k==20.0) {
    col=mix(vec3(7.0,6.0,3.6),rgb,smoothstep(0.01,0.23,u));
    col=mix(col,vec3(0.32,0.017,0.002),smoothstep(0.36,1.0,u));
  } else if(k==23.0) {
    alpha*=0.58; col*=0.6+0.4*tex.x;
  } else {
    col+=vec3(1.5)*pow(1.0-abs(q.x),8.0)*(1.0-u)*0.35;
  }
  if(alpha<0.003) discard;
  gl_FragColor=vec4(col,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const debrisFragment = common + /* glsl */`
void main() {
  float u=state.x;
  // Screen-door dissolve keeps opaque debris in the depth buffer to the end.
  float d=fract(dot(floor(gl_FragCoord.xy),vec2(0.75487766,0.56984029)));
  if(d<smoothstep(0.77,1.0,u)) discard;
  vec3 n=normalize(litNormal);
  float key=max(0.0,dot(n,normalize(vec3(-0.6,0.8,0.4))));
  float rim=max(0.0,dot(n,normalize(vec3(0.4,0.3,-0.8))));
  vec3 col=rgb*(vec3(0.22,0.28,0.4)+key*vec3(1.1,1.0,0.83)+rim*vec3(0.2,0.43,0.58));
  if(state.y==30.0) col+=vec3(0.55,0.065,0.004)*exp(-state.w*3.0);
  col=mix(col,fogTint,fogAmount());
  gl_FragColor=vec4(col,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

class Batch {
  constructor(scene, capacity, uniforms, fragmentShader, type) {
    this.capacity=capacity; this.head=0; this.used=0; this.dirty=0; this.start=0;
    const base=type===3 ? new T.CylinderGeometry(0.5,0.5,1,6,1) : new T.PlaneGeometry(1,1);
    const geometry=this.geometry=new T.InstancedBufferGeometry();
    geometry.index=base.index;
    for(const key of ['position','normal','uv']) geometry.setAttribute(key,base.attributes[key]);
    const data=this.data=new T.InstancedInterleavedBuffer(new Float32Array(capacity*STRIDE),STRIDE);
    data.setUsage(T.DynamicDrawUsage);
    data.onUpload(()=>data.clearUpdateRanges());
    const field=(name,size,offset)=>geometry.setAttribute(name,new T.InterleavedBufferAttribute(data,size,offset));
    field('origin',3,0); field('velocity',3,3); field('timing',4,6);
    field('tint',3,10); field('params',4,13); field('axis',3,17); field('shape',4,20);
    geometry.instanceCount=0;
    this.material=new T.ShaderMaterial({
      uniforms, vertexShader:vertex, fragmentShader, precision:'highp',
      transparent:type!==3, depthTest:true, depthWrite:type===3,
      blending:type===0 || type===2 ? T.AdditiveBlending : T.NormalBlending,
      side:T.DoubleSide, forceSinglePass:true,
    });
    this.mesh=new T.Mesh(geometry,this.material);
    this.mesh.name=['Combat glow','Combat smoke','Combat streaks','Combat debris'][type];
    this.mesh.frustumCulled=false;
    this.mesh.renderOrder=[12,10,13,0][type];
    scene.add(this.mesh);
  }
  write(x,y,z,vx,vy,vz,birth,life,size,seed,r,g,b,kind,gravity,drag,floor,nx,ny,nz,aspect,rotation,growth,alpha) {
    const a=this.data.array;
    let next=this.head, visited=0;
    // Skip long-lived tails rather than replacing them with newer short flashes.
    // This happens only at spawn, never during update. The generous budgets
    // leave free slots for 300 full emits, even with mixed effect lifetimes.
    while(next<this.used && a[next*STRIDE+6]+a[next*STRIDE+7]>birth && visited<this.capacity) {
      next=(next+1)%this.capacity; visited++;
    }
    if(next!==this.head) { this.flush(); this.head=next; }
    if(this.dirty===0) this.start=this.head;
    const i=this.head*STRIDE;
    a[i]=x; a[i+1]=y; a[i+2]=z; a[i+3]=vx; a[i+4]=vy; a[i+5]=vz;
    a[i+6]=birth; a[i+7]=life; a[i+8]=size; a[i+9]=seed;
    a[i+10]=r; a[i+11]=g; a[i+12]=b; a[i+13]=kind;
    a[i+14]=gravity; a[i+15]=drag; a[i+16]=floor;
    a[i+17]=nx; a[i+18]=ny; a[i+19]=nz;
    a[i+20]=aspect; a[i+21]=rotation; a[i+22]=growth; a[i+23]=alpha;
    this.used=Math.max(this.used,this.head+1);
    this.head=(this.head+1)%this.capacity; this.dirty++;
    this.geometry.instanceCount=this.used;
  }
  flush() {
    if(!this.dirty) return;
    // WebGL consumes these ranges on render. Keep any unconsumed ranges if
    // update/emit is called several times before a render (event replay).
    if(this.dirty>=this.capacity) this.data.addUpdateRange(0,this.capacity*STRIDE);
    else {
      const tail=Math.min(this.dirty,this.capacity-this.start);
      this.data.addUpdateRange(this.start*STRIDE,tail*STRIDE);
      if(tail<this.dirty) this.data.addUpdateRange(0,(this.dirty-tail)*STRIDE);
    }
    this.data.needsUpdate=true; this.dirty=0;
  }
  clear() { this.head=0; this.used=0; this.dirty=0; this.geometry.instanceCount=0; this.data.clearUpdateRanges(); }
  dispose() { this.mesh.removeFromParent(); this.geometry.dispose(); this.material.dispose(); }
}

export class Particles {
  constructor(scene,{quality=2}={}) {
    this.scene=scene; this.quality=quality===1?0.5:1; this.time=0;
    this.seed=0x79a31e5b; this.disposed=false;
    const pixels=new Uint8Array(128*128);
    // Smooth tiling value noise. Raw random texels made the smoke look like static.
    const grid=(n)=>{const g=Array.from({length:n*n},()=>this.random());return (x,y)=>{const u=x*n/128,v=y*n/128,i=Math.floor(u),j=Math.floor(v),s=t=>t*t*(3-2*t),a=s(u-i),b=s(v-j),q=(p,r)=>g[(p%n)+(r%n)*n];return (q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b}};
    const big=grid(8),mid=grid(19),fine=grid(41);
    for(let i=0;i<pixels.length;i++){const x=i%128,y=i>>7;pixels[i]=255*Math.min(1,Math.max(0,.5+1.35*(.55*big(x,y)+.3*mid(x,y)+.15*fine(x,y)-.5)))}
    this.noise=new T.DataTexture(pixels,128,128,T.RedFormat);
    this.noise.wrapS=this.noise.wrapT=T.RepeatWrapping;
    this.noise.magFilter=T.LinearFilter; this.noise.minFilter=T.LinearMipmapLinearFilter;
    this.noise.generateMipmaps=true; this.noise.needsUpdate=true;
    this.uniforms={clock:{value:0},noiseMap:{value:this.noise},fogTint:{value:new T.Color(0x0a1424)},fogDensity:{value:0.006}};
    // Per-emission budgets: 32 glow, 24 smoke, 96 streaks, 24 debris.
    // 320 slots per budget guarantees headroom for 300 overlapping emits.
    const scale=this.quality;
    this.batches=[
      new Batch(scene,Math.ceil(10240*scale),this.uniforms,glowFragment,0),
      new Batch(scene,Math.ceil(7680*scale),this.uniforms,smokeFragment,1),
      new Batch(scene,Math.ceil(30720*scale),this.uniforms,sparkFragment,2),
      new Batch(scene,Math.ceil(7680*scale),this.uniforms,debrisFragment,3),
    ];
    this.custom=new T.Color(); this.seed=0x79a31e5b;
  }
  random() { this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0; return this.seed/4294967296; }
  emit(kind,{x=0,y=0,z=0,dx=0,dy=1,dz=0,nx=0,ny=1,nz=0,count,power=1,color,floor=0}={}) {
    if(this.disposed) return;
    if(kind==='blood') kind='circuit';
    const p=Math.max(0.1,Math.min(5,power)), s=Math.sqrt(p), q=this.quality;
    let dl=Math.hypot(dx,dy,dz)||1; dx/=dl; dy/=dl; dz/=dl;
    let nl=Math.hypot(nx,ny,nz);
    if(nl<0.001) { nx=0; ny=1; nz=0; nl=1; }
    nx/=nl; ny/=nl; nz/=nl;
    let cr=-1,cg=0,cb=0;
    if(color!==undefined) {
      if(Array.isArray(color) || ArrayBuffer.isView(color)) { cr=color[0]; cg=color[1]; cb=color[2]; }
      else { this.custom.set(color); cr=this.custom.r; cg=this.custom.g; cb=this.custom.b; }
    }
    // Emit-only helpers allocate no vectors, objects or individual particles.
    const put=(batch,k,px,py,pz,vx,vy,vz,life,size,r,g,b,grav=0,drag=0.001,aspect=1,grow=0,alpha=1,ax=nx,ay=ny,az=nz,rotation=-1)=>{
      const seed=this.random()*TAU;
      this.batches[batch].write(px,py,pz,vx,vy,vz,this.time,life,size,seed,
        cr>=0?cr:r,cr>=0?cg:g,cr>=0?cb:b,k,grav,drag,floor,ax,ay,az,aspect,rotation<0?seed:rotation,grow,alpha);
    };
    const number=(base,cap)=>Math.max(1,Math.min(Math.floor(cap*q),Math.round((count===undefined?base:Math.max(1,count))*q)));
    const glow=(size,life,r,g,b,k=0,aspect=1,growth=0.6,py=y,alpha=1)=>
      put(0,k,x,py,z,0,0,0,life,size,r,g,b,0,0.001,aspect,growth,alpha);
    const ring=(size,life,r,g,b,ground=false)=>put(0,2,x,ground?floor+0.035:y,z,0,0,0,life,size,r,g,b,0,0.001,1,1.5,0.7,ground?0:nx,ground?1:ny,ground?0:nz);
    const streaks=(amount,speed,life,r,g,b,k=20,normal=false)=>{
      const n=number(amount,96);
      for(let i=0;i<n;i++) {
        const a=this.random()*TAU, h=this.random()*2-1, radius=Math.sqrt(1-h*h);
        const v=(0.35+this.random()*0.65)*speed;
        const bx=normal?nx:dx, by=normal?ny:dy, bz=normal?nz:dz;
        const vx=(Math.cos(a)*radius*0.7+bx*0.85)*v;
        const vy=(h*0.65+by*0.85)*v;
        const vz=(Math.sin(a)*radius*0.7+bz*0.85)*v;
        put(2,k,x,y,z,vx,vy,vz,life*(0.55+this.random()*0.6),
          (k===21?0.032:0.016+this.random()*0.022)*s,r,g,b,k===24?0:9.8,0.001,k===21?0.035:0.028,0,1);
      }
    };
    const smoke=(amount,size,life,dust=false)=>{
      for(let i=0,n=number(amount,24);i<n;i++) {
        const a=this.random()*TAU, radius=this.random()*(dust?0.35:0.25)*s;
        put(1,dust?11:10,x+Math.cos(a)*radius,y+this.random()*0.15*s,z+Math.sin(a)*radius,
          Math.cos(a)*(dust?1.1:0.35)*s,(dust?0.25:0.8+this.random()*0.8)*s,Math.sin(a)*(dust?1.1:0.35)*s,
          life*(0.75+this.random()*0.5),size*(0.7+this.random()*0.6),
          dust?0.31:0.19,dust?0.27:0.235,dust?0.22:0.29,0,dust?1.5:0.6,dust?1.6:1,1.7,dust?0.36:0.57);
      }
    };
    const debris=(amount,speed,brass=false)=>{
      for(let i=0,n=number(amount,24);i<n;i++) {
        const a=this.random()*TAU, v=speed*(0.3+this.random()*0.7);
        put(3,brass?31:30,x,y,z,(Math.cos(a)*0.65+dx*0.5)*v,(0.5+this.random()*0.7+dy*0.3)*v,
          (Math.sin(a)*0.65+dz*0.5)*v,brass?2.6:3.2+this.random()*1.7,
          brass?0.095:(0.09+this.random()*0.22)*s,brass?0.58:0.21,brass?0.32:0.25,brass?0.08:0.3,
          9.8,0.001,0.45+this.random()*0.65,0,1);
      }
    };
    const splinters=(amount,speed)=>{
      for(let i=0,n=number(amount,29);i<n;i++) {
        const a=this.random()*TAU, h=this.random()*2-1, r=Math.sqrt(1-h*h);
        put(0,4,x,y,z,(Math.cos(a)*r+nx*0.45)*speed,(h+ny*0.4)*speed,
          (Math.sin(a)*r+nz*0.45)*speed,0.35+this.random()*0.65,
          (0.25+this.random()*0.4)*s,4.5,0.025,0.3,0,1.3,0.55,0.5,0.9);
      }
    };
    switch(kind) {
      case 'muzzle':
        glow(0.66*s,0.075,6,3.1,0.65,1,1.35,0.3);
        glow(0.75*s,0.12,3,1,0.15,0,1,0.3,y,0.5);
        streaks(7,7*s,0.28,4,1.2,0.1); smoke(2,0.3*s,0.9); break;
      case 'spark': streaks(26,7*s,0.9,3.5,0.8,0.045); glow(0.45*s,0.14,3,1.4,0.3); break;
      case 'hit':
        ring(0.6*s,0.3,1.1,3.5,5); glow(0.8*s,0.14,2.3,4.2,6,1);
        glow(0.55*s,0.65,0.15,1.4,2.5); streaks(19,6*s,0.65,3.3,1.3,0.2,20,true); break;
      case 'armor':
        glow(0.85*s,0.1,6,2.2,0.3,1); glow(0.62*s,0.48,3,0.46,0.035);
        streaks(47,9*s,1.1,4.5,1,0.045,20,true); debris(4,3*s); smoke(3,0.44*s,1.4); break;
      case 'circuit':
        glow(0.9*s,0.2,4.8,0.035,0.28,1); glow(1.1*s,0.7,2.5,0.015,0.1);
        splinters(8,2.8*s); streaks(32,5*s,0.85,4.8,0.025,0.24,21,true); break;
      case 'death':
        glow(2.7*s,0.16,6,0.12,0.7,1); glow(3.5*s,0.8,3.8,0.025,0.18);
        ring(2*s,0.65,4,0.07,0.3,true); streaks(64,6*s,1.5,4,0.04,0.22,21);
        splinters(12,3.5*s); debris(16,5*s); smoke(5,0.8*s,1.9); break;
      case 'blast': {
        glow(4.2*s,0.13,8,4.5,1.2,1); glow(5.5*s,0.48,4.5,0.85,0.04,0,1,0.8,y,0.65);
        ring(3.3*s,0.9,3.5,0.72,0.07,true);
        const n=number(12+2*p,29);
        for(let i=0;i<n;i++) {
          const a=this.random()*TAU, radius=(0.15+this.random()*0.8)*s;
          put(0,3,x+Math.cos(a)*radius,y+this.random()*s*0.6,z+Math.sin(a)*radius,
            Math.cos(a)*s*0.65,(0.7+this.random()*1.6)*s,Math.sin(a)*s*0.65,
            (0.5+this.random()*0.48)*s,(0.8+this.random()*0.65)*s,5,1.2,0.12,0,1.5,1,1.25,0.8);
        }
        streaks(32+10*p,8*s,1.7,4,1.2,0.045);
        debris(12+2*p,6*s); smoke(8+p,1.2*s,2.5*Math.min(1.5,s)); break;
      }
      case 'dust': smoke(9,0.65*s,1.25,true); break;
      case 'ember': {
        const n=number(18,32);
        for(let i=0;i<n;i++) put(0,7,x+(this.random()-0.5)*s,y+this.random()*s,z+(this.random()-0.5)*s,
          (this.random()-0.5)*0.4,0.25+this.random()*0.55,(this.random()-0.5)*0.4,
          2+this.random()*3,0.05+this.random()*0.055,3,0.65,0.035,0,0.35,1,0,0.8);
        break;
      }
      case 'plasma':
        ring(1.7*s,0.56,0.12,2.8,4.8); glow(1.5*s,0.14,1.3,5,6,1);
        glow(1.8*s,0.8,0.035,1.4,2.6); streaks(38,5*s,0.9,0.1,3,5,22,true); break;
      case 'pickup': {
        const n=number(24,31), green=cr>=0;
        for(let i=0;i<n;i++) put(0,6,x,y+this.random()*0.9*s,z,0,0.1,0,1.3+this.random()*1.4,
          0.09+this.random()*0.12,green?0.2:4,green?4:2.1,green?0.6:0.13,0,0.3,1,0.4+this.random()*0.5,0.9);
        ring(1.1*s,0.65,2.8,1.6,0.2,true); break;
      }
      case 'casing': debris(count===undefined?1:count,2.8,true); break;
      case 'splash': {
        const n=number(36,96);
        for(let i=0;i<n;i++) {
          const a=i/n*TAU, v=(1.1+this.random()*1.8)*s;
          put(2,23,x+Math.cos(a)*0.12*s,y,z+Math.sin(a)*0.12*s,Math.cos(a)*v,
            (1.9+this.random()*1.6)*s,Math.sin(a)*v,0.55+this.random()*0.45,0.025+this.random()*0.02,
            0.7,1.8,2.2,9.8,0.001,0.026,0,0.6);
        }
        ring(0.95*s,0.9,0.25,0.7,1,true); smoke(2,0.5*s,0.65,true); break;
      }
      case 'warp': {
        glow(5.5*s,1.7,4,0.015,0.2,5,0.28,0.2,y+2.35*s,0.75);
        ring(2.1*s,1.5,3.4,0.03,0.22,true); glow(2*s,0.3,5,0.08,0.4,1,1,1,y+0.1);
        const n=number(74,96);
        for(let i=0;i<n;i++) {
          const a=this.random()*TAU, r=(0.7+this.random()*1.6)*s;
          put(2,24,x+Math.cos(a)*r,y+this.random()*2*s,z+Math.sin(a)*r,
            -Math.sin(a)*1.7,0.7+this.random()*1.7,Math.cos(a)*1.7,
            0.8+this.random()*0.9,0.025+this.random()*0.025,4,0.02,0.3,0,0.7,0.08,0,0.9,x,y,z);
        }
        break;
      }
    }
    // Also works for emit after update: upload is deferred until the next draw.
    for(let i=0;i<4;i++) this.batches[i].flush();
  }
  update(time,dt=0,camera) {
    if(this.disposed) return;
    this.time=time; this.uniforms.clock.value=time;
    const fog=this.scene.fog;
    if(fog) {
      this.uniforms.fogTint.value.copy(fog.color);
      this.uniforms.fogDensity.value=fog.isFogExp2?fog.density:1.5/Math.max(1,fog.far);
    } else this.uniforms.fogDensity.value=0;
    for(let i=0;i<4;i++) this.batches[i].flush();
  }
  clear() {
    if(this.disposed) return;
    for(let i=0;i<4;i++) this.batches[i].clear();
    this.seed=0x79a31e5b;
  }
  dispose() {
    if(this.disposed) return;
    for(let i=0;i<4;i++) this.batches[i].dispose();
    this.noise.dispose(); this.disposed=true;
  }
}
