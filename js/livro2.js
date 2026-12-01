// POKÉMON PAPER — LIVRO 2 (10 páginas). Internamente as páginas do livro 2 são 19, 20, 21... (pág. 1 = 19).
// Aqui: a CENA depois de vencer a MÃO ("err... 💡!", ela pega um caderno, desenha, desenha, desenha e faz um
// buraco no SEU formato pra você entrar) + a PÁGINA 1: FÁBRICA DE POKÉBOLAS, chefe KLINKLANG.

// ---------------- a cena ----------------
function balao(txt, x, y, t = 1.6, grande) { bat.balao = { txt, x, y, t, grande }; }
window.cenaLivro2 = function* (replay) {
  bat.fase = 'cena'; bat.vitoria = null;
  const m = bat.ini.find(e => e.mao);
  // a mão volta, devagar
  bat.maoTip = { x: 640, y: 250, z: 260 };
  yield* espera(1.6);
  balao('err...', 760, 120, 2.2); rabiscoSom(0.2, 600, 0.06);
  yield* espera(2.2);
  balao('💡!', 760, 110, 1.8, true); som(1200, 1800, 0.25, 'triangle', 0.07); yield* espera(0.15); som(1600, 2400, 0.3, 'triangle', 0.06);
  bat.ideia = 1.8;
  yield* espera(1.8);
  // pega um caderno novo
  bat.caderno2 = { x: 1200, y: 240, w: 440, h: 300, alvoX: 500, riscos: [] };
  rabiscoSom(0.6, 400, 0.12);
  yield* espera(1.2);
  // desenha, desenha, desenha
  const C = bat.caderno2, x0 = C.alvoX - C.w / 2 + 30, y0 = C.y - C.h / 2 + 30, ww = C.w - 60, hh = C.h - 60;
  const formas = [
    k => [x0 + 20 + k * 120, y0 + 200 - Math.sin(k * Math.PI) * 120],   // morro
    k => [x0 + 300 + Math.cos(k * Math.PI * 2) * 28, y0 + 40 + Math.sin(k * Math.PI * 2) * 28],   // sol
    k => [x0 + 200 + k * 150, y0 + 220 + Math.sin(k * 30) * 6],   // chão
    k => [x0 + 60 + Math.cos(k * Math.PI * 2) * 22, y0 + 130 + Math.sin(k * Math.PI * 2) * 30],   // árvore
    k => [x0 + 60 + k * 2, y0 + 160 + k * 60],
    k => [x0 + 330 + k * 40, y0 + 120 + Math.sin(k * 12) * 20],   // rabisco
  ];
  const falas = ['desenha...', 'desenha...', 'DESENHA!'];
  for (let f = 0; f < formas.length; f++) {
    if (f % 2 === 0) balao(falas[Math.min(2, f / 2)], 820, 110, 1.2);
    const r = []; C.riscos.push(r);
    for (let i = 0; i <= 24; i++) {
      const [x, y] = formas[f](i / 24); bat.maoTip = { x, y, z: 0, rapido: true };
      yield; const p = (window.mao3d && window.mao3d.pronto && bat.maoPonta) || bat.maoTip; if (p && p.z < 10) r.push([p.x, p.y]);
    }
    rabiscoSom(0.25, 1500 + f * 200, 0.12);
    bat.maoTip = { x: formas[f](1)[0], y: formas[f](1)[1], z: 40, rapido: true }; yield* espera(0.12);
  }
  // o buraco no SEU formato
  const bx = C.alvoX, by = C.y + 70;
  balao('...e aqui!', 820, 110, 1.4);
  const r = []; C.riscos.push(r);
  for (let i = 0; i <= 36; i++) { const an = i / 36 * Math.PI * 2; bat.maoTip = { x: bx + Math.cos(an) * 48, y: by - 40 + Math.sin(an) * 56, z: 0, rapido: true }; yield; }
  C.buraco = { x: bx, y: by, t: 0 };
  som(300, 80, 0.5, 'sawtooth', 0.06); rabiscoSom(0.5, 2500, 0.2);
  bat.maoTip = { x: 820, y: 200, z: 300 };
  yield* espera(1.2);
  balao('Entra! ✏️', 820, 110, 1.6);
  yield* espera(1);
  // você pula no buraco
  msg('Você pulou no buraco do seu tamanho!', 2);
  yield* pular(bat.eu, bx, by, 0.9, 160);
  bat.eu.some = 0;
  for (let i = 0; i < 30; i++) { bat.eu.some = i / 30; yield; }
  bat.flash = 1; som(400, 1600, 0.6, 'triangle', 0.07);
  yield* espera(0.6);
  // vai pro LIVRO 2
  if (!replay) { G.area = 'fab1'; G.x = 80; G.z = 70; G.livro = 2; }
  bat.maoTip = null;
};
EFEITOS_DESENHO.push(b => {
  if (b.caderno2) {   // o caderno novo em cima do palco
    const C = b.caderno2; C.x += (C.alvoX - C.x) * Math.min(1, DT * 5);
    const x = C.x - C.w / 2, y = C.y - C.h / 2;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#fbf6e9'; ctx.fillRect(x, y, C.w, C.h); ctx.restore();
    ctx.strokeStyle = '#9cc0e4'; ctx.lineWidth = 1; ctx.beginPath(); for (let yy = y + 24; yy < y + C.h; yy += 22) { ctx.moveTo(x, yy); ctx.lineTo(x + C.w, yy); } ctx.stroke();
    ctx.strokeStyle = '#e89a9a'; ctx.beginPath(); ctx.moveTo(x + 40, y); ctx.lineTo(x + 40, y + C.h); ctx.stroke();
    for (let i = 0; i < 9; i++) { ctx.strokeStyle = '#8a8a90'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + 30 + i * 48, y - 4, 7, 12, 0, 0, 7); ctx.stroke(); }   // espiral
    escreve('LIVRO 2', x + C.w - 60, y + 20, 18, { cor: '#2a4a8a' });
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const r of C.riscos) { if (r.length < 2) continue; ctx.strokeStyle = 'rgba(40,40,46,0.85)'; ctx.lineWidth = 2.4; ctx.beginPath(); r.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); }
    ctx.restore();
    if (C.buraco) {   // buraco escuro no formato do seu boneco, com borda de papel cortado
      C.buraco.t += DT;
      const k = Math.min(1, C.buraco.t * 2);
      ctx.save();
      ctx.filter = 'brightness(0) drop-shadow(0 0 6px #ffffff) drop-shadow(0 0 2px #ffffff)';
      ctx.globalAlpha = k;
      desenharBicho(G.esp, C.buraco.x, C.buraco.y, 2.2, 1, {});
      ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.25 + Math.sin(tempo * 4) * 0.15;
      const g = ctx.createRadialGradient(C.buraco.x, C.buraco.y - 40, 10, C.buraco.x, C.buraco.y - 40, 90);
      g.addColorStop(0, 'rgba(255,240,180,0.9)'); g.addColorStop(1, 'rgba(255,240,180,0)');
      ctx.fillStyle = g; ctx.fillRect(C.buraco.x - 90, C.buraco.y - 130, 180, 180); ctx.restore();
    }
  }
  if (b.balao && b.balao.t > 0) {   // balão de fala da MÃO
    b.balao.t -= DT; const B = b.balao, f = B.grande ? 60 : 30;
    ctx.save(); ctx.globalAlpha = Math.min(1, B.t * 3);
    ctx.font = `${f}px ${FONTE}`; const w = ctx.measureText(B.txt).width + 40;
    SAL = 77; traco(retPts(B.x - w / 2, B.y - f, w, f * 1.6, 20), { fill: '#fffdf0', larg: 2.4 });
    traco([[B.x - 20, B.y + f * 0.6], [B.x - 40, B.y + f * 0.6 + 26], [B.x, B.y + f * 0.6]], { fill: '#fffdf0', larg: 2 });
    escreve(B.txt, B.x, B.y - f * 0.2, f, { cor: B.grande ? '#d8a800' : '#2b2b2b' });
    ctx.restore();
  }
  if (b.ideia > 0) {   // brilho da lâmpada
    b.ideia -= DT;
    ctx.save(); ctx.globalAlpha = Math.min(0.5, b.ideia * 0.4);
    const g = ctx.createRadialGradient(760, 100, 10, 760, 100, 260); g.addColorStop(0, '#fff6a0'); g.addColorStop(1, 'rgba(255,246,160,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  if (b.eu && b.eu.some != null) { /* o boneco vai sumindo dentro do buraco (desenhado no jogo) */ }
  if (b.flash > 0) { b.flash -= DT * 1.5; ctx.fillStyle = `rgba(255,255,255,${Math.max(0, b.flash)})`; ctx.fillRect(0, 0, W, H); }
});
// o boneco encolhe quando entra no buraco
const _desenharBichoL2 = desenharBicho;
desenharBicho = function (esp, x, y, s, dir, a) {
  if (bat && bat.eu && bat.eu.some != null && esp === G.esp && a && a.passo !== undefined && Math.abs(x - bat.eu.x) < 2) {
    if (bat.eu.some >= 1) return;
    return _desenharBichoL2(esp, x, y, s * (1 - bat.eu.some), dir, a);
  }
  return _desenharBichoL2(esp, x, y, s, dir, a);
};

