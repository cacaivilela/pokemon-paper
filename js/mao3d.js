// POKÉMON PAPER — A MÃO DO DESENHISTA (chefe final, página 18), em 3D de verdade por cima do papel.
// Modelo: escaneamento 3D de molde de mãos de verdade (Smithsonian, domínio público CC0), em modelos/maos.glb.
// A mão direita segura um pau (molde original) — no mesmo lugar eu coloquei um LÁPIS 3D.
// Ela lê o estado da batalha (bat): fica pairando em cima do inimigo 'mao', e quando bat.maoTip existe,
// a PONTA DO LÁPIS vai exatamente pra esse ponto do papel (x, y da tela; z = altura).
import * as THREE from '../vendor/three.module.min.js';
import { GLTFLoader } from '../vendor/GLTFLoader.js';

const LW = 960, LH = 540;
const cv2d = document.getElementById('c');
let renderer, cena, cam, raiz, tremor, pronto = false, carregando = false, ativo = false, falhou = false;
const S = 2.3;   // pixels por milímetro

// eixo do pau dentro do punho (medido no modelo) e o pulso
const A = new THREE.Vector3(31.7, 16.2, -46.9), B = new THREE.Vector3(148, -19, -11.5);
const D = B.clone().sub(A).normalize();
const PONTA = B.clone().addScaledVector(D, 108);       // ponta do grafite
const PULSO = new THREE.Vector3(92, -25, 76), BRACO = new THREE.Vector3(0.1, 0.2, 1).normalize();

function webglOk() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }

function lapis() {   // lápis amarelo sextavado, madeira apontada, grafite, ponteira de metal e borracha rosa
  const g = new THREE.Group();
  const corpoLen = A.distanceTo(B) + 50 + 60;
  const amarelo = new THREE.MeshPhysicalMaterial({ color: '#f2b81c', roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.25 });
  const madeira = new THREE.MeshStandardMaterial({ color: '#e2bc8a', roughness: 0.85 });
  const grafite = new THREE.MeshStandardMaterial({ color: '#2a2a2e', roughness: 0.35, metalness: 0.6 });
  const metal = new THREE.MeshStandardMaterial({ color: '#c8c8cc', roughness: 0.25, metalness: 1 });
  const borracha = new THREE.MeshStandardMaterial({ color: '#f08aa0', roughness: 0.9 });
  const add = (geo, mat, y) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  // eixo do lápis = +y local. y=0 é o fim do corpo amarelo do lado da ponta.
  add(new THREE.CylinderGeometry(11.5, 11.5, corpoLen, 6), amarelo, -corpoLen / 2);
  add(new THREE.CylinderGeometry(1.2, 11.5, 40, 6), madeira, 20);
  add(new THREE.ConeGeometry(2.2, 12, 12), grafite, 40 + 2);
  const ferr = add(new THREE.CylinderGeometry(12, 12, 16, 20), metal, -corpoLen - 8);
  for (let i = 0; i < 3; i++) add(new THREE.TorusGeometry(12, 0.8, 6, 20), metal, -corpoLen - 3 - i * 5).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(11, 11, 14, 20), borracha, -corpoLen - 23);
  // põe o lápis no eixo do pau: y=0 em B + 60*D
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D);
  g.quaternion.copy(q); g.position.copy(B).addScaledVector(D, 60);
  return g;
}

function montar() {
  carregando = true;
  const c3 = document.createElement('canvas');
  c3.id = 'cmao'; c3.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;display:none;z-index:3';
  cv2d.parentElement.appendChild(c3);
  renderer = new THREE.WebGLRenderer({ canvas: c3, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  cena = new THREE.Scene();
  const dist = (LH / 2) / Math.tan(THREE.MathUtils.degToRad(15));
  cam = new THREE.PerspectiveCamera(30, LW / LH, 10, 5000);
  cam.position.set(LW / 2, LH / 2, dist); cam.lookAt(LW / 2, LH / 2, 0);
  // luz: janela quente em cima à esquerda + luz do céu
  cena.add(new THREE.HemisphereLight('#fff4e6', '#8a7060', 1.0));
  const sol = new THREE.DirectionalLight('#fff0dc', 2.6);
  sol.position.set(-300, 900, 900); sol.target.position.set(LW / 2, LH / 2, 0); cena.add(sol.target);
  sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 6; sol.shadow.bias = -0.0005;
  Object.assign(sol.shadow.camera, { left: -900, right: 900, top: 900, bottom: -900, near: 10, far: 3000 });
  cena.add(sol);
  const recorte = new THREE.DirectionalLight('#c8d8ff', 0.6); recorte.position.set(1400, -200, 500); cena.add(recorte);
  // o papel só recebe a sombra (o desenho de baixo continua aparecendo)
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(LW * 3, LH * 3), new THREE.ShadowMaterial({ opacity: 0.38 }));
  chao.position.set(LW / 2, LH / 2, 0); chao.receiveShadow = true; cena.add(chao);

  raiz = new THREE.Group(); tremor = new THREE.Group(); raiz.add(tremor); cena.add(raiz);
  const escala = new THREE.Group(); escala.scale.setScalar(S); tremor.add(escala);
  const local = new THREE.Group(); local.position.copy(PONTA).multiplyScalar(-1); escala.add(local);
  local.add(lapis());
  // manga da camisa cobrindo o corte do pulso
  const manga = new THREE.Mesh(new THREE.CylinderGeometry(36, 40, 420, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#3a5a8a', roughness: 0.95, side: THREE.DoubleSide }));
  manga.scale.set(1, 1, 0.72); manga.castShadow = true;
  manga.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), BRACO);
  manga.position.copy(PULSO).addScaledVector(BRACO, 210 - 14);
  local.add(manga);
  const punho = new THREE.Mesh(new THREE.TorusGeometry(37, 5, 10, 28), new THREE.MeshStandardMaterial({ color: '#2e4a74', roughness: 0.9 }));
  punho.scale.set(1, 0.72, 1); punho.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), BRACO); punho.position.copy(PULSO).addScaledVector(BRACO, -10);
  local.add(punho);

  new GLTFLoader().load('modelos/maos.glb', g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      if ((o.name + (o.parent ? o.parent.name : '')).includes('left')) { o.visible = false; return; }
      const v = o.material;
      o.material = new THREE.MeshPhysicalMaterial({
        map: v.map, normalMap: v.normalMap, aoMap: v.aoMap, aoMapIntensity: 1,
        color: '#f0b898', roughness: 0.58, metalness: 0,
        sheen: 0.4, sheenColor: '#ffc8b0', sheenRoughness: 0.6,
        clearcoat: 0.08, clearcoatRoughness: 0.6,
        emissive: '#401008', emissiveIntensity: 0.12,
      });
      if (v.normalMap) o.material.normalScale = new THREE.Vector2(1.3, 1.3);
      o.castShadow = true; o.receiveShadow = true;
    });
    local.add(g.scene);
    // gira tudo: o lápis desce pra ponta, a mão fica em cima à direita, as costas da mão pra câmera
    orientar(new THREE.Vector3(-0.3, -0.25, -0.92));
    pronto = true; carregando = false;
  }, undefined, () => { falhou = true; carregando = false; });
}

