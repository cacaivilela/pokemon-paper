// POKÉMON PAPER — ÁGUA DE VERDADE em cima do caderno (ONDA GIGANTE do KYOGRE).
// É uma SIMULAÇÃO DE LÍQUIDO: milhares de partículas que se empurram e se grudam (relaxamento de
// densidade dupla, Clavet 2005), caem no papel, se espalham e ESCORREM pela folha até a borda.
// Na tela, as partículas viram uma superfície lisa (fluido em espaço de tela): altura → borrão → normal,
// e a água entorta o desenho de baixo, brilha, reflete o céu e deixa o papel molhado.
// O caderno continua idêntico: o canvas 2D do jogo é a textura do fundo. Teste: ?onda=1 (tecla O repete)
import * as THREE from '../vendor/three.module.min.js';

const LW = 960, LH = 540;
const cv2d = document.getElementById('c');

// ---------------- SIMULAÇÃO ----------------
const MAX = 3600, H = 20, KP = 4000, KN = 9000, R0 = 3.5, MAXV = 48;
const GRAV = [0, -660, -1500];   // 3x mais ladeira: escorre 3x mais          // pra dentro do papel e pra baixo da folha (escorre)
const px = new Float32Array(MAX), py = new Float32Array(MAX), pz = new Float32Array(MAX);
const vx = new Float32Array(MAX), vy = new Float32Array(MAX), vz = new Float32Array(MAX);
const ox = new Float32Array(MAX), oy = new Float32Array(MAX), oz = new Float32Array(MAX);
const rho = new Float32Array(MAX), rhoN = new Float32Array(MAX);
const nb = new Int32Array(MAX * MAXV), nq = new Float32Array(MAX * MAXV), nc = new Int32Array(MAX);
let N = 0;
const X0 = -300, Y0 = -600, Z0 = -500, NX = 80, NY = 62, NZ = 55;
const head = new Int32Array(NX * NY * NZ), prox = new Int32Array(MAX);
let RHO0 = 1;
(function calibrar() {   // densidade de descanso: uma rede de partículas a cada 10 px
  let s = 0; const e = 10;
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) for (let k = -3; k <= 3; k++) {
    const r = Math.hypot(i, j, k) * e; if (r > 0 && r < H) s += (1 - r / H) ** 2;
  }
  RHO0 = s * 0.95;      // um pouco menos que a rede cheia: vira uma lâmina que escorre
})();

