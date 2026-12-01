// POKÉMON PAPER — PÁGINA 11: MEGA DIMENSÃO
// FENDA DIMENSIONAL → ILHAS FLUTUANTES → TRONO DO HOOPA
// Chefe HOOPA DESENCADEADO: abre ANÉIS no papel que mostram PÁGINAS ANTIGAS e de lá sai o ataque de um chefe
// que você já venceu (onda do KYOGRE, fogo do GROUDON, rasgo do RAYQUAZA, infecção do DEOXYS, gelo do ABOMASNOW...).

function desSableye(t, a) {
  const b = Math.sin(t * 4 + (a.fase || 0)) * 1.2;
  for (const s of [-1, 1]) traco([[s * 4, 10], [s * 10, 20], [s * 2, 18]], { fill: '#4a3a7a', larg: 1.2 });
  traco(oval(0, 2, 10, 12, 12), { fill: '#5a4a8a' });
  traco(oval(2, 6, 4, 3.5, 8), { fill: '#e3364a', larg: 1 });   // pedra do peito
  for (const s of [-1, 1]) traco([[s * 9, 0], [s * 16, 6 + b], [s * 10, 6]], { fill: '#5a4a8a', larg: 1.1 });
  traco(oval(0, -14, 11, 9, 12), { fill: '#5a4a8a' });
  for (const s of [-1, 1]) { traco(oval(s * 4.5, -15, 4, 4, 10), { fill: '#7ae0f0', larg: 1.2 }); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s * 4.5 - 1, -16, 1.2, 0, 7); ctx.fill(); }
  traco([[-6, -8], [6, -8], [4, -5], [-4, -5]], { fill: '#fff', larg: 0.9 });
  for (const x of [-3, 0, 3]) risco(x, -8, x, -5, { larg: 0.6 });
}
function desBanette(t, a) {
  const b = Math.sin(t * 2.5 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 8);
  traco([[-10, 10], [-12, -8], [-6, -20], [6, -20], [12, -8], [10, 10], [4, 16], [0, 12], [-4, 16]], { fill: '#4a4a5a', larg: 1.6 });
  traco([[-2, -20], [2, -30], [6, -26], [4, -20]], { fill: '#4a4a5a', larg: 1.2 });   // ponta
  for (const s of [-1, 1]) traco(oval(s * 5, -8, 3, 2.2, 8), { fill: '#e3364a', larg: 0.9 });
  traco([[-8, 0], [8, 0]], { fechado: false, larg: 1.6, cor: '#f8d030' });   // zíper da boca
  for (let x = -7; x <= 7; x += 2) risco(x, -1.5, x, 1.5, { larg: 0.6, cor: '#f8d030' });
  for (const s of [-1, 1]) traco([[s * 10, -2], [s * 18, 4], [s * 12, 6]], { fill: '#4a4a5a', larg: 1.1 });
}
function desSigilyph(t, a) {
  const b = Math.sin(t * 2 + (a.fase || 0)) * 3, asa = Math.sin(t * 5) * 0.15;
  ctx.translate(0, b - 14);
  for (const s of [-1, 1]) {
    ctx.save(); ctx.scale(s, 1); ctx.rotate(asa);
    traco([[4, -6], [26, -18], [30, -4], [20, 6], [4, 4]], { fill: '#3a3a3a', larg: 1.4 });
    for (const [x, y, c] of [[16, -8, '#e3364a'], [24, -6, '#3a8ad8'], [20, 0, '#f8d030']]) bolinha(x, y, 2, c);
    ctx.restore();
  }
  traco(oval(0, 0, 6, 10, 10), { fill: '#3a3a3a' });
  traco(oval(0, 0, 3, 7, 8), { fill: '#f8d030', larg: 0.8 });
  traco(oval(0, -16, 6, 6, 10), { fill: '#3a3a3a' });
  traco(oval(0, -16, 3.5, 3.5, 8), { fill: '#f6f6f6', larg: 0.8 }); bolinha(0, -16, 1.6, '#1b1b1b', { semLinha: true });
  traco([[-2, 10], [0, 24], [2, 10]], { fill: '#3a3a3a', larg: 1 });
}
function desHoopa(t, a) {   // HOOPA DESENCADEADO
  const b = Math.sin(t * 1.8) * 2.5, ROXO = '#8a4a9a', ROSA = '#c86ab0', OURO = '#f0c040';
  // rabo de fumaça
  for (let i = 0; i < 5; i++) { const k = i / 5; traco(oval(Math.sin(t * 2 + i) * 4 * k, 46 - i * 8, 6 + i * 2.5, 5 + i * 1.5, 10), { fill: i % 2 ? ROXO : '#7a3a8a', larg: 1.2 }); }
  ctx.translate(0, b - 4);
  // 6 braços, cada um com um anel dourado
  const bracos = [[-1, -14, 0], [-1, -4, 1], [-1, 6, 2], [1, -14, 0], [1, -4, 1], [1, 6, 2]];
  for (const [s, y, i] of bracos) {
    const mx = s * (34 + i * 2), my = y - 10 + Math.sin(t * 3 + i + s) * 4;
    traco([[s * 14, y - 3], [mx, my - 3], [mx, my + 4], [s * 14, y + 4]], { fill: ROXO, larg: 1.3 });
    traco(oval(mx + s * 5, my, 4, 4, 8), { fill: ROXO, larg: 1 });
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(mx + s * 9, my, 5, 8, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = OURO; ctx.lineWidth = 2.4; ctx.stroke();
  }
  // tronco
  traco([[-16, -22], [16, -22], [14, 8], [6, 18], [-6, 18], [-14, 8]], { fill: ROSA, larg: 2 });
  traco([[-8, -18], [8, -18], [6, 2], [-6, 2]], { fill: '#e8a0d0', larg: 1.2 });
  traco(retPts(-14, 6, 28, 4, 8), { fill: OURO, larg: 1 });   // cinto de ouro
  // cabeça
  traco(oval(0, -34, 14, 12, 14), { fill: '#d8a0c8' });
  // chifres com anéis grandes
  for (const s of [-1, 1]) {
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(s * 18, -46, 7, 9, s * 0.4, 0, 7); ctx.stroke();
    ctx.strokeStyle = OURO; ctx.lineWidth = 3; ctx.stroke();
    traco([[s * 8, -42], [s * 14, -48], [s * 12, -40]], { fill: ROXO, larg: 1 });
  }
  traco([[-4, -46], [0, -58], [4, -46]], { fill: ROXO, larg: 1.2 });
  ctx.strokeStyle = OURO; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -60, 3.5, 0, 7); ctx.stroke();
  // olhos verdes de esclera amarela e sorrisão
  for (const s of [-1, 1]) { traco(oval(s * 5.5, -36, 4, 3.5, 10), { fill: '#f8e060', larg: 1.1 }); bolinha(s * 5.5 + 0.5, -36, 1.8, '#3aa84a', { semLinha: true }); }
  traco([[-8, -28], [0, -24], [8, -28], [4, -25], [-4, -25]], { fill: '#5a1a3a', larg: 1.2 });
  for (const s of [-1, 1]) traco([[s * 5, -27], [s * 4, -25], [s * 3, -26.5]], { fill: '#fff', larg: 0.6 });
}
Object.assign(DES, { sableye: desSableye, banette: desBanette, sigilyph: desSigilyph, hoopa: desHoopa });
Object.assign(PES, { sableye: 20, banette: 26, sigilyph: 40, hoopa: 50 });
Object.assign(NOMES, { sableye: 'SABLEYE', banette: 'BANETTE', sigilyph: 'SIGILYPH', hoopa: 'HOOPA' });
Object.assign(FORCA, {
  sableye: { hp: 25, atk: 10, xp: 250, rouba: true },
  banette: { hp: 26, atk: 10, xp: 255, trava: { chance: 0.25, txt: 'FICOU COM MEDO 👻' } },
  sigilyph: { hp: 27, atk: 10, xp: 265, def: 1 },
  hoopa: { hp: 140, atk: 12, xp: 2700, pagina: 11, chama: ['banette', 'sableye'], portal: true },
});

