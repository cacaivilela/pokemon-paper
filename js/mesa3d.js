// POKÉMON PAPER — FORA DO LIVRO em 3D: a mesa do desenhista de verdade (madeira, luminária, caderno,
// caneca, lápis gigantes, borracha, apontador). Os personagens continuam DESENHOS DE PAPEL: o jogo 2D
// desenha eles por cima, na posição que este módulo calcula (projetar).
// O canvas 3D fica ATRÁS do canvas 2D (que deixa o fundo transparente nessas áreas).
import * as THREE from '../vendor/three.module.min.js';

const LW = 960, LH = 540, PROF = 2.5;   // profundidade: z do jogo (0..140) vira z 3D (0..350)
const cv2d = document.getElementById('c');
let renderer, cena, cam, grupoArea = null, areaAtual = null, fumacas = [], pronto = false;
const camX = { v: 480 };

function webglOk() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }

// ---------------- texturas feitas na hora ----------------
function texMadeira() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#a8703e'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 140; i++) {   // veios
    const y = Math.random() * 512, cor = Math.random() < 0.5 ? 'rgba(90,50,20,' : 'rgba(200,140,80,';
    g.strokeStyle = cor + (0.08 + Math.random() * 0.18) + ')'; g.lineWidth = 1 + Math.random() * 3;
    g.beginPath(); for (let x = 0; x <= 1024; x += 16) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 8 + Math.sin(x * 0.03 + i * 3) * 2); g.stroke();
  }
  for (let i = 0; i < 6; i++) { const x = Math.random() * 1024, y = Math.random() * 512; g.strokeStyle = 'rgba(70,40,15,0.35)'; g.lineWidth = 2; for (let r = 4; r < 30; r += 5) { g.beginPath(); g.ellipse(x, y, r * 2.4, r, 0, 0, 7); g.stroke(); } }
  for (let x = 0; x < 1024; x += 256) { g.fillStyle = 'rgba(40,20,5,0.5)'; g.fillRect(x, 0, 2, 512); }   // tábuas
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function texPauta() {   // folha de caderno (linhas azuis + margem vermelha)
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#fbf6e9'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#9cc0e4'; g.lineWidth = 2; for (let y = 16; y < 512; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function texCapa() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 720; const g = c.getContext('2d');
  g.fillStyle = '#2a4a8a'; g.fillRect(0, 0, 1024, 720);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.04})`; g.fillRect(Math.random() * 1024, Math.random() * 720, 2, 2); }
  g.fillStyle = '#f6f2ea'; g.fillRect(300, 230, 424, 200); g.strokeStyle = '#1b1b1b'; g.lineWidth = 4; g.strokeRect(300, 230, 424, 200);
  g.fillStyle = '#d8a800'; g.font = 'bold 64px "Patrick Hand", cursive'; g.textAlign = 'center'; g.fillText('POKÉMON', 512, 315);
  g.fillStyle = '#1b1b1b'; g.font = 'bold 84px "Patrick Hand", cursive'; g.fillText('PAPER', 512, 400);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let MAD, PAUTA, CAPA;

// ---------------- objetos ----------------
const mat = (cor, o = {}) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.6, ...o });
function sombras(g) { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
function lapis(cor, comp) {
  const g = new THREE.Group(), r = 55, corpo = comp;
  const m = (geo, mt, x) => { const k = new THREE.Mesh(geo, mt); k.rotation.z = -Math.PI / 2; k.position.x = x; g.add(k); return k; };
  m(new THREE.CylinderGeometry(r, r, corpo, 6), mat(cor, { roughness: 0.35, clearcoat: 0.6 }), 0);
  m(new THREE.CylinderGeometry(6, r, 200, 6), mat('#e2bc8a', { roughness: 0.85 }), corpo / 2 + 100);
  m(new THREE.ConeGeometry(11, 50, 16), mat('#2a2a2e', { roughness: 0.3, metalness: 0.6 }), corpo / 2 + 225);
  m(new THREE.CylinderGeometry(r + 3, r + 3, 80, 24), mat('#c8c8cc', { metalness: 1, roughness: 0.25 }), -corpo / 2 - 40);
  m(new THREE.CylinderGeometry(r, r, 70, 24), mat('#f08aa0', { roughness: 0.9 }), -corpo / 2 - 115);
  g.children.forEach(k => { k.rotation.x = Math.PI / 6; });   // deixa uma face reta pra baixo
  g.position.y = r * 0.87;
  return sombras(g);
}
function caneca() {
  const g = new THREE.Group();
  const pts = []; for (let i = 0; i <= 10; i++) pts.push(new THREE.Vector2(170 - (i === 0 ? 10 : 0), i * 42));
  pts.push(new THREE.Vector2(155, 420), new THREE.Vector2(155, 40));
  const corpo = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), mat('#ece6dc', { roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide }));
  g.add(corpo);
  const cafe = new THREE.Mesh(new THREE.CircleGeometry(156, 48), mat('#3a2214', { roughness: 0.15, clearcoat: 1 }));
  cafe.rotation.x = -Math.PI / 2; cafe.position.y = 380; g.add(cafe);
  const alca = new THREE.Mesh(new THREE.TorusGeometry(95, 26, 16, 32, Math.PI * 1.3), mat('#ece6dc', { roughness: 0.25, clearcoat: 0.8 }));
  alca.rotation.z = -Math.PI * 0.65; alca.position.set(175, 210, 0); g.add(alca);
  sombras(g);
  // fumacinha do café
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(40, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.12, depthWrite: false }));
    f.userData = { k: i / 4, x0: (Math.random() - 0.5) * 60 }; g.add(f); fumacas.push(f);
  }
  return g;
}
function borracha() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(420, 150, 220), mat('#f4f0e8', { roughness: 0.95 })); b.position.y = 75; g.add(b);
  const capa = new THREE.Mesh(new THREE.BoxGeometry(200, 156, 226), mat('#3a7ad8', { roughness: 0.6 })); capa.position.set(-110, 75, 0); g.add(capa);
  g.rotation.y = 0.3;
  return sombras(g);
}
function apontador() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(220, 150, 150), mat('#c8303a', { metalness: 0.6, roughness: 0.3 })); b.position.y = 75; g.add(b);
  const furo = new THREE.Mesh(new THREE.CylinderGeometry(40, 40, 20, 24), mat('#1a1414')); furo.rotation.z = Math.PI / 2; furo.position.set(-112, 75, 0); g.add(furo);
  const lam = new THREE.Mesh(new THREE.BoxGeometry(120, 6, 40), mat('#d8d8dc', { metalness: 1, roughness: 0.15 })); lam.position.set(0, 153, 20); g.add(lam);
  g.rotation.y = -0.4;
  return sombras(g);
}
function caderno() {
  const g = new THREE.Group();
  const branco = mat('#f6f2ea', { roughness: 0.9 }), capa = mat('#ffffff', { map: CAPA, roughness: 0.7 }), azul = mat('#2a4a8a', { roughness: 0.7 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(900, 60, 640), [branco, azul, capa, azul, branco, branco]);
  b.position.y = 30; g.add(b);
  g.rotation.y = 0.12;
  return sombras(g);
}
function montarArea(A, nome) {
  if (grupoArea) { cena.remove(grupoArea); fumacas = []; }
  grupoArea = new THREE.Group(); cena.add(grupoArea);
  // a mesa (ou a folha do caderno aberto)
  const largura = A.largura + 3000;
  const mesa = new THREE.Mesh(new THREE.PlaneGeometry(largura, 4000), new THREE.MeshPhysicalMaterial({ map: MAD, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4 }));
  MAD.repeat.set(largura / 900, 4000 / 900);
  mesa.rotation.x = -Math.PI / 2; mesa.position.set(A.largura / 2, 0, -1000); mesa.receiveShadow = true; grupoArea.add(mesa);
  if (A.folha3d) {
    const pt = PAUTA.clone(); pt.needsUpdate = true; pt.repeat.set(A.largura / 500, 2.4);
    const folha = new THREE.Mesh(new THREE.BoxGeometry(A.largura + 600, 8, 1300), [mat('#f4efe2'), mat('#f4efe2'), new THREE.MeshPhysicalMaterial({ map: pt, roughness: 0.92 }), mat('#f4efe2'), mat('#f4efe2'), mat('#f4efe2')]);
    folha.position.set(A.largura / 2, 4, -100); folha.receiveShadow = true; grupoArea.add(folha);
    const margem = new THREE.Mesh(new THREE.PlaneGeometry(A.largura + 600, 4), new THREE.MeshBasicMaterial({ color: '#e89a9a' }));
    margem.rotation.x = -Math.PI / 2; margem.position.set(A.largura / 2, 8.5, -560); grupoArea.add(margem);
  }
  // objetos gigantes no fundo (o caminho fica livre)
  for (const d of A.decor) {
    const [tipo, x, , extra] = d; let o = null;
    if (tipo === 'cadernofechado') { o = caderno(); o.position.set(x, 0, -560); }
    else if (tipo === 'caneca') { o = caneca(); o.position.set(x, 0, -420); }
    else if (tipo === 'lapisgigante') { o = lapis(extra || '#f2b81c', 1300); o.position.x = x; o.position.z = -230 - (x % 3) * 40; o.rotation.y = (x % 2 ? 0.15 : -0.12); }
    else if (tipo === 'borrachagigante') { o = borracha(); o.position.set(x, 0, -300); }
    else if (tipo === 'apontador') { o = apontador(); o.position.set(x, 0, -280); }
    if (o) grupoArea.add(o);
  }
  if (A.lapisChefe) {   // o lápis da mão, em pé, encostado no papel
    const l = lapis('#f2b81c', 1500); l.rotation.set(0, 0, 0);
    const p = new THREE.Group(); l.position.set(-(1500 / 2 + 250), 0, 0); l.children.forEach(k => k.rotation.x = 0);
    p.add(l); p.rotation.z = -(Math.PI / 2 - 0.25); p.rotation.y = -0.5; p.position.set(A.lapisChefe.x, 8, A.lapisChefe.z * PROF);
    grupoArea.add(sombras(p));
  }
  areaAtual = nome;
}

function montar() {
  const c3 = document.createElement('canvas');
  c3.id = 'cmesa'; c3.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;display:none;z-index:1';
  document.body.style.position = 'relative';
  cv2d.style.position = 'relative'; cv2d.style.zIndex = '2';   // o papel (2D) fica na frente da mesa 3D
  cv2d.parentElement.appendChild(c3);
  renderer = new THREE.WebGLRenderer({ canvas: c3, antialias: true });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; renderer.outputColorSpace = THREE.SRGBColorSpace;
  cena = new THREE.Scene(); cena.background = new THREE.Color('#1e140c'); cena.fog = new THREE.Fog('#1e140c', 1400, 3600);
  cam = new THREE.PerspectiveCamera(40, LW / LH, 10, 8000);
  cena.add(new THREE.HemisphereLight('#ffe8c8', '#3a2414', 0.55));
  const luz = new THREE.SpotLight('#ffe2b0', 9, 0, 0.9, 0.55, 0); luz.castShadow = true; luz.shadow.mapSize.set(2048, 2048); luz.shadow.bias = -0.0004; luz.shadow.radius = 4;
  luz.shadow.camera.near = 200; luz.shadow.camera.far = 5000;
  cena.add(luz); cena.add(luz.target);
  cena.userData.luz = luz;
  MAD = texMadeira(); PAUTA = texPauta(); CAPA = texCapa();
  pronto = true;
}

function encaixar() {
  const c3 = renderer.domElement;
  if (c3.width !== cv2d.width || c3.height !== cv2d.height) renderer.setSize(cv2d.width, cv2d.height, false);
  c3.style.width = cv2d.style.width; c3.style.height = cv2d.style.height;
  c3.style.left = cv2d.offsetLeft + 'px'; c3.style.top = cv2d.offsetTop + 'px';
}
function posCam() {
  const x = camX.v;
  cam.position.set(x, 260, 860); cam.lookAt(x, 30, 80); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
}
const v = new THREE.Vector3();
function projetar(x, z, h = 0) {
  posCam();
  v.set(x, h, z * PROF).project(cam);
  const sx = (v.x + 1) / 2 * LW, sy = (1 - v.y) / 2 * LH;
  v.set(x, h + 100, z * PROF).project(cam);
  const ppu = Math.abs(((1 - v.y) / 2 * LH) - sy) / 100;
  return { x: sx, y: sy, ppu };
}

let visivel = false;
function quadro(agora) {
  requestAnimationFrame(quadro);
  const A = (typeof G !== 'undefined' && G && typeof AREAS !== 'undefined') ? AREAS[G.area] : null;
  const quer = !!(A && A.foraDoLivro && estado === 'mundo');
  if (!quer) { if (visivel) { renderer.domElement.style.display = 'none'; visivel = false; } return; }
  if (!pronto) montar();
  if (areaAtual !== G.area) montarArea(A, G.area);
  if (!visivel) { renderer.domElement.style.display = 'block'; visivel = true; }
  encaixar(); posCam();
  const luz = cena.userData.luz;
  luz.position.set(camX.v - 700, 1700, 300); luz.target.position.set(camX.v + 100, 0, -100);
  const t = agora / 1000;
  for (const f of fumacas) { const k = (t * 0.25 + f.userData.k) % 1; f.position.set(f.userData.x0 + Math.sin(t + k * 6) * 20, 420 + k * 380, 0); f.scale.setScalar(0.6 + k * 1.6); f.material.opacity = 0.14 * Math.sin(k * Math.PI); }
  renderer.render(cena, cam);
}

window.mesa3d = {
  ok: webglOk(),
  get pronto() { return pronto && visivel; },
  set cam(x) { camX.v = x; },
  projetar,
};
if (window.mesa3d.ok) requestAnimationFrame(quadro);
