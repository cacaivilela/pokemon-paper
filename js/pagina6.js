// POKÉMON PAPER — PÁGINA 6: MAR PROFUNDO
// RECIFE DE CORAL → MAR PROFUNDO (escuro: o CHINCHOU ilumina) → ABISMO DO KYOGRE — chefe KYOGRE
// Você anda dentro de uma bolha de ar, mais devagar.

function desHorsea(t, a) {
  const b = Math.sin(t * 3 + (a.fase || 0)) * 2;
  ctx.translate(0, b);
  traco([[-2, 6], [-6, 14], [-2, 20], [4, 18], [2, 14]], { fechado: false, larg: 3, cor: '#5ab0e8' });
  traco(oval(0, 0, 8, 12), { fill: '#6ac0f0' });
  traco(oval(2, 3, 4, 8), { fill: '#f6e6a8', larg: 1 });
  for (const y of [0, 4]) risco(1, y, 5, y, { larg: 0.8 });
  traco([[-6, -4], [-14, -8], [-12, -2], [-16, 0], [-7, 2]], { fill: '#f6e6a8', larg: 1.2 });
  traco(oval(3, -14, 7, 6.5, 12), { fill: '#6ac0f0' });
  traco([[8, -15], [17, -14], [17, -11], [8, -11]], { fill: '#6ac0f0', larg: 1.3 });
  traco([[-2, -19], [-6, -26], [1, -21]], { fill: '#6ac0f0', larg: 1 });
  olho(4, -16, 1.4, 1.8, '#c8303a');
}
function desChinchou(t, a) {
  const brilho = 0.6 + Math.sin(t * 5) * 0.4;
  for (const s of [-1, 1]) {
    risco(s * 4, -10, s * 12, -26, { larg: 1.6 });
    ctx.globalAlpha = brilho * 0.5; ctx.fillStyle = '#fff6a0'; ctx.beginPath(); ctx.arc(s * 12, -28, 10, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    traco(oval(s * 12, -28, 4.5, 4.5, 10), { fill: s < 0 ? '#f8e040' : '#6ac0f0', larg: 1.3 });
  }
  traco([[-14, 4], [-22, -2], [-20, 8], [-22, 14], [-12, 9]], { fill: '#5a8ae0', larg: 1.3 });
  traco(oval(0, 4, 14, 12), { fill: '#5a8ae0' });
  traco(oval(3, 10, 8, 4.5, 10), { fill: '#f6e6a8', larg: 1 });
  traco(oval(4, -1, 3.5, 4.5, 10), { fill: '#f8e040', larg: 1.2 }); bolinha(4.5, -1, 1.6, '#222', { semLinha: true });
  traco([[8, 6], [13, 7], [8, 9]], { fill: '#fff', larg: 0.8, treme: 0.2 });
}
function desTentacool(t, a) {
  for (let i = 0; i < 6; i++) { const x = -9 + i * 3.6; traco([[x, 4], [x + Math.sin(t * 3 + i) * 3, 12], [x + Math.sin(t * 3 + i + 1) * 4, 19]], { fechado: false, larg: 1.8, cor: '#5a9ad0' }); }
  traco([[-6, 4], [-4, 12], [-2, 4]], { fill: '#e890b0', larg: 1 }); traco([[2, 4], [4, 12], [6, 4]], { fill: '#e890b0', larg: 1 });
  const corpo = []; for (let i = 0; i <= 14; i++) { const an = Math.PI + i / 14 * Math.PI; corpo.push([Math.cos(an) * 13, 4 + Math.sin(an) * 22]); }
  traco(corpo, { fill: 'rgba(140,200,250,0.85)', larg: 1.8, cor: '#3a7ac0' });
  traco(oval(-6, -6, 3.5, 3.5, 10), { fill: '#e3364a', larg: 1.2 }); traco(oval(6, -6, 3.5, 3.5, 10), { fill: '#e3364a', larg: 1.2 });
  traco(oval(0, -14, 2.5, 2.5, 8), { fill: '#e3364a', larg: 1 });
  olho(-3, 0, 1.2, 1.6); olho(3, 0, 1.2, 1.6);
}
function desKyogre(t, a) {
  const b = Math.sin(t * 1.6) * 3, nada = Math.sin(t * 2.5) * 0.15;
  ctx.translate(0, b);
  // nadadeiras de baixo
  for (const s of [-1, 1]) traco([[s * 10, 22], [s * 40, 44 + nada * 20 * s], [s * 52, 38], [s * 28, 16]], { fill: '#2a5ab0', larg: 2 });
  // rabo
  traco([[-40, 0], [-70, -18], [-62, 0], [-72, 20], [-40, 12]], { fill: '#2a5ab0', larg: 2 });
  // corpo
  traco(oval(0, 4, 48, 26, 22), { fill: '#3a6ad0' });
  traco(oval(8, 16, 34, 12, 18), { fill: '#f2f2f2', larg: 1.6 });
  // linhas vermelhas
  for (const [x, y, x2, y2] of [[-30, -8, -6, -16], [-6, -16, 18, -12], [-24, 4, -4, -2]]) { risco(x, y, x2, y2, { larg: 3.5, cor: '#e3364a' }); }
  for (const s of [-1, 1]) traco(oval(-8 + s * 14, -12, 4, 3, 8), { fill: '#f8e040', larg: 1 });
  // nadadeiras de cima
  traco([[-20, -18], [-40, -44], [-12, -24]], { fill: '#2a5ab0', larg: 2 }); traco([[6, -20], [10, -46], [20, -20]], { fill: '#2a5ab0', larg: 2 });
  // cara
  traco(oval(36, -4, 4.5, 3, 10), { fill: '#fff', larg: 1.2 }); bolinha(37.5, -4, 1.6, '#e3364a', { semLinha: true });
  traco([[24, 8], [36, 10], [46, 6]], { fechado: false, larg: 1.8 });
}
Object.assign(DES, { horsea: desHorsea, chinchou: desChinchou, tentacool: desTentacool, kyogre: desKyogre });
Object.assign(PES, { horsea: 22, chinchou: 26, tentacool: 22, kyogre: 46 });
Object.assign(NOMES, { horsea: 'HORSEA', chinchou: 'CHINCHOU', tentacool: 'TENTACOOL', kyogre: 'KYOGRE' });
Object.assign(FORCA, {
  horsea: { hp: 13, atk: 5, xp: 130 },
  chinchou: { hp: 14, atk: 5, xp: 140, trava: { chance: 0.3, txt: 'FICOU PARALISADO ⚡' } },
  tentacool: { hp: 14, atk: 5, xp: 140, espinhos: true },
  kyogre: { hp: 78, atk: 7, xp: 1300, pagina: 6, geiser: true, chama: ['tentacool', 'tentacool'], descansa: true,
    clima: { nome: 'ONDA GIGANTE', agua3d: true, logo: true, dano: 4, som: 300, cor: 'rgba(40,110,220,0.5)', risco: 'rgba(230,250,255,0.95)' } },
});

// ---------------- decoração ----------------
DECOR.coral = (x, y, s, cor) => {
  const c = cor || '#f07a8a';
  const galhos = [[0, -70, 0], [-20, -50, -0.5], [18, -56, 0.5], [-8, -36, -0.9], [12, -30, 0.9]];
  for (const [dx, dy] of galhos) { risco(x, y, x + dx * s, y + dy * s, { larg: 7 * s, cor: c }); traco(oval(x + dx * s, y + dy * s, 6 * s, 6 * s, 8), { fill: c, larg: 1.4 }); }
};
DECOR.alga = (x, y, s) => {
  for (let k = 0; k < 3; k++) {
    const pts = []; for (let i = 0; i <= 8; i++) pts.push([x + k * 10 + Math.sin(tempo * 1.5 + i * 0.7 + k) * 8, y - i * 14 * s]);
    traco(pts, { fechado: false, larg: 4, cor: '#3a9a5a', treme: 0.6 });
  }
};
DECOR.navio = (x, y, s) => {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12);
  traco([[-120 * s, -60 * s], [110 * s, -60 * s], [80 * s, 0], [-100 * s, 0]], { fill: '#7a5a3a', larg: 2.4 });
  for (let i = 1; i < 4; i++) risco(-110 * s, -60 * s + i * 15 * s, 100 * s, -60 * s + i * 15 * s, { larg: 1 });
  risco(-10 * s, -60 * s, -14 * s, -200 * s, { larg: 5, cor: '#6a4a2a' });
  traco([[-12 * s, -190 * s], [50 * s, -150 * s], [-12 * s, -110 * s]], { fill: 'rgba(230,220,200,0.7)', larg: 1.6 });
  traco(oval(40 * s, -34 * s, 12 * s, 12 * s, 10), { fill: '#2a3a4a', larg: 1.6 });
  ctx.restore();
};
DECOR.rochamar = (x, y, s) => { traco(oval(x, y - 24 * s, 60 * s, 30 * s, 12), { fill: '#4a5a7a', larg: 2 }); traco(oval(x + 20 * s, y - 40 * s, 10 * s, 6 * s, 8), { fill: '#6a7a9a', semLinha: true }); };
DESENHO_COISA.concha = (x, y) => {
  const ab = Math.sin(tempo * 1.5) * 0.15 + 0.25;
  traco(oval(x, y - 10, 34, 14, 14), { fill: '#f4c8d8', larg: 2 });
  ctx.save(); ctx.translate(x, y - 12); ctx.rotate(-ab);
  const pts = []; for (let i = 0; i <= 10; i++) { const an = Math.PI + i / 10 * Math.PI; pts.push([Math.cos(an) * 34, Math.sin(an) * 30]); }
  traco(pts, { fill: '#f8d8e4', larg: 2 }); for (let i = 1; i < 6; i++) risco(0, 0, Math.cos(Math.PI + i / 6 * Math.PI) * 32, Math.sin(Math.PI + i / 6 * Math.PI) * 28, { larg: 1 });
  ctx.restore();
  traco(oval(x, y - 14, 8, 8, 10), { fill: '#ffffff', larg: 1.4, cor: '#d8c0d0' });
};