// ---------------- os ANÉIS do HOOPA ----------------
const PORTAIS = [
  { esp: 'kyogre', area: 'abismo', nome: 'a ONDA GIGANTE do KYOGRE' },
  { esp: 'groudon', area: 'cratera', nome: 'o FOGO do GROUDON' },
  { esp: 'rayquaza', area: 'buraco', nome: 'o RASGO do RAYQUAZA' },
  { esp: 'deoxys', area: 'nucleo', nome: 'a INFECÇÃO do DEOXYS' },
  { esp: 'abomasnow', area: 'pico', nome: 'a NEVASCA do ABOMASNOW' },
  { esp: 'snorlax', area: 'floresta', nome: 'a BARRIGA do SNORLAX' },
  { esp: 'zygarde', area: 'torre', nome: 'as CÉLULAS do ZYGARDE' },
];
function* portalHoopa(a, e) {
  const P = PORTAIS[Math.floor(Math.random() * PORTAIS.length)];
  bat.portal = { ...P, x: 330 + Math.random() * 300, y: 150 + Math.random() * 60, r: 0, t: 0, fecha: false };
  msg('O HOOPA ABRIU UM ANEL! 💫', 1.4); som(300, 1400, 0.6, 'triangle', 0.06); rabiscoSom(0.4, 1200, 0.12);
  yield* espera(1.3);
  msg(`Do anel saiu ${P.nome}!`, 1.8); yield* espera(0.6);
  if (P.esp === 'kyogre') {
    if (window.agua3d && window.agua3d.ok) { window.agua3d.onda(); yield* espera(window.agua3d.QUEBRA + 0.1); }
    else { bat.areia = { cor: 'rgba(40,110,220,0.5)', risco: 'rgba(230,250,255,0.95)' }; rabiscoSom(1.2, 300, 0.18); yield* espera(0.9); bat.areia = null; }
    yield* dor(e, 4);
  } else if (P.esp === 'groudon') {
    if (!bat.queima) bat.queima = { L: 0, alvo: 0 };
    bat.queima.alvo = Math.min(175, bat.queima.alvo + 35); rabiscoSom(1.2, 300, 0.2); yield* espera(1.4);
    if (fogoChegou(bat.queima, e.x, e.y0 + 6) || fogoChegou(bat.queima, e.x, e.y0 - 90)) yield* dor(e, 2);
  } else if (P.esp === 'rayquaza') {
    if (!bat.rasgos) bat.rasgos = [];
    const r = novoRasgo(bat.rasgos, e.x, e.y0 - 40); rasgoSom(); yield* espera(1.2);
    if (r.pegou) yield* dor(e, 3);
  } else if (P.esp === 'deoxys') {
    bat.infec = Math.min(4, (bat.infec || 0) + 1);
    bat.nums.push({ x: e.x, y: e.y - 170, n: `INFECTADO! 🧬 x${bat.infec}`, cor: '#9a2ab0', t: 1.4 }); som(200, 900, 0.4, 'square', 0.05); yield* espera(1);
  } else if (P.esp === 'abomasnow') {
    bat.areia = { cor: 'rgba(240,248,255,0.6)', risco: 'rgba(255,255,255,0.95)' }; rabiscoSom(1.2, 2500, 0.15); yield* espera(1);
    bat.areia = null; bat.congelado = true; bat.nums.push({ x: e.x, y: e.y - 160, n: 'VOCÊ CONGELOU! 🧊', cor: '#3a8ac0', t: 1.3 });
    yield* dor(e, 2);
  } else if (P.esp === 'snorlax') {
    bat.portal.cai = 0; yield* espera(0.7); yield* dor(e, 6);
  } else if (P.esp === 'zygarde') {
    bat.hex = bat.hex || [];
    for (let i = 0; i < 4; i++) bat.hex.push({ x: 140 + Math.random() * 680, y: 70 + Math.random() * 330, r: 16 + Math.random() * 10, t: 0 });
    rabiscoSom(0.5, 2200, 0.15); yield* espera(0.6);
    const c = Math.min(8, a.max - a.hp); if (c > 0) { a.hp += c; numero(a.x, a.y - 120, '+' + c, '#3aa84a'); }
    msg('As células curaram o HOOPA!', 1.2); yield* espera(1);
  }
  bat.portal.fecha = true; yield* espera(0.5); bat.portal = null;
}
function* dor(e, n) {
  G.pv = Math.max(0, G.pv - n); e.treme = 0.5; numero(e.x, e.y - 90, n); som(250, 60, 0.25, 'sawtooth', 0.07);
  yield* espera(0.9);
}
function desenharPortal(p) {
  p.t += DT;
  p.r += ((p.fecha ? 0 : 78) - p.r) * Math.min(1, DT * 7);
  if (p.r < 2) return;
  const A = AREAS[p.area];
  ctx.save();
  // dentro do anel: a página antiga
  ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r, p.r * 0.92, 0, 0, Math.PI * 2); ctx.save(); ctx.clip();
  ctx.fillStyle = A.ceu; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
  ctx.fillStyle = A.morro[0]; ctx.beginPath(); ctx.moveTo(p.x - p.r, p.y + p.r);
  for (let x = -p.r; x <= p.r; x += 10) ctx.lineTo(p.x + x, p.y + 10 - Math.sin(x * 0.05 + 1) * 14);
  ctx.lineTo(p.x + p.r, p.y + p.r); ctx.fill();
  ctx.fillStyle = A.chao; ctx.fillRect(p.x - p.r, p.y + 30, p.r * 2, p.r);
  if (A.mar) { ctx.fillStyle = 'rgba(20,70,150,0.4)'; ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
  SAL = 999;
  const cai = p.cai != null ? (p.cai += DT * 1.6) : 0;
  desenharBicho(p.esp, p.x + Math.sin(p.t * 2) * 6, p.y + 46 + cai * 120, 0.9 * (p.r / 78), -1, { fase: 0, passo: 0 });
  ctx.restore();
  // o anel dourado
  ctx.shadowColor = '#f0c040'; ctx.shadowBlur = 18;
  ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 15; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r, p.r * 0.92, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#f0c040'; ctx.lineWidth = 10; ctx.stroke();
  ctx.strokeStyle = '#fff2b0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r - 2, p.r * 0.92 - 2, 0, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke();
  // faíscas
  for (let i = 0; i < 8; i++) { const an = p.t * 3 + i / 8 * Math.PI * 2; escreve('✦', p.x + Math.cos(an) * (p.r + 14), p.y + Math.sin(an) * (p.r + 12), 14, { cor: '#c86ab0' }); }
  ctx.restore();
}

