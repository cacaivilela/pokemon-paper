// POKÉMON PAPER — PÁGINA 9: PLANETA DEOXYS
// CRATERA DE POUSO → CAMPO DE CRISTAIS (VÍRUS no ar: precisa do CAPACETE do BEHEEYEM) → NÚCLEO DO PLANETA
// Chefe DEOXYS: quando ele te acerta sem você defender, TE INFECTA (js/rasgo.js). Cada rodada a infecção tira PV.
// FRUTA LUM cura a infecção.

function desElgyem(t, a) {
  const b = Math.sin(t * 2.2 + (a.fase || 0)) * 1.5;
  for (const s of [-1, 1]) traco(retPts(s * 5 - 2.5, 10, 5, 10, 6), { fill: '#8ad0c8', larg: 1.3 });
  traco(oval(0, 8, 9, 8, 12), { fill: '#8ad0c8' });
  traco(oval(0, 9, 4, 4, 8), { fill: '#3a8a6a', larg: 1 });
  for (const s of [-1, 1]) {
    risco(s * 8, 4, s * 15, 0 + b, { larg: 2, cor: '#1b1b1b' });
    for (const [k, c] of [[0, '#e3364a'], [1, '#f8d030'], [2, '#3aa84a']]) bolinha(s * (15 + k * 2), -2 + b - k * 1.5, 1.4, c);
  }
  ctx.translate(0, b * 0.5);
  traco(oval(0, -12, 16, 14, 16), { fill: '#8ad0c8' });
  traco([[-12, -18], [-6, -24], [0, -18], [6, -24], [12, -18]], { fechado: false, larg: 1.2, cor: '#4a8a8a' });
  for (const s of [-1, 1]) { traco(oval(s * 6, -11, 4.5, 6, 10), { fill: '#3ad05a', larg: 1.2 }); bolinha(s * 6 + 1, -9, 1.3, '#1b1b1b', { semLinha: true }); }
}
function desBeheeyem(t, a) {
  const b = Math.sin(t * 2 + (a.fase || 0)) * 1.5;
  traco([[-8, 0], [-10, 22], [10, 22], [8, 0]], { fill: '#a87a5a', larg: 1.6 });
  for (const s of [-1, 1]) {
    traco([[s * 8, 2], [s * 20, 8 + b], [s * 22, 4 + b], [s * 10, -2]], { fill: '#a87a5a', larg: 1.3 });
    for (const [k, c] of [[0, '#e3364a'], [1, '#f8d030'], [2, '#3aa84a']]) bolinha(s * (22 + k * 2.2), 7 + b - k * 2, 1.6, c);
  }
  traco(oval(0, 8, 5, 3, 8), { fill: '#f0e0c0', larg: 1 });
  traco(oval(0, -16, 18, 17, 16), { fill: '#a87a5a' });
  traco(oval(0, -26, 12, 6, 12), { fill: '#c89a7a', larg: 1 });
  for (const s of [-1, 1]) { traco(oval(s * 7, -14, 5, 6, 10), { fill: '#3ad05a', larg: 1.2 }); bolinha(s * 7 + 1, -12, 1.4, '#1b1b1b', { semLinha: true }); }
}
function desClefairy(t, a) {
  const b = Math.sin(t * 3 + (a.fase || 0)) * 1;
  for (const s of [-1, 1]) traco(oval(s * 6, 18, 5, 3, 8), { fill: '#f8b8c8', larg: 1.3 });
  traco(oval(0, 4, 15, 15, 16), { fill: '#f8b8c8' });
  traco([[-12, -12], [-16, -24], [-6, -14]], { fill: '#f8b8c8', larg: 1.4 }); traco([[12, -12], [16, -24], [6, -14]], { fill: '#f8b8c8', larg: 1.4 });
  traco([[-14, -24], [-16, -24], [-15, -20]], { fill: '#5a4a4a', larg: 0.8 }); traco([[14, -24], [16, -24], [15, -20]], { fill: '#5a4a4a', larg: 0.8 });
  traco([[-2, -10], [0, -16 + b], [4, -14], [2, -10]], { fill: '#f8b8c8', larg: 1.1 });
  for (const s of [-1, 1]) traco([[s * 14, 4], [s * 20, 0 + b], [s * 16, 8]], { fill: '#f8b8c8', larg: 1.2 });
  olho(-5, 0, 1.6, 2.2); olho(5, 0, 1.6, 2.2);
  bolinha(-9, 5, 2, '#f08aa0', { semLinha: true }); bolinha(9, 5, 2, '#f08aa0', { semLinha: true });
  traco([[-2, 6], [0, 8], [2, 6]], { fechado: false, larg: 1 });
}
function desDeoxys(t, a) {
  const b = Math.sin(t * 2.4) * 2, onda = t * 3;
  const LAR = '#e8603a', AZ = '#3ac8d8';
  ctx.translate(0, b - 6);
  // pernas finas
  for (const s of [-1, 1]) traco([[s * 4, 18], [s * 10, 38], [s * 16, 52], [s * 8, 52], [s * 2, 36], [s * 0, 20]], { fill: LAR, larg: 1.6 });
  for (const s of [-1, 1]) traco([[s * 6, 34], [s * 12, 36], [s * 10, 42]], { fill: AZ, larg: 1 });
  // tronco
  traco([[-12, -20], [12, -20], [8, 0], [10, 20], [-10, 20], [-8, 0]], { fill: AZ, larg: 1.8 });
  traco([[-12, -20], [-4, -20], [-6, 20], [-10, 20], [-8, 0]], { fill: LAR, larg: 1.4 });
  traco([[12, -20], [4, -20], [6, 20], [10, 20], [8, 0]], { fill: LAR, larg: 1.4 });
  // a pedra roxa no peito
  traco(oval(0, -6, 4.5, 5.5, 10), { fill: '#9a3ac8', larg: 1.4 });
  ctx.fillStyle = 'rgba(255,220,255,0.8)'; ctx.beginPath(); ctx.arc(-1, -8, 1.5, 0, 7); ctx.fill();
  // braços de fita (tentáculos que ondulam)
  for (const s of [-1, 1]) for (const k of [0, 1]) {
    const pts = [];
    for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([s * (12 + u * 34), -16 + k * 8 + u * 6 + Math.sin(u * 7 + onda + k * 2 + s) * 8 * u]); }
    for (let i = 12; i >= 0; i--) { const u = i / 12; pts.push([s * (12 + u * 34), -16 + k * 8 + u * 6 + Math.sin(u * 7 + onda + k * 2 + s) * 8 * u + 5 - u * 3]); }
    traco(pts, { fill: k ? AZ : LAR, larg: 1.3 });
  }
  // cabeça pontuda
  traco([[-10, -22], [-14, -36], [-8, -44], [0, -50], [8, -44], [14, -36], [10, -22]], { fill: LAR, larg: 1.8 });
  traco([[-6, -28], [-8, -38], [0, -42], [8, -38], [6, -28], [0, -24]], { fill: '#1b1b1b', larg: 1 });   // rosto preto
  for (const s of [-1, 1]) traco(oval(s * 3.5, -34, 2.4, 1.6, 8), { fill: AZ, larg: 0.8 });
  for (const s of [-1, 1]) traco([[s * 8, -44], [s * 16, -56], [s * 12, -42]], { fill: AZ, larg: 1.2 });
}
Object.assign(DES, { elgyem: desElgyem, beheeyem: desBeheeyem, clefairy: desClefairy, deoxys: desDeoxys });
Object.assign(PES, { elgyem: 20, beheeyem: 22, clefairy: 20, deoxys: 46 });
Object.assign(NOMES, { elgyem: 'ELGYEM', beheeyem: 'BEHEEYEM', clefairy: 'CLEFAIRY', deoxys: 'DEOXYS' });
Object.assign(FORCA, {
  elgyem: { hp: 18, atk: 8, xp: 195, trava: { chance: 0.25, txt: 'FICOU CONFUSO 💫' } },
  beheeyem: { hp: 22, atk: 8, xp: 215 },
  clefairy: { hp: 20, atk: 7, xp: 200, descansa: true },
  deoxys: { hp: 115, atk: 10, xp: 2000, pagina: 9, chama: ['elgyem', 'elgyem'], infecta: true,
    clima: { nome: 'PSICO IMPULSO', dano: 6, som: 900, cor: 'rgba(200,60,180,0.4)', risco: 'rgba(120,240,240,0.9)' } },
});

