// POKÉMON PAPER — LIVRO 2, páginas 8, 9 e 10 (internas 26, 27, 28): os 3 PÁSSAROS LENDÁRIOS (escolha dele).
// 8 PICO CONGELADO — ARTICUNO: o gelo cresce das bordas do papel; se chegar em você, CONGELA.
// 9 USINA DE ENERGIA — ZAPDOS: eletrifica um botão do menu; se escolher ele, leva CHOQUE.
// 10 MONTE DAS CHAMAS — MOLTRES: chuva de fogo; as fogueiras ficam queimando no papel e queimam quem tá perto.
// Depois do MOLTRES: você sai do livro e o DESENHISTA desenha o PORTAL (js/portal.js).

// =========================== bichos ===========================
NOVOS([
  ['delibird', 'DELIBIRD', 24, (t, a) => {
    const b = Math.sin(t * 2.5 + (a.fase || 0)) * 1;
    traco([[-14, -4], [-20, 14], [-6, 20], [-2, 4]], { fill: '#f4f4f4', larg: 1.3 });   // o saco de presentes (rabo)
    traco(oval(2, 4, 11, 13, 14), { fill: '#e3364a' }); traco(oval(4, 8, 7, 8, 12), { fill: '#f4f4f4', larg: 1 });
    for (const s2 of [-1, 1]) traco(retPts(s2 * 4 - 1.5, 16, 3, 6, 3), { fill: '#f0b030', larg: 0.8 });
    ctx.translate(0, b);
    traco(oval(4, -12, 8, 7, 12), { fill: '#e3364a' }); traco(oval(7, -11, 4, 4, 10), { fill: '#f4f4f4', larg: 0.8 });
    traco([[10, -10], [18, -9], [10, -7]], { fill: '#f0b030', larg: 0.8 }); olho(7, -13, 1, 1.4);
  }, { hp: 52, atk: 26, xp: 580, trava: { chance: 0.2, txt: 'CONGELOU 🧊' } }],
  ['sneasel', 'SNEASEL', 22, (t, a) => {
    const b = Math.sin(t * 3 + (a.fase || 0)) * 1.5;
    for (const s2 of [-1, 1]) traco([[s2 * 4, 12], [s2 * 6, 22], [s2 * 1, 20]], { fill: '#2a3a4a', larg: 1 });
    traco(oval(0, 4, 9, 11, 12), { fill: '#2a3a4a' }); traco(oval(0, 6, 5, 6, 10), { fill: '#f0e0b0', larg: 0.8 });
    for (const s2 of [-1, 1]) { traco([[s2 * 8, 0], [s2 * 16, 4 + b], [s2 * 10, 6]], { fill: '#2a3a4a', larg: 1 }); for (const k of [0, 1, 2]) risco(s2 * 16, 4 + b + k * 2, s2 * 20, 2 + b + k * 2, { larg: 1, cor: '#f4f4f4' }); }
    traco(oval(0, -12, 9, 8, 12), { fill: '#2a3a4a' });
    traco([[4, -18], [10, -32], [6, -16]], { fill: '#e3364a', larg: 1 }); traco([[-6, -18], [-10, -26], [-2, -18]], { fill: '#2a3a4a', larg: 1 });
    traco(oval(3, -12, 2.4, 1.6, 8), { fill: '#f8d030', larg: 0.7 }); bolinha(3.5, -12, 0.8, '#e3364a', { semLinha: true });
  }, { hp: 50, atk: 27, xp: 570 }],
  ['seel', 'SEEL', 16, (t, a) => {
    const b = Math.sin(t * 2 + (a.fase || 0)) * 1;
    traco([[-24, 10], [-30, 4], [-30, 16]], { fill: '#e8eef4', larg: 1.2 });
    traco(oval(-4, 6, 20, 10, 16), { fill: '#e8eef4' }); traco([[0, 12], [6, 18], [10, 12]], { fill: '#e8eef4', larg: 1 });
    ctx.translate(0, b); traco(oval(14, -4, 9, 8, 12), { fill: '#e8eef4' }); traco([[12, -12], [14, -18], [16, -12]], { fill: '#d8e0ea', larg: 0.8 });
    traco(oval(22, -2, 4, 3, 8), { fill: '#f4d8d8', larg: 0.8 }); olho(16, -6, 1.2, 1.6);
  }, { hp: 54, atk: 26, xp: 575 }],
  ['articuno', 'ARTICUNO', 44, (t, a) => desPassaro(t, a, 'articuno')],
  ['elekid', 'ELEKID', 22, (t, a) => {
    const b = Math.sin(t * 4 + (a.fase || 0)) * 1.5;
    for (const s2 of [-1, 1]) traco(retPts(s2 * 5 - 2.5, 12, 5, 8, 4), { fill: '#3a3a3a', larg: 1 });
    traco(oval(0, 4, 10, 10, 14), { fill: '#f8d030' }); for (const y of [0, 6]) risco(-9, y, 9, y, { larg: 2, cor: '#3a3a3a' });
    for (const s2 of [-1, 1]) traco([[s2 * 9, -2], [s2 * 18, 4 + b], [s2 * 12, 8]], { fill: '#f8d030', larg: 1 });
    traco(oval(0, -12, 9, 8, 12), { fill: '#f8d030' });
    for (const s2 of [-1, 1]) { risco(s2 * 4, -18, s2 * 8, -26, { larg: 2, cor: '#3a3a3a' }); bolinha(s2 * 8, -27, 2, '#3a3a3a'); }
    traco([[-6, -16], [6, -16], [0, -10]], { fill: '#3a3a3a', larg: 0.8 }); olho(-3, -12, 1.1, 1.5); olho(3, -12, 1.1, 1.5);
  }, { hp: 52, atk: 27, xp: 580, trava: { chance: 0.25, txt: 'FICOU PARALISADO ⚡' } }],
  ['mareep', 'MAREEP', 20, (t, a) => {
    const p = Math.sin(a.passo || 0) * 2;
    for (const x of [-8, -2, 4, 9]) traco(retPts(x - 2, 8 + (x % 2 ? p : -p) * 0.3, 4, 10, 4), { fill: '#3a3a3a', larg: 0.9 });
    for (const [x, y, r] of [[-6, 0, 8], [2, -2, 8], [8, 2, 7], [-2, 6, 8], [6, 6, 7]]) traco(oval(x, y, r, r * 0.9, 10), { fill: '#f6f0d8', larg: 1 });
    traco([[-14, 2], [-22, -2], [-24, 4]], { fechado: false, larg: 1.4, cor: '#3a3a3a' }); bolinha(-24, 4, 3, '#f8d030');
    traco(oval(14, -4, 6, 6, 10), { fill: '#f8d030' }); traco(oval(12, -8, 4, 3, 8), { fill: '#3a3a3a', larg: 0.6 }); olho(16, -4, 1, 1.4);
  }, { hp: 54, atk: 26, xp: 575 }],
  ['plusle', 'PLUSLE', 20, (t, a) => {
    const b = Math.abs(Math.sin(t * 4 + (a.fase || 0))) * -3;
    ctx.translate(0, b);
    traco(oval(0, 6, 8, 9, 12), { fill: '#f6f0e0' });
    for (const s2 of [-1, 1]) traco([[s2 * 6, -2], [s2 * 12, -14], [s2 * 10, -2]], { fill: '#f6f0e0', larg: 1 });
    traco(oval(0, -8, 9, 8, 12), { fill: '#f6f0e0' });
    for (const s2 of [-1, 1]) { traco([[s2 * 4, -14], [s2 * 10, -26], [s2 * 9, -12]], { fill: '#e3364a', larg: 1 }); traco(oval(s2 * 6, -5, 2.4, 2.4, 8), { fill: '#e3364a', larg: 0.6 }); }
    escreve('+', 0, 6, 12, { cor: '#e3364a' }); olho(-3, -9, 1, 1.4); olho(3, -9, 1, 1.4);
  }, { hp: 50, atk: 27, xp: 570 }],
  ['zapdos', 'ZAPDOS', 44, (t, a) => desPassaro(t, a, 'zapdos')],
  ['ponyta', 'PONYTA', 24, (t, a) => {
    const p = Math.sin(a.passo || t * 4) * 2, ch = Math.sin(t * 9 + (a.fase || 0));
    for (const [x, s2] of [[-10, 1], [-4, -1], [6, 1], [11, -1]]) traco(retPts(x - 1.8, 6 + s2 * p * 0.3, 3.6, 14, 3), { fill: '#f6eccc', larg: 0.9 });
    traco(oval(0, 2, 14, 8, 12), { fill: '#f6eccc' });
    traco([[-14, 0], [-24, -6 + ch], [-20, 2], [-26, 6], [-14, 4]], { fill: '#f07a2a', larg: 1 });
    traco([[8, -4], [14, -16], [22, -14], [16, -2]], { fill: '#f6eccc', larg: 1.2 }); traco(oval(20, -14, 5, 4, 10), { fill: '#f6eccc' });
    traco([[2, -6], [6, -18 + ch * 2], [10, -10], [14, -22 - ch], [16, -12]], { fill: '#f8a030', larg: 1 });
    olho(20, -16, 1, 1.4);
  }, { hp: 56, atk: 28, xp: 590 }],
  ['growlithe', 'GROWLITHE', 20, (t, a) => {
    const p = Math.sin(a.passo || 0) * 2;
    for (const [x, s2] of [[-8, 1], [-3, -1], [5, 1], [10, -1]]) traco(retPts(x - 2, 8 + s2 * p * 0.3, 4, 10, 4), { fill: '#f08a3a', larg: 0.9 });
    traco(oval(0, 4, 13, 8, 12), { fill: '#f08a3a' }); for (const x of [-6, 0, 6]) risco(x, -2, x + 2, 4, { larg: 1.6, cor: '#2b2b2b' });
    traco([[-12, 0], [-20, -6], [-14, 4]], { fill: '#f6e8c8', larg: 1 });
    traco(oval(14, -6, 8, 7, 12), { fill: '#f08a3a' }); traco([[8, -12], [12, -18], [16, -10]], { fill: '#f6e8c8', larg: 1 });
    traco(oval(20, -4, 3, 2.4, 8), { fill: '#f6e8c8', larg: 0.7 }); olho(15, -7, 1.1, 1.5);
  }, { hp: 58, atk: 28, xp: 595 }],
  ['vulpix', 'VULPIX', 20, (t, a) => {
    const rb = Math.sin(t * 2 + (a.fase || 0));
    for (let i = 0; i < 6; i++) traco([[-8, 0], [-20 - i * 2, -14 + i * 4 + rb * 2], [-12, 2]], { fill: '#e8703a', larg: 0.9 });   // 6 rabos
    for (const x of [-6, 0, 6]) traco(retPts(x - 1.6, 6, 3.2, 10, 3), { fill: '#c8602a', larg: 0.8 });
    traco(oval(0, 2, 10, 7, 12), { fill: '#c8602a' });
    traco(oval(10, -8, 7, 6, 12), { fill: '#c8602a' }); for (const dx of [-3, 4]) traco([[10 + dx - 3, -12], [10 + dx, -20], [10 + dx + 3, -12]], { fill: '#c8602a', larg: 0.9 });
    traco([[6, -14], [10, -10], [14, -14]], { fill: '#f0a050', larg: 0.8 }); olho(12, -8, 1, 1.4);
  }, { hp: 54, atk: 29, xp: 590 }],
  ['moltres', 'MOLTRES', 44, (t, a) => desPassaro(t, a, 'moltres')],
]);
FORCA.articuno = { hp: 440, atk: 29, xp: 9500, pagina: 26, chama: ['sneasel', 'delibird'], gelo: true };
FORCA.zapdos = { hp: 460, atk: 30, xp: 10000, pagina: 27, chama: ['elekid', 'plusle'], eletrico: true };
FORCA.moltres = { hp: 480, atk: 31, xp: 11000, pagina: 28, chama: ['ponyta', 'vulpix'], chuvaFogo: true };

