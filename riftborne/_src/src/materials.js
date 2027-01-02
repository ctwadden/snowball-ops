/** UV-free detail for three.js r170 MeshStandardMaterial.
 * Call enrich once per shared material. All texture/weather uniforms stay live.
 * scale = tiles/metre; bump = relative relief; wear/wet/strength = 0..1.
 * Image RGB is sRGB albedo/height, not a pre-encoded normal map.
 */
import * as T from 'three';

const names = ['hull', 'deck', 'rock', 'ground'];
const means = Object.create(null);
const requests = Object.create(null);
const patched = new WeakMap();
const linear = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
function configure(texture, renderer) {
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = Math.min(8, renderer?.capabilities?.getMaxAnisotropy?.() || 8);
  texture.needsUpdate = true;
  return texture;
}
function neutral() {
  const data = new Uint8Array(4 * 4 * 4).fill(188);
  for (let i = 3; i < data.length; i += 4) data[i] = 255;
  return configure(new T.DataTexture(data, 4, 4, T.RGBAFormat));
}
export const surfaces = Object.fromEntries(names.map(name => [name, {value: neutral()}]));
for (const name of names) means[name] = {value: new T.Vector3().setScalar(linear(188 / 255))};
export const weather = {wet: {value: 0}, time: {value: 0}};

function imageMean(image) {
  // Measure in linear light, matching the GPU's sRGB sampler decoding.
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  ctx.drawImage(image, 0, 0, 128, 128);
  const pixels = ctx.getImageData(0, 0, 128, 128).data;
  const result = new T.Vector3();
  for (let i = 0; i < pixels.length; i += 4) {
    result.x += linear(pixels[i] / 255);
    result.y += linear(pixels[i + 1] / 255);
    result.z += linear(pixels[i + 2] / 255);
  }
  return result.multiplyScalar(1 / (128 * 128)).max(new T.Vector3(.002, .002, .002));
}
/** Resolves even for missing, failed or non-CORS images; keeps the last good map. */
export async function loadSurfaces(renderer, urls = {}) {
  await Promise.all(names.map(async name => {
    try {
      configure(surfaces[name].value, renderer);
      if (!urls?.[name]) return;
      const token = requests[name] = (requests[name] || 0) + 1;
      const texture = await new T.TextureLoader().setCrossOrigin('anonymous').loadAsync(urls[name]);
      let mean;
      try { mean = imageMean(texture.image); }
      catch { texture.dispose(); return; }
      if (requests[name] !== token) { texture.dispose(); return; }
      configure(texture, renderer);
      const old = surfaces[name].value;
      means[name].value.copy(mean);
      surfaces[name].value = texture;
      old.dispose();
    } catch { /* Neutral/previous texture remains usable. */ }
  }));
}

