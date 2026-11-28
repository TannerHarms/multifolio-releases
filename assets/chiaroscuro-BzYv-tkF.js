function e(t){"@babel/helpers - typeof";return e=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},e(t)}function t(t,n){if(e(t)!=`object`||!t)return t;var r=t[Symbol.toPrimitive];if(r!==void 0){var i=r.call(t,n||`default`);if(e(i)!=`object`)return i;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(n===`string`?String:Number)(t)}function n(n){var r=t(n,`string`);return e(r)==`symbol`?r:r+``}function r(e,t,r){return(t=n(t))in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var i=class extends Error{constructor(e,t,n){super(t),r(this,`code`,void 0),r(this,`details`,void 0),r(this,`name`,`EngineError`),this.code=e,this.details=n}},a=/ERROR:\s*\d+:(\d+):\s*(.*)/g;function o(e,t,n,r=e){let i=t.split(`
`),o=[`${e} shader "${r}" failed to compile.`],s=!1;for(let e of n.matchAll(a)){s=!0;let t=Number(e[1]);o.push(`
line ${t}: ${e[2]?.trim()??``}`);let n=Math.max(1,t-2),r=Math.min(i.length,t+2);for(let e=n;e<=r;e++){let n=e===t?`>`:` `;o.push(`${n} ${String(e).padStart(4)} | ${i[e-1]??``}`)}}return s||o.push(n.trim()),o.join(`
`)}var s={alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`};function c(e,t){let n=e.getContext(`webgl2`,{...s,...t});if(!n)throw new i(`webgl2-unsupported`,`WebGL2 is not available on this canvas (unsupported browser, or the canvas already has a different context).`);n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE);let r=n.getExtension(`EXT_color_buffer_float`)!==null,a=n.getExtension(`WEBGL_lose_context`),o=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,c={webgl2:!0,floatRenderable:r,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxFragmentUniformVectors:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),coarsePointer:o},l=!1,u=new Set,d=new Set,f=e=>{e.preventDefault(),l=!0;for(let e of[...u])e()},p=()=>{l=!1;for(let e of[...d])e()};return e.addEventListener(`webglcontextlost`,f),e.addEventListener(`webglcontextrestored`,p),{gl:n,canvas:e,capabilities:c,get lost(){return l},onLost(e){return u.add(e),()=>{u.delete(e)}},onRestored(e){return d.add(e),()=>{d.delete(e)}},loseContext(){a?.loseContext()},dispose(){e.removeEventListener(`webglcontextlost`,f),e.removeEventListener(`webglcontextrestored`,p),u.clear(),d.clear(),a?.loseContext()}}}var l=class{constructor(e){r(this,`gl`,void 0),r(this,`vao`,void 0),this.gl=e,this.vao=e.createVertexArray()}draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null)}dispose(){this.gl.deleteVertexArray(this.vao)}};function u(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement)return[e.naturalWidth,e.naturalHeight];if(typeof HTMLVideoElement<`u`&&e instanceof HTMLVideoElement)return[e.videoWidth,e.videoHeight];let t=e;return[t.width,t.height]}var d=class{constructor(e,t={}){r(this,`gl`,void 0),r(this,`options`,void 0),r(this,`texture`,void 0),r(this,`width`,0),r(this,`height`,0),r(this,`internalFormat`,void 0),r(this,`format`,void 0),r(this,`type`,void 0),this.gl=e,this.options=t;let n=e.createTexture();if(!n)throw new i(`invalid-config`,`gl.createTexture returned null`);this.texture=n,this.internalFormat=t.srgb?e.SRGB8_ALPHA8:e.RGBA8,this.format=e.RGBA,this.type=e.UNSIGNED_BYTE,this.applyParams()}applyParams(){let e=this.gl,{filter:t=`linear`,wrap:n=`clamp`,mipmaps:r=!1}=this.options;e.bindTexture(e.TEXTURE_2D,this.texture);let i=t===`nearest`?e.NEAREST:e.LINEAR,a=t===`nearest`?e.NEAREST:r?e.LINEAR_MIPMAP_LINEAR:e.LINEAR;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a);let o=n===`repeat`?e.REPEAT:e.CLAMP_TO_EDGE;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,o)}allocate(e,t,n,r,i){let a=this.gl;n!==void 0&&(this.internalFormat=n),a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,this.internalFormat,e,t,0,r??this.format,i??this.type,null),this.width=e,this.height=t}upload(e){let t=this.gl,[n,r]=u(e);if(n!==0&&r!==0){t.bindTexture(t.TEXTURE_2D,this.texture);try{n===this.width&&r===this.height?t.texSubImage2D(t.TEXTURE_2D,0,0,0,this.format,this.type,e):(t.texImage2D(t.TEXTURE_2D,0,this.internalFormat,this.format,this.type,e),this.width=n,this.height=r)}catch(e){throw e instanceof DOMException&&e.name===`SecurityError`?new i(`source-tainted`,`The source is cross-origin without CORS headers, so it cannot be uploaded to WebGL. Serve it with Access-Control-Allow-Origin and load it with crossOrigin="anonymous".`,e):e}this.options.mipmaps&&t.generateMipmap(t.TEXTURE_2D)}}bind(e){this.gl.activeTexture(this.gl.TEXTURE0+e),this.gl.bindTexture(this.gl.TEXTURE_2D,this.texture)}dispose(){this.gl.deleteTexture(this.texture)}},f=`// Brightness / saturation / contrast / tint in linear light.
void fx_adjust(inout FxCtx c, AdjustParams rest, AdjustParams peak) {
  AdjustParams p = adjust_resolve(rest, peak, c.mask);
  float l = dot(c.color.rgb, vec3(0.2126, 0.7152, 0.0722));   // Rec.709 luminance
  vec3 rgb = mix(vec3(l), c.color.rgb, p.saturation);           // > 1 extrapolates
  rgb = (rgb - 0.18) * p.contrast + 0.18;                       // pivot at linear mid-grey
  rgb = mix(rgb, rgb * p.tint, p.tintAmount) * p.brightness;
  c.color.rgb = max(rgb, 0.0);
}
`,p={type:`adjust`,label:`Adjust`,description:`Brightness, saturation, contrast and tint in linear light. The classic rest/active pair.`,params:[{name:`brightness`,type:`float`,default:1,driven:!0,min:0,max:2,step:.01,description:`Multiplier; 1 = unchanged.`},{name:`saturation`,type:`float`,default:1,driven:!0,min:0,max:2,step:.01,description:`0 = greyscale, 1 = unchanged, >1 boosts.`},{name:`contrast`,type:`float`,default:1,driven:!0,min:0,max:2,step:.01,description:`Around linear mid-grey.`},{name:`tint`,type:`color`,default:`#ffffff`,driven:!0,description:`Multiplied in by tintAmount.`},{name:`tintAmount`,type:`float`,default:0,driven:!0,min:0,max:1,step:.01}],glsl:()=>({body:f})},m=`// Mixes a Gaussian-blurred copy of the source (two separable pre-passes) into the colour.
// Every pre-pass output is passed in declaration order; only the last one is used here.
void fx_blur(
  inout FxCtx c, BlurParams rest, BlurParams peak, sampler2D pre_blurH, sampler2D pre_blurV
) {
  BlurParams p = blur_resolve(rest, peak, c.mask);
  vec4 blurred = texture(pre_blurV, c.uv);
  c.color.rgb = mix(c.color.rgb, blurred.rgb, clamp(p.amount, 0.0, 1.0));
}
`,h=`// 9-tap Gaussian along \`step\` (canvas UV per tap). Shared by blur-style pre-passes.
vec4 gaussian9(vec2 uv, vec2 step) {
  const float w0 = 0.2270270, w1 = 0.1945946, w2 = 0.1216216, w3 = 0.0540541, w4 = 0.0162162;
  vec4 acc = sampleInput(uv) * w0;
  acc += (sampleInput(uv + step) + sampleInput(uv - step)) * w1;
  acc += (sampleInput(uv + step * 2.0) + sampleInput(uv - step * 2.0)) * w2;
  acc += (sampleInput(uv + step * 3.0) + sampleInput(uv - step * 3.0)) * w3;
  acc += (sampleInput(uv + step * 4.0) + sampleInput(uv - step * 4.0)) * w4;
  return acc;
}
`,g=`${h}
vec4 prepass_blurH(vec2 uv, BlurParams p) {
  return gaussian9(uv, vec2(u_canvasTexel.x * p.radius * 0.25, 0.0));
}`,_=`${h}
vec4 prepass_blurV(vec2 uv, BlurParams p) {
  return gaussian9(uv, vec2(0.0, u_canvasTexel.y * p.radius * 0.25));
}`,v={type:`blur`,label:`Blur`,description:"Gaussian blur of the source in two half-resolution pre-passes. `amount` mixes it in; `radius` is taken from the active look.",params:[{name:`radius`,type:`float`,default:12,driven:!0,min:1,max:64,step:.5,description:`Blur radius in device pixels (the active value drives the pre-pass).`},{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01,description:`0 = sharp, 1 = fully blurred.`}],prepasses:[{id:`blurH`,input:`source`,scale:.5,body:g},{id:`blurV`,input:`blurH`,scale:.5,body:_}],glsl:()=>({body:m})},y=`// Chromatic aberration: red and blue sample the source shifted apart, radially from a centre or
// along a fixed direction. Applied as a difference so earlier effects survive where amount is 0.
void fx_chromatic(inout FxCtx c, ChromaticParams rest, ChromaticParams peak) {
  ChromaticParams p = chromatic_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  float a = radians(rest.angle);
  vec2 dir = rest.mode == 1 ? vec2(cos(a), sin(a)) : (c.p - rest.center * c.aspect);
  vec2 off = dir * p.amount / c.aspect;
  vec3 base = sampleSourceGrad(c.uv, dx, dy).rgb;
  float r = sampleSourceGrad(clamp(c.uv + off, 0.0, 1.0), dx, dy).r;
  float b = sampleSourceGrad(clamp(c.uv - off, 0.0, 1.0), dx, dy).b;
  c.color.rgb += vec3(r, base.g, b) - base;
}
`,b={type:`chromatic`,label:`Chromatic`,description:"Chromatic aberration: red and blue pull apart, radially from a centre (lens) or along a direction. Drive `amount` by a ripple for a passing shockwave.",params:[{name:`amount`,type:`float`,default:.01,neutral:0,driven:!0,min:0,max:.1,step:5e-4,description:`Channel offset in aspect units (radial mode scales with distance from the centre).`},{name:`mode`,type:`int`,default:`radial`,options:[`radial`,`direction`]},{name:`center`,type:`vec2`,default:[.5,.5],description:`Radial centre in canvas UV.`},{name:`angle`,type:`float`,default:0,min:0,max:360,step:1,description:`Direction mode, degrees.`}],glsl:()=>({body:y})},x=`// Displaces where the source is sampled. \`radial\` pushes away from a centre; \`edge\` pushes along the
// mask's gradient, which reads as a lens at the mask boundary (nice under a ripple ring).
// Put this first in the effect chain: it re-samples the source and discards earlier colour changes.
void fx_displace(inout FxCtx c, DisplaceParams rest, DisplaceParams peak) {
  DisplaceParams p = displace_resolve(rest, peak, c.mask);
  vec2 g = vec2(dFdx(c.mask), dFdy(c.mask));      // derivatives outside any branch
  float gLen = length(g);
  vec2 edgeDir = gLen > 1e-6 ? g / gLen : vec2(0.0);
  float edgeStrength = clamp(gLen * rest.edgeGain, 0.0, 1.0);
  vec2 radial = c.p - rest.center * c.aspect;
  vec2 dir = rest.mode == 1 ? edgeDir * edgeStrength : radial;
  vec2 uv = c.uv - (dir * p.amount) / c.aspect;
  c.color = sampleSource(clamp(uv, 0.0, 1.0));
}
`,S={type:`displace`,label:`Displace`,description:"Shifts where the source is sampled: `radial` pushes away from a centre, `edge` bends along the mask boundary like a lens. Place it first in the chain.",params:[{name:`amount`,type:`float`,default:.05,neutral:0,driven:!0,min:-.5,max:.5,step:.005,description:`Displacement in aspect units (negative pulls inward).`},{name:`center`,type:`vec2`,default:[.5,.5],description:`Radial centre in canvas UV.`},{name:`mode`,type:`int`,default:`radial`,options:[`radial`,`edge`],description:"`edge` follows the gradient of the mask."},{name:`edgeGain`,type:`float`,default:40,min:1,max:200,step:1,description:`How sharp a mask edge must be to reach full strength (edge mode).`}],glsl:()=>({body:x})},C=`// Ordered (Bayer 4x4) dithering to \`levels\` per channel in cells of \`scale\` device pixels.
const int DITHER_BAYER[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float ditherThreshold(vec2 px) {
  ivec2 q = ivec2(mod(floor(px), 4.0));
  return (float(DITHER_BAYER[q.y * 4 + q.x]) + 0.5) / 16.0;
}
void fx_dither(inout FxCtx c, DitherParams rest, DitherParams peak) {
  DitherParams p = dither_resolve(rest, peak, c.mask);
  float t = ditherThreshold(c.uv * u_resolution / max(rest.scale, 1.0));
  float steps = max(rest.levels, 2.0) - 1.0;
  vec3 srgb = linearToSrgb(clamp(c.color.rgb, 0.0, 1.0));
  vec3 q = clamp(floor(srgb * steps + t) / steps, 0.0, 1.0);
  c.color.rgb = mix(c.color.rgb, srgbToLinear3(q), p.amount);
}
`,w={type:`dither`,label:`Dither`,description:"Ordered (Bayer) dithering to a few levels per channel, in cells of `scale` device pixels.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`levels`,type:`float`,default:4,min:2,max:16,step:1,description:`Levels per channel.`},{name:`scale`,type:`float`,default:2,min:1,max:12,step:1,description:`Dither cell size in device pixels.`}],glsl:()=>({body:C})},T=`// Maps luminance onto a shadow-to-highlight ramp (two colours); \`gamma\` shapes the midtones.
void fx_duotone(inout FxCtx c, DuotoneParams rest, DuotoneParams peak) {
  DuotoneParams p = duotone_resolve(rest, peak, c.mask);
  float t = pow(clamp(luminance(c.color.rgb), 0.0, 1.0), max(rest.gamma, 0.05));
  vec3 tone = mix(p.shadow, p.highlight, t);
  c.color.rgb = mix(c.color.rgb, tone, p.amount);
}
`,E={type:`duotone`,label:`Duotone`,description:`Maps luminance onto a shadow-to-highlight ramp of two colours.`,params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`shadow`,type:`color`,default:`#1b1f3a`,driven:!0},{name:`highlight`,type:`color`,default:`#ffb36b`,driven:!0},{name:`gamma`,type:`float`,default:.6,min:.2,max:2,step:.01,description:`Midtone placement (lower = brighter).`}],glsl:()=>({body:T})},D=`// Sobel edges of the source drawn as ink, over the image or on paper (\`paperMix\`).
float edgesLum(vec2 uv, vec2 dx, vec2 dy) {
  return luminance(sampleSourceGrad(clamp(uv, 0.0, 1.0), dx, dy).rgb);
}
void fx_edges(inout FxCtx c, EdgesParams rest, EdgesParams peak) {
  EdgesParams p = edges_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  vec2 t = c.texel * max(rest.width, 0.5);
  float tl = edgesLum(c.uv + vec2(-t.x, -t.y), dx, dy), tc = edgesLum(c.uv + vec2(0.0, -t.y), dx, dy);
  float tr = edgesLum(c.uv + vec2(t.x, -t.y), dx, dy), ml = edgesLum(c.uv + vec2(-t.x, 0.0), dx, dy);
  float mr = edgesLum(c.uv + vec2(t.x, 0.0), dx, dy), bl = edgesLum(c.uv + vec2(-t.x, t.y), dx, dy);
  float bc = edgesLum(c.uv + vec2(0.0, t.y), dx, dy), br = edgesLum(c.uv + vec2(t.x, t.y), dx, dy);
  float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
  float gy = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);
  float mag = length(vec2(gx, gy)) * rest.gain;
  float line = smoothstep(rest.threshold, rest.threshold + 0.25, mag);
  vec3 ground = mix(c.color.rgb, p.paper, p.paperMix);
  vec3 sketch = mix(ground, p.ink, line);
  c.color.rgb = mix(c.color.rgb, sketch, p.amount);
}
`,ee={type:`edges`,label:`Edges`,description:"Sobel edges of the source drawn as ink, over the image or on paper (`paperMix`). Drive `amount` for a sketch that fills in with the photo under the cursor.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`threshold`,type:`float`,default:.2,min:0,max:1,step:.01,description:`Edge strength needed for a line.`},{name:`gain`,type:`float`,default:2,min:.5,max:8,step:.1},{name:`width`,type:`float`,default:1,min:.5,max:4,step:.1,description:`Sample spacing in device pixels.`},{name:`ink`,type:`color`,default:`#1a1a1a`,driven:!0},{name:`paper`,type:`color`,default:`#f6f1e7`,driven:!0},{name:`paperMix`,type:`float`,default:1,driven:!0,min:0,max:1,step:.01,description:`0 = ink over the image, 1 = ink on paper.`}],glsl:()=>({body:D})},te=`// Digital glitch: horizontal bands jump sideways with the channels split, \`speed\` times a second;
// some bands become solid blocks. Applied as a difference so earlier effects survive elsewhere.
void fx_glitch(inout FxCtx c, GlitchParams rest, GlitchParams peak) {
  GlitchParams p = glitch_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  float frame = floor(c.time * rest.speed);
  float band = floor(c.uv.y * max(rest.bands, 1.0));
  float live = step(1.0 - rest.density, hash12(vec2(band, frame)));
  float shift = (hash12(vec2(band + 7.0, frame)) - 0.5) * 2.0 * p.amount * live;
  float split = p.amount * 0.3 * live;
  vec2 uv = vec2(fract(c.uv.x + shift), c.uv.y);
  vec3 base = sampleSourceGrad(c.uv, dx, dy).rgb;
  float r = sampleSourceGrad(vec2(fract(uv.x + split), uv.y), dx, dy).r;
  float g = sampleSourceGrad(uv, dx, dy).g;
  float b = sampleSourceGrad(vec2(fract(uv.x - split), uv.y), dx, dy).b;
  c.color.rgb += vec3(r, g, b) - base;
  float block = step(1.0 - rest.density * 0.5, hash12(vec2(band + 3.0, frame + floor(c.uv.x * 6.0)))) * live;
  c.color.rgb = mix(c.color.rgb, p.blockColor, block * smoothstep(0.0, 0.2, p.amount) * 0.8);
}
`,ne=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&`rest`in e&&`active`in e,O=(e,t)=>e===void 0?t!==0:ne(e)?e.rest!==0||e.active!==0:e!==0,re={type:`glitch`,label:`Glitch`,description:"Horizontal bands jump sideways with the channels split, some turning into solid blocks. Drive `amount` by a click ripple for a burst.",params:[{name:`amount`,type:`float`,default:.05,neutral:0,driven:!0,min:0,max:.3,step:.001,description:`Jump distance as a share of the width.`},{name:`bands`,type:`float`,default:24,min:2,max:120,step:1},{name:`density`,type:`float`,default:.35,min:0,max:1,step:.01,description:`Share of bands that jump each step.`},{name:`speed`,type:`float`,default:12,min:0,max:60,step:1,description:`Steps per second.`},{name:`blockColor`,type:`color`,default:`#e8f2ff`,driven:!0}],animated:e=>O(e.amount,.05)&&(typeof e.speed!=`number`||e.speed>0),glsl:()=>({body:te})},k=`// Bloom: bright parts of the source, blurred in pre-passes, added back under the mask.
void fx_glow(
  inout FxCtx c, GlowParams rest, GlowParams peak,
  sampler2D pre_glowBright, sampler2D pre_glowH, sampler2D pre_glowV
) {
  GlowParams p = glow_resolve(rest, peak, c.mask);
  vec3 bloom = texture(pre_glowV, c.uv).rgb * p.tint;
  c.color.rgb += bloom * p.intensity;
}
`,ie=`
vec4 prepass_glowBright(vec2 uv, GlowParams p) {
  vec3 c = sampleInput(uv).rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float k = max(l - p.threshold, 0.0) / max(1.0 - p.threshold, 1e-3);
  return vec4(c * k, 1.0);
}`,ae=`${h}
vec4 prepass_glowH(vec2 uv, GlowParams p) {
  return gaussian9(uv, vec2(u_canvasTexel.x * p.radius * 0.25, 0.0));
}`,A=`${h}
vec4 prepass_glowV(vec2 uv, GlowParams p) {
  return gaussian9(uv, vec2(0.0, u_canvasTexel.y * p.radius * 0.25));
}`,j={type:`glow`,label:`Glow`,description:"Bloom from the bright parts of the source (threshold, blur, add). Drive `intensity` by the mask to light up highlights under the cursor.",params:[{name:`threshold`,type:`float`,default:.5,min:0,max:1,step:.01,description:`Luminance (linear) above which pixels bloom.`},{name:`radius`,type:`float`,default:24,driven:!0,min:1,max:96,step:1,description:`Bloom radius in device pixels (active value drives the pre-pass).`},{name:`intensity`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:4,step:.01},{name:`tint`,type:`color`,default:`#ffffff`,driven:!0}],prepasses:[{id:`glowBright`,input:`source`,scale:.5,body:ie},{id:`glowH`,input:`glowBright`,scale:.5,body:ae},{id:`glowV`,input:`glowH`,scale:.5,body:A}],glsl:()=>({body:k})},oe=`// Film grain: hashed noise in cells of \`size\` device pixels, changing \`speed\` times per second,
// stronger in the shadows by \`shadows\`. \`colored\` gives each channel its own grain.
void fx_grain(inout FxCtx c, GrainParams rest, GrainParams peak) {
  GrainParams p = grain_resolve(rest, peak, c.mask);
  vec2 cell = floor(c.uv * u_resolution / max(rest.size, 1.0));
  float frame = floor(c.time * rest.speed);
  vec2 key = cell + frame * 17.31;
  float lum = clamp(luminance(c.color.rgb), 0.0, 1.0);
  float weight = mix(1.0, 1.0 - lum, rest.shadows);
  vec3 n = rest.colored
    ? vec3(hash12(key + 3.0), hash12(key + 7.0), hash12(key + 11.0)) - 0.5
    : vec3(hash12(key) - 0.5);
  c.color.rgb = max(c.color.rgb + n * p.amount * weight, 0.0);
}
`,se=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&`rest`in e&&`active`in e,ce=(e,t)=>e===void 0?t!==0:se(e)?e.rest!==0||e.active!==0:e!==0,le={type:`grain`,label:`Grain`,description:"Film grain that changes `speed` times a second, stronger in the shadows.",params:[{name:`amount`,type:`float`,default:.12,neutral:0,driven:!0,min:0,max:.6,step:.005},{name:`size`,type:`float`,default:1.5,min:1,max:8,step:.5,description:`Grain size in device pixels.`},{name:`speed`,type:`float`,default:24,min:0,max:60,step:1,description:`Changes per second (0 = still).`},{name:`shadows`,type:`float`,default:.6,min:0,max:1,step:.01,description:`How much more grain the shadows get.`},{name:`colored`,type:`bool`,default:!1}],animated:e=>ce(e.amount,.12)&&(typeof e.speed!=`number`||e.speed>0),glsl:()=>({body:oe})},ue=`// Dot screen: dots on a grid rotated by \`angle\` grow with the darkness of the source there.
// \`colored\` inks the dots in the source colour instead of \`ink\`.
void fx_halftone(inout FxCtx c, HalftoneParams rest, HalftoneParams peak) {
  HalftoneParams p = halftone_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  float a = radians(rest.angle);
  mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
  float pitch = max(rest.pitch, 1.0);
  vec2 g = (R * (c.uv * u_resolution)) / pitch;
  vec2 cell = floor(g);
  vec2 f = g - cell - 0.5;
  vec2 centerUv = clamp((transpose(R) * ((cell + 0.5) * pitch)) / u_resolution, 0.0, 1.0);
  vec4 src = sampleSourceGrad(centerUv, dx, dy);
  float dark = 1.0 - pow(clamp(luminance(src.rgb), 0.0, 1.0), 1.0 / 2.2);
  float r = sqrt(dark) * 0.7071;   // full coverage at black
  float d = length(f);
  float aa = max(fwidth(d), 1e-4);
  float spot = 1.0 - smoothstep(r - aa, r + aa, d);
  vec3 inkColor = rest.colored ? src.rgb : p.ink;
  vec3 screen = mix(p.paper, inkColor, spot);
  c.color.rgb = mix(c.color.rgb, screen, p.amount);
}
`,de={type:`halftone`,label:`Halftone`,description:"Dot screen: dots on a rotated grid grow with the darkness of the source. `colored` inks the dots in the source colour.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01,description:`0 = image, 1 = full screen.`},{name:`pitch`,type:`float`,default:7,min:2,max:40,step:.5,description:`Dot spacing in device pixels.`},{name:`angle`,type:`float`,default:45,min:0,max:180,step:1,description:`Screen angle in degrees.`},{name:`ink`,type:`color`,default:`#141414`,driven:!0},{name:`paper`,type:`color`,default:`#f4efe4`,driven:!0},{name:`colored`,type:`bool`,default:!1,description:`Ink the dots in the source colour.`}],glsl:()=>({body:ue})},M=`// Blends a second asset (line art, texture, logo) over the current colour, driven by the mask.
// \`fit\` 0 = match the base source's crop, 1 = cover the canvas on its own.
// \`blend\` 0 normal, 1 add, 2 screen, 3 multiply. The layer's alpha always gates the blend.
void fx_layer(inout FxCtx c, LayerParams rest, LayerParams peak, sampler2D tex_image, vec4 fit_image) {
  LayerParams p = layer_resolve(rest, peak, c.mask);
  vec2 uv = rest.fit == 1 ? c.uv * fit_image.xy + fit_image.zw : c.uv * u_srcScale + u_srcOffset;
  vec4 l = texture(tex_image, uv);
  vec3 tinted = l.rgb * p.tint;
  vec3 blended;
  if (rest.blend == 1) blended = c.color.rgb + tinted;
  else if (rest.blend == 2) blended = 1.0 - (1.0 - c.color.rgb) * (1.0 - tinted);
  else if (rest.blend == 3) blended = c.color.rgb * tinted;
  else blended = tinted;
  c.color.rgb = mix(c.color.rgb, blended, clamp(p.opacity, 0.0, 1.0) * l.a);
}
`,N={type:`layer`,label:`Layer`,description:"Blends a second image (line art, texture, logo) over the picture. Drive `opacity` by the mask to reveal a hidden layer under the cursor.",params:[{name:`image`,type:`texture`,default:``,description:`URL or element of the layer image (transparent PNG/SVG works best).`},{name:`fit`,type:`int`,default:`match`,options:[`match`,`cover`],description:"`match` shares the base image crop (same aspect); `cover` fits the layer itself."},{name:`blend`,type:`int`,default:`screen`,options:[`normal`,`add`,`screen`,`multiply`]},{name:`opacity`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`tint`,type:`color`,default:`#ffffff`,driven:!0}],glsl:()=>({body:M})},fe=`// Draws the automaton state from the lifeSim pre-pass: living cells (and the afterglow of dead
// ones) as squares or discs inset by \`gap\`, and optionally written into the mask so the effects
// after this one light up wherever life is. Driven params read the mask at the cell centre.
void fx_life(
  inout FxCtx c, LifeParams rest, LifeParams peak, sampler2D pre_lifeSim, sampler2D data_stamps
) {
  vec2 grid = vec2(textureSize(pre_lifeSim, 0));
  vec2 q = c.uv * grid;
  vec2 cell = floor(q);
  vec2 f = fract(q);
  float pxq = max(fwidth(q.x), 1e-5);
  vec2 centerUv = (cell + 0.5) / grid;
  vec4 s = textureLod(pre_lifeSim, centerUv, 0.0);
  float alive = s.r;
  float glow = max(alive, s.g);
  float m = maskAt(centerUv, c.maskRemap);
  LifeParams p = life_resolve(rest, peak, m);

  float r = 0.5 - clamp(p.gap, 0.0, 0.95) * 0.5;
  vec2 e = abs(f - 0.5);
  float d = rest.shape == 1 ? length(e) : max(e.x, e.y);
  float cov = 1.0 - smoothstep(r - pxq, r + pxq, d);

  c.color.rgb = mix(c.color.rgb, p.cellColor, cov * glow * p.opacity);
  if (rest.writeMask) c.mask = glow;
}
`,pe={glider:[`.#.`,`..#`,`###`],spaceship:[`.#..#`,`#....`,`#...#`,`####.`],pentomino:[`.##`,`##.`,`.#.`],acorn:[`.#.....`,`...#...`,`##..###`],pulsar:[`..###...###..`,`.............`,`#....#.#....#`,`#....#.#....#`,`#....#.#....#`,`..###...###..`,`.............`,`..###...###..`,`#....#.#....#`,`#....#.#....#`,`#....#.#....#`,`.............`,`..###...###..`],gun:[`........................#...........`,`......................#.#...........`,`............##......##............##`,`...........#...#....##............##`,`##........#.....#...##..............`,`##........#...#.##....#.#...........`,`..........#.....#.......#...........`,`...........#...#....................`,`............##......................`]},P=[`glider`,`spaceship`,`pentomino`,`acorn`,`pulsar`,`gun`,`random`];function F(e,t,n,r,i,a,o,s){let c,l,u;if(r===`random`){l=7,u=7,c=[];for(let e=0;e<u;e++)for(let t=0;t<l;t++)o()<.5&&c.push([t,e])}else{let e=pe[r]??pe.glider;u=e.length,l=e[0].length,c=[],e.forEach((e,t)=>{for(let n=0;n<e.length;n++)e[n]===`#`&&c.push([n,t])})}let d=Math.floor(o()*4),f=o()<.5,p=(e,t)=>{f&&(e=l-1-e);for(let n=0;n<d;n++){let n=e;e=t,t=-n}return[e,t]},m=1/0,h=1/0,g=-1/0,_=-1/0,v=c.map(([e,t])=>p(e,t)),y=[p(0,0),p(l-1,0),p(0,u-1),p(l-1,u-1)];for(let[e,t]of y)m=Math.min(m,e),g=Math.max(g,e),h=Math.min(h,t),_=Math.max(_,t);let b=Math.round(i-(m+g)/2),x=Math.round(a-(h+_)/2),S=(r,i,a)=>{if(s)r=(r%t+t)%t,i=(i%n+n)%n;else if(r<0||i<0||r>=t||i>=n)return;e[(i*t+r)*4]=Math.max(e[(i*t+r)*4],a)};for(let e=h-1;e<=_+1;e++)for(let t=m-1;t<=g+1;t++)S(b+t,x+e,128);for(let[e,t]of v)S(b+e,x+t,255)}var me=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function he(e,t){let n=Math.max(me(e.scale,28),1);return[Math.round(t[0]*n),Math.round(t[1]*n)]}function I(e,t){let n=t,r=null,i=0,a=0,o=!1,s=!1,c=12345,l=()=>(c=c*1664525+1013904223>>>0,c/4294967296),u=()=>typeof n.stampTrigger==`string`?n.stampTrigger:`click`,d=t=>{let[s,c]=e.dataSize(`stamps`);if(s===0||c===0)return;(!r||s!==i||c!==a)&&(r=new Uint8Array(s*c*4),i=s,a=c);let[u,d]=e.resolveUv(t),f=typeof n.stamp==`string`?n.stamp:`glider`;F(r,s,c,f,u*s,d*c,l,n.wrap!==!1),o=!0,e.requestRender()},f=e=>{let t=u();if(t!==`click`&&t!==`both`)return;let n=e;d({clientX:n.clientX,clientY:n.clientY})};return e.pointerTarget?.addEventListener(`click`,f),{update(e,t,n){o&&r?(n(`stamps`,r,i,a),o=!1,s=!0):s&&r&&(r.fill(0),n(`stamps`,r,i,a),s=!1)},trigger:d,configure(e){n=e},isIdle:()=>!o&&!s,dispose(){e.pointerTarget?.removeEventListener(`click`,f)}}}var L={type:`life`,label:`Life`,description:"A cellular automaton (Conway's Life and relatives) on a grid of cells. Starts from a random soup of `density`; the `seedFrom` mask sows living cells (the cursor, a click ripple). Living cells are drawn as an overlay (`opacity`) and, with `writeMask`, become the mask for the effects that follow, so life can reveal the image cell by cell.",params:[{name:`scale`,type:`float`,default:28,min:4,max:120,step:1,description:`Cells per aspect unit.`},{name:`rule`,type:`int`,default:`life`,options:[`life`,`highlife`,`seeds`,`daynight`,`maze`,`coral`,`anneal`,`custom`],description:"Rule set: Life B3/S23, HighLife B36/S23, Seeds B2/S, Day & Night B3678/S34678, Maze B3/S12345, Coral B3/S45678, Anneal B4678/S35678, or `born`/`survive` bitmasks."},{name:`born`,type:`int`,default:8,min:0,max:511,step:1,description:`Custom rule: bit n set = a dead cell with n neighbours is born.`},{name:`survive`,type:`int`,default:12,min:0,max:511,step:1,description:`Custom rule: bit n set = a living cell with n neighbours survives.`},{name:`speed`,type:`float`,default:8,min:0,max:60,step:.5,description:`Generations per second (0 freezes).`},{name:`density`,type:`float`,default:.3,min:0,max:1,step:.01,description:`Share of cells alive in the initial soup (0 = empty; sow with the mask).`},{name:`seed`,type:`float`,default:0,min:0,max:100,step:1,description:`Changing it re-sows the soup.`},{name:`wrap`,type:`bool`,default:!0,description:`Wrap around the edges (a torus).`},{name:`seedFrom`,type:`mask`,default:`main`,description:"Named mask that sows living cells where it exceeds `seedThreshold`."},{name:`seedThreshold`,type:`float`,default:.5,min:.05,max:1,step:.05},{name:`stamp`,type:`int`,default:`glider`,options:P,description:`Pattern a click stamps into the grid (random orientation): a glider, a lightweight spaceship, the R-pentomino, an acorn, a pulsar, a Gosper glider gun, or a random burst.`},{name:`stampTrigger`,type:`int`,default:`click`,options:[`click`,`manual`,`both`,`off`],description:"`click` on the pointer target, `manual` only via `engine.trigger(id)`, or both."},{name:`trail`,type:`float`,default:.5,min:.01,max:5,step:.01,description:`Seconds for a dead cell to fade (the afterglow).`},{name:`opacity`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01,description:`Overlay strength of the living cells.`},{name:`cellColor`,type:`color`,default:`#8ef0c8`,driven:!0},{name:`gap`,type:`float`,default:.15,driven:!0,min:0,max:.9,step:.01,description:`Border around each cell as a share of the cell.`},{name:`shape`,type:`int`,default:`square`,options:[`square`,`disc`]},{name:`writeMask`,type:`bool`,default:!0,description:"Write the living cells (with afterglow) into the mask for the effects that follow (`mask: { inherit: true }`)."}],prepasses:[{id:`lifeSim`,input:`source`,feedback:!0,filter:`nearest`,size:he,body:`
// Born / survive bitmasks by neighbour count for the named rules.
ivec2 lifeRule(int rule, int born, int survive) {
  if (rule == 0) return ivec2(8, 12);      // Life        B3/S23
  if (rule == 1) return ivec2(72, 12);     // HighLife    B36/S23
  if (rule == 2) return ivec2(4, 0);       // Seeds       B2/S
  if (rule == 3) return ivec2(456, 472);   // Day & Night B3678/S34678
  if (rule == 4) return ivec2(8, 62);      // Maze        B3/S12345
  if (rule == 5) return ivec2(8, 496);     // Coral       B3/S45678
  if (rule == 6) return ivec2(464, 488);   // Anneal      B4678/S35678
  return ivec2(born, survive);
}
float lifeAt(vec2 cell, vec2 grid, bool wrap) {
  if (wrap) cell = mod(cell, grid);
  else if (any(lessThan(cell, vec2(0.0))) || any(greaterThanEqual(cell, grid))) return 0.0;
  return texture(u_prev, (cell + 0.5) / grid).r;
}
vec4 prepass_lifeSim(vec2 uv, LifeParams p) {
  vec2 grid = u_resolution;
  vec2 cell = floor(uv * grid);
  vec4 prev = texture(u_prev, uv);
  float tag = floor(mod(p.seed, 250.0)) / 255.0 + 1.0 / 255.0;
  bool live = prev.a > 0.25 && abs(prev.b - tag) < 0.002;
  float alive = prev.r;
  float fade = prev.g;
  float parityNow = mod(floor(u_time * p.speed), 2.0);
  if (!live) {
    alive = hash12(cell + p.seed * 7.13) < p.density ? 1.0 : 0.0;
    fade = alive;
  } else if ((prev.a > 0.75 ? 1.0 : 0.0) != parityNow) {
    int n = 0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        if (i == 0 && j == 0) continue;
        n += lifeAt(cell + vec2(float(i), float(j)), grid, p.wrap) > 0.5 ? 1 : 0;
      }
    }
    ivec2 rule = lifeRule(p.rule, p.born, p.survive);
    bool next = alive > 0.5 ? ((rule.y >> n) & 1) == 1 : ((rule.x >> n) & 1) == 1;
    alive = next ? 1.0 : 0.0;
  }
  // Click stamps (one frame): 255 sets a cell, 128 clears it.
  float stamp = texture(data_stamps, uv).r;
  if (stamp > 0.9) alive = 1.0;
  else if (stamp > 0.4) alive = 0.0;
  fade = alive > 0.5 ? 1.0 : fade * exp(-clamp(u_dt, 0.0, 0.1) / max(p.trail, 1e-3));
  float m = maskChannel((cell + 0.5) / grid, p.seedFrom);
  if (m > p.seedThreshold) {
    alive = 1.0;
    fade = 1.0;
  }
  return vec4(alive, fade, tag, parityNow > 0.5 ? 1.0 : 0.5);
}`}],data:[{id:`stamps`,size:he,runtime:!0}],animated:e=>typeof e.speed!=`number`||e.speed>0,createRuntime:I,glsl:()=>({body:fe})},ge=`// Blocks of the source colour, \`size\` device pixels across (1 or less leaves the image alone),
// mixed over the image by \`amount\`.
// With \`maskSampling\` = cell the mask is read at the block centre so whole blocks switch together.
void fx_pixelate(inout FxCtx c, PixelateParams rest, PixelateParams peak) {
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  vec2 restBlock = max(rest.size, 1.0) * c.texel;
  vec2 restCenter = clamp((floor(c.uv / restBlock) + 0.5) * restBlock, 0.0, 1.0);
  float m = rest.maskSampling == 1 ? maskAt(restCenter, c.maskRemap) : c.mask;
  PixelateParams p = pixelate_resolve(rest, peak, m);
  vec2 block = max(p.size, 1.0) * c.texel;
  vec2 center = clamp((floor(c.uv / block) + 0.5) * block, 0.0, 1.0);
  vec4 blocky = sampleSourceGrad(center, dx, dy);
  c.color = mix(c.color, blocky, smoothstep(1.0, 2.0, p.size) * p.amount);
  c.mask = m;
}
`,_e={type:`pixelate`,label:`Pixelate`,description:"Blocks of the source colour, `size` device pixels across (1 = off). Re-samples the source: place it first.",params:[{name:`size`,type:`float`,default:12,neutral:0,driven:!0,min:0,max:80,step:.5,description:`Block size in device pixels.`},{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01,description:"Mix of the blocks over the image. Drive this (with a fixed `size`) to blend blocks in smoothly; driving `size` instead shrinks them."},{name:`maskSampling`,type:`int`,default:`pixel`,options:[`pixel`,`cell`],description:"`cell` reads the mask at the block centre so whole blocks switch together."}],glsl:()=>({body:ge})},ve=`// Quantises each channel (in sRGB) to \`levels\` steps.
void fx_posterize(inout FxCtx c, PosterizeParams rest, PosterizeParams peak) {
  PosterizeParams p = posterize_resolve(rest, peak, c.mask);
  float levels = max(p.levels, 2.0);
  vec3 srgb = linearToSrgb(clamp(c.color.rgb, 0.0, 1.0));
  vec3 q = clamp(floor(srgb * (levels - 0.001)) / (levels - 1.0), 0.0, 1.0);
  c.color.rgb = mix(c.color.rgb, srgbToLinear3(q), p.amount);
}
`,ye={type:`posterize`,label:`Posterize`,description:"Quantises each colour channel to `levels` steps.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`levels`,type:`float`,default:5,driven:!0,min:2,max:32,step:1}],glsl:()=>({body:ve})},be=`// CRT-style scanlines every \`pitch\` device pixels, plus an optional RGB subpixel mask.
void fx_scanlines(inout FxCtx c, ScanlinesParams rest, ScanlinesParams peak) {
  ScanlinesParams p = scanlines_resolve(rest, peak, c.mask);
  vec2 px = c.uv * u_resolution;
  float s = 0.5 + 0.5 * cos(6.2831853 * px.y / max(rest.pitch, 1.0));
  float line = pow(s, max(rest.sharpness, 0.1));
  c.color.rgb *= mix(1.0, line, p.amount);
  int sub = int(mod(floor(px.x / max(rest.subpixel, 1.0)), 3.0));
  vec3 cellMask = sub == 0 ? vec3(1.0, 0.7, 0.7) : sub == 1 ? vec3(0.7, 1.0, 0.7) : vec3(0.7, 0.7, 1.0);
  c.color.rgb *= mix(vec3(1.0), cellMask, p.amount * rest.rgbMask);
}
`,xe={type:`scanlines`,label:`Scanlines`,description:"CRT-style scanlines every `pitch` device pixels, with an optional RGB subpixel mask.",params:[{name:`amount`,type:`float`,default:.5,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`pitch`,type:`float`,default:3,min:1,max:16,step:.5,description:`Line spacing in device pixels.`},{name:`sharpness`,type:`float`,default:1.5,min:.1,max:8,step:.1},{name:`rgbMask`,type:`float`,default:.3,min:0,max:1,step:.01,description:`Strength of the subpixel mask.`},{name:`subpixel`,type:`float`,default:1,min:1,max:6,step:1,description:`Subpixel width in device pixels.`}],glsl:()=>({body:be})},Se=`// Rotates the source around a centre (a fixed point, or the pointer while it is present) by
// \`angle\` at the middle, fading to nothing at \`radius\`. Re-samples the source: place it first.
void fx_swirl(inout FxCtx c, SwirlParams rest, SwirlParams peak) {
  SwirlParams p = swirl_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  vec2 centerUv = rest.followPointer && c.pointerActive > 0.5 ? c.pointer : rest.center;
  vec2 center = centerUv * c.aspect;
  vec2 rel = c.p - center;
  float k = 1.0 - smoothstep(0.0, max(rest.radius, 1e-3), length(rel));
  float a = radians(p.angle) * k * k;
  float s = sin(a), co = cos(a);
  vec2 rot = vec2(co * rel.x - s * rel.y, s * rel.x + co * rel.y);
  vec4 sampled = sampleSourceGrad(clamp((center + rot) / c.aspect, 0.0, 1.0), dx, dy);
  c.color = mix(c.color, sampled, smoothstep(0.0, 0.5, abs(p.angle)));
}
`,Ce={type:`swirl`,label:`Swirl`,description:"Rotates the image around a centre, most at the middle and not at all beyond `radius`. `followPointer` swirls around the cursor. Re-samples the source: place it first.",params:[{name:`angle`,type:`float`,default:120,neutral:0,driven:!0,min:-720,max:720,step:1,description:`Degrees at the centre.`},{name:`radius`,type:`float`,default:.35,min:.02,max:1.5,step:.01,description:`Aspect units.`},{name:`center`,type:`vec2`,default:[.5,.5],description:`Canvas UV (when not following the pointer).`},{name:`followPointer`,type:`bool`,default:!0}],glsl:()=>({body:Se})},we=`// A shape around the pointer: a capsule between the previous and current positions for the disc
// (no gaps at any frame rate); for the other shapes the union of the shape at both positions.
// \`hold\` (0..1) charges while the pointer is held down, \`dwell\` (0..1) while it rests still;
// \`speed\` is the smoothed pointer speed.
// Radial distance from the shape's centre such that \`radius\` is its edge.
float cursorShape(vec2 q, int shape, float radius) {
  if (shape == 1) return max(abs(q.x), abs(q.y));                    // square
  if (shape == 2) return sdEquilateralTriangle(q, radius) + radius;  // triangle
  if (shape == 3) return abs(q.y);                                   // horizontal band
  if (shape == 4) return abs(q.x);                                   // vertical band
  if (shape == 5) return min(abs(q.x), abs(q.y));                    // crosshair
  return length(q);
}
float inf_cursor(InfCtx c, CursorParams p) {
  float grow = 1.0 + p.speed * p.velocityRadiusGain + p.hold * p.holdRadiusGain + p.dwell * p.dwellGrow;
  float radius = max(p.radius * grow, 1e-4);
  float intensity = clamp(
    p.intensity + p.speed * p.velocityGain + p.hold * p.holdIntensityGain,
    0.0,
    p.intensityMax
  );
  float d;
  if (p.shape == 0) {
    d = sdSegment(c.p, p.prevPos, p.pos);
  } else {
    float a = radians(p.angle);
    mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
    d = min(
      cursorShape(rot * (c.p - p.pos), p.shape, radius),
      cursorShape(rot * (c.p - p.prevPos), p.shape, radius)
    );
  }
  float inner = radius * (1.0 - clamp(p.softness, 0.0, 1.0));
  float f = 1.0 - smoothstep(min(inner, radius - 1e-4), radius, d);
  return f * intensity * p.present;
}
`,Te=`
float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}
// Signed distance to an equilateral triangle of half side r, apex up (Inigo Quilez).
float sdEquilateralTriangle(vec2 p, float r) {
  const float k = 1.7320508;
  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  return -length(p) * sign(p.y);
}`,R=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Ee(e,t){return[.5+t*(.72*Math.sin(e*.91+.7)+.28*Math.sin(e*2.17+2.3)),.5+t*(.72*Math.sin(e*.67+1.9)+.28*Math.cos(e*1.53+.4))]}var De={type:`cursor`,label:`Cursor`,description:"A soft shape around the pointer: a disc, square, triangle, a band across the canvas or a crosshair. Add `persist` for a trail, `hold*` to charge while pressing, `dwell*` to grow while the pointer rests, `wander` to keep moving when idle.",params:[{name:`radius`,type:`float`,default:.18,min:.01,max:1,step:.005,description:`Aspect units (shorter side = 1).`},{name:`softness`,type:`float`,default:.6,min:0,max:1,step:.01,description:`0 = hard edge, 1 = fully feathered.`},{name:`shape`,type:`int`,default:`disc`,options:[`disc`,`square`,`triangle`,`hline`,`vline`,`cross`],description:"A disc (a capsule between frames), a square, a triangle, a horizontal or vertical band across the whole canvas, or a crosshair of both. `radius` is the half-size, or the band half-width."},{name:`angle`,type:`float`,default:0,min:0,max:360,step:1,description:`Rotation of the square, triangle and bands, in degrees.`},{name:`intensity`,type:`float`,default:1,min:0,max:2,step:.01},{name:`intensityMax`,type:`float`,default:1,min:0,max:4,step:.01,description:`Cap after velocity and hold boosts.`},{name:`velocityGain`,type:`float`,default:0,min:0,max:2,step:.01,description:`Extra intensity per aspect unit/s of pointer speed.`},{name:`velocityRadiusGain`,type:`float`,default:0,min:0,max:2,step:.01,description:`Extra radius per aspect unit/s.`},{name:`holdCharge`,type:`float`,default:.8,min:.05,max:5,step:.05,description:`Seconds of pressing to reach full charge.`},{name:`holdRelease`,type:`float`,default:.5,min:.05,max:5,step:.05,description:`Seconds to discharge after release.`},{name:`holdRadiusGain`,type:`float`,default:0,min:0,max:6,step:.05,description:`Radius multiplier gained at full charge (0 = off).`},{name:`holdIntensityGain`,type:`float`,default:0,min:0,max:2,step:.01,description:`Intensity gained at full charge.`},{name:`wander`,type:`bool`,default:!1,description:`Drift along a smooth path while no pointer is present (keeps the loop alive).`},{name:`wanderAfter`,type:`float`,default:2,min:0,max:30,step:.1,description:`Seconds of idleness before wandering starts.`},{name:`wanderSpeed`,type:`float`,default:.3,min:.02,max:3,step:.01},{name:`wanderRadius`,type:`float`,default:.35,min:.05,max:.5,step:.01,description:`Extent of the path around the centre, in UV.`},{name:`dwellGrow`,type:`float`,default:0,min:0,max:8,step:.05,description:`Radius multiplier gained while the pointer rests (0 = off): the spot grows while the cursor sits still and recedes as soon as it moves.`},{name:`dwellTime`,type:`float`,default:1.5,min:.05,max:10,step:.05,description:`Seconds of resting to reach full growth.`},{name:`dwellRelease`,type:`float`,default:.4,min:.05,max:5,step:.05,description:`Seconds to recede once the pointer moves.`},{name:`pos`,type:`vec2`,default:[0,0],runtime:!0},{name:`prevPos`,type:`vec2`,default:[0,0],runtime:!0},{name:`speed`,type:`float`,default:0,runtime:!0},{name:`present`,type:`float`,default:0,runtime:!0},{name:`hold`,type:`float`,default:0,runtime:!0},{name:`dwell`,type:`float`,default:0,runtime:!0}],animated:e=>e.wander===!0,glsl:()=>({shared:Te,body:we}),createRuntime:(e,t)=>{let n=t,r=0,i=0,a=0,o=!1,s=0,c=[.5,.5],l=[.5,.5],u=()=>{let t=e.pointer;return n.wander===!0&&!t.active&&t.idleFor>=R(n.wanderAfter,2)};return{update(t,d){let f=e.pointer,p=t.dt,[m,h]=t.aspect;r=f.down&&f.active?Math.min(1,r+p/Math.max(R(n.holdCharge,.8),.05)):Math.max(0,r-p/Math.max(R(n.holdRelease,.5),.05)),i=R(n.dwellGrow,0)>0&&f.active&&f.idleFor>.12?Math.min(1,i+p/Math.max(R(n.dwellTime,1.5),.05)):Math.max(0,i-p/Math.max(R(n.dwellRelease,.4),.05));let g=f.uv,_=f.prevUv,v=+!!f.active,y=u();if(y){o||(c=[f.uv[0],f.uv[1]],l=c,s=0),a+=p*R(n.wanderSpeed,.3);let e=Ee(a,R(n.wanderRadius,.35)),t=1-Math.exp(-p/.6);l=c,c=[c[0]+(e[0]-c[0])*t,c[1]+(e[1]-c[1])*t],s=Math.min(1,s+p/.8),g=c,_=l,v=s}o=y,d(`pos`,[g[0]*m,g[1]*h]),d(`prevPos`,[_[0]*m,_[1]*h]),d(`speed`,[f.speed]),d(`present`,[v]),d(`hold`,[r]),d(`dwell`,[i])},configure(e){n=e},isIdle:()=>!e.pointer.active&&r<=0&&i<=0&&!u()}}};function Oe(e){return JSON.stringify(e,(e,t)=>{if(t&&typeof t==`object`&&!Array.isArray(t)){let e=t,n={};for(let t of Object.keys(e).sort())n[t]=e[t];return n}return t})}var z=[1,2,4,8],B=[[1,0],[0,1],[-1,0],[0,-1]],ke=16,Ae=32,je=64,Me=128;function Ne(e){let t=e*2654435761>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Pe(e,t,n){let r=Math.max(1,Math.floor(e)),i=Math.max(1,Math.floor(t)),a=r*i,o=Ne(Math.floor(n.seed)+1),s=new Int32Array(a).fill(-1),c=new Uint8Array(a),l=new Uint8Array(a),u=new Uint8Array(a),d=new Uint8Array(a),f=[],p=Math.max(1,Math.floor(n.maxRun)),m=Math.max(2,Math.floor(n.length)),h=Math.round(Math.min(Math.max(n.coverage,0),1)*a),g=(e,t)=>t*r+e,_=(e,t)=>e>=0&&t>=0&&e<r&&t<i,v=()=>Math.max(1,Math.round(Math.exp(o()*Math.log(p)))),y=n.reserved&&n.reserved.length===a?n.reserved:null,b=(e,t)=>y?y[g(e,t)]:0,x=(e,t,r,i)=>{if(!_(e,t)||s[g(e,t)]>=0)return!1;let a=b(e,t);if(a===1||a===3||a===4||a===2&&!n.connect)return!1;if(!n.clearance)return!0;for(let[n,a]of B){let o=e+n,c=t+a;if(!_(o,c))continue;let l=s[g(o,c)];if(l>=0&&l!==r&&g(o,c)!==i)return!1}return!0},S=0,C=0;if(y){let e=new Uint8Array(a);for(let t=0;t<a;t++){if(y[t]!==3||e[t])continue;let i=C++,a=[],o=[t];for(e[t]=1;o.length>0;){let t=o.pop();a.push(t),s[t]=i;let n=t%r,l=Math.floor(t/r);for(let r=0;r<4;r++){let i=n+B[r][0],a=l+B[r][1];if(!_(i,a)||y[g(i,a)]!==3)continue;c[t]=c[t]|z[r];let s=g(i,a);e[s]||(e[s]=1,o.push(s))}}let l=Math.min(a.length,255);a.forEach((e,t)=>{u[e]=Math.min(t,255),d[e]=l,n.connect&&f.push(e)}),S+=a.length}}let w=0,T=Math.max(200,a*4);for(;S<h&&w<T;){w++;let e=C,t,a,p,h=-1;if(f.length>0&&o()<n.branching){h=f[Math.floor(o()*f.length)];let n=h%r,i=Math.floor(h/r),s=[];for(let t=0;t<4;t++){let[r,a]=B[t];x(n+r,i+a,e,h)&&s.push(t)}if(s.length===0)continue;p=s[Math.floor(o()*s.length)],t=n+B[p][0],a=i+B[p][1]}else if(t=Math.floor(o()*r),a=Math.floor(o()*i),p=Math.floor(o()*4),b(t,a)!==0||!x(t,a,e,-1))continue;let _=[g(t,a)];s[g(t,a)]=e;let y=v();for(;_.length<m&&b(t,a)!==2;){y<=0&&(p=(p+(o()<.5?1:3))%4,y=v(),o()<n.fillet?l[g(t,a)]=l[g(t,a)]|je:o()<n.viaDensity&&(l[g(t,a)]=l[g(t,a)]|Ae));let r=t+B[p][0],i=a+B[p][1];if(!x(r,i,e,-1)){let s=o()<.5?[1,3]:[3,1],c=!1;for(let u of s){let s=(p+u)%4,d=t+B[s][0],f=a+B[s][1];if(x(d,f,e,-1)){p=s,r=d,i=f,y=v(),o()<n.fillet&&(l[g(t,a)]=l[g(t,a)]|je),c=!0;break}}if(!c)break}let u=g(t,a),d=g(r,i);if(c[u]=c[u]|z[p],c[d]=c[d]|z[(p+2)%4],s[d]=e,_.push(d),t=r,a=i,b(t,a)===2)break;y--}if(_.length<2&&h<0){s[_[0]]=-1,l[_[0]]=0;continue}if(h>=0){let e=_[0],t=h%r,n=Math.floor(h/r),i=e%r,a=Math.floor(e/r),o=B.findIndex(([e,r])=>t+e===i&&n+r===a);c[h]=c[h]|z[o],c[e]=c[e]|z[(o+2)%4],l[h]=l[h]|Ae}let T=Math.min(_.length,255);_.forEach((e,t)=>{u[e]=Math.min(t,255),d[e]=T,f.push(e)}),S+=_.length,C++}let E=new Uint8Array(a*4);for(let e=0;e<a;e++){if(y&&y[e]===1){E[e*4]=Me;continue}if(s[e]<0)continue;let t=c[e],n=0;for(let e of z)t&e&&n++;let r=l[e];n===1&&(r|=ke),n>=3&&(r|=Ae),(n!==2||t===5||t===10)&&(r&=~je),y&&y[e]===3&&(r|=Me,n===0&&(r|=ke)),E[e*4]=t|r,E[e*4+1]=s[e]&255,E[e*4+2]=u[e],E[e*4+3]=d[e]}return E}var Fe=`// Circuit-board traces from a CPU-generated layout (traces-layout.ts): each texel of \`data_grid\`
// is one cell with its link bits, flags (pad, via, fillet), trace id, index along the trace and
// trace length. Traces are Manhattan paths through cell centres; a filleted corner is drawn as a
// quarter circle tangent to both runs. Distances are taken over the 3x3 neighbourhood so lines,
// glow, pads, vias, pulses and waves cross cell borders. Whole cells light from the mask sampled
// at the cell centre; the \`flashFrom\` mask is sampled per pixel and added along the copper.
// Ambient pulses run along whole traces. Click waves follow the breadth-first distances the
// runtime stores in \`data_waves0/1\` (two 16-bit waves per texture, 0 = not reached): the wave enters
// a cell from its lower-distance neighbour and leaves through every higher-distance one.
ivec4 tracesCell(sampler2D grid, ivec2 c, ivec2 size) {
  if (any(lessThan(c, ivec2(0))) || any(greaterThanEqual(c, size))) return ivec4(0);
  return ivec4(texelFetch(grid, c, 0) * 255.0 + 0.5);
}
// Wave distance + 1 of wave w at cell c (0 = not reached).
int tracesWaveDist(sampler2D w0, sampler2D w1, int w, ivec2 c, ivec2 size) {
  if (any(lessThan(c, ivec2(0))) || any(greaterThanEqual(c, size))) return 0;
  // Samplers cannot be selected with a ternary; pick the fetched value instead.
  ivec4 t = w < 2
    ? ivec4(texelFetch(w0, c, 0) * 255.0 + 0.5)
    : ivec4(texelFetch(w1, c, 0) * 255.0 + 0.5);
  return (w & 1) == 0 ? t.r * 256 + t.g : t.b * 256 + t.a;
}
vec2 tracesDir(int k) {
  return k == 0 ? vec2(1.0, 0.0) : k == 1 ? vec2(0.0, 1.0) : k == 2 ? vec2(-1.0, 0.0) : vec2(0.0, -1.0);
}
// Nearest point on a cell path (entry side A -> centre -> exit side B, or the arc around K) and
// its parameter u (0 at A, 1 at B). Returns vec3(distance, u, unused).
vec3 tracesPathNearest(bool fillet, vec2 A, vec2 B, vec2 K, vec2 f) {
  vec2 C = vec2(0.5);
  if (fillet) {
    vec2 rel = f - K;
    bool inQuad = all(greaterThanEqual(rel * sign(C - K), vec2(0.0)));
    if (inQuad) {
      vec2 a = A - K, b = B - K;
      float ang = atan(rel.y, rel.x), a0 = atan(a.y, a.x), a1 = atan(b.y, b.x);
      float da = a1 - a0;
      if (da > 3.14159265) da -= 6.2831853;
      if (da < -3.14159265) da += 6.2831853;
      float du = ang - a0;
      if (du > 3.14159265) du -= 6.2831853;
      if (du < -3.14159265) du += 6.2831853;
      return vec3(abs(length(rel) - 0.5), clamp(du / da, 0.0, 1.0), 0.0);
    }
    float dA = distance(f, A), dB = distance(f, B);
    return dA < dB ? vec3(dA, 0.0, 0.0) : vec3(dB, 1.0, 0.0);
  }
  vec2 e1 = C - A, e2 = B - C;
  float t1 = clamp(dot(f - A, e1) / max(dot(e1, e1), 1e-6), 0.0, 1.0);
  float t2 = clamp(dot(f - C, e2) / max(dot(e2, e2), 1e-6), 0.0, 1.0);
  float d1 = distance(f, A + e1 * t1), d2 = distance(f, C + e2 * t2);
  return d1 <= d2 ? vec3(d1, t1 * 0.5, 0.0) : vec3(d2, 0.5 + t2 * 0.5, 0.0);
}
vec2 tracesPathPoint(bool fillet, vec2 A, vec2 B, vec2 K, float u) {
  if (fillet) return K + 0.5 * normalize(mix(A - K, B - K, u));
  vec2 C = vec2(0.5);
  return u < 0.5 ? mix(A, C, u * 2.0) : mix(C, B, u * 2.0 - 1.0);
}