// ---------------- PÁGINA 1 (LIVRO 2): FÁBRICA DE POKÉBOLAS ----------------
function desKlink(t, a) {
  const gira = t * 1.5 + (a.fase || 0), b = Math.sin(t * 2 + (a.fase || 0)) * 2;
  ctx.translate(0, b - 16);
  const eng = (cx, cy, r, ang, dentes) => { const p = []; for (let i = 0; i < dentes * 2; i++) { const an = ang + i / (dentes * 2) * Math.PI * 2, rr = i % 2 ? r : r * 1.22; p.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]); } traco(p, { fill: '#b8bcc4', larg: 1.4 }); traco(oval(cx, cy, r * 0.55, r * 0.55, 12), { fill: '#d8dce4', larg: 1 }); };
  eng(-6, 4, 11, gira, 8); eng(8, -6, 9, -gira * 1.2, 7);
  olho(-8, 3, 1.3, 1.8); olho(-3, 3, 1.3, 1.8); olho(6, -7, 1.1, 1.5); olho(10, -7, 1.1, 1.5);
}
function desMagnemite(t, a) {
  const b = Math.sin(t * 2.4 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 18);
  for (const s of [-1, 1]) { traco([[s * 10, -4], [s * 20, -6], [s * 22, 4], [s * 12, 4]], { fill: '#a8acb8', larg: 1.2 }); traco(retPts(s > 0 ? 18 : -24, -8, 6, 6, 4), { fill: '#e3364a', larg: 0.8 }); traco(retPts(s > 0 ? 18 : -24, 2, 6, 6, 4), { fill: '#3a6ad8', larg: 0.8 }); }
  traco(oval(0, 0, 11, 11, 14), { fill: '#c8ccd6' });
  traco(oval(0, -1, 5, 5, 10), { fill: '#fff', larg: 1 }); bolinha(0, -1, 2, '#1b1b1b', { semLinha: true });
  risco(0, -11, 0, -18, { larg: 1.4 }); bolinha(0, -19, 1.6, '#a8acb8');
  for (const [x, y] of [[-6, 8], [6, 8]]) { traco(oval(x, y, 1.6, 1.6, 6), { fill: '#888', larg: 0.6 }); }
}
function desElectrode(t, a) {
  const b = Math.abs(Math.sin(t * 3 + (a.fase || 0))) * -3;
  ctx.translate(0, b - 14);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 15, 0, 7); ctx.clip();
  ctx.fillStyle = '#f6f6f6'; ctx.fillRect(-16, -16, 32, 16); ctx.fillStyle = '#e3364a'; ctx.fillRect(-16, 0, 32, 16);
  ctx.restore();
  traco(oval(0, 0, 15, 15, 16), { larg: 1.8 });
  risco(-15, 0, 15, 0, { larg: 1.6 });
  traco([[-9, -4], [-3, -6], [-3, -3]], { fill: '#1b1b1b', larg: 0.8 }); traco([[9, -4], [3, -6], [3, -3]], { fill: '#1b1b1b', larg: 0.8 });
  traco([[-6, 5], [0, 9], [6, 5]], { fechado: false, larg: 1.4 });
}
function desKlinklang(t, a) {
  const g1 = t * 0.8, b = Math.sin(t * 1.5) * 3;
  ctx.translate(0, b - 12);
  const eng = (cx, cy, r, ang, dentes, cor, miolo) => {
    const p = []; for (let i = 0; i < dentes * 2; i++) { const an = ang + i / (dentes * 2) * Math.PI * 2, rr = i % 2 ? r : r * 1.18; p.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]); }
    traco(p, { fill: cor, larg: 1.8 }); traco(oval(cx, cy, r * 0.62, r * 0.62, 16), { fill: miolo, larg: 1.2 });
  };
  // a engrenagem grande de fora (com espinhos)
  eng(0, 0, 40, g1, 12, '#a8acb8', '#c8ccd6');
  for (let i = 0; i < 4; i++) { const an = g1 + i * Math.PI / 2; traco([[Math.cos(an) * 46, Math.sin(an) * 46], [Math.cos(an + 0.08) * 60, Math.sin(an + 0.08) * 60], [Math.cos(an + 0.16) * 46, Math.sin(an + 0.16) * 46]], { fill: '#8a8e98', larg: 1.2 }); }
  // as engrenagens de dentro com cara
  eng(-12, -6, 13, -g1 * 1.6, 8, '#b8bcc4', '#d8dce4');
  eng(12, 8, 11, g1 * 1.8, 7, '#b8bcc4', '#d8dce4');
  olho(-15, -7, 1.6, 2.2); olho(-9, -7, 1.6, 2.2); olho(9, 7, 1.4, 2); olho(15, 7, 1.4, 2);
  // o núcleo vermelho que brilha
  const br = 0.6 + Math.sin(t * 4) * 0.4;
  ctx.save(); ctx.globalAlpha = 0.4 * br; ctx.fillStyle = '#ff6a4a'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.restore();
  traco(oval(0, 0, 7, 7, 12), { fill: '#e3364a', larg: 1.3 });
}
Object.assign(DES, { klink: desKlink, magnemite: desMagnemite, electrode: desElectrode, klinklang: desKlinklang });
Object.assign(PES, { klink: 32, magnemite: 36, electrode: 15, klinklang: 56 });
Object.assign(NOMES, { klink: 'KLINK', magnemite: 'MAGNEMITE', electrode: 'ELECTRODE', klinklang: 'KLINKLANG' });
Object.assign(FORCA, {
  klink: { hp: 40, atk: 18, xp: 450, def: 2 },
  magnemite: { hp: 38, atk: 18, xp: 440, trava: { chance: 0.25, txt: 'FICOU PARALISADO ⚡' } },
  electrode: { hp: 30, atk: 24, xp: 430, explode: true },
  klinklang: { hp: 300, atk: 22, xp: 6000, pagina: 19, chama: ['klink', 'klink'], engrenagem: true,
    clima: { nome: 'ENGRENAGEM GIGANTE', dano: 10, som: 300, cor: 'rgba(120,124,136,0.45)', risco: 'rgba(60,60,70,0.9)' } },
});

