// POKÉMON PAPER — PÁGINA 17: SALÃO DO CRIADOR
// ESCADARIA DE LUZ → JARDIM DAS PLACAS → SALÃO DO CRIADOR
// Chefe ARCEUS: a cada turno ele troca de PLACA (muda de tipo e de cor) e usa o poder daquele tipo
// com os efeitos de TODOS os chefes: fogo, água, raio, rasgo, avesso, infecção, tinta, cinza...

function desTogetic(t, a) {
  const b = Math.sin(t * 3 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 10);
  for (const s of [-1, 1]) traco([[s * 6, -4], [s * 20, -14], [s * 18, -4], [s * 8, 2]], { fill: '#f6f6f6', larg: 1.2 });
  traco(oval(0, 2, 11, 14, 14), { fill: '#f6f6f6' });
  for (const [x, y, c] of [[-4, 4, '#e3364a'], [4, 8, '#3a8ad8'], [-2, 12, '#3a8ad8'], [5, -2, '#e3364a']]) { traco([[x, y - 2], [x + 2, y], [x, y + 2], [x - 2, y]], { fill: c, larg: 0.6 }); }
  traco([[-6, -10], [-2, -18], [2, -12], [6, -18], [6, -10]], { fill: '#f8e8a0', larg: 1 });
  olho(-3, -6, 1.3, 1.8); olho(3, -6, 1.3, 1.8);
  for (const s of [-1, 1]) traco(retPts(s * 5 - 2, 14, 4, 5, 4), { fill: '#f8e8a0', larg: 0.8 });
}
function desChimecho(t, a) {
  const b = Math.sin(t * 2 + (a.fase || 0)) * 4;
  ctx.translate(Math.sin(t * 1.5) * 3, b - 26);
  traco(oval(0, -16, 6, 4, 10), { fill: '#3a8ad8', larg: 1 });
  traco([[-8, -12], [-10, 8], [10, 8], [8, -12]], { fill: '#e8f0ff', larg: 1.4 });
  traco(retPts(-10, 6, 20, 4, 6), { fill: '#f8d030', larg: 0.9 });
  traco([[-2, 10], [0, 26 + Math.sin(t * 3) * 3], [2, 10]], { fill: '#e8f0ff', larg: 0.9 });
  risco(-4, -4, -2, -2, { larg: 1 }); risco(2, -2, 4, -4, { larg: 1 });
  traco([[-2, 2], [0, 4], [2, 2]], { fill: '#e3364a', larg: 0.8 });
}
function desSolosis(t, a) {
  const b = Math.sin(t * 2.2 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 14);
  traco(oval(0, 0, 15, 15, 18), { fill: 'rgba(140,220,140,0.55)', larg: 1.6, cor: '#3a8a4a' });
  traco(oval(0, 0, 8, 8, 12), { fill: '#c8f0b0', larg: 1 });
  olho(-2.5, -1, 1, 1.5); olho(2.5, -1, 1, 1.5);
  traco([[-1, 3], [0, 4], [1, 3]], { fechado: false, larg: 0.8 });
}
const PLACAS = [
  { tipo: 'FOGO', cor: '#f05a2a' }, { tipo: 'ÁGUA', cor: '#3a8ad8' }, { tipo: 'ELÉTRICO', cor: '#f8d030' },
  { tipo: 'DRAGÃO', cor: '#5a4ad8' }, { tipo: 'FANTASMA', cor: '#6a4a9a' }, { tipo: 'PSÍQUICO', cor: '#e85a9a' },
  { tipo: 'NOTURNO', cor: '#3a2a2a' }, { tipo: 'GELO', cor: '#8ad8f0' }, { tipo: 'TERRA', cor: '#c8a050' },
];
function desArceus(t, a) {
  const b = Math.sin(t * 1.4) * 2, OURO = '#e8c040', BR = '#f6f2e6', CINZA = '#8a8a90';
  const cor = (a.placa && a.placa.cor) || '#c8c8c8';
  // pernas finas com cascos dourados
  for (const [x, y] of [[-22, 30], [-12, 32], [14, 32], [24, 30]]) { traco(retPts(x - 3, y - 18, 6, 30, 6), { fill: BR, larg: 1.3 }); traco(retPts(x - 4, y + 10, 8, 6, 6), { fill: OURO, larg: 1 }); }
  // corpo
  traco(oval(0, 8, 30, 14, 16), { fill: BR });
  traco(oval(0, 14, 24, 8, 14), { fill: CINZA, larg: 1 });
  // a RODA dourada em volta da barriga, com as pedras da cor da placa
  ctx.save(); ctx.translate(0, 8);
  ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(0, 0, 38, 20, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
  ctx.strokeStyle = OURO; ctx.lineWidth = 4.5; ctx.stroke();
  for (let i = 0; i < 4; i++) { const an = Math.PI + 0.35 + i * 0.75; traco(oval(Math.cos(an) * 38, Math.sin(an) * 20, 3.4, 3.4, 8), { fill: cor, larg: 0.8 }); }
  ctx.restore();
  // rabo
  traco([[-28, 4], [-46, -8], [-52, 2], [-40, 10]], { fill: BR, larg: 1.3 });
  // pescoço e cabeça
  ctx.translate(0, b);
  traco([[14, 0], [24, -26], [34, -24], [28, 6]], { fill: BR, larg: 1.6 });
  traco(oval(32, -32, 10, 8, 12), { fill: BR });
  traco([[26, -40], [20, -56], [30, -42]], { fill: BR, larg: 1.2 });   // "crista" pra trás
  traco([[18, -30], [8, -36], [22, -26]], { fill: BR, larg: 1.2 });
  traco(oval(30, -24, 6, 3, 8), { fill: CINZA, larg: 0.8 });
  traco(oval(34, -33, 2.4, 2, 8), { fill: '#3aa84a', larg: 0.7 });
  bolinha(36, -40, 2, cor);
}
Object.assign(DES, { togetic: desTogetic, chimecho: desChimecho, solosis: desSolosis, arceus: desArceus });
Object.assign(PES, { togetic: 30, chimecho: 50, solosis: 32, arceus: 48 });
Object.assign(NOMES, { togetic: 'TOGETIC', chimecho: 'CHIMECHO', solosis: 'SOLOSIS', arceus: 'ARCEUS' });
Object.assign(FORCA, {
  togetic: { hp: 38, atk: 16, xp: 400 },
  chimecho: { hp: 37, atk: 16, xp: 395, trava: { chance: 0.25, txt: 'FICOU CONFUSO 💫' } },
  solosis: { hp: 36, atk: 16, xp: 390, descansa: true },
  arceus: { hp: 220, atk: 18, xp: 5000, pagina: 17, chama: ['togetic', 'chimecho'], placas: true },
});

TURNO_CHEFE.placas = function* (a, e) {
  let P; do { P = PLACAS[Math.floor(Math.random() * PLACAS.length)]; } while (a.placa && P.tipo === a.placa.tipo);
  a.placa = P; bat.placa = { ...P, t: 1.6 };
  msg(`O ARCEUS TROCOU PRA PLACA DE ${P.tipo}! ✨`, 1.6); som(400, 1600, 0.6, 'triangle', 0.06);
  yield* espera(1.4);
  if (P.tipo === 'FOGO') {
    if (!bat.queima) bat.queima = { L: 0, alvo: 0 };
    bat.queima.alvo = Math.min(175, bat.queima.alvo + 30); rabiscoSom(1, 300, 0.2); yield* espera(1.3);
    if (fogoChegou(bat.queima, e.x, e.y0 + 6) || fogoChegou(bat.queima, e.x, e.y0 - 90)) yield* dor(e, 3);
  } else if (P.tipo === 'ÁGUA') {
    if (window.agua3d && window.agua3d.ok) { window.agua3d.onda(); yield* espera(window.agua3d.QUEBRA + 0.1); }
    else { bat.areia = { cor: 'rgba(40,110,220,0.5)', risco: 'rgba(230,250,255,0.95)' }; yield* espera(0.9); bat.areia = null; }
    yield* dor(e, 5);
  } else if (P.tipo === 'ELÉTRICO') {
    yield* raiosNoPapel(3, 5, e);
  } else if (P.tipo === 'DRAGÃO') {
    if (!bat.rasgos) bat.rasgos = [];
    const r = novoRasgo(bat.rasgos, e.x, e.y0 - 40); rasgoSom(); yield* espera(1.2);
    if (r.pegou) yield* dor(e, 5);
  } else if (P.tipo === 'FANTASMA') {
    bat.avesso = !bat.avesso; rabiscoSom(0.7, 1800, 0.2); msg(bat.avesso ? 'O PAPEL VIROU DO AVESSO! 🔄' : 'O papel desvirou! 🔄', 1.4); yield* espera(1.2);
  } else if (P.tipo === 'PSÍQUICO') {
    bat.infec = Math.min(4, (bat.infec || 0) + 1);
    bat.nums.push({ x: e.x, y: e.y - 170, n: `INFECTADO! 🧬 x${bat.infec}`, cor: '#9a2ab0', t: 1.4 }); yield* espera(1);
  } else if (P.tipo === 'NOTURNO') {
    bat.pingos = bat.pingos || [];
    for (let i = 0; i < 5; i++) bat.pingos.push({ x: Math.random() * W, w: 14 + Math.random() * 30, l: 0, alvo: 80 + Math.random() * 180, onda: Math.random() * 9 });
    rabiscoSom(0.8, 300, 0.12); yield* espera(1.2);
  } else if (P.tipo === 'GELO') {
    bat.areia = { cor: 'rgba(240,248,255,0.6)', risco: 'rgba(255,255,255,0.95)' }; rabiscoSom(1, 2500, 0.15); yield* espera(1);
    bat.areia = null; bat.congelado = true; bat.nums.push({ x: e.x, y: e.y - 160, n: 'VOCÊ CONGELOU! 🧊', cor: '#3a8ac0', t: 1.3 }); yield* dor(e, 3);
  } else if (P.tipo === 'TERRA') {
    bat.hex = bat.hex || [];
    for (let i = 0; i < 4; i++) bat.hex.push({ x: 140 + Math.random() * 680, y: 70 + Math.random() * 330, r: 16 + Math.random() * 10, t: 0 });
    bat.treme = 1; rabiscoSom(0.8, 200, 0.2); yield* espera(0.8); yield* dor(e, 4);
  }
  if (a.hp < a.max / 2 && !a.julgou) {   // JULGAMENTO: uma vez só, na metade
    a.julgou = true; bat.julgamento = 2.2;
    msg('JULGAMENTO!!! ⚖️✨', 2); som(200, 1800, 1.5, 'sawtooth', 0.07); rabiscoSom(1.5, 600, 0.25);
    yield* espera(1.8); yield* dor(e, 8);
  }
  return 'fim';
};
EFEITOS_DESENHO.push(b => {
  const a = vivos().find(v => v.placas);
  if (a && a.placa) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.globalAlpha = 0.22; ctx.fillStyle = a.placa.cor; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (b.placa && b.placa.t > 0) {   // a placa aparecendo grandona
    b.placa.t -= DT; const k = Math.min(1, b.placa.t);
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, 260); ctx.rotate(Math.sin(tempo * 3) * 0.05);
    traco(retPts(-60, -80, 120, 160, 14), { fill: b.placa.cor, larg: 3, cor: '#e8c040' });
    escreve(b.placa.tipo, 0, 0, 26, { cor: '#fff', contorno: '#1b1b1b', contornoLarg: 5 });
    ctx.restore();
  }
  if (b.julgamento > 0) {
    b.julgamento -= DT; const k = b.julgamento;
    ctx.fillStyle = `rgba(255,240,180,${Math.min(0.85, k * 0.5)})`; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) { const x = h2(i, 31) * W, y = ((tempo * 900 + h2(31, i) * H) % (H + 200)) - 100; ctx.strokeStyle = '#e8c040'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y - 80); ctx.lineTo(x, y); ctx.stroke(); }
  }
});