// ---------------- itens ----------------
Object.assign(ITENS, { capacete: { nome: 'CAPACETE ESPACIAL', diz: 'não deixa o VÍRUS do planeta entrar', chave: true } });
ORDEM_ITENS.push('capacete');
const _desItemP9 = desItem;
desItem = function (id, x, y, s = 1) {
  if (id === 'capacete') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 83;
    traco(oval(0, 0, 10, 10, 14), { fill: 'rgba(200,240,255,0.7)', larg: 1.5 }); traco(retPts(-10, 6, 20, 5, 8), { fill: '#d8d8d8', larg: 1.2 });
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(-4, -4, 2.5, 0, 7); ctx.fill();
    ctx.restore(); return;
  }
  _desItemP9(id, x, y, s);
};

// ---------------- decoração ----------------
DECOR.cristalroxo = (x, y, s, cor) => {
  const c = cor || '#b070e8', br = 0.5 + Math.sin(tempo * 2 + x) * 0.5;
  ctx.save(); ctx.globalAlpha = 0.25 * br; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - 50 * s, 60 * s, 0, 7); ctx.fill(); ctx.restore();
  for (const [dx, h, w] of [[-18, 70, 12], [0, 110, 16], [20, 80, 12]]) traco([[x + (dx - w) * s, y], [x + (dx - w * 0.7) * s, y - h * 0.7 * s], [x + dx * s, y - h * s], [x + (dx + w * 0.7) * s, y - h * 0.7 * s], [x + (dx + w) * s, y]], { fill: c, larg: 1.8, cor: '#4a2a7a' });
  risco(x - 3 * s, y - 90 * s, x - 2 * s, y - 40 * s, { larg: 1.6, cor: '#f0e0ff' });
};
DECOR.planeta = (x, y, s, cor) => {
  ctx.save(); ctx.translate(x, y - 300);
  traco(oval(0, 0, 50, 50, 20), { fill: cor || '#e8a060', larg: 2 });
  ctx.strokeStyle = '#d8c0f0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 90, 18, -0.3, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
};
DECOR.meteorito = (x, y, s) => {   // a pedra que trouxe o DEOXYS, ainda brilhando
  traco(oval(x, y - 30 * s, 60 * s, 34 * s, 14), { fill: '#5a4a6a', larg: 2.2 });
  for (let i = 0; i < 5; i++) { const an = i * 1.3; risco(x + Math.cos(an) * 30 * s, y - 30 * s + Math.sin(an) * 16 * s, x + Math.cos(an) * 50 * s, y - 30 * s + Math.sin(an) * 26 * s, { larg: 2, cor: '#3ac8d8' }); }
  traco(oval(x, y - 34 * s, 10 * s, 7 * s, 10), { fill: '#9a3ac8', larg: 1.4 });
};
DESENHO_COISA.cura9 = (x, y) => {   // poça de luz azul que cura
  traco(oval(x, y - 6, 46, 14, 16), { fill: 'rgba(120,230,240,0.7)', larg: 2, cor: '#2a6a8a' });
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 4; i++) { const k = (tempo * 0.5 + i / 4) % 1; traco(oval(x - 24 + i * 16, y - 12 - k * 50, 3, 3, 6), { fill: '#c0f8ff', semLinha: true }); }
  ctx.globalAlpha = 1;
};