// KLINKLANG: a engrenagem prende o papel e GIRA a batalha inteira (e fura a borda com os dentes)
TURNO_CHEFE.engrenagem = function* (a, e) {
  bat.giroAlvo = Math.max(-0.45, Math.min(0.45, (bat.giroAlvo || 0) + (Math.random() < 0.5 ? -1 : 1) * (0.12 + Math.random() * 0.1)));
  bat.dentes = (bat.dentes || 0) + 6;
  msg('O KLINKLANG PRENDEU O PAPEL NA ENGRENAGEM! ⚙️', 1.6);
  for (let i = 0; i < 6; i++) { som(200 + i * 40, 180 + i * 40, 0.08, 'square', 0.05); yield* espera(0.12); }
  yield* espera(0.8);
};
INICIO_BATALHA.push(b => { b.giro = 0; b.giroAlvo = 0; });
const _desenharBatalhaL2 = desenharBatalha;
desenharBatalha = function () {
  if (!bat || !bat.giroAlvo) { _desenharBatalhaL2(); return; }
  bat.giro += (bat.giroAlvo - bat.giro) * Math.min(1, DT * 2.5);
  // fundo da máquina (aparece nos cantos quando o papel gira)
  ctx.fillStyle = '#2a2c32'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) {
    const cx = [80, 900, 120, 860, 480][i], cy = [80, 70, 470, 480, -40][i], r = 70 + i * 8, an = tempo * (i % 2 ? 0.6 : -0.6);
    const p = []; for (let k = 0; k < 28; k++) { const aa = an + k / 28 * Math.PI * 2, rr = k % 2 ? r : r * 1.15; p.push([cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr]); }
    traco(p, { fill: '#5a5e68', larg: 2, cor: '#1a1c20' });
  }
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(bat.giro); ctx.scale(0.92, 0.92); ctx.translate(-W / 2, -H / 2);
  _desenharBatalhaL2();
  // furos dos dentes da engrenagem na borda do papel
  ctx.fillStyle = '#2a2c32';
  for (let i = 0; i < (bat.dentes || 0); i++) { const top = i % 2 === 0, x = 40 + (i * 97) % (W - 80); ctx.beginPath(); ctx.rect(x - 8, top ? -2 : H - 16, 16, 18); ctx.fill(); }
  ctx.restore();
};

