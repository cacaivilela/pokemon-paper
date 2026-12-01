// POKÉMON PAPER — PÁGINA 5: SELVA GIGANTE
// SELVA GIGANTE → RIO DOS CIPÓS → CLAREIRA DO ULTRA BURACO — chefe BUZZWOLE (mostra os músculos: fica mais forte a cada 3 turnos)

function desCaterpie(t, a) {
  const onda = a.passo || t * 3;
  for (let i = 3; i >= 0; i--) {
    const x = -16 + i * 7, y = 8 - (i === 3 ? 8 : 0) + Math.sin(onda + i) * 1.5;
    traco(oval(x, y, i === 3 ? 9 : 6.5, i === 3 ? 9 : 7, 12), { fill: '#7cc84a', larg: 1.6 });
    if (i < 3) bolinha(x, y + 6, 1.8, '#f8e0a0', { semLinha: true });
  }
  traco([[1, -6], [0, -14], [5, -9]], { fill: '#e3364a', larg: 1.2 }); traco([[4, -7], [6, -13], [8, -6]], { fill: '#e3364a', larg: 1.2 });
  traco(oval(9, 0, 3.4, 3.4, 10), { fill: '#f8d030', larg: 1 }); bolinha(9.5, 0, 1.6, '#222', { semLinha: true });
  traco(oval(4, 5, 5, 3, 8), { fill: '#f8e0a0', larg: 1 });
}
function desAipom(t, a) {
  const pe = Math.sin(a.passo || 0) * 2, rabo = Math.sin(t * 4) * 4;
  traco([[-8, 8], [-16, 0], [-20, -14], [-22, -26 + rabo]], { fechado: false, larg: 3, cor: '#8a5ab0' });
  for (const k of [-1, 0, 1]) traco(oval(-22 + k * 5, -30 + rabo + Math.abs(k), 3, 3.5, 8), { fill: '#f4dcc0', larg: 1 });
  traco(oval(-5, 16 + pe, 4, 2.5, 8), { fill: '#8a5ab0', larg: 1.3 }); traco(oval(6, 16 - pe, 4, 2.5, 8), { fill: '#8a5ab0', larg: 1.3 });
  traco(oval(0, 6, 9, 10), { fill: '#9a6ac8' });
  traco([[-12, -10], [-18, -18], [-8, -14]], { fill: '#9a6ac8', larg: 1.2 }); traco(oval(-13, -13, 4, 5, 8), { fill: '#f4dcc0', larg: 1.2 });
  traco(oval(3, -9, 11, 10), { fill: '#9a6ac8' });
  traco([[-4, -18], [2, -24], [0, -17], [7, -22]], { fechado: false, larg: 1.6 });
  traco(oval(5, -7, 7.5, 6.5, 12), { fill: '#f4dcc0', larg: 1.1 });
  bolinha(2, -9, 1.5, '#222'); bolinha(8, -9, 1.5, '#222');
  traco([[2, -4], [5, -2], [9, -4]], { fechado: false, larg: 1.2 });
}
function desParas(t, a) {
  const pe = Math.sin(a.passo || 0) * 2;
  for (const [x, d] of [[-10, pe], [-3, -pe], [4, pe], [11, -pe]]) traco(oval(x, 15 + d, 2.8, 3, 7), { fill: '#f08a3a', larg: 1.2 });
  traco(oval(0, 6, 15, 9), { fill: '#f39a4a' });
  for (const [x, r] of [[-6, 9], [6, 8]]) {
    traco([[x - r, -2], [x - r * 0.6, -2 - r], [x, -4 - r * 1.3], [x + r * 0.6, -2 - r], [x + r, -2]], { fill: '#e3364a', larg: 1.6 });
    bolinha(x - 3, -2 - r * 0.8, 1.6, '#fff6c0', { semLinha: true }); bolinha(x + 3, -2 - r * 0.6, 1.3, '#fff6c0', { semLinha: true });
  }
  olho(12, 3, 1.4, 2.2, '#fff'); bolinha(12.6, 3, 1, '#222', { semLinha: true });
  traco([[15, 7], [20, 5], [17, 9]], { fill: '#f8d8b0', larg: 1 });
}
function desBuzzwole(t, a) {
  const bomba = 1 + Math.sin(t * 4) * 0.04, z = Math.sin(t * 30) * 3;
  // asas
  for (const s of [-1, 1]) traco([[s * 6, -24], [s * 30, -46 + z], [s * 40, -30 + z], [s * 12, -16]], { fill: 'rgba(230,240,255,0.55)', larg: 1.4, cor: '#8a9ab0' });
  // pernas
  for (const s of [-1, 1]) { traco([[s * 6, 26], [s * 12, 46], [s * 20, 48], [s * 14, 26]], { fill: '#c8303a', larg: 1.8 }); }
  // tronco
  traco(oval(0, 8, 22 * bomba, 22, 16), { fill: '#d8343e' });
  traco(oval(0, 20, 14, 10, 12), { fill: '#f08a3a', larg: 1.4 });
  risco(-12, 4, 12, 4, { larg: 1, cor: '#7a1a20' }); risco(0, -10, 0, 12, { larg: 1, cor: '#7a1a20' });
  // braços ENORMES
  for (const s of [-1, 1]) {
    traco(oval(s * 34, -2, 20 * bomba, 16 * bomba, 16, s * 0.4), { fill: '#d8343e' });
    traco(oval(s * 48, 14, 11, 11, 12), { fill: '#e8a040', larg: 1.8 });
    risco(s * 26, -8, s * 40, 4, { larg: 1, cor: '#7a1a20' });
  }
  // cabeça pequena com tromba
  traco(oval(0, -24, 10, 9, 12), { fill: '#d8343e' });
  traco([[6, -22], [20, -16], [22, -14], [7, -19]], { fill: '#3a2a2a', larg: 1.2 });
  traco(oval(2, -27, 5, 4, 10), { fill: '#f8a030', larg: 1.2 });
}
Object.assign(DES, { caterpie: desCaterpie, aipom: desAipom, paras: desParas, buzzwole: desBuzzwole });
Object.assign(PES, { buzzwole: 48, caterpie: 17 });
Object.assign(NOMES, { caterpie: 'CATERPIE', aipom: 'AIPOM', paras: 'PARAS', buzzwole: 'BUZZWOLE' });
Object.assign(FORCA, {
  caterpie: { hp: 11, atk: 4, xp: 100 },
  aipom: { hp: 12, atk: 4, xp: 110, rouba: true },
  paras: { hp: 13, atk: 4, xp: 115, trava: { chance: 0.3, txt: 'DORMIU 💤' } },
  buzzwole: { hp: 62, atk: 6, def: 1, xp: 850, pagina: 5, musculo: true },
});