function celula(x, y, z) {
  const i = Math.floor((x - X0) / H), j = Math.floor((y - Y0) / H), k = Math.floor((z - Z0) / H);
  if (i < 0 || j < 0 || k < 0 || i >= NX || j >= NY || k >= NZ) return -1;
  return (k * NY + j) * NX + i;
}
function noPapel(i) { return px[i] > 0 && px[i] < LW && py[i] > 0 && py[i] < LH; }
function tirar(i) {
  N--;
  px[i] = px[N]; py[i] = py[N]; pz[i] = pz[N]; vx[i] = vx[N]; vy[i] = vy[N]; vz[i] = vz[N];
}
function passo(dt) {
  // 1) gravidade e anda
  for (let i = 0; i < N; i++) {
    vx[i] += GRAV[0] * dt; vy[i] += GRAV[1] * dt; vz[i] += GRAV[2] * dt;
    ox[i] = px[i]; oy[i] = py[i]; oz[i] = pz[i];
    px[i] += vx[i] * dt; py[i] += vy[i] * dt; pz[i] += vz[i] * dt;
  }
  // 2) quem caiu pra fora some
  for (let i = N - 1; i >= 0; i--) if (pz[i] < -450 || celula(px[i], py[i], pz[i]) < 0) tirar(i);
  // 3) grade de vizinhos
  head.fill(-1);
  for (let i = 0; i < N; i++) { const c = celula(px[i], py[i], pz[i]); prox[i] = head[c]; head[c] = i; }
  for (let i = 0; i < N; i++) {
    let d = 0, dn = 0, n = 0; const b = i * MAXV;
    const ci = Math.floor((px[i] - X0) / H), cj = Math.floor((py[i] - Y0) / H), ck = Math.floor((pz[i] - Z0) / H);
    for (let k = ck - 1; k <= ck + 1; k++) { if (k < 0 || k >= NZ) continue;
      for (let j = cj - 1; j <= cj + 1; j++) { if (j < 0 || j >= NY) continue;
        for (let ii = ci - 1; ii <= ci + 1; ii++) { if (ii < 0 || ii >= NX) continue;
          for (let o = head[(k * NY + j) * NX + ii]; o !== -1; o = prox[o]) {
            if (o === i) continue;
            const dx = px[o] - px[i], dy = py[o] - py[i], dz = pz[o] - pz[i], r2 = dx * dx + dy * dy + dz * dz;
            if (r2 >= H * H) continue;
            const q = 1 - Math.sqrt(r2) / H;
            d += q * q; dn += q * q * q;
            if (n < MAXV) { nb[b + n] = o; nq[b + n] = q; n++; }
          } } } }
    rho[i] = d; rhoN[i] = dn; nc[i] = n;
  }
  // 4) relaxamento de densidade dupla (empurra quem tá apertado, puxa quem tá longe = gruda igual água)
  for (let i = 0; i < N; i++) {
    const P = KP * (rho[i] - RHO0) * dt * dt, Pn = KN * rhoN[i] * dt * dt, b = i * MAXV;
    let ax = 0, ay = 0, az = 0;
    for (let n = 0; n < nc[i]; n++) {
      const o = nb[b + n], q = nq[b + n];
      let dx = px[o] - px[i], dy = py[o] - py[i], dz = pz[o] - pz[i];
      const r = Math.hypot(dx, dy, dz) || 1e-3; dx /= r; dy /= r; dz /= r;
      const D = Math.max(-0.8, Math.min(0.8, (P * q + Pn * q * q) * 0.5));
      px[o] += dx * D; py[o] += dy * D; pz[o] += dz * D;
      ax -= dx * D; ay -= dy * D; az -= dz * D;
    }
    px[i] += ax; py[i] += ay; pz[i] += az;
  }
  // 5) o papel segura a água (e um pouco de atrito: o papel "puxa")
  for (let i = 0; i < N; i++) {
    if (pz[i] < R0 && pz[i] > -40 && oz[i] > -6 && noPapel(i)) {
      pz[i] = R0;
      const tx = px[i] - ox[i], ty = py[i] - oy[i];
      px[i] = ox[i] + tx * 0.962; py[i] = oy[i] + ty * 0.962;
    }
  }
  // 6) velocidade nova + viscosidade (vizinhos andam juntos)
  const inv = 1 / dt;
  for (let i = 0; i < N; i++) {
    vx[i] = (px[i] - ox[i]) * inv; vy[i] = (py[i] - oy[i]) * inv; vz[i] = (pz[i] - oz[i]) * inv;
    const v = Math.hypot(vx[i], vy[i], vz[i]); if (v > 1300) { const k = 1300 / v; vx[i] *= k; vy[i] *= k; vz[i] *= k; }
  }
  for (let i = 0; i < N; i++) {
    const b = i * MAXV; let sx = 0, sy = 0, sz = 0, sw = 0;
    for (let n = 0; n < nc[i]; n++) { const o = nb[b + n], q = nq[b + n]; sx += (vx[o] - vx[i]) * q; sy += (vy[o] - vy[i]) * q; sz += (vz[o] - vz[i]) * q; sw += q; }
    if (sw > 0) { const c = 0.06 / Math.max(1, sw * 0.25); vx[i] += sx * c; vy[i] += sy * c; vz[i] += sz * c; }
  }
}