// ---------------- decoração ----------------
DECOR.anel = (x, y, s) => {   // anel do hoopa flutuando com outro lugar dentro
  const b = Math.sin(tempo * 1.5 + x) * 8, cy = y - 140 + b, r = 46;
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, cy, r, r * 0.9, 0, 0, 7); ctx.clip();
  const lugares = ['#bfe3f5', '#f6c890', '#1a4a8a', '#dfe8f2', '#2a1a4a'];
  ctx.fillStyle = lugares[(x / 100 | 0) % lugares.length]; ctx.fillRect(x - r, cy - r, r * 2, r * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x - r, cy + 10, r * 2, r);
  ctx.restore();
  ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x, cy, r, r * 0.9, 0, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#f0c040'; ctx.lineWidth = 6; ctx.stroke();
};
DECOR.ilha = (x, y, s) => {   // pedaço de chão flutuando
  const b = Math.sin(tempo + x * 0.01) * 10, cy = y - 220 + b;
  traco([[x - 70, cy], [x + 70, cy], [x + 40, cy + 40], [x + 10, cy + 70], [x - 20, cy + 46], [x - 50, cy + 30]], { fill: '#7a6a9a', larg: 2 });
  traco(retPts(x - 70, cy - 8, 140, 12, 16), { fill: '#6ab04c', larg: 1.8 });
};
DESENHO_COISA.cristalcura = (x, y) => {
  DECOR.cristalroxo(x, y, 0.6, '#f0a0e0');
  escreve('✚', x, y - 80 - Math.sin(tempo * 3) * 4, 20, { cor: '#3aa84a', contorno: '#fff' });
};