DECOR.esteira = (x, y, s) => {   // esteira com pokébolas andando
  traco(retPts(x - 160, y - 40, 320, 24, 10), { fill: '#4a4e58', larg: 2 });
  for (let i = 0; i < 8; i++) { const k = ((tempo * 40 + i * 40) % 320); risco(x - 160 + k, y - 40, x - 160 + k, y - 16, { larg: 1, cor: '#6a6e78' }); }
  for (let i = 0; i < 4; i++) {
    const px = x - 160 + ((tempo * 40 + i * 80) % 320), py = y - 52;
    ctx.save(); ctx.beginPath(); ctx.arc(px, py, 11, 0, 7); ctx.clip(); ctx.fillStyle = '#e3364a'; ctx.fillRect(px - 12, py - 12, 24, 12); ctx.fillStyle = '#f6f6f6'; ctx.fillRect(px - 12, py, 24, 12); ctx.restore();
    traco(oval(px, py, 11, 11, 12), { larg: 1.4 }); risco(px - 11, py, px + 11, py, { larg: 1.2 }); bolinha(px, py, 3, '#fff');
  }
  for (const dx of [-140, 140]) traco(retPts(x + dx - 6, y - 16, 12, 16, 4), { fill: '#3a3e48', larg: 1.4 });
};
DECOR.prensa = (x, y, s) => {   // máquina que carimba a pokébola
  const desce = Math.max(0, Math.sin(tempo * 2)) * 40;
  traco(retPts(x - 60, y - 260, 120, 60, 10), { fill: '#6a6e78', larg: 2 });
  risco(x, y - 200, x, y - 140 + desce, { larg: 8, cor: '#8a8e98' });
  traco(retPts(x - 40, y - 144 + desce, 80, 20, 6), { fill: '#e3364a', larg: 1.8 });
  traco(retPts(x - 70, y - 30, 140, 30, 8), { fill: '#4a4e58', larg: 2 });
  if (desce > 36) escreve('PLOC!', x + 70, y - 120, 18, { cor: '#e3364a' });
};
DECOR.chamine = (x, y, s) => {
  traco(retPts(x - 24, y - 320, 48, 320, 10), { fill: '#8a5a4a', larg: 2 });
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 4; i++) { const k = (tempo * 0.3 + i / 4) % 1; traco(oval(x + k * 30, y - 340 - k * 120, 18 + k * 30, 12 + k * 20, 10), { fill: '#9a9490', semLinha: true }); } ctx.restore();
};
DECOR.pokebolagig = (x, y, s) => {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y - 70, 70, 0, 7); ctx.clip();
  ctx.fillStyle = '#e3364a'; ctx.fillRect(x - 72, y - 142, 144, 72); ctx.fillStyle = '#f6f6f6'; ctx.fillRect(x - 72, y - 70, 144, 72); ctx.restore();
  traco(oval(x, y - 70, 70, 70, 24), { larg: 2.6 }); risco(x - 70, y - 70, x + 70, y - 70, { larg: 4 });
  traco(oval(x, y - 70, 16, 16, 14), { fill: '#fff', larg: 2.4 });
};
DESENHO_COISA.maquinacura = (x, y) => {   // máquina de curar do centro pokémon
  traco(retPts(x - 40, y - 60, 80, 56, 8), { fill: '#f0f0f4', larg: 2 });
  for (let i = 0; i < 6; i++) { const px = x - 25 + (i % 3) * 25, py = y - 44 + Math.floor(i / 3) * 18; ctx.globalAlpha = 0.6 + Math.sin(tempo * 4 + i) * 0.4; bolinha(px, py, 6, '#e3364a'); ctx.globalAlpha = 1; }
};

