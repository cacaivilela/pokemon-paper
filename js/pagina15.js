// POKÉMON PAPER — PÁGINA 15: TEMPESTADE NEGRA
// CAMPO DOS PARA-RAIOS → PONTE DA TEMPESTADE → OLHO DA TEMPESTADE
// Chefe ZEKROM: a cada turno caem RAIOS que FURAM O PAPEL (buraco queimado). Raio em você = dói!

function desBlitzle(t, a) {
  const p = Math.sin(a.passo || 0) * 2;
  for (const [x, s] of [[-10, 1], [-3, -1], [6, 1], [12, -1]]) traco(retPts(x - 2.5, 6 + s * p * 0.3, 5, 14, 6), { fill: '#2b2b2b', larg: 1.2 });
  traco(oval(0, 2, 16, 9, 12), { fill: '#2b2b2b' });
  for (const x of [-8, -2, 4]) traco([[x, -6], [x + 3, 2], [x + 1, 2], [x + 4, 9]], { fechado: false, larg: 1.4, cor: '#f6f6f6' });
  traco(oval(16, -8, 7, 7, 10), { fill: '#2b2b2b' });
  traco([[10, -14], [8, -26], [14, -18], [16, -30], [20, -16]], { fill: '#f8d030', larg: 1.2 });   // crina de raio
  traco(oval(18, -9, 2, 2, 6), { fill: '#5ad0f0', semLinha: true });
}
function desJoltik(t, a) {
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) risco(s * 4, 4, s * (10 + i * 1.5), 6 + i * 2 + Math.sin(t * 8 + i) * 1.5, { larg: 1.4, cor: '#d8a830' });
  traco(oval(0, 2, 9, 8, 12), { fill: '#f8d030' });
  traco(oval(0, -2, 6, 4, 10), { fill: '#f0e070', larg: 0.8 });
  for (const s of [-1, 1]) { traco(oval(s * 3.5, 2, 2.6, 3, 8), { fill: '#5ab0f0', larg: 0.9 }); bolinha(s * 3.5, 2, 1.1, '#1b1b1b', { semLinha: true }); }
}
function desEmolga(t, a) {
  const b = Math.sin(t * 3 + (a.fase || 0)) * 2;
  ctx.translate(0, b - 6);
  for (const s of [-1, 1]) traco([[s * 6, -2], [s * 22, 4], [s * 18, 12], [s * 6, 8]], { fill: '#f6e8a0', larg: 1.2 });
  traco(oval(0, 2, 9, 11, 12), { fill: '#f6f6f6' });
  traco(oval(0, -10, 10, 9, 12), { fill: '#f6f6f6' });
  traco([[-6, -16], [0, -12], [6, -16], [0, -22]], { fill: '#2b2b2b', larg: 1 });
  for (const s of [-1, 1]) traco([[s * 5, -16], [s * 12, -28], [s * 10, -14]], { fill: '#2b2b2b', larg: 1.1 });
  for (const s of [-1, 1]) bolinha(s * 6, -6, 2.4, '#f8d030');
  olho(-3, -10, 1.3, 1.8); olho(3, -10, 1.3, 1.8);
}
function desZekrom(t, a) {
  const b = Math.sin(t * 1.5) * 2, PRETO = '#24262c', CINZA = '#4a4e58';
  const brilho = 0.5 + Math.sin(t * 6) * 0.5;
  // rabo-gerador
  ctx.save(); ctx.translate(-34, 10);
  traco(oval(0, 0, 14, 14, 16), { fill: PRETO, larg: 1.8 });
  ctx.save(); ctx.globalAlpha = 0.5 + brilho * 0.5; traco(oval(0, 0, 8, 8, 12), { fill: '#5ad0ff', larg: 1 }); ctx.restore();
  ctx.restore();
  // pernas
  for (const s of [-1, 1]) traco([[s * 8, 20], [s * 14, 48], [s * 6, 48], [s * 2, 22]], { fill: PRETO, larg: 1.6 });
  // asas
  for (const s of [-1, 1]) traco([[s * 10, -16], [s * 40, -40], [s * 48, -10], [s * 34, 6], [s * 12, 0]], { fill: PRETO, larg: 1.6 });
  // corpo
  traco(oval(0, 0, 18, 24, 16), { fill: PRETO });
  traco(oval(0, 4, 10, 14, 12), { fill: CINZA, larg: 1 });
  // braços
  for (const s of [-1, 1]) traco([[s * 14, -6], [s * 26, 8], [s * 22, 12], [s * 12, 2]], { fill: PRETO, larg: 1.3 });
  // cabeça
  ctx.translate(0, b);
  traco(oval(2, -32, 12, 10, 14), { fill: PRETO });
  traco([[-6, -38], [-22, -52], [-14, -34]], { fill: PRETO, larg: 1.3 });
  traco([[10, -30], [22, -28], [12, -24]], { fill: PRETO, larg: 1.3 });
  traco(oval(8, -34, 3, 2.4, 8), { fill: '#e3364a', larg: 0.8 });
  // faíscas
  ctx.save(); ctx.globalAlpha = brilho;
  for (let i = 0; i < 3; i++) { const an = t * 5 + i * 2.1, r = 30; risco(Math.cos(an) * r, Math.sin(an) * r, Math.cos(an) * (r + 8), Math.sin(an) * (r + 8) + 4, { larg: 2, cor: '#5ad0ff' }); }
  ctx.restore();
}
Object.assign(DES, { blitzle: desBlitzle, joltik: desJoltik, emolga: desEmolga, zekrom: desZekrom });
Object.assign(PES, { blitzle: 20, joltik: 10, emolga: 24, zekrom: 48 });
Object.assign(NOMES, { blitzle: 'BLITZLE', joltik: 'JOLTIK', emolga: 'EMOLGA', zekrom: 'ZEKROM' });
Object.assign(FORCA, {
  blitzle: { hp: 33, atk: 14, xp: 350 },
  joltik: { hp: 30, atk: 14, xp: 340, trava: { chance: 0.25, txt: 'FICOU PARALISADO ⚡' } },
  emolga: { hp: 32, atk: 14, xp: 345, trava: { chance: 0.25, txt: 'FICOU PARALISADO ⚡' } },
  zekrom: { hp: 180, atk: 16, xp: 3900, pagina: 15, chama: ['blitzle', 'joltik'], raios: { n: 2, dano: 4 },
    clima: { nome: 'RAIO CRUZADO', dano: 8, som: 1800, cor: 'rgba(40,60,120,0.5)', risco: 'rgba(90,208,255,0.9)' } },
});

