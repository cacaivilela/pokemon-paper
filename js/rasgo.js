// POKÉMON PAPER — efeitos dos chefes de cima:
//  RASGO (RAYQUAZA, página 8): o papel rasga de verdade. A tela é cortada por uma linha torta, os dois
//  pedaços se afastam e atrás aparece o ESPAÇO (estrelas). Cada turno = mais um rasgo.
//  INFECÇÃO (DEOXYS, página 9): manchas de DNA alienígena crescem em você e nas bordas da tela.

let rasgoTmp = null, rasgoEspaco = null;

function rasgoFundo() {   // o espaço que aparece atrás do papel
  const c = document.createElement('canvas'); c.width = 960; c.height = 540;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 540); gr.addColorStop(0, '#05040f'); gr.addColorStop(1, '#140a2a');
  g.fillStyle = gr; g.fillRect(0, 0, 960, 540);
  for (let i = 0; i < 260; i++) {
    const x = h2(i, 41) * 960, y = h2(41, i) * 540, r = h2(i, 42) < 0.9 ? 0.8 : 1.8;
    g.fillStyle = h2(i, 43) < 0.2 ? '#ffd8a0' : h2(i, 43) < 0.35 ? '#a0c8ff' : '#ffffff';
    g.globalAlpha = 0.5 + h2(i, 44) * 0.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  g.globalAlpha = 0.25;
  const n = g.createRadialGradient(700, 160, 0, 700, 160, 260); n.addColorStop(0, '#7a3ac0'); n.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = n; g.fillRect(0, 0, 960, 540);
  return c;
}

// cria um rasgo novo. Metade das vezes mira perto de você.
function novoRasgo(lista, px, py) {
  const mira = Math.random() < 0.55;
  const cx = mira ? px + (Math.random() - 0.5) * 60 : 200 + Math.random() * 560, cy = mira ? py + (Math.random() - 0.5) * 60 : 120 + Math.random() * 300;
  const ang = Math.random() * Math.PI, ux = Math.cos(ang), uy = Math.sin(ang);
  const pts = []; let off = 0;
  for (let i = 0; i <= 70; i++) {
    const s = -1200 + i * (2400 / 70);
    off = Math.max(-26, Math.min(26, off + (Math.random() - 0.5) * 16));
    const o = off + (Math.random() - 0.5) * 7;
    pts.push([cx + ux * s - uy * o, cy + uy * s + ux * o]);
  }
  const fibra = pts.map(() => 2 + Math.random() * 4);
  // pegou em você? (distância do ponto até a linha)
  const dist = Math.abs((px - cx) * -uy + (py - cy) * ux);
  const r = { pts, fibra, ux, uy, k: 0, d: 0, alvo: 14 + Math.random() * 10, pegou: dist < 55 };
  lista.push(r);
  return r;
}

function rasgoSom() {
  const a = window.audio && window.audio(); if (!a) return;
  try {
    const dur = 0.9, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) { const k = i / n; const pico = Math.random() < 0.08 ? 1 : 0.35; d[i] = (Math.random() * 2 - 1) * pico * Math.min(1, k * 10) * (1 - k); }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = 0.7; g.gain.value = 0.5;
    s.connect(f).connect(g).connect(a.destination); s.start();
  } catch (e) {}
}

function caminho(pts, dx, dy) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x + dx, y + dy) : ctx.moveTo(x + dx, y + dy)); }