// os 3 pássaros, desenhados igual às artes oficiais (corpo de pássaro grande de asas abertas)
function desPassaro(t, a, qual) {
  const bate = Math.sin(t * 3.2) * 0.22, b = Math.sin(t * 1.6) * 4;
  const C = {
    articuno: { corpo: '#7ab8e8', asa: '#5a9ad8', peito: '#c8e8ff', bico: '#8a9ab0', olho: '#e3364a', pernas: '#8a9ab0' },
    zapdos: { corpo: '#f8d030', asa: '#f0c020', peito: '#f8d030', bico: '#e88a2a', olho: '#2b2b2b', pernas: '#e88a2a' },
    moltres: { corpo: '#f8c050', asa: '#f8a030', peito: '#f8c860', bico: '#d8a050', olho: '#2b2b2b', pernas: '#c88a3a' },
  }[qual];
  ctx.translate(0, b - 10);
  // brilho / aura
  ctx.save(); ctx.globalAlpha = 0.25 + Math.sin(t * 3) * 0.08;
  const g = ctx.createRadialGradient(0, -10, 5, 0, -10, 80); g.addColorStop(0, qual === 'articuno' ? '#d8f0ff' : qual === 'zapdos' ? '#fff6a0' : '#ffb060'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(-80, -90, 160, 160); ctx.restore();
  // rabo
  if (qual === 'articuno') for (let i = 0; i < 3; i++) traco([[-8, 10], [-30 - i * 6, 30 + i * 8 + Math.sin(t * 2 + i) * 3], [-24 - i * 6, 34 + i * 8], [-4, 14]], { fill: C.asa, larg: 1.2 });
  else if (qual === 'zapdos') traco([[-6, 10], [-22, 30], [-14, 26], [-18, 40], [-6, 26], [-4, 14]], { fill: '#2b2b2b', larg: 1.2 });
  else for (let i = 0; i < 4; i++) { const ch = Math.sin(t * 9 + i) * 3; traco([[-6, 8], [-24 - i * 4, 22 + i * 6 + ch], [-14 - i * 3, 22 + i * 7], [-28 - i * 3, 36 + i * 4 + ch], [-4, 14]], { fill: i % 2 ? '#f86a2a' : '#f8a030', larg: 1 }); }
  // asas
  for (const s2 of [-1, 1]) {
    ctx.save(); ctx.scale(s2, 1); ctx.rotate(-bate);
    if (qual === 'zapdos') traco([[6, -6], [24, -30], [26, -18], [40, -38], [38, -20], [54, -30], [44, -6], [56, -4], [30, 4], [8, 6]], { fill: C.asa, larg: 1.6 });
    else if (qual === 'moltres') { traco([[6, -6], [34, -34], [62, -40], [50, -20], [30, 2], [8, 6]], { fill: C.asa, larg: 1.6 }); for (let i = 0; i < 5; i++) { const ch = Math.sin(t * 10 + i * 1.3) * 3; traco([[20 + i * 8, -16 - i * 4], [26 + i * 8, -34 - i * 4 + ch], [30 + i * 8, -18 - i * 4]], { fill: i % 2 ? '#f86a2a' : '#f8d040', larg: 0.9 }); } }
    else { traco([[6, -6], [30, -26], [58, -30], [54, -18], [62, -10], [40, -4], [50, 2], [26, 4], [8, 6]], { fill: C.asa, larg: 1.6 }); for (let i = 0; i < 3; i++) risco(26 + i * 10, -18 + i * 2, 34 + i * 10, -6 + i * 2, { larg: 0.8, cor: '#3a78b8' }); }
    ctx.restore();
  }
  // pernas
  for (const s2 of [-1, 1]) { risco(s2 * 5, 16, s2 * 7, 30, { larg: 2.4, cor: C.pernas }); for (const k of [-1, 0, 1]) risco(s2 * 7, 30, s2 * 7 + k * 4, 34, { larg: 1.4, cor: C.pernas }); }
  // corpo
  traco(oval(0, 4, 12, 16, 16), { fill: C.corpo }); traco(oval(2, 6, 7, 11, 12), { fill: C.peito, larg: 0.9 });
  if (qual === 'zapdos') for (let i = 0; i < 4; i++) traco([[-10 + i * 5, -8], [-12 + i * 5, -2], [-7 + i * 5, -4]], { fill: C.corpo, larg: 0.8 });
  // pescoço e cabeça
  traco([[2, -8], [8, -24], [14, -22], [10, -6]], { fill: C.corpo, larg: 1.3 });
  traco(oval(12, -28, 7, 6, 12), { fill: C.corpo });
  if (qual === 'articuno') { traco([[8, -34], [6, -46], [12, -38], [14, -48], [16, -34]], { fill: '#2a6ab8', larg: 1 }); }
  else if (qual === 'zapdos') { for (let i = 0; i < 4; i++) traco([[6 + i * 3, -32], [2 + i * 4, -44 - (i % 2) * 4], [10 + i * 3, -33]], { fill: C.corpo, larg: 0.9 }); }
  else { for (let i = 0; i < 4; i++) { const ch = Math.sin(t * 10 + i) * 2; traco([[6 + i * 3, -32], [4 + i * 4 + ch, -48 - (i % 2) * 6], [10 + i * 3, -33]], { fill: i % 2 ? '#f86a2a' : '#f8d040', larg: 0.9 }); } }
  traco([[17, -30], [qual === 'zapdos' ? 30 : 26, -28], [17, -25]], { fill: C.bico, larg: 1.1 });
  traco(oval(14, -30, 2, 1.6, 8), { fill: C.olho === '#e3364a' ? '#e3364a' : '#f6f6f6', larg: 0.7 }); bolinha(14.4, -30, 0.8, '#1b1b1b', { semLinha: true });
  if (qual !== 'articuno') risco(11, -33, 17, -31, { larg: 1.6 });
}

// =========================== efeitos ===========================
// ARTICUNO: gelo das bordas pra dentro
TURNO_CHEFE.gelo = function* (a, e) {
  bat.geloL = Math.min(200, (bat.geloL || 10) + 30);
  bat.geloSeed = bat.geloSeed || Math.random() * 99;
  msg('O ARTICUNO CONGELOU MAIS O PAPEL! ❄️', 1.6); rabiscoSom(0.8, 3200, 0.15); som(1800, 900, 0.6, 'sine', 0.05);
  yield* espera(1.3);
  const dist = H - (e.y0 + 6);   // o gelo vem de baixo até seus pés
  if (bat.geloL > dist) { yield* dorL2(e, 8, 'O GELO CHEGOU EM VOCÊ! 🧊'); bat.congelado = 'CONGELOU 🧊'; }
};
EFEITOS_DESENHO.push(b => {
  if (!b.geloL) return;
  const L = b.geloL, s = b.geloSeed || 1;
  ctx.save();
  const borda = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); };
  const lados = [];
  // 4 bordas com cristais pontudos
  const fazer = (n, f) => { const p = []; for (let i = 0; i <= n; i++) { const u = i / n, sp = (i % 2 ? 1 : 0.55) * (0.7 + h2(i, s | 0) * 0.6); p.push(f(u, sp)); } return p; };
  lados.push([[0, 0], ...fazer(40, (u, k) => [u * W, L * 0.55 * k]), [W, 0]]);
  lados.push([[0, H], ...fazer(40, (u, k) => [u * W, H - L * k]), [W, H]]);
  lados.push([[0, 0], ...fazer(24, (u, k) => [L * 0.6 * k, u * H]), [0, H]]);
  lados.push([[W, 0], ...fazer(24, (u, k) => [W - L * 0.6 * k, u * H]), [W, H]]);
  for (const p of lados) {
    borda(p);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(225,245,255,0.82)'); g.addColorStop(1, 'rgba(190,225,250,0.82)');
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(120,180,230,0.5)'; ctx.lineWidth = 1;
  for (let i = 0; i < 30; i++) { const x = h2(i, 71) * W, y = H - h2(71, i) * L * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y - 14); ctx.moveTo(x, y); ctx.lineTo(x - 8, y - 14); ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < 40; i++) { const x = (h2(i, 91) * W + tempo * 30) % W, y = (h2(91, i) * H + tempo * 60) % H; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(x, y, 1.5 + i % 3, 0, 7); ctx.fill(); }
});
// ZAPDOS: eletrifica um botão do menu
TURNO_CHEFE.eletrico = function* (a, e) {
  bat.eletrico = Math.floor(Math.random() * 4);
  msg(`O ZAPDOS ELETRIFICOU O BOTÃO ${OPCOES[bat.eletrico]}! ⚡ (se apertar, leva choque)`, 2);
  for (let i = 0; i < 4; i++) { som(2200, 400, 0.08, 'sawtooth', 0.05); yield* espera(0.1); }
  yield* espera(1);
};
window.aoEscolher = function (sel) {
  if (!bat || bat.eletrico == null || bat.eletrico !== sel) return true;
  G.pv = Math.max(0, G.pv - 10); bat.eu.treme = 0.6; numero(bat.eu.x, bat.eu.y - 90, 10, '#f8d030');
  msg('ZZZAP! Era o botão eletrificado! ⚡', 1.4); som(2400, 200, 0.4, 'sawtooth', 0.08); bat.choqueT = 0.5;
  bat.eletrico = null;
  return true;   // o choque dói, mas a ação acontece
};
EFEITOS_DESENHO.push(b => {
  if (b.choqueT > 0) { b.choqueT -= DT; ctx.fillStyle = `rgba(255,250,180,${b.choqueT})`; ctx.fillRect(0, 0, W, H); }
});
const _desenharBatalhaL2c = desenharBatalha;
desenharBatalha = function () {
  _desenharBatalhaL2c();
  if (bat && bat.eletrico != null && bat.fase === 'menu') {   // faíscas em cima do botão eletrificado
    const x = 120 + bat.eletrico * 135, y = 470;
    ctx.save(); ctx.strokeStyle = '#f8e040'; ctx.lineWidth = 2.5; ctx.shadowColor = '#fff6a0'; ctx.shadowBlur = 12;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); let px = x - 58 + Math.random() * 116, py = y - 40; ctx.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (Math.random() - 0.5) * 30; py += 16; ctx.lineTo(px, py); } ctx.stroke(); }
    ctx.restore();
    escreve('⚡', x + 48, y - 36, 26);
  }
};
// MOLTRES: chuva de fogo que deixa fogueiras no papel
TURNO_CHEFE.chuvaFogo = function* (a, e) {
  bat.fogueiras = bat.fogueiras || [];
  msg('O MOLTRES FEZ CHOVER FOGO! 🔥', 1.4); som(300, 80, 0.8, 'sawtooth', 0.06);
  for (let i = 0; i < 2; i++) {
    const x = 120 + Math.random() * 720, y = 360 + Math.random() * 150;
    bat.bolaFogo = { x, y, t: 0 };
    while (bat.bolaFogo && bat.bolaFogo.t < 0.5) { bat.bolaFogo.t += DT; yield; }
    bat.fogueiras.push({ x, y, f: Math.random() * 9 }); bat.bolaFogo = null; som(150, 50, 0.4, 'sawtooth', 0.07);
  }
  const perto = bat.fogueiras.filter(f => Math.abs(f.x - e.x) < 90 && Math.abs(f.y - e.y0) < 80).length;
  if (perto) yield* dorL2(e, perto * 4, `${perto} fogueira${perto > 1 ? 's' : ''} do seu lado te queimou! 🔥`);
  else yield* espera(0.5);
};
EFEITOS_DESENHO.push(b => {
  if (b.fogueiras) for (const f of b.fogueiras) {   // fogo realista (mesmas chamas do GROUDON)
    ctx.save(); ctx.fillStyle = 'rgba(30,20,10,0.5)'; ctx.beginPath(); ctx.ellipse(f.x, f.y + 2, 30, 8, 0, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 12; i++) { const k = ((tempo * 1.4 + i / 12 + f.f) % 1), r = 22 * (1 - k * 0.6); ctx.globalAlpha = (1 - k) * 0.9; ctx.drawImage(SPR_CHAMA, f.x + Math.sin(tempo * 6 + i * 2 + f.f) * 10 - r * 0.75, f.y - k * 70 - r * 1.35, r * 1.5, r * 2.7); }
    ctx.restore();
  }
  if (b.bolaFogo) { const B = b.bolaFogo, k = B.t / 0.5, y = -40 + (B.y + 40) * k; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.9 - i * 0.12; ctx.drawImage(SPR_CHAMA, B.x - 20 + i * 2, y - 40 - i * 18, 40, 70); } ctx.restore(); }
});
INICIO_BATALHA.push(b => { if (b.ini.some(e => e.chuvaFogo) && window.mao3d) window.mao3d.carregar(); });