// ---------------- decoração ----------------
DECOR.arvorao = (x, y, s, cor) => {
  traco([[x - 26 * s, y], [x - 18 * s, y - 150 * s], [x + 18 * s, y - 150 * s], [x + 26 * s, y]], { fill: '#8a5a2a', larg: 2.2 });
  for (let i = 0; i < 4; i++) risco(x - 10 * s + i * 7 * s, y - 20 * s, x - 8 * s + i * 7 * s, y - 130 * s, { larg: 0.9 });
  const copa = []; for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2, r = (i % 2 ? 70 : 82) * s; copa.push([x + Math.cos(an) * r * 1.2, y - 180 * s + Math.sin(an) * r * 0.7]); }
  traco(copa, { fill: cor || '#3a8a3a', larg: 2.2 });
};
DECOR.cogumelo = (x, y, s, cor) => {
  traco(retPts(x - 8 * s, y - 40 * s, 16 * s, 40 * s, 12), { fill: '#f6efe0', larg: 1.8 });
  const ch = []; for (let i = 0; i <= 12; i++) { const an = Math.PI + i / 12 * Math.PI; ch.push([x + Math.cos(an) * 36 * s, y - 40 * s + Math.sin(an) * 28 * s]); }
  traco(ch, { fill: cor || '#e3364a', larg: 2 });
  bolinha(x - 14 * s, y - 52 * s, 4, '#fff'); bolinha(x + 10 * s, y - 58 * s, 5, '#fff'); bolinha(x + 2 * s, y - 46 * s, 3, '#fff');
};
DECOR.cipo = (x, y, s) => {
  const pts = []; for (let k = 0; k <= 10; k++) pts.push([x + Math.sin(k * 0.8 + tempo) * 6, y - 200 * s + k * 20 * s]);
  traco(pts, { fechado: false, larg: 3, cor: '#3a7a2a' });
  for (let k = 1; k < 10; k += 2) traco(oval(pts[k][0] + 6, pts[k][1], 6, 3, 8, 0.5), { fill: '#5ab04a', larg: 1 });
};
DECOR.ultraburaco = (x, y) => {
  const cy = y - 140;
  for (let i = 5; i > 0; i--) { SAL = 600 + i; traco(oval(x, cy, i * 18 + Math.sin(tempo * 2 + i) * 4, i * 24, 18, tempo * 0.3 * (i % 2 ? 1 : -1)), { fill: ['#2a0a4a', '#4a1a7a', '#7a3ab0', '#b06ae0', '#f0c8ff'][5 - i], larg: 1.6, cor: '#f0c8ff', treme: 1.5 }); }
  escreve('✦', x + Math.cos(tempo * 2) * 60, cy + Math.sin(tempo * 2) * 80, 18, { cor: '#f0c8ff' });
};
DESENHO_COISA.florzona = (x, y, s) => {
  risco(x, y, x + 4, y - 50, { larg: 4, cor: '#3a8a3a' });
  for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2 + tempo * 0.2; traco(oval(x + 4 + Math.cos(an) * 20, y - 60 + Math.sin(an) * 14, 14, 9, 10, an), { fill: '#f080b0', larg: 1.6 }); }
  traco(oval(x + 4, y - 60, 10, 8, 10), { fill: '#f8d030', larg: 1.6 });
};

