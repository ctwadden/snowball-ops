import * as T from 'three'

// World-space mapping keeps scale and snow coverage consistent across merged scenery.
export function alpineSurfaces(loader,grain){
 const load=name=>{
  const t=loader.load(name+'.webp')
  t.wrapS=t.wrapT=T.MirroredRepeatWrapping
  t.anisotropy=2
  return t
 }
 const stone=load('stone'),metal=load('metal')
 function coat(mat,kind='station'){
  mat.customProgramCacheKey=()=> 'alpine16-'+kind
  mat.onBeforeCompile=s=>{
   s.uniforms.powderTex={value:grain};s.uniforms.rockTex={value:stone};s.uniforms.paintTex={value:metal}
   s.vertexShader='varying vec3 slopeP; varying vec3 slopeN;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    slopeP=(modelMatrix*vec4(position,1.)).xyz;
    slopeN=mat3(modelMatrix)*normal;`)
   const common=`
    varying vec3 slopeP;
    varying vec3 slopeN;
    uniform sampler2D powderTex;
    uniform sampler2D rockTex;
    uniform sampler2D paintTex;
    vec3 strata(vec3 pos,vec3 face){
     vec3 w=face*face;w*=w;w/=max(.0001,w.x+w.y+w.z);
     return w.z*texture2D(rockTex,vec2(pos.x,-pos.y)).rgb
       + w.x*texture2D(rockTex,vec2(pos.z,-pos.y)).rgb
       + w.y*texture2D(rockTex,pos.xz).rgb;
    }
   `
   const surface={
    ground:`
     vec2 run=slopeP.xz;
     float base=texture2D(powderTex,run*.069).r;
     float speck=texture2D(powderTex,run*.52+vec2(.26,.27)).r;
     float ice=texture2D(paintTex,run*1.5).r;
     float ridge=1.-smoothstep(.61,.9,face.y+.23*(base-.44));
     vec3 bed=vec3(0.);if(ridge>.001)bed=strata(slopeP*.096,face);
     vec3 snowAlbedo=diffuseColor.rgb*clamp(.49+.55*base+.51*speck+.39*(ice-.62),.46,1.32);
     diffuseColor.rgb=mix(snowAlbedo,bed*bed*vec3(.8,.93,1.1),ridge);
     float relief=.43*base+.21*speck+.13*ice;
     float glint=smoothstep(.73,.9,ice)*smoothstep(.49,.81,speck);
    `,
    ridge:`
     vec3 crag=strata(slopeP*.058,face);
     vec3 split=strata(slopeP*.195+vec3(.7,.2,.62),face);
     vec2 ridgeUV=slopeP.xz*.084+vec2(.7,.51)*slopeP.y*.092;
     float drift=texture2D(powderTex,ridgeUV).r;
     float grain=smoothstep(.31,.73,crag.r*.67+split.r*.33);
     float cap=smoothstep(.44,.77,face.y+.48*(grain-.47)+.15*drift+min(.18,slopeP.y*.0024));
     vec3 cliff=crag*crag*vec3(.72,.83,.94)*(.45+1.08*split);
     vec3 mantle=vec3(.63,.78,.94)*(.68+.52*drift+.11*grain);
     vec3 alpine=mix(cliff,mantle,cap);
     float cold=smoothstep(.12,.32,diffuseColor.b-diffuseColor.r)*(1.-smoothstep(.06,.45,diffuseColor.r));
     diffuseColor.rgb=mix(alpine,diffuseColor.rgb*(.53+split),cold*.94);
     float relief=.72*crag.r+.36*split.r+.13*drift;
     float glint=cap*.04;
    `,
    station:`
     vec2 uv=vec2(slopeP.x+slopeP.z,-slopeP.y);
     if(abs(face.y)>.66)uv=slopeP.xz;
     vec3 paint=texture2D(paintTex,uv*.21).rgb;
     float pit=texture2D(paintTex,uv*1.2).r;
     float dust=texture2D(powderTex,uv*.178).r;
     float bright=smoothstep(.64,.87,diffuseColor.b);
     float luminous=step(1.3,diffuseColor.r);
     float seam=1.-smoothstep(.02,.095,abs(fract(uv.y*.79+.07)-.5));
     float wet=clamp(1.-slopeP.y*.66+.85*(paint.r-.6),0.,1.);
     vec3 basePaint=diffuseColor.rgb*clamp(1.+3.8*(paint-.595)+1.9*(pit-.596),.39,1.48);
     basePaint*=1.-.12*seam*(1.-bright)-.25*wet;
     basePaint+=vec3(.14,.135,.12)*smoothstep(.635,.744,pit);
     float cap=clamp(bright*.48+smoothstep(.83,.97,face.y)*bright+.35*wet*smoothstep(.58,.88,dust),0.,1.);
     diffuseColor.rgb=mix(mix(basePaint,vec3(.62,.76,.91)*(.65+.54*dust),cap),diffuseColor.rgb,luminous);
     float relief=.19*pit+.24*paint.r+cap*.13*dust;
     float glint=.04*(1.-bright);
    `
   }[kind==='horizon'?'ridge':kind]
   s.fragmentShader=common+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 face=normalize(slopeN);
    ${surface}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    vec2 grad=vec2(dFdx(relief),dFdy(relief));
    normal=normalize(normal+vec3(clamp(grad*2.15,vec2(-.29),vec2(.29)),0.));`)
    .replace('#include <opaque_fragment>',`
     vec3 viewRay=normalize(vViewPosition);
     float rim=pow(1.-abs(dot(normal,viewRay)),3.);
     outgoingLight+=vec3(.045,.072,.105)*rim*(.45+diffuseColor.rgb);
     outgoingLight+=vec3(.85,.92,1.)*glint*max(0.,normal.y+.15);
     outgoingLight*=vec3(.97,.99,1.018);
     #include <opaque_fragment>`)
   // Only the far skyline fades into this high-altitude haze. Retain gameplay fog on cover.
   if(kind==='horizon')s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`
    #ifdef USE_FOG
     float h=smoothstep(5.,58.,slopeP.y);
     float a=1.-exp(-.68*fogDensity*fogDensity*vFogDepth*vFogDepth);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,a*(.86-.39*h));
    #endif`)
  }
 }
 return {metal,coat,dispose(){grain.dispose();metal.dispose();stone.dispose()}}
}

// Paint wear, stippled steel, frosted edges and the Lynx snow wrap share one program.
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
