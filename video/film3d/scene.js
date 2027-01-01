// Film look: one 3D scene that can be drawn at 13 levels (0 = plain, 1-12 = one more "word" each time).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

const LEN = 420, SPEED = 17; // metres of street, metres per second. The film drives SPEED x seconds: keep LEN at least 130 longer, or the town ends in the picture
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ---------- textures, all made from noise (word 1), tiling ----------
function noise(n, cells, oct) { // tiling value noise, 0..1
  const out = new Float32Array(n * n); let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++, cells *= 2, amp *= 0.5) {
    const g = Float32Array.from({ length: cells * cells }, rnd); tot += amp;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x / n * cells, v = y / n * cells, i = u | 0, j = v | 0; let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
      const G = (p, q) => g[(q % cells) * cells + (p % cells)];
      out[y * n + x] += amp * ((G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b);
    }
  }
  return out.map((v) => v / tot);
}
function tex(n, px, srgb) { // px(i) -> [r,g,b] 0..255
  const d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { const c = px(i); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
const normalFrom = (n, h, k) => tex(n, (i) => {
  const x = i % n, y = (i / n) | 0, H = (a, b) => h[((b + n) % n) * n + ((a + n) % n)];
  const v = new THREE.Vector3((H(x - 1, y) - H(x + 1, y)) * k, (H(x, y - 1) - H(x, y + 1)) * k, 1).normalize();
  return [v.x * 127 + 128, v.y * 127 + 128, v.z * 127 + 128];
});
const N = 512, grit = noise(N, 64, 3), big = noise(N, 4, 4), mid = noise(N, 12, 4);
const wet = big.map((v) => clamp((v - 0.47) * 9)); // 1 = puddle
const roadH = grit.map((g, i) => (g * 0.5 + mid[i] * 0.5) * (1 - wet[i]));
const roadCol = tex(N, (i) => { const v = 70 + grit[i] * 46 + mid[i] * 40 - wet[i] * 46; return [v, v, v * 1.04]; }, true);
const roadNor = normalFrom(N, roadH, 5), roadRgh = tex(N, (i) => [0, 255 * (0.9 - wet[i] * 0.84), 0]), wetMap = tex(N, (i) => [wet[i] * 255, 0, 0]);
const brick = new Float32Array(N * N).map((_, i) => { const x = i % N, y = (i / N) | 0, r = (y / 32) | 0, bx = (x + (r % 2) * 32) % 64; return (y % 32 < 4 || bx < 4) ? 0 : 0.75 + grit[i] * 0.25; });
const brickCol = tex(N, (i) => { const k = brick[i] ? 0.72 + mid[i] * 0.5 : 0.95; return brick[i] ? [225 * k, 215 * k, 210 * k] : [165, 158, 150]; }, true);
const brickNor = normalFrom(N, brick, 2.2), brickRgh = tex(N, (i) => [0, 255 * (brick[i] ? 0.62 + mid[i] * 0.35 : 0.97), 0]);
function canvas(w, h, f, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const dirt = canvas(256, 256, (g) => { const im = g.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const y = (i / 256) | 0, n = mid[((y * 2) * N) + (i % 256) * 2], k = clamp((n - 0.72 + (y / 256) * 0.45) * 7); im.data.set([86, 74, 66, k * 235], i * 4); } g.putImageData(im, 0, 0); });

// ---------- world ----------
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 400);
const mats = []; // every material with its plain and its full version
function M(color, full = {}, plain = {}) { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85 }); m.userData = { color: new THREE.Color(color), full, plain: new THREE.Color(plain.color ?? color) }; mats.push(m); return m; }
const add = (geo, mat, x, y, z, p = scene, sh = true) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = sh; p.add(o); return o; };
const rep = (t, x, y) => { const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };

const R = [3, LEN / 4]; // repeats of the road texture
const roadM = M('#FFFFFF', { map: rep(roadCol, ...R), normalMap: rep(roadNor, ...R), roughnessMap: rep(roadRgh, ...R), ns: 1.1 }, { color: '#8D9499' });
const road = add(new THREE.PlaneGeometry(9, LEN), roadM, 0, 0, -LEN / 2 + 20); road.rotation.x = -Math.PI / 2;
const paveM = M('#A59C93', { map: rep(roadCol, 1, LEN / 3), normalMap: rep(roadNor, 1, LEN / 3), ns: 0.6 }, { color: '#C9CDD0' });
for (const s of [-1, 1]) add(new THREE.BoxGeometry(3.2, 0.22, LEN), paveM, s * 6.1, 0.11, -LEN / 2 + 20);
const lineM = M('#E9E2CF'); for (let z = 15; z > -LEN + 20; z -= 6) add(new THREE.BoxGeometry(0.16, 0.012, 2.6), lineM, 0, 0.006, z, scene, false);

const walls = ['#B8614A', '#C98F5A', '#7E8C97', '#A8574F', '#CDB083', '#6E8B86'], glows = [], awn = [], lamps = [];
const winLit = M('#FFC978', { emissive: '#FF9A3C', ei: 0.62 }, { color: '#9FC4DC' }), winDark = M('#26303F', { rough: 0.08 }, { color: '#7FA8C6' }); const trim = M('#E4DACA');
const shopT = canvas(256, 128, (g) => { const b = g.createLinearGradient(0, 0, 0, 128); b.addColorStop(0, '#FFE0A0'); b.addColorStop(1, '#B8672E'); g.fillStyle = b; g.fillRect(0, 0, 256, 128); g.fillStyle = '#6B3A22'; for (const y of [52, 88]) { g.fillRect(0, y, 256, 4); for (let x = 6; x < 250; x += 9 + rnd() * 12) { g.globalAlpha = 0.5 + rnd() * 0.5; const h = 10 + rnd() * 16; g.fillRect(x, y - h, 5 + rnd() * 7, h); } g.globalAlpha = 1; } g.fillStyle = '#3A2A28'; for (const x of [0, 84, 168, 250]) g.fillRect(x, 0, 6, 128); });
const shop = M('#FFFFFF', { emissive: '#FFFFFF', ei: 0.75 }, { color: '#9FC4DC' }); shop.map = shop.emissiveMap = shopT;
for (const s of [-1, 1]) { let z = 18; while (z > -LEN + 25) {
  const w = 7 + rnd() * 4, h = 7.5 + rnd() * 6, col = walls[(rnd() * walls.length) | 0], zc = z - w / 2;
  const wm = M(col, { map: rep(brickCol, 3, h / 2.4), normalMap: rep(brickNor, 3, h / 2.4), roughnessMap: rep(brickRgh, 3, h / 2.4), ns: 0.9 });
  add(new THREE.BoxGeometry(5, h, w - 0.1), wm, s * 10.2, h / 2, zc); add(new THREE.BoxGeometry(5.5, 0.35, w), trim, s * 10.2, h, zc);
  for (let y = 4.4; y < h - 1.2; y += 2.6) for (let k = -1; k <= 1; k++) { const lit = rnd() < 0.5; add(new THREE.BoxGeometry(0.1, 1.5, 1.1), lit ? winLit : winDark, s * 7.68, y, zc + k * w * 0.29, scene, false); add(new THREE.BoxGeometry(0.26, 0.14, 1.4), trim, s * 7.62, y - 0.84, zc + k * w * 0.29); }
  add(new THREE.BoxGeometry(0.1, 2.1, w * 0.74), shop, s * 7.68, 1.5, zc, scene, false);
  const am = M(['#D8433B', '#2F8F83', '#E0A23A'][(rnd() * 3) | 0], { sss: true }); const a = add(new THREE.BoxGeometry(1.7, 0.07, w * 0.8), am, s * 6.9, 3.0, zc); a.rotation.z = s * 0.3; awn.push(am);
  z -= w;
} }
const pole = M('#2B2F36'), bulb = M('#FFE3A8', { emissive: '#FFC766', ei: 5 }, { color: '#F4EBD2' });
for (let z = 4, i = 0; z > -LEN + 30; z -= 15, i++) { const s = i % 2 ? 1 : -1; add(new THREE.CylinderGeometry(0.07, 0.1, 5.4, 8), pole, s * 4.9, 2.7, z); add(new THREE.BoxGeometry(1.3, 0.08, 0.1), pole, s * 4.3, 5.4, z); add(new THREE.SphereGeometry(0.24, 16, 12), bulb, s * 3.75, 5.25, z, scene, false); lamps.push([s * 3.75, 5.25, z]); }
const trunk = M('#5B4334'), leafM = [M('#4E6B3A', {}, { color: '#3FA060' }), M('#8A6A2C', {}, { color: '#58B36F' })];
for (let z = -4; z > -LEN + 30; z -= 15) { const s = ((z / 15) | 0) % 2 ? 1 : -1; add(new THREE.CylinderGeometry(0.1, 0.16, 2.6, 7), trunk, s * 5.3, 1.3, z); for (let k = 0; k < 9; k++) add(new THREE.IcosahedronGeometry(0.55 + rnd() * 0.4, 1), leafM[k % 2], s * 5.3 + (rnd() - 0.5) * 1.5, 3.1 + rnd() * 1.5, z + (rnd() - 0.5) * 1.5); }