// a onda: sai do lado do KYOGRE jogada pra cima e pra esquerda
let jorrando = 0, contaPasso = 0;
function jorrar() {
  for (let yy = 130; yy <= 420; yy += 10) for (let zz = 0; zz < 3; zz++) {
    if (N >= MAX) return;
    const i = N++;
    px[i] = 790 + Math.random() * 6 + zz * 3; py[i] = yy + Math.random() * 4; pz[i] = 70 + zz * 10 + Math.random() * 4;
    const onda = Math.sin(yy * 0.03) * 60;
    vx[i] = -470 - Math.random() * 70 + onda * 0.6; vy[i] = (Math.random() - 0.5) * 40; vz[i] = 360 + Math.random() * 80 - Math.abs(yy - 275) * 0.6;
  }
}

// GÊISERES: colunas de água que sobem do chão (x na tela, chao = y do chão na tela)
let geisers = null;
function jorrarGeiser() {
  for (const g of geisers) for (let k = 0; k < 9; k++) {
    if (N >= MAX) return;
    const i = N++;
    px[i] = g.x + (Math.random() - 0.5) * 22; py[i] = g.y + Math.random() * 6; pz[i] = 40 + Math.random() * 30;
    vx[i] = (Math.random() - 0.5) * 120 + g.inc; vy[i] = 950 + Math.random() * 250; vz[i] = 520 + Math.random() * 120;
  }
}
let fonte = jorrar;

// ---------------- DESENHO (fluido em espaço de tela) ----------------
let pronto = false, ativo = false, t0 = 0, ultimo = 0;
let renderer, camOrto, camTela, cenaPontos, pontosAlt, pontosEsp, geoPontos, rtAlt, rtAlt2, rtEsp, rtEsp2, cenaTela, quad;
let matBlur, matJunta, texPagina, texMolhado, ctxMolhado;
const VERT_TELA = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