void fx_traces(
  inout FxCtx c, TracesParams rest, TracesParams peak,
  sampler2D data_grid, sampler2D data_waves0, sampler2D data_waves1
) {
  ivec2 size = textureSize(data_grid, 0);
  vec2 grid = vec2(size);
  vec2 q = c.uv * grid;
  vec2 cell = floor(q);
  vec2 f = fract(q);
  float pxq = max(fwidth(q.x), 1e-5);   // cells per device pixel (outside branches)
  vec2 centerUv = (cell + 0.5) / grid;
  float m = maskAt(centerUv, c.maskRemap);
  TracesParams p = traces_resolve(rest, peak, m);
  float tail = max(rest.waveLength, 0.1);

  float lineD = 8.0, padD = 8.0, viaD = 8.0, pulseD = 8.0, waveD = 8.0;
  float textLineD = 8.0;   // copper that spells the words (drawn in \`textColor\`)
  float waveAmp = 0.0;   // brightness of the nearest wave point
  // Filled lettering (\`solid\`): a letter cell carries the text flag and no links. Its signed
  // distance comes from a 5x5 window so the block has an anti-aliased edge.
  ivec4 here = tracesCell(data_grid, ivec2(cell), size);
  bool textHere = (here.r & 128) != 0 && (here.r & 15) == 0;
  float textD = 8.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      ivec4 nt = tracesCell(data_grid, ivec2(cell) + ivec2(i, j), size);
      bool letter = (nt.r & 128) != 0 && (nt.r & 15) == 0;
      if (letter == textHere) continue;
      vec2 nf = f - vec2(float(i), float(j));
      vec2 dsq = abs(nf - 0.5) - 0.5;
      textD = min(textD, length(max(dsq, 0.0)));
    }
  }
  if (textHere) textD = -textD;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 nc = ivec2(cell) + ivec2(i, j);
      ivec4 t = tracesCell(data_grid, nc, size);
      int links = t.r & 15;
      if (links == 0) continue;
      int flags = t.r >> 4;
      vec2 nf = f - vec2(float(i), float(j));   // this pixel in the neighbour's local frame
      vec2 C = vec2(0.5);

      // Which links continue the trace backwards and forwards (same id, index ± 1).
      int entry = -1, exitK = -1, degree = 0;
      for (int k = 0; k < 4; k++) {
        if ((links & (1 << k)) == 0) continue;
        degree++;
        ivec4 nb = tracesCell(data_grid, nc + ivec2(tracesDir(k)), size);
        if ((nb.r & 15) != 0 && nb.g == t.g) {
          if (nb.b == t.b - 1) entry = k;
          else if (nb.b == t.b + 1) exitK = k;
        }
      }
      bool corner = degree == 2 && entry >= 0 && exitK >= 0 && ((entry + exitK) & 1) == 1;
      bool fillet = corner && (flags & 4) != 0;
      vec2 A = entry >= 0 ? C + tracesDir(entry) * 0.5 : C;
      vec2 B = exitK >= 0 ? C + tracesDir(exitK) * 0.5 : C;
      vec2 K = fillet ? C + (tracesDir(entry) + tracesDir(exitK)) * 0.5 : C;   // the arc's centre

      bool isText = (flags & 8) != 0;   // copper that spells a word
      if (fillet) {
        float d = tracesPathNearest(true, A, B, K, nf).x;
        if (isText) textLineD = min(textLineD, d); else lineD = min(lineD, d);
      } else {
        for (int k = 0; k < 4; k++) {
          if ((links & (1 << k)) == 0) continue;
          float d = sdSegment(nf, C, C + tracesDir(k) * 0.5);
          if (isText) textLineD = min(textLineD, d); else lineD = min(lineD, d);
        }
      }
      float cd = distance(nf, C);
      // A lettering cell with no neighbours (the dot of an "!") still shows: its pad becomes a
      // dot of copper in the text's colour, not a board pad.
      if ((flags & 1) != 0) { if (isText) textLineD = min(textLineD, cd); else padD = min(padD, cd); }
      if ((flags & 2) != 0 && !isText) viaD = min(viaD, cd);

      // One ambient pulse per trace, running from its first cell to its last.
      float len = max(float(t.a), 1.0);
      float s = fract(c.time * rest.pulseSpeed / len + hash12(vec2(float(t.g), float(t.a)) + rest.seed)) * len;
      if (floor(s) == float(t.b)) {
        pulseD = min(pulseD, distance(nf, tracesPathPoint(fillet, A, B, K, s - float(t.b))));
      }

      // Click waves: from the lower-distance neighbour through every higher-distance one.
      for (int w = 0; w < 4; w++) {
        if (w >= rest.waveCount) break;
        int dw = tracesWaveDist(data_waves0, data_waves1, w, nc, size);
        if (dw == 0) continue;
        float front = (c.time - rest.waveStart[w]) * rest.waveSpeed;   // cells from the source
        float dc = float(dw - 1);
        if (front < dc - 0.5 || front > dc + 0.5 + tail) continue;
        int from = -1;
        for (int k = 0; k < 4; k++) {
          if ((links & (1 << k)) == 0) continue;
          if (tracesWaveDist(data_waves0, data_waves1, w, nc + ivec2(tracesDir(k)), size) == dw - 1) from = k;
        }
        vec2 WA = from >= 0 ? C + tracesDir(from) * 0.5 : C;
        bool hasExit = false;
        for (int k = 0; k < 4; k++) {
          if ((links & (1 << k)) == 0) continue;
          if (tracesWaveDist(data_waves0, data_waves1, w, nc + ivec2(tracesDir(k)), size) != dw + 1) continue;
          hasExit = true;
          vec2 WB = C + tracesDir(k) * 0.5;
          bool wf = fillet && from >= 0 && ((from + k) & 1) == 1 && from != k;
          vec2 WK = wf ? C + (tracesDir(from) + tracesDir(k)) * 0.5 : C;
          vec3 np = tracesPathNearest(wf, WA, WB, WK, nf);
          float rho = dc - 0.5 + np.y;   // path distance of the nearest point
          float behind = front - rho;
          if (behind >= 0.0 && behind <= tail && np.x < waveD) {
            waveD = np.x;
            waveAmp = 1.0 - behind / tail;
          }
        }
        if (!hasExit) {
          // A dead end: the wave runs from the entry side to the centre and stops.
          vec3 np = tracesPathNearest(false, WA, C, C, nf);
          float rho = dc - 0.5 + np.y * 0.5;
          float behind = front - rho;
          if (behind >= 0.0 && behind <= tail && np.x < waveD) {
            waveD = np.x;
            waveAmp = 1.0 - behind / tail;
          }
        }
      }
    }
  }

  float line = lineCoverage(lineD, p.lineWidth, pxq);
  float sigma = max(p.glowSize * pxq, 1e-4);
  float glow = exp(-(lineD * lineD) / (2.0 * sigma * sigma));
  float padR = p.padRadius * pxq;
  float pad = 1.0 - smoothstep(padR - pxq, padR + pxq, padD);
  float viaR = p.viaRadius * pxq;
  float via = (1.0 - smoothstep(viaR - pxq, viaR + pxq, viaD))
    - (1.0 - smoothstep(viaR * 0.45 - pxq, viaR * 0.45 + pxq, viaD));
  float pr = p.pulseSize * pxq;
  float pulse = 1.0 - smoothstep(pr - pxq, pr + pxq, pulseD);
  float flash = maskChannel(c.uv, rest.flashFrom) * rest.flash;
  float wsig = max(max(p.glowSize, 2.0) * pxq, 1e-4);
  float wave = waveAmp * (lineCoverage(waveD, max(p.lineWidth, 1.0) + 1.0, pxq)
    + 0.6 * exp(-(waveD * waveD) / (2.0 * wsig * wsig)));

  // The lettering. Its colour and opacity follow the mask per pixel (the letters are big;
  // per-cell lighting would show as a mosaic).
  TracesParams pt = traces_resolve(rest, peak, c.mask);
  float textIn = textHere ? 1.0 : 0.0;
  float textFill = max(textIn, 1.0 - smoothstep(-pxq, pxq, textD));   // \`solid\` blocks
  float textOut = max(textD, 0.0);
  float textBlockGlow = exp(-(textOut * textOut) / (2.0 * sigma * sigma)) * (1.0 - textIn);
  // \`outline\`: the copper the lettering routed, drawn like any trace but in \`textColor\`.
  float textLine = lineCoverage(textLineD, p.lineWidth, pxq);
  float textGlow = max(textBlockGlow, exp(-(textLineD * textLineD) / (2.0 * sigma * sigma)));

  vec3 col = mix(c.color.rgb, rest.background, rest.backgroundMix);
  col += p.lineColor * glow * p.glow;
  col += pt.textColor * textGlow * pt.glow * pt.textOpacity;
  col = mix(col, p.lineColor, max(line, max(pad, via)));
  col = mix(col, pt.textColor, max(textFill, textLine) * pt.textOpacity);
  col += p.lineColor * pulse * p.pulse * 2.0;
  col += rest.flashColor * flash * max(max(line, pad), glow * 0.6);
  col += rest.waveColor * wave * p.wave;
  c.color.rgb = col;
  c.mask = m;
}
`,Ie={A:[`.###.`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],B:[`####.`,`#...#`,`#...#`,`####.`,`#...#`,`#...#`,`####.`],C:[`.###.`,`#...#`,`#....`,`#....`,`#....`,`#...#`,`.###.`],D:[`####.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`####.`],E:[`#####`,`#....`,`#....`,`####.`,`#....`,`#....`,`#####`],F:[`#####`,`#....`,`#....`,`####.`,`#....`,`#....`,`#....`],G:[`.###.`,`#...#`,`#....`,`#.###`,`#...#`,`#...#`,`.###.`],H:[`#...#`,`#...#`,`#...#`,`#####`,`#...#`,`#...#`,`#...#`],I:[`#####`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`#####`],J:[`..###`,`...#.`,`...#.`,`...#.`,`...#.`,`#..#.`,`.##..`],K:[`#...#`,`#..#.`,`#.#..`,`##...`,`#.#..`,`#..#.`,`#...#`],L:[`#....`,`#....`,`#....`,`#....`,`#....`,`#....`,`#####`],M:[`#...#`,`##.##`,`#.#.#`,`#.#.#`,`#...#`,`#...#`,`#...#`],N:[`#...#`,`##..#`,`#.#.#`,`#..##`,`#...#`,`#...#`,`#...#`],O:[`.###.`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`],P:[`####.`,`#...#`,`#...#`,`####.`,`#....`,`#....`,`#....`],Q:[`.###.`,`#...#`,`#...#`,`#...#`,`#.#.#`,`#..#.`,`.##.#`],R:[`####.`,`#...#`,`#...#`,`####.`,`#.#..`,`#..#.`,`#...#`],S:[`.####`,`#....`,`#....`,`.###.`,`....#`,`....#`,`####.`],T:[`#####`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`..#..`],U:[`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.###.`],V:[`#...#`,`#...#`,`#...#`,`#...#`,`#...#`,`.#.#.`,`..#..`],W:[`#...#`,`#...#`,`#...#`,`#.#.#`,`#.#.#`,`##.##`,`#...#`],X:[`#...#`,`#...#`,`.#.#.`,`..#..`,`.#.#.`,`#...#`,`#...#`],Y:[`#...#`,`#...#`,`.#.#.`,`..#..`,`..#..`,`..#..`,`..#..`],Z:[`#####`,`....#`,`...#.`,`..#..`,`.#...`,`#....`,`#####`],0:[`.###.`,`#...#`,`#..##`,`#.#.#`,`##..#`,`#...#`,`.###.`],1:[`..#..`,`.##..`,`..#..`,`..#..`,`..#..`,`..#..`,`.###.`],2:[`.###.`,`#...#`,`....#`,`...#.`,`..#..`,`.#...`,`#####`],3:[`#####`,`...#.`,`..#..`,`...#.`,`....#`,`#...#`,`.###.`],4:[`...#.`,`..##.`,`.#.#.`,`#..#.`,`#####`,`...#.`,`...#.`],5:[`#####`,`#....`,`####.`,`....#`,`....#`,`#...#`,`.###.`],6:[`..##.`,`.#...`,`#....`,`####.`,`#...#`,`#...#`,`.###.`],7:[`#####`,`....#`,`...#.`,`..#..`,`.#...`,`.#...`,`.#...`],8:[`.###.`,`#...#`,`#...#`,`.###.`,`#...#`,`#...#`,`.###.`],9:[`.###.`,`#...#`,`#...#`,`.####`,`....#`,`...#.`,`.##..`],".":[`.....`,`.....`,`.....`,`.....`,`.....`,`.##..`,`.##..`],",":[`.....`,`.....`,`.....`,`.....`,`.##..`,`..#..`,`.#...`],"!":[`..#..`,`..#..`,`..#..`,`..#..`,`..#..`,`.....`,`..#..`],"?":[`.###.`,`#...#`,`....#`,`...#.`,`..#..`,`.....`,`..#..`],"-":[`.....`,`.....`,`.....`,`#####`,`.....`,`.....`,`.....`],"+":[`.....`,`..#..`,`..#..`,`#####`,`..#..`,`..#..`,`.....`],"=":[`.....`,`.....`,`#####`,`.....`,`#####`,`.....`,`.....`],":":[`.....`,`.##..`,`.##..`,`.....`,`.##..`,`.##..`,`.....`],"/":[`....#`,`....#`,`...#.`,`..#..`,`.#...`,`#....`,`#....`],"'":[`..#..`,`..#..`,`.#...`,`.....`,`.....`,`.....`,`.....`],"&":[`.##..`,`#..#.`,`#..#.`,`.##..`,`#.#.#`,`#..#.`,`.##.#`],"#":[`.#.#.`,`.#.#.`,`#####`,`.#.#.`,`#####`,`.#.#.`,`.#.#.`],"@":[`.###.`,`#...#`,`#.###`,`#.#.#`,`#.###`,`#....`,`.###.`],"<":[`...#.`,`..#..`,`.#...`,`#....`,`.#...`,`..#..`,`...#.`],">":[`.#...`,`..#..`,`...#.`,`....#`,`...#.`,`..#..`,`.#...`],"(":[`..#..`,`.#...`,`#....`,`#....`,`#....`,`.#...`,`..#..`],")":[`..#..`,`...#.`,`....#`,`....#`,`....#`,`...#.`,`..#..`]," ":[`.....`,`.....`,`.....`,`.....`,`.....`,`.....`,`.....`]},Le=5,Re=7,ze=1,Be=2;function Ve(e,t=1){let n=Math.max(1,Math.floor(t)),r=e.split(`
`).map(e=>e.toUpperCase()),i=Math.max(1,...r.map(e=>e.length)),a=e=>e*Le+Math.max(0,e-1)*ze,o=a(i)*n,s=Re*n,c=r.length*s+Math.max(0,r.length-1)*Be*n,l=new Uint8Array(o*c);return r.forEach((e,t)=>{let r=Math.floor((o-a(e.length)*n)/2),i=t*(s+Be*n);for(let t=0;t<e.length;t++){let a=Ie[e[t]]??Ie[` `],s=r+t*(Le+ze)*n;for(let e=0;e<Re;e++){let t=a[e];for(let r=0;r<Le;r++)if(t[r]===`#`)for(let t=0;t<n;t++)for(let a=0;a<n;a++){let u=s+r*n+a,d=i+e*n+t;u>=0&&u<o&&d>=0&&d<c&&(l[d*o+u]=1)}}}}),{cells:l,width:o,height:c}}var He=1,Ue=2,We=3,Ge=4;function Ke(e){let{width:t,height:n}=e,r=Uint8Array.from(e.cells),i=(e,r,i)=>r>=0&&i>=0&&r<t&&i<n&&e[i*t+r]===1;for(let a=0;a<n;a++)for(let n=0;n<t;n++)if(i(e.cells,n,a))for(let[o,s]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let c=n+o,l=a+s;i(e.cells,c,l)&&(i(r,c,a)||i(r,n,l)||(c>=0&&c<t?r[a*t+c]=1:r[l*t+n]=1))}return{cells:r,width:t,height:n}}function qe(e){let{cells:t,width:n,height:r}=e,i=new Uint8Array(n*r),a=(e,i)=>e>=0&&i>=0&&e<n&&i<r&&t[i*n+e]===1;for(let e=0;e<r;e++)for(let t=0;t<n;t++)a(t,e)&&(!a(t-1,e)||!a(t+1,e)||!a(t,e-1)||!a(t,e+1))&&(i[e*n+t]=1);return i}function Je(e,t,n,r,i=1,a=`outline`){let o=new Uint8Array(e*t),s=Math.round(r[0]*e-n.width/2),c=Math.round(r[1]*t-n.height/2),l=Math.max(0,Math.floor(i)),u=a===`outline`?Ke(n):n,d=a===`outline`?qe(u):null,f=(e,t)=>a===`solid`?He:a===`void`?Ge:d[t*u.width+e]===1?We:Ge;for(let n=0;n<u.height;n++)for(let r=0;r<u.width;r++)if(u.cells[n*u.width+r])for(let i=-l;i<=l;i++)for(let a=-l;a<=l;a++){let l=s+r+a,u=c+n+i;if(l<0||u<0||l>=e||u>=t)continue;let d=u*e+l;a===0&&i===0?o[d]=f(r,n):o[d]===0&&(o[d]=Ue)}return o}var Ye=e=>typeof e==`object`&&!!e&&!Array.isArray(e)&&`rest`in e&&`active`in e;function Xe(e){let t=e.pulse;return t===void 0?!0:Ye(t)?t.rest!==0||t.active!==0:t!==0}var V=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,Ze=4;function Qe(e,t,n){let r=typeof e.text==`string`?e.text.trim():``;if(!r)return null;let i=Ve(r,1),a=Ve(r,Math.max(1,Math.floor(V(e.textWidth,.6)*t/i.width))),o=Array.isArray(e.textAnchor)?[V(e.textAnchor[0],.5),V(e.textAnchor[1],.5)]:[.5,.5],s=typeof e.textStyle==`string`?e.textStyle:`outline`,c=s===`solid`?`solid`:s===`void`?`void`:`outline`;return Je(t,n,a,[o[0],o[1]],1,c)}function $e(e){return{connect:e.textConnect!==!1,text:typeof e.text==`string`?e.text:``,textStyle:typeof e.textStyle==`string`?e.textStyle:`outline`,textWidth:V(e.textWidth,.6),textAnchor:Array.isArray(e.textAnchor)?e.textAnchor:[.5,.5],seed:V(e.seed,0),coverage:V(e.coverage,.3),maxRun:V(e.maxRun,10),length:V(e.length,40),clearance:e.clearance!==!1,branching:V(e.branching,.25),fillet:V(e.fillet,.25),viaDensity:V(e.viaDensity,.15)}}function et(e,t){let n=Math.max(V(e.scale,18),1);return[Math.round(t[0]*n),Math.round(t[1]*n)]}function tt(e,t,n,r){let i=(e,n)=>n*t+e,a=t=>e[t*4]&15,o=Math.min(t-1,Math.max(0,Math.floor(r[0]*t))),s=Math.min(n-1,Math.max(0,Math.floor(r[1]*n))),c=-1;for(let e=0;e<=3&&c<0;e++){let r=1/0;for(let l=s-e;l<=s+e;l++)for(let u=o-e;u<=o+e;u++){if(u<0||l<0||u>=t||l>=n||!a(i(u,l)))continue;let e=(u-o)**2+(l-s)**2;e<r&&(r=e,c=i(u,l))}}if(c<0)return null;let l=new Uint16Array(t*n),u=[c];l[c]=1;for(let e=0;e<u.length;e++){let r=u[e],o=a(r),s=r%t,c=Math.floor(r/t);for(let e=0;e<4;e++){if(!(o&z[e]))continue;let a=s+B[e][0],d=c+B[e][1];if(a<0||d<0||a>=t||d>=n)continue;let f=i(a,d);l[f]===0&&(l[f]=Math.min(l[r]+1,65535),u.push(f))}}return l}function nt(e,t){let n=t,r=null,i=``,a=0,o=0,s=[],c=new Float32Array(Ze),l=null,u=!0,d=()=>typeof n.waveTrigger==`string`?n.waveTrigger:`both`,f=()=>Math.max(V(n.waveSpeed,14),.01),p=()=>Math.max(V(n.waveLength,3),.1),m=()=>{let[t,c]=e.dataSize(`grid`);if(t===0||c===0)return;let d=`${t}x${c}:${Oe($e(n))}`;d===i&&r||(r=Pe(t,c,{...$e(n),reserved:Qe(n,t,c)??void 0}),i=d,a=t,o=c,s.length=0,l=null,u=!0)},h=t=>{if(m(),!r||V(n.wave,1)<=0)return;let i=e.resolveUv(t),c=tt(r,a,o,i);if(!c)return;let l=0;for(let e=0;e<c.length;e++)c[e]>l&&(l=c[e]);for(s.push({start:e.now(),dist:c,maxDist:l-1});s.length>Ze;)s.shift();u=!0,e.requestRender()},g=e=>{let t=d();if(t!==`click`&&t!==`both`)return;let n=e;h({clientX:n.clientX,clientY:n.clientY})};e.pointerTarget?.addEventListener(`click`,g);let _=()=>{let e=a*o,t=new Uint8Array(e*4),n=new Uint8Array(e*4);return s.forEach((r,i)=>{let a=i<2?t:n,o=(i&1)*2;for(let t=0;t<e;t++){let e=r.dist[t];a[t*4+o]=e>>8,a[t*4+o+1]=e&255}}),[t,n]};return{update(e,t,n){m();for(let t=s.length-1;t>=0;t--){let n=s[t];(e.time-n.start)*f()>n.maxDist+p()+1.5&&(s.splice(t,1),u=!0)}u&&r&&(l=_(),n(`waves0`,l[0],a,o),n(`waves1`,l[1],a,o),u=!1),c.fill(0),s.forEach((e,t)=>c[t]=e.start),t(`waveStart`,c),t(`waveCount`,s.length)},trigger:h,configure(e){n=e},isIdle:()=>s.length===0,dispose(){e.pointerTarget?.removeEventListener(`click`,g),s.length=0}}}var rt={type:`traces`,label:`Traces`,description:"Circuit-board traces: Manhattan paths of random length laid out with clearance between them, right-angle corners with an occasional fillet, pads at the ends and vias where branches join. Cells light up as units from the mask; a pulse runs along each trace; a click sends a wave along the copper through everything connected to it; the `flashFrom` mask lights the copper per pixel. Use `backgroundMix` to hide the image behind a board colour.",params:[{name:`scale`,type:`float`,default:18,min:4,max:60,step:.5,description:`Cells per aspect unit (trace pitch).`},{name:`coverage`,type:`float`,default:.3,min:.02,max:1,step:.01,description:"Share of cells covered by traces (1 with `clearance` off fills the board)."},{name:`maxRun`,type:`float`,default:10,min:1,max:40,step:1,description:`Longest straight run in cells; runs are log-uniform up to this (short jogs and long buses).`},{name:`length`,type:`float`,default:40,min:2,max:200,step:1,description:`Longest trace in cells.`},{name:`clearance`,type:`bool`,default:!0,description:`Keep an empty cell between different traces.`},{name:`branching`,type:`float`,default:.25,min:0,max:1,step:.01,description:`Share of traces that branch off an existing one (a via at the junction). 1 = every trace joins the first: one connected board.`},{name:`fillet`,type:`float`,default:.25,min:0,max:1,step:.01,description:`Share of corners rounded into a fillet.`},{name:`viaDensity`,type:`float`,default:.15,min:0,max:1,step:.01,description:`Share of the remaining corners that get a via.`},{name:`seed`,type:`float`,default:0,min:0,max:100,step:1},{name:`lineWidth`,type:`float`,default:1.5,neutral:0,driven:!0,min:0,max:8,step:.1,description:`Device pixels.`},{name:`lineColor`,type:`color`,default:`#ff6a1f`,driven:!0},{name:`glow`,type:`float`,default:.6,neutral:0,driven:!0,min:0,max:3,step:.01,description:`Halo strength around lines.`},{name:`glowSize`,type:`float`,default:6,driven:!0,min:.5,max:40,step:.5,description:`Halo radius in device pixels.`},{name:`padRadius`,type:`float`,default:3,neutral:0,driven:!0,min:0,max:12,step:.25,description:`Pad size at trace ends, device pixels.`},{name:`viaRadius`,type:`float`,default:3.5,neutral:0,driven:!0,min:0,max:12,step:.25,description:`Via ring size at junctions, device pixels.`},{name:`pulse`,type:`float`,default:.6,neutral:0,driven:!0,min:0,max:2,step:.01,description:`Brightness of the ambient pulse running along each trace (0 disables and lets the loop park).`},{name:`pulseSpeed`,type:`float`,default:6,min:0,max:40,step:.5,description:`Cells per second.`},{name:`pulseSize`,type:`float`,default:3,driven:!0,min:.5,max:12,step:.25,description:`Device pixels.`},{name:`wave`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:3,step:.01,description:"Brightness of the click wave: it starts at the nearest trace and runs along the copper through everything connected, splitting at junctions and dying at the ends (0 = off). A plain value runs it across the whole board; `{ rest: 0, active: 1 }` keeps it to the revealed (masked) part."},{name:`waveTrigger`,type:`int`,default:`both`,options:[`click`,`manual`,`both`,`off`],description:"`click` on the pointer target, `manual` only via `engine.trigger(id)`, or both."},{name:`waveSpeed`,type:`float`,default:14,min:1,max:60,step:.5,description:`Cells per second.`},{name:`waveLength`,type:`float`,default:3,min:.2,max:20,step:.1,description:`Length of the wave's tail in cells.`},{name:`waveColor`,type:`color`,default:`#ffffff`},{name:`flash`,type:`float`,default:0,min:0,max:3,step:.01,description:"Brightness added along the copper where the `flashFrom` mask is, sampled per pixel (0 = off). A ripple influence writing that mask becomes a ring of light on the wiring."},{name:`flashFrom`,type:`mask`,default:`main`,description:"Named mask that flashes the copper (for example a click ripple writing `tap`)."},{name:`flashColor`,type:`color`,default:`#ffffff`},{name:`background`,type:`color`,default:`#0a0a0a`,description:"Board colour mixed over the image by `backgroundMix`."},{name:`backgroundMix`,type:`float`,default:0,min:0,max:1,step:.01},{name:`text`,type:`string`,default:``,description:"Words on the board, spelled out by the copper itself (lines separated by newlines): traces run along the letters' edges, other traces route around them, and with `textConnect` the board branches off the lettering."},{name:`textWidth`,type:`float`,default:.6,min:.1,max:1,step:.01,description:`Width of the widest line as a share of the board (letters are whole cells, so it rounds down).`},{name:`textAnchor`,type:`vec2`,default:[.5,.5],description:`Centre of the lettering in canvas UV.`},{name:`textStyle`,type:`int`,default:`outline`,options:[`outline`,`solid`,`void`],description:"`outline` routes copper along the letters' edges, so the traces themselves spell the words; `solid` fills the letters like a pad; `void` leaves them empty and the board routes around them."},{name:`textConnect`,type:`bool`,default:!0,description:`The board may branch off the lettering and end against it, so the words are wired into the circuit.`},{name:`textOpacity`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01,description:`Strength of the lettering; drive it to reveal the words with the cursor.`},{name:`textColor`,type:`color`,default:`#ff6a1f`,driven:!0},{name:`waveStart`,type:`float`,default:[],array:Ze,runtime:!0},{name:`waveCount`,type:`int`,default:0,runtime:!0}],data:[{id:`grid`,size:et,fill:(e,t,n)=>Pe(t,n,{...$e(e),reserved:Qe(e,t,n)??void 0})},{id:`waves0`,size:et,runtime:!0},{id:`waves1`,size:et,runtime:!0}],animated:e=>Xe(e),createRuntime:nt,glsl:()=>({shared:Te,body:Fe})};function it(e){let t=e*2654435761>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function at(e,t){let n=Math.max(t.scale,1),r=Math.min(Math.max(t.jitter,0),1),i=it(Math.floor(t.seed)+7),a=Math.ceil(e[0]*n)+4,o=Math.ceil(e[1]*n)+4,s=new Float64Array(a*o*2),c=0;for(let t=0;t<o;t++)for(let o=0;o<a;o++){let a=(i()-.5)*r,l=(i()-.5)*r;s[c++]=(o-2+.5+a)/n/e[0],s[c++]=(t-2+.5+l)/n/e[1]}return{points:s,count:a*o}}function ot(e,t){let n=t=>e[t*2],r=t=>e[t*2+1],i=t,a=1e4,o=new Float64Array((t+3)*2);o.set(e.subarray(0,t*2)),o.set([-1e4,-1e4,a,-1e4,0,a],t*2);let s=e=>o[e*2],c=e=>o[e*2+1],l=(e,t,n)=>{let r=s(e),i=c(e),a=s(t),o=c(t),l=s(n),u=c(n),d=2*(r*(o-u)+a*(u-i)+l*(i-o)),f=((r*r+i*i)*(o-u)+(a*a+o*o)*(u-i)+(l*l+u*u)*(i-o))/d,p=((r*r+i*i)*(l-a)+(a*a+o*o)*(r-l)+(l*l+u*u)*(a-r))/d;return{a:e,b:t,c:n,cx:f,cy:p,r2:(r-f)**2+(i-p)**2,alive:!0}},u=[l(i,i+1,i+2)];for(let e=0;e<t;e++){let t=n(e),i=r(e),a=[];for(let e of u)(t-e.cx)**2+(i-e.cy)**2<e.r2&&a.push(e);let o=new Map,s=new Map;for(let e of a){e.alive=!1;for(let[t,n]of[[e.a,e.b],[e.b,e.c],[e.c,e.a]]){let e=t<n?`${t},${n}`:`${n},${t}`;s.set(e,(s.get(e)??0)+1),o.set(e,[t,n])}}u=u.filter(e=>e.alive);for(let[t,[n,r]]of o)s.get(t)===1&&u.push(l(n,r,e))}let d=u.filter(e=>e.a<t&&e.b<t&&e.c<t),f=new Uint32Array(d.length*3);d.forEach((e,t)=>{let[i,a,o]=(n(e.b)-n(e.a))*(r(e.c)-r(e.a))-(n(e.c)-n(e.a))*(r(e.b)-r(e.a))>=0?[e.a,e.b,e.c]:[e.a,e.c,e.b];f[t*3]=i,f[t*3+1]=a,f[t*3+2]=o});let p=new Int32Array(d.length*3).fill(-1),m=new Map,h=(e,t)=>e<t?`${e},${t}`:`${t},${e}`;for(let e=0;e<d.length;e++)for(let t=0;t<3;t++){let n=f[e*3+t],r=f[e*3+(t+1)%3],i=h(n,r),a=m.get(i);a===void 0?m.set(i,e*3+t):(p[e*3+t]=Math.floor(a/3),p[a]=e)}return{points:e.subarray(0,t*2),triangles:f,neighbors:p}}var H=(e,t,n)=>{let r=Math.max(0,Math.min(65535,Math.round(n)));e[t]=r>>8,e[t+1]=r&255},st=e=>(e+1)/3*65535;function ct(e,t){let n=e.triangles.length/3,r=n*5,i=Math.max(1,Math.ceil(r/t)),a=new Uint8Array(t*i*4);for(let t=0;t<n;t++){for(let n=0;n<3;n++){let r=e.triangles[t*3+n],i=(t*5+n)*4;H(a,i,st(e.points[r*2])),H(a,i+2,st(e.points[r*2+1]))}let n=e.neighbors[t*3]+1,r=e.neighbors[t*3+1]+1,i=e.neighbors[t*3+2]+1;H(a,(t*5+3)*4,n),H(a,(t*5+3)*4+2,r),H(a,(t*5+4)*4,i)}return{bytes:a,height:i}}function lt(e,t,n){let r=e.triangles.length/3,i=new Uint8Array(t*n*4),a=Array.from({length:1024},()=>[]),o=(e,t)=>Math.max(0,Math.min(t-1,e));for(let t=0;t<r;t++){let n=1/0,r=1/0,i=-1/0,s=-1/0;for(let a=0;a<3;a++){let o=e.triangles[t*3+a],c=e.points[o*2],l=e.points[o*2+1];n=Math.min(n,c),i=Math.max(i,c),r=Math.min(r,l),s=Math.max(s,l)}let c=o(Math.floor(n*32),32),l=o(Math.floor(i*32),32),u=o(Math.floor(r*32),32),d=o(Math.floor(s*32),32);for(let e=u;e<=d;e++)for(let n=c;n<=l;n++)a[e*32+n].push(t)}let s=(t,n,r)=>{let i=e.triangles[t*3],a=e.triangles[t*3+1],o=e.triangles[t*3+2],s=e.points[i*2],c=e.points[i*2+1],l=e.points[a*2],u=e.points[a*2+1],d=e.points[o*2],f=e.points[o*2+1],p=(l-s)*(r-c)-(u-c)*(n-s),m=(d-l)*(r-u)-(f-u)*(n-l),h=(s-d)*(r-f)-(c-f)*(n-d);return p>=-1e-9&&m>=-1e-9&&h>=-1e-9};for(let e=0;e<n;e++)for(let r=0;r<t;r++){let c=(r+.5)/t,l=(e+.5)/n,u=a[o(Math.floor(l*32),32)*32+o(Math.floor(c*32),32)],d=-1;for(let e of u)if(s(e,c,l)){d=e;break}H(i,(e*t+r)*4,d+1)}return i}var ut=1024,dt=null;function ft(e,t){let n=`${e[0]},${e[1]},${t.scale},${t.jitter},${t.seed}`;if(dt&&dt.key===n)return dt.tri;let{points:r,count:i}=at(e,t),a=ot(r,i);return dt={key:n,tri:a},a}var pt=`// Delaunay triangulation of random points (computed on the CPU, see patterns/delaunay.ts). The
// coarse map suggests triangles; the 3x3 texels around the pixel are tested for the one that
// really contains it, so edges are exact. Vertices are stored in canvas UV and converted to
// pattern space here.
float delaunayU16(vec4 t, int hi) {
  return (t[hi] * 255.0 * 256.0 + t[hi + 1] * 255.0) / 65535.0;
}
vec2 delaunayVertex(sampler2D table, int tri, int k, vec2 aspect, float scale, vec2 origin) {
  int texel = tri * 5 + k;
  int w = textureSize(table, 0).x;
  vec4 t = texelFetch(table, ivec2(texel % w, texel / w), 0);
  vec2 uv = vec2(delaunayU16(t, 0), delaunayU16(t, 2)) * 3.0 - 1.0;
  return (uv * aspect - origin) * scale;
}
int delaunayNeighbor(sampler2D table, int tri, int edge) {
  int texel = tri * 5 + (edge == 2 ? 4 : 3);
  int w = textureSize(table, 0).x;
  vec4 t = texelFetch(table, ivec2(texel % w, texel / w), 0);
  float v = edge == 1 ? delaunayU16(t, 2) : delaunayU16(t, 0);
  return int(v * 65535.0 + 0.5) - 1;
}
// Signed distance to the line through a->b (positive inside for counter-clockwise triangles).
float delaunayEdge(vec2 q, vec2 a, vec2 b) {
  vec2 e = b - a;
  return ((e.x * (q.y - a.y)) - (e.y * (q.x - a.x))) / max(length(e), 1e-6);
}
Cell cell_delaunay(vec2 q, vec2 uv, vec2 aspect, float scale, vec2 origin, sampler2D map, sampler2D table) {
  ivec2 ms = textureSize(map, 0);
  ivec2 mc = ivec2(floor(uv * vec2(ms) - 0.5));
  int tri = -1;
  int fallback = -1;
  vec2 v0 = vec2(0.0), v1 = vec2(0.0), v2 = vec2(0.0);
  float d0 = 0.0, d1 = 0.0, d2 = 0.0;
  for (int j = 0; j <= 1 && tri < 0; j++) {
    for (int i = 0; i <= 1 && tri < 0; i++) {
      ivec2 c = clamp(mc + ivec2(i, j), ivec2(0), ms - 1);
      vec4 t = texelFetch(map, c, 0);
      int id = int(delaunayU16(t, 0) * 65535.0 + 0.5) - 1;
      if (id < 0) continue;
      if (fallback < 0) fallback = id;
      vec2 a = delaunayVertex(table, id, 0, aspect, scale, origin);
      vec2 b = delaunayVertex(table, id, 1, aspect, scale, origin);
      vec2 cc = delaunayVertex(table, id, 2, aspect, scale, origin);
      float e0 = delaunayEdge(q, a, b), e1 = delaunayEdge(q, b, cc), e2 = delaunayEdge(q, cc, a);
      if (e0 >= -1e-4 && e1 >= -1e-4 && e2 >= -1e-4) {
        tri = id; v0 = a; v1 = b; v2 = cc; d0 = e0; d1 = e1; d2 = e2;
      }
    }
  }
  Cell c;
  if (tri < 0) {
    // Between map texels near a vertex: use the suggested triangle anyway (edges stay exact enough).
    tri = max(fallback, 0);
    v0 = delaunayVertex(table, tri, 0, aspect, scale, origin);
    v1 = delaunayVertex(table, tri, 1, aspect, scale, origin);
    v2 = delaunayVertex(table, tri, 2, aspect, scale, origin);
    d0 = delaunayEdge(q, v0, v1); d1 = delaunayEdge(q, v1, v2); d2 = delaunayEdge(q, v2, v0);
  }
  int edge = d0 <= d1 && d0 <= d2 ? 0 : d1 <= d2 ? 1 : 2;
  float nearest = min(d0, min(d1, d2));
  c.id = vec2(float(tri), 0.0);
  c.center = (v0 + v1 + v2) / 3.0;
  c.edgeDist = max(nearest, 0.0);
  c.centerDist = distance(q, c.center);
  int nb = delaunayNeighbor(table, tri, edge);
  if (nb >= 0) {
    c.neighbor = (delaunayVertex(table, nb, 0, aspect, scale, origin)
      + delaunayVertex(table, nb, 1, aspect, scale, origin)
      + delaunayVertex(table, nb, 2, aspect, scale, origin)) / 3.0;
  } else {
    c.neighbor = c.center;
  }
  return c;
}
`,mt=`// Regular pointy-top hexagons, one unit across (flat to flat). A tiling cannot jitter, so \`jitter\`
// and \`seed\` are accepted for the shared pattern signature and ignored.
float hexDist(vec2 p) {
  p = abs(p);
  return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
}
Cell cell_hex(vec2 q, float jitter, float seed) {
  const vec2 r = vec2(1.0, 1.7320508);
  const vec2 h = r * 0.5;
  vec2 a = mod(q, r) - h;
  vec2 b = mod(q - h, r) - h;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;   // offset from the nearest centre
  Cell c;
  c.center = q - gv;
  c.id = c.center;
  c.edgeDist = 0.5 - hexDist(gv);
  c.centerDist = length(gv);
  // The neighbour across the nearest flat side: centres are one unit apart along its normal.
  vec2 ag = abs(gv);
  vec2 sg = vec2(gv.x >= 0.0 ? 1.0 : -1.0, gv.y >= 0.0 ? 1.0 : -1.0);
  bool side = ag.x > dot(ag, normalize(vec2(1.0, 1.7320508)));
  c.neighbor = c.center + (side ? vec2(sg.x, 0.0) : sg * vec2(0.5, 0.8660254));
  return c;
}
`,ht=`// Broken glass: shards radiating from the pattern-space origin. Voronoi in log-polar space on a
// lattice stretched radially, so shards point at the impact and grow with distance from it.
// Log-polar is conformal (local scale r / SHARDS_KR), so w-space distances convert to pattern
// units; the angular coordinate wraps through the seed hash so the seam at ±pi is invisible.
const float SHARDS_N = 26.0;                          // wedges around the impact
const float SHARDS_KR = SHARDS_N / 6.2831853;         // radial cells per e-fold (conformal)
const float SHARDS_STRETCH = 2.4;                     // radial lattice spacing (elongation)
vec2 shardsSeed(vec2 cell, float jitter, float seed) {
  vec2 h = hash22(vec2(mod(cell.x, SHARDS_N), cell.y) + seed);
  vec2 j = mix(vec2(0.5), h, jitter);
  return vec2(cell.x + j.x, (cell.y + j.y) * SHARDS_STRETCH);
}
vec2 shardsToPattern(vec2 w) {
  float angle = w.x / SHARDS_N * 6.2831853;
  return exp(w.y / SHARDS_KR) * vec2(cos(angle), sin(angle));
}
Cell cell_shards(vec2 q, float jitter, float seed) {
  jitter = clamp(jitter, 0.0, 0.999);
  float r = max(length(q), 0.3);                      // one wedge-shaped cell per direction at the impact
  vec2 w = vec2(atan(q.y, q.x) / 6.2831853 * SHARDS_N, log(r) * SHARDS_KR);
  vec2 n = vec2(floor(w.x), floor(w.y / SHARDS_STRETCH));
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 1e9;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 rr = shardsSeed(n + g, jitter, seed) - w;
      float d = dot(rr, rr);
      if (d < md) { md = d; mr = rr; mg = g; }
    }
  }
  float edge = 1e9;
  vec2 ng = mg;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 rr = shardsSeed(n + g, jitter, seed) - w;
      vec2 dr = rr - mr;
      if (dot(dr, dr) > 1e-5) {
        float e = dot(0.5 * (mr + rr), normalize(dr));
        if (e < edge) { edge = e; ng = g; }
      }
    }
  }
  float toPattern = r / SHARDS_KR;
  Cell c;
  c.id = vec2(mod(n.x + mg.x, SHARDS_N), n.y + mg.y);
  c.center = shardsToPattern(shardsSeed(n + mg, jitter, seed));
  c.neighbor = shardsToPattern(shardsSeed(n + ng, jitter, seed));
  c.edgeDist = edge * toPattern;
  c.centerDist = sqrt(md) * toPattern;
  return c;
}
`,gt=`// Regular equilateral triangles, one unit on a side. A tiling cannot jitter, so \`jitter\` and \`seed\`
// are accepted for the shared pattern signature and ignored.
vec2 triLattice(vec2 a) { return vec2(a.x - a.y * 0.5, a.y * 0.8660254); }
float triLine(vec2 q, vec2 a, vec2 b) {
  vec2 e = b - a;
  return abs(e.x * (q.y - a.y) - e.y * (q.x - a.x)) / max(length(e), 1e-6);
}
Cell cell_triangle(vec2 q, float jitter, float seed) {
  vec2 s = vec2(q.x + q.y / 1.7320508, q.y / 0.8660254);   // skew to a unit square lattice
  vec2 n = floor(s);
  vec2 f = fract(s);
  bool upper = f.x + f.y > 1.0;
  vec2 a = triLattice(upper ? n + vec2(1.0, 0.0) : n);
  vec2 b = triLattice(upper ? n + vec2(1.0, 1.0) : n + vec2(1.0, 0.0));
  vec2 cc = triLattice(n + vec2(0.0, 1.0));
  float d0 = triLine(q, a, b), d1 = triLine(q, b, cc), d2 = triLine(q, cc, a);
  Cell c;
  c.id = n * 2.0 + vec2(upper ? 1.0 : 0.0, 0.0);
  c.center = (a + b + cc) / 3.0;
  c.edgeDist = min(d0, min(d1, d2));
  c.centerDist = distance(q, c.center);
  // The neighbour across the nearest edge is the mirror image of this triangle.
  vec2 ea = d0 <= d1 && d0 <= d2 ? a : d1 <= d2 ? b : cc;
  vec2 eb = d0 <= d1 && d0 <= d2 ? b : d1 <= d2 ? cc : a;
  vec2 e = normalize(eb - ea);
  vec2 rel = c.center - ea;
  c.neighbor = ea + 2.0 * dot(rel, e) * e - rel;
  return c;
}
`,_t=`// Jittered-grid Voronoi with exact distance to the nearest cell edge (bisector method, Quilez).
// q: pattern space (aspect space * scale). jitter 0 = regular grid, 1 = fully random seeds.
// Also reports the centre of the cell across that nearest edge, so effects can treat an edge
// symmetrically from both sides.
vec2 voronoiSeed(vec2 cell, float jitter, float seed) {
  return hash22(cell + seed) * jitter + (1.0 - jitter) * 0.5;
}
Cell cell_voronoi(vec2 q, float jitter, float seed) {
  jitter = clamp(jitter, 0.0, 0.999);
  vec2 n = floor(q);
  vec2 f = fract(q);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + voronoiSeed(n + g, jitter, seed) - f;
      float d = dot(r, r);
      if (d < md) { md = d; mr = r; mg = g; }
    }
  }
  float edge = 8.0;
  vec2 ng = mg;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 r = g + voronoiSeed(n + g, jitter, seed) - f;
      vec2 dr = r - mr;
      if (dot(dr, dr) > 1e-5) {
        float e = dot(0.5 * (mr + r), normalize(dr));
        if (e < edge) { edge = e; ng = g; }
      }
    }
  }
  Cell c;
  c.id = n + mg;
  c.center = n + mg + voronoiSeed(n + mg, jitter, seed);
  c.neighbor = n + ng + voronoiSeed(n + ng, jitter, seed);
  c.edgeDist = edge;
  c.centerDist = sqrt(md);
  return c;
}
`,vt=`// Cell tessellation: optional flat per-cell fill, per-cell refraction and shading (broken glass),
// an anti-aliased edge network, per-cell mask sampling, and a lift where cells rise toward the
// camera (magnified about the camera centre, with a lit bevel and a cast shadow). Lines take the
// brighter of the two cells sharing an edge so they stay continuous where neighbours differ.