// esporos/vírus flutuando no ar do planeta
const _desenharClimaP9 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.virus) {
    const forte = !tem('capacete');
    ctx.fillStyle = forte ? 'rgba(130,30,160,0.28)' : 'rgba(130,30,160,0.08)'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < (forte ? 50 : 22); i++) {
      const vx = ((h2(i, 91) * 2400 - cam * 0.6 + Math.sin(tempo + i) * 30) % W + W) % W, vy = ((h2(91, i) * H + Math.cos(tempo * 0.7 + i) * 30) % H + H) % H;
      ctx.fillStyle = i % 2 ? 'rgba(180,70,220,0.55)' : 'rgba(60,210,200,0.55)';
      ctx.beginPath(); ctx.arc(vx, vy, 4 + h2(i, 92) * 4, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(60,10,80,0.5)'; ctx.lineWidth = 1;
      for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2 + tempo; ctx.beginPath(); ctx.moveTo(vx + Math.cos(an) * 5, vy + Math.sin(an) * 5); ctx.lineTo(vx + Math.cos(an) * 9, vy + Math.sin(an) * 9); ctx.stroke(); }
    }
    if (forte) escreve('🧬 VÍRUS NO AR! 🧬', W / 2, 150, 28, { cor: '#9a2ab0', contorno: '#fff' });
    else desItem('capacete', W - 40, 120, 1.8);
  }
  _desenharClimaP9(cam);
};