function montar() {
  document.body.style.position = 'relative';
  const c3 = document.createElement('canvas');
  c3.id = 'c3'; c3.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;display:none;z-index:3';
  cv2d.parentElement.appendChild(c3);
  renderer = new THREE.WebGLRenderer({ canvas: c3, antialias: false, alpha: false });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;   // sem conversão: o caderno sai idêntico
  renderer.autoClear = true;

  camOrto = new THREE.OrthographicCamera(0, LW, LH, 0, -2000, 2000);
  camOrto.position.z = 1000;
  camTela = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  geoPontos = new THREE.BufferGeometry();
  geoPontos.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX * 3), 3));
  const vertP = 'uniform float uTam; varying float vZ; void main(){ vZ = position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_PointSize = uTam; }';
  // altura de cada bolinha (esfera) — fica a MAIOR
  pontosAlt = new THREE.Points(geoPontos, new THREE.ShaderMaterial({
    uniforms: { uTam: { value: 10 }, uR: { value: 10 } }, vertexShader: vertP,
    fragmentShader: 'uniform float uR; varying float vZ; void main(){ vec2 c = gl_PointCoord * 2.0 - 1.0; float r2 = dot(c, c); if (r2 > 1.0) discard; gl_FragColor = vec4(vZ + sqrt(1.0 - r2) * uR + 1000.0, 0.0, 0.0, 1.0); }',
    blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    depthTest: false, depthWrite: false, transparent: true,
  }));
  // espessura (soma)
  pontosEsp = new THREE.Points(geoPontos, new THREE.ShaderMaterial({
    uniforms: { uTam: { value: 10 }, uR: { value: 10 } }, vertexShader: vertP,
    fragmentShader: 'uniform float uR; varying float vZ; void main(){ vec2 c = gl_PointCoord * 2.0 - 1.0; float r2 = dot(c, c); if (r2 > 1.0) discard; gl_FragColor = vec4(uR * 0.55 * (1.0 - r2), 0.0, 0.0, 1.0); }',
    blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true,
  }));
  pontosAlt.frustumCulled = pontosEsp.frustumCulled = false;
  cenaPontos = new THREE.Scene();

  matBlur = new THREE.ShaderMaterial({
    uniforms: { tMap: { value: null }, uDir: { value: new THREE.Vector2() }, uBilateral: { value: 1 } }, vertexShader: VERT_TELA,
    fragmentShader: `uniform sampler2D tMap; uniform vec2 uDir; uniform float uBilateral; varying vec2 vUv;
      void main(){
        float c = texture2D(tMap, vUv).r;
        if (uBilateral > 0.5 && c < 0.5) { gl_FragColor = vec4(0.0); return; }
        float s = 0.0, w = 0.0;
        for (int i = -9; i <= 9; i++) {
          float v = texture2D(tMap, vUv + uDir * float(i)).r;
          float k = exp(-float(i * i) / 22.0);
          if (uBilateral > 0.5) { if (v < 0.5) continue; k *= exp(-(v - c) * (v - c) / 90.0); }
          s += v * k; w += k;
        }
        gl_FragColor = vec4(w > 0.0 ? s / w : 0.0, 0.0, 0.0, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });

  texPagina = new THREE.CanvasTexture(cv2d);
  texPagina.colorSpace = THREE.NoColorSpace; texPagina.minFilter = THREE.LinearFilter; texPagina.generateMipmaps = false;
  const cm = document.createElement('canvas'); cm.width = 320; cm.height = 180; ctxMolhado = cm.getContext('2d');
  texMolhado = new THREE.CanvasTexture(cm); texMolhado.colorSpace = THREE.NoColorSpace;

  matJunta = new THREE.ShaderMaterial({
    uniforms: { tPag: { value: texPagina }, tH: { value: null }, tT: { value: null }, tMol: { value: texMolhado }, uTex: { value: new THREE.Vector2() }, uPx: { value: 2 } },
    vertexShader: VERT_TELA,
    fragmentShader: `uniform sampler2D tPag, tH, tT, tMol; uniform vec2 uTex; uniform float uPx; varying vec2 vUv;
      vec3 papel(vec2 uv){ vec3 p = texture2D(tPag, uv).rgb; float m = texture2D(tMol, uv).a; return p * mix(vec3(1.0), vec3(0.74, 0.80, 0.88), m); }
      float alt(vec2 uv, float c){ float s = texture2D(tH, uv).r; return s < 0.5 ? c - 6.0 : s; }
      void main(){
        vec3 pag = papel(vUv);
        float c = texture2D(tH, vUv).r, th = texture2D(tT, vUv).r;
        float cob = smoothstep(2.0, 6.0, th);
        if (c < 0.5 || cob < 0.001) { gl_FragColor = vec4(pag, 1.0); return; }
        float hl = alt(vUv - vec2(uTex.x, 0.0), c), hr = alt(vUv + vec2(uTex.x, 0.0), c);
        float hd = alt(vUv - vec2(0.0, uTex.y), c), hu = alt(vUv + vec2(0.0, uTex.y), c);
        vec3 n = normalize(vec3(-(hr - hl) / (2.0 * uPx), -(hu - hd) / (2.0 * uPx), 1.0));
        vec2 off = n.xy * min(th, 28.0) * 0.0019;                 // a água entorta o desenho
        vec3 fundo = papel(vUv + off);
        vec3 col = fundo * exp(-vec3(0.32, 0.11, 0.05) * th * 0.055); // e deixa azulado onde é fundo
        float F = 0.02 + 0.98 * pow(1.0 - clamp(n.z, 0.0, 1.0), 5.0);
        col = mix(col, vec3(0.88, 0.95, 1.0), clamp(F * 0.6, 0.0, 0.35) * smoothstep(3.0, 12.0, th)); // reflexo do céu
        vec3 L = normalize(vec3(-0.45, 0.55, 0.70)), Hv = normalize(L + vec3(0.0, 0.0, 1.0));
        float nh = max(dot(n, Hv), 0.0);
        col += pow(nh, 220.0) * 1.3 + pow(nh, 45.0) * 0.13;        // brilho
        col *= mix(1.0, mix(0.9, 1.0, smoothstep(0.2, 0.7, n.z)), smoothstep(6.0, 14.0, th)); // borda um pouco mais escura
        gl_FragColor = vec4(mix(pag, col, cob), 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
  quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), matBlur);
  cenaTela = new THREE.Scene(); cenaTela.add(quad);
  pronto = true;
}

function rts() {
  const w = Math.max(64, Math.round(cv2d.width / 2)), h = Math.max(36, Math.round(cv2d.height / 2));
  if (rtAlt && rtAlt.width === w && rtAlt.height === h) return;
  const op = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  for (const r of [rtAlt, rtAlt2, rtEsp, rtEsp2]) if (r) r.dispose();
  rtAlt = new THREE.WebGLRenderTarget(w, h, op); rtAlt2 = new THREE.WebGLRenderTarget(w, h, op);
  rtEsp = new THREE.WebGLRenderTarget(w, h, op); rtEsp2 = new THREE.WebGLRenderTarget(w, h, op);
}
function encaixar() {
  const c3 = renderer.domElement;
  if (c3.width !== cv2d.width || c3.height !== cv2d.height) renderer.setSize(cv2d.width, cv2d.height, false);
  c3.style.width = cv2d.style.width; c3.style.height = cv2d.style.height;
  c3.style.left = cv2d.offsetLeft + 'px'; c3.style.top = cv2d.offsetTop + 'px';
  if (texPagina.image.width !== texPagina.userData.w || texPagina.image.height !== texPagina.userData.h) {
    texPagina.dispose(); texPagina.userData.w = texPagina.image.width; texPagina.userData.h = texPagina.image.height;
  }
  rts();
}
function passada(mat, alvo) { quad.material = mat; renderer.setRenderTarget(alvo); renderer.render(cenaTela, camTela); }
function borrar(a, b, bilat, vezes) {
  matBlur.uniforms.uBilateral.value = bilat;
  for (let v = 0; v < vezes; v++) {
    matBlur.uniforms.tMap.value = a.texture; matBlur.uniforms.uDir.value.set(1 / a.width, 0); passada(matBlur, b);
    matBlur.uniforms.tMap.value = b.texture; matBlur.uniforms.uDir.value.set(0, 1 / a.height); passada(matBlur, a);
  }
}
function desenhar() {
  const pos = geoPontos.attributes.position;
  let m = 0;
  for (let i = 0; i < N; i++) if (nc[i] >= 4) pos.setXYZ(m++, px[i], py[i], pz[i]);
  pos.needsUpdate = true; geoPontos.setDrawRange(0, m);
  const esc = rtAlt.width / LW, R = 10.5;
  for (const p of [pontosAlt, pontosEsp]) { p.material.uniforms.uR.value = R; p.material.uniforms.uTam.value = R * 2 * esc; }
  renderer.setClearColor(0x000000, 0);
  cenaPontos.add(pontosAlt); renderer.setRenderTarget(rtAlt); renderer.clear(); renderer.render(cenaPontos, camOrto); cenaPontos.remove(pontosAlt);
  cenaPontos.add(pontosEsp); renderer.setRenderTarget(rtEsp); renderer.clear(); renderer.render(cenaPontos, camOrto); cenaPontos.remove(pontosEsp);
  borrar(rtAlt, rtAlt2, 1, 2);
  borrar(rtEsp, rtEsp2, 0, 1);
  texPagina.needsUpdate = true; texMolhado.needsUpdate = true;
  matJunta.uniforms.tH.value = rtAlt.texture; matJunta.uniforms.tT.value = rtEsp.texture;
  matJunta.uniforms.uTex.value.set(1 / rtAlt.width, 1 / rtAlt.height); matJunta.uniforms.uPx.value = LW / rtAlt.width;
  passada(matJunta, null);
}

// papel molhado: onde a água encosta, escurece; depois seca
function molhar(dt, secar) {
  const c = ctxMolhado, ex = 320 / LW;
  if (secar) { c.globalCompositeOperation = 'destination-out'; c.fillStyle = `rgba(0,0,0,${dt * 0.12})`; c.fillRect(0, 0, 320, 180); c.globalCompositeOperation = 'source-over'; }
  c.fillStyle = 'rgba(0,0,0,0.035)';
  for (let i = 0; i < N; i += 2) if (pz[i] < R0 + 3 && noPapel(i) && nc[i] >= 4) c.fillRect(px[i] * ex - 2, (LH - py[i]) * ex - 2, 4, 4);
}

// ---------------- som ----------------
function chiado(dur, freq, vol) {
  const a = window.audio && window.audio(); if (!a) return;
  try {
    const n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) { const k = i / n; d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * Math.min(1, k * 4)) * (1 - k) ** 1.5; }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination); s.start();
  } catch (e) {}
}