Object.assign(AREAS, {
  recife: {
    nome: 'RECIFE DE CORAL', pagina: 6, largura: 1900, papel: 'grade', ceu: '#4a9ad0', linha: '#6ab0e0', morro: ['#3a7ab0', '#2a6aa0'], chao: '#e8d8a8', risca: '#c8b888',
    mar: true, escuro: 0.2,
    saidas: { esq: { area: 'ultra', x: 1700 }, dir: { area: 'fundo', x: 60 } },
    decor: [['placa', 110, 25, 'RECIFE DE CORAL'], ['coral', 280, 8, '#f07a8a'], ['alga', 420, 120], ['coral', 640, 4, '#f8a040'], ['rochamar', 900, 125], ['coral', 1120, 6, '#b07ae0'],
            ['alga', 1300, 10], ['coral', 1560, 3, '#f07a8a'], ['placa', 1830, 25, 'FUNDO →']],
    vagantes: [[560, 70, 1, 'horsea'], [980, 40, 2, 'horsea'], [1400, 110, 2, 'tentacool']],
  },
  fundo: {
    nome: 'MAR PROFUNDO', pagina: 6, largura: 2100, papel: 'grade', ceu: '#1a4a8a', linha: '#2a5a9a', morro: ['#1a3a6a', '#12305a'], chao: '#8a8a7a', risca: '#6a6a5a',
    mar: true, escuro: 0.55,
    saidas: { esq: { area: 'recife', x: 1840 }, dir: { area: 'abismo', x: 60 } },
    decor: [['placa', 110, 25, 'MAR PROFUNDO'], ['rochamar', 380, 6], ['alga', 600, 125], ['navio', 1000, 2], ['rochamar', 1400, 120], ['alga', 1650, 8], ['placa', 2040, 25, 'ABISMO →']],
    vagantes: [[500, 90, 2, 'tentacool'], [800, 30, 2, 'chinchou'], [1300, 70, 3, 'tentacool'], [1750, 110, 2, 'horsea']],
  },
  abismo: {
    nome: 'ABISMO DO KYOGRE', pagina: 6, largura: 1900, papel: 'pardo', ceu: '#0e2a5a', linha: '#1a3a6a', morro: ['#0e2448', '#0a1c3a'], chao: '#5a6070', risca: '#40485a',
    mar: true, escuro: 0.78,
    saidas: { esq: { area: 'fundo', x: 2040 } },
    trava: { flag: 'kyogre', x: 1560 }, proxima: { flag: 'kyogre', x: 1800, area: 'canion1', txt: 'PÁGINA 7: CÂNION LABAREDA' },
    decor: [['placa', 110, 25, 'ABISMO DO KYOGRE'], ['rochamar', 400, 4], ['alga', 650, 120], ['rochamar', 950, 8], ['coral', 1200, 125, '#5a7ad0'], ['rochamar', 1850, 5]],
    vagantes: [[550, 60, 3, 'tentacool'], [900, 110, 2, 'chinchou'], [1250, 40, 3, 'horsea']],
  },
});