const qBase = new THREE.Quaternion();
function orientar(dirPonta) {   // dirPonta = de onde a mão tá pra onde a ponta vai (mundo)
  dirPonta.normalize();
  const q1 = new THREE.Quaternion().setFromUnitVectors(D, dirPonta);
  // gira em volta do lápis pra o braço ir pra direita/cima e pra fora do papel
  const braco = BRACO.clone().applyQuaternion(q1), quer = new THREE.Vector3(0.7, 0.45, 0.55);
  const proj = v => v.clone().sub(dirPonta.clone().multiplyScalar(v.dot(dirPonta))).normalize();
  const a = proj(braco), b = proj(quer);
  let ang = Math.acos(THREE.MathUtils.clamp(a.dot(b), -1, 1)); if (a.clone().cross(b).dot(dirPonta) < 0) ang = -ang;
  const q2 = new THREE.Quaternion().setFromAxisAngle(dirPonta, ang);
  qBase.copy(q2.multiply(q1));
}

// ---------------- laço ----------------
const atual = { x: 760, y: 380, z: 120 };
let ultimo = performance.now();
function encaixar() {
  const c3 = renderer.domElement;
  if (c3.width !== cv2d.width || c3.height !== cv2d.height) renderer.setSize(cv2d.width, cv2d.height, false);
  c3.style.width = cv2d.style.width; c3.style.height = cv2d.style.height;
  c3.style.left = cv2d.offsetLeft + 'px'; c3.style.top = cv2d.offsetTop + 'px';
}
function chefeMao() { return (typeof bat !== 'undefined' && bat && estado === 'batalha') ? bat.ini.find(e => e.esp === 'mao') : null; }
function quadro(agora) {
  requestAnimationFrame(quadro);
  const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
  const m = chefeMao();
  if (!m) { if (ativo) { renderer.domElement.style.display = 'none'; ativo = false; } return; }
  if (!pronto) return;
  if (!ativo) { renderer.domElement.style.display = 'block'; ativo = true; atual.x = 1200; atual.y = -100; atual.z = 500; }
  encaixar();
  // pra onde a ponta vai
  const t = agora / 1000;
  let alvo;
  if (m.hp <= 0 && !bat.maoTip) alvo = { x: 1300, y: -300, z: 700 };                         // derrotada: vai embora
  else if (bat.maoTip) alvo = bat.maoTip;
  else alvo = { x: m.x - 60 + Math.sin(t * 0.9) * 18, y: m.y - 50 + Math.sin(t * 1.3) * 10, z: 150 + Math.sin(t * 1.7) * 18 };   // pairando
  const vel = bat.maoTip ? (bat.maoTip.rapido ? 30 : 12) : 3;
  const k = 1 - Math.exp(-vel * dt);
  atual.x += (alvo.x - atual.x) * k; atual.y += (alvo.y - atual.y) * k; atual.z += (alvo.z - atual.z) * k;
  bat.maoPonta = { x: atual.x, y: atual.y, z: atual.z };
  raiz.position.set(atual.x, LH - atual.y, Math.max(0, atual.z) + 2);
  // inclina um pouco conforme anda (fica mais vivo)
  const inc = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(t * 1.1) * 0.04 + (alvo.y - atual.y) * 0.0008, Math.sin(t * 0.8) * 0.05 - (alvo.x - atual.x) * 0.0008, 0));
  raiz.quaternion.copy(inc).multiply(qBase);
  const tr = m.treme > 0 ? 6 : 0;
  tremor.position.set((Math.random() - 0.5) * tr, (Math.random() - 0.5) * tr, 0);
  renderer.render(cena, cam);
}

window.mao3d = {
  ok: webglOk(),
  get pronto() { return pronto; }, get falhou() { return falhou; },
  carregar() { if (!this.ok || pronto || carregando) return; montar(); },
};
requestAnimationFrame(quadro);
if (new URLSearchParams(location.search).get('mao')) window.mao3d.carregar();