// céu da mega dimensão: redemoinho roxo + quadradinhos que piscam
const _desenharClimaP11 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.dimensao) {
    ctx.save();
    ctx.globalAlpha = 0.18;
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = i % 2 ? '#e870c0' : '#7a5ae8'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.arc(W * 0.7 - cam * 0.05, 90, 60 + i * 50, tempo * (0.4 + i * 0.1), tempo * (0.4 + i * 0.1) + 2.2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 14; i++) {
      if (h2(i, Math.floor(tempo * 3)) > 0.5) continue;
      const qx = h2(i, 77) * W, qy = h2(77, i) * H * 0.7;
      ctx.fillStyle = ['rgba(232,112,192,0.5)', 'rgba(122,90,232,0.5)', 'rgba(64,200,200,0.5)'][i % 3]; ctx.fillRect(qx, qy, 10 + h2(i, 78) * 20, 6 + h2(i, 79) * 10);
    }
    ctx.restore();
  }
  _desenharClimaP11(cam);
};

Object.assign(AREAS, {
  fenda_mega: {
    nome: 'FENDA DIMENSIONAL', pagina: 11, largura: 1900, papel: 'grade', ceu: '#3a1a5a', linha: '#4a2a70', morro: ['#5a3a8a', '#4a2a78'], chao: '#a890c0', risca: '#806a9a',
    dimensao: true,
    saidas: { esq: { area: 'torre', x: 1700 }, dir: { area: 'ilhas_mega', x: 60 } },
    decor: [['placa', 110, 25, 'MEGA DIMENSÃO'], ['anel', 350, 6], ['ilha', 640, 0], ['anel', 900, 125], ['cristalroxo', 1150, 4, '#e870c0'], ['anel', 1450, 6], ['placa', 1840, 25, 'ILHAS →']],
    vagantes: [[600, 80, 1, 'sableye'], [1000, 40, 2, 'banette'], [1450, 110, 2, 'sigilyph']],
  },
  ilhas_mega: {
    nome: 'ILHAS FLUTUANTES', pagina: 11, largura: 2100, papel: 'grade', ceu: '#2a1450', linha: '#3a2266', morro: ['#4a2a7a', '#3a206a'], chao: '#b8a0d0', risca: '#8a72a8',
    dimensao: true, vento: 180,
    saidas: { esq: { area: 'fenda_mega', x: 1840 }, dir: { area: 'trono', x: 60 } },
    decor: [['placa', 110, 25, 'ILHAS FLUTUANTES'], ['ilha', 380, 0], ['anel', 600, 120], ['ilha', 900, 0], ['anel', 1200, 6], ['ilha', 1500, 0], ['anel', 1800, 125], ['placa', 2040, 25, 'TRONO →']],
    vagantes: [[500, 60, 2, 'sigilyph'], [900, 100, 2, 'sableye'], [1300, 40, 3, 'banette'], [1750, 110, 2, 'sigilyph']],
  },
  trono: {
    nome: 'TRONO DO HOOPA', pagina: 11, largura: 1900, papel: 'pardo', ceu: '#1a0a30', linha: '#2a1440', morro: ['#3a1a5a', '#2a1048'], chao: '#9a82b8', risca: '#6a5288',
    dimensao: true,
    saidas: { esq: { area: 'ilhas_mega', x: 2040 } },
    trava: { flag: 'hoopa', x: 1560 }, proxima: { flag: 'hoopa', x: 1800, area: 'portao', txt: 'PÁGINA 12: MUNDO DISTORCIDO' },
    decor: [['placa', 110, 25, 'TRONO DO HOOPA'], ['anel', 400, 4], ['anel', 700, 125], ['anel', 1000, 6], ['anel', 1300, 120], ['anel', 1820, 5]],
    vagantes: [[550, 70, 3, 'banette'], [950, 110, 2, 'sigilyph'], [1250, 40, 3, 'sableye']],
  },
});