// raios que furam o papel
function* raiosNoPapel(n, dano, e) {
  bat.furos = bat.furos || [];
  let pegou = false;
  for (let i = 0; i < n; i++) {
    const mira = i === 0 && Math.random() < 0.6;
    const x = mira ? e.x + (Math.random() - 0.5) * 50 : 140 + Math.random() * 680, y = mira ? e.y0 - 30 : 120 + Math.random() * 300;
    bat.raio = { x, y, t: 0.35, pts: [] };
    let px = x + (Math.random() - 0.5) * 80; bat.raio.pts.push([px, -10]);
    for (let k = 1; k <= 10; k++) { px += (Math.random() - 0.5) * 50; bat.raio.pts.push([k === 10 ? x : px, -10 + (y + 10) * k / 10]); }
    som(2200, 80, 0.5, 'sawtooth', 0.08); rabiscoSom(0.4, 4000, 0.25);
    yield* espera(0.25);
    bat.furos.push({ x, y, r: 18 + Math.random() * 12, s: Math.random() * 99 });
    if (Math.hypot(x - e.x, y - (e.y0 - 30)) < 60) pegou = true;
    yield* espera(0.35);
  }
  bat.raio = null;
  if (pegou) { G.pv = Math.max(0, G.pv - dano); e.treme = 0.6; numero(e.x, e.y - 90, dano, '#3a8ad8'); msg('O RAIO TE ACERTOU! ⚡', 1.2); yield* espera(1); }
}
TURNO_CHEFE.raios = function* (a, e) {
  msg('O ZEKROM CHAMOU RAIOS! ⚡⚡', 1.4); yield* espera(0.6);
  yield* raiosNoPapel(a.raios.n + (a.hp < a.max / 2 ? 1 : 0), a.raios.dano, e);
};
EFEITOS_DESENHO.push(b => {
  if (b.furos) for (const f of b.furos) {   // buraco queimado: preto no meio, borda marrom, brasinha
    const pts = []; for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2, r = f.r * (0.75 + h2(f.s | 0, i) * 0.5); pts.push([f.x + Math.cos(an) * r, f.y + Math.sin(an) * r]); }
    ctx.save();
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    const g = ctx.createRadialGradient(f.x, f.y, f.r * 0.6, f.x, f.y, f.r * 1.7);
    g.addColorStop(0, 'rgba(90,50,20,0.9)'); g.addColorStop(1, 'rgba(90,50,20,0)');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(f.x - f.r * 2, f.y - f.r * 2, f.r * 4, f.r * 4); ctx.restore();
    ctx.fillStyle = '#0a0a10'; ctx.fill();
    ctx.strokeStyle = `rgba(255,${120 + Math.sin(tempo * 8 + f.s) * 60},30,0.8)`; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  if (b.raio) {
    b.raio.t -= DT;
    ctx.save();
    ctx.fillStyle = `rgba(220,240,255,${Math.max(0, b.raio.t) * 1.4})`; ctx.fillRect(0, 0, W, H);
    ctx.shadowColor = '#5ad0ff'; ctx.shadowBlur = 20;
    for (const [lw, c] of [[9, 'rgba(90,208,255,0.6)'], [3, '#ffffff']]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); b.raio.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
    ctx.restore();
  }
});

