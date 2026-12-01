// POKÉMON PAPER — PÁGINA 16: CIDADE DOS PESADELOS
// RUA DO SONO → PRAÇA DOS PESADELOS → TORRE DO DARKRAI
// Chefe DARKRAI: a cada turno escorre mais TINTA PRETA pelo papel, e ele pode te fazer DORMIR num PESADELO (dói!).

function desMunna(t, a) {
  const b = Math.sin(t * 1.6 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 14);
  traco(oval(0, 0, 16, 11, 16), { fill: '#f6c8d8' });
  for (const [x, y] of [[-8, -2], [0, 2], [8, -2]]) traco(oval(x, y, 3.6, 3.2, 10), { fill: '#b88ad0', larg: 0.8 });
  traco(oval(14, -4, 6, 5, 10), { fill: '#f6c8d8' });
  olho(15, -5, 1.2, 1.2);
  for (const s of [0, 1]) traco(retPts(-8 + s * 10, 9, 4, 5, 4), { fill: '#f6c8d8', larg: 0.8 });
}
function desMusharna(t, a) {
  const b = Math.sin(t * 1.2 + (a.fase || 0)) * 3;
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const k = (t * 0.3 + i / 3) % 1; traco(oval(14 + k * 10, -20 - k * 30, 6 + k * 8, 4 + k * 6, 10), { fill: '#e8a0d0', semLinha: true }); } ctx.restore();
  ctx.translate(0, b - 10);
  traco(oval(0, 0, 20, 14, 16), { fill: '#e8a0d0' });
  for (const [x, y] of [[-10, -4], [0, -6], [10, -4]]) traco(oval(x, y, 4, 3, 10), { fill: '#b06ac8', larg: 0.8 });
  traco(oval(-6, 4, 12, 7, 12), { fill: '#f6d8e8', larg: 1 });
  risco(-12, 4, -6, 6, { larg: 1 }); risco(-2, 4, 2, 6, { larg: 1 });   // olhinhos fechados
}
function desHaunter(t, a) {
  const b = Math.sin(t * 2.4 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 16);
  traco([[-16, 4], [-20, -10], [-14, -14], [-16, -22], [-6, -18], [0, -26], [6, -18], [16, -22], [14, -14], [20, -10], [16, 4], [8, 14], [0, 10], [-8, 14]], { fill: '#6a4a9a', larg: 1.6 });
  for (const s of [-1, 1]) { traco([[s * 3, -10], [s * 11, -12], [s * 9, -5], [s * 3, -6]], { fill: '#f6f6f6', larg: 1 }); bolinha(s * 7, -8, 1.3, '#1b1b1b', { semLinha: true }); }
  traco([[-8, 0], [8, 0], [4, 5], [-4, 5]], { fill: '#e85a8a', larg: 1 });
  for (const s of [-1, 1]) { const hx = s * (30 + Math.sin(t * 3 + s) * 4), hy = -4 + Math.cos(t * 2.5 + s) * 6; traco([[hx - 5, hy - 4], [hx + 5, hy - 4], [hx + 6, hy + 4], [hx, hy + 6], [hx - 6, hy + 4]], { fill: '#6a4a9a', larg: 1.2 }); }
}
function desDarkrai(t, a) {
  const b = Math.sin(t * 1.3) * 4;
  ctx.translate(0, b - 8);
  // saia/sombra de fumaça
  const saia = [[-20, -4]]; for (let i = 0; i <= 8; i++) { const u = i / 8; saia.push([-20 + u * 40, 40 + Math.sin(u * 9 + t * 3) * 6 + (i % 2 ? 8 : 0)]); } saia.push([20, -4]);
  traco(saia, { fill: '#1a1a22', larg: 1.8 });
  // braços finos
  for (const s of [-1, 1]) traco([[s * 14, -8], [s * 26, 14 + Math.sin(t * 2 + s) * 3], [s * 22, 16], [s * 10, -2]], { fill: '#1a1a22', larg: 1.2 });
  // colarinho vermelho
  traco([[-18, -16], [-8, -8], [0, -14], [8, -8], [18, -16], [10, -22], [-10, -22]], { fill: '#c82a3a', larg: 1.4 });
  // cabeça com o "cabelo" branco
  traco(oval(0, -30, 9, 10, 12), { fill: '#1a1a22' });
  traco([[0, -38], [22, -54], [30, -40], [14, -32], [4, -28]], { fill: '#e8e8f0', larg: 1.4 });
  traco(oval(-2, -28, 3, 2, 8), { fill: '#5ad0f0', larg: 0.7 });
}
Object.assign(DES, { haunter: desHaunter, munna: desMunna, musharna: desMusharna, darkrai: desDarkrai });
Object.assign(PES, { haunter: 36, munna: 30, musharna: 26, darkrai: 46 });
Object.assign(NOMES, { haunter: 'HAUNTER', munna: 'MUNNA', musharna: 'MUSHARNA', darkrai: 'DARKRAI' });
Object.assign(FORCA, {
  haunter: { hp: 36, atk: 15, xp: 380, trava: { chance: 0.25, txt: 'FICOU COM MEDO 👻' } },
  munna: { hp: 34, atk: 15, xp: 370, trava: { chance: 0.25, txt: 'DORMIU 💤' } },
  musharna: { hp: 38, atk: 15, xp: 390, descansa: true },
  darkrai: { hp: 190, atk: 17, xp: 4200, pagina: 16, chama: ['haunter', 'haunter'], tinta: true },
});