Object.assign(AREAS, {
  selva1: {
    nome: 'SELVA GIGANTE', pagina: 5, largura: 1900, papel: 'pardo', ceu: '#d8e8b8', linha: '#b8c898', morro: ['#5aa04a', '#3a8a3a'], chao: '#8ab85a', risca: '#5a8a3a',
    folhas: true,
    saidas: { esq: { area: 'arco', x: 1800 }, dir: { area: 'selva2', x: 60 } },
    decor: [['placa', 110, 25, 'SELVA GIGANTE'], ['arvorao', 280, 2], ['cogumelo', 520, 120, '#e3364a'], ['cipo', 700, 20], ['arvorao', 900, 4, '#4a9a3a'], ['cogumelo', 1150, 10, '#8a5ad8'],
            ['arvorao', 1450, 3, '#2a7a3a'], ['placa', 1830, 25, 'RIO →']],
    vagantes: [[600, 70, 1, 'caterpie'], [1000, 110, 2, 'caterpie'], [1300, 40, 3, 'caterpie']],
  },
  selva2: {
    nome: 'RIO DOS CIPÓS', pagina: 5, largura: 2000, papel: 'pardo', ceu: '#cce4b0', linha: '#acc490', morro: ['#4a9a4a', '#2a7a3a'], chao: '#7aac4a', risca: '#4a7a2a',
    folhas: true,
    saidas: { esq: { area: 'selva1', x: 1840 }, dir: { area: 'ultra', x: 60 } },
    decor: [['placa', 110, 25, 'RIO DOS CIPÓS'], ['cipo', 300, 10], ['cipo', 360, 30], ['arvorao', 600, 2], ['cogumelo', 820, 125, '#f39a3c'], ['cipo', 1100, 15],
            ['arvorao', 1300, 4, '#3a9a5a'], ['cogumelo', 1600, 8, '#e3364a'], ['placa', 1930, 25, 'CLAREIRA →']],
    vagantes: [[500, 100, 2, 'paras'], [950, 40, 2, 'aipom'], [1400, 90, 3, 'paras'], [1750, 30, 2, 'caterpie']],
  },
  ultra: {
    nome: 'CLAREIRA DO ULTRA BURACO', pagina: 5, largura: 1800, papel: 'grade', ceu: '#e0d0f0', linha: '#c8b8e0', morro: ['#4a8a4a', '#3a6a4a'], chao: '#8aac6a', risca: '#5a7a4a',
    saidas: { esq: { area: 'selva2', x: 1940 } },
    trava: { flag: 'buzzwole', x: 1580 }, proxima: { flag: 'buzzwole', x: 1750, area: 'recife', txt: 'PÁGINA 6: MAR PROFUNDO' },
    decor: [['placa', 110, 25, 'CLAREIRA DO ULTRA BURACO'], ['arvorao', 320, 3], ['cogumelo', 600, 120, '#8a5ad8'], ['ultraburaco', 1700, 0], ['arvorao', 1000, 2, '#3a7a4a'], ['placa', 1770, 30, 'MAR →']],
    vagantes: [[500, 60, 2, 'aipom'], [850, 110, 3, 'caterpie'], [1200, 40, 2, 'paras']],
  },
});