// Lift (0 = flat) of the cell centred at \`center\` (pattern units): the \`liftFrom\` mask sampled at
// the cell centre through this effect's remap, so a whole cell rises as one.
float tessLift(
  vec2 center, float scale, vec2 origin, vec2 aspect, MaskRemap remap, float restLift, float peakLift
) {
  vec2 uv = clamp((center / scale + origin) / aspect, 0.0, 1.0);
  return max(mix(restLift, peakLift, maskAt(uv, remap)), 0.0);
}

void fx_tessellate(
  inout FxCtx c, TessellateParams rest, TessellateParams peak, sampler2D data_triMap, sampler2D data_triTable
) {
  vec2 origin = rest.origin * c.aspect;
  vec2 q = (c.p - origin) * rest.scale;
  Cell cell = CELLAT(q);
  float h = 0.0;        // lift of the cell shown at this pixel
  float hBelow = 0.0;   // lift of the neighbour across the nearest edge (it may cast a shadow)
  MaskRemap liftRemap = c.maskRemap;
  liftRemap.channel = rest.liftFrom;
  bool lifting = rest.lift > 0.0 || peak.lift > 0.0;   // uniform: no cost while the lift is off
  if (lifting) {
    // A lifted cell is nearer the camera, so it is magnified about the camera centre: its outline
    // and its content slide outward. Per pixel, un-lift the coordinate by the lift of the cell
    // found there (twice, as the un-lifted point may land in a differently lifted cell), and let
    // a higher neighbour win where its magnified outline reaches over this cell's edge.
    vec2 camUv = rest.cameraMode == 1 && c.pointerActive > 0.5 ? c.pointer
      : rest.cameraMode == 2 && rest.hasClick > 0.5 ? rest.clickPos : rest.camera;
    vec2 cam = (camUv * c.aspect - origin) * rest.scale;
    vec2 q0 = q;
    Cell first = cell;
    float hA = tessLift(cell.center, rest.scale, origin, c.aspect, liftRemap, rest.lift, peak.lift);
    q = cam + (q0 - cam) / (1.0 + hA);
    cell = CELLAT(q);
    h = tessLift(cell.center, rest.scale, origin, c.aspect, liftRemap, rest.lift, peak.lift);
    q = cam + (q0 - cam) / (1.0 + h);
    cell = CELLAT(q);
    float hN = tessLift(first.neighbor, rest.scale, origin, c.aspect, liftRemap, rest.lift, peak.lift);
    vec2 qN = cam + (q0 - cam) / (1.0 + hN);
    Cell cellN = CELLAT(qN);
    if (hN > h && distance(cellN.center, first.neighbor) < 1e-3) {
      cell = cellN;
      q = qN;
      h = hN;
    }
    hBelow = tessLift(cell.neighbor, rest.scale, origin, c.aspect, liftRemap, rest.lift, peak.lift);
  }
  vec2 uvq = (q / rest.scale + origin) / c.aspect;   // this pixel's un-lifted canvas UV
  vec2 centerUv = clamp((cell.center / rest.scale + origin) / c.aspect, 0.0, 1.0);
  vec2 neighborUv = clamp((cell.neighbor / rest.scale + origin) / c.aspect, 0.0, 1.0);
  float m = rest.maskSampling == 1 ? maskAt(centerUv, c.maskRemap) : c.mask;
  float mLine = rest.maskSampling == 1 ? max(m, maskAt(neighborUv, c.maskRemap)) : c.mask;
  TessellateParams p = tessellate_resolve(rest, peak, m);
  TessellateParams pl = tessellate_resolve(rest, peak, mLine);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);   // derivatives outside any branch
  // Pattern units per device pixel, from the pattern coordinate itself. Taking it from the unsigned
  // edge distance would collapse wherever a derivative quad straddles an edge (dashed lines).
  float w = max(length(dFdx(q)), 1e-6);

  // A lifted cell shows the source magnified: re-sampled, like refraction (place tessellate first).
  c.color = mix(c.color, sampleSourceGrad(clamp(uvq, 0.0, 1.0), dx, dy), step(1e-5, h));

  // Refraction: each cell re-samples the source shifted by its own random offset (glass shards).
  // Only when non-zero, so earlier effects survive at rest; place tessellate first when using it.
  vec2 jolt = (hash22(cell.id + rest.seed + 7.0) - 0.5) * 2.0;
  vec2 shiftUv = clamp(uvq + jolt * p.refraction / c.aspect, 0.0, 1.0);
  vec4 refracted = sampleSourceGrad(shiftUv, dx, dy);
  c.color = mix(c.color, refracted, step(1e-5, abs(p.refraction)));

  // Flat fill samples the source at the cell centre with this pixel's derivatives (right mip level).
  vec4 cellColor = sampleSourceGrad(centerUv, dx, dy);
  c.color = mix(c.color, cellColor, p.fillMix);

  // Per-cell brightness variance (facets catching the light differently).
  c.color.rgb *= max(1.0 + (hash12(cell.id + rest.seed + 3.0) - 0.5) * 2.0 * p.shade, 0.0);

  if (lifting) {
    // Relief: a bevel along the edges, lit where the edge faces \`light\` and shadowed opposite, plus
    // the shadow a higher neighbour casts onto this cell. Both saturate at a lift of 1/8.
    vec2 light = normalize(rest.light * c.aspect + vec2(1e-6, 0.0));
    vec2 n = normalize(cell.neighbor - cell.center + vec2(1e-6, 0.0));
    float k = min(h * 8.0, 1.0);
    float rim = 1.0 - smoothstep(0.0, max(rest.bevel, 1e-3), cell.edgeDist);
    float facing = dot(n, light);
    c.color.rgb *= max(1.0 + k * (0.08 + rim * facing * rest.relief), 0.0);
    float drop = min(max(hBelow - h, 0.0) * 8.0, 1.0);
    float reach = 1.0 - smoothstep(0.0, max(rest.bevel * 2.0, 1e-3), cell.edgeDist);
    c.color.rgb *= 1.0 - drop * reach * max(facing, 0.0) * rest.shadow;
  }

  // Edge network: lineWidth is in device pixels; \`w\` converts to pattern units.
  float line = lineCoverage(cell.edgeDist, pl.lineWidth, w);
  c.color.rgb = mix(c.color.rgb, pl.lineColor, line * pl.lineOpacity);
  // Later effects that inherit the mask (adjust after tessellate) see the same value on both sides
  // of a line, so a line is not brighter on one side than the other.
  c.mask = mix(m, mLine, line);
}
`,yt=`struct Cell { vec2 id; vec2 center; vec2 neighbor; float edgeDist; float centerDist; };`,bt={voronoi:_t,hex:mt,triangle:gt,delaunay:pt,shards:ht},xt=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,St=e=>({scale:xt(e.scale,14),jitter:xt(e.jitter,.9),seed:xt(e.seed,0)}),U=e=>e.pattern===`delaunay`,Ct=new Uint8Array(4);function wt(e){let t=null,n=!1,r=r=>{t=e.resolveUv(r),n=!0,e.requestRender()},i=e=>{let t=e;r({clientX:t.clientX,clientY:t.clientY})};return e.pointerTarget?.addEventListener(`click`,i),{update(e,r){t&&(r(`clickPos`,t),r(`hasClick`,[1]),n=!1)},trigger:r,isIdle:()=>!n,dispose(){e.pointerTarget?.removeEventListener(`click`,i)}}}var Tt={type:`tessellate`,label:`Tessellate`,description:`Cell tessellation: Voronoi, hexagons, triangles, a Delaunay triangulation of random points, or glass shards around an impact point. Flat per-cell fill, per-cell refraction and shading for a broken-glass look, an anti-aliased edge network, and per-cell mask sampling so whole cells light up as a unit.`,structural:[{name:`pattern`,values:[`voronoi`,`hex`,`triangle`,`delaunay`,`shards`],default:`voronoi`,description:"`voronoi` (jittered seeds), `hex` and `triangle` tilings, `delaunay` (triangulation of jittered points, computed on the CPU), `shards` (cracks radiating from `origin`)."}],params:[{name:`scale`,type:`float`,default:14,min:2,max:60,step:.5,description:"Cells per aspect unit (across the shorter side). For `shards`: impact disc size."},{name:`jitter`,type:`float`,default:.9,min:0,max:1,step:.01,description:`0 = regular grid, 1 = fully random seeds (voronoi, delaunay, shards).`},{name:`seed`,type:`float`,default:0,min:0,max:100,step:1},{name:`origin`,type:`vec2`,default:[0,0],description:"Pattern origin in canvas UV: the impact point for `shards` (a plain offset for other patterns)."},{name:`lineWidth`,type:`float`,default:1.2,neutral:0,driven:!0,min:0,max:6,step:.1,description:`Device pixels.`},{name:`lineColor`,type:`color`,default:`#ffffff`,driven:!0},{name:`lineOpacity`,type:`float`,default:.7,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`fillMix`,type:`float`,default:0,driven:!0,min:0,max:1,step:.01,description:`0 = original pixels, 1 = flat colour per cell.`},{name:`refraction`,type:`float`,default:0,neutral:0,driven:!0,min:0,max:.1,step:.001,description:`Per-cell random shift of the image in aspect units (broken glass). Re-samples the source: place this effect first.`},{name:`shade`,type:`float`,default:0,neutral:0,driven:!0,min:0,max:1,step:.01,description:`Per-cell brightness variance (facets).`},{name:`maskSampling`,type:`int`,default:`pixel`,options:[`pixel`,`cell`],description:"`cell` samples the mask at the cell centre so whole cells switch together."},{name:`lift`,type:`float`,default:0,neutral:0,driven:!0,min:0,max:.5,step:.005,description:`How far cells rise toward the camera (0 = flat; 0.1 = a lifted cell looks 10 % bigger, with a lit rim and a cast shadow). Drive it with a click ring so cells push out of the page as the ring passes. Re-samples the source: place this effect first.`},{name:`liftFrom`,type:`mask`,default:`main`,description:"Named mask that drives the lift (read through this effect's `mask` remap), so a click ring can lift cells while the cursor reveals them."},{name:`camera`,type:`vec2`,default:[.5,.5],description:"Camera centre in canvas UV: lifted cells grow away from it (`cameraMode: center`)."},{name:`cameraMode`,type:`int`,default:`center`,options:[`center`,`pointer`,`click`],description:"`center` uses `camera`, `pointer` follows the pointer, `click` sits at the last click (or `engine.trigger(id, payload)`)."},{name:`bevel`,type:`float`,default:.18,min:0,max:.6,step:.01,description:`Width of the lit and shadowed rim on lifted cells, in cells.`},{name:`relief`,type:`float`,default:.8,min:0,max:2,step:.05,description:`Strength of the rim lighting on lifted cells.`},{name:`shadow`,type:`float`,default:.7,min:0,max:1,step:.01,description:`Darkness of the shadow a lifted cell casts on its lower neighbours.`},{name:`light`,type:`vec2`,default:[-.6,-.8],description:`Direction toward the light in canvas space (y down); the default lights from the upper left.`},{name:`clickPos`,type:`vec2`,default:[.5,.5],runtime:!0},{name:`hasClick`,type:`float`,default:0,runtime:!0}],data:[{id:`triMap`,size:(e,t)=>{if(!U(e))return[1,1];let n=Math.max(xt(e.scale,14),1);return[Math.ceil(t[0]*n*6),Math.ceil(t[1]*n*6)]},fill:(e,t,n)=>{if(!U(e))return Ct;let r=Math.min(t,n);return lt(ft([t/r,n/r],St(e)),t,n)}},{id:`triTable`,size:(e,t)=>U(e)?[ut,ct(ft(t,St(e)),ut).height]:[1,1],fill:(e,t,n)=>{if(!U(e))return Ct;let r=ct(ft(Et.get(`${t}x${n}`)??[1,1],St(e)),t);if(r.height===n)return r.bytes;let i=new Uint8Array(t*n*4);return i.set(r.bytes.subarray(0,i.length)),i}}],createRuntime:wt,glsl:e=>{let t=e.pattern??`voronoi`,n=bt[t]??_t,r=e=>t===`delaunay`?`cell_delaunay(${e}, ((${e}) / rest.scale + origin) / c.aspect, c.aspect, rest.scale, origin, data_triMap, data_triTable)`:`cell_${t}(${e}, rest.jitter, rest.seed)`;return{shared:[yt,n],body:vt.replace(/CELLAT\((\w+)\)/g,(e,t)=>r(t))}}},Et=new Map,Dt=Tt.data[1].size;Tt.data[1].size=(e,t,n)=>{let r=Dt(e,t,n);return Et.set(`${r[0]}x${r[1]}`,t),r};var Ot=`// The fluid seen three ways: the image dragged along by the flow map, a tint by vorticity, or
// rheoscopic flakes that light up where the flow runs along \`lightDir\` and where it shears.
void fx_fluid(
  inout FxCtx c, FluidParams rest, FluidParams peak,
  sampler2D pre_vel, sampler2D pre_div, sampler2D pre_p1, sampler2D pre_p2, sampler2D pre_p3,
  sampler2D pre_p4, sampler2D pre_p5, sampler2D pre_proj, sampler2D pre_flow
) {
  FluidParams p = fluid_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  vec4 s = texture(pre_proj, c.uv);
  vec2 v = s.a > 0.5 ? fluidDec(s) : vec2(0.0);
  // Curl stored by the projection pass, sampled bilinearly, faded out along the walls.
  float edge = smoothstep(0.0, 0.04, min(min(c.uv.x, 1.0 - c.uv.x), min(c.uv.y, 1.0 - c.uv.y)));
  float curl = (s.a > 0.5 ? (s.b - 0.5) * 4.0 : 0.0) * rest.gain * edge;
  float w = clamp(curl, -1.0, 1.0);

  if (rest.view == 0) {
    // The image dragged along: sample the source where this texel's colour came from.
    vec4 f = texture(pre_flow, c.uv);
    vec2 m = f.a > 0.5 ? f.rg : c.uv;
    vec4 flowed = sampleSourceGrad(clamp(m, 0.0, 1.0), dx, dy);
    c.color = mix(c.color, flowed, p.amount);
  } else if (rest.view == 1) {
    vec3 tint = w > 0.0 ? p.colorA : p.colorB;
    c.color.rgb += tint * abs(w) * p.amount;
  } else {
    // Rheoscopic flakes: aligned with the flow, bright where it runs along the light and where
    // it shears (the swirls), dark across the light.
    float sp = length(v);
    vec2 dir = v / max(sp, 1e-4);
    float along = abs(dot(dir, normalize(rest.lightDir + vec2(1e-4, 0.0))));
    float moving = smoothstep(0.02, 0.25, sp) * edge;
    float flake = mix(0.5, along * along, moving) + abs(w) * 0.6;
    c.color.rgb *= 1.0 + p.amount * (flake * 1.4 - 0.7);
  }
  if (rest.writeMask) c.mask = abs(w);
}
`,kt=`
vec2 fluidDec(vec4 s) { return (s.rg - 0.5) * 8.0; }
vec4 fluidEnc(vec2 v, float b, float a) { return vec4(v * 0.125 + 0.5, b, a); }
float fluidPDec(float x) { return (x - 0.5) * 10.0; }
float fluidPEnc(float p) { return clamp(p * 0.1 + 0.5, 0.0, 1.0); }
`,At=`
float fluidWall(vec2 uv) {
  vec2 t = u_texel * 2.0;
  return step(t.x, uv.x) * step(uv.x, 1.0 - t.x) * step(t.y, uv.y) * step(uv.y, 1.0 - t.y);
}
`,jt=`
vec2 fluidVelAt(vec2 uv) {
  vec4 s = texture(u_input, clamp(uv, 0.0, 1.0));
  return s.a > 0.5 ? fluidDec(s) : vec2(0.0);
}
// The curl the projection pass stored in its blue channel (zero before the first frame).
float fluidCurlAt(vec2 uv) {
  vec4 s = texture(u_input, clamp(uv, 0.0, 1.0));
  return s.a > 0.5 ? (s.b - 0.5) * 4.0 : 0.0;
}
vec4 prepass_vel(vec2 uv, FluidParams p) {
  float dt = clamp(u_dt, 0.0, 0.05) * p.speed;
  vec2 v0 = fluidVelAt(uv);
  // Semi-Lagrangian advection: fetch the velocity that arrives here.
  vec2 back = uv - v0 * dt / u_aspect;
  vec2 v = fluidVelAt(back);
  // Vorticity confinement: push along the gradient of |curl| to sharpen the swirls.
  vec2 t = u_texel;
  float c0 = fluidCurlAt(uv);
  float cr = abs(fluidCurlAt(uv + vec2(t.x, 0.0))), cl = abs(fluidCurlAt(uv - vec2(t.x, 0.0)));
  float cb = abs(fluidCurlAt(uv + vec2(0.0, t.y))), ca = abs(fluidCurlAt(uv - vec2(0.0, t.y)));
  vec2 n = vec2(cr - cl, cb - ca);
  n /= length(n) + 1e-5;
  v += vec2(n.y, -n.x) * c0 * p.vorticity * dt * 40.0;
  // Wind: the field relaxes toward a background stream.
  v += (p.wind - v) * clamp(dt * p.windGrip, 0.0, 1.0);
  // Damping.
  v *= exp(-p.damping * dt);
  // The pointer is a solid body: inside it the fluid moves with the pointer.
  vec2 pp = p.pointerPos * u_aspect;
  float bodyMask = (1.0 - smoothstep(p.body * 0.6, p.body, distance(uv * u_aspect, pp))) * p.pointerPresent;
  v = mix(v, p.pointerVel * p.drag, bodyMask);
  // Stirring: noise-driven velocity where the stir mask is set (a click burst, or everywhere).
  float stir = maskChannel(uv, p.stirFrom) * p.stir;
  if (stir > 0.0) {
    vec2 q = uv * u_aspect * p.stirScale + vec2(u_time * 0.9, -u_time * 0.7);
    float e = 0.05;
    float n0 = vnoise(q);
    vec2 g = vec2(vnoise(q + vec2(e, 0.0)) - n0, vnoise(q + vec2(0.0, e)) - n0) / e;
    v += vec2(g.y, -g.x) * stir * dt * 6.0;
  }
  v *= fluidWall(uv);
  return fluidEnc(v, 0.0, 1.0);
}`,Mt=`
vec4 prepass_div(vec2 uv, FluidParams p) {
  vec2 t = u_texel;
  vec4 s = texture(u_input, uv);
  vec2 v = fluidDec(s);
  float r = fluidDec(texture(u_input, clamp(uv + vec2(t.x, 0.0), 0.0, 1.0))).x;
  float l = fluidDec(texture(u_input, clamp(uv - vec2(t.x, 0.0), 0.0, 1.0))).x;
  float b = fluidDec(texture(u_input, clamp(uv + vec2(0.0, t.y), 0.0, 1.0))).y;
  float a = fluidDec(texture(u_input, clamp(uv - vec2(0.0, t.y), 0.0, 1.0))).y;
  float div = 0.5 * ((r - l) + (b - a));
  return vec4(fluidPEnc(div), v * 0.125 + 0.5, 1.0);
}`,W=(e,t)=>`
vec4 prepass_${e}(vec2 uv, FluidParams p) {
  vec2 t = u_texel;
  vec4 s = texture(u_input, uv);
  ${t?`float div = fluidPDec(s.r); vec2 vel = s.gb; float pr = 0.0, pl = 0.0, pb = 0.0, pa = 0.0;`:`float div = fluidPDec(s.a); vec2 vel = s.gb;`}
  ${t?``:`float pr = fluidPDec(texture(u_input, clamp(uv + vec2(t.x, 0.0), 0.0, 1.0)).r);
  float pl = fluidPDec(texture(u_input, clamp(uv - vec2(t.x, 0.0), 0.0, 1.0)).r);
  float pb = fluidPDec(texture(u_input, clamp(uv + vec2(0.0, t.y), 0.0, 1.0)).r);
  float pa = fluidPDec(texture(u_input, clamp(uv - vec2(0.0, t.y), 0.0, 1.0)).r);`}
  float pressure = (pr + pl + pb + pa - div) * 0.25;
  return vec4(fluidPEnc(pressure), vel, ${t?`s.r`:`s.a`});
}`,Nt=`
vec4 prepass_proj(vec2 uv, FluidParams p) {
  vec2 t = u_texel;
  vec4 s = texture(u_input, uv);
  vec2 v = (s.gb - 0.5) * 8.0;
  float pr = fluidPDec(texture(u_input, clamp(uv + vec2(t.x, 0.0), 0.0, 1.0)).r);
  float pl = fluidPDec(texture(u_input, clamp(uv - vec2(t.x, 0.0), 0.0, 1.0)).r);
  float pb = fluidPDec(texture(u_input, clamp(uv + vec2(0.0, t.y), 0.0, 1.0)).r);
  float pa = fluidPDec(texture(u_input, clamp(uv - vec2(0.0, t.y), 0.0, 1.0)).r);
  v -= 0.5 * vec2(pr - pl, pb - pa);
  v *= fluidWall(uv);
  // Curl of the field, from the pre-projection velocities the input carries: subtracting a
  // gradient leaves the curl unchanged, and storing it here gives the views a smooth field.
  float vyr = (texture(u_input, clamp(uv + vec2(t.x, 0.0), 0.0, 1.0)).b - 0.5) * 8.0;
  float vyl = (texture(u_input, clamp(uv - vec2(t.x, 0.0), 0.0, 1.0)).b - 0.5) * 8.0;
  float vxb = (texture(u_input, clamp(uv + vec2(0.0, t.y), 0.0, 1.0)).g - 0.5) * 8.0;
  float vxa = (texture(u_input, clamp(uv - vec2(0.0, t.y), 0.0, 1.0)).g - 0.5) * 8.0;
  float curl = 0.5 * ((vyr - vyl) - (vxb - vxa)) * fluidWall(uv);
  return fluidEnc(v, clamp(curl * 0.25 + 0.5, 0.0, 1.0), 1.0);
}`,Pt=`
vec4 prepass_flow(vec2 uv, FluidParams p) {
  float dt = clamp(u_dt, 0.0, 0.05) * p.speed;
  vec4 s = texture(u_input, uv);
  vec2 v = s.a > 0.5 ? fluidDec(s) : vec2(0.0);
  vec4 prev = texture(u_prev, clamp(uv - v * dt / u_aspect, 0.0, 1.0));
  vec2 m = prev.a > 0.5 ? prev.rg : uv;
  m = mix(m, uv, clamp(p.settle * dt, 0.0, 1.0));
  return vec4(m, 0.0, 1.0);
}`,Ft=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function It(e){let t=0,n=0,r=null;return{update(i,a){let o=e.pointer,[s,c]=i.aspect;if(o.active&&r&&i.dt>0){let e=1-Math.exp(-i.dt/.05),a=(o.uv[0]-r[0])*s/i.dt,l=(o.uv[1]-r[1])*c/i.dt;t+=(Math.max(-4,Math.min(4,a))-t)*e,n+=(Math.max(-4,Math.min(4,l))-n)*e}else o.active||(t=0,n=0);r=o.active?[o.uv[0],o.uv[1]]:null,a(`pointerPos`,[o.uv[0],o.uv[1]]),a(`pointerVel`,[t,n]),a(`pointerPresent`,[+!!o.active])},isIdle:()=>Math.abs(t)+Math.abs(n)<.001}}var G=(e,t,n,r=!1)=>({id:e,input:t,scale:.25,feedback:r,body:kt+At+n}),Lt={type:`fluid`,label:`Fluid`,description:"A cheap incompressible fluid on a quarter-resolution grid (semi-Lagrangian advection, vorticity confinement, five pressure steps). The pointer is a solid body that pushes the fluid and leaves a wake when dragged; `wind` adds a stream so a resting body sheds vortices; the `stirFrom` mask (a click burst, or everywhere) injects turbulence. `view` drags the image with the flow, tints it by vorticity, or shades it like a rheoscopic fluid whose flakes align with the flow; `writeMask` hands the vorticity to the effects that follow.",params:[{name:`view`,type:`int`,default:`flow`,options:[`flow`,`vorticity`,`flakes`],description:"`flow` drags the image along, `vorticity` tints swirls with `colorA` / `colorB`, `flakes` shades like mica flakes aligned with the flow."},{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01,description:`Strength of the view over the image.`},{name:`speed`,type:`float`,default:1,min:.1,max:3,step:.05,description:`Simulation speed.`},{name:`damping`,type:`float`,default:.15,min:0,max:3,step:.01,description:`Velocity lost per second (viscosity, roughly).`},{name:`vorticity`,type:`float`,default:.3,min:0,max:2,step:.01,description:`Vorticity confinement: sharpens and sustains the swirls.`},{name:`body`,type:`float`,default:.08,min:.01,max:.4,step:.005,description:`Radius of the solid body at the pointer, in aspect units.`},{name:`drag`,type:`float`,default:1,min:0,max:2,step:.01,description:`How much the body carries the fluid with it (1 = a solid).`},{name:`wind`,type:`vec2`,default:[0,0],description:`Background stream in aspect units per second (a resting body sheds vortices into it).`},{name:`windGrip`,type:`float`,default:.3,min:0,max:3,step:.01,description:`How strongly the field is pulled back to the wind.`},{name:`stirFrom`,type:`mask`,default:`main`,description:`Named mask where turbulence is injected (a click disc, or a static/pulse influence for everywhere).`},{name:`stir`,type:`float`,default:0,min:0,max:3,step:.01,description:`Turbulence strength where the stir mask is set (0 = off).`},{name:`stirScale`,type:`float`,default:8,min:1,max:40,step:.5},{name:`settle`,type:`float`,default:.2,min:0,max:3,step:.01,description:"`flow` view: how fast the dragged image relaxes back into place (per second)."},{name:`gain`,type:`float`,default:1,min:.1,max:10,step:.1,description:`Vorticity scale for the tint, the flakes and the written mask.`},{name:`colorA`,type:`color`,default:`#ff8a3d`,driven:!0,description:`Tint of clockwise swirls.`},{name:`colorB`,type:`color`,default:`#3da5ff`,driven:!0,description:`Tint of counter-clockwise swirls.`},{name:`lightDir`,type:`vec2`,default:[1,.4],description:"`flakes` view: flakes lit when the flow runs along this direction."},{name:`writeMask`,type:`bool`,default:!1,description:"Write the vorticity magnitude (times `gain`) into the mask for the effects that follow."},{name:`pointerPos`,type:`vec2`,default:[.5,.5],runtime:!0},{name:`pointerVel`,type:`vec2`,default:[0,0],runtime:!0},{name:`pointerPresent`,type:`float`,default:0,runtime:!0}],prepasses:[G(`vel`,`proj`,jt),G(`div`,`vel`,Mt),G(`p1`,`div`,W(`p1`,!0)),G(`p2`,`p1`,W(`p2`,!1)),G(`p3`,`p2`,W(`p3`,!1)),G(`p4`,`p3`,W(`p4`,!1)),G(`p5`,`p4`,W(`p5`,!1)),G(`proj`,`p5`,Nt),G(`flow`,`proj`,Pt,!0)],settle:8,animated:e=>{let t=e.wind;return Array.isArray(t)&&(Ft(t[0],0)!==0||Ft(t[1],0)!==0)},createRuntime:It,glsl:()=>({shared:kt,body:Ot})},Rt=`// A single light above the image, the chiaroscuro key light: a point \`height\` above the plane
// (following the pointer, or fixed at \`light\`) with inverse-square falloff, a warm \`color\`,
// candle \`flicker\`, and \`relief\`: the image's own luminance gradient tilts the surface normal,
// so edges facing the light catch it and their far sides fall into shadow. \`ambient\` is what
// the rest of the image keeps: near zero for deep darks, 1 for the plain image.
float lampLum(vec2 uv, vec2 dx, vec2 dy) {
  return luminance(sampleSourceGrad(clamp(uv, 0.0, 1.0), dx, dy).rgb);
}
void fx_lamp(inout FxCtx c, LampParams rest, LampParams peak) {
  LampParams p = lamp_resolve(rest, peak, c.mask);
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);
  vec2 lightUv = rest.followPointer && c.pointerActive > 0.5 ? c.pointer : rest.light;
  // Candle flicker: the flame wanders a little and its brightness breathes.
  float t = c.time * max(rest.flickerSpeed, 0.01);
  vec2 wander = (vec2(vnoise(vec2(t, 1.3)), vnoise(vec2(t, 7.9))) - 0.5) * 0.04 * p.flicker;
  float breathe = 1.0 + (vnoise(vec2(t * 1.7, 3.1)) - 0.5) * 1.6 * p.flicker;
  vec2 lp = (lightUv + wander) * c.aspect;
  vec2 dv = c.p - lp;
  float h = max(p.height, 0.02);
  float d2 = dot(dv, dv);
  // Inverse-square falloff of a point light \`h\` above the plane, 1 at its foot; \`falloff\` widens
  // (below 1) or tightens (above 1) the pool.
  float fall = pow(h * h / (d2 + h * h), max(rest.falloff, 0.05));
  // Relief: the luminance gradient tilts the normal; a flat surface shades to exactly 1, so
  // \`fall\` alone shapes the pool and relief only modulates it.
  vec3 L = normalize(vec3(-dv, h));
  vec2 s = c.texel * max(rest.reliefScale, 0.5);
  float gx = lampLum(c.uv + vec2(s.x, 0.0), dx, dy) - lampLum(c.uv - vec2(s.x, 0.0), dx, dy);
  float gy = lampLum(c.uv + vec2(0.0, s.y), dx, dy) - lampLum(c.uv - vec2(0.0, s.y), dx, dy);
  vec3 n = normalize(vec3(-gx * p.relief * 4.0, -gy * p.relief * 4.0, 1.0));
  float shade = max(dot(n, L), 0.0) / max(L.z, 1e-3);
  c.color.rgb *= p.ambient + p.intensity * breathe * fall * shade * p.color;
}
`,zt=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Bt=e=>typeof e==`number`?e>0:zt(e)&&(typeof e.rest==`number`&&e.rest>0||typeof e.active==`number`&&e.active>0),Vt={type:`lamp`,label:`Lamp`,description:"A single light above the image, following the pointer or fixed at `light`: inverse-square falloff from `height` above the plane, a warm `color`, candle `flicker`, and `relief` that lets the image's own edges catch the light. `ambient` is what the rest of the image keeps (near zero for deep chiaroscuro darks). Multiplies the colour in place, so earlier effects are lit by it.",params:[{name:`light`,type:`vec2`,default:[.3,.3],description:`Light position in canvas UV when it does not follow the pointer.`},{name:`followPointer`,type:`bool`,default:!0,description:"The light sits at the pointer while one is present, else at `light`."},{name:`height`,type:`float`,default:.35,driven:!0,min:.05,max:2,step:.01,description:`Height of the light above the image in aspect units: the size of the pool.`},{name:`falloff`,type:`float`,default:1,min:.2,max:3,step:.05,description:`Exponent on the inverse-square falloff: below 1 widens the pool, above 1 tightens it.`},{name:`intensity`,type:`float`,default:1.3,neutral:0,driven:!0,min:0,max:4,step:.05,description:`Brightness at the foot of the light.`},{name:`ambient`,type:`float`,default:.04,neutral:1,driven:!0,min:0,max:1,step:.01,description:`Light everywhere else: 0 = black beyond the pool, 1 = the plain image.`},{name:`color`,type:`color`,default:`#ffd6a0`,driven:!0},{name:`relief`,type:`float`,default:.6,neutral:0,driven:!0,min:0,max:2,step:.05,description:`Shading from the image's luminance gradient: edges facing the light brighten, far sides darken.`},{name:`reliefScale`,type:`float`,default:2,min:.5,max:8,step:.5,description:`Texels between the gradient samples (larger = broader relief).`},{name:`flicker`,type:`float`,default:0,neutral:0,driven:!0,min:0,max:1,step:.01,description:`Candle flicker: the flame wanders and its brightness breathes.`},{name:`flickerSpeed`,type:`float`,default:9,min:.1,max:40,step:.1,description:`Flicker rate.`}],animated:e=>Bt(e.flicker),glsl:()=>({body:Rt})},Ht="// Tone in linear light: `black` and `white` points, `gamma`, and an S-curve `contrast`\n// (0 = none), mixed over the image by `amount`. Crush the darks for chiaroscuro.\nvoid fx_levels(inout FxCtx c, LevelsParams rest, LevelsParams peak) {\n  LevelsParams p = levels_resolve(rest, peak, c.mask);\n  vec3 v = clamp((c.color.rgb - p.black) / max(p.white - p.black, 1e-3), 0.0, 1.0);\n  v = pow(v, vec3(1.0 / max(p.gamma, 0.05)));\n  v = mix(v, v * v * (3.0 - 2.0 * v), p.contrast);\n  c.color.rgb = mix(c.color.rgb, v, p.amount);\n}\n",Ut={type:`levels`,label:`Levels`,description:"Tone in linear light: `black` and `white` points, `gamma`, and an S-curve `contrast`. Raise `black` to crush the shadows for chiaroscuro; every parameter can be driven by the mask.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`black`,type:`float`,default:0,neutral:0,driven:!0,min:0,max:.5,step:.005,description:`Values at or below this become black.`},{name:`white`,type:`float`,default:1,neutral:1,driven:!0,min:.5,max:1.5,step:.01,description:`Values at or above this become white.`},{name:`gamma`,type:`float`,default:1,neutral:1,driven:!0,min:.2,max:3,step:.01,description:`Below 1 darkens the midtones, above 1 lifts them.`},{name:`contrast`,type:`float`,default:0,neutral:0,driven:!0,min:0,max:1,step:.01,description:`S-curve strength.`}],glsl:()=>({body:Ht})},Wt=`// Darkens (or tints) towards the edges: an ellipse that follows the canvas shape.
void fx_vignette(inout FxCtx c, VignetteParams rest, VignetteParams peak) {
  VignetteParams p = vignette_resolve(rest, peak, c.mask);
  float d = length((c.uv - rest.center) * 2.0);
  float v = smoothstep(p.radius, p.radius + max(p.softness, 1e-3), d);
  c.color.rgb = mix(c.color.rgb, p.color, v * p.amount);
}
`,Gt={type:`vignette`,label:`Vignette`,description:`Darkens (or tints) towards the edges in an ellipse that follows the canvas shape.`,params:[{name:`amount`,type:`float`,default:.7,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`radius`,type:`float`,default:.6,driven:!0,min:0,max:1.5,step:.01,description:`Where darkening starts (0 = centre, 1 = edges).`},{name:`softness`,type:`float`,default:.7,driven:!0,min:.01,max:1.5,step:.01},{name:`color`,type:`color`,default:`#000000`,driven:!0},{name:`center`,type:`vec2`,default:[.5,.5]}],glsl:()=>({body:Wt})},Kt=`// Water: a height field simulated in the \`waterSim\` feedback pre-pass refracts the image by its
// slope and catches a specular highlight. Re-samples the source (place this effect first).
float waterHeight(sampler2D state, vec2 uv) {
  vec4 s = textureLod(state, uv, 0.0);
  return s.a > 0.5 ? s.r * 2.0 - 1.0 : 0.0;   // alpha marks an initialised texel
}