Object.assign(AREAS, {
  pouso: {
    nome: 'CRATERA DE POUSO', pagina: 9, largura: 1900, papel: 'grade', ceu: '#2a1a4a', linha: '#3a2a5a', morro: ['#5a3a7a', '#4a2e6a'], chao: '#8a7a9a', risca: '#6a5a7a',
    noite: true,
    saidas: { esq: { area: 'buraco', x: 1700 }, dir: { area: 'cristais', x: 60 } },
    decor: [['placa', 110, 25, 'PLANETA DEOXYS'], ['planeta', 400, 0, '#e8a060'], ['meteorito', 650, 6], ['cristalroxo', 950, 125], ['planeta', 1300, 0, '#6ac0e0'], ['cristalroxo', 1550, 4, '#40c8c8'], ['placa', 1840, 25, 'CRISTAIS →']],
    vagantes: [[600, 80, 1, 'elgyem'], [1000, 40, 2, 'clefairy'], [1450, 110, 2, 'elgyem']],
  },
  cristais: {
    nome: 'CAMPO DE CRISTAIS', pagina: 9, largura: 2100, papel: 'grade', ceu: '#3a1a5a', linha: '#4a2a6a', morro: ['#6a3a8a', '#5a2e7a'], chao: '#9a8aaa', risca: '#7a6a8a',
    noite: true, virus: true,
    bloqueio: { item: 'capacete', x: 1000, falas: ['COF COF! O ar tá cheio de VÍRUS do DEOXYS! 🧬', 'Sem um CAPACETE ESPACIAL você vai ficar doente...', '(O BEHEEYEM aqui atrás tem um.)'] },
    saidas: { esq: { area: 'pouso', x: 1840 }, dir: { area: 'nucleo', x: 60 } },
    decor: [['placa', 110, 25, 'CAMPO DE CRISTAIS'], ['cristalroxo', 300, 6], ['cristalroxo', 560, 125, '#40c8c8'], ['cristalroxo', 900, 4], ['planeta', 1200, 0, '#f0d060'], ['cristalroxo', 1400, 120, '#e870c0'], ['cristalroxo', 1750, 6], ['placa', 2040, 25, 'NÚCLEO →']],
    vagantes: [[500, 60, 2, 'elgyem'], [1300, 100, 2, 'beheeyem'], [1700, 40, 3, 'clefairy']],
  },
  nucleo: {
    nome: 'NÚCLEO DO PLANETA', pagina: 9, largura: 1900, papel: 'pardo', ceu: '#1a0a2a', linha: '#2a1a3a', morro: ['#4a1a5a', '#3a1048'], chao: '#6a4a7a', risca: '#4a3a5a',
    noite: true, virus: true,
    saidas: { esq: { area: 'cristais', x: 2040 } },
    trava: { flag: 'deoxys', x: 1560 }, proxima: { flag: 'deoxys', x: 1800, area: 'avenida', txt: 'PÁGINA 10: LUMIOSE' },
    decor: [['placa', 110, 25, 'NÚCLEO DO PLANETA'], ['cristalroxo', 400, 4, '#e870c0'], ['meteorito', 700, 120], ['cristalroxo', 1000, 6, '#40c8c8'], ['cristalroxo', 1300, 125], ['cristalroxo', 1820, 5, '#e870c0']],
    vagantes: [[550, 70, 3, 'elgyem'], [950, 110, 2, 'beheeyem'], [1250, 40, 2, 'clefairy']],
  },
});