Object.assign(AREAS, {
  fab1: {
    nome: 'ENTRADA DA FÁBRICA', pagina: 19, largura: 1900, papel: 'pautado', ceu: '#d8dce4', linha: '#bcc4d0', morro: ['#9aa0ac', '#868c98'], chao: '#c8c4bc', risca: '#a8a49c',
    saidas: { esq: { area: 'mesa3', x: 1750 }, dir: { area: 'fab2', x: 60 } },
    decor: [['placa', 110, 25, 'FÁBRICA DE POKÉBOLAS'], ['chamine', 330, 0], ['pokebolagig', 600, 4], ['esteira', 900, 120], ['chamine', 1200, 0], ['prensa', 1500, 6], ['placa', 1840, 25, 'ESTEIRAS →']],
    vagantes: [[600, 80, 1, 'klink'], [1050, 40, 2, 'magnemite'], [1450, 110, 2, 'electrode']],
  },
  fab2: {
    nome: 'SALA DAS ESTEIRAS', pagina: 19, largura: 2100, papel: 'grade', ceu: '#c8ccd6', linha: '#b0b6c2', morro: ['#7a808c', '#6a707c'], chao: '#b8b4ac', risca: '#98948c',
    vento: 170,
    saidas: { esq: { area: 'fab1', x: 1840 }, dir: { area: 'fab3', x: 60 } },
    decor: [['placa', 110, 25, 'SALA DAS ESTEIRAS'], ['esteira', 400, 6], ['prensa', 700, 4], ['esteira', 1000, 120], ['prensa', 1300, 6], ['esteira', 1650, 4], ['placa', 2040, 25, 'CALDEIRA →']],
    vagantes: [[500, 60, 2, 'electrode'], [900, 100, 2, 'klink'], [1300, 40, 3, 'magnemite'], [1750, 110, 2, 'klink']],
  },
  fab3: {
    nome: 'CALDEIRA DAS ENGRENAGENS', pagina: 19, largura: 1900, papel: 'pardo', ceu: '#4a4e58', linha: '#5a5e68', morro: ['#3a3e48', '#2e323c'], chao: '#8a8680', risca: '#6a6660',
    noite: true,
    saidas: { esq: { area: 'fab2', x: 2040 } },
    trava: { flag: 'klinklang', x: 1560 }, proxima: { flag: 'klinklang', x: 1800, area: 'naufragio1', txt: 'LIVRO 2 · PÁGINA 2: NAVIO PIRATA AFUNDADO' },
    decor: [['placa', 110, 25, 'CALDEIRA'], ['engrenagem', 400, 0, 70], ['prensa', 700, 4], ['engrenagem', 1000, 0, 50], ['engrenagem', 1300, 0, 80], ['chamine', 1820, 0]],
    vagantes: [[550, 70, 3, 'klink'], [950, 110, 2, 'electrode'], [1250, 40, 2, 'magnemite']],
  },
});
NPCS.push(
  { id: 'porygon_guia', area: 'fab1', esp: 'magnemite', x: 260, z: 110,
    falas: () => ['BZZT! BEM-VINDO À FÁBRICA DE POKÉBOLAS!', 'Você é o desenho novo do LIVRO 2? O desenhista desenhou essa fábrica primeiro.', 'Cuidado: na SALA DAS ESTEIRAS o chão anda e te empurra pra trás!', 'E lá no fundo, o KLINKLANG prende tudo nas ENGRENAGENS... até o papel!'] },
  { id: 'meowth_fab', area: 'fab1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['MIAU! Até no LIVRO 2 eu tenho loja!', 'Aqui eu ganho as moedas e as pokébolas de graça. Não conta pra ninguém.'] },
  { id: 'electrodes', area: 'fab2', esp: 'electrode', x: 1050, z: 50,
    desafio: { time: ['electrode', 'electrode', 'electrode'], fala: ['A gente NÃO é pokébola! A gente EXPLODE!', 'Batalha?'], depois: ['Bzz... a gente vai recarregar.'] } },
  { id: 'klinks', area: 'fab3', esp: 'klink', x: 1430, z: 40,
    desafio: { time: ['klink', 'magnemite', 'klink'], fala: ['KLINK KLANK! Ninguém para a fábrica!'], depois: ['Klink... pode passar.'] } },
  { id: 'klinklang', area: 'fab3', esp: 'klinklang', x: 1680, z: 60, chefe: 19, tam: 1.4,
    falas: () => G.flags.klinklang ? ['...klink...', '(As engrenagens do KLINKLANG giram devagarinho agora.)', '(A fábrica fica quietinha.)']
      : ['KLINK... KLANK... KLINKLANG!!', '(Três engrenagens gigantes giram juntas. O núcleo vermelho brilha.)', 'NINGUÉM PARA A MINHA FÁBRICA! VOU TE PRENDER NAS ENGRENAGENS!'],
    escolha: () => G.flags.klinklang ? null : { pergunta: 'Desafiar o KLINKLANG?',
      sim: n => abrirDialogo(n, ['ENTÃO GIRA COMIGO! ⚙️'], { fim: () => comecarBatalha(n, ['klinklang']) }),
      nao: n => abrirDialogo(n, ['KLINK... (As engrenagens voltam a girar.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'maquinacura', area: 'fab1', x: 1100, z: 125, txt: 'A máquina de curar fez tlim tlim! PV e PE cheios! 🏥' },
  { tipo: 'presente', id: 'pl2a', area: 'fab1', x: 1750, z: 130, item: 'lum', n: 4 },
  { tipo: 'presente', id: 'pl2b', area: 'fab2', x: 1950, z: 125, item: 'superbomba', n: 4 },
  { tipo: 'cura', desenho: 'maquinacura', area: 'fab3', x: 1300, z: 125, txt: 'Outra máquina de curar! PV e PE cheios! 🏥' },
  { tipo: 'presente', id: 'pl2c', area: 'fab3', x: 750, z: 20, item: 'sitrus', n: 5 },
);
RESPAWN[19] = { area: 'fab1', x: 1000, quem: { esp: 'magnemite' }, falas: ['BZZT! Você quebrou! Eu te consertei na ENTRADA.', 'A máquina de curar cura você. Tenta de novo!'] };
FIM_TEXTO[19] = ['Você venceu o KLINKLANG, o dono da fábrica!', 'A esteira te jogou no mar... a PÁGINA 2 é o NAVIO PIRATA AFUNDADO! 🏴‍☠️'];

// ---------------- BOMBA VOLTORB (lançamento da fábrica!) ----------------
// Usa FORA da batalha (na mochila): joga um VOLTORB que explode TODOS os inimigos do mapa.
Object.assign(ITENS, { bombavoltorb: { nome: 'BOMBA VOLTORB', diz: 'use no MAPA: explode TODOS os inimigos daqui!', preco: 80, uso: 'mapa' } });
ORDEM_ITENS.push('bombavoltorb');
const _desItemL2 = desItem;
desItem = function (id, x, y, s = 1) {
  if (id === 'bombavoltorb') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.clip(); ctx.fillStyle = '#e3364a'; ctx.fillRect(-10, -10, 20, 10); ctx.fillStyle = '#f6f6f6'; ctx.fillRect(-10, 0, 20, 10); ctx.restore();
    traco(oval(0, 0, 9, 9, 12), { larg: 1.3 }); risco(-9, 0, 9, 0, { larg: 1 });
    traco([[-5, -3], [-2, -4], [-2, -2]], { fill: '#1b1b1b', larg: 0.5 }); traco([[5, -3], [2, -4], [2, -2]], { fill: '#1b1b1b', larg: 0.5 });
    bolinha(7, -9, 2, Math.floor(tempo * 8) % 2 ? '#f8d030' : '#e34a3c');
    ctx.restore(); return;
  }
  _desItemL2(id, x, y, s);
};
const _usaveisL2 = usaveis;
usaveis = function (naBatalha) { return _usaveisL2(naBatalha).filter(id => !(naBatalha && ITENS[id].uso === 'mapa')); };

let boomMapa = null;
const _atualizarJanelaL2 = atualizarJanela;
atualizarJanela = function () {
  if (janela && janela.tipo === 'mochila' && deu()) {
    const L = listaJanela(), id = L[janela.sel];
    if (id && ITENS[id].uso === 'mapa') {
      const vivos = vagantesAqui();
      if (!vivos.length) { janela.aviso = 'Não tem nenhum inimigo aqui!'; som(200, 150, 0.1, 'square', 0.04); return; }
      G.itens[id]--; janela = null;
      boomMapa = { t: 0, x0: eu.x, z0: eu.z, feito: false };
      som(600, 900, 0.3, 'square', 0.05);
      return;
    }
  }
  _atualizarJanelaL2();
};
function explodirTudo() {
  const lista = vagantesAqui();
  let xp = 0, quantos = 0;
  for (const v of lista) { const f = FORCA[v.esp] || { xp: 50 }; xp += Math.round(f.xp * (v.n || 1) * 0.5); quantos += v.n || 1; v.vivo = false; }
  const moedas = Math.round(xp / 5);
  G.xp += xp; G.moedas += moedas;
  let subiu = 0; while (G.xp >= xpPara(G.nivel)) { G.xp -= xpPara(G.nivel); subirNivel(); subiu++; }
  if (subiu) { G.pv = G.pvMax; G.pe = G.peMax; }
  salvar();
  return { xp, moedas, quantos, subiu };
}
const _desenharClimaL2 = desenharClima;
desenharClima = function (cam) {
  _desenharClimaL2(cam);
  if (!boomMapa) return;
  const B = boomMapa; B.t += DT;
  const ex = B.x0 - cam, ey = telaY(B.z0) - 30;
  if (B.t < 0.9) {   // o VOLTORB voa girando até o meio da tela
    const k = B.t / 0.9, x = ex + (W / 2 - ex) * k, y = ey + (260 - ey) * k - Math.sin(k * Math.PI) * 160;
    ctx.save(); ctx.translate(x, y); ctx.rotate(k * 12); desenharBicho('voltorb', 0, 13 * 1.6, 1.6, 1, {}); ctx.restore();
    if (Math.floor(B.t * 10) % 2) escreve('!', x + 20, y - 30, 30, { cor: '#e3364a', contorno: '#fff' });
  } else {
    if (!B.feito) { B.feito = true; B.res = explodirTudo(); som(120, 30, 1.2, 'sawtooth', 0.12); rabiscoSom(1.2, 200, 0.35); som(80, 20, 1.5, 'square', 0.08); }
    const k = B.t - 0.9;
    ctx.save();
    ctx.fillStyle = `rgba(255,250,220,${Math.max(0, 1 - k * 1.5)})`; ctx.fillRect(0, 0, W, H);   // clarão
    for (let i = 0; i < 4; i++) {   // ondas de choque
      const r = (k * 900 - i * 90); if (r <= 0) continue;
      ctx.strokeStyle = `rgba(${i % 2 ? '248,208,48' : '227,54,74'},${Math.max(0, 0.9 - k * 0.6)})`; ctx.lineWidth = 14 - i * 2;
      ctx.beginPath(); ctx.arc(W / 2, 260, r, 0, 7); ctx.stroke();
    }
    for (let i = 0; i < 24; i++) { const an = i / 24 * Math.PI * 2, d = k * 500; escreve('✸', W / 2 + Math.cos(an) * d, 260 + Math.sin(an) * d * 0.7, 28, { cor: i % 2 ? '#e34a3c' : '#f8d030' }); }
    ctx.restore();
    if (k > 0.3) escreve('BUUUUUM!!', W / 2, 220, 80 + Math.sin(k * 20) * 4, { cor: '#f8d030', contorno: '#2b2b2b', contornoLarg: 9 });
    if (k > 1.4) {
      const R = B.res; boomMapa = null;
      abrirDialogo({ esp: 'voltorb' }, [`A BOMBA VOLTORB explodiu ${R.quantos} inimigo${R.quantos > 1 ? 's' : ''}! 💥`, `+${R.xp} XP e +${R.moedas} moedas!` + (R.subiu ? ` ⭐ SUBIU PRO NÍVEL ${G.nivel}!` : '')]);
    }
  }
};
// enquanto a bomba voa, ninguém anda
const _atualizarMundoL2 = atualizarMundo;
atualizarMundo = function () { if (boomMapa) return; _atualizarMundoL2(); };

// o LANÇAMENTO na entrada da fábrica
DECOR.cartazvoltorb = (x, y) => {
  traco(retPts(x - 90, y - 230, 180, 150, 10), { fill: '#fffdf0', larg: 2.4 });
  escreve('LANÇAMENTO!', x, y - 210, 20, { cor: '#e3364a' });
  ctx.save(); ctx.translate(x, y - 150 + Math.sin(tempo * 3) * 4); desenharBicho('voltorb', 0, 13 * 2, 2, 1, {}); ctx.restore();
  escreve('BOMBA VOLTORB', x, y - 102, 18, { cor: '#2b2b2b' });
  for (const dx of [-70, 70]) risco(x + dx, y - 80, x + dx, y, { larg: 4, cor: '#8a8e98' });
};
AREAS.fab1.decor.push(['cartazvoltorb', 470, 4]);
NPCS.push({ id: 'lancamento', area: 'fab1', esp: 'voltorb', x: 560, z: 60,
  falas: () => G.flags.lancamento ? ['Bzz! A BOMBA VOLTORB tá à venda no MEOWTH daqui!', 'Lembra: ela é pra usar no MAPA, pela MOCHILA (tecla M).']
    : ['BZZT! HOJE É O LANÇAMENTO DA BOMBA VOLTORB! 🎉', 'Você usa ela FORA da batalha, pela MOCHILA (tecla M)...', '...e ela EXPLODE TODOS os inimigos do mapa de uma vez! BUUUM!', 'Toma 3 de presente pra testar! 💣'],
  fim: () => { if (!G.flags.lancamento) { G.flags.lancamento = true; dar('bombavoltorb', 3); som(900, 1600, 0.25, 'triangle', 0.07); salvar(); } } });
NPCS.find(n => n.id === 'meowth_fab').loja.push('bombavoltorb');