TURNO_CHEFE.tinta = function* (a, e) {
  bat.pingos = bat.pingos || [];
  for (let i = 0; i < 4; i++) bat.pingos.push({ x: Math.random() * W, w: 14 + Math.random() * 30, l: 0, alvo: 60 + Math.random() * 160 + bat.pingos.length * 8, onda: Math.random() * 9 });
  for (const p of bat.pingos) p.alvo += 40 + Math.random() * 40;
  msg('A TINTA PRETA DO DARKRAI ESCORRE PELO PAPEL... 🖤', 1.6); rabiscoSom(0.8, 300, 0.12); som(120, 80, 0.8, 'sine', 0.06);
  yield* espera(1.3);
  if (a.turno % 2 === 0 && !bat.congelado) {
    msg('BURACO NEGRO! Você dormiu num PESADELO... 😱', 1.8); som(200, 60, 1, 'sawtooth', 0.05);
    bat.sonho = 2; yield* espera(1.2);
    G.pv = Math.max(0, G.pv - 3); e.treme = 0.5; numero(e.x, e.y - 90, 3, '#5a2a7a'); yield* espera(0.8);
    bat.congelado = 'DORMIU NUM PESADELO 💤';
  }
};
EFEITOS_DESENHO.push(b => {
  if (b.pingos) {
    ctx.save();
    ctx.fillStyle = '#0c0a10';
    for (const p of b.pingos) {
      p.l += (p.alvo - p.l) * Math.min(1, DT * 1.5);
      const x = p.x + Math.sin(tempo * 0.6 + p.onda) * 2;
      ctx.beginPath(); ctx.moveTo(x - p.w / 2 - 8, 0); ctx.lineTo(x - p.w / 2, p.l); ctx.arc(x, p.l, p.w / 2, Math.PI, 0, true); ctx.lineTo(x + p.w / 2 + 8, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x - p.w / 4, 0, 3, p.l - 4); ctx.fillStyle = '#0c0a10';   // brilho de tinta molhada
      const k = (tempo * 0.7 + p.onda) % 1; ctx.beginPath(); ctx.arc(x, p.l + p.w / 2 + k * 60, 4 * (1 - k) + 1, 0, 7); ctx.fill();   // gotinha caindo
    }
    ctx.fillRect(0, 0, W, 14);
    ctx.restore();
  }
  if (b.sonho > 0 || (b.congelado && String(b.congelado).includes('PESADELO'))) {
    b.sonho = Math.max(0, (b.sonho || 0) - DT);
    const g = ctx.createRadialGradient(b.eu.x, b.eu.y - 40, 40, b.eu.x, b.eu.y - 40, 520);
    g.addColorStop(0, 'rgba(20,0,30,0)'); g.addColorStop(1, 'rgba(20,0,30,0.75)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const an = tempo * 0.8 + i; escreve('👁', b.eu.x + Math.cos(an) * 160, b.eu.y - 60 + Math.sin(an) * 90, 26, { cor: '#c82a3a' }); }
  }
});

DECOR.casasono = (x, y, s) => {
  const h = 150, w = 120;
  traco(retPts(x - w / 2, y - h, w, h, 10), { fill: '#3a3448', larg: 2 });
  traco([[x - w / 2 - 10, y - h], [x + 10, y - h - 70], [x + w / 2 + 10, y - h]], { fill: '#2a2236', larg: 2 });
  for (const dx of [-28, 28]) traco(retPts(x + dx - 12, y - h + 30, 24, 30, 8), { fill: h2(x | 0, dx) > 0.5 ? '#f8e08a' : '#1a1622', larg: 1.4 });
  traco(retPts(x - 12, y - 46, 24, 46, 8), { fill: '#1a1622', larg: 1.6 });
};
DECOR.lua = (x, y, s) => { traco(oval(x, y - 380, 40, 40, 18), { fill: '#e8d8f0', larg: 2 }); traco(oval(x + 14, y - 386, 34, 36, 16), { fill: '#2a1a3a', semLinha: true }); };
DESENHO_COISA.cama = (x, y) => {
  traco(retPts(x - 40, y - 26, 80, 22, 8), { fill: '#f0e8ff', larg: 2 }); traco(retPts(x - 44, y - 44, 10, 40, 6), { fill: '#7a5a3a', larg: 1.6 });
  traco(oval(x - 24, y - 32, 12, 6, 10), { fill: '#fff', larg: 1.2 });
  escreve('z', x + 20 + Math.sin(tempo * 2) * 4, y - 50 - (tempo * 10 % 20), 16, { cor: '#3a6fd8' });
};

Object.assign(AREAS, {
  pesadelo1: {
    nome: 'RUA DO SONO', pagina: 16, largura: 1900, papel: 'pautado', ceu: '#2a2238', linha: '#3a3248', morro: ['#3a3048', '#2e263c'], chao: '#7a7088', risca: '#5a5068',
    noite: true,
    saidas: { esq: { area: 'tempestade3', x: 1700 }, dir: { area: 'pesadelo2', x: 60 } },
    decor: [['placa', 110, 25, 'CIDADE DOS PESADELOS'], ['casasono', 350, 4], ['lua', 600, 0], ['casasono', 800, 6], ['casasono', 1200, 2], ['casasono', 1600, 5], ['placa', 1840, 25, 'PRAÇA →']],
    vagantes: [[600, 80, 1, 'munna'], [1000, 40, 2, 'haunter'], [1450, 110, 2, 'munna']],
  },
  pesadelo2: {
    nome: 'PRAÇA DOS PESADELOS', pagina: 16, largura: 2100, papel: 'pautado', ceu: '#1e1828', linha: '#2e2838', morro: ['#2c2438', '#221c2c'], chao: '#6a6078', risca: '#4a4058',
    noite: true, escuro: 0.5,
    saidas: { esq: { area: 'pesadelo1', x: 1840 }, dir: { area: 'pesadelo3', x: 60 } },
    decor: [['placa', 110, 25, 'PRAÇA DOS PESADELOS'], ['casasono', 400, 4], ['lua', 900, 0], ['casasono', 1100, 6], ['casasono', 1500, 3], ['casasono', 1850, 5], ['placa', 2040, 25, 'TORRE →']],
    vagantes: [[500, 60, 2, 'haunter'], [900, 100, 2, 'musharna'], [1300, 40, 3, 'munna'], [1750, 110, 2, 'haunter']],
  },
  pesadelo3: {
    nome: 'TORRE DO DARKRAI', pagina: 16, largura: 1900, papel: 'pardo', ceu: '#100c16', linha: '#1a1622', morro: ['#1e1828', '#16121e'], chao: '#5a5068', risca: '#3a3048',
    noite: true, escuro: 0.65,
    saidas: { esq: { area: 'pesadelo2', x: 2040 } },
    trava: { flag: 'darkrai', x: 1560 }, proxima: { flag: 'darkrai', x: 1800, area: 'salao1', txt: 'PÁGINA 17: SALÃO DO CRIADOR' },
    decor: [['placa', 110, 25, 'TORRE DO DARKRAI'], ['casasono', 400, 4], ['lua', 800, 0], ['casasono', 1000, 6], ['casasono', 1820, 5]],
    vagantes: [[550, 70, 3, 'haunter'], [950, 110, 2, 'musharna'], [1250, 40, 2, 'munna']],
  },
});
NPCS.push(
  { id: 'musharna_guia', area: 'pesadelo1', esp: 'musharna', x: 260, z: 110,
    falas: () => ['Zzzz... eu como sonhos ruins... zzz...', 'Mas o DARKRAI faz pesadelos demais pra eu comer!', 'Ele derrama TINTA PRETA no papel e te faz DORMIR. Se dormir... dói!'] },
  { id: 'meowth_pesadelo', area: 'pesadelo1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['M-m-miau... eu tive um pesadelo que eu fiquei sem moedas!', 'COMPRA ALGUMA COISA, POR FAVOR!'] },
  { id: 'haunters', area: 'pesadelo2', esp: 'haunter', x: 1050, z: 50,
    desafio: { time: ['haunter', 'haunter', 'munna'], fala: ['Hehehe... a gente vive nos pesadelos!', 'Batalha?'], depois: ['Hehe... você acordou.'] } },
  { id: 'munnas', area: 'pesadelo3', esp: 'munna', x: 1430, z: 40,
    desafio: { time: ['munna', 'musharna', 'munna'], fala: ['Zzz... a gente tá sonâmbulo... e bravo!'], depois: ['Zzz... boa noite.'] } },
  { id: 'darkrai', area: 'pesadelo3', esp: 'darkrai', x: 1680, z: 60, chefe: 16, tam: 1.5,
    falas: () => G.flags.darkrai ? ['...', '(O DARKRAI some na sombra.)', '(Pela primeira vez, a cidade dorme sem pesadelos.)']
      : ['...', '(Uma sombra fina com um cabelo branco aparece do nada.)', 'DURMA... E NUNCA MAIS ACORDE.'],
    escolha: () => G.flags.darkrai ? null : { pergunta: 'Desafiar o DARKRAI?',
      sim: n => abrirDialogo(n, ['ENTÃO SONHE COM A ESCURIDÃO! 🌑'], { fim: () => comecarBatalha(n, ['darkrai']) }),
      nao: n => abrirDialogo(n, ['...(Ele vira sombra.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'cama', area: 'pesadelo1', x: 1100, z: 125, txt: 'Você tirou um cochilo SEM pesadelo! PV e PE cheios! 🛏️' },
  { tipo: 'presente', id: 'pk1', area: 'pesadelo1', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pk2', area: 'pesadelo2', x: 1600, z: 125, item: 'superbomba', n: 3 },
  { tipo: 'cura', desenho: 'cama', area: 'pesadelo3', x: 1300, z: 125, txt: 'Mais uma cama boa! PV e PE cheios! 🛏️' },
  { tipo: 'presente', id: 'pk3', area: 'pesadelo3', x: 750, z: 20, item: 'sitrus', n: 4 },
);
RESPAWN[16] = { area: 'pesadelo1', x: 1000, quem: { esp: 'musharna' }, falas: ['Zzz... comi seu pesadelo e você acordou aqui.', 'A cama cura você. Tenta de novo!'] };
FIM_TEXTO[16] = ['Você venceu o DARKRAI e acordou do pesadelo!', 'Uma escada de luz dourada desce do céu... a PÁGINA 17 é o SALÃO DO CRIADOR! ✨'];