// the van (ours: a round little pizza van), origin on the ground between the wheels
const van = new THREE.Group(); scene.add(van);
const paint = M('#F2B01E', { rough: 0.22, metal: 0.05 }, { color: '#F7C02A' }), dark = M('#16181D', { rough: 0.5 }), rub = M('#121316', { rough: 0.95 }), glass = M('#141B26', { rough: 0.04, metal: 0.3 }, { color: '#39424D' }), chrome = M('#C9CED4', { rough: 0.15, metal: 1 }, { color: '#C9CED4' }), cream = M('#F6EAD0', { rough: 0.4 });
add(new RoundedBoxGeometry(2.0, 1.55, 3.9, 5, 0.28), paint, 0, 1.28, 0, van); add(new RoundedBoxGeometry(1.86, 0.34, 3.3, 4, 0.16), cream, 0, 2.06, -0.05, van);
add(new RoundedBoxGeometry(2.1, 0.26, 4.1, 4, 0.1), dark, 0, 0.52, 0, van); add(new RoundedBoxGeometry(1.5, 0.56, 0.06, 3, 0.03), glass, 0, 1.62, 1.945, van);
add(new THREE.BoxGeometry(0.02, 1.25, 0.03), dark, 0, 1.25, 1.955, van, false); add(new RoundedBoxGeometry(1.9, 0.16, 0.14, 3, 0.05), chrome, 0, 0.66, 2.02, van);
const tail = M('#D21F26', { emissive: '#FF2A1E', ei: 2.2 }, { color: '#E8323A' }); for (const s of [-1, 1]) { add(new RoundedBoxGeometry(0.17, 0.42, 0.07, 3, 0.03), tail, s * 0.82, 1.05, 1.95, van, false); add(new RoundedBoxGeometry(0.14, 0.24, 0.3, 3, 0.05), dark, s * 1.13, 1.55, -1.2, van);
  for (const z of [-1.25, 1.25]) { const w = add(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 24), rub, s * 0.88, 0.4, z, van); w.rotation.z = Math.PI / 2; } }
