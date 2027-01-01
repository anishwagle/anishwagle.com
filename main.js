import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const root = document.documentElement;
const motion = root.classList.contains('motion') && window.gsap && window.ScrollTrigger;
const canvas = document.getElementById('pass');
const small = () => innerWidth < 761;


/* ------------------------------------------------------------ the pass */
const FLAG = { blue: '#3a5fa8', white: '#ecebe4', red: '#b0463d', green: '#367556', yellow: '#dcb24a' };
const ORDER = ['blue', 'white', 'red', 'green', 'yellow'];
// near flags sit on the right, so the titles read left to right along the string
const TITLES = { 6: 'Engineer', 5: 'Entrepreneur', 4: 'Creator', 3: 'Philosopher' };
const ORDERED = ['Engineer', 'Entrepreneur', 'Creator', 'Philosopher'];
const W = .92, H = 1.1, GAP = .025;

function rand(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

// woodblock print on cotton: a carved frame, rows of printed marks, one word for the titled flags
function flagTexture(color, word, seed) {
  const w = 512, h = 672, r = rand(seed + 7);
  const cv = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const ink = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = cv.getContext('2d'), k = ink.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  k.fillStyle = k.strokeStyle = '#141414';
  k.lineWidth = 9; k.strokeRect(28, 40, w - 56, h - 74);
  k.lineWidth = 3; k.strokeRect(44, 56, w - 88, h - 106);
  const rows = (y0, y1) => { for (let y = y0; y < y1; y += 34) { for (let x = 64; x < w - 64;) { const l = 10 + r() * 44; k.fillRect(x, y, Math.min(l, w - 64 - x), 6 + r() * 3); x += l + 7 + r() * 12; } } };
  if (word) {
    let size = 190; const t = word.toUpperCase();
    do { k.font = `400 ${size}px "League Gothic"`; size -= 4; } while (k.measureText(t).width > w - 120);
    k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(t, w / 2, h * .47);
    rows(92, 200); rows(h * .47 + size * .55, h - 80);
  } else {
    rows(92, h - 80);
  }
  k.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 3200; i++) k.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2.5);
  g.globalAlpha = .72; g.drawImage(ink, 0, 0);
  // sun-faded cotton: uneven bleaching across the sheet
  for (let i = 0; i < 6; i++) { const gr = g.createRadialGradient(r() * w, r() * h, 0, r() * w, r() * h, 120 + r() * 220); gr.addColorStop(0, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.globalAlpha = .2; g.fillStyle = '#000'; g.fillRect(0, 0, w, 24);
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 4;
  return tex;
}

const flagVert = `
uniform float uT, uWind, uRel, uPhase, uH, uLen, uTouch, uKick;
uniform vec2 uTP;
varying vec2 vUv; varying vec3 vPos; varying float vF;
void main(){
  vUv = uv; vec3 p = position;
  float f = clamp(-p.y / uH, 0., 1.);               // 0 at the sewn top edge, 1 at the free edge
  // a finger run across the cloth dents it where it passed, harder the faster it moved
  float d = distance(position.xy, uTP);
  float stroke = uTouch * exp(-d * 2.2) * (.15 + .85 * f) * .3;
  float t = uT + uPhase;
  // the whole cloth swings out from its hem like a pendulum, then ripples
  float swing = .28 * uWind + .18 * sin(t * .7) * (.4 + uWind) + .9 * uRel + uKick; // uKick: the swing a touch left behind
  float ang = swing * f;
  p.z += sin(ang) * -p.y * .9;
  p.y += (1. - cos(ang)) * -p.y * .6;
  float ripple = sin(p.x * 3.1 - t * 1.25 + f * 2.2) * .6 + sin(p.x * 5.7 + f * 4. - t * 1.9) * .25;
  p.z += ripple * (.035 + .09 * uWind + .2 * uRel) * f * f;
  p.x += sin(t * .55 + f * 2.5) * .025 * f;            // slack makes the free edge wander sideways
  p.z += stroke;
  p.y *= uLen;                                         // some flags are shorter, worn down by wind
  vF = f;
  vec4 wp = modelMatrix * vec4(p, 1.); vPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const flagFrag = `
precision highp float;
uniform sampler2D uMap; uniform float uPhase; varying vec2 vUv; varying vec3 vPos; varying float vF;
float h(float n){ return fract(sin(n) * 4375.5453); }
void main(){
  // ragged bottom: threads hang loose at different lengths
  float fx = floor(vUv.x * 140.);
  float fray = .01 + .05 * h(fx + uPhase * 13.) * h(floor(vUv.x * 23.) + uPhase);
  if (vUv.y < fray) discard;
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 L = normalize(vec3(-.5, .65, .55));
  float d = dot(n, L);
  vec3 tex = texture2D(uMap, vUv).rgb;
  float weave = .96 + .04 * sin(vUv.x * 820.) * sin(vUv.y * 1040.);
  vec3 lit = tex * (.62 + .48 * abs(d)) * weave;
  // thin cotton lets the sky light through
  lit += tex * .28 * (1. - abs(d)) + vec3(.03, .05, .09);
  if (!gl_FrontFacing) lit *= .9;
  gl_FragColor = vec4(lit, .93 - .08 * vF);
}`;

let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch {}

if (renderer) build();
else if (motion) choreograph(() => {}, null);

async function build() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);

  await Promise.race([document.fonts.load('400 100px "League Gothic"'), new Promise(r => setTimeout(r, 2500))]);

  // the string: near and low on the right, climbing away behind the peak on the left
  // the string runs well past both edges of any screen; the original span (A0 to B0) keeps the title flags where they were
  const A0 = new THREE.Vector3(5.6, -.55, 2.4), B0 = new THREE.Vector3(-8, 2.3, -6), dir = new THREE.Vector3().subVectors(B0, A0).normalize();
  const PRE = 7, A = A0.clone().addScaledVector(dir, -PRE), B = B0.clone().addScaledVector(dir, 12), SAG = 1.5;
  const along = new THREE.Vector3().subVectors(B, A); const len = along.length();
  const at = s => new THREE.Vector3().lerpVectors(A, B, s).add(new THREE.Vector3(0, -SAG * 4 * s * (1 - s), 0));
  const string = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => at(i / 39))), 160, .012, 5),
    new THREE.MeshBasicMaterial({ color: 0xf2efe8 }));
  scene.add(string);

  const yaw = Math.atan2(along.z, -along.x); // face the camera, text reading left to right
  const flags = [];
  const step = W + GAP, first = -Math.floor((PRE - .3) / step), count = Math.floor((len - PRE - .6) / step);
  for (let i = first; i < count; i++) {
    const s = (PRE + .3 + i * step + W / 2) / len;
    const p = at(s), p2 = at(s - .01);
    const geo = new THREE.PlaneGeometry(W, H, 28, 30); geo.translate(0, -H / 2, 0);
    const mat = new THREE.ShaderMaterial({
      vertexShader: flagVert, fragmentShader: flagFrag, side: THREE.DoubleSide, transparent: true,
      uniforms: { uT: { value: 0 }, uWind: { value: .5 }, uRel: { value: 0 }, uPhase: { value: i * .9 }, uH: { value: H }, uTouch: { value: 0 }, uKick: { value: 0 }, uTP: { value: new THREE.Vector2() }, uLen: { value: TITLES[i] ? 1 : .86 + (Math.abs(i * 37) % 11) / 75 }, uMap: { value: flagTexture(FLAG[ORDER[((i % 5) + 5) % 5]], TITLES[i], i + 40) } }
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(p);
    m.rotation.set(0, yaw, Math.atan2(p2.y - p.y, Math.hypot(p2.x - p.x, p2.z - p.z)), 'YXZ');
    m.userData = { base: p.clone(), rot: m.rotation.clone(), rel: 0, title: TITLES[i] ? ORDERED.indexOf(TITLES[i]) : -1 };
    scene.add(m); flags.push(m);
  }

  const view = { p: 0 };
  // the string never follows the mouse; a pointer passing over a flag ripples that cloth, like a finger run across it
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), last = { x: 0, y: 0, t: 0 };
  addEventListener('pointermove', e => {
    const now = performance.now(), dt = Math.max(8, now - last.t);
    const speed = last.t ? Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt : 0; // px per ms
    last.x = e.clientX; last.y = e.clientY; last.t = now;
    if (covered() || speed < .05) return;
    ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(flags, false)[0];
    if (!hit || !hit.uv) return;
    const m = hit.object, u = m.material.uniforms, push = Math.min(1, speed / 2.5); // a hard swipe is ~2.5px/ms
    u.uTouch.value = Math.max(u.uTouch.value, push);
    u.uTP.value.set((hit.uv.x - .5) * W, -(1 - hit.uv.y) * H);
    m.userData.kv = Math.max(m.userData.kv || 0, push * 2.6); // shove the cloth back on its hem, as hard as the stroke was fast
  }, { passive: true });

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = small() ? 58 : 38; camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  const covered = () => document.querySelector('.dee').getBoundingClientRect().top <= 0;
  const clock = new THREE.Clock();
  function frame(velocity = 0) {
    if (covered()) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    const wind = .42 + .18 * Math.sin(t * .23) + .08 * Math.sin(t * .61); // scrolling never speeds the wind
    const q = view.p, mob = small();
    camera.position.set((mob ? .5 : 0) + q * (mob ? .2 : .8) , .25 - q * (mob ? 1.3 : .35), (mob ? 10.5 : 9) - q * (mob ? .4 : .8));
    camera.lookAt((mob ? .6 : -.2) + q * .6, .3 - q * (mob ? 1.2 : .2), 0);
    for (const m of flags) {
      const u = m.material.uniforms, r = m.userData.rel, b = m.userData.base, o = m.userData.rot;
      m.userData.clock = (m.userData.clock || 0) + dt * (.5 + wind * .35 + r * .8);
      u.uT.value = m.userData.clock; u.uWind.value = wind; u.uRel.value = r;
      u.uTouch.value *= Math.pow(.08, dt);
      // damped pendulum: the shove swings the cloth past rest a few times, then it settles
      const d = m.userData; d.k = d.k || 0; d.kv = d.kv || 0;
      d.kv += (-14 * d.k - 2.4 * d.kv) * dt; d.k += d.kv * dt; u.uKick.value = d.k;
      m.position.set(b.x + r * 1.5 + r * r * 7, b.y + r * 2.6 + r * r * 1.8, b.z - r * 3.5);
      m.rotation.set(o.x + r * 1.3, o.y + r * 2.2, o.z - r * 1.9, 'YXZ');
      m.visible = r < .999;
    }
    renderer.render(scene, camera);
  }

  if (!motion) { frame(); addEventListener('resize', () => frame()); return; }

  choreograph(frame, p => { view.p = p; });
}

/* ------------------------------------------------------------ scroll choreography */
function choreograph(frame, onTitles) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = window.lenis = new Lenis({ lerp: .1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => { lenis.raf(t * 1000); frame(lenis.velocity); });
  gsap.ticker.lagSmoothing(0);
  const $$ = s => [...document.querySelectorAll(s)];

  // arrival: the name rises, the portrait swings onto its cord
  gsap.from('.hero h1 span', { yPercent: 100, opacity: 0, duration: 1.4, stagger: .12, ease: 'expo.out', delay: .15 });
  gsap.from('.hello', { rotation: -14, y: -40, opacity: 0, duration: 2.2, ease: 'elastic.out(1, .45)', delay: .4 });
  gsap.to('.hello', { rotation: 2, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.6 });

  // the camera drifts along the string as the titles pass; nothing tears loose
  if (onTitles) ScrollTrigger.create({ trigger: '.titles', start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: s => onTitles(s.progress) });
  gsap.from('.free p', { y: 24, opacity: 0, duration: 1.4, stagger: .16, ease: 'expo.out', delay: .9 });

  // things hung on the line swing as they come into view
  // the pile of prints: each one drifts at its own speed, so the wall has depth
  gsap.utils.toArray('.life figure').forEach(f => gsap.fromTo(f, { y: 70 * f.dataset.speed }, { y: -70 * f.dataset.speed, ease: 'none', scrollTrigger: { trigger: '.life', start: 'top bottom', end: 'bottom top', scrub: true } }));
  gsap.from('.life figure', { scale: .86, opacity: 0, duration: 1, stagger: { each: .03, from: 'random' }, ease: 'expo.out', scrollTrigger: { trigger: '.life', start: 'top 75%' } });

  gsap.from('.stand > *', { y: 36, opacity: 0, duration: 1.2, stagger: .14, ease: 'expo.out', scrollTrigger: { trigger: '.stand', start: 'top 70%' } });

  // the D rises like a held breath, then the lines land one by one
  gsap.fromTo('.big-d', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.dee', start: 'top 85%', end: 'top 25%', scrub: true } });
  gsap.from('.dee-text p', { y: 28, opacity: 0, duration: 1.1, stagger: .14, ease: 'expo.out', scrollTrigger: { trigger: '.dee-text p', start: 'top 80%' } });
  gsap.from('.dee-photo', { y: 90, rotation: 5, ease: 'none', scrollTrigger: { trigger: '.dee', start: 'top bottom', end: 'center center', scrub: true } });

  // the string is left behind on the pass; the sky deepens toward night as the story goes on
  gsap.to('#pass', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.dee', start: 'top bottom', end: 'top 30%', scrub: true } });
  gsap.fromTo('.sky', { '--dusk': 0 }, { '--dusk': .58, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.dee', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.sky', { '--dusk': .58 }, { '--dusk': .78, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.quit', start: 'top top', end: 'max', scrub: true } });

  // above the clouds, the motto lands
  gsap.timeline({ scrollTrigger: { trigger: '.release', start: 'top 40%', end: 'top top', scrub: .5 } })
    .from('.m1', { y: 40, opacity: 0, duration: .35 })
    .from('.m2', { yPercent: 40, opacity: 0, duration: .5, ease: 'power3.out' }, '-=.1');

  gsap.from('.ports li', { y: 40, opacity: 0, duration: 1.1, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.ports ul', start: 'top 80%' } });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}


/* ------------------------------------------------------------ photo viewer */
// Native <dialog>: Esc, focus trap and the backdrop come free; arrows and swipes step through.
{
  const figs = [...document.querySelectorAll('.life figure')];
  // A quick phone scroll outruns lazy loading and shows blank frames, so fetch the whole wall once the page is up.
  const fetchWall = () => figs.forEach(f => { f.querySelector('img').loading = 'eager'; });
  if (document.readyState === 'complete') fetchWall(); else addEventListener('load', fetchWall, { once: true });
  const dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.setAttribute('aria-label', 'Photo');
  dlg.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure>
    <button class="v-close" type="button" aria-label="Close">×</button>
    <button class="v-prev" type="button" aria-label="Previous photo">‹</button>
    <button class="v-next" type="button" aria-label="Next photo">›</button>`;
  document.body.append(dlg);
  const img = dlg.querySelector('img'), cap = dlg.querySelector('figcaption');
  let at = 0;
  const full = i => figs[i].querySelector('img').getAttribute('src').replace('images/life/', 'images/life/full/');
  const show = i => {
    at = (i + figs.length) % figs.length;
    const src = figs[at].querySelector('img');
    img.src = full(at);
    new Image().src = full((at + 1) % figs.length); // warm the next photo so stepping is instant
    img.alt = src.alt;
    cap.dataset.n = `${at + 1} / ${figs.length}`;
  };
  const open = i => { show(i); dlg.showModal(); window.lenis?.stop(); };
  dlg.addEventListener('close', () => { window.lenis?.start(); figs[at].focus(); });
  figs.forEach((f, i) => {
    f.tabIndex = 0;
    f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'View photo: ' + f.querySelector('img').alt);
    f.addEventListener('click', () => open(i));
    f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
  });
  dlg.querySelector('.v-close').onclick = () => dlg.close();
  dlg.querySelector('.v-prev').onclick = () => show(at - 1);
  dlg.querySelector('.v-next').onclick = () => show(at + 1);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  let x0 = null;
  dlg.addEventListener('pointerdown', e => { x0 = e.clientX; });
  dlg.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) show(at + (e.clientX < x0 ? 1 : -1)); x0 = null; });
}