// ---------------- laço ----------------
let bateu = false;
function quadro(agora) {
  if (!ativo) return;
  try { quadroAgua(agora); } catch (err) { console.error(err); ativo = false; renderer.domElement.style.display = 'none'; if (window.mostrarErro) window.mostrarErro(err); }
}
function quadroAgua(agora) {
  const t = (agora - t0) / 1000, dt = Math.min(1 / 30, (agora - ultimo) / 1000); ultimo = agora;
  encaixar();
  const sub = 2, h = Math.max(1 / 240, dt / sub);
  for (let s = 0; s < sub; s++) {
    contaPasso++;
    if (t < jorrando && contaPasso % (fonte === jorrar ? 3 : 2) === 0) fonte();
    passo(h);
  }
  if (!bateu && t > 0.9) { bateu = true; chiado(2.2, 1100, 0.55); chiado(0.7, 250, 0.7); }
  // depois de um tempo a água vai sumindo (seca / escorre)
  if (t > 9) { const tira = Math.ceil(N * dt * 0.35); for (let k = 0; k < tira && N > 0; k++) tirar(Math.floor(Math.random() * N)); }
  molhar(dt, t > 3);
  desenhar();
  if (N === 0 && t > 16) { ativo = false; renderer.domElement.style.display = 'none'; return; }
  requestAnimationFrame(quadro);
}