DECOR.pararaio = (x, y, s) => {
  risco(x, y, x, y - 220, { larg: 4, cor: '#6a6a7a' });
  traco([[x - 4, y - 220], [x, y - 250], [x + 4, y - 220]], { fill: '#a8a8b8', larg: 1.4 });
  if (h2(x | 0, Math.floor(tempo * 2)) > 0.85) { ctx.save(); ctx.strokeStyle = '#a0e8ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 250); ctx.lineTo(x - 20, y - 330); ctx.lineTo(x + 10, y - 400); ctx.stroke(); ctx.restore(); }
};
DECOR.nuvemnegra = (x, y, s) => DECOR.nuvem(x, y - 300, 1.6, '#4a4a5a');
DESENHO_COISA.bateria = (x, y) => {
  traco(retPts(x - 18, y - 50, 36, 46, 8), { fill: '#3a3a4a', larg: 2 }); traco(retPts(x - 6, y - 56, 12, 6, 4), { fill: '#a8a8b8', larg: 1.2 });
  const k = (tempo * 0.5) % 1; ctx.fillStyle = '#5ad07a'; ctx.fillRect(x - 12, y - 10 - 34 * k, 24, 34 * k);
  escreve('⚡', x, y - 28, 18, { cor: '#f8d030' });
};
const _desenharClimaP15 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.tempestade2) {
    chuvaRiscos(120, 700, 0.3, 'rgba(160,180,220,0.6)', 1.5, 22);
    if (h2(7, Math.floor(tempo * 1.3)) > 0.8) { ctx.fillStyle = 'rgba(220,240,255,0.25)'; ctx.fillRect(0, 0, W, H); }
  }
  _desenharClimaP15(cam);
};