void fx_water(inout FxCtx c, WaterParams rest, WaterParams peak, sampler2D pre_waterSim) {
  WaterParams p = water_resolve(rest, peak, c.mask);
  vec2 t = 1.0 / vec2(textureSize(pre_waterSim, 0));
  float hC = waterHeight(pre_waterSim, c.uv);
  float hL = waterHeight(pre_waterSim, c.uv - vec2(t.x, 0.0));
  float hR = waterHeight(pre_waterSim, c.uv + vec2(t.x, 0.0));
  float hU = waterHeight(pre_waterSim, c.uv - vec2(0.0, t.y));
  float hD = waterHeight(pre_waterSim, c.uv + vec2(0.0, t.y));
  vec2 grad = vec2(hR - hL, hD - hU) * 0.5;   // height per simulation texel
  vec2 dx = dFdx(c.uv), dy = dFdy(c.uv);

  // Refraction: look through the surface along its slope.
  vec2 shift = grad * p.strength;
  vec4 refracted = sampleSourceGrad(clamp(c.uv - shift / c.aspect, 0.0, 1.0), dx, dy);
  c.color = mix(c.color, refracted, step(1e-6, abs(p.strength)));

  // Blinn-Phong glint from the slope, minus the flat-surface baseline so calm water adds nothing.
  vec3 n = normalize(vec3(-grad * rest.relief, 1.0));
  vec3 l = normalize(vec3(rest.light, 0.75));
  vec3 hv = normalize(l + vec3(0.0, 0.0, 1.0));
  float baseline = pow(max(hv.z, 0.0), rest.shininess);
  float spec = max(pow(max(dot(n, hv), 0.0), rest.shininess) - baseline, 0.0) * p.specular;
  c.color.rgb *= max(1.0 + hC * p.shade, 0.0);
  c.color.rgb += rest.tint * spec;
}
`,qt=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,Jt={type:`water`,label:`Water`,description:"A simulated water surface. Wherever the `disturb` mask newly appears the surface is pushed down, so a moving cursor trails waves and a click ripple sends out rings; the slope refracts the image and catches a highlight. Re-samples the source: place it first.",params:[{name:`disturb`,type:`mask`,default:`main`,description:`Named mask whose rising edge disturbs the surface.`},{name:`injection`,type:`float`,default:.35,min:0,max:3,step:.01,description:`Impulse per unit of mask increase.`},{name:`speed`,type:`float`,default:.4,min:.02,max:.5,step:.01,description:`Wave speed (simulation cells per step, squared; 0.5 is the stability limit).`},{name:`damping`,type:`float`,default:.985,min:.9,max:.999,step:.001,description:`Energy kept per step at 60 Hz.`},{name:`resolution`,type:`float`,default:.5,min:.1,max:1,step:.05,description:`Simulation resolution relative to the canvas.`},{name:`strength`,type:`float`,default:.04,neutral:0,driven:!0,min:0,max:.3,step:.001,description:`Refraction in aspect units per unit slope.`},{name:`relief`,type:`float`,default:12,min:0,max:60,step:.5,description:`Slope scale for the lighting.`},{name:`specular`,type:`float`,default:.8,neutral:0,driven:!0,min:0,max:4,step:.01},{name:`shininess`,type:`float`,default:32,min:2,max:200,step:1},{name:`light`,type:`vec2`,default:[-.6,-.8],description:`Light direction in the canvas plane (y down).`},{name:`tint`,type:`color`,default:`#ffffff`,description:`Highlight colour.`},{name:`shade`,type:`float`,default:.35,neutral:0,driven:!0,min:0,max:2,step:.01,description:`Brightness change with height (crests lighter, troughs darker).`}],prepasses:[{id:`waterSim`,input:`source`,feedback:!0,filter:`linear`,size:(e,t,n)=>{let r=Math.min(Math.max(qt(e.resolution,.5),.1),1);return[Math.round(n[0]*r),Math.round(n[1]*r)]},body:`
float waterDec(vec4 s) { return s.a > 0.5 ? s.r * 2.0 - 1.0 : 0.0; }
vec4 prepass_waterSim(vec2 uv, WaterParams p) {
  vec4 prev = texture(u_prev, uv);
  float h = waterDec(prev);
  float hOld = prev.a > 0.5 ? prev.g * 2.0 - 1.0 : 0.0;
  vec2 t = u_texel;
  float lap = waterDec(texture(u_prev, uv + vec2(t.x, 0.0))) + waterDec(texture(u_prev, uv - vec2(t.x, 0.0)))
            + waterDec(texture(u_prev, uv + vec2(0.0, t.y))) + waterDec(texture(u_prev, uv - vec2(0.0, t.y)))
            - 4.0 * h;
  float steps = clamp(u_dt, 0.0, 0.1) / (1.0 / 60.0);   // frame-rate compensation
  float c2 = min(p.speed * steps * steps, 0.5);
  float damping = pow(clamp(p.damping, 0.0, 1.0), steps);
  float v = (h - hOld) * damping + lap * c2;
  float m = maskChannel(uv, p.disturb);
  float inj = max(m - prev.b, 0.0) * p.injection;
  // Waves conserve volume, so the level also relaxes slowly back to zero.
  float hNew = clamp((h + v) * pow(0.995, steps) - inj * 0.35, -1.0, 1.0);
  return vec4(0.5 + 0.5 * hNew, 0.5 + 0.5 * h, m, 1.0);
}`}],settle:6,glsl:()=>({body:Kt})},Yt=`// Drifting blotches: fractal noise over the canvas, thresholded. Keeps the loop alive.
float inf_noise(InfCtx c, NoiseParams p) {
  vec2 q = c.p * p.scale + p.drift * c.time + p.seed;
  float n = fbm2(q, c.time * p.speed);
  return smoothstep(p.threshold - p.softness, p.threshold + p.softness, n) * p.intensity;
}
`,Xt={type:`noise`,label:`Noise`,description:`Drifting organic blotches from fractal noise: the active look appears in patches that move and morph on their own.`,params:[{name:`scale`,type:`float`,default:2.5,min:.2,max:20,step:.1,description:`Blotches per aspect unit.`},{name:`speed`,type:`float`,default:.15,min:0,max:2,step:.01,description:`How fast the shapes morph.`},{name:`drift`,type:`vec2`,default:[.05,.02],description:`Movement in aspect units per second.`},{name:`threshold`,type:`float`,default:.55,min:0,max:1,step:.01,description:`Higher = fewer, smaller patches.`},{name:`softness`,type:`float`,default:.12,min:.001,max:.5,step:.005},{name:`intensity`,type:`float`,default:1,min:0,max:1,step:.01},{name:`seed`,type:`float`,default:0,min:0,max:100,step:1}],animated:e=>typeof e.speed!=`number`||e.speed>0||Array.isArray(e.drift)&&e.drift.some(e=>e!==0),glsl:()=>({body:Yt})},Zt=`// Random bursts: \`lanes\` independent lanes each fire one burst per slot of \`lanes / rate\` seconds,
// at a random point and a random moment inside the slot, lasting \`duration\` seconds. Everything is
// hashed from the time slot, so it is deterministic and needs no state.
float inf_bursts(InfCtx c, BurstsParams p) {
  float acc = 0.0;
  int lanes = clamp(p.lanes, 1, 8);
  float slot = float(lanes) / max(p.rate, 1e-3);
  float life = min(max(p.duration, 1e-3), slot);
  float soft = clamp(p.softness, 0.0, 1.0);
  for (int i = 0; i < 8; i++) {
    if (i >= lanes) break;
    float fi = float(i);
    float t = c.time + hash12(vec2(fi + 1.0, p.seed)) * slot;   // per-lane phase
    float k = floor(t / slot);
    vec2 key = vec2(k, fi) + p.seed * 17.0;
    float start = hash12(key + 1.7) * (slot - life);
    float age = (t - k * slot - start) / life;
    if (age < 0.0 || age > 1.0) continue;
    vec2 pos = hash22(key + 4.2) * u_aspect;
    float radius = max(p.radius * (1.0 + (hash12(key + 9.1) - 0.5) * p.sizeJitter), 1e-4);
    float d = distance(c.p, pos);
    float f;
    if (p.shape == 1) {
      // A ring growing from the point to \`radius\` over the burst's life.
      float band = max(radius * mix(0.05, 0.6, soft), 1e-4);
      f = 1.0 - smoothstep(0.0, band, abs(d - radius * age));
    } else {
      float inner = radius * (1.0 - soft);
      f = 1.0 - smoothstep(min(inner, radius - 1e-4), radius, d);
    }
    float env = p.envelope == 1 ? 1.0 : sin(age * 3.14159265);
    acc = max(acc, f * env * p.intensity);
  }
  return acc;
}
`,Qt={type:`bursts`,label:`Bursts`,description:"Spots that fire on their own at random points and random moments: `rate` bursts per second across `lanes` lanes, each a soft disc or a growing ring lasting `duration`. Drive a glitch, a flash or a reveal with it for a page that keeps twitching without a pointer.",params:[{name:`rate`,type:`float`,default:2,min:.05,max:30,step:.05,description:`Bursts per second, across all lanes.`},{name:`lanes`,type:`int`,default:3,min:1,max:8,step:1,description:`Bursts that can overlap in time.`},{name:`duration`,type:`float`,default:.4,min:.05,max:10,step:.05,description:`Seconds a burst lasts.`},{name:`radius`,type:`float`,default:.15,min:.01,max:1,step:.005,description:`Aspect units (shorter side = 1).`},{name:`sizeJitter`,type:`float`,default:.5,min:0,max:1,step:.01,description:"Random size variation per burst (1 = half to one and a half times `radius`)."},{name:`softness`,type:`float`,default:.5,min:0,max:1,step:.01,description:`0 = hard edge, 1 = fully feathered.`},{name:`shape`,type:`int`,default:`disc`,options:[`disc`,`ring`],description:"A disc, or a ring growing to `radius` over the burst."},{name:`envelope`,type:`int`,default:`smooth`,options:[`smooth`,`hard`],description:"`smooth` rises and falls over the burst; `hard` switches on and off (glitchy)."},{name:`intensity`,type:`float`,default:1,min:0,max:2,step:.01},{name:`seed`,type:`float`,default:0,min:0,max:100,step:1}],animated:!0,glsl:()=>({body:Zt})},$t=`// A periodic value everywhere: sine, triangle or square between \`low\` and \`high\`.
float inf_pulse(InfCtx c, PulseParams p) {
  float t = fract(c.time / max(p.period, 1e-3) + p.phase);
  float w = p.shape == 1 ? 1.0 - abs(2.0 * t - 1.0) : p.shape == 2 ? step(0.5, t) : 0.5 + 0.5 * sin(6.2831853 * t);
  return mix(p.low, p.high, w);
}
`,en={type:`pulse`,label:`Pulse`,description:"A periodic value everywhere (sine, triangle or square). Use it alone for a breathing look, or with `blend: multiply` to modulate another influence.",params:[{name:`period`,type:`float`,default:3,min:.1,max:30,step:.1,description:`Seconds per cycle.`},{name:`low`,type:`float`,default:0,min:0,max:1,step:.01},{name:`high`,type:`float`,default:1,min:0,max:1,step:.01},{name:`shape`,type:`int`,default:`sine`,options:[`sine`,`triangle`,`square`]},{name:`phase`,type:`float`,default:0,min:0,max:1,step:.01}],animated:!0,glsl:()=>({body:$t})};function tn(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}var nn=/^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;function rn(e){if(Array.isArray(e)){let[t=0,n=0,r=0]=e;return[t,n,r]}let t=nn.exec(e.trim());if(!t||!t[1])throw Error(`Unsupported color "${e}" (use #rgb, #rrggbb, or [r, g, b])`);let n=t[1];(n.length===3||n.length===4)&&(n=n.split(``).map(e=>e+e).join(``));let r=parseInt(n.slice(0,6),16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}function an(e){let[t,n,r]=rn(e);return[tn(t),tn(n),tn(r)]}var on={float:`float`,vec2:`vec2`,vec3:`vec3`,vec4:`vec4`,color:`vec3`,int:`int`,bool:`bool`,texture:`sampler2D`,mask:`int`,string:``},sn={float:1,vec2:2,vec3:3,vec4:4,color:3,int:1,bool:1,texture:0,mask:1,string:0},cn=e=>e.type===`texture`,ln=e=>e.type===`string`,un=e=>!cn(e)&&!ln(e),dn=e=>e.type===`mask`,fn=[`linear`,`smoothstep`,`easeIn`,`easeOut`,`easeInOut`,`expoOut`],pn=[`max`,`add`,`multiply`,`subtract`],mn=/^[A-Za-z_][A-Za-z0-9_]*$/,hn=new Set(`active asm attribute break case cast centroid class common const continue default discard do double else enum extern external false filter fixed flat float for fvec2 fvec3 fvec4 goto half highp hvec2 hvec3 hvec4 if in inline inout input int interface invariant layout long lowp mediump namespace noinline noperspective out output packed partition patch precision public resource restrict return sample sampler1D sampler2D sampler3D short sizeof smooth static struct subroutine superp switch template this true typedef uniform union unsigned using varying void volatile while`.split(` `));function gn(e){return e.replace(/[^A-Za-z0-9_]/g,`_`)}function _n(e){return e.split(/[^A-Za-z0-9]+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(``)}function vn(e){return`${_n(e)}Params`}function yn(e){return!e.array&&e.type!==`int`&&e.type!==`bool`&&e.type!==`texture`&&e.type!==`mask`&&e.type!==`string`}function bn(e,t){let n=new Set;for(let r of t){if(!mn.test(r.name))throw new i(`invalid-config`,`plugin "${e}": param name "${r.name}" is not a valid GLSL identifier`);if(hn.has(r.name))throw new i(`invalid-config`,`plugin "${e}": param name "${r.name}" is a reserved word in GLSL`);if(n.has(r.name))throw new i(`invalid-config`,`plugin "${e}": duplicate param "${r.name}"`);if(n.add(r.name),r.driven&&!yn(r))throw new i(`invalid-config`,`plugin "${e}": param "${r.name}" cannot be driven (only float/vec/color, non-array)`);if((r.type===`texture`||r.type===`mask`)&&r.array!==void 0)throw new i(`invalid-config`,`plugin "${e}": ${r.type} param "${r.name}" cannot be an array`);if(r.array!==void 0&&(!Number.isInteger(r.array)||r.array<1))throw new i(`invalid-config`,`plugin "${e}": param "${r.name}" has an invalid array size`)}}function xn(e){return`${on[e.type]} ${e.name}${e.array?`[${e.array}]`:``}`}function Sn(e,t){let n=t.map(e=>`  ${xn(e)};`);return`struct ${vn(e)} {
${n.length?n.join(`
`):`  float _unused;`}
};`}function Cn(e,t){let n=vn(e),r=t.filter(e=>e.driven).map(e=>`  p.${e.name} = mix(r.${e.name}, a.${e.name}, m);`);return[`${n} ${gn(e)}_resolve(${n} r, ${n} a, float m) {`,`  ${n} p = r;`,...r,`  return p;`,`}`].join(`
`)}function wn(e,t){let n=[],r=[];for(let i of t){let t=`${e}_${i.name}`,a=i.array?`[${i.array}]`:``;n.push(`uniform ${on[i.type]} ${t}${a};`),i.driven?(n.push(`uniform ${on[i.type]} ${t}_a;`),r.push({uniform:t,spec:i,which:`rest`}),r.push({uniform:`${t}_a`,spec:i,which:`active`})):r.push({uniform:t,spec:i,which:`plain`})}return{decls:n,bindings:r}}function Tn(e,t,n){return n.array?`for (int k = 0; k < ${n.array}; k++) ${e}.${n.name}[k] = ${t}[k];`:`${e}.${n.name} = ${t};`}function En(e,t,n){let{decls:r,bindings:i}=wn(e,n),a=[`${vn(t)} r, a;`];for(let t of n){let n=`${e}_${t.name}`;a.push(Tn(`r`,n,t)),a.push(t.driven?`a.${t.name} = ${n}_a;`:Tn(`a`,n,t))}return{decls:r.join(`
`),glue:a.join(`
`),bindings:i}}function Dn(e,t,n){let{decls:r,bindings:i}=wn(e,n),a=[`${vn(t)} p;`];for(let t of n)a.push(Tn(`p`,`${e}_${t.name}`,t));return{decls:r.join(`
`),glue:a.join(`
`),bindings:i}}function On(e){return typeof e==`object`&&!!e&&!Array.isArray(e)&&`rest`in e&&`active`in e}function K(e,t){if(typeof e!=`number`||!Number.isFinite(e))throw new i(`invalid-config`,`${t}: expected a finite number, got ${JSON.stringify(e)}`);return e}function kn(e,t,n=e.name){if(e.array){let r=e.array*sn[e.type];if(t==null||Array.isArray(t)&&t.length===0)return Array(r).fill(0);if(!Array.isArray(t)||t.length!==r)throw new i(`invalid-config`,`${n}: expected ${r} numbers`);return t.map(e=>K(e,n))}switch(e.type){case`texture`:throw new i(`invalid-config`,`${n}: texture params are bound, not uploaded`);case`string`:throw new i(`invalid-config`,`${n}: string params have no uniform`);case`mask`:if(typeof t==`string`){if(!t.trim())throw new i(`invalid-config`,`${n}: expected a mask name`);return[0]}return[Math.round(K(t,n))];case`float`:return[K(t,n)];case`int`:if(typeof t==`string`){let r=e.options?.indexOf(t)??-1;if(r<0)throw new i(`invalid-config`,`${n}: "${t}" is not one of ${e.options?.map(e=>`"${e}"`).join(`, `)??`(no options)`}`);return[r]}return[Math.round(K(t,n))];case`bool`:if(typeof t!=`boolean`)throw new i(`invalid-config`,`${n}: expected a boolean`);return[+!!t];case`color`:try{return an(t)}catch(e){throw new i(`invalid-config`,`${n}: ${e.message}`)}case`vec2`:case`vec3`:case`vec4`:{let r=sn[e.type];if(!Array.isArray(t)||t.length!==r)throw new i(`invalid-config`,`${n}: expected an array of ${r} numbers`);return t.map(e=>K(e,n))}}}function An(e,t,n){let{spec:r,which:i}=e,a=t[r.name];return a===void 0&&(a=r.default),r.driven&&On(a)&&(a=i===`active`?a.active:a.rest),kn(r,a,n??r.name)}var jn=`// Analytic rings: each ripple is (origin.xy in aspect space, start time, amplitude).
// The front travels speed * lifetime aspect units over its lifetime, shaped by the \`front\` easing;
// the amplitude fades with the \`fade\` easing. Deterministic and resolution independent.
float inf_ripple(InfCtx c, RippleParams p) {
  float acc = 0.0;
  for (int i = 0; i < 16; i++) {
    if (i >= p.count) break;
    vec4 r = p.ripples[i];
    float t = c.time - r.z;
    if (t < 0.0) continue;
    float life = max(p.lifetime, 1e-3);
    float age = clamp(t / life, 0.0, 1.0);
    float agePrev = clamp((t - c.dt) / life, 0.0, 1.0);
    float radius = p.speed * p.lifetime * applyEase(p.front, age);
    float radiusPrev = p.speed * p.lifetime * applyEase(p.front, agePrev);
    float d = distance(c.p, r.xy);
    // The ring covers everything it swept since the previous frame, so slow frames skip nothing.
    float ring = p.shape == 1
      ? 1.0 - smoothstep(radius - p.width, radius, d)
      : 1.0 - smoothstep(0.0, p.width, max(max(radiusPrev - d, d - radius), 0.0));
    float envelope = 1.0 - applyEase(p.fade, age);
    acc = max(acc, ring * envelope * r.w);
  }
  return acc;
}
`,q=16,J=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,Mn={type:`ripple`,label:`Ripple`,description:"Expanding ring (or disc) from a click or a `trigger()` call. Combine with `persist` for a lingering wake.",params:[{name:`trigger`,type:`int`,default:`both`,options:[`click`,`press`,`release`,`manual`,`both`],description:"`click`, `press` (pointer down) or `release` (pointer up) on the pointer target; `manual` only via `engine.trigger(id)`; `both` = click + manual."},{name:`speed`,type:`float`,default:.6,min:.1,max:5,step:.05,description:`Average front speed in aspect units per second (travels speed × lifetime).`},{name:`width`,type:`float`,default:.14,min:.01,max:1,step:.005,description:`Ring thickness in aspect units.`},{name:`lifetime`,type:`float`,default:2.2,min:.1,max:10,step:.05,description:`Seconds until the ripple is gone.`},{name:`shape`,type:`int`,default:`ring`,options:[`ring`,`disc`]},{name:`front`,type:`int`,default:`easeOut`,options:fn,description:`Easing of the front radius over the lifetime.`},{name:`fade`,type:`int`,default:`smoothstep`,options:fn,description:`Easing of the amplitude fade over the lifetime.`},{name:`chargeTime`,type:`float`,default:0,min:0,max:5,step:.05,description:"With `release`: seconds of holding needed for full amplitude (0 = always full)."},{name:`maxActive`,type:`int`,default:8,min:1,max:q,step:1},{name:`amplitude`,type:`float`,default:1,min:0,max:2,step:.01},{name:`ripples`,type:`vec4`,default:[],array:q,runtime:!0},{name:`count`,type:`int`,default:0,runtime:!0}],glsl:()=>({body:jn}),createRuntime(e,t){let n=t,r=[],i=new Float32Array(q*4),a=()=>Math.max(J(n.lifetime,2.2),.001),o=()=>typeof n.trigger==`string`?n.trigger:`both`,s=t=>{let[i,a]=e.resolveUv(t),o=J(t.amplitude,J(n.amplitude,1));r.push({u:i,v:a,start:e.now(),amplitude:o});let s=Math.min(q,Math.max(1,Math.round(J(n.maxActive,8))));for(;r.length>s;)r.shift();e.requestRender()},c=e=>{let t=o();if(t!==`click`&&t!==`both`)return;let n=e;s({clientX:n.clientX,clientY:n.clientY})},l=e=>{if(o()!==`press`)return;let t=e;t.isPrimary!==!1&&s({clientX:t.clientX,clientY:t.clientY})},u=t=>{if(o()!==`release`)return;let r=t;if(r.isPrimary===!1)return;let i=J(n.chargeTime,0),a=i>0?Math.min(1,e.pointer.heldFor/i):1;s({clientX:r.clientX,clientY:r.clientY,amplitude:J(n.amplitude,1)*a})};return e.pointerTarget?.addEventListener(`click`,c),e.pointerTarget?.addEventListener(`pointerdown`,l),e.pointerTarget?.addEventListener(`pointerup`,u),{update(e,t){let n=a();for(let t=r.length-1;t>=0;t--)e.time-r[t].start>=n&&r.splice(t,1);i.fill(0);let[o,s]=e.aspect;r.forEach((e,t)=>{i[t*4]=e.u*o,i[t*4+1]=e.v*s,i[t*4+2]=e.start,i[t*4+3]=e.amplitude}),t(`ripples`,i),t(`count`,r.length)},trigger:s,configure(e){n=e},isIdle(e){let t=a();return r.every(n=>e.time-n.start>=t)},dispose(){e.pointerTarget?.removeEventListener(`click`,c),e.pointerTarget?.removeEventListener(`pointerdown`,l),e.pointerTarget?.removeEventListener(`pointerup`,u),r.length=0}}}},Nn=`// A constant everywhere; \`engine.setValue(id, v)\` overrides it through the runtime.
float inf_static(InfCtx c, StaticParams p) {
  return p.useExt > 0.5 ? p.extValue : p.value;
}
`,Pn={type:`static`,label:`Static`,description:"Constant mask value everywhere. `engine.setValue(id, v)` overrides it at runtime (scroll-driven or app-driven reveals).",params:[{name:`value`,type:`float`,default:1,min:0,max:1,step:.01},{name:`extValue`,type:`float`,default:0,runtime:!0},{name:`useExt`,type:`float`,default:0,runtime:!0}],glsl:()=>({body:Nn}),createRuntime(e){let t=null;return{update(e,n){n(`extValue`,[t??0]),n(`useExt`,[t===null?0:1])},setValue(n){t=Math.min(1,Math.max(0,n)),e.requestRender()},isIdle:()=>!0}}},Fn=`// An image as a mask: one channel (or the luminance), remapped by \`low\` / \`high\`. Texture params
// arrive after the params struct: the sampler and its cover fit (canvas UV -> image UV).
float inf_image(InfCtx c, ImageParams p, sampler2D tex_image, vec4 fit_image) {
  vec2 uv = p.fit == 1 ? c.uv * fit_image.xy + fit_image.zw : c.uv * u_srcScale + u_srcOffset;
  vec4 s = texture(tex_image, clamp(uv, 0.0, 1.0));
  float v = p.channel == 1 ? s.r : p.channel == 2 ? s.g : p.channel == 3 ? s.b : p.channel == 4 ? s.a
    : dot(s.rgb, vec3(0.2126, 0.7152, 0.0722));
  return clamp((v - p.low) / max(p.high - p.low, 1e-4), 0.0, 1.0);
}
`,In={type:`image`,label:`Image`,description:"An image or a live canvas as a mask: a channel of `image` (or its luminance) remapped by `low` / `high`. Fitted like the source (`fit: source`) so a matte drawn over the picture lines up with it, or covering the canvas on its own. Feed it a segmenter's output canvas (`update: every-frame`) for a person mask.",params:[{name:`image`,type:`texture`,default:``,description:`URL, image, video or canvas.`},{name:`channel`,type:`int`,default:`luminance`,options:[`luminance`,`r`,`g`,`b`,`a`]},{name:`fit`,type:`int`,default:`source`,options:[`source`,`cover`],description:"`source` matches the base source's crop (a matte of the picture); `cover` covers the canvas on its own."},{name:`low`,type:`float`,default:0,min:0,max:1,step:.01,description:`Value mapped to 0.`},{name:`high`,type:`float`,default:1,min:0,max:1,step:.01,description:`Value mapped to 1.`}],glsl:()=>({body:Fn})},Ln=`// A straight edge sweeping across the canvas along \`angle\`; progress 0 shows nothing, 1 everything.
// The runtime's \`setValue\` overrides \`progress\` (for scroll-driven reveals); \`auto\` sweeps on its own.
float inf_wipe(InfCtx c, WipeParams p) {
  float a = radians(p.angle);
  vec2 dir = vec2(cos(a), sin(a));
  vec2 A = u_aspect;
  float lo = min(min(0.0, dot(vec2(A.x, 0.0), dir)), min(dot(vec2(0.0, A.y), dir), dot(A, dir)));
  float hi = max(max(0.0, dot(vec2(A.x, 0.0), dir)), max(dot(vec2(0.0, A.y), dir), dot(A, dir)));
  float x = (dot(c.p, dir) - lo) / max(hi - lo, 1e-3);
  float progress = p.useValue > 0.5 ? p.value : p.progress;
  if (p.auto) progress = 0.5 - 0.5 * cos(6.2831853 * c.time / max(p.period, 1e-3));
  float soft = max(p.softness, 1e-4);
  float edge = mix(-soft, 1.0 + soft, clamp(progress, 0.0, 1.0));
  return 1.0 - smoothstep(edge - soft, edge + soft, x);
}
`,Rn={type:`wipe`,label:`Wipe`,description:"A straight edge sweeping across the canvas along `angle`. Set `progress` in config, drive it with `engine.setValue(id, 0..1)` (scroll-linked reveals), or let `auto` sweep back and forth.",params:[{name:`progress`,type:`float`,default:.5,min:0,max:1,step:.01,description:`0 = nothing revealed, 1 = everything.`},{name:`angle`,type:`float`,default:0,min:0,max:360,step:1,description:`Sweep direction in degrees (0 = left to right, 90 = top to bottom).`},{name:`softness`,type:`float`,default:.08,min:0,max:.5,step:.005,description:`Edge feather as a share of the sweep.`},{name:`auto`,type:`bool`,default:!1,description:`Sweep back and forth on its own.`},{name:`period`,type:`float`,default:6,min:.2,max:60,step:.1,description:"Seconds per round trip when `auto`."},{name:`value`,type:`float`,default:0,runtime:!0},{name:`useValue`,type:`float`,default:0,runtime:!0}],animated:e=>e.auto===!0,glsl:()=>({body:Ln}),createRuntime(e){let t=null;return{update(e,n){n(`value`,[t??0]),n(`useValue`,[t===null?0:1])},setValue(n){t=Math.min(1,Math.max(0,n)),e.requestRender()},isIdle:()=>!0}}},zn=`// Extended difference of Gaussians (Winnemoller 2011): S = (1 + p) G_sigma - p G_k*sigma, then
// T = 1 where S >= threshold, else 1 + tanh(phi (S - threshold)). Style 0 ink, 1 pencil (graphite
// from the dodge of the wide Gaussian), 2 cross-hatching in the darks.
float inkHatch(vec2 px, float angle, float pitch) {
  float a = radians(angle);
  float d = dot(px, vec2(cos(a), sin(a)));
  float f = fract(d / pitch);
  float w = 1.2 / pitch;   // ~1.2 device pixels of ink per line
  return 1.0 - smoothstep(0.0, w, abs(f - 0.5) - (0.5 - w));
}
void fx_ink(inout FxCtx c, InkParams rest, InkParams peak, sampler2D pre_inkH, sampler2D pre_inkV) {
  InkParams p = ink_resolve(rest, peak, c.mask);
  vec2 g = texture(pre_inkV, c.uv).rg;   // luminance blurred at sigma and k*sigma
  float s = (1.0 + rest.sharpness) * g.x - rest.sharpness * g.y;
  float t = s >= p.threshold ? 1.0 : 1.0 + tanh(rest.softness * (s - p.threshold));
  float tone = clamp(t, 0.0, 1.0);   // 1 = paper, 0 = ink
  #if INK_STYLE == 1
  // Graphite: the classic dodge of the inverted blur shades the darks softly.
  float lum = luminance(c.color.rgb);
  float shade = clamp(lum / max(g.y, 1e-3), 0.0, 1.0);
  tone = min(tone, 0.25 + 0.75 * shade);
  #elif INK_STYLE == 2
  // Cross-hatching: one, two or three line screens as the tone darkens.
  vec2 px = c.uv / c.texel;
  float lum = g.y;
  float h1 = inkHatch(px, rest.hatchAngle, rest.hatchPitch) * (1.0 - smoothstep(0.55, 0.75, lum));
  float h2 = inkHatch(px, rest.hatchAngle + 90.0, rest.hatchPitch) * (1.0 - smoothstep(0.3, 0.5, lum));
  float h3 = inkHatch(px, rest.hatchAngle + 45.0, rest.hatchPitch * 0.7) * (1.0 - smoothstep(0.1, 0.28, lum));
  tone = min(tone, 1.0 - max(max(h1, h2), h3) * 0.9);
  #endif
  vec3 ground = mix(c.color.rgb, p.paper, p.paperMix);
  vec3 drawing = mix(p.ink, ground, tone);
  c.color.rgb = mix(c.color.rgb, drawing, p.amount);
}
`,Bn=`// Two 9-tap Gaussians of a scalar along \`step\` (canvas UV per tap) at once: channel r of the
// input blurred with \`step\`, channel g with \`step * k\`. On the first pass of a pair, \`lum\` is 1
// and both channels start from the input's luminance.
vec2 gauss9pair(vec2 uv, vec2 step, float k, float lum) {
  const float w0 = 0.2270270, w1 = 0.1945946, w2 = 0.1216216, w3 = 0.0540541, w4 = 0.0162162;
  vec2 acc = vec2(0.0);
  for (int i = -4; i <= 4; i++) {
    float w = i == 0 ? w0 : abs(i) == 1 ? w1 : abs(i) == 2 ? w2 : abs(i) == 3 ? w3 : w4;
    vec4 a = sampleInput(uv + step * float(i));
    vec4 b = sampleInput(uv + step * k * float(i));
    float va = lum > 0.5 ? dot(a.rgb, vec3(0.2126, 0.7152, 0.0722)) : a.r;
    float vb = lum > 0.5 ? dot(b.rgb, vec3(0.2126, 0.7152, 0.0722)) : b.g;
    acc += vec2(va, vb) * w;
  }
  return acc;
}
`,Vn=`${Bn}
vec4 prepass_inkH(vec2 uv, InkParams p) {
  vec2 step = vec2(u_canvasTexel.x * p.sigma / 1.7, 0.0);
  return vec4(gauss9pair(uv, step, p.k, 1.0), 0.0, 1.0);
}`,Hn=`${Bn}
vec4 prepass_inkV(vec2 uv, InkParams p) {
  vec2 step = vec2(0.0, u_canvasTexel.y * p.sigma / 1.7);
  return vec4(gauss9pair(uv, step, p.k, 0.0), 0.0, 1.0);
}`,Un={type:`ink`,label:`Ink`,description:"A drawing of the picture by extended difference of Gaussians (XDoG): `ink` gives clean pen lines with the darks filled, `pencil` adds graphite shading, `hatch` shades the darks with cross-hatching. Lines are drawn in `ink` on `paper` (mixed over the picture by `paperMix`); `amount` mixes the drawing in.",structural:[{name:`style`,values:[`ink`,`pencil`,`hatch`],default:`ink`,description:`Pen lines, graphite shading, or cross-hatching.`}],params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`sigma`,type:`float`,default:1.6,min:.5,max:6,step:.1,description:`Line scale in device pixels.`},{name:`k`,type:`float`,default:1.6,min:1.2,max:3,step:.05,description:`Ratio of the two Gaussians.`},{name:`sharpness`,type:`float`,default:18,min:1,max:60,step:.5,description:`How strongly edges pull the tone down (the XDoG p).`},{name:`threshold`,type:`float`,default:.35,driven:!0,min:0,max:1,step:.01,description:`Tone below which the paper turns to ink (higher = more darks filled).`},{name:`softness`,type:`float`,default:8,min:.5,max:40,step:.5,description:`Edge softness of the ink (the XDoG phi; lower = softer).`},{name:`ink`,type:`color`,default:`#1a1614`,driven:!0},{name:`paper`,type:`color`,default:`#f4efe6`,driven:!0},{name:`paperMix`,type:`float`,default:1,driven:!0,min:0,max:1,step:.01,description:`0 draws the lines over the picture, 1 on plain paper.`},{name:`hatchPitch`,type:`float`,default:6,min:2,max:24,step:.5,description:"`hatch`: line spacing in device pixels."},{name:`hatchAngle`,type:`float`,default:40,min:0,max:180,step:1,description:"`hatch`: angle of the first hatch, in degrees."}],prepasses:[{id:`inkH`,input:`source`,scale:.5,body:Vn},{id:`inkV`,input:`inkH`,scale:.5,body:Hn}],glsl:e=>({body:zn.replace(/INK_STYLE/g,{ink:`0`,pencil:`1`,hatch:`2`}[e.style??`ink`])})},Wn=`// Cartoon: quantised tones of the smoothed picture with saturated colour and dark outlines from
// a Sobel of the smoothed luminance.
float toonLum(sampler2D tex, vec2 uv) {
  return luminance(texture(tex, clamp(uv, 0.0, 1.0)).rgb);
}
void fx_toon(inout FxCtx c, ToonParams rest, ToonParams peak, sampler2D pre_toonH, sampler2D pre_toonV) {
  ToonParams p = toon_resolve(rest, peak, c.mask);
  vec3 base = texture(pre_toonV, c.uv).rgb;
  float lum = luminance(base);
  // Soft quantisation: each band blends into the next over \`softness\` of a band.
  float levels = max(p.levels, 2.0);
  float q = lum * levels;
  float band = floor(q);
  float frac = q - band;
  float soft = max(rest.softness, 1e-3);
  float blend = smoothstep(1.0 - soft, 1.0, frac);
  float qLum = (band + 0.5 + blend) / levels;
  vec3 toned = base * (qLum / max(lum, 1e-3));
  float l2 = luminance(toned);
  toned = mix(vec3(l2), toned, p.saturation);
  // Outlines.
  vec2 t = c.texel * max(rest.outlineWidth, 0.5);
  float tl = toonLum(pre_toonV, c.uv + vec2(-t.x, -t.y)), tc = toonLum(pre_toonV, c.uv + vec2(0.0, -t.y));
  float tr = toonLum(pre_toonV, c.uv + vec2(t.x, -t.y)), ml = toonLum(pre_toonV, c.uv + vec2(-t.x, 0.0));
  float mr = toonLum(pre_toonV, c.uv + vec2(t.x, 0.0)), bl = toonLum(pre_toonV, c.uv + vec2(-t.x, t.y));
  float bc = toonLum(pre_toonV, c.uv + vec2(0.0, t.y)), br = toonLum(pre_toonV, c.uv + vec2(t.x, t.y));
  float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
  float gy = (bl + 2.0 * bc + br) - (tl + 2.0 * tc + tr);
  float edge = smoothstep(rest.edgeThreshold, rest.edgeThreshold * 2.0, length(vec2(gx, gy)));
  vec3 cartoon = mix(toned, p.inkColor, edge * p.outline);
  c.color.rgb = mix(c.color.rgb, clamp(cartoon, 0.0, 1.0), p.amount);
}
`,Gn=`${h}
vec4 prepass_toonH(vec2 uv, ToonParams p) {
  return gaussian9(uv, vec2(u_canvasTexel.x * p.smoothing / 1.7, 0.0));
}`,Kn=`${h}
vec4 prepass_toonV(vec2 uv, ToonParams p) {
  return gaussian9(uv, vec2(0.0, u_canvasTexel.y * p.smoothing / 1.7));
}`,qn={type:`toon`,label:`Toon`,description:"A cartoon: the picture smoothed, its tones quantised into `levels` flat bands (with `softness` between them), colours boosted by `saturation`, and dark outlines where the tone changes fastest (`outline`, `outlineWidth`).",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`smoothing`,type:`float`,default:3,min:.5,max:12,step:.5,description:`Blur before quantising, in device pixels.`},{name:`levels`,type:`float`,default:5,driven:!0,min:2,max:12,step:1},{name:`softness`,type:`float`,default:.15,min:0,max:.5,step:.01,description:`Blend between tone bands (0 = hard steps).`},{name:`saturation`,type:`float`,default:1.3,driven:!0,min:0,max:2,step:.05},{name:`outline`,type:`float`,default:.8,driven:!0,min:0,max:1,step:.01,description:`Darkness of the outlines.`},{name:`outlineWidth`,type:`float`,default:1.5,min:.5,max:4,step:.1,description:`Device pixels.`},{name:`edgeThreshold`,type:`float`,default:.12,min:.01,max:.6,step:.01,description:`Gradient needed for an outline.`},{name:`inkColor`,type:`color`,default:`#1b1a24`,driven:!0}],prepasses:[{id:`toonH`,input:`source`,scale:.5,body:Gn},{id:`toonV`,input:`toonH`,scale:.5,body:Kn}],glsl:()=>({body:Wn})},Jn=`// The painted picture from the Kuwahara pass, mixed in by \`amount\`.
void fx_paint(inout FxCtx c, PaintParams rest, PaintParams peak, sampler2D pre_paint) {
  PaintParams p = paint_resolve(rest, peak, c.mask);
  vec3 painted = texture(pre_paint, c.uv).rgb;
  c.color.rgb = mix(c.color.rgb, painted, p.amount);
}
`,Yn={type:`paint`,label:`Paint`,description:"An oil-paint look: a generalised Kuwahara filter (eight weighted sectors) flattens regions into brush-like patches while keeping edges crisp. `radius` sets the patch size, `sharpness` how hard the patches meet; `amount` mixes the painting in.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`radius`,type:`float`,default:5,min:1,max:8,step:1,description:`Patch radius in canvas pixels of the half-resolution pass.`},{name:`sharpness`,type:`float`,default:8,min:1,max:16,step:.5,description:`How sharply the patches meet.`}],prepasses:[{id:`paint`,input:`source`,scale:.5,body:`
vec4 prepass_paint(vec2 uv, PaintParams p) {
  int radius = int(clamp(p.radius, 1.0, 8.0));
  float zeta = 2.0 / float(radius);
  float eta = (zeta + cos(0.39269908)) / (sin(0.39269908) * sin(0.39269908));
  vec4 m[8];
  vec3 s[8];
  for (int k = 0; k < 8; k++) { m[k] = vec4(0.0); s[k] = vec3(0.0); }
  for (int j = -8; j <= 8; j++) {
    for (int i = -8; i <= 8; i++) {
      if (abs(i) > radius || abs(j) > radius) continue;
      vec2 v = vec2(float(i), float(j)) / float(radius);
      float r2 = dot(v, v);
      if (r2 > 1.0) continue;
      vec3 col = sampleInput(uv + vec2(float(i), float(j)) * u_canvasTexel).rgb;
      float w[8];
      float sum = 0.0;
      float z;
      float vxx = zeta - eta * v.x * v.x;
      float vyy = zeta - eta * v.y * v.y;
      z = max(0.0,  v.y + vxx); w[0] = z * z; sum += w[0];
      z = max(0.0, -v.x + vyy); w[2] = z * z; sum += w[2];
      z = max(0.0, -v.y + vxx); w[4] = z * z; sum += w[4];
      z = max(0.0,  v.x + vyy); w[6] = z * z; sum += w[6];
      vec2 d = 0.70710678 * vec2(v.x - v.y, v.x + v.y);
      vxx = zeta - eta * d.x * d.x;
      vyy = zeta - eta * d.y * d.y;
      z = max(0.0,  d.y + vxx); w[1] = z * z; sum += w[1];
      z = max(0.0, -d.x + vyy); w[3] = z * z; sum += w[3];
      z = max(0.0, -d.y + vxx); w[5] = z * z; sum += w[5];
      z = max(0.0,  d.x + vyy); w[7] = z * z; sum += w[7];
      float g = exp(-3.125 * r2) / max(sum, 1e-6);
      for (int k = 0; k < 8; k++) {
        float wk = w[k] * g;
        m[k] += vec4(col * wk, wk);
        s[k] += col * col * wk;
      }
    }
  }
  vec4 o = vec4(0.0);
  for (int k = 0; k < 8; k++) {
    vec3 mean = m[k].rgb / max(m[k].a, 1e-6);
    vec3 var = abs(s[k] / max(m[k].a, 1e-6) - mean * mean);
    float sigma2 = var.r + var.g + var.b;
    float w = 1.0 / (1.0 + pow(255.0 * sigma2, 0.5 * p.sharpness));
    o += vec4(mean * w, w);
  }
  return vec4(o.rgb / max(o.a, 1e-6), 1.0);
}`}],glsl:()=>({body:Jn})},Xn=`// Watercolour: wobbled washes, quantised tones, pigment at the edges, paper grain and bleaching.
float wcLum(sampler2D tex, vec2 uv) {
  return luminance(texture(tex, clamp(uv, 0.0, 1.0)).rgb);
}
void fx_watercolor(
  inout FxCtx c, WatercolorParams rest, WatercolorParams peak, sampler2D pre_washH, sampler2D pre_washV
) {
  WatercolorParams p = watercolor_resolve(rest, peak, c.mask);
  // Wobble the boundaries with low-frequency noise.
  vec2 q = c.p * rest.wobbleScale;
  vec2 wob = (vec2(vnoise(q), vnoise(q + 37.0)) - 0.5) * 2.0 * p.wobble / c.aspect;
  vec2 uv = clamp(c.uv + wob, 0.0, 1.0);
  vec3 wash = texture(pre_washV, uv).rgb;
  // Flat washes: quantise the tone softly, keep the hue.
  float lum = luminance(wash);
  float levels = max(p.washes, 2.0);
  float ql = (floor(lum * levels) + 0.5) / levels;
  ql = mix(lum, ql, 0.7);
  wash *= ql / max(lum, 1e-3);
  // Pigment pools where the tone changes: darken along the gradient of the washed luminance.
  vec2 t = c.texel * 2.0;
  float gx = wcLum(pre_washV, uv + vec2(t.x, 0.0)) - wcLum(pre_washV, uv - vec2(t.x, 0.0));
  float gy = wcLum(pre_washV, uv + vec2(0.0, t.y)) - wcLum(pre_washV, uv - vec2(0.0, t.y));
  float edge = smoothstep(0.02, 0.2, length(vec2(gx, gy)));
  wash *= 1.0 - edge * p.edgeDark * 0.6;
  // Granulation: paper grain, stronger where the pigment is denser (darker).
  float grain = fbm2(c.p * rest.grainScale, 0.0);
  float density = 1.0 - luminance(wash);
  wash *= 1.0 + (grain - 0.5) * p.granulation * (0.4 + 0.8 * density);
  // Bleaching: light tones fade toward the paper, and the paper shows through everywhere a little.
  float light = smoothstep(0.35, 0.95, luminance(wash));
  wash = mix(wash, p.paper, light * p.bleach);
  wash = mix(wash, wash * p.paper, 0.15);
  c.color.rgb = mix(c.color.rgb, clamp(wash, 0.0, 1.0), p.amount);
}
`,Zn=`${h}
vec4 prepass_washH(vec2 uv, WatercolorParams p) {
  return gaussian9(uv, vec2(u_canvasTexel.x * p.wash / 1.7, 0.0));
}`,Qn=`${h}
vec4 prepass_washV(vec2 uv, WatercolorParams p) {
  return gaussian9(uv, vec2(0.0, u_canvasTexel.y * p.wash / 1.7));
}`,$n={type:`watercolor`,label:`Watercolour`,description:"A watercolour: the picture softened into `washes` flat tones with wobbly boundaries (`wobble`), pigment darkening where washes meet (`edgeDark`), granulation from the paper (`granulation`), and light areas bleached toward `paper`. `amount` mixes it in.",params:[{name:`amount`,type:`float`,default:1,neutral:0,driven:!0,min:0,max:1,step:.01},{name:`wash`,type:`float`,default:4,min:.5,max:16,step:.5,description:`Softening of the washes, in device pixels.`},{name:`washes`,type:`float`,default:6,driven:!0,min:2,max:16,step:1,description:`Number of flat tones.`},{name:`wobble`,type:`float`,default:.006,driven:!0,min:0,max:.03,step:5e-4,description:`Boundary wobble in aspect units.`},{name:`wobbleScale`,type:`float`,default:14,min:2,max:40,step:.5,description:`Wobble frequency.`},{name:`edgeDark`,type:`float`,default:.6,driven:!0,min:0,max:1.5,step:.01,description:`Pigment pooling along the edges of the washes.`},{name:`granulation`,type:`float`,default:.35,driven:!0,min:0,max:1,step:.01,description:`Paper grain showing through the washes.`},{name:`grainScale`,type:`float`,default:120,min:20,max:400,step:5,description:`Grain frequency.`},{name:`bleach`,type:`float`,default:.25,driven:!0,min:0,max:1,step:.01,description:`How much the light areas fade toward the paper.`},{name:`paper`,type:`color`,default:`#f7f2e8`,driven:!0}],prepasses:[{id:`washH`,input:`source`,scale:.5,body:Zn},{id:`washV`,input:`washH`,scale:.5,body:Qn}],glsl:()=>({body:Xn})},er=`// The warp is a source remap: its map pass (see warp.ts) writes, for every canvas UV, the canvas
// UV to sample the source at, and the engine routes every \`sampleSource\` through it. So by the
// time the effect pass runs, \`c.color\` and every later effect's pre-pass already see the
// re-shaped picture, and there is nothing left for the body to do.
void fx_warp(inout FxCtx c, WarpParams rest, WarpParams peak, sampler2D pre_warpMap, sampler2D data_handles) {
  // Intentionally empty: the map pass and the engine's source remap do the work.
}
`,tr={type:`warp`,label:`Warp`,description:'Re-shapes the picture that every effect sees (a source remap). `mode` puts a funhouse bulge, pinch, squeeze or stretch at `center` (or under the pointer), `amount` deep and, with `amountByMask`, scaled by the `amountFrom` mask; and up to 48 handles, each a region magnified, shrunk or shifted, can be written from outside with `engine.setData(id, "handles", packWarpHandles(...), 4, 49)`: a face tracker turns a portrait into a caricature this way. Later effects, drawings and paintings included, see the warped picture.',params:[{name:`mode`,type:`int`,default:`bulge`,options:[`none`,`bulge`,`pinch`,`squeeze`,`stretch`],description:"The pointer distortion; `none` leaves only the handles."},{name:`amount`,type:`float`,default:.6,neutral:0,min:-1.5,max:1.5,step:.01,description:`Strength of the pointer distortion (negative inverts it).`},{name:`amountByMask`,type:`bool`,default:!0,description:"Scale the pointer distortion by the `amountFrom` mask (so it fades with the cursor)."},{name:`amountFrom`,type:`mask`,default:`main`,description:`Named mask that scales the pointer distortion.`},{name:`radius`,type:`float`,default:.25,min:.02,max:1,step:.005,description:`Reach of the pointer distortion, in aspect units.`},{name:`center`,type:`vec2`,default:[.5,.5]},{name:`followPointer`,type:`bool`,default:!0,description:`The distortion sits under the pointer while one is present.`},{name:`handleAmount`,type:`float`,default:1,neutral:0,min:0,max:2,step:.01,description:`Strength of the handles (1 = as written).`}],prepasses:[{id:`warpMap`,input:`source`,scale:.5,body:`
float warpDec(sampler2D tex, int row, int texel, int hi, float lo, float hiv) {
  vec4 t = texelFetch(tex, ivec2(texel, row), 0);
  float v = hi == 0 ? (t.r * 255.0 * 256.0 + t.g * 255.0) : (t.b * 255.0 * 256.0 + t.a * 255.0);
  return lo + v / 65535.0 * (hiv - lo);
}
vec4 prepass_warpMap(vec2 uv, WarpParams p) {
  vec2 pos = uv * u_aspect;
  vec2 src = pos;
  float amount = p.amount * (p.amountByMask ? maskChannel(uv, p.amountFrom) : 1.0);
  if (p.mode != 0 && abs(amount) > 1e-4) {
    vec2 centerUv = p.followPointer && u_pointerActive > 0.5 ? u_pointer : p.center;
    vec2 d = pos - centerUv * u_aspect;
    float t = length(d) / max(p.radius, 1e-3);
    if (t < 1.0) {
      float k = (1.0 - t * t);
      k *= k;
      if (p.mode == 1) src -= d * clamp(amount, -3.0, 0.85) * k;                       // bulge
      else if (p.mode == 2) src += d * clamp(amount, -0.85, 3.0) * k;                  // pinch
      else if (p.mode == 3) src.x -= d.x * clamp(amount * 1.5, -3.0, 0.85) * k;        // squeeze
      else src.y -= d.y * clamp(amount * 1.5, -3.0, 0.85) * k;                          // stretch
    }
  }
  int count = int(texelFetch(data_handles, ivec2(0, 0), 0).r * 255.0 + 0.5);
  for (int i = 0; i < 48; i++) {
    if (i >= count) break;
    int row = i + 1;
    vec2 hc = vec2(warpDec(data_handles, row, 0, 0, -1.0, 2.0), warpDec(data_handles, row, 0, 1, -1.0, 2.0)) * u_aspect;
    float radius = warpDec(data_handles, row, 1, 0, 0.0, 2.0);
    float scale = clamp(warpDec(data_handles, row, 1, 1, -2.0, 2.0) * p.handleAmount, -3.0, 0.85);
    vec2 shift = vec2(warpDec(data_handles, row, 2, 0, -1.0, 1.0), warpDec(data_handles, row, 2, 1, -1.0, 1.0)) * p.handleAmount;
    vec2 d = pos - hc;
    float t = length(d) / max(radius, 1e-3);
    if (t < 1.0) {
      float k = (1.0 - t * t);
      k *= k;
      src -= d * scale * k + shift * k;
    }
  }
  vec2 out_uv = clamp(src / u_aspect, 0.0, 1.0);
  vec2 hi = floor(out_uv * 255.0) / 255.0;
  vec2 lo = fract(out_uv * 255.0);
  return vec4(hi.x, lo.x, hi.y, lo.y);
}`}],sourceRemap:`warpMap`,data:[{id:`handles`,size:()=>[4,49],runtime:!0}],glsl:()=>({body:er})},nr=[Pn,De,Mn,en,Qt,Xt,Rn,In],rr=[p,Tt,S,N,rt,v,j,Jt,_e,de,w,ye,E,b,Ce,ee,Gt,Vt,Lt,Ut,Un,qn,Yn,$n,tr,xe,le,re,L];function ir(e,t){if(!mn.test(t.type))throw new i(`invalid-config`,`${e} plugin type "${t.type}" must be an identifier`);bn(t.type,t.params);for(let e of t.structural??[]){if(!mn.test(e.name))throw new i(`invalid-config`,`plugin "${t.type}": structural "${e.name}" must be an identifier`);if(!e.values.includes(e.default))throw new i(`invalid-config`,`plugin "${t.type}": structural "${e.name}" default is not one of its values`);if(t.params.some(t=>t.name===e.name))throw new i(`invalid-config`,`plugin "${t.type}": "${e.name}" is both a param and a structural option`)}}function ar(e,t){return{type:t.type,kind:e,label:t.label,description:t.description,params:t.params.filter(e=>!e.runtime),structural:t.structural??[]}}var or=class{constructor(e){r(this,`influences`,new Map),r(this,`effects`,new Map);for(let e of nr)this.addInfluence(e);for(let e of rr)this.addEffect(e);for(let t of e?.influences??[])this.addInfluence(t);for(let t of e?.effects??[])this.addEffect(t)}addInfluence(e){if(ir(`influence`,e),this.influences.has(e.type))throw new i(`invalid-config`,`influence plugin "${e.type}" is already registered`);this.influences.set(e.type,e)}addEffect(e){if(ir(`effect`,e),this.effects.has(e.type))throw new i(`invalid-config`,`effect plugin "${e.type}" is already registered`);this.effects.set(e.type,e)}influence(e){let t=this.influences.get(e);if(!t)throw new i(`unknown-plugin`,`unknown influence "${e}"`);return t}effect(e){let t=this.effects.get(e);if(!t)throw new i(`unknown-plugin`,`unknown effect "${e}"`);return t}hasInfluence(e){return this.influences.has(e)}hasEffect(e){return this.effects.has(e)}specs(){let e={},t={};for(let[t,n]of this.influences)e[t]=ar(`influence`,n);for(let[e,n]of this.effects)t[e]=ar(`effect`,n);return{influences:e,effects:t}}},sr=null;function cr(){return sr??(sr=new or)}var lr={scale:[1,1],offset:[0,0],contain:!1};function ur(e,t,n,r,i,a=[.5,.5]){if(!(t>0&&n>0&&r>0&&i>0)||e===`fill`)return{...lr};let o=t/n,s=r/i,[c,l]=a;if(e===`cover`){if(s>o){let e=o/s;return{scale:[e,1],offset:[(1-e)*c,0],contain:!1}}let e=s/o;return{scale:[1,e],offset:[0,(1-e)*l],contain:!1}}if(s>o){let e=o/s;return{scale:[1,1/e],offset:[0,-((1-e)*l)/e],contain:!0}}let u=s/o;return{scale:[1/u,1],offset:[-((1-u)*c)/u,0],contain:!0}}var dr=class{constructor(e){r(this,`policy`,void 0),r(this,`width`,0),r(this,`height`,0),r(this,`ready`,!1),r(this,`dirty`,!1),r(this,`disposed`,!1),r(this,`element`,null),r(this,`listeners`,new Set),this.policy=e}needsUpload(){return this.ready?this.policy===`every-frame`||this.dirty:!1}current(){return this.element}markUploaded(){this.dirty=!1}markDirty(){this.dirty=!0}onChange(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}setReady(e,t,n){this.disposed||(this.element=e,this.width=t,this.height=n,this.ready=!0,this.dirty=!0,this.emit({ready:!0}))}fail(e){this.disposed||this.emit({error:e})}emit(e){for(let t of[...this.listeners])t(e)}dispose(){this.disposed=!0,this.listeners.clear(),this.element=null}},fr=class extends dr{constructor(e,t={}){if(super(t.policy??`once`),r(this,`kind`,`image`),r(this,`bitmap`,null),typeof ImageBitmap<`u`&&e instanceof ImageBitmap){this.setReady(e,e.width,e.height);return}let n,i;typeof e==`string`?(n=new Image,n.crossOrigin=t.crossOrigin??`anonymous`,n.src=e,i=e):(n=e,i=n.currentSrc||n.src),this.load(n,i)}async load(e,t){try{if(await e.decode(),this.disposed)return;let t=e;if(typeof createImageBitmap==`function`)try{let n=await createImageBitmap(e,{colorSpaceConversion:`none`,premultiplyAlpha:`none`});if(this.disposed){n.close();return}this.bitmap=n,t=n}catch{t=e}this.setReady(t,e.naturalWidth,e.naturalHeight)}catch(e){this.fail(new i(`source-load-failed`,`Failed to load image "${t}"`,e))}}dispose(){super.dispose(),this.bitmap?.close(),this.bitmap=null}},pr=class extends dr{constructor(e,t={}){super(t.policy??`every-frame`),r(this,`video`,void 0),r(this,`kind`,`video`),r(this,`lastTime`,-1),r(this,`frameCallback`,0),r(this,`hasFrameCallback`,void 0),r(this,`onLoaded`,()=>{this.setReady(this.video,this.video.videoWidth,this.video.videoHeight)}),r(this,`onResize`,()=>{this.ready&&(this.width=this.video.videoWidth,this.height=this.video.videoHeight,this.dirty=!0,this.emit({dimensions:!0}))}),r(this,`onError`,()=>{this.fail(new i(`source-load-failed`,`Video failed to load (${this.video.error?.message??`unknown error`})`,this.video.error))}),this.video=e;let n=e;this.hasFrameCallback=typeof n.requestVideoFrameCallback==`function`,this.hasFrameCallback&&this.scheduleFrameCallback(),e.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA?this.setReady(e,e.videoWidth,e.videoHeight):e.addEventListener(`loadeddata`,this.onLoaded,{once:!0}),e.addEventListener(`resize`,this.onResize),e.addEventListener(`error`,this.onError)}scheduleFrameCallback(){let e=this.video;this.frameCallback=e.requestVideoFrameCallback(()=>{this.dirty=!0,this.disposed||this.scheduleFrameCallback()})}needsUpload(){return!this.ready||this.video.readyState<HTMLMediaElement.HAVE_CURRENT_DATA?!1:this.policy===`every-frame`?this.hasFrameCallback?this.dirty:this.dirty||this.video.currentTime!==this.lastTime:this.dirty}markUploaded(){this.dirty=!1,this.lastTime=this.video.currentTime}dispose(){super.dispose();let e=this.video;this.frameCallback&&e.cancelVideoFrameCallback?.(this.frameCallback),this.video.removeEventListener(`loadeddata`,this.onLoaded),this.video.removeEventListener(`resize`,this.onResize),this.video.removeEventListener(`error`,this.onError)}},mr=class extends dr{constructor(e,t={}){super(t.policy??`every-frame`),r(this,`canvas`,void 0),r(this,`kind`,`canvas`),this.canvas=e,this.setReady(e,e.width,e.height)}needsUpload(){return this.width=this.canvas.width,this.height=this.canvas.height,super.needsUpload()&&this.width>0&&this.height>0}};function hr(e){let{src:t,update:n,crossOrigin:r}=e;if(typeof t==`string`){if(t.trim()===``)throw new i(`invalid-config`,"source.src is empty. Presets do not embed a source; pass one via the `source` prop or config.");return new fr(t,{crossOrigin:r,policy:n})}if(typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement||typeof ImageBitmap<`u`&&t instanceof ImageBitmap)return new fr(t,{policy:n});if(typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement)return new pr(t,{policy:n});if(typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<`u`&&t instanceof OffscreenCanvas)return new mr(t,{policy:n});throw new i(`invalid-config`,`source.src must be a URL, HTMLImageElement, ImageBitmap, HTMLVideoElement, HTMLCanvasElement, or OffscreenCanvas`)}function gr(){let e=new Map;return{on(t,n){let r=e.get(t);return r||(r=new Set,e.set(t,r)),r.add(n),()=>{r.delete(n)}},emit(t,n){let r=e.get(t);if(r)for(let e of[...r])e(n)},clear(){e.clear()}}}var _r=.1,vr=class{constructor(e,t){r(this,`tick`,void 0),r(this,`options`,void 0),r(this,`time`,0),r(this,`running`,!1),r(this,`suspended`,!1),r(this,`raf`,0),r(this,`last`,0),r(this,`frame`,e=>{if(!this.running)return;this.raf=0;let t=Math.min(Math.max((e-this.last)/1e3,0),_r);this.last=e,this.time+=t,this.tick(t,this.time),this.running&&!this.raf&&(this.raf=requestAnimationFrame(this.frame))}),r(this,`onVisibility`,()=>{document.hidden?this.running&&(this.stop(),this.suspended=!0):this.suspended&&(this.suspended=!1,this.start())}),this.tick=e,this.options=t,t.pauseWhenHidden&&typeof document<`u`&&document.addEventListener(`visibilitychange`,this.onVisibility)}start(){this.running||(this.options.pauseWhenHidden&&typeof document<`u`&&document.hidden?this.suspended=!0:(this.running=!0,this.suspended=!1,this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)))}stop(){this.running=!1,this.suspended=!1,this.raf&&cancelAnimationFrame(this.raf),this.raf=0}dispose(){this.stop(),typeof document<`u`&&document.removeEventListener(`visibilitychange`,this.onVisibility)}};function yr(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r?NaN:t*(1/0):t*2**(n-15)*(1+r/1024)}var br=class{constructor(e,t,n,i){r(this,`gl`,void 0),r(this,`width`,void 0),r(this,`height`,void 0),r(this,`targets`,void 0),r(this,`readIndex`,0),r(this,`isFloat`,!1),this.gl=e,this.width=Math.max(1,Math.floor(t)),this.height=Math.max(1,Math.floor(n)),this.targets=this.createTargets(i),this.clear()}get float(){return this.isFloat}createTargets(e){let t=(e?this.tryCreate(!0):null)??this.tryCreate(!1);if(!t)throw new i(`invalid-config`,`Could not create a renderable mask framebuffer`);return t}allocate(e,t){let n=this.gl;t?e.allocate(this.width,this.height,n.RGBA16F,n.RGBA,n.HALF_FLOAT):e.allocate(this.width,this.height,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE)}tryCreate(e){let t=this.gl,n=()=>{let n=new d(t,{filter:`linear`,wrap:`clamp`}),r=new d(t,{filter:`linear`,wrap:`clamp`});this.allocate(n,e),this.allocate(r,e);let i=t.createFramebuffer();if(!i)return n.dispose(),r.dispose(),null;t.bindFramebuffer(t.FRAMEBUFFER,i),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n.texture,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,r.texture,0),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]);let a=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;return t.bindFramebuffer(t.FRAMEBUFFER,null),a?{masks:n,persist:r,fbo:i}:(t.deleteFramebuffer(i),n.dispose(),r.dispose(),null)},r=n();if(!r)return null;let i=n();return i?(this.isFloat=e,[r,i]):(this.destroy(r),null)}destroy(e){this.gl.deleteFramebuffer(e.fbo),e.masks.dispose(),e.persist.dispose()}get readMasks(){return this.targets[this.readIndex].masks}get readPersist(){return this.targets[this.readIndex].persist}readPersistTexel(e,t){let n=this.gl,r=Math.min(this.width-1,Math.max(0,Math.floor(e*this.width))),i=Math.min(this.height-1,Math.max(0,Math.floor(t*this.height)));n.bindFramebuffer(n.READ_FRAMEBUFFER,this.targets[this.readIndex].fbo),n.readBuffer(n.COLOR_ATTACHMENT1);let a,o=this.isFloat?n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE):0;if(this.isFloat&&o!==n.UNSIGNED_BYTE){if(o===n.HALF_FLOAT){let e=new Uint16Array(4);n.readPixels(r,i,1,1,n.RGBA,n.HALF_FLOAT,e),a=[yr(e[0]),yr(e[1]),yr(e[2]),yr(e[3])]}else{let e=new Float32Array(4);n.readPixels(r,i,1,1,n.RGBA,n.FLOAT,e),a=[e[0],e[1],e[2],e[3]]}}else{let e=new Uint8Array(4);n.readPixels(r,i,1,1,n.RGBA,n.UNSIGNED_BYTE,e),a=[e[0]/255,e[1]/255,e[2]/255,e[3]/255]}return n.readBuffer(n.COLOR_ATTACHMENT0),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),a}bindWrite(){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.targets[1-this.readIndex].fbo),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.viewport(0,0,this.width,this.height)}swap(){this.readIndex=1-this.readIndex}clear(){let e=this.gl;for(let t of this.targets)e.bindFramebuffer(e.FRAMEBUFFER,t.fbo),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);e.bindFramebuffer(e.FRAMEBUFFER,null)}resize(e,t){if(e=Math.max(1,Math.floor(e)),t=Math.max(1,Math.floor(t)),e===this.width&&t===this.height)return!1;let n=this.gl,r=this.targets,i=this.width,a=this.height,o=this.isFloat;if(this.width=e,this.height=t,this.targets=this.createTargets(o),this.clear(),this.isFloat===o){n.bindFramebuffer(n.READ_FRAMEBUFFER,r[this.readIndex].fbo),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,this.targets[this.readIndex].fbo);for(let r=0;r<2;r++)n.readBuffer(n.COLOR_ATTACHMENT0+r),n.drawBuffers(r===0?[n.COLOR_ATTACHMENT0,n.NONE]:[n.NONE,n.COLOR_ATTACHMENT1]),n.blitFramebuffer(0,0,i,a,0,0,e,t,n.COLOR_BUFFER_BIT,n.LINEAR);n.bindFramebuffer(n.FRAMEBUFFER,null)}for(let e of r)this.destroy(e);return!0}dispose(){for(let e of this.targets)this.destroy(e)}};function xr(e,t,n,r){let a=e.createShader(t===`vertex`?e.VERTEX_SHADER:e.FRAGMENT_SHADER);if(!a)throw new i(`shader-compile`,`gl.createShader returned null`);if(e.shaderSource(a,n),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost()){let s=e.getShaderInfoLog(a)??``;throw e.deleteShader(a),new i(`shader-compile`,o(t,n,s,r),{kind:t,label:r,source:n,log:s})}return a}var Sr=class{constructor(e,t,n,a=`program`){r(this,`gl`,void 0),r(this,`label`,void 0),r(this,`program`,void 0),r(this,`uniforms`,new Map),this.gl=e,this.label=a;let o=xr(e,`vertex`,t,a),s=xr(e,`fragment`,n,a),c=e.createProgram();if(!c)throw new i(`program-link`,`gl.createProgram returned null`);if(e.attachShader(c,o),e.attachShader(c,s),e.linkProgram(c),e.deleteShader(o),e.deleteShader(s),!e.getProgramParameter(c,e.LINK_STATUS)&&!e.isContextLost()){let t=e.getProgramInfoLog(c)??``;throw e.deleteProgram(c),new i(`program-link`,`program "${a}" failed to link:
${t}`,{log:t})}this.program=c;let l=e.getProgramParameter(c,e.ACTIVE_UNIFORMS);for(let t=0;t<l;t++){let n=e.getActiveUniform(c,t);if(!n)continue;let r=n.name.endsWith(`[0]`)?n.name.slice(0,-3):n.name,i=e.getUniformLocation(c,n.name);i&&this.uniforms.set(r,{location:i,type:n.type,size:n.size})}}has(e){return this.uniforms.has(e)}uniformNames(){return[...this.uniforms.keys()]}use(){this.gl.useProgram(this.program)}set1f(e,t){let n=this.uniforms.get(e);n&&this.gl.uniform1f(n.location,t)}set2f(e,t,n){let r=this.uniforms.get(e);r&&this.gl.uniform2f(r.location,t,n)}set3f(e,t,n,r){let i=this.uniforms.get(e);i&&this.gl.uniform3f(i.location,t,n,r)}set4f(e,t,n,r,i){let a=this.uniforms.get(e);a&&this.gl.uniform4f(a.location,t,n,r,i)}set1i(e,t){let n=this.uniforms.get(e);n&&this.gl.uniform1i(n.location,t)}setArray(e,t){let n=this.uniforms.get(e);if(!n)return;let r=this.gl;switch(n.type){case r.FLOAT:r.uniform1fv(n.location,t);break;case r.FLOAT_VEC2:r.uniform2fv(n.location,t);break;case r.FLOAT_VEC3:r.uniform3fv(n.location,t);break;case r.FLOAT_VEC4:r.uniform4fv(n.location,t);break;case r.INT:case r.BOOL:case r.SAMPLER_2D:r.uniform1iv(n.location,t);break;case r.INT_VEC2:r.uniform2iv(n.location,t);break;case r.INT_VEC3:r.uniform3iv(n.location,t);break;case r.INT_VEC4:r.uniform4iv(n.location,t);break;default:throw new i(`invalid-config`,`Unsupported uniform type for "${e}"`)}}setTexture(e,t,n){let r=this.uniforms.get(e);r&&(this.gl.activeTexture(this.gl.TEXTURE0+n),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.uniform1i(r.location,n))}dispose(){this.gl.deleteProgram(this.program),this.uniforms.clear()}},Cr=`#version 300 es
// Effect pass: samples the fitted source and the mask, runs the effect chain, outputs sRGB premultiplied.
precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 v_uv;
out vec4 o_color;
uniform sampler2D u_source;
uniform sampler2D u_mask;
uniform vec2 u_resolution;
uniform vec2 u_aspect;
uniform vec2 u_srcScale;
uniform vec2 u_srcOffset;
uniform float u_srcContain;
uniform float u_time;
uniform sampler2D u_srcRemap;    // source remap (a warp's map); see u_srcRemapOn
uniform float u_srcRemapOn;
uniform vec2 u_pointer;          // primary pointer in canvas UV
uniform float u_pointerActive;   // 1 while a pointer is over the target