const varyings = `
varying highp vec3 rb_position;
varying highp vec3 rb_worldPosition;
varying vec3 rb_mappingNormal;
varying vec3 rb_worldNormal;
`;
const common = `
${varyings}
uniform sampler2D rb_surface;
uniform vec3 rb_mean;
uniform float rb_scale, rb_strength, rb_bump, rb_wear, rb_wet;
uniform float rb_weatherWet, rb_time;
float rb_hash(vec3 rb_p) {
  rb_p = fract(rb_p * 0.1031);
  rb_p += dot(rb_p, rb_p.yzx + 33.33);
  return fract((rb_p.x + rb_p.y) * rb_p.z);
}
float rb_noise(vec3 rb_p) {
  vec3 rb_i = floor(rb_p), rb_f = fract(rb_p);
  rb_f = rb_f * rb_f * (3.0 - 2.0 * rb_f);
  return mix(mix(mix(rb_hash(rb_i), rb_hash(rb_i + vec3(1.0,0.0,0.0)), rb_f.x),
                 mix(rb_hash(rb_i + vec3(0.0,1.0,0.0)), rb_hash(rb_i + vec3(1.0,1.0,0.0)), rb_f.x), rb_f.y),
             mix(mix(rb_hash(rb_i + vec3(0.0,0.0,1.0)), rb_hash(rb_i + vec3(1.0,0.0,1.0)), rb_f.x),
                 mix(rb_hash(rb_i + vec3(0.0,1.0,1.0)), rb_hash(rb_i + vec3(1.0,1.0,1.0)), rb_f.x), rb_f.y), rb_f.z);
}
vec3 rb_sample(vec3 rb_p, vec3 rb_weights) {
  // Scalar height differentiation below handles handedness of all six faces.
  return texture2D(rb_surface, rb_p.yz).rgb * rb_weights.x
       + texture2D(rb_surface, rb_p.zx).rgb * rb_weights.y
       + texture2D(rb_surface, rb_p.xy).rgb * rb_weights.z;
}
float rb_luma(vec3 rb_c) { return dot(rb_c, vec3(0.2126, 0.7152, 0.0722)); }
`;
const detail = `
vec3 rb_n = normalize(rb_mappingNormal);
vec3 rb_wn = normalize(rb_worldNormal);
#ifdef FLAT_SHADED
  rb_n = normalize(cross(dFdx(rb_position), dFdy(rb_position)));
  rb_wn = normalize(cross(dFdx(rb_worldPosition), dFdy(rb_worldPosition)));
#else
  #ifdef DOUBLE_SIDED
    rb_wn *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
#endif
vec3 rb_weights = abs(rb_n);
rb_weights *= rb_weights; rb_weights *= rb_weights; rb_weights *= rb_weights;
rb_weights /= max(dot(rb_weights, vec3(1.0)), 0.00001);
vec3 rb_p = rb_position * rb_scale;
float rb_macro = rb_noise(rb_p * 0.31 + vec3(7.1, 2.3, 9.4));
vec3 rb_tex = rb_sample(rb_p, rb_weights);
#ifndef RB_FAR
  // Incommensurate scale, rotated projection coordinates and spatial mixing
  // break the dominant repeating tile without an atlas or extra noise maps.
  vec3 rb_q = rb_p.zxy * 2.731 + vec3(0.37, 0.71, 0.19);
  rb_tex = mix(rb_tex, rb_sample(rb_q, rb_weights.zxy), 0.23 + 0.32 * rb_macro);
#endif
vec3 rb_ratio = rb_tex / max(rb_mean, vec3(0.002));
float rb_height = rb_luma(rb_ratio) - 1.0;
float rb_cavity = smoothstep(0.02, 0.32, -rb_height);
float rb_exposure = smoothstep(0.04, 0.26, rb_height);
float rb_chip = 0.0;
#ifndef RB_FAR
  rb_chip = clamp(rb_wear, 0.0, 1.0) * rb_exposure
          * smoothstep(0.53, 0.72, rb_noise(rb_p * 6.7 + 8.3));
#endif
float rb_up = smoothstep(0.48, 0.92, rb_wn.y);
float rb_water = clamp(rb_wet + rb_weatherWet, 0.0, 1.0);
float rb_pool = rb_up * rb_water * (1.0 - smoothstep(0.36, 0.57, rb_macro))
              * (1.0 - rb_cavity * 0.65);
float rb_film = rb_water * (0.38 + 0.62 * rb_up);
diffuseColor.rgb *= mix(vec3(1.0), clamp(rb_ratio, vec3(0.48), vec3(1.65)), rb_strength);
diffuseColor.rgb *= 1.0 - rb_strength * (0.055 * (1.0 - rb_macro) + rb_cavity * rb_wear * 0.21);
// Bare metal remains a small local accent; model paint and markings survive.
diffuseColor.rgb = mix(diffuseColor.rgb, max(diffuseColor.rgb * 1.12, vec3(0.48, 0.52, 0.55)), rb_chip * rb_strength * 0.65);
diffuseColor.rgb *= 1.0 - rb_film * 0.23 - rb_pool * 0.12;
`;
const shading = `
roughnessFactor = clamp(roughnessFactor + rb_strength * (-rb_height * 0.13 + rb_cavity * 0.13), 0.08, 1.0);
roughnessFactor = mix(roughnessFactor, 0.27, rb_chip * rb_strength);
roughnessFactor = mix(roughnessFactor, max(0.085, roughnessFactor * 0.45), rb_film);
roughnessFactor = mix(roughnessFactor, 0.075, rb_pool * 0.86);
metalnessFactor = mix(metalnessFactor, 0.82, rb_chip * rb_strength);
// A water film is dielectric, including over worn metal.
metalnessFactor *= 1.0 - rb_pool * 0.8;
`;
const normalPatch = `
#ifndef RB_FAR
  // Mikkelsen surface gradient in view space. No tangent basis, UVs, or
  // axis-specific normal swizzles. Existing normal-map patches run first.
  vec3 rb_dx = dFdx(-vViewPosition), rb_dy = dFdy(-vViewPosition);
  vec3 rb_rx = cross(rb_dy, normal), rb_ry = cross(normal, rb_dx);
  float rb_det = dot(rb_dx, rb_rx);
  vec3 rb_grad = (dFdx(rb_height) * rb_rx + dFdy(rb_height) * rb_ry)
              * sign(rb_det) / max(abs(rb_det), 0.00000001);
  float rb_distanceFade = 1.0 - smoothstep(7.0, 42.0, length(vViewPosition));
  float rb_footprint = max(length(dFdx(rb_p)), length(dFdy(rb_p)));
  float rb_pixelFade = 1.0 - smoothstep(0.025, 0.18, rb_footprint);
  rb_grad *= 0.012 * rb_bump * rb_strength * rb_distanceFade * rb_pixelFade;
  rb_grad /= max(1.0, length(rb_grad) / 0.48);
  normal = normalize(normal - rb_grad);
  // Sparse expanding rings; derivative-filtered, metre-scale world field.
  vec2 rb_rp = rb_worldPosition.xz * 5.0;
  vec2 rb_cell = floor(rb_rp);
  float rb_seed = rb_hash(vec3(rb_cell, 2.7));
  float rb_age = fract(rb_time * 0.73 + rb_seed);
  vec2 rb_delta = fract(rb_rp) - vec2(0.22 + 0.56 * rb_seed, 0.5);
  float rb_radius = length(rb_delta);
  float rb_ring = rb_radius - rb_age * 0.43;
  float rb_aa = max(0.014, fwidth(rb_radius) * 1.5);
  float rb_wave = sin(rb_ring * 100.0) * exp(-abs(rb_ring) / rb_aa)
               * (1.0 - rb_age) * smoothstep(0.02, 0.1, rb_age);
  vec3 rb_rain = vec3(rb_delta.x, 0.0, rb_delta.y) / max(rb_radius, 0.01);
  rb_rain = mat3(viewMatrix) * rb_rain;
  rb_rain -= normal * dot(normal, rb_rain);
  normal = normalize(normal + rb_rain * rb_wave * rb_up * rb_water
                   * (0.012 + 0.028 * rb_pool) * rb_distanceFade * rb_pixelFade);
#endif
`;