Object.assign(AREAS, {
  tempestade1: {
    nome: 'CAMPO DOS PARA-RAIOS', pagina: 15, largura: 1900, papel: 'grade', ceu: '#4a5068', linha: '#5a6078', morro: ['#3a4058', '#30364a'], chao: '#8a9088', risca: '#6a7068',
    tempestade2: true,
    saidas: { esq: { area: 'ultra3', x: 1700 }, dir: { area: 'tempestade2', x: 60 } },
    decor: [['placa', 110, 25, 'TEMPESTADE NEGRA'], ['nuvemnegra', 300, 0], ['pararaio', 450, 6], ['pararaio', 800, 120], ['nuvemnegra', 1000, 0], ['pararaio', 1250, 4], ['pararaio', 1600, 125], ['placa', 1840, 25, 'PONTE →']],
    vagantes: [[600, 80, 1, 'blitzle'], [1000, 40, 2, 'joltik'], [1450, 110, 2, 'emolga']],
  },
  tempestade2: {
    nome: 'PONTE DA TEMPESTADE', pagina: 15, largura: 2100, papel: 'grade', ceu: '#383e56', linha: '#484e66', morro: ['#2a3046', '#22283a'], chao: '#9a8a6a', risca: '#7a6a4a',
    tempestade2: true, vento: 220,
    saidas: { esq: { area: 'tempestade1', x: 1840 }, dir: { area: 'tempestade3', x: 60 } },
    decor: [['placa', 110, 25, 'PONTE DA TEMPESTADE'], ['nuvemnegra', 400, 0], ['pararaio', 600, 6], ['nuvemnegra', 1000, 0], ['pararaio', 1300, 125], ['nuvemnegra', 1700, 0], ['placa', 2040, 25, 'OLHO →']],
    vagantes: [[500, 60, 2, 'emolga'], [900, 100, 2, 'blitzle'], [1300, 40, 3, 'joltik'], [1750, 110, 2, 'blitzle']],
  },
  tempestade3: {
    nome: 'OLHO DA TEMPESTADE', pagina: 15, largura: 1900, papel: 'pardo', ceu: '#1e2232', linha: '#2a2e40', morro: ['#22263a', '#1a1e2e'], chao: '#6a6a70', risca: '#4a4a50',
    tempestade2: true, noite: true,
    saidas: { esq: { area: 'tempestade2', x: 2040 } },
    trava: { flag: 'zekrom', x: 1560 }, proxima: { flag: 'zekrom', x: 1800, area: 'pesadelo1', txt: 'PÁGINA 16: CIDADE DOS PESADELOS' },
    decor: [['placa', 110, 25, 'OLHO DA TEMPESTADE'], ['pararaio', 400, 4], ['nuvemnegra', 700, 0], ['pararaio', 1000, 6], ['pararaio', 1300, 125], ['nuvemnegra', 1700, 0]],
    vagantes: [[550, 70, 3, 'joltik'], [950, 110, 2, 'emolga'], [1250, 40, 2, 'blitzle']],
  },
});
NPCS.push(
  { id: 'emolga_guia', area: 'tempestade1', esp: 'emolga', x: 260, z: 110,
    falas: () => ['Mol-mol! Cuidado, aqui chove RAIO!', 'O ZEKROM fica no OLHO DA TEMPESTADE. O rabo dele é um gerador!', 'Os raios dele FURAM O PAPEL. Se um cair em você... ZAP!'] },
  { id: 'meowth_tempestade', area: 'tempestade1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['MIAU! Meu pelo tá todo arrepiado de eletricidade!', 'Compra rápido que eu quero sair daqui!'] },
  { id: 'joltiks', area: 'tempestade2', esp: 'joltik', x: 1050, z: 50,
    desafio: { time: ['joltik', 'joltik', 'joltik'], fala: ['Tzzz! TRÊS JOLTIK!', 'A gente gruda e dá choque! Batalha?'], depois: ['Tzz... descarregou.'] } },
  { id: 'blitzles', area: 'tempestade3', esp: 'blitzle', x: 1430, z: 40,
    desafio: { time: ['blitzle', 'emolga', 'blitzle'], fala: ['NEIGH! Ninguém passa da tempestade!'], depois: ['Neigh... vai lá.'] } },
  { id: 'zekrom', area: 'tempestade3', esp: 'zekrom', x: 1680, z: 60, chefe: 15, tam: 1.5,
    falas: () => G.flags.zekrom ? ['...', '(O rabo do ZEKROM desliga. A chuva para.)', '(Ainda tem uns buracos no céu... pretos como tinta.)']
      : ['VRRRRRRZZZZZOOOOMMM!!', '(O rabo-gerador gira e solta faíscas azuis. Um dragão preto abre as asas.)', 'MEUS RAIOS VÃO FURAR ESSE PAPEL INTEIRO!'],
    escolha: () => G.flags.zekrom ? null : { pergunta: 'Desafiar o ZEKROM?',
      sim: n => abrirDialogo(n, ['ENTÃO SEGURA O RAIO! ⚡'], { fim: () => comecarBatalha(n, ['zekrom']) }),
      nao: n => abrirDialogo(n, ['VRRR... (O rabo desliga.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'bateria', area: 'tempestade1', x: 1100, z: 125, txt: 'Você recarregou na bateria! PV e PE cheios! 🔋' },
  { tipo: 'presente', id: 'pz1', area: 'tempestade1', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pz2', area: 'tempestade2', x: 1600, z: 125, item: 'superbomba', n: 3 },
  { tipo: 'cura', desenho: 'bateria', area: 'tempestade3', x: 1300, z: 125, txt: 'Outra bateria! PV e PE cheios! 🔋' },
  { tipo: 'presente', id: 'pz3', area: 'tempestade3', x: 750, z: 20, item: 'sitrus', n: 4 },
);
RESPAWN[15] = { area: 'tempestade1', x: 1000, quem: { esp: 'emolga' }, falas: ['Mol! Você levou um choque e apagou! Te trouxe planando até aqui.', 'A bateria cura você. Tenta de novo!'] };
FIM_TEXTO[15] = ['Você venceu o ZEKROM, o dragão dos raios!', 'Mas a noite tá chegando... e com ela os pesadelos. A PÁGINA 16 é a CIDADE DOS PESADELOS! 🌑'];