const plate = canvas(512, 128, (g) => { g.fillStyle = '#FFF6E0'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#C9281F'; g.font = '900 104px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PIZZA', 256, 70); });
const plateM = M('#FFFFFF', { rough: 0.5 }); plateM.map = plate; add(new THREE.PlaneGeometry(1.1, 0.27), plateM, 0, 1.08, 1.965, van, false);
const sign = M('#FFFFFF', { emissive: '#FFFFFF', ei: 0.5 }); sign.map = sign.emissiveMap = plate; add(new RoundedBoxGeometry(1.24, 0.5, 0.36, 3, 0.1), cream, 0, 2.52, 0.9, van); add(new THREE.PlaneGeometry(1.1, 0.34), sign, 0, 2.52, 1.085, van, false);
const dirtM = new THREE.MeshStandardMaterial({ map: dirt, transparent: true, roughness: 1, depthWrite: false }); const dirtO = add(new THREE.PlaneGeometry(1.78, 1.3), dirtM, 0, 1.22, 1.962, van, false); dirtO.renderOrder = 2; dirtO.castShadow = false;

// ---------- light ----------
const hemi = new THREE.HemisphereLight('#FFFFFF', '#B9C4CC', 2.6), flat = new THREE.DirectionalLight('#FFFFFF', 1.2); flat.position.set(3, 10, 6); scene.add(hemi, flat);
const sun = new THREE.DirectionalLight('#FFA45C', 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.blurSamples = 16; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05;
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 120 }); scene.add(sun, sun.target);
const spots = [-0.7, 0.7].map((x) => { const l = new THREE.SpotLight('#FFE2B0', 260, 45, 0.42, 0.7, 1.7); l.position.set(x, 0.9, -2); l.target.position.set(x * 1.6, 0, -18); van.add(l, l.target); return l; });
const pl = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight('#FFC06A', 46, 17, 1.7); scene.add(l); return l; });
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { k: { value: 1 } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(1.25,.50,.24),vec3(.42,.30,.50),smoothstep(0.,.28,y));c=mix(c,vec3(.07,.11,.27),smoothstep(.2,.75,y));
  float az=max(0.,dot(normalize(v.xz+1e-4),normalize(vec2(.32,-1.))));c+=vec3(1.5,.72,.26)*pow(az,10.)*exp(-y*6.);vec2 p=v.xz/(y+.16)*1.3;float cl=n(p)*.55+n(p*2.3)*.3+n(p*5.)*.15;c=mix(c,mix(vec3(1.15,.45,.30),vec3(.20,.17,.32),smoothstep(0.,.6,y)),smoothstep(.48,.78,cl)*.75);gl_FragColor=vec4(c,1.);}` });
const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 20), skyMat); scene.add(sky);

// contact shade (word 4): dark soft strips where things meet the ground
const aoT = canvas(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, 'rgba(0,0,0,.95)'); r.addColorStop(0.55, 'rgba(0,0,0,.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const aoE = canvas(64, 8, (g) => { const r = g.createLinearGradient(0, 0, 64, 0); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.75)'); g.fillStyle = r; g.fillRect(0, 0, 64, 8); });
const aoG = new THREE.Group(); scene.add(aoG); const aoMat = (t) => new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: 0, polygonOffset: true, polygonOffsetFactor: -2 });
const vAO = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 5.6), aoMat(aoT)); vAO.rotation.x = -Math.PI / 2; vAO.position.y = 0.03; van.add(vAO);
for (const s of [-1, 1]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(1.5, LEN), aoMat(aoE)); g.rotation.x = -Math.PI / 2; if (s < 0) g.rotation.z = Math.PI; g.position.set(s * 6.96, 0.235, -LEN / 2 + 20); aoG.add(g);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, LEN), aoMat(aoE)); w.rotation.set(Math.PI / 2, s * -Math.PI / 2, 0); w.position.set(s * 7.66, 0.9, -LEN / 2 + 20); // wall foot
  const c = new THREE.Mesh(new THREE.PlaneGeometry(0.7, LEN), aoMat(aoE)); c.rotation.x = -Math.PI / 2; if (s < 0) c.rotation.z = Math.PI; c.position.set(s * 4.16, 0.02, -LEN / 2 + 20); aoG.add(c); }

// planar reflection (word 7): a second picture from under the road, shown only where the puddle map is white
const mirror = new Reflector(new THREE.PlaneGeometry(9, LEN), { textureWidth: 540, textureHeight: 960, clipBias: 0.003, shader: { name: 'Puddle', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, mask: { value: wetMap }, nor: { value: roadNor }, rp: { value: new THREE.Vector2(...R) } },
  vertexShader: 'uniform mat4 textureMatrix;varying vec4 u;varying vec2 q;varying vec3 w;void main(){q=uv;u=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: `uniform sampler2D tDiffuse,mask,nor;uniform vec2 rp;varying vec4 u;varying vec2 q;varying vec3 w;void main(){float m=texture2D(mask,q*rp).r;if(m<.02)discard;vec2 n=texture2D(nor,q*rp*3.).xy-.5;vec2 p=u.xy/u.w+n*.014;
  vec3 c=(texture2D(tDiffuse,p).rgb*2.+texture2D(tDiffuse,p+vec2(0,.004)).rgb+texture2D(tDiffuse,p-vec2(0,.004)).rgb)/4.;vec3 v=normalize(cameraPosition-w);float f=.34+.66*pow(1.-max(v.y,0.),2.6);gl_FragColor=vec4(c,m*f);}` } });
mirror.material.transparent = true; mirror.material.depthWrite = false; mirror.rotation.x = -Math.PI / 2; mirror.position.set(0, 0.012, -LEN / 2 + 20); scene.add(mirror);

// beams (word 10)
const beamM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color('#FFD79A') }, k: { value: 0.2 } }, vertexShader: 'varying float a;varying vec3 n,v;void main(){a=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;uniform float k;varying float a;varying vec3 n,v;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,k*pow(a,1.7)*pow(e,1.4));}' });
const beams = new THREE.Group(); van.add(beams); for (const x of [-0.7, 0.7]) { const g = new THREE.ConeGeometry(3.1, 17, 40, 1, true); const b = new THREE.Mesh(g, beamM); b.position.set(x * 1.35, 0.75, -2 - 8.5); b.rotation.x = Math.PI / 2; beams.add(b); }
const lampBeam = beamM.clone(); lampBeam.uniforms = { c: { value: new THREE.Color('#FFC877') }, k: { value: 0.2 } }; const lb = new THREE.Group(); scene.add(lb); for (const [x, y, z] of lamps) { const b = new THREE.Mesh(new THREE.ConeGeometry(2.1, 5.1, 32, 1, true), lampBeam); b.position.set(x, y - 2.55, z); lb.add(b); }

// particles (word 9): spray from the back wheels + rain
const dot = canvas(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.4, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const NP = 900, sp = Array.from({ length: NP }, () => ({ s: rnd() < 0.5 ? -1 : 1, o: rnd(), vx: rnd(), vy: 0.35 + rnd(), vz: rnd(), r: rnd() })); const sprayG = new THREE.BufferGeometry(); sprayG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
const spray = new THREE.Points(sprayG, new THREE.PointsMaterial({ map: dot, size: 0.085, transparent: true, depthWrite: false, opacity: 0.75, color: '#FFE2C4' })); spray.frustumCulled = false; van.add(spray);
const NM = 120, mistG = new THREE.BufferGeometry(); mistG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NM * 3), 3)); const mist = new THREE.Points(mistG, new THREE.PointsMaterial({ map: dot, size: 1.0, transparent: true, depthWrite: false, opacity: 0.055, color: '#FFDCC0' })); mist.frustumCulled = false; van.add(mist);
const NR = 700, rr = Array.from({ length: NR }, () => [rnd() * 16 - 8, rnd() * 11, rnd() * 34, 0.25 + rnd() * 0.3]); const rainG = new THREE.BufferGeometry(); rainG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NR * 6), 3)); const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: '#FFE0C8', transparent: true, opacity: 0.2 })); rain.frustumCulled = false; scene.add(rain);
const balls = new THREE.Group(); van.add(balls); const ballM = M('#DDE6EA'); for (let i = 0; i < 26; i++) add(new THREE.SphereGeometry(0.07 + rnd() * 0.1, 12, 10), ballM, 0, 0, 0, balls, false); // the plain version's "water"

// ---------- renderer ----------
const W = +(new URLSearchParams(location.search).get('w') || 540), H = W * 16 / 9;
const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); gl.setSize(W, H); document.body.append(gl.domElement); gl.toneMapping = THREE.NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.VSMShadowMap;
const envRT = (() => { const s = new THREE.Scene(); s.add(new THREE.Mesh(sky.geometry, skyMat)); return new THREE.PMREMGenerator(gl).fromScene(s, 0, 0.1, 500).texture; })();
const rt = (o = {}) => new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, ...o });
const raw = rt({ samples: 4 }), A = [rt(), rt()], B = [rt(), rt()], distRT = rt(), bloom = rt({ generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
const quad = (fs, u) => { const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + fs }); const s = new THREE.Scene(); const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); return (o, target) => { for (const k in o) m.uniforms[k].value = o[k]; gl.setRenderTarget(target); gl.render(s, cam); }; };
const acc = quad('uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),texture2D(b,u),k);}', { a: { value: null }, b: { value: null }, k: { value: 1 } });
const bright = quad('uniform sampler2D a;void main(){vec3 c=texture2D(a,u).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.2,l),1.);}', { a: { value: null } });
// last step: tone curve (all levels), then bloom + colour grade (word 12)
const grade = quad(`uniform sampler2D a,bl;uniform float g,t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(a,u).rgb;if(g>.5){vec3 b=textureLod(bl,u,3.).rgb*.16+textureLod(bl,u,4.5).rgb*.17+textureLod(bl,u,6.).rgb*.18;c=c*.92+b;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12);c=mix(c*vec3(.66,.90,1.42)+vec3(0.,.006,.022),c*vec3(1.05,.99,.93),smoothstep(.05,.5,l));c=mix(c,c*c*(3.-2.*c),.35);vec2 q=u-.5;c*=1.-dot(q,q)*.75;}else c=min(c,vec3(1.));
c=pow(max(c,0.),vec3(1./2.2));if(g>.5)c+=(h(u*900.)-.5)*.035;gl_FragColor=vec4(c,1.);}`, { a: { value: null }, bl: { value: null }, g: { value: 0 }, t: { value: 0 } });
const fin = [rt({ type: THREE.UnsignedByteType }), rt({ type: THREE.UnsignedByteType })];
// the swipe: a wave through the real distance, near things change first, sky last, with a white torn edge
const wipe = quad(`uniform sampler2D a,b,d;uniform float r;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float z=texture2D(d,u).r+(n(u*vec2(14.,24.))*.6+n(u*vec2(50.,90.))*.4-.5)*.05;float k=smoothstep(r,r-.012,z);float e=exp(-abs(z-r)*130.);gl_FragColor=vec4(mix(texture2D(a,u).rgb,texture2D(b,u).rgb,k)+e*.75*step(.001,r)*step(r,1.1),1.);}`, { a: { value: null }, b: { value: null }, d: { value: null }, r: { value: 0 } });
const distM = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float z;void main(){vec4 p=modelViewMatrix*vec4(position,1.);z=length(p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float z;void main(){gl_FragColor=vec4(z>200.?1.:log(1.+z*.35)/log(60.)*.95);}' });
const out = quad('uniform sampler2D a;void main(){gl_FragColor=texture2D(a,u);}', { a: { value: null } });

// ---------- one level of the look ----------
let cur = -1;
function level(L) {
  if (L === cur) return; cur = L; const on = (n) => L >= n;
  for (const m of mats) { const f = m.userData.full; m.color.copy(on(1) ? m.userData.color : m.userData.plain); if (f.map) m.map = on(1) ? f.map : null; if (f.normalMap) { m.normalMap = on(2) ? f.normalMap : null; m.normalScale.set(f.ns, f.ns); }
    m.roughnessMap = f.roughnessMap && on(3) ? f.roughnessMap : null; m.roughness = f.roughnessMap && on(3) ? 1 : f.rough != null && on(3) ? f.rough : 0.85; m.metalness = f.metal && on(3) ? f.metal : 0;
    const gl = f.emissive && on(5); m.emissive.set(gl ? f.emissive : f.sss && on(8) ? m.userData.color : 0); m.emissiveIntensity = gl ? f.ei : f.sss && on(8) ? 0.85 : 0; m.envMapIntensity = 1; m.needsUpdate = true; }
  dirtO.visible = on(1); aoG.visible = vAO.visible = on(4);
  const eve = on(5); scene.environment = eve ? envRT : null; scene.environmentIntensity = 0.62; sky.visible = eve; scene.background = eve ? null : new THREE.Color('#A9C9DC').multiplyScalar(1); hemi.intensity = eve ? 0.12 : 2.6; flat.intensity = eve ? 0 : 1.2;
  sun.visible = eve; sun.castShadow = on(6); sun.intensity = on(6) ? 4.2 : 1.1; for (const s of spots) s.visible = eve; for (const p of pl) p.visible = eve;
  mirror.visible = on(7); spray.visible = mist.visible = rain.visible = on(9); balls.visible = !on(9); beams.visible = lb.visible = on(10); scene.fog = eve ? new THREE.FogExp2(on(10) ? '#6E5260' : '#5A5068', on(10) ? 0.011 : 0.005) : null;
}
function pose(t) {
  const d = t * SPEED, z = -d, sway = Math.sin(t * 1.15) * 0.7 - 0.15, yaw = -Math.cos(t * 1.15) * 0.05;
  van.position.set(sway, Math.abs(Math.sin(t * 9)) * 0.018, z); van.rotation.set(Math.sin(t * 7.3) * 0.006, yaw, Math.sin(t * 5.1) * 0.01 - yaw * 0.25);
  cam.position.set(sway * 0.45 + Math.sin(t * 13) * 0.012, 3.0 + Math.sin(t * 11) * 0.016, z + 7.6); cam.lookAt(sway * 0.6, 2.15, z - 7); sky.position.copy(cam.position);
  const sd = new THREE.Vector3(0.62, 0.34, -0.72).normalize(); sun.target.position.set(0, 0, z - 8); sun.position.copy(sun.target.position).addScaledVector(sd, 60);
  const near = lamps.filter((l) => l[2] < z + 9).slice(0, 4); pl.forEach((p, i) => near[i] && p.position.set(near[i][0], near[i][1] - 0.4, near[i][2]));
  const P = sprayG.attributes.position; sp.forEach((q, i) => { const a = (q.o + t * 2.1) % 1, T = a * 0.62; P.setXYZ(i, q.s * (0.88 + (q.vx - 0.4) * 1.9 * T), 0.1 + q.vy * 2.5 * T - 4.9 * T * T * 0.8, 1.6 + (1.5 + q.vz * 5.5) * T); }); P.needsUpdate = true;
  const Q = mistG.attributes.position; for (let i = 0; i < NM; i++) { const q = sp[i], a = (q.o + t * 1.3) % 1; Q.setXYZ(i, q.s * (0.9 + q.vx * 0.8 * a), 0.25 + a * q.vy * 0.6, 1.7 + a * 4.2); } Q.needsUpdate = true;
  const rp = rainG.attributes.position; rr.forEach(([x, y, dz, l], i) => { const yy = ((y - t * 13) % 11 + 11) % 11, zz = cam.position.z - 1.5 - (((dz - t * SPEED) % 34) + 34) % 34; rp.setXYZ(i * 2, x, yy, zz); rp.setXYZ(i * 2 + 1, x, yy + l, zz - l * 0.35); }); rp.needsUpdate = true;
  balls.children.forEach((b, i) => { const q = sp[i], a = (q.o + t * 1.6) % 1, T = a * 0.7; b.position.set(q.s * (0.9 + q.vx * 1.1 * T), 0.12 + q.vy * 3 * T - 4.5 * T * T, 1.7 + q.vz * 4 * T); });
}
function draw(t, L, buf, target) { // one finished picture of one level; word 11 = several moments added together
  level(L); const S = L >= 11 ? 6 : 1; let src = 0;
  for (let i = 0; i < S; i++) { pose(t + (i / S - 0.5) * (L >= 11 ? 1 / 30 * 0.8 : 0)); gl.setRenderTarget(raw); gl.clear(); gl.render(scene, cam); acc({ a: buf[src].texture, b: raw.texture, k: 1 / (i + 1) }, buf[1 - src]); src = 1 - src; }
  bright({ a: buf[src].texture }, bloom); grade({ a: buf[src].texture, bl: bloom.texture, g: L >= 12 ? 1 : 0, t: (t * 30 | 0) * 0.37 }, target);
}
window.frame = (t, from, to, p) => { // p 0..1 = how far the swipe is
  const a = p >= 1 ? to : from; draw(t, a, A, fin[0]);
  if (p > 0 && p < 1) { draw(t, to, B, fin[1]); const hide = [sky, beams, lb, spray, mist, rain, mirror, vAO, aoG, balls].map((o) => [o, o.visible]); hide.forEach(([o]) => (o.visible = false)); const bg = scene.background; scene.background = new THREE.Color(1, 1, 1); scene.overrideMaterial = distM; gl.setRenderTarget(distRT); gl.clear(); gl.render(scene, cam); scene.overrideMaterial = null; scene.background = bg; hide.forEach(([o, v]) => (o.visible = v));
    wipe({ a: fin[0].texture, b: fin[1].texture, d: distRT.texture, r: p * 1.25 }, null); } else out({ a: fin[0].texture }, null);
  return gl.domElement.toDataURL('image/jpeg', 0.95);
};
window.ready = true;