function desenharRasgos(lista) {
  const cv = ctx.canvas;
  if (!rasgoTmp) { rasgoTmp = document.createElement('canvas'); rasgoEspaco = rasgoFundo(); }
  if (rasgoTmp.width !== cv.width || rasgoTmp.height !== cv.height) { rasgoTmp.width = cv.width; rasgoTmp.height = cv.height; }
  const tc = rasgoTmp.getContext('2d');
  for (const r of lista) {
    if (r.k < 1) {   // ainda rasgando: a fenda corre pela folha
      r.k = Math.min(1, r.k + DT * 2.2);
      const ate = Math.floor(r.pts.length * r.k);
      ctx.save();
      caminho(r.pts.slice(0, ate + 1), 0, 0); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.stroke();
      caminho(r.pts.slice(0, ate + 1), 0, 0); ctx.strokeStyle = '#1a1420'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      continue;
    }
    r.d += (r.alvo - r.d) * Math.min(1, DT * 6);
    const nx = -r.uy, ny = r.ux, h = r.d / 2;
    // copia a tela como está
    tc.setTransform(1, 0, 0, 1, 0, 0); tc.clearRect(0, 0, cv.width, cv.height); tc.drawImage(cv, 0, 0);
    ctx.save();
    ctx.drawImage(rasgoEspaco, 0, 0, 960, 540);
    const p0 = r.pts[0], p1 = r.pts[r.pts.length - 1];
    for (const lado of [1, -1]) {
      const dx = nx * h * lado, dy = ny * h * lado;
      ctx.save();
      // sombra do pedaço em cima do espaço
      ctx.beginPath();
      ctx.moveTo(p0[0] + nx * 4000 * lado, p0[1] + ny * 4000 * lado);
      for (const [x, y] of r.pts) ctx.lineTo(x + dx, y + dy);
      ctx.lineTo(p1[0] + nx * 4000 * lado, p1[1] + ny * 4000 * lado);
      ctx.closePath();
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
      ctx.fillStyle = '#fbf6e9'; ctx.fill(); ctx.shadowBlur = 0;
      ctx.clip();
      ctx.drawImage(rasgoTmp, dx, dy, 960, 540);
      ctx.restore();
      // fibrinhas brancas do papel rasgado na beirada
      ctx.save();
      ctx.beginPath();
      r.pts.forEach(([x, y], i) => { const f = r.fibra[i] * (i % 2 ? 1 : 0.4); const X = x + dx - nx * f * lado, Y = y + dy - ny * f * lado; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      for (let i = r.pts.length - 1; i >= 0; i--) ctx.lineTo(r.pts[i][0] + dx, r.pts[i][1] + dy);
      ctx.closePath(); ctx.fillStyle = 'rgba(255,253,245,0.95)'; ctx.fill();
      caminho(r.pts, dx, dy); ctx.strokeStyle = 'rgba(120,110,100,0.5)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
}

// ---------------- INFECÇÃO DO DEOXYS ----------------
function desenharInfeccao(b) {
  const n = b.infec, e = b.eu, pulsa = 0.5 + Math.sin(tempo * 4) * 0.5;
  ctx.save();
  // bordas da tela: células alienígenas
  const g = ctx.createRadialGradient(480, 270, 260 - n * 20, 480, 270, 600);
  g.addColorStop(0, 'rgba(120,20,150,0)'); g.addColorStop(1, `rgba(120,20,150,${0.12 + n * 0.07 + pulsa * 0.05})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 540);
  for (let i = 0; i < n * 14; i++) {
    const lado = i % 4, k = h2(i, 61), fund = 10 + h2(61, i) * (20 + n * 14);
    const x = lado === 0 ? k * 960 : lado === 1 ? 960 - fund : lado === 2 ? k * 960 : fund;
    const y = lado === 0 ? fund : lado === 1 ? k * 540 : lado === 2 ? 540 - fund : k * 540;
    const r = 5 + h2(i, 62) * 9 + Math.sin(tempo * 3 + i) * 1.5;
    ctx.fillStyle = i % 3 ? 'rgba(170,60,200,0.55)' : 'rgba(60,200,190,0.55)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(40,10,50,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,220,255,0.7)'; ctx.beginPath(); ctx.arc(x + 1, y - 1, r * 0.3, 0, 7); ctx.fill();
  }
  // manchas em você + fios de DNA
  for (let i = 0; i < n * 4; i++) {
    const a = h2(i, 71) * Math.PI * 2, rr = 8 + h2(71, i) * 26;
    const x = e.x + Math.cos(a) * rr, y = e.y - 32 + Math.sin(a) * rr * 0.9, r = 3 + h2(i, 72) * 4 + pulsa;
    ctx.fillStyle = i % 2 ? 'rgba(160,40,190,0.75)' : 'rgba(50,190,180,0.75)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = `rgba(200,80,220,${0.5 + pulsa * 0.3})`; ctx.lineWidth = 1.6;
  for (let f = 0; f < n; f++) {
    ctx.beginPath();
    for (let k = 0; k <= 20; k++) { const t = k / 20, x = e.x - 30 + t * 60, y = e.y - 70 + f * 14 + Math.sin(t * 12 + tempo * 5 + f) * 5; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  escreve(`🧬 INFECTADO x${n}`, e.x, e.y - 150, 22, { cor: '#9a2ab0', contorno: '#fff' });
  ctx.restore();
}