NPCS.push(
  { id: 'clefairy_guia', area: 'pouso', esp: 'clefairy', x: 260, z: 110,
    falas: () => ['Clefa! Você chegou no PLANETA DEOXYS! 🪐', 'O DEOXYS nasceu de um VÍRUS que veio num meteoro.', 'Se ele te acertar, ele te INFECTA! Leva FRUTA LUM: ela cura!'] },
  { id: 'meowth_espaco', area: 'pouso', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau?! Eu tô no ESPAÇO?! Como assim?!', 'Bom... já que eu tô aqui, compra alguma coisa! A FRUTA LUM tá em promoção!'] },
  { id: 'elgyems', area: 'cristais', esp: 'elgyem', x: 650, z: 40,
    desafio: { time: ['elgyem', 'elgyem'], fala: ['Bip bip! Somos os ELGYEM!', 'A gente ROUBOU o capacete do BEHEEYEM! Quer de volta? Batalha!'], depois: ['Bip... toma, devolve pra ele.'] } },
  { id: 'beheeyem_capacete', area: 'cristais', esp: 'beheeyem', x: 820, z: 100, tam: 1.2,
    falas: () => G.flags.capacete ? ['Com o CAPACETE ESPACIAL o vírus não entra. 🧑‍🚀', 'Mas na batalha o DEOXYS te infecta direto... DEFENDE na hora do  !']
      : G.flags.elgyems ? ['Você pegou meu capacete dos ELGYEM! Bip bip, obrigado!', 'Pode ficar com ele: o CAPACETE ESPACIAL! 🧑‍🚀', 'Com ele dá pra passar pelo VÍRUS do campo!']
      : ['Bip... os ELGYEM roubaram meu CAPACETE ESPACIAL...', 'Se você pegar de volta, pode ficar com ele!'],
    fim: () => { if (G.flags.elgyems && !G.flags.capacete) { G.flags.capacete = true; dar('capacete'); som(900, 1600, 0.25, 'triangle', 0.07); salvar(); } } },
  { id: 'beheeyems', area: 'nucleo', esp: 'beheeyem', x: 1430, z: 40,
    desafio: { time: ['beheeyem', 'elgyem', 'beheeyem'], fala: ['BIP! O DEOXYS manda em nós! Ninguém passa!'], depois: ['Bip... ele tá lá na frente. Boa sorte, terráqueo.'] } },
  { id: 'deoxys', area: 'nucleo', esp: 'deoxys', x: 1680, z: 60, chefe: 9, tam: 1.5,
    falas: () => G.flags.deoxys ? ['...', '(O DEOXYS flutua quietinho. A pedra do peito pisca devagar.)', '(O vírus do ar sumiu.)']
      : ['...bzzzzzzt...', '(Os braços de fita se mexem sozinhos. A pedra roxa do peito brilha.)', 'VOCÊ... SERÁ... INFECTADO.'],
    escolha: () => G.flags.deoxys ? null : { pergunta: 'Desafiar o DEOXYS?',
      sim: n => abrirDialogo(n, ['INICIANDO... INFECÇÃO. 🧬'], { fim: () => comecarBatalha(n, ['deoxys']) }),
      nao: n => abrirDialogo(n, ['...bzzt. (Ele volta a flutuar.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'cura9', area: 'pouso', x: 1100, z: 125, txt: 'Uma poça de luz azul... Você se sentiu ótimo! PV e PE cheios! ✨' },
  { tipo: 'presente', id: 'pd1', area: 'pouso', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pd2', area: 'cristais', x: 1500, z: 125, item: 'superbomba', n: 2 },
  { tipo: 'cura', desenho: 'cura9', area: 'nucleo', x: 1300, z: 125, txt: 'Mais uma poça de luz! PV e PE cheios! ✨' },
  { tipo: 'presente', id: 'pd3', area: 'nucleo', x: 750, z: 20, item: 'lum', n: 3 },
);
RESPAWN[9] = { area: 'pouso', x: 1000, quem: { esp: 'clefairy' }, falas: ['Clefa! O vírus te derrubou! Eu te trouxe de volta pra CRATERA.', 'A poça de luz cura você. Leva FRUTA LUM pra curar a infecção!'] };
FIM_TEXTO[9] = ['Você venceu o DEOXYS e curou o planeta!', 'Uma nave te leva de volta pra Terra... a PÁGINA 10 é LUMIOSE! 🗼'];