NPCS.push(
  { id: 'caterpie_sonho', area: 'selva1', esp: 'caterpie', x: 300, z: 90,
    falas: () => ['Eu quero virar BUTTERFREE um dia! 🦋', 'Mas desde que aquele BICHO MUSCULOSO apareceu, todo mundo aqui tá com medo...', 'Ele saiu de um BURACO no céu, lá na CLAREIRA!'] },
  { id: 'meowth_selva', area: 'selva1', esp: 'meowth', x: 760, z: 70, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Cuidado com os AIPOM aqui na selva.', 'Eles ROUBAM moedas! Mas se você vencer, eles devolvem.'] },
  { id: 'aipoms', area: 'selva1', esp: 'aipom', x: 1650, z: 50,
    desafio: { time: ['aipom', 'aipom'], fala: ['Hihihi! Suas moedas são NOSSAS!', 'Se a gente te acertar, a gente pega 5 moedas! Batalha?'], depois: ['Tá, tá... toma suas moedas de volta.'] } },
  { id: 'paras_rio', area: 'selva2', esp: 'paras', x: 700, z: 60,
    desafio: { time: ['paras', 'paras', 'paras'], fala: ['Nossos cogumelos soltam pó do SONO...', 'Bocejou? Então batalha! 🍄'], depois: ['Zzz... a gente dormiu primeiro.'] } },
  { id: 'aipom_bom', area: 'selva2', esp: 'aipom', x: 1500, z: 110,
    falas: () => ['Eu sou o único AIPOM que não rouba!', 'O BUZZWOLE fica mais FORTE a cada 3 turnos, mostrando os músculos. 💪', 'Então bate RÁPIDO! Usa LÁPIS DE COR e SUPER BOMBA!'] },
  { id: 'buzzwole', area: 'ultra', esp: 'buzzwole', x: 1640, z: 60, chefe: 5, tam: 1.2,
    falas: () => G.flags.buzzwole ? ['💪 ... ... 💪', '(O BUZZWOLE faz uma pose. Parece que ele gostou de você.)', '(Depois da clareira tem um rio que vai pro MAR.)']
      : ['💪 BZZZZZZ! 💪', '(O BUZZWOLE saiu do ULTRA BURACO e tá mostrando os músculos pra todo mundo.)', '(Ele aponta pra você. Quer uma batalha de FORÇA!)'],
    escolha: () => G.flags.buzzwole ? null : { pergunta: 'Desafiar o BUZZWOLE?',
      sim: n => abrirDialogo(n, ['💪💪💪 BZZZZZZZZ!!! 💪💪💪'], { fim: () => comecarBatalha(n, ['buzzwole']) }),
      nao: n => abrirDialogo(n, ['💪 ... (ele continua fazendo pose)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'florzona', area: 'selva1', x: 1200, z: 125, txt: 'Você bebeu o néctar da flor gigante. PV e PE cheios! 🌺' },
  { tipo: 'presente', id: 'ps1', area: 'selva1', x: 520, z: 30, item: 'lapis', n: 2 },
  { tipo: 'presente', id: 'ps2', area: 'selva2', x: 1150, z: 130, item: 'superbomba', n: 1 },
  { tipo: 'cura', desenho: 'florzona', area: 'ultra', x: 1450, z: 125, txt: 'Mais uma flor gigante! PV e PE cheios! 🌺' },
  { tipo: 'presente', id: 'ps3', area: 'ultra', x: 700, z: 20, item: 'lum', n: 2 },
);
RESPAWN[5] = { area: 'selva1', x: 1100, quem: { esp: 'caterpie' }, falas: ['Ei! Eu te arrastei até a FLOR GIGANTE. Foi difícil, eu só tenho perninha!', 'Bebe o néctar e tenta de novo!'] };
FIM_TEXTO[5] = ['Você venceu o BUZZWOLE, o músculo do ULTRA BURACO!', 'Segue o rio: a PÁGINA 6 é o MAR PROFUNDO!'];