/** Idempotent, in-place enrichment. Repeated calls update uniforms/options. */
export function enrich(material, {surface = 'hull', space = 'object', scale = 1, strength = 1, bump = 1, wear = 0, wet = 0, far = false} = {}) {
  if (!material?.isMeshStandardMaterial) throw new TypeError('enrich requires a MeshStandardMaterial');
  if (!surfaces[surface]) surface = 'hull';
  let state = patched.get(material);
  if (!state) {
    const previousCompile = material.onBeforeCompile;
    const previousKey = material.customProgramCacheKey;
    const defaultKey = previousKey === T.Material.prototype.customProgramCacheKey;
    state = {uniforms: {}, surface, space, far};
    patched.set(material, state);
    material.onBeforeCompile = function(shader, renderer) {
      previousCompile.call(this, shader, renderer);
      Object.assign(shader.uniforms, state.uniforms, {
        rb_surface: surfaces[state.surface], rb_mean: means[state.surface],
        rb_weatherWet: weather.wet, rb_time: weather.time
      });
      shader.vertexShader = varyings + shader.vertexShader.replace('#include <project_vertex>', `
        #include <project_vertex>
        vec4 rb_local = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          rb_local = batchingMatrix * rb_local;
        #endif
        #ifdef USE_INSTANCING
          rb_local = instanceMatrix * rb_local;
        #endif
        rb_worldPosition = (modelMatrix * rb_local).xyz;
        rb_worldNormal = inverseTransformDirection(transformedNormal, viewMatrix);
        ${state.space === 'world' ? 'rb_position = rb_worldPosition; rb_mappingNormal = rb_worldNormal;' : 'rb_position = transformed; rb_mappingNormal = objectNormal;'}
      `);
      shader.fragmentShader = (state.far ? '#define RB_FAR\n' : '') + common + shader.fragmentShader;
      // Insert at the NEXT stock chunk: code appended by earlier hooks has
      // finished, including paving's assignment of diffuseColor and normals.
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <alphamap_fragment>', detail + '\n#include <alphamap_fragment>')
        .replace('#include <clearcoat_normal_fragment_begin>', normalPatch + '\n#include <clearcoat_normal_fragment_begin>')
        .replace('#include <lights_physical_fragment>', shading + '\n#include <lights_physical_fragment>')
        .replace('#include <aomap_fragment>', `#include <aomap_fragment>
          reflectedLight.indirectDiffuse *= 1.0 - rb_cavity * rb_strength * 0.27;
          reflectedLight.indirectSpecular *= 1.0 - rb_cavity * rb_strength * 0.12;
        `);
    };
    material.customProgramCacheKey = function() {
      const earlier = defaultKey ? previousCompile.toString() : previousKey.call(this);
      return earlier + '|rb-surface-v1|' + state.surface + '|' + state.space + '|' + !!state.far;
    };
  }
  const changed = state.surface !== surface || state.space !== space || state.far !== far;
  state.surface = surface; state.space = space; state.far = far;
  const values = {rb_scale: Math.max(.0001, scale), rb_strength: T.MathUtils.clamp(strength, 0, 1), rb_bump: Math.max(0, bump), rb_wear: wear, rb_wet: wet};
  for (const key in values) {
    if (state.uniforms[key]) state.uniforms[key].value = values[key];
    else state.uniforms[key] = {value: values[key]};
  }
  // Also refresh a live shader when changing only the surface slot.
  state.uniforms.rb_surface = surfaces[surface];
  state.uniforms.rb_mean = means[surface];
  if (changed || !state.compiledOnce) material.needsUpdate = true;
  state.compiledOnce = true;
  return material;
}