struct MaskRemap { float gain; float bias; float invert; int curve; int channel; };
struct FxCtx {
  vec2 uv;          // canvas UV, y-down
  vec2 p;           // aspect space (shorter side = 1)
  vec4 color;       // linear RGBA, straight alpha
  float mask;       // remapped mask for the current effect
  MaskRemap maskRemap;
  float time;
  vec2 texel;       // 1 / resolution
  vec2 aspect;
  vec2 pointer;     // primary pointer in canvas UV (see pointerActive)
  float pointerActive;
};

vec3 linearToSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
vec3 srgbToLinear3(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
float luminance(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// Canvas UV to sample the source at: through the remap when a warp wrote one.
vec2 remapUv(vec2 uv) {
  vec4 t = texture(u_srcRemap, uv);
  return mix(uv, vec2(t.r + t.g / 255.0, t.b + t.a / 255.0), u_srcRemapOn);
}
float insideSource(vec2 s) {
  float inside = step(0.0, s.x) * step(s.x, 1.0) * step(0.0, s.y) * step(s.y, 1.0);
  return mix(1.0, inside, u_srcContain);
}
vec4 sampleSource(vec2 uv) {
  vec2 s = remapUv(uv) * u_srcScale + u_srcOffset;
  return texture(u_source, s) * insideSource(s);
}
// For discontinuous lookups (cell centres): pass the pixel's own derivatives so the mip level stays right.
vec4 sampleSourceGrad(vec2 uv, vec2 dx, vec2 dy) {
  vec2 s = remapUv(uv) * u_srcScale + u_srcOffset;
  return textureGrad(u_source, s, dx * u_srcScale, dy * u_srcScale) * insideSource(s);
}
float maskRaw(vec2 uv, MaskRemap r) {
  float m = clamp(texture(u_mask, uv)[r.channel] * r.gain + r.bias, 0.0, 1.0);
  return mix(m, 1.0 - m, r.invert);
}
// One named mask (0 = main) at a canvas UV, unremapped (for \`mask\`-typed params).
float maskChannel(vec2 uv, int channel) {
  return texture(u_mask, uv)[channel];
}
`,wr=`// Shared helpers available to every plugin in both passes. Pure functions only.
float ease_linear(float x) { return x; }
float ease_smoothstep(float x) { return x * x * (3.0 - 2.0 * x); }
float ease_easeIn(float x) { return x * x; }
float ease_easeOut(float x) { return 1.0 - (1.0 - x) * (1.0 - x); }
float ease_easeInOut(float x) { return x < 0.5 ? 2.0 * x * x : 1.0 - pow(-2.0 * x + 2.0, 2.0) * 0.5; }
float ease_expoOut(float x) { return x >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * x); }
float ease_out_cubic(float x) { return 1.0 - pow(1.0 - x, 3.0); }

// Index order matches EASINGS in shader/params.ts.
float applyEase(int curve, float x) {
  x = clamp(x, 0.0, 1.0);
  switch (curve) {
    case 1: return ease_smoothstep(x);
    case 2: return ease_easeIn(x);
    case 3: return ease_easeOut(x);
    case 4: return ease_easeInOut(x);
    case 5: return ease_expoOut(x);
    default: return x;
  }
}

// Hoskins hashes: stable on mobile GPUs (no sin()).
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Coverage of a line of \`widthPx\` device pixels at distance \`d\` from its centre, where \`px\` is the
// size of one device pixel in the same units as \`d\` (use fwidth of the distance field). Box
// filtered, and never thinner than one pixel: sub-pixel widths fade instead of breaking up.
float lineCoverage(float d, float widthPx, float px) {
  float w = max(widthPx, 1.0);
  float cov = clamp((w * 0.5 * px - d) / max(px, 1e-6) + 0.5, 0.0, 1.0);
  return cov * min(widthPx, 1.0);
}

// Value noise and a small fbm (4 octaves), built on the hash above; \`t\` drifts each octave.
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm2(vec2 p, float t) {
  float v = 0.0, amp = 0.5;
  for (int i = 0; i < 4; i++) {
    v += amp * vnoise(p + t * vec2(0.37, 0.11) * float(i + 1));
    p = p * 2.03 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return v;
}
`,Tr=`#version 300 es
// Mask pass. Attachment 0: up to four named masks (channel 0 = "main"). Attachment 1: up to four
// persisted channels, fed back through u_prevPersist.
precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 v_uv;
layout(location = 0) out vec4 o_masks;
layout(location = 1) out vec4 o_persist;
uniform sampler2D u_prevPersist;
uniform vec2 u_resolution;
uniform vec2 u_aspect;
uniform float u_time;
uniform float u_dt;
uniform float u_stateEps;   // 0 for float state, 0.5/255 for the RGBA8 fallback
uniform vec2 u_srcScale;    // the source's cover/contain fit (canvas UV -> source UV)
uniform vec2 u_srcOffset;

struct InfCtx { vec2 uv; vec2 p; float time; float dt; };

// Index order matches BLENDS in shader/params.ts.
float blendMask(int mode, float acc, float f) {
  switch (mode) {
    case 1: return clamp(acc + f, 0.0, 1.0);
    case 2: return acc * f;
    case 3: return clamp(acc - f, 0.0, 1.0);
    default: return max(acc, f);
  }
}
`,Er=`#version 300 es
// Pre-pass: a full-screen pass over the source (or a previous pass) into an intermediate texture,
// written and sampled in the same y-down canvas UV convention as the masks. Runs after the mask
// pass, so \`u_mask\` holds this frame's named masks; feedback passes get their previous output
// in \`u_prev\` (zero on the first frame).
precision highp float;
precision highp int;
precision mediump sampler2D;
in vec2 v_uv;
out vec4 o_color;
uniform sampler2D u_input;
uniform sampler2D u_mask;
uniform sampler2D u_prev;
uniform float u_inputIsSource;   // 1: u_input is the fitted source, 0: a previous pass output
uniform vec2 u_srcScale;
uniform vec2 u_srcOffset;
uniform vec2 u_canvasTexel;      // 1 / canvas resolution, in canvas UV
uniform vec2 u_resolution;       // this pass's resolution
uniform vec2 u_texel;            // 1 / this pass's resolution
uniform vec2 u_aspect;
uniform float u_time;
uniform float u_dt;
uniform sampler2D u_srcRemap;    // source remap written by an earlier pass (see u_srcRemapOn)
uniform float u_srcRemapOn;
uniform vec2 u_pointer;          // primary pointer in canvas UV
uniform float u_pointerActive;

// Canvas UV to sample the source at: through the remap when a warp wrote one.
vec2 remapUv(vec2 uv) {
  vec4 t = texture(u_srcRemap, uv);
  return mix(uv, vec2(t.r + t.g / 255.0, t.b + t.a / 255.0), u_srcRemapOn);
}
vec4 sampleInput(vec2 uv) {
  vec2 s = mix(uv, remapUv(uv) * u_srcScale + u_srcOffset, u_inputIsSource);
  return texture(u_input, clamp(s, 0.0, 1.0));
}
// One named mask (0 = main) at a canvas UV, unremapped.
float maskChannel(vec2 uv, int channel) {
  return texture(u_mask, uv)[channel];
}
`,Dr=class{constructor(){r(this,`parts`,[]),r(this,`line`,1),r(this,`lines`,[])}add(e,t){let n=e.split(`
`).length;this.lines.push({from:this.line,to:this.line+n-1,origin:t}),this.parts.push(e),this.line+=n}toString(){return this.parts.join(`
`)}};function Or(e,t){let n=e.find(e=>t>=e.from&&t<=e.to);return n?`${n.origin} (line ${t-n.from+1} of that chunk)`:null}var kr=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function Ar(e){let t=new Map,n=new Map;for(let r of e){let e=t.get(r.type);e||(e=new Map,t.set(r.type,e));let i=e.get(r.variantKey);i===void 0&&(i=e.size,e.set(r.variantKey,i)),n.set(r,i)}return n}function jr(e,t,n,r){let i=`${t}_${gn(n)}`;return e.replace(RegExp(`\\b${i}\\b`,`g`),`${i}_v${r}`)}function Mr(e,t,n){let r=Ar(t),i=new Set,a=new Set,o=new Set;for(let s of t){let{type:t,plugin:c}=s;if(!i.has(t)){i.add(t);let n=c.params.filter(un);e.add(Sn(t,n),`${t}: params struct`),e.add(Cn(t,n),`${t}: resolve`)}let l=r.get(s),u=`${t}/${l}`;if(o.has(u))continue;o.add(u);let d=c.glsl(s.variant);(Array.isArray(d.shared)?d.shared:d.shared?[d.shared]:[]).forEach((n,r)=>{let i=n.trim();i&&!a.has(i)&&(a.add(i),e.add(i,`${t}: shared chunk ${r}`))}),e.add(jr(d.body.trim(),n,t,l),`${t} (variant ${l}): body`)}return r}var Nr=(e,t)=>typeof e==`number`?e:t;function Pr(e,t){if(!t)return[];let n=e.config.persist,{prefix:r}=e;if(n.mode===`toggle`){let n=[`    float prevV = prev.${t};`,`    float wasOn = step(0.5 - u_stateEps * 2.0, prevV);`,`    float r1 = prevV - wasOn * 0.5;`,`    float wasIn = step(0.25 - u_stateEps * 2.0, r1);`,`    float wasFlip = step(0.125 - u_stateEps * 2.0, r1 - wasIn * 0.25);`,`    float isIn = step(0.5, f);`,`    float on = abs(wasOn - isIn * (1.0 - wasIn));`,`    float flipIn = 0.0;`];return e.persistFlip>=0&&n.push(`    flipIn = step(0.5, masks[${e.persistFlip}]);`,`    on = abs(on - flipIn * (1.0 - wasFlip));`),e.persistClear>=0&&n.push(`    on *= 1.0 - step(0.5, masks[${e.persistClear}]);`),e.persistMatch>=0&&n.push(`    on = mix(on, ${r}_matchTo, step(0.5, masks[${e.persistMatch}]));`),n.push(`    persist.${t} = on * 0.5 + isIn * 0.25 + flipIn * 0.125;`,`    f = on;`),n}return[`    f = ${n.mode===`add`?`min(prev.${t} * ${r}_decay + f * ${r}_accum, 1.0)`:`max(prev.${t} * ${r}_decay - u_stateEps, f)`};`,`    persist.${t} = f;`]}function Fr(e){let t=new Dr;t.add(Tr.trim(),`mask head`),t.add(wr.trim(),`shared library`);let n=Mr(t,e.influences,`inf`),r=[`g`,`b`,`a`],a=e.influences.filter(e=>kr(e.config.persist));if(a.length>r.length)throw new i(`too-many-persisted`,`At most ${r.length} influences can use persist (got ${a.length})`);let o=new Map(a.map((e,t)=>[e,r[t]])),s=a.map(e=>({id:e.id,prefix:e.prefix,channel:o.get(e)})),c=[],l=[],u=[`void main() {`,`  InfCtx c;`,`  // Render targets store row 0 at the bottom; use the texel coordinate as the canvas UV so`,`  // the state is written and later sampled with the same y-down convention.`,`  c.uv = vec2(v_uv.x, 1.0 - v_uv.y);`,`  c.p = c.uv * u_aspect;`,`  c.time = u_time;`,`  c.dt = u_dt;`,`  vec4 prev = texture(u_prevPersist, c.uv);`,`  vec4 persist = vec4(0.0);`,`  vec4 masks = vec4(0.0);`];for(let r of e.influences){let{prefix:e,type:i,plugin:a}=r,s=n.get(r),d=a.params.filter(cn),f=Dn(e,i,a.params.filter(un));for(let t of d)l.push({id:r.id,param:t.name,uniform:`${e}_${t.name}`,fitUniform:`${e}_${t.name}_fit`});t.add([`// ${e}: ${i} (id "${r.id}")`,f.decls,...d.map(t=>`uniform sampler2D ${e}_${t.name};
uniform vec4 ${e}_${t.name}_fit;`),`uniform float ${e}_weight;`,`uniform float ${e}_invert;`,`uniform int ${e}_blend;`,o.has(r)?`uniform float ${e}_decay;
uniform float ${e}_accum;`:``,r.persistMatch>=0?`uniform float ${e}_matchTo;`:``].filter(Boolean).join(`
`),`${i} instance "${r.id}": uniforms`);let p=f.bindings.map(e=>({uniform:e.uniform,read:t=>An(e,t.config,`${t.kind}s[${t.index}].${e.spec.name}`)}));p.push({uniform:`${e}_weight`,read:e=>[Nr(e.config.weight,1)]},{uniform:`${e}_invert`,read:e=>[+(e.config.invert===!0)]},{uniform:`${e}_blend`,read:e=>[Math.max(0,pn.indexOf(e.config.blend))]}),c.push({id:r.id,bindings:p}),u.push(`  { // ${e} ${i}`,...f.glue.split(`
`).map(e=>`    ${e}`),`    float f = clamp(inf_${gn(i)}_v${s}(c, p${d.map(t=>`, ${e}_${t.name}, ${e}_${t.name}_fit`).join(``)}), 0.0, 1.0);`,`    f = mix(f, 1.0 - f, ${e}_invert);`,...Pr(r,o.get(r)),`    f = clamp(f * ${e}_weight, 0.0, 1.0);`,`    masks[${r.maskChannel}] = blendMask(${e}_blend, masks[${r.maskChannel}], f);`,`  }`)}return u.push(`  o_masks = masks;`,`  o_persist = persist;`,`}`),t.add(u.join(`
`),`mask main`),{source:t.toString(),uploads:c,lines:t.lines,persisted:s,textures:l,prepasses:[],data:[]}}function Ir(e){let t=new Dr;t.add(Cr.trim(),`effect head`),t.add(wr.trim(),`shared library`),t.add(`float maskAt(vec2 uv, MaskRemap r) { return applyEase(r.curve, maskRaw(uv, r)); }`,`maskAt`);let n=Mr(t,e.effects,`fx`),r=[],i=[],a=[],o=[],s=[`void main() {`,`  FxCtx c;`,`  c.uv = v_uv;`,`  c.p = v_uv * u_aspect;`,`  c.time = u_time;`,`  c.texel = 1.0 / u_resolution;`,`  c.aspect = u_aspect;`,`  c.pointer = u_pointer;`,`  c.pointerActive = u_pointerActive;`,`  c.mask = 0.0;`,`  c.maskRemap = MaskRemap(1.0, 0.0, 0.0, 0, 0);`,`  c.color = sampleSource(c.uv);`];for(let c of e.effects){let{prefix:e,type:l,plugin:u}=c,d=n.get(c),f=u.params.filter(cn),p=En(e,l,u.params.filter(un)),m=u.prepasses??[],h=(u.data??[]).map(e=>e.id);for(let e of m)a.push({...Lr(c,e,u.params.filter(un),h),remap:u.sourceRemap===e.id});for(let t of f)i.push({id:c.id,param:t.name,uniform:`${e}_${t.name}`,fitUniform:`${e}_${t.name}_fit`});let g=u.data??[];for(let t of g)o.push({instanceId:c.id,dataId:t.id,spec:t,uniform:`${e}_data_${t.id}`});t.add([`// ${e}: ${l} (id "${c.id}")`,p.decls,...f.map(t=>`uniform sampler2D ${e}_${t.name};
uniform vec4 ${e}_${t.name}_fit;`),...m.map(t=>`uniform sampler2D ${e}_pre_${t.id};`),...g.map(t=>`uniform sampler2D ${e}_data_${t.id};`),`uniform vec3 ${e}_maskRemap;`,`uniform int ${e}_maskCurve;`,`uniform int ${e}_maskChannel;`,`uniform float ${e}_maskInherit;`].filter(Boolean).join(`
`),`${l} instance "${c.id}": uniforms`);let _=p.bindings.map(e=>({uniform:e.uniform,read:t=>dn(e.spec)?[t.maskParams[e.spec.name]??0]:An(e,t.config,`${t.kind}s[${t.index}].${e.spec.name}`)}));_.push({uniform:`${e}_maskRemap`,read:e=>{let t=kr(e.config.mask)?e.config.mask:{};return[Nr(t.gain,1),Nr(t.bias,0),+(t.invert===!0)]}},{uniform:`${e}_maskChannel`,read:e=>[e.maskChannel]},{uniform:`${e}_maskInherit`,read:e=>[kr(e.config.mask)&&e.config.mask.inherit===!0?1:0]},{uniform:`${e}_maskCurve`,read:e=>{let t=kr(e.config.mask)?e.config.mask:{},n=fn.indexOf(t.curve);return[n<0?1:n]}}),r.push({id:c.id,bindings:_}),s.push(`  { // ${e} ${l}`,`    c.maskRemap = MaskRemap(${e}_maskRemap.x, ${e}_maskRemap.y, ${e}_maskRemap.z, ${e}_maskCurve, ${e}_maskChannel);`,`    c.mask = mix(maskAt(c.uv, c.maskRemap), c.mask, ${e}_maskInherit);`,...p.glue.split(`
`).map(e=>`    ${e}`),`    fx_${gn(l)}_v${d}(c, r, a${f.map(t=>`, ${e}_${t.name}, ${e}_${t.name}_fit`).join(``)}${m.map(t=>`, ${e}_pre_${t.id}`).join(``)}${g.map(t=>`, ${e}_data_${t.id}`).join(``)});`,`  }`)}return s.push(`  vec3 rgb = linearToSrgb(clamp(c.color.rgb, 0.0, 1.0));`,`  o_color = vec4(rgb * c.color.a, c.color.a);`,`}`),t.add(s.join(`
`),`effect main`),{source:t.toString(),uploads:r,lines:t.lines,persisted:[],textures:i,prepasses:a,data:o}}function Lr(e,t,n,r=[]){let i=new Dr,{prefix:a,type:o}=e;i.add(Er.trim(),`prepass head`),i.add(wr.trim(),`shared library`),r.length>0&&i.add(r.map(e=>`uniform sampler2D data_${e};`).join(`
`),`${o} instance "${e.id}": data textures`),i.add(Sn(o,n),`${o}: params struct`);let s=Dn(a,o,n);i.add(s.decls,`${o} instance "${e.id}": uniforms`),i.add(t.body.trim(),`${o} pre-pass ${t.id}: body`),i.add([`void main() {`,`  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);`,...s.glue.split(`
`).map(e=>`  ${e}`),`  o_color = prepass_${t.id}(uv, p);`,`}`].join(`
`),`prepass main`);let c=s.bindings.map(e=>({uniform:e.uniform,read:t=>dn(e.spec)?[t.maskParams[e.spec.name]??0]:An({...e,which:e.spec.driven?`active`:`plain`},t.config,`${t.kind}s[${t.index}].${e.spec.name}`)}));return{instanceId:e.id,passId:t.id,input:t.input,scale:t.scale??.5,size:t.size,feedback:t.feedback===!0,filter:t.filter??`linear`,source:i.toString(),lines:i.lines,bindings:c,uniform:`${a}_pre_${t.id}`,dataIds:r}}function Rr(e){return{mask:Fr(e),effect:Ir(e)}}var zr=`#version 300 es
// Fullscreen triangle from gl_VertexID. v_uv is canvas UV: origin top-left, y-down.
out vec2 v_uv;
void main() {
  vec2 q = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = vec2(q.x, 1.0 - q.y);
  gl_Position = vec4(q * 2.0 - 1.0, 0.0, 1.0);
}
`,Br=new Set([`type`,`id`,`enabled`,`weight`,`invert`,`blend`,`persist`,`mask`]),Vr=4,Hr=new Set([`type`,`id`,`enabled`,`mask`]),Y=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Ur=class{constructor(){r(this,`list`,[])}add(e,t){this.list.push({path:e,message:t})}tryValue(e,t){try{t()}catch(t){this.add(e,t instanceof Error?t.message.replace(/^[^:]+: /,``):String(t))}}};function X(e,t,n,r,i){if(n!==void 0){if(typeof n!=`number`||!Number.isFinite(n))return e.add(t,`expected a finite number`);r!==void 0&&n<r&&e.add(t,`must be >= ${r}`),i!==void 0&&n>i&&e.add(t,`must be <= ${i}`)}}function Z(e,t,n){n!==void 0&&typeof n!=`boolean`&&e.add(t,`expected a boolean`)}function Q(e,t,n,r){n!==void 0&&(typeof n!=`string`||!r.includes(n))&&e.add(t,`expected one of ${r.map(e=>`"${e}"`).join(`, `)}`)}function Wr(e,t,n,r){if(r!==void 0){if(n.type===`mask`)(typeof r!=`string`||!r.trim())&&e.add(t,`expected a mask name`);else if(n.type===`string`)typeof r!=`string`&&e.add(t,`expected a string`);else if(n.type===`texture`){let n=typeof r==`string`&&r.trim()!==``,i=typeof r==`object`&&!!r&&!Array.isArray(r)&&Object.getPrototypeOf(r)!==Object.prototype;!n&&!i&&e.add(t,`expected an image URL or an image/video/canvas element`)}else n.driven&&On(r)?(e.tryValue(`${t}.rest`,()=>kn(n,r.rest,`${t}.rest`)),e.tryValue(`${t}.active`,()=>kn(n,r.active,`${t}.active`))):Y(r)?e.add(t,n.driven?`expected a value or { rest, active }`:`expected a plain value`):e.tryValue(t,()=>kn(n,r,t))}}function Gr(e,t){if(!Y(t))return e.add(`source`,`expected an object`);if((t.src===void 0||t.src===null)&&e.add(`source.src`,`required`),Q(e,`source.fit`,t.fit,[`cover`,`contain`,`fill`]),Q(e,`source.update`,t.update,[`once`,`every-frame`,`manual`]),Q(e,`source.crossOrigin`,t.crossOrigin,[`anonymous`,`use-credentials`]),Z(e,`source.mipmaps`,t.mipmaps),t.position!==void 0){let n=t.position;(!Array.isArray(n)||n.length!==2||!n.every(e=>typeof e==`number`))&&e.add(`source.position`,`expected [x, y]`)}}function Kr(e,t){if(t!==void 0){if(!Y(t))return e.add(`render`,`expected an object`);t.dpr!==void 0&&t.dpr!==`auto`&&X(e,`render.dpr`,t.dpr,.25),X(e,`render.maxDpr`,t.maxDpr,.25),X(e,`render.maskScale`,t.maskScale,.05,1),Q(e,`render.mode`,t.mode,[`continuous`,`on-demand`])}}function qr(e,t,n,r,i){let a=`${t}s[${i}]`;if(!Y(r))return e.add(a,`expected an object`),null;if(typeof r.type!=`string`)return e.add(`${a}.type`,`required`),null;let o=t===`influence`?n.hasInfluence(r.type)?n.influence(r.type):null:n.hasEffect(r.type)?n.effect(r.type):null;if(!o)return e.add(`${a}.type`,`unknown ${t} "${r.type}"`),null;if(r.id!==void 0&&typeof r.id!=`string`&&e.add(`${a}.id`,`expected a string`),t===`influence`&&r.mask!==void 0&&(typeof r.mask!=`string`||!r.mask)&&e.add(`${a}.mask`,`expected a mask name`),Z(e,`${a}.enabled`,r.enabled),t===`influence`){if(X(e,`${a}.weight`,r.weight),Z(e,`${a}.invert`,r.invert),Q(e,`${a}.blend`,r.blend,pn),r.persist!==void 0){if(!Y(r.persist))e.add(`${a}.persist`,`expected { halfLife, mode?, rate? }`);else{X(e,`${a}.persist.halfLife`,r.persist.halfLife,0),r.persist.halfLife===void 0&&r.persist.mode!==`toggle`&&e.add(`${a}.persist.halfLife`,`required`),Q(e,`${a}.persist.mode`,r.persist.mode,[`max`,`add`,`toggle`]),X(e,`${a}.persist.rate`,r.persist.rate,0);for(let t of[`flip`,`clear`,`match`]){let n=r.persist[t];n!==void 0&&(typeof n!=`string`||!n)&&e.add(`${a}.persist.${t}`,`expected a mask name`),n!==void 0&&r.persist.mode!==`toggle`&&e.add(`${a}.persist.${t}`,`only valid with mode "toggle"`)}}}}else r.mask!==void 0&&(Y(r.mask)?(X(e,`${a}.mask.gain`,r.mask.gain),X(e,`${a}.mask.bias`,r.mask.bias),Q(e,`${a}.mask.curve`,r.mask.curve,fn),Z(e,`${a}.mask.invert`,r.mask.invert),Z(e,`${a}.mask.inherit`,r.mask.inherit),r.mask.from!==void 0&&(typeof r.mask.from!=`string`||!r.mask.from)&&e.add(`${a}.mask.from`,`expected a mask name`)):e.add(`${a}.mask`,`expected { gain?, bias?, curve?, invert? }`));let s=t===`influence`?Br:Hr,c=new Set(o.params.filter(e=>!e.runtime).map(e=>e.name)),l=new Set((o.structural??[]).map(e=>e.name));for(let n of Object.keys(r))s.has(n)||c.has(n)||l.has(n)||e.add(`${a}.${n}`,`unknown option for ${t} "${r.type}"`);for(let t of o.params)t.runtime||Wr(e,`${a}.${t.name}`,t,r[t.name]);let u={};for(let t of o.structural??[]){let n=r[t.name];n!==void 0&&(typeof n!=`string`||!t.values.includes(n))&&e.add(`${a}.${t.name}`,`expected one of ${t.values.map(e=>`"${e}"`).join(`, `)}`),u[t.name]=typeof n==`string`&&t.values.includes(n)?n:t.default}return{kind:t,index:i,id:typeof r.id==`string`?r.id:`${r.type}#${i}`,type:r.type,plugin:o,config:r,variant:u,variantKey:Oe(u),prefix:``,maskChannel:0,maskParams:{},persistFlip:-1,persistClear:-1,persistMatch:-1}}function Jr(e,t){let n=new Ur;if(!Y(e))return n.add(``,`config must be an object`),{resolved:null,issues:n.list};e.version!==void 0&&e.version!==1&&n.add(`version`,`expected 1`),Gr(n,e.source),Kr(n,e.render),Array.isArray(e.influences)||n.add(`influences`,`expected an array`),Array.isArray(e.effects)||n.add(`effects`,`expected an array`);let r=[],i=[];Array.isArray(e.influences)&&e.influences.forEach((e,i)=>{let a=qr(n,`influence`,t,e,i);a&&r.push(a)}),Array.isArray(e.effects)&&e.effects.forEach((e,r)=>{let a=qr(n,`effect`,t,e,r);a&&i.push(a)});let a=new Set;for(let e of[...r,...i])a.has(e.id)&&n.add(`${e.kind}s[${e.index}].id`,`duplicate id "${e.id}"`),a.add(e.id);if(n.list.length>0)return{resolved:null,issues:n.list};let o=r.filter(e=>e.config.enabled!==!1),s=o.filter(e=>Y(e.config.persist)).length;if(s>3)return n.add(`influences`,`at most 3 enabled influences can use persist (got ${s})`),{resolved:null,issues:n.list};let c=i.filter(e=>e.config.enabled!==!1);o.forEach((e,t)=>e.prefix=`u_i${t}`),c.forEach((e,t)=>e.prefix=`u_e${t}`);let l=[`main`];for(let e of o){let t=typeof e.config.mask==`string`?e.config.mask:`main`;l.includes(t)||l.push(t),e.maskChannel=l.indexOf(t)}if(l.length>Vr)return n.add(`influences`,`at most ${Vr} named masks per config (got ${l.join(`, `)})`),{resolved:null,issues:n.list};for(let e of o){let t=e.config.persist;if(Y(t))for(let r of[`flip`,`clear`,`match`]){let i=t[r];if(typeof i!=`string`)continue;let a=l.indexOf(i);a<0&&n.add(`influences[${e.index}].persist.${r}`,`no influence writes mask "${i}" (known: ${l.join(`, `)})`),r===`flip`?e.persistFlip=a:r===`clear`?e.persistClear=a:e.persistMatch=a}}for(let e of c){let t=e.config.mask,r=Y(t)&&typeof t.from==`string`?t.from:`main`,i=l.indexOf(r);i<0&&n.add(`effects[${e.index}].mask.from`,`no influence writes mask "${r}" (known: ${l.join(`, `)})`),e.maskChannel=Math.max(0,i);for(let t of e.plugin.params){if(t.type!==`mask`)continue;let r=e.config[t.name],i=typeof r==`string`?r:String(t.default??`main`),a=l.indexOf(i);a<0&&n.add(`effects[${e.index}].${t.name}`,`no influence writes mask "${i}" (known: ${l.join(`, `)})`),e.maskParams[t.name]=Math.max(0,a)}}return n.list.length>0?{resolved:null,issues:n.list}:{resolved:{config:e,influences:o,effects:c,masks:l,structuralKey:Oe({masks:l,influences:o.map(e=>({type:e.type,variant:e.variant,mask:e.maskChannel,persist:Y(e.config.persist)?e.config.persist.mode??`max`:null,flip:e.persistFlip,clear:e.persistClear,match:e.persistMatch})),effects:c.map(e=>({type:e.type,variant:e.variant}))})},issues:[]}}function Yr(e,t=cr()){let{resolved:n,issues:r}=Jr(e,t);if(!n)throw new i(`invalid-config`,`Invalid config:
${r.map(e=>`  ${e.path||`(root)`}: ${e.message}`).join(`
`)}`,{errors:r});return n}function $(e,t){return e.influences.find(e=>e.id===t)??e.effects.find(e=>e.id===t)}var Xr=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Zr=(e,t)=>typeof e==`number`?e:t,Qr=2,$r=15;function ei(e,t,n){try{return new Sr(e,zr,n.source,t)}catch(e){if(e instanceof i&&e.code===`shader-compile`){let t=e.details,r=new Set;for(let e of(t?.log??``).matchAll(/ERROR:\s*\d+:(\d+):/g)){let t=Or(n.lines,Number(e[1]));t&&r.add(t)}let a=r.size?`
in: ${[...r].join(`; `)}`:``;throw new i(`shader-compile`,`${e.message}${a}`,{...t??{},origins:[...r]})}throw e}}var ti=class e{constructor(e,t,n,i,a,o,s,c){r(this,`gl`,void 0),r(this,`quad`,void 0),r(this,`maskProgram`,void 0),r(this,`effectProgram`,void 0),r(this,`state`,void 0),r(this,`generated`,void 0),r(this,`options`,void 0),r(this,`structuralKey`,void 0),r(this,`resolved`,null),r(this,`slots`,new Map),r(this,`remap`,null),r(this,`blank`,void 0),r(this,`prepasses`,[]),r(this,`dataTargets`,[]),r(this,`canvasWidth`,void 0),r(this,`canvasHeight`,void 0),r(this,`aspect`,void 0),r(this,`matchTargets`,new Map),this.gl=e,this.quad=t,this.maskProgram=n,this.effectProgram=i,this.state=a,this.generated=o,this.options=s,this.structuralKey=c,this.canvasWidth=s.canvasWidth,this.canvasHeight=s.canvasHeight,this.blank=new d(e,{filter:`nearest`,wrap:`clamp`}),this.blank.allocate(1,1);let l=Math.max(1,Math.min(s.canvasWidth,s.canvasHeight));this.aspect=[s.canvasWidth/l,s.canvasHeight/l]}static compile(t,n,r,i){let a=Rr(r),o=ei(t,`mask`,a.mask),s;try{s=ei(t,`effect`,a.effect)}catch(e){throw o.dispose(),e}let c=new br(t,i.maskWidth,i.maskHeight,i.floatRenderable),l=new e(t,n,o,s,c,a,i,r.structuralKey);l.resolved=r;try{l.createPrepasses(),l.createDataTargets()}catch(e){throw l.dispose(),e}return l.upload(r),l}prepassSize(e,t){if(e.size&&this.resolved){let n=$(this.resolved,e.instanceId);if(n){let[r,i]=e.size(n.config,t,[this.canvasWidth,this.canvasHeight]);return[Math.max(1,Math.round(r)),Math.max(1,Math.round(i))]}}return[Math.max(1,Math.round(this.canvasWidth*e.scale)),Math.max(1,Math.round(this.canvasHeight*e.scale))]}allocatePrepass(e,t,n){let r=this.gl;for(let i of e.textures)this.state.float?i.allocate(t,n,r.RGBA16F,r.RGBA,r.HALF_FLOAT):i.allocate(t,n,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE);e.width=t,e.height=n}createPrepasses(){let e=this.gl;for(let t of this.generated.effect.prepasses){let n=ei(e,`prepass ${t.instanceId}:${t.passId}`,t),r=t.feedback?2:1,a=[],o=[];for(let n=0;n<r;n++){let n=new d(e,{filter:t.filter,wrap:`clamp`}),r=e.createFramebuffer();if(!r)throw new i(`invalid-config`,`gl.createFramebuffer returned null`);a.push(n),o.push(r)}let s={gen:t,program:n,textures:a,fbos:o,readIndex:0,width:0,height:0};this.allocatePrepass(s,...this.prepassSize(t,this.aspect)),a.forEach((t,n)=>{e.bindFramebuffer(e.FRAMEBUFFER,o[n]),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.texture,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null),this.prepasses.push(s)}}uploadPrepasses(e){for(let t of this.prepasses){let n=$(e,t.gen.instanceId);if(n){t.program.use();for(let e of t.gen.bindings)t.program.setArray(e.uniform,e.read(n))}}}createDataTargets(){for(let e of this.generated.effect.data){let t=new d(this.gl,{filter:e.spec.filter??`nearest`,wrap:`clamp`});t.allocate(1,1),this.dataTargets.push({gen:e,texture:t,width:0,height:0,key:null})}}syncDataTargets(e){if(this.resolved)for(let t of this.dataTargets){let n=$(this.resolved,t.gen.instanceId);if(!n)continue;let[r,a]=t.gen.spec.size(n.config,e,[this.canvasWidth,this.canvasHeight]),o=Math.max(1,Math.round(r)),s=Math.max(1,Math.round(a));if(t.gen.spec.runtime){(o!==t.width||s!==t.height)&&(this.uploadData(t,new Uint8Array(o*s*4),o,s),t.key=null);continue}let c=`${o}x${s}:${Oe(n.config)}`;if(c===t.key)continue;let l=t.gen.spec.fill?.(n.config,o,s)??new Uint8Array;if(l.length!==o*s*4)throw new i(`invalid-config`,`data texture "${t.gen.dataId}" of "${n.type}": expected ${o*s*4} bytes, got ${l.length}`);this.uploadData(t,l,o,s),t.key=c}}uploadData(e,t,n,r){let i=this.gl;i.bindTexture(i.TEXTURE_2D,e.texture.texture),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA8,n,r,0,i.RGBA,i.UNSIGNED_BYTE,t),e.texture.width=n,e.texture.height=r,e.width=n,e.height=r}dataSize(e,t){let n=this.dataTargets.find(n=>n.gen.instanceId===e&&n.gen.dataId===t);return n?[n.width,n.height]:[0,0]}runEffectRuntimes(e,t){if(e.length===0)return;this.syncDataTargets(t.aspect);let n=this.effectProgram;n.use();for(let{id:r,prefix:a,runtime:o}of e)o.update?.(t,(e,t)=>{let i=typeof t==`number`?[t]:t;n.setArray(`${a}_${e}`,i);for(let t of this.prepasses)t.gen.instanceId===r&&(t.program.use(),t.program.setArray(`${a}_${e}`,i));n.use()},(e,t,n,a)=>{let o=this.dataTargets.find(t=>t.gen.instanceId===r&&t.gen.dataId===e);if(o&&o.gen.spec.runtime){if(t.length!==n*a*4)throw new i(`invalid-config`,`runtime data "${e}": expected ${n*a*4} bytes, got ${t.length}`);this.uploadData(o,t,n,a)}})}bindData(e){let t=e;for(let e of this.dataTargets)this.effectProgram.setTexture(e.gen.uniform,e.texture.texture,t++)}prepassOutput(e){return e.textures[e.readIndex]}renderPrepasses(e){let t=this.gl;if(e.source&&e.fit){this.aspect=e.aspect,this.syncDataTargets(e.aspect),this.remap=null;for(let n of this.prepasses){let{gen:r,program:i}=n,a;if(r.input===`source`)a=e.source;else{let e=this.prepasses.find(e=>e.gen.instanceId===r.instanceId&&e.gen.passId===r.input);a=e?this.prepassOutput(e):null}if(!a)continue;let[o,s]=this.prepassSize(r,e.aspect);(o!==n.width||s!==n.height)&&this.allocatePrepass(n,o,s);let c=r.feedback?1-n.readIndex:0;t.bindFramebuffer(t.FRAMEBUFFER,n.fbos[c]),t.viewport(0,0,n.width,n.height),i.use(),i.setTexture(`u_input`,a.texture,0),i.setTexture(`u_mask`,this.state.readMasks.texture,1),r.feedback&&i.setTexture(`u_prev`,n.textures[n.readIndex].texture,2);let l=3;for(let e of r.dataIds){let t=this.dataTargets.find(t=>t.gen.instanceId===r.instanceId&&t.gen.dataId===e);t&&i.setTexture(`data_${e}`,t.texture.texture,l++)}i.set1f(`u_inputIsSource`,+(r.input===`source`)),i.set2f(`u_srcScale`,e.fit.scale[0],e.fit.scale[1]),i.set2f(`u_srcOffset`,e.fit.offset[0],e.fit.offset[1]),i.set2f(`u_canvasTexel`,1/e.width,1/e.height),i.set2f(`u_resolution`,n.width,n.height),i.set2f(`u_texel`,1/n.width,1/n.height),i.set2f(`u_aspect`,e.aspect[0],e.aspect[1]),i.set1f(`u_time`,e.time),i.set1f(`u_dt`,e.dt),i.set2f(`u_pointer`,e.pointer[0],e.pointer[1]),i.set1f(`u_pointerActive`,+!!e.pointerActive);let u=r.remap?null:this.remap;i.setTexture(`u_srcRemap`,(u??this.blank).texture,$r),i.set1f(`u_srcRemapOn`,+!!u),this.quad.draw(),n.readIndex=c,r.remap&&(this.remap=n.textures[c])}t.bindFramebuffer(t.FRAMEBUFFER,null)}}bindPrepasses(e){let t=e;for(let e of this.prepasses)this.effectProgram.setTexture(e.gen.uniform,this.prepassOutput(e).texture,t++);return t}setMatchTarget(e,t){this.matchTargets.set(e,+!!t)}readPersistOn(e,t){let n=this.generated.mask.persisted.find(t=>t.id===e);return n?(this.state.readPersistTexel(t[0],t[1])[{g:1,b:2,a:3}[n.channel]]??0)>=.44:null}get floatState(){return this.state.float}get hasPersistence(){return this.generated.mask.persisted.length>0}get loadingTextures(){for(let e of this.slots.values())if(e.source&&!e.source.ready&&!e.broken)return!0;return!1}upload(e){this.resolved=e,this.uploadProgram(this.maskProgram,this.generated.mask,e),this.uploadProgram(this.effectProgram,this.generated.effect,e),this.syncTextureSlots(e),this.uploadPrepasses(e)}uploadInstance(e,t){this.resolved=e;let n=$(e,t);if(!n)return!1;let[r,i]=n.kind===`influence`?[this.maskProgram,this.generated.mask]:[this.effectProgram,this.generated.effect],a=i.uploads.find(e=>e.id===t);if(!a)return!1;r.use();for(let e of a.bindings)r.setArray(e.uniform,e.read(n));return n.kind===`effect`&&(this.syncTextureSlots(e),this.uploadPrepasses(e)),!0}uploadProgram(e,t,n){e.use();for(let r of t.uploads){let t=$(n,r.id);if(t)for(let n of r.bindings)e.setArray(n.uniform,n.read(t))}}syncTextureSlots(e){let t=new Set,n=[[this.generated.mask.textures,`mask`],[this.generated.effect.textures,`effect`]];for(let[r,i]of n)for(let n of r){let r=$(e,n.id);if(!r)continue;let a=`${i}:${n.id}:${n.param}`;t.add(a);let o=r.config[n.param],s=this.slots.get(a);s&&s.value===o||(s&&this.disposeSlot(s),this.slots.set(a,{...this.createSlot(n,o),program:i}))}for(let[e,n]of this.slots)t.has(e)||(this.disposeSlot(n),this.slots.delete(e))}createSlot(e,t){let n=new d(this.gl,{srgb:!0,mipmaps:!0});n.allocate(1,1);let r={program:`effect`,binding:e,value:t,source:null,texture:n,unsubscribe:null,broken:!1};try{let e=hr({src:t});r.source=e,r.unsubscribe=e.onChange(e=>{e.error&&(r.broken=!0,this.options.onError?.(e.error)),e.ready&&this.options.requestRender?.()})}catch(t){r.broken=!0,this.options.onError?.(t instanceof i?t:new i(`invalid-config`,`texture parameter "${e.param}": ${String(t)}`,t))}return r}writeData(e,t,n,r,a){let o=this.dataTargets.find(n=>n.gen.instanceId===e&&n.gen.dataId===t);if(!o||!o.gen.spec.runtime)return!1;if(n.length!==r*a*4)throw new i(`invalid-config`,`runtime data "${t}": expected ${r*a*4} bytes, got ${n.length}`);return this.uploadData(o,n,r,a),!0}disposeSlot(e){e.unsubscribe?.(),e.source?.dispose(),e.texture.dispose()}bindTextureSlots(e,t,n){let r=n,a=t===`mask`?this.maskProgram:this.effectProgram;for(let n of this.slots.values()){if(n.program!==t)continue;let{source:o,texture:s,binding:c}=n;if(o&&!n.broken&&o.needsUpload()){let e=o.current();if(e){this.gl.activeTexture(this.gl.TEXTURE0+r);try{s.upload(e),o.markUploaded()}catch(e){n.broken=!0,this.options.onError?.(e instanceof i?e:new i(`source-load-failed`,`Failed to upload a texture parameter`,e))}}}a.setTexture(c.uniform,s.texture,r++);let l=s.width>1||s.height>1?ur(`cover`,e.width,e.height,s.width,s.height):{scale:[1,1],offset:[0,0]};a.set4f(c.fitUniform,l.scale[0],l.scale[1],l.offset[0],l.offset[1])}return r}runInfluenceRuntimes(e,t){if(e.length===0)return;let n=this.maskProgram;n.use();for(let{prefix:r,runtime:i}of e)i.update(t,(e,t)=>n.setArray(`${r}_${e}`,typeof t==`number`?[t]:t))}writePersistence(e){let t=this.maskProgram;t.set1f(`u_stateEps`,this.state.float?0:.5/255);for(let n of this.generated.mask.persisted){let r=this.resolved?$(this.resolved,n.id):void 0,i=r&&Xr(r.config.persist)?r.config.persist:{},a=Math.max(Zr(i.halfLife,1),.001);t.set1f(`${n.prefix}_decay`,.5**(e/a)),t.set1f(`${n.prefix}_accum`,Zr(i.rate,1)*e),t.set1f(`${n.prefix}_matchTo`,this.matchTargets.get(n.id)??0)}}resize(e,t,n,r){this.state.resize(n,r),(e!==this.canvasWidth||t!==this.canvasHeight)&&(this.canvasWidth=e,this.canvasHeight=t)}render(e){let t=this.gl;t.disable(t.BLEND),t.disable(t.DEPTH_TEST),this.state.bindWrite(),this.maskProgram.use(),this.maskProgram.setTexture(`u_prevPersist`,this.state.readPersist.texture,0),this.maskProgram.set2f(`u_resolution`,this.state.width,this.state.height),this.maskProgram.set2f(`u_aspect`,e.aspect[0],e.aspect[1]),this.maskProgram.set1f(`u_time`,e.time),this.maskProgram.set1f(`u_dt`,e.dt);let n=e.fit??{scale:[1,1],offset:[0,0]};this.maskProgram.set2f(`u_srcScale`,n.scale[0],n.scale[1]),this.maskProgram.set2f(`u_srcOffset`,n.offset[0],n.offset[1]),this.bindTextureSlots(e,`mask`,1),this.writePersistence(e.dt),this.quad.draw(),this.state.swap(),this.renderPrepasses(e),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.clearColor(e.background[0],e.background[1],e.background[2],e.background[3]),t.clear(t.COLOR_BUFFER_BIT),e.source&&e.fit&&(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.effectProgram.use(),this.effectProgram.setTexture(`u_source`,e.source.texture,0),this.effectProgram.setTexture(`u_mask`,this.state.readMasks.texture,1),this.effectProgram.setTexture(`u_srcRemap`,(this.remap??this.blank).texture,$r),this.effectProgram.set1f(`u_srcRemapOn`,+!!this.remap),this.syncDataTargets(e.aspect),this.bindData(this.bindPrepasses(this.bindTextureSlots(e,`effect`,Qr))),this.effectProgram.set2f(`u_resolution`,e.width,e.height),this.effectProgram.set2f(`u_aspect`,e.aspect[0],e.aspect[1]),this.effectProgram.set2f(`u_srcScale`,e.fit.scale[0],e.fit.scale[1]),this.effectProgram.set2f(`u_srcOffset`,e.fit.offset[0],e.fit.offset[1]),this.effectProgram.set1f(`u_srcContain`,+!!e.fit.contain),this.effectProgram.set1f(`u_time`,e.time),this.effectProgram.set2f(`u_pointer`,e.pointer[0],e.pointer[1]),this.effectProgram.set1f(`u_pointerActive`,+!!e.pointerActive),this.quad.draw(),t.disable(t.BLEND))}sources(){return{mask:this.generated.mask.source,effect:this.generated.effect.source}}dispose(){this.blank.dispose();for(let e of this.slots.values())this.disposeSlot(e);this.slots.clear();for(let e of this.prepasses){e.program.dispose();for(let t of e.fbos)this.gl.deleteFramebuffer(t);for(let t of e.textures)t.dispose()}this.prepasses.length=0;for(let e of this.dataTargets)e.texture.dispose();this.dataTargets.length=0,this.maskProgram.dispose(),this.effectProgram.dispose(),this.state.dispose()}},ni=class{constructor(e,t=0){r(this,`tau`,void 0),r(this,`value`,void 0),r(this,`primed`,!1),this.tau=e,this.value=t}update(e,t){if(!this.primed)return this.primed=!0,this.value=e,e;let n=1-Math.exp(-Math.max(t,0)/Math.max(this.tau,1e-6));return this.value+=(e-this.value)*n,this.value}reset(e=0){this.primed=!1,this.value=e}},ri=e=>Math.min(1,Math.max(0,e)),ii=class{constructor(e,t,n){if(r(this,`canvas`,void 0),r(this,`aspect`,void 0),r(this,`state`,{active:!1,down:!1,uv:[.5,.5],prevUv:[.5,.5],speed:0,heldFor:0,idleFor:0,pointerType:`mouse`}),r(this,`pending`,null),r(this,`pendingActive`,null),r(this,`wasActive`,!1),r(this,`speedEma`,new ni(.06)),r(this,`target`,void 0),r(this,`onActivity`,void 0),r(this,`onMove`,e=>{e.isPrimary&&(this.pending={client:[e.clientX,e.clientY]},this.pendingActive=!0,this.state.idleFor=0,this.state.pointerType=e.pointerType,this.onActivity?.())}),r(this,`onDown`,e=>{e.isPrimary&&(this.onMove(e),this.state.down=!0)}),r(this,`onUp`,e=>{e.isPrimary&&(this.state.down=!1,this.state.idleFor=0,e.pointerType!==`mouse`&&(this.pendingActive=!1),this.onActivity?.())}),r(this,`onLeave`,e=>{e.isPrimary&&(this.pendingActive=!1,this.state.down=!1,this.onActivity?.())}),this.canvas=e,this.aspect=n,this.target=t.target===void 0?e:t.target,this.onActivity=t.onActivity,this.target){let e={passive:!0};this.target.addEventListener(`pointermove`,this.onMove,e),this.target.addEventListener(`pointerdown`,this.onDown,e),this.target.addEventListener(`pointerup`,this.onUp,e),this.target.addEventListener(`pointerenter`,this.onMove,e),this.target.addEventListener(`pointerleave`,this.onLeave,e),this.target.addEventListener(`pointercancel`,this.onLeave,e)}}toUv(e,t){let n=this.canvas.getBoundingClientRect();return[n.width>0?(e-n.left)/n.width:.5,n.height>0?(t-n.top)/n.height:.5]}elementCenterUv(e){let t=e.getBoundingClientRect(),[n,r]=this.toUv(t.left+t.width/2,t.top+t.height/2);return[ri(n),ri(r)]}setPointer(e,t=`uv`){e?(this.pending=t===`uv`?{uv:[e.x,e.y]}:{client:[e.x,e.y]},this.pendingActive=!0):this.pendingActive=!1,this.onActivity?.()}frame(e){let t=this.state;if(t.prevUv=[t.uv[0],t.uv[1]],this.pendingActive!==null&&(t.active=this.pendingActive,this.pendingActive=null),this.pending){let e=`uv`in this.pending?this.pending.uv:this.toUv(...this.pending.client);this.wasActive||(t.prevUv=[e[0],e[1]]),t.uv=[e[0],e[1]],this.pending=null}if(t.heldFor=t.down&&t.active?t.heldFor+e:0,t.idleFor+=e,e>0){let[n,r]=this.aspect(),i=(t.uv[0]-t.prevUv[0])*n,a=(t.uv[1]-t.prevUv[1])*r;this.speedEma.update(t.active?Math.hypot(i,a)/e:0,e),t.speed=this.speedEma.value}this.wasActive=t.active}dispose(){this.target&&(this.target.removeEventListener(`pointermove`,this.onMove),this.target.removeEventListener(`pointerdown`,this.onDown),this.target.removeEventListener(`pointerup`,this.onUp),this.target.removeEventListener(`pointerenter`,this.onMove),this.target.removeEventListener(`pointerleave`,this.onLeave),this.target.removeEventListener(`pointercancel`,this.onLeave))}};function ai(){return typeof devicePixelRatio==`number`&&devicePixelRatio>0?devicePixelRatio:1}var oi=class{constructor(e,t){if(r(this,`canvas`,void 0),r(this,`options`,void 0),r(this,`width`,1),r(this,`height`,1),r(this,`dpr`,1),r(this,`aspect`,[1,1]),r(this,`observer`,null),r(this,`dprQuery`,null),r(this,`onDprChange`,()=>{this.watchDpr(),this.measure()&&this.options.onResize()}),this.canvas=e,this.options=t,this.measure(),t.autoResize&&typeof ResizeObserver<`u`){this.observer=new ResizeObserver(e=>{this.measure(e[0])&&this.options.onResize()});try{this.observer.observe(e,{box:`device-pixel-content-box`})}catch{this.observer.observe(e)}}this.watchDpr()}effectiveDpr(){let e=this.options.dpr===`auto`?ai():this.options.dpr;return Math.min(Math.max(e,.25),this.options.maxDpr)}measure(e){let t=this.effectiveDpr(),n,r,i=e?.devicePixelContentBoxSize?.[0];if(i&&Math.abs(t-ai())<1e-6)n=i.inlineSize,r=i.blockSize;else{let i=e?.contentBoxSize?.[0],a=i?.inlineSize??this.canvas.clientWidth,o=i?.blockSize??this.canvas.clientHeight;n=Math.round(a*t),r=Math.round(o*t)}n=Math.max(1,n),r=Math.max(1,r);let a=n!==this.width||r!==this.height||t!==this.dpr;return a&&(this.width=n,this.height=r,this.dpr=t,this.canvas.width=n,this.canvas.height=r,this.aspect=n>=r?[n/r,1]:[1,r/n]),a}setDpr(e,t){return this.options.dpr=e,this.options.maxDpr=t,this.watchDpr(),this.measure()}watchDpr(){typeof matchMedia==`function`&&(this.dprQuery?.removeEventListener(`change`,this.onDprChange),this.dprQuery=matchMedia(`(resolution: ${ai()}dppx)`),this.dprQuery.addEventListener(`change`,this.onDprChange))}dispose(){this.observer?.disconnect(),this.observer=null,this.dprQuery?.removeEventListener(`change`,this.onDprChange),this.dprQuery=null}},si=2,ci=.5,li=.25,ui=8,di=e=>typeof e==`object`&&!!e&&!Array.isArray(e),fi=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function pi(e,t){return e.src===t.src&&(e.update??null)===(t.update??null)&&(e.crossOrigin??null)===(t.crossOrigin??null)&&(e.mipmaps??null)===(t.mipmaps??null)}function mi(e){if(!e||e===`transparent`)return[0,0,0,0];let[t,n,r]=rn(e);return[t,n,r,1]}function hi(e,t,n={}){let r=n.plugins?new or(n.plugins):cr(),a=t,o=Yr(t,r),s=c(e,n.contextAttributes),u=s.gl,f=gr(),p=e=>{n.onError?.(e),f.emit(`error`,e)},m={compiles:0,frames:0},h=!1,g=0,_=mi(t.render?.background),v=!1,y=!1,b=0,x=new l(u),S=null,C=null,w=null,T=!1,E=new oi(e,{dpr:t.render?.dpr??`auto`,maxDpr:t.render?.maxDpr??si,autoResize:n.autoResize??!0,onResize:()=>{re(),M(),P()}}),D=new ii(e,{target:n.pointerTarget,onActivity:()=>F()},()=>E.aspect),ee=()=>a.render?.maskScale??ci,te=()=>[Math.max(1,Math.round(E.width*ee())),Math.max(1,Math.round(E.height*ee()))];function ne(e){let[t,r]=te(),i=ti.compile(u,x,e,{floatRenderable:s.capabilities.floatRenderable,canvasWidth:E.width,canvasHeight:E.height,maskWidth:t,maskHeight:r,onError:p,requestRender:()=>F()});if(m.compiles++,n.debug){let e=i.sources();console.debug(`[chiaroscuro] mask shader
`+e.mask),console.debug(`[chiaroscuro] effect shader
`+e.effect)}return i}let O;try{O=ne(o)}catch(e){throw D.dispose(),x.dispose(),E.dispose(),s.dispose(),e}function re(){let[e,t]=te();O.resize(E.width,E.height,e,t)}let k={canvas:e,pointer:D.state,pointerTarget:n.pointerTarget===void 0?e:n.pointerTarget,now:()=>N.time,toUv:(e,t)=>D.toUv(e,t),elementCenterUv:e=>D.elementCenterUv(e),resolveUv:e=>{if(`uv`in e)return[e.uv[0],e.uv[1]];if(`clientX`in e)return D.toUv(e.clientX,e.clientY);if(`from`in e)return D.elementCenterUv(e.from);let t=D.state;return t.active?[t.uv[0],t.uv[1]]:[.5,.5]},requestRender:()=>F()};function ie(e,t){for(let n of o.influences){if(n.persistMatch<0||t!==void 0&&n.persistMatch!==t)continue;let r=O.readPersistOn(n.id,e);r!==null&&O.setMatchTarget(n.id,r)}}let ae=e=>{if(!o.influences.some(e=>e.persistMatch>=0))return;let t=e;ie(D.toUv(t.clientX,t.clientY))};k.pointerTarget?.addEventListener(`click`,ae);let A=new Map,j=new Map;function oe(e){return{...k,dataSize:t=>O.dataSize(e,t),aspect:()=>E.aspect}}function se(e){let t=new Set;for(let n of e.influences){t.add(n.id);let e=n.plugin,r=A.get(n.id);r&&r.type===n.type?r.runtime.configure?.(n.config):(r?.runtime.dispose?.(),A.delete(n.id),e.createRuntime&&A.set(n.id,{type:n.type,runtime:e.createRuntime(k,n.config)}))}for(let[e,n]of A)t.has(e)||(n.runtime.dispose?.(),A.delete(e));let n=new Set;for(let t of e.effects){n.add(t.id);let e=t.plugin,r=j.get(t.id);r&&r.type===t.type?r.runtime.configure?.(t.config):(r?.runtime.dispose?.(),j.delete(t.id),e.createRuntime&&j.set(t.id,{type:t.type,runtime:e.createRuntime(oe(t.id),t.config)}))}for(let[e,t]of j)n.has(e)||(t.runtime.dispose?.(),j.delete(e))}se(o);function ce(e){return{time:N.time,dt:e,width:E.width,height:E.height,aspect:E.aspect}}function le(e){let t=[];for(let e of o.influences){let n=A.get(e.id);n&&t.push({prefix:e.prefix,runtime:n.runtime})}O.runInfluenceRuntimes(t,ce(e));let n=[];for(let e of o.effects){let t=j.get(e.id);t&&n.push({id:e.id,prefix:e.prefix,runtime:t.runtime})}O.runEffectRuntimes(n,ce(e))}function ue(){let e=0;for(let t of o.influences){let n=t.config.persist;di(n)&&n.mode!==`toggle`&&(e=Math.max(e,fi(n.halfLife,1)))}let t=0;for(let e of o.effects){let n=e.plugin.settle;t=Math.max(t,fi(typeof n==`function`?n(e.config):n,0))}return Math.max(li,e*ui,t)}function de(){if((a.render?.mode??`on-demand`)===`continuous`||D.state.active||C?.ready&&C.policy===`every-frame`)return!0;let e=ce(0);for(let t of o.influences){let n=t.plugin;if(typeof n.animated==`function`?n.animated(t.config):n.animated)return!0;let r=A.get(t.id);if(r?.runtime.isIdle&&!r.runtime.isIdle(e))return!0}for(let t of o.effects){let n=t.plugin.animated;if(typeof n==`function`?n(t.config):n)return!0;let r=j.get(t.id);if(r?.runtime.isIdle&&!r.runtime.isIdle(e))return!0}return!!O.loadingTextures}function M(){b=Math.max(b,N.time+ue()),v&&!y&&!N.running&&N.start()}let N=new vr((e,t)=>{g=e,P(),m.frames++,f.emit(`frame`,{time:t,dt:e}),de()?b=Math.max(b,t+ue()):t>=b&&(N.stop(),f.emit(`idle`,void 0))},{pauseWhenHidden:n.pauseWhenHidden??!0});function fe(){if(!C||!S||T||!C.needsUpload())return;let e=C.current();if(e)try{S.upload(e),C.markUploaded()}catch(e){T=!0,p(e instanceof i?e:new i(`source-load-failed`,`Failed to upload the source texture`,e))}}function pe(){return!(C?.ready&&S&&S.width>0&&!T)||!S?{scale:[1,1],offset:[0,0]}:ur(a.source.fit??`cover`,E.width,E.height,S.width,S.height,a.source.position)}function P(){if(h||s.lost)return;let e=g;g=0,fe(),D.frame(e),le(e);let{width:t,height:n}=E,r=!!C?.ready&&!!S&&S.width>0&&!T,i=r&&S?ur(a.source.fit??`cover`,t,n,S.width,S.height,a.source.position):null;O.render({time:N.time,dt:e,width:t,height:n,aspect:E.aspect,source:r?S:null,fit:i,background:_,pointer:[D.state.uv[0],D.state.uv[1]],pointerActive:D.state.active})}function F(){M(),N.running||P()}function me(){w?.(),w=null,C?.dispose(),C=null,S?.dispose(),S=null}function he(e,t){return new d(u,{srgb:!0,mipmaps:e.mipmaps??t===`image`})}function I(e){me(),T=!1;let t=hr(e);return C=t,S=he(e,t.kind),new Promise((e,n)=>{let r=()=>{f.emit(`sourceload`,{width:t.width,height:t.height}),F(),e()};w=t.onChange(e=>{e.error&&(p(e.error),n(e.error)),e.ready&&r()}),t.ready&&r()})}I(t.source).catch(()=>{});let L=null;(n.pauseWhenOffscreen??!0)&&typeof IntersectionObserver<`u`&&(L=new IntersectionObserver(e=>{y=!e.some(e=>e.isIntersecting),y?N.stop():M()}),L.observe(e));let ge=s.onLost(()=>{N.stop(),f.emit(`contextlost`,void 0)}),_e=s.onRestored(()=>{try{x=new l(u),O=ne(o),C&&(S=he(a.source,C.kind),C.markDirty()),f.emit(`contextrestored`,void 0),F()}catch(e){p(e instanceof i?e:new i(`context-lost`,`Failed to rebuild after context restore`,e))}});function ve(){return h?`disposed`:s.lost?`lost`:N.suspended||y&&v?`paused`:N.running?`running`:`idle`}function ye(e){let t=Yr(e,r);if(t.structuralKey!==O.structuralKey){let e;try{e=ne(t)}catch(e){p(e instanceof i?e:new i(`shader-compile`,String(e),e));return}O.dispose(),O=e}else O.upload(t);let n=a;a=e,o=t,se(t),_=mi(e.render?.background),pi(n.source,e.source)||I(e.source).catch(()=>{}),(E.setDpr(e.render?.dpr??`auto`,e.render?.maxDpr??si)||(n.render?.maskScale??ci)!==ee())&&re(),F()}let be={canvas:e,get status(){return ve()},capabilities:s.capabilities,stats:m,getConfig:()=>a,setConfig(e){if(h)throw new i(`disposed`,`engine is disposed`);ye(e)},setParams(e,t){if(h)return;let n=n=>n.map((n,r)=>(n.id??`${n.type}#${r}`)===e?{...n,...t}:n);ye({...a,influences:n(a.influences),effects:n(a.effects)})},setSource(e){return a={...a,source:e},I(e)},trigger(e,t){let n=A.get(e)??j.get(e);if(!n?.runtime.trigger){p(new i(`unknown-plugin`,`trigger("${e}"): no triggerable influence with that id`));return}let r=o.influences.find(t=>t.id===e);r&&ie(k.resolveUv(t??{}),r.maskChannel),n.runtime.trigger(t??{}),F()},setValue(e,t){(A.get(e)??j.get(e))?.runtime.setValue?.(t),F()},setData(e,t,n,r,i){if(h)return!1;let a=O.writeData(e,t,n,r,i);return a&&F(),a},sourceToUv(e){let t=pe();return[(e[0]-t.offset[0])/t.scale[0],(e[1]-t.offset[1])/t.scale[1]]},uvToSource(e){let t=pe();return[e[0]*t.scale[0]+t.offset[0],e[1]*t.scale[1]+t.offset[1]]},setPointer(e,t){D.setPointer(e,t)},start(){h||(v=!0,M())},stop(){v=!1,N.stop()},render(){P()},resize(){E.measure(),re(),F()},markSourceDirty(){C?.markDirty(),F()},readPixels(e,t,n,r){P();let i=new Uint8Array(n*r*4);return u.readPixels(e,E.height-t-r,n,r,u.RGBA,u.UNSIGNED_BYTE,i),i},on:(e,t)=>f.on(e,t),getGeneratedShaders:()=>O.sources(),dispose(){if(!h){h=!0,v=!1,N.dispose(),E.dispose(),D.dispose(),k.pointerTarget?.removeEventListener(`click`,ae),L?.disconnect(),ge(),_e();for(let e of A.values())e.runtime.dispose?.();A.clear();for(let e of j.values())e.runtime.dispose?.();j.clear(),me(),O.dispose(),x.dispose(),f.clear(),s.dispose()}}};return be.start(),be}export{hi as createEngine};