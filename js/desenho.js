// POKÉMON PAPER — o "lápis": tudo é desenhado com traço tremido que FERVE
// (o rabisco muda um pouquinho várias vezes por segundo, igual desenho animado feito à mão).
const W = 960, H = 540;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const FONTE = '"Patrick Hand", "Comic Sans MS", "Comic Neue", cursive';

function ajustarTela() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const s = Math.min(innerWidth / W, innerHeight / H);
  cv.width = Math.round(W * s * dpr); cv.height = Math.round(H * s * dpr);
  cv.style.width = Math.round(W * s) + 'px'; cv.style.height = Math.round(H * s) + 'px';
  ESCALA = s * dpr;
}
let ESCALA = 1;
addEventListener('resize', ajustarTela); ajustarTela();

let FERV = 0;          // quadro da "fervura" do lápis (muda ~8x por segundo)
let SAL = 0;           // semente de cada desenho, pra cada um tremer diferente
let TRACO = '#2b2b2b'; // cor do grafite (na lousa vira giz branco)

function h2(a, b) {
  let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function tr(i) { return h2(FERV * 131 + SAL * 7, i) - 0.5; }

// desenha uma forma com lápis: pintura de lápis de cor (meio fora da linha) + 2 passadas de grafite
function traco(pts, o = {}) {
  const fechado = o.fechado !== false, cor = o.cor || TRACO, larg = o.larg || 2, treme = o.treme == null ? 1 : o.treme;
  if (o.fill) {
    const ox = tr(900) * 3 * treme, oy = tr(901) * 3 * treme;
    ctx.beginPath();
    pts.forEach((p, i) => {
      const x = p[0] + ox + tr(i * 2 + 300) * treme * 1.5, y = p[1] + oy + tr(i * 2 + 301) * treme * 1.5;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.closePath(); ctx.fillStyle = o.fill; ctx.globalAlpha = o.alfa || 0.93; ctx.fill(); ctx.globalAlpha = 1;
  }
  if (o.semLinha) return;
  for (let p = 0; p < 2; p++) {
    ctx.beginPath();
    pts.forEach((q, i) => {
      const k = i * 4 + p * 1000;
      const x = q[0] + tr(k) * treme * 2.2, y = q[1] + tr(k + 1) * treme * 2.2;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    if (fechado) ctx.closePath();
    ctx.strokeStyle = cor; ctx.lineWidth = p ? larg * 0.55 : larg; ctx.globalAlpha = p ? 0.45 : 1;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function oval(cx, cy, rx, ry, n = 16, rot = 0) {
  const a = [], c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i < n; i++) {
    const t = i / n * Math.PI * 2, x = Math.cos(t) * rx, y = Math.sin(t) * ry;
    a.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return a;
}
function retPts(x, y, w, h, seg = 14) {
  const a = [], nx = Math.max(1, Math.round(w / seg)), ny = Math.max(1, Math.round(h / seg));
  for (let i = 0; i < nx; i++) a.push([x + w * i / nx, y]);
  for (let i = 0; i < ny; i++) a.push([x + w, y + h * i / ny]);
  for (let i = nx; i > 0; i--) a.push([x + w * i / nx, y + h]);
  for (let i = ny; i > 0; i--) a.push([x, y + h * i / ny]);
  return a;
}
function risco(x1, y1, x2, y2, o = {}) {
  traco([[x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2], [x2, y2]], { ...o, fechado: false });
}
function bolinha(x, y, r, cor, o = {}) { traco(oval(x, y, r, r, 8), { fill: cor, larg: 1.2, treme: 0.4, ...o }); }
function olho(x, y, rx, ry, cor = '#222') {
  traco(oval(x, y, rx, ry, 9), { fill: cor, larg: 1, treme: 0.35, cor: '#222' });
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - rx * 0.3, y - ry * 0.35, Math.max(0.8, rx * 0.4), 0, 7); ctx.fill();
}
function coracaoPts(x, y, s) {
  const a = [];
  for (let i = 0; i < 18; i++) {
    const t = i / 18 * Math.PI * 2;
    a.push([x + 16 * Math.pow(Math.sin(t), 3) * s / 16,
            y - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s / 16]);
  }
  return a;
}
// texto escrito à mão (com contorno)
function escreve(txt, x, y, tam, o = {}) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate((o.rot || 0) + tr(77) * 0.04);
  ctx.font = `${tam}px ${FONTE}`; ctx.textAlign = o.alinha || 'center'; ctx.textBaseline = 'middle';
  if (o.contorno) { ctx.lineWidth = o.contornoLarg || 5; ctx.strokeStyle = o.contorno; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); }
  ctx.fillStyle = o.cor || TRACO; ctx.fillText(txt, 0, 0);
  ctx.restore();
}

// ---- som (lápis riscando e uns bipes) ----
let AC = null;
function audio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} return AC; }
function som(f1, f2, dur, tipo = 'square', vol = 0.06) {
  const a = audio(); if (!a) return;
  try {
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
    o.type = tipo; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) {}
}
function rabiscoSom(dur = 0.09, freq = 2500, vol = 0.12) {
  const a = audio(); if (!a) return;
  try {
    const n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2; g.gain.value = vol;
    s.connect(f).connect(g).connect(a.destination); s.start();
  } catch (e) {}
}