DECOR.escadaluz = (x, y, s) => { for (let i = 0; i < 8; i++) traco(retPts(x - 60 + i * 14, y - 20 - i * 30, 70, 12, 8), { fill: `rgba(255,240,180,${0.5 + i * 0.05})`, larg: 1.4, cor: '#e8c040' }); };
DECOR.pilar = (x, y, s) => { traco(retPts(x - 16, y - 260, 32, 260, 10), { fill: '#fffaf0', larg: 2, cor: '#c8a040' }); traco(retPts(x - 22, y - 272, 44, 14, 8), { fill: '#e8c040', larg: 1.6 }); };
DECOR.placa17 = (x, y, s, cor) => {
  const b = Math.sin(tempo * 1.5 + x) * 8;
  ctx.save(); ctx.translate(x, y - 160 + b); ctx.rotate(Math.sin(tempo + x) * 0.1);
  ctx.globalAlpha = 0.35; ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  traco(retPts(-18, -26, 36, 52, 10), { fill: cor, larg: 2, cor: '#e8c040' });
  ctx.restore();
};
DESENHO_COISA.fonteluz = (x, y) => {
  traco(oval(x, y - 6, 40, 12, 16), { fill: '#fff6d0', larg: 2, cor: '#e8c040' });
  ctx.globalAlpha = 0.6; for (let i = 0; i < 5; i++) { const k = (tempo * 0.5 + i / 5) % 1; escreve('✦', x - 20 + i * 10, y - 20 - k * 60, 14, { cor: '#e8c040' }); } ctx.globalAlpha = 1;
};