function soltarGeiser(xs, chao) {
  if (!pronto) montar();
  geisers = xs.map(x => ({ x, y: LH - chao, inc: (Math.random() - 0.5) * 160 }));
  fonte = jorrarGeiser; jorrando = 0.7; contaPasso = 0; bateu = true;
  renderer.domElement.style.display = 'block';
  encaixar();
  t0 = ultimo = performance.now();
  chiado(0.9, 1400, 0.5); chiado(0.5, 300, 0.6);
  if (!ativo) { ativo = true; requestAnimationFrame(quadro); }
}

function soltarOnda() {
  if (!pronto) montar();
  fonte = jorrar;
  N = 0; contaPasso = 0; bateu = false; jorrando = 0.8;
  ctxMolhado.clearRect(0, 0, 320, 180);
  renderer.domElement.style.display = 'block';
  encaixar();
  t0 = ultimo = performance.now(); ativo = true;
  chiado(1.4, 500, 0.35);
  // teste: ?ondat=S adianta a água S segundos
  const adianta = +(new URLSearchParams(location.search).get('ondat') || 0);
  for (let k = 0, t = 0; k < adianta * 240; k++) { t += 1 / 240; contaPasso++; if (t < jorrando && contaPasso % 3 === 0) jorrar(); passo(1 / 240); }
  if (adianta) { t0 -= adianta * 1000; bateu = true; }
  requestAnimationFrame(quadro);
}