NPCS.push(
  { id: 'horsea_guia', area: 'recife', esp: 'horsea', x: 260, z: 110,
    falas: () => ['Blub! Uau, você tá dentro de uma BOLHA DE AR!', 'Aqui embaixo a gente anda mais devagar. E lá no fundo é ESCURO!', 'Quem mora no ABISMO é o KYOGRE... ele faz ONDAS GIGANTES.'] },
  { id: 'meowth_mar', area: 'recife', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Blub! Eu tô de CAPACETE, tá vendo? 🫧', 'Comprar embaixo d\'água é igual. Só que molhado.'] },
  { id: 'tentacools', area: 'recife', esp: 'tentacool', x: 1450, z: 40,
    desafio: { time: ['tentacool', 'tentacool'], fala: ['Blub blub! A gente tem tentáculo que QUEIMA!', 'Errou o círculo do GOLPE, se queimou! Batalha?'], depois: ['Blub... a gente vai boiar um pouco.'] } },
  { id: 'chinchou_luz', area: 'fundo', esp: 'chinchou', x: 640, z: 70,
    falas: () => G.flags.luz_chinchou ? ['Minha luz vai com você! ✨ Agora dá pra ver mais longe no escuro.']
      : ['Oi! Tá muito ESCURO aqui, né?', 'Eu tenho luzinhas nas antenas! Vou iluminar o caminho pra você! ✨', '(Agora você enxerga mais longe no fundo do mar!)'],
    fim: () => { if (!G.flags.luz_chinchou) { G.flags.luz_chinchou = true; som(800, 1600, 0.4, 'sine', 0.06); salvar(); } } },
  { id: 'chinchous', area: 'fundo', esp: 'chinchou', x: 1550, z: 100,
    desafio: { time: ['chinchou', 'chinchou', 'chinchou'], fala: ['ZZZT! A gente dá CHOQUE e deixa PARALISADO!', 'Batalha no escuro?'], depois: ['Nossas luzinhas apagaram... 💡'] } },
  { id: 'kyogre', area: 'abismo', esp: 'kyogre', x: 1680, z: 60, chefe: 6, tam: 1.7,
    falas: () => G.flags.kyogre ? ['...', '(O KYOGRE nada em volta de você, calmo.)', '(Parece que ele te respeita agora.)']
      : ['...', 'VUUUUUUUM...', '(Um olho enorme abre no escuro. É o KYOGRE, o rei do mar.)', 'QUEM DESCEU ATÉ O MEU ABISMO?'],
    escolha: () => G.flags.kyogre ? null : { pergunta: 'Desafiar o KYOGRE?',
      sim: n => abrirDialogo(n, ['ENTÃO SINTA A FORÇA DO OCEANO!'], { fim: () => comecarBatalha(n, ['kyogre']) }),
      nao: n => abrirDialogo(n, ['...VUUUM. (Ele fecha o olho.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'concha', area: 'recife', x: 1100, z: 125, txt: 'A concha mágica soltou bolhas de cura. PV e PE cheios! 🐚' },
  { tipo: 'presente', id: 'pm1', area: 'recife', x: 1700, z: 130, item: 'melouro', n: 2 },
  { tipo: 'presente', id: 'pm2', area: 'fundo', x: 1050, z: 125, item: 'superbomba', n: 2 },
  { tipo: 'cura', desenho: 'concha', area: 'abismo', x: 1350, z: 125, txt: 'Mais uma concha mágica! PV e PE cheios! 🐚' },
  { tipo: 'presente', id: 'pm3', area: 'abismo', x: 750, z: 20, item: 'lum', n: 3 },
);
RESPAWN[6] = { area: 'recife', x: 1000, quem: { esp: 'horsea' }, falas: ['Blub! Você afundou! Eu te empurrei de volta pro RECIFE.', 'A concha mágica cura você. Tenta de novo!'] };
FIM_TEXTO[6] = ['Você venceu o KYOGRE, o rei do mar profundo!', 'Segue em frente: a PÁGINA 7 é o CÂNION LABAREDA! 🔥'];