// =========================== decoração ===========================
DECOR.picogelo = (x, y) => { traco([[x - 120, y], [x - 30, y - 220], [x + 10, y - 190], [x + 60, y - 260], [x + 140, y]], { fill: '#e0eef8', larg: 2.2 }); traco([[x - 30, y - 220], [x - 10, y - 170], [x + 10, y - 190], [x + 60, y - 260], [x + 40, y - 200]], { fill: '#ffffff', larg: 1.2 }); };
DECOR.torreluz = (x, y) => {
  traco([[x - 40, y], [x - 16, y - 260], [x + 16, y - 260], [x + 40, y]], { fill: '#8a8e98', larg: 2 });
  for (let i = 1; i < 7; i++) risco(x - 40 + i * 4, y - i * 36, x + 40 - i * 4, y - i * 36 - 4, { larg: 1, cor: '#5a5e68' });
  if (h2(x | 0, Math.floor(tempo * 3)) > 0.7) { ctx.save(); ctx.strokeStyle = '#f8f0a0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 260); ctx.lineTo(x + 30, y - 320); ctx.lineTo(x - 10, y - 380); ctx.stroke(); ctx.restore(); }
};
DECOR.vulcaozinho = (x, y) => DECOR.vulcao(x, y, 1.2);
DESENHO_COISA.iglucura = (x, y) => { traco([[x - 40, y], [x - 36, y - 30], [x, y - 46], [x + 36, y - 30], [x + 40, y]], { fill: '#f4f8ff', larg: 2 }); traco(retPts(x - 10, y - 24, 20, 24, 8), { fill: '#3a5a7a', larg: 1.6 }); };
DESENHO_COISA.tomada = (x, y) => { traco(retPts(x - 24, y - 50, 48, 46, 8), { fill: '#f4f4f4', larg: 2 }); for (const dx of [-8, 8]) traco(retPts(x + dx - 2, y - 36, 4, 12, 2), { fill: '#2b2b2b', larg: 0.6 }); escreve('⚡', x, y - 14, 14, { cor: '#f8d030' }); };

// =========================== as 3 páginas ===========================
paginaPadrao({ pag: 26, voltar: { area: 'pixel3', x: 1750 }, proxima: { area: 'usina1', txt: 'LIVRO 2 · PÁGINA 9: USINA DE ENERGIA' },
  areas: [
    { id: 'gelado1', dados: { nome: 'TRILHA CONGELADA', ceu: '#d8ecfa', linha: '#bcd8f0', morro: ['#e8f2fa', '#d0e2f2'], chao: '#f4f8ff', risca: '#c8dcf0', neve: true, gelo: [[500, 900]],
      decor: [['placa', 110, 25, 'PICO CONGELADO'], ['pinheiro', 300, 4], ['picogelo', 650, 0], ['cristal', 950, 6], ['pinheiro', 1250, 120], ['picogelo', 1550, 0], ['placa', 1840, 25, 'GELEIRA →']],
      vagantes: [[600, 80, 1, 'seel'], [1050, 40, 2, 'delibird'], [1450, 110, 2, 'sneasel']] } },
    { id: 'gelado2', dados: { nome: 'GELEIRA DOS VENTOS', ceu: '#c8e0f4', linha: '#a8c8e8', morro: ['#d8e8f6', '#c0d6ec'], chao: '#eef6ff', risca: '#b8d0e8', neve: true, nevasca: true, vento: 180,
      decor: [['placa', 110, 25, 'GELEIRA DOS VENTOS'], ['cristal', 400, 4], ['picogelo', 800, 0], ['cristal', 1200, 125], ['pinheiro', 1600, 6], ['placa', 2040, 25, 'PICO →']],
      vagantes: [[500, 60, 2, 'sneasel'], [900, 100, 2, 'seel'], [1300, 40, 3, 'delibird']] } },
    { id: 'gelado3', dados: { nome: 'NINHO DO ARTICUNO', ceu: '#a8c8e8', linha: '#88b0d8', morro: ['#c0d6ec', '#a8c4e0'], chao: '#e8f2fc', risca: '#a8c4e0', neve: true,
      decor: [['placa', 110, 25, 'NINHO DO ARTICUNO'], ['cristal', 400, 4], ['picogelo', 750, 0], ['cristal', 1100, 6], ['cristal', 1820, 4]],
      vagantes: [[550, 70, 3, 'delibird'], [950, 110, 2, 'sneasel']] } },
  ],
  guia: { esp: 'delibird', falas: ['Brrr! Delii! Bem-vindo ao PICO CONGELADO!', 'Aqui mora o primeiro dos 3 PÁSSAROS LENDÁRIOS: o ARTICUNO.', 'Ele congela o papel das bordas pra dentro. Se o gelo chegar no seu pé... você vira picolé!'] },
  meowth: ['Miau! Brrr! Até meu bigode congelou!', 'Compra rápido!'],
  desafios: [{ time: ['seel', 'seel', 'delibird'], fala: ['Arf arf! A gente desliza no gelo!', 'Batalha?'], depois: ['Arf... pode passar.'] },
             { time: ['sneasel', 'sneasel', 'delibird'], fala: ['Ninguém sobe no ninho do ARTICUNO!'], depois: ['...tá bom, vai.'] }],
  chefe: { id: 'articuno', tam: 1.6, grito: 'KYAAAAH!! ❄️',
    antes: ['...', '(Um pássaro azul enorme pousa no pico. A neve para no ar.)', 'KYAAAH... VOCÊ É O DESENHO QUE VENCEU A MÃO? MOSTRE.'],
    depois: ['...', '(O ARTICUNO abre as asas e voa pro céu, deixando um rastro de neve brilhando.)'] },
  cura: { desenho: 'iglucura', txt: 'Você se esquentou no iglu! PV e PE cheios! 🏠' },
  respawn: ['Delii! Você congelou! Te descongelei na TRILHA.', 'O iglu cura você. Tenta de novo!'],
  fim: ['Você venceu o ARTICUNO, o pássaro do gelo!', 'Lá embaixo tem uma usina cheia de raios... a PÁGINA 9 é a USINA DE ENERGIA! ⚡'],
});
paginaPadrao({ pag: 27, voltar: { area: 'gelado3', x: 1750 }, proxima: { area: 'chamas1', txt: 'LIVRO 2 · PÁGINA 10: MONTE DAS CHAMAS' },
  areas: [
    { id: 'usina1', dados: { nome: 'PÁTIO DA USINA', ceu: '#c8ccd8', linha: '#b0b6c4', morro: ['#8a90a0', '#7a8090'], chao: '#b8b8bc', risca: '#98989c',
      decor: [['placa', 110, 25, 'USINA DE ENERGIA'], ['torreluz', 350, 0], ['engrenagem', 650, 0, 50], ['torreluz', 950, 0], ['esteira', 1250, 120], ['torreluz', 1600, 0], ['placa', 1840, 25, 'GERADORES →']],
      vagantes: [[600, 80, 1, 'mareep'], [1050, 40, 2, 'elekid'], [1450, 110, 2, 'plusle']] } },
    { id: 'usina2', dados: { nome: 'SALA DOS GERADORES', ceu: '#3a3e4a', linha: '#4a4e5a', morro: ['#4a4e5a', '#3a3e4a'], chao: '#8a8a90', risca: '#6a6a70', noite: true, tempestade2: true,
      decor: [['placa', 110, 25, 'SALA DOS GERADORES'], ['engrenagem', 400, 0, 70], ['torreluz', 750, 0], ['engrenagem', 1100, 0, 60], ['torreluz', 1450, 0], ['placa', 2040, 25, 'TELHADO →']],
      vagantes: [[500, 60, 2, 'elekid'], [900, 100, 2, 'plusle'], [1300, 40, 3, 'mareep']] } },
    { id: 'usina3', dados: { nome: 'TELHADO DA USINA', ceu: '#2a2e3a', linha: '#3a3e4a', morro: ['#3a3e4a', '#2a2e3a'], chao: '#7a7a80', risca: '#5a5a60', noite: true, tempestade2: true,
      decor: [['placa', 110, 25, 'TELHADO'], ['torreluz', 400, 0], ['pararaio', 750, 6], ['torreluz', 1100, 0], ['pararaio', 1820, 4]],
      vagantes: [[550, 70, 3, 'plusle'], [950, 110, 2, 'elekid']] } },
  ],
  guia: { esp: 'plusle', falas: ['Plus plus! Que bom que você veio!', 'O ZAPDOS pousou no telhado e a usina ficou doida!', 'Na luta ele ELETRIFICA um botão do menu. Se você escolher aquele botão: ZZZAP! Olha as faíscas!'] },
  meowth: ['MIAU! Meu pelo tá em pé de tanta eletricidade!', 'Compra alguma coisa!'],
  desafios: [{ time: ['mareep', 'mareep', 'mareep'], fala: ['Méééé! A gente é a lã que dá choque!', 'Batalha?'], depois: ['Mééé... descarregou.'] },
             { time: ['elekid', 'plusle', 'elekid'], fala: ['BZZT! O ZAPDOS é o nosso chefe!'], depois: ['Bzz... pode subir.'] }],
  chefe: { id: 'zapdos', tam: 1.6, grito: 'GYAAAAAZZZ!! ⚡',
    antes: ['...', '(Raios caem em volta de um pássaro amarelo de penas pontudas.)', 'GYAAZ! ESCOLHA COM CUIDADO... UM DOS SEUS BOTÕES VAI DAR CHOQUE!'],
    depois: ['...', '(O ZAPDOS solta um raio pro céu e vai embora voando.)'] },
  cura: { desenho: 'tomada', txt: 'Você se recarregou na tomada! PV e PE cheios! 🔌' },
  respawn: ['Plus! Você levou choque demais! Te trouxe pro PÁTIO.', 'A tomada cura você. Tenta de novo!'],
  fim: ['Você venceu o ZAPDOS, o pássaro do trovão!', 'Lá longe tem uma montanha pegando fogo... a PÁGINA 10 é o MONTE DAS CHAMAS! 🔥'],
});
paginaPadrao({ pag: 28, voltar: { area: 'usina3', x: 1750 }, proxima: { area: 'saida2', txt: 'FORA DO LIVRO 2' },
  areas: [
    { id: 'chamas1', dados: { nome: 'ENCOSTA DAS CHAMAS', ceu: '#f8c890', linha: '#e8ac70', morro: ['#c86a3a', '#a85a30'], chao: '#d89a6a', risca: '#a86a40', brasas: true,
      decor: [['placa', 110, 25, 'MONTE DAS CHAMAS'], ['rochafogo', 300, 4], ['vulcaozinho', 650, 0], ['lava', 950, 110, 90], ['rochafogo', 1300, 6], ['lava', 1600, 120, 70], ['placa', 1840, 25, 'CRATERA →']],
      vagantes: [[600, 80, 1, 'ponyta'], [1050, 40, 2, 'growlithe'], [1450, 110, 2, 'vulpix']] } },
    { id: 'chamas2', dados: { nome: 'CAMINHO DE BRASA', ceu: '#e8945a', linha: '#d87a44', morro: ['#a84a2a', '#8a3a20'], chao: '#b87a50', risca: '#8a5a30', brasas: true,
      decor: [['placa', 110, 25, 'CAMINHO DE BRASA'], ['lava', 400, 60, 140], ['rochafogo', 750, 6], ['lava', 1100, 120, 110], ['vulcaozinho', 1500, 0], ['placa', 2040, 25, 'TOPO →']],
      vagantes: [[500, 60, 2, 'vulpix'], [900, 100, 2, 'ponyta'], [1300, 40, 3, 'growlithe']] } },
    { id: 'chamas3', dados: { nome: 'TOPO DO MONTE', ceu: '#8a3a2a', linha: '#a04a30', morro: ['#6a2a1e', '#501e14'], chao: '#8a5a44', risca: '#6a3a2a', brasas: true, queimado: 18,
      decor: [['placa', 110, 25, 'TOPO DO MONTE'], ['lava', 400, 120, 120], ['rochafogo', 700, 4], ['lava', 1000, 50, 140], ['rochafogo', 1820, 6]],
      vagantes: [[550, 70, 3, 'growlithe'], [950, 110, 2, 'ponyta']] } },
  ],
  guia: { esp: 'vulpix', falas: ['Kyuu! Você chegou na ÚLTIMA PÁGINA do LIVRO 2!', 'Lá no topo mora o último pássaro lendário: o MOLTRES.', 'Ele faz CHOVER FOGO. As fogueiras ficam queimando no papel... fica longe delas!'] },
  meowth: ['Miau! Última loja do LIVRO 2!', 'Leva tudo que der!'],
  desafios: [{ time: ['growlithe', 'growlithe', 'ponyta'], fala: ['AU AU! A gente guarda o monte!', 'Batalha?'], depois: ['Au... boa sorte lá em cima.'] },
             { time: ['ponyta', 'vulpix', 'ponyta'], fala: ['Ninguém chega no MOLTRES!'], depois: ['...pode passar.'] }],
  chefe: { id: 'moltres', tam: 1.6, grito: 'KYAAAAAOOOH!! 🔥',
    antes: ['...', '(As chamas do monte sobem e viram um pássaro de fogo gigante.)', 'EU SOU O ÚLTIMO GUARDIÃO DESTE LIVRO. VAMOS VER SE VOCÊ AGUENTA O CALOR!'],
    depois: ['...', '(O MOLTRES voa pro céu e o monte fica quietinho.)'] },
  cura: { desenho: 'termal', txt: 'Você entrou na fonte termal! PV e PE cheios! ♨️' },
  respawn: ['Kyuu! Você torrou! Te levei pra ENCOSTA.', 'A fonte termal cura você. Tenta de novo!'],
  fim: ['Você venceu o MOLTRES e terminou o LIVRO 2!', 'A página se abriu... e você caiu pra FORA DO LIVRO de novo! ✏️'],
});
// depois do MOLTRES, a cena do PORTAL (js/portal.js)
NPCS.find(n => n.id === 'moltres').cena = 'cenaPortal';
AREAS.pixel3.proxima = { flag: 'porygonz', x: 1800, area: 'gelado1', txt: 'LIVRO 2 · PÁGINA 8: PICO CONGELADO' };
FIM_TEXTO[25] = ['Você venceu o PORYGON-Z e desbugou o papel!', 'Saiu do jogo antigo direto pra neve... a PÁGINA 8 é o PICO CONGELADO! ❄️'];