NPCS.push(
  { id: 'sableye_guia', area: 'fenda_mega', esp: 'sableye', x: 260, z: 110,
    falas: () => ['Kekeke! Você caiu na MEGA DIMENSÃO!', 'Aqui o HOOPA abre ANÉIS pra qualquer lugar... até pras páginas que você já passou!', 'Ele consegue puxar os ataques dos chefes antigos lá de dentro! Kekeke!'] },
  { id: 'meowth_mega', area: 'fenda_mega', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['MIAU! Eu passei por um anel e vim parar aqui!', 'Já que eu tô aqui... loja aberta! Leva FRUTA LUM, o HOOPA pode trazer a infecção do DEOXYS!'] },
  { id: 'banettes', area: 'ilhas_mega', esp: 'banette', x: 1050, z: 50,
    desafio: { time: ['banette', 'banette', 'sableye'], fala: ['Hihihi... a gente é boneco esquecido!', 'Brinca com a gente?'], depois: ['Hihi... foi divertido.'] } },
  { id: 'sigilyphs', area: 'trono', esp: 'sigilyph', x: 1430, z: 40,
    desafio: { time: ['sigilyph', 'sigilyph', 'banette'], fala: ['NÓS GUARDAMOS O TRONO DO HOOPA!'], depois: ['...Pode passar. Mas cuidado com os anéis.'] } },
  { id: 'hoopa', area: 'trono', esp: 'hoopa', x: 1680, z: 60, chefe: 11, tam: 1.5,
    falas: () => G.flags.hoopa ? ['Hehehe... você é bom mesmo!', '(O HOOPA guarda os anéis e diminui de tamanho.)', '(Ele aponta um anel pra frente... dá pra ver outra página lá dentro.)']
      : ['HAHAHAHA!! UM VISITANTE!', '(Um gênio roxo gigante com SEIS braços sai de um anel.)', 'EU TENHO ANÉIS PRA TODAS AS PÁGINAS QUE VOCÊ JÁ PASSOU... QUER VER?'],
    escolha: () => G.flags.hoopa ? null : { pergunta: 'Desafiar o HOOPA?',
      sim: n => abrirDialogo(n, ['ENTÃO VEM! VOU TRAZER TODOS OS CHEFES DE VOLTA! 💫'], { fim: () => comecarBatalha(n, ['hoopa']) }),
      nao: n => abrirDialogo(n, ['Hehe... (Ele some dentro de um anel.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'cristalcura', area: 'fenda_mega', x: 1100, z: 125, txt: 'O cristal rosa brilhou em você. PV e PE cheios! 💎' },
  { tipo: 'presente', id: 'pm11', area: 'fenda_mega', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pm12', area: 'ilhas_mega', x: 1600, z: 125, item: 'superbomba', n: 3 },
  { tipo: 'cura', desenho: 'cristalcura', area: 'trono', x: 1300, z: 125, txt: 'Mais um cristal rosa! PV e PE cheios! 💎' },
  { tipo: 'presente', id: 'pm13', area: 'trono', x: 750, z: 20, item: 'melouro', n: 3 },
);
RESPAWN[11] = { area: 'fenda_mega', x: 1000, quem: { esp: 'sableye' }, falas: ['Kekeke! Você apagou! Eu te arrastei pra FENDA.', 'O cristal rosa cura você. Tenta de novo!'] };
FIM_TEXTO[11] = ['Você venceu o HOOPA e todos os chefes que ele trouxe!', 'Um anel ficou aberto... e dentro dele tudo tá de cabeça pra baixo. A PÁGINA 12 é o MUNDO DISTORCIDO! 🔄'];