function webglOk() { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (e) { return false; } }
// ---------------- ÁGUA SUBINDO (WAILORD): nível de água realista por cima do papel ----------------
// refração (entorta o desenho), cor que escurece com a profundidade, luz de cáustica no fundo,
// linha da superfície brilhando e reflexo. Lê bat.agua (altura da água em pixels da tela).
let matNivel = null, nivelLig = false, nivelT0 = performance.now();
function montarNivel() {
  matNivel = new THREE.ShaderMaterial({
    uniforms: { tPag: { value: texPagina }, uNivel: { value: 0 }, uT: { value: 0 } },
    vertexShader: VERT_TELA,
    fragmentShader: `uniform sampler2D tPag; uniform float uNivel, uT; varying vec2 vUv;
      float onda(float x){ return 0.006 * sin(x * 21.0 + uT * 2.1) + 0.0035 * sin(x * 53.0 - uT * 3.3) + 0.002 * sin(x * 97.0 + uT * 5.0); }
      float caustica(vec2 p){
        vec2 q = p * 9.0; float c = 0.0;
        for (int i = 0; i < 3; i++) { float fi = float(i); q += vec2(sin(q.y * 1.3 + uT * (0.7 + fi * 0.2)), cos(q.x * 1.1 - uT * (0.6 + fi * 0.25))); c += 1.0 / (1.0 + 8.0 * abs(sin(q.x) * cos(q.y))); }
        return c / 3.0;
      }
      void main(){
        float sup = uNivel + onda(vUv.x);
        vec3 pag = texture2D(tPag, vUv).rgb;
        if (vUv.y > sup + 0.004) {   // acima da água: o papel, com um reflexo fraquinho perto da superfície
          float perto = smoothstep(0.05, 0.0, vUv.y - sup);
          vec3 refl = texture2D(tPag, vec2(vUv.x, 2.0 * sup - vUv.y + 0.01)).rgb;
          gl_FragColor = vec4(mix(pag, mix(pag, refl * vec3(0.8, 0.9, 1.0), 0.25), perto * 0.0), 1.0);
          return;
        }
        float prof = max(0.0, sup - vUv.y);
        vec2 off = vec2(sin(vUv.y * 70.0 + uT * 2.3) * 0.0035 + sin(vUv.y * 23.0 - uT * 1.1) * 0.003, cos(vUv.x * 55.0 + uT * 1.9) * 0.0025);
        vec3 fundo = texture2D(tPag, vUv + off * (0.6 + prof * 2.0)).rgb;
        vec3 absorve = exp(-vec3(1.6, 0.55, 0.25) * (0.25 + prof * 2.2));
        vec3 col = fundo * absorve + vec3(0.02, 0.10, 0.20) * (1.0 - absorve.b);
        col += vec3(0.55, 0.85, 1.0) * pow(caustica(vUv * vec2(1.8, 1.0) + off * 3.0), 3.0) * 0.32 * exp(-prof * 3.0);   // luz dançando no fundo
        float linha = smoothstep(0.012, 0.0, abs(vUv.y - sup));                       // a superfície
        float brilho = pow(max(0.0, sin(vUv.x * 140.0 + uT * 4.0) * sin(vUv.x * 37.0 - uT * 2.0)), 12.0);
        col = mix(col, vec3(0.88, 0.97, 1.0), linha * 0.75) + brilho * linha * 0.8;
        col += vec3(0.6, 0.85, 1.0) * smoothstep(0.05, 0.0, prof) * 0.12;            // luz logo abaixo da superfície
        gl_FragColor = vec4(col, 1.0);
      }`,
    depthTest: false, depthWrite: false,
  });
}
function quadroNivel() {
  requestAnimationFrame(quadroNivel);
  const quer = typeof bat !== 'undefined' && bat && estado === 'batalha' && bat.agua != null && bat.agua < LH;
  if (!quer) { if (nivelLig) { nivelLig = false; if (!ativo && renderer) renderer.domElement.style.display = 'none'; } return; }
  if (!pronto) montar();
  if (!matNivel) montarNivel();
  if (ativo) return;   // se a onda do KYOGRE estiver passando, ela tem prioridade
  nivelLig = true; renderer.domElement.style.display = 'block';
  encaixar();
  texPagina.needsUpdate = true;
  matNivel.uniforms.uNivel.value = 1 - bat.agua / LH; matNivel.uniforms.uT.value = (performance.now() - nivelT0) / 1000;
  renderer.setRenderTarget(null); quad.material = matNivel; renderer.render(cenaTela, camTela);
}
if (webglOk()) requestAnimationFrame(quadroNivel);

window.agua3d = { ok: webglOk(), onda: soltarOnda, geiser: soltarGeiser, get ativo() { return ativo; }, QUEBRA: 1.0, get gotas() { return N; } };
if (new URLSearchParams(location.search).get('onda')) {
  setTimeout(soltarOnda, 1500);
  addEventListener('keydown', e => { if (e.code === 'KeyO') soltarOnda(); });
}