Object.assign(AREAS, {
  salao1: {
    nome: 'ESCADARIA DE LUZ', pagina: 17, largura: 1900, papel: 'pautado', ceu: '#fff6e0', linha: '#f0e0b8', morro: ['#fff0d0', '#f6e4c0'], chao: '#fffaf0', risca: '#e8d8b0',
    saidas: { esq: { area: 'pesadelo3', x: 1700 }, dir: { area: 'salao2', x: 60 } },
    decor: [['placa', 110, 25, 'SALÃO DO CRIADOR'], ['escadaluz', 400, 6], ['pilar', 700, 125], ['escadaluz', 1000, 4], ['pilar', 1300, 120], ['escadaluz', 1600, 6], ['placa', 1840, 25, 'JARDIM →']],
    vagantes: [[600, 80, 1, 'togetic'], [1000, 40, 2, 'solosis'], [1450, 110, 2, 'chimecho']],
  },
  salao2: {
    nome: 'JARDIM DAS PLACAS', pagina: 17, largura: 2100, papel: 'pautado', ceu: '#fff0d8', linha: '#f0dcb0', morro: ['#f8e8c8', '#f0dcb8'], chao: '#fdf6e6', risca: '#e0d0a8',
    saidas: { esq: { area: 'salao1', x: 1840 }, dir: { area: 'salao3', x: 60 } },
    decor: [['placa', 110, 25, 'JARDIM DAS PLACAS'], ...PLACAS.map((p, i) => ['placa17', 300 + i * 190, i % 2 ? 0 : 6, p.cor]), ['placa', 2040, 25, 'SALÃO →']],
    vagantes: [[500, 60, 2, 'chimecho'], [900, 100, 2, 'togetic'], [1300, 40, 3, 'solosis'], [1750, 110, 2, 'togetic']],
  },
  salao3: {
    nome: 'SALÃO DO CRIADOR', pagina: 17, largura: 1900, papel: 'pardo', ceu: '#f8e8c0', linha: '#e8d0a0', morro: ['#f0d8a8', '#e8cc98'], chao: '#fff6e0', risca: '#d8c090',
    saidas: { esq: { area: 'salao2', x: 2040 } },
    trava: { flag: 'arceus', x: 1560 }, proxima: { flag: 'arceus', x: 1800, area: 'mesa1', txt: 'PÁGINA 18: FORA DO LIVRO' },
    decor: [['placa', 110, 25, 'SALÃO DO CRIADOR'], ['pilar', 400, 4], ['pilar', 700, 125], ['pilar', 1000, 6], ['pilar', 1300, 120], ['pilar', 1840, 5]],
    vagantes: [[550, 70, 3, 'solosis'], [950, 110, 2, 'chimecho'], [1250, 40, 2, 'togetic']],
  },
});
NPCS.push(
  { id: 'togetic_guia', area: 'salao1', esp: 'togetic', x: 260, z: 110,
    falas: () => ['Toge toge! Você chegou no SALÃO DO CRIADOR!', 'Dizem que o ARCEUS criou o mundo inteiro... e tem uma PLACA pra cada tipo.', 'Cada vez que ele troca de placa, ele usa o poder de um chefe que você já venceu!'] },
  { id: 'meowth_arceus', area: 'salao1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau... que lugar bonito. Tudo dourado!', 'Última loja antes do fim do livro! Leva bastante coisa!'] },
  { id: 'chimechos', area: 'salao2', esp: 'chimecho', x: 1050, z: 50,
    desafio: { time: ['chimecho', 'chimecho', 'togetic'], fala: ['Tlim tlim! Somos os sinos do salão!', 'Batalha?'], depois: ['Tlim... pode ir.'] } },
  { id: 'togetics', area: 'salao3', esp: 'togetic', x: 1430, z: 40,
    desafio: { time: ['togetic', 'solosis', 'chimecho'], fala: ['Só quem é muito forte fala com o ARCEUS!'], depois: ['Toge! Você é forte mesmo!'] } },
  { id: 'arceus', area: 'salao3', esp: 'arceus', x: 1680, z: 60, chefe: 17, tam: 1.5,
    falas: () => G.flags.arceus ? ['...', '(O ARCEUS abaixa a cabeça pra você.)', 'EU CRIEI ESTE MUNDO... MAS NÃO FUI EU QUE DESENHEI ELE.', 'QUEM DESENHOU... ESTÁ LÁ FORA. DO LADO DE FORA DO LIVRO.']
      : ['...', '(Uma luz dourada enche o salão. Um bicho branco com uma roda de ouro desce do alto.)', 'EU SOU O ARCEUS. EU CRIEI TODOS QUE VOCÊ VENCEU.', 'MOSTRE QUE MERECE CHEGAR NO FIM DO LIVRO.'],
    escolha: () => G.flags.arceus ? null : { pergunta: 'Desafiar o ARCEUS?',
      sim: n => abrirDialogo(n, ['ENTÃO ENFRENTE O PODER DE TODAS AS PLACAS! ✨'], { fim: () => comecarBatalha(n, ['arceus']) }),
      nao: n => abrirDialogo(n, ['...(Ele espera, paciente.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'fonteluz', area: 'salao1', x: 1100, z: 125, txt: 'A fonte de luz encheu você de energia! PV e PE cheios! ✨' },
  { tipo: 'presente', id: 'pa1', area: 'salao1', x: 1750, z: 130, item: 'lum', n: 4 },
  { tipo: 'presente', id: 'pa2', area: 'salao2', x: 1950, z: 125, item: 'superbomba', n: 4 },
  { tipo: 'cura', desenho: 'fonteluz', area: 'salao3', x: 1300, z: 125, txt: 'Mais uma fonte de luz! PV e PE cheios! ✨' },
  { tipo: 'presente', id: 'pa3', area: 'salao3', x: 750, z: 20, item: 'sitrus', n: 5 },
);
RESPAWN[17] = { area: 'salao1', x: 1000, quem: { esp: 'togetic' }, falas: ['Toge! O poder do ARCEUS te derrubou!', 'A fonte de luz cura você. Tenta de novo!'] };
FIM_TEXTO[17] = ['Você venceu o ARCEUS, o criador do mundo!', 'Mas o mundo foi DESENHADO por alguém... A PÁGINA 18 é FORA DO LIVRO! ✏️'];
