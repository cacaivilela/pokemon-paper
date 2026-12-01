// POKÉMON PAPER — PÁGINA 4: CÉU NAS NUVENS
// ESCADA DE NUVENS (vento!) → CIDADE NAS NUVENS → TOPO DO ARCO-ÍRIS — chefe ALTARIA (voa: GOLPE não alcança quando ele tá lá no alto)

function asaNuvem(x, y, s) {
  const pts = []; for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; const r = i % 2 ? 1 : 1.25; pts.push([x + Math.cos(an) * 12 * s * r, y + Math.sin(an) * 7 * s * r]); }
  traco(pts, { fill: '#ffffff', larg: 1.6, cor: '#8ab0d0' });
}
function desSwablu(t, a) {
  const bate = Math.sin(t * 10 + (a.fase || 0)) * 3;
  risco(-3, 12, -3, 17, { larg: 1.4, cor: '#d8a040' }); risco(3, 12, 3, 17, { larg: 1.4, cor: '#d8a040' });
  traco([[-9, 4], [-17, 2], [-15, 7]], { fill: '#5ab0e8', larg: 1.3 });
  traco(oval(0, 2, 10, 10), { fill: '#6ac0f0' });
  asaNuvem(-6, 2 + bate, 0.9); asaNuvem(6, 4 - bate, 0.9);
  traco([[-3, -8], [-1, -15], [3, -9]], { fill: '#6ac0f0', larg: 1.2 });
  olho(4, -2, 1.5, 1.8);
  traco([[9, 0], [14, 1.5], [9, 3]], { fill: '#f8d030', larg: 1 });
}
function desHoppip(t, a) {
  const gira = t * 6;
  risco(-4, 12, -5, 17, { larg: 1.6, cor: '#e890b0' }); risco(4, 12, 5, 17, { larg: 1.6, cor: '#e890b0' });
  traco(oval(0, 2, 12, 11), { fill: '#f7a8c8' });
  for (let i = 0; i < 3; i++) { const an = gira + i * Math.PI * 2 / 3; traco([[0, -10], [Math.cos(an) * 16, -14 + Math.sin(an) * 4], [Math.cos(an + 0.4) * 10, -11 + Math.sin(an + 0.4) * 3]], { fill: '#5ab04a', larg: 1.2 }); }
  risco(0, -9, 0, -13, { larg: 1.4 });
  traco(oval(-11, 4, 4, 3, 8), { fill: '#f7a8c8', larg: 1.2 }); traco(oval(11, 4, 4, 3, 8), { fill: '#f7a8c8', larg: 1.2 });
  olho(-3, 0, 1.6, 2.2); olho(5, 0, 1.6, 2.2);
  traco([[0, 5], [1, 6.5], [2, 5]], { fechado: false, larg: 1, treme: 0.3 });
}
function desPidgeotto(t, a) {
  const M = '#b07a3a', pe = Math.sin(a.passo || 0) * 2;
  traco([[-10, 4], [-26, -2], [-22, 4], [-28, 8], [-20, 10], [-26, 14], [-10, 10]], { fill: '#e3364a', larg: 1.4 });
  risco(-5, 15 + pe, -5, 20 + pe, { larg: 1.6, cor: '#d88a8a' }); risco(4, 15 - pe, 4, 20 - pe, { larg: 1.6, cor: '#d88a8a' });
  traco(oval(0, 4, 12, 12), { fill: M });
  traco(oval(4, 6, 6.5, 8), { fill: '#f2dcaa', larg: 1.1 });
  traco(oval(-4, 3, 9, 6, 12, 0.4), { fill: '#8a5a2a', larg: 1.3 });
  traco([[-2, -16], [-16, -28], [-4, -22], [-10, -34], [2, -24], [4, -18]], { fill: '#e3364a', larg: 1.3 });
  traco([[-2, -14], [-12, -24], [0, -20], [-4, -30], [6, -18]], { fill: '#f8d030', larg: 1 });
  traco(oval(6, -10, 10, 8.5), { fill: M });
  traco([[14, -11], [21, -8], [14, -6]], { fill: '#8a8a8a', larg: 1.2 });
  risco(3, -13, 14, -12, { larg: 2 }); olho(9, -12, 1.6, 1.9);
}
function desAltaria(t, a) {
  const bate = Math.sin(t * 3) * 4;
  // asas enormes de nuvem
  for (const s of [-1, 1]) {
    const pts = []; for (let i = 0; i < 16; i++) { const an = i / 16 * Math.PI * 2; const r = i % 2 ? 1 : 1.18; pts.push([s * 30 + Math.cos(an) * 30 * r, 6 + bate * s + Math.sin(an) * 18 * r]); }
    traco(pts, { fill: '#ffffff', larg: 2, cor: '#8ab0d0' });
  }
  traco([[-8, 18], [-28, 30], [-18, 22], [-24, 36], [-6, 24]], { fill: '#5ab0e8', larg: 1.4 });
  traco(oval(0, 10, 16, 14), { fill: '#6ac0f0' });
  traco([[6, 0], [12, -18], [16, -30], [10, -32], [4, -18], [0, -4]], { fill: '#6ac0f0' });
  traco(oval(14, -36, 9, 7.5, 12), { fill: '#6ac0f0' });
  traco([[10, -42], [4, -52], [14, -44]], { fill: '#6ac0f0', larg: 1.3 }); traco([[14, -43], [12, -54], [18, -44]], { fill: '#6ac0f0', larg: 1.3 });
  traco([[22, -37], [30, -35], [22, -32]], { fill: '#f8d030', larg: 1.1 });
  olho(17, -38, 1.6, 2);
  risco(-2, 26, -3, 34, { larg: 1.8, cor: '#d8a040' }); risco(5, 26, 6, 34, { larg: 1.8, cor: '#d8a040' });
}
Object.assign(DES, { swablu: desSwablu, hoppip: desHoppip, pidgeotto: desPidgeotto, altaria: desAltaria });
Object.assign(PES, { swablu: 30, hoppip: 34, altaria: 70 });
Object.assign(NOMES, { swablu: 'SWABLU', hoppip: 'HOPPIP', pidgeotto: 'PIDGEOTTO', altaria: 'ALTARIA' });
Object.assign(FORCA, {
  swablu: { hp: 10, atk: 4, xp: 90, trava: { chance: 0.25, txt: 'DORMIU 💤' } },
  hoppip: { hp: 8, atk: 3, xp: 80 },
  pidgeotto: { hp: 13, atk: 4, xp: 100 },
  altaria: { hp: 50, atk: 6, xp: 650, pagina: 4, voa: true, trava: { chance: 0.3, txt: 'DORMIU 💤' }, chama: ['swablu', 'swablu'] },
});

// ---------------- decoração ----------------
DECOR.nuvem = (x, y, s, cor) => {
  const pts = []; for (let i = 0; i < 14; i++) { const an = Math.PI + i / 13 * Math.PI; const r = i % 2 ? 1 : 1.2; pts.push([x + Math.cos(an) * 70 * s / 1.4 * r, y + Math.sin(an) * 40 * s / 1.4 * r]); }
  traco(pts, { fill: cor || '#ffffff', larg: 2, cor: '#8ab0d0' });
};
DECOR.casanuvem = (x, y, s, cor) => {
  DECOR.nuvem(x, y + 4, s * 1.2);
  const w = 110 * s / 1.4, h = 80 * s / 1.4;
  traco(retPts(x - w / 2, y - h - 10, w, h, 20), { fill: '#fdf8ec', larg: 2.2 });
  traco([[x - w / 2 - 10, y - h - 10], [x, y - h - 62 * s / 1.4], [x + w / 2 + 10, y - h - 10]], { fill: cor, larg: 2.4 });
  traco(retPts(x - 12, y - 52, 24, 42, 12), { fill: '#b07a4a', larg: 2 });
  traco(oval(x + w / 2 - 24, y - h + 14, 11, 11, 12), { fill: '#bfe3f5', larg: 1.8 });
};
DECOR.arcoiris = (x, y, s) => {
  const cores = ['#e3364a', '#f39a3c', '#f8d030', '#5ab04a', '#3a8ae8', '#8a5ad8'];
  cores.forEach((c, i) => {
    const r = (160 - i * 14) * s / 1.4, pts = [];
    for (let k = 0; k <= 16; k++) { const an = Math.PI + k / 16 * Math.PI; pts.push([x + Math.cos(an) * r, y + Math.sin(an) * r]); }
    traco(pts, { fechado: false, larg: 12 * s / 1.4, cor: c, treme: 0.6 });
  });
};
DESENHO_COISA.caminha = (x, y, s) => {
  DECOR.nuvem(x, y, s * 0.9, '#fff6fa');
  escreve('💤', x + 20, y - 50 - Math.sin(tempo * 2) * 4, 18);
};

Object.assign(AREAS, {
  escada: {
    nome: 'ESCADA DE NUVENS', pagina: 4, largura: 1900, papel: 'pautado', ceu: '#dff0ff', linha: '#bcd8f2', morro: ['#ffffff', '#eef6ff'], chao: '#ffffff', risca: '#c8dcf0',
    vento: 160, semSol: false,
    saidas: { esq: { area: 'pico', x: 1880 }, dir: { area: 'cidade_nuvem', x: 60 } },
    decor: [['placa', 110, 25, 'ESCADA DE NUVENS'], ['nuvem', 330, 6], ['nuvem', 640, 125], ['nuvem', 980, 4], ['arcoiris', 1250, 0], ['nuvem', 1560, 120], ['placa', 1830, 25, 'CIDADE →']],
    vagantes: [[480, 60, 1, 'hoppip'], [820, 110, 2, 'hoppip'], [1150, 40, 3, 'hoppip'], [1450, 80, 2, 'swablu']],
  },
  cidade_nuvem: {
    nome: 'CIDADE NAS NUVENS', pagina: 4, largura: 1700, papel: 'pautado', ceu: '#e8f4ff', linha: '#c8dcf2', morro: ['#ffffff', '#f2f8ff'], chao: '#fbfdff', risca: '#d0e0f0',
    saidas: { esq: { area: 'escada', x: 1840 }, dir: { area: 'arco', x: 60 } },
    decor: [['placa', 110, 25, 'CIDADE NAS NUVENS'], ['casanuvem', 330, 4, '#f0a0c0'], ['casanuvem', 720, 6, '#a0c4f0'], ['nuvem', 1000, 125], ['casanuvem', 1200, 4, '#c0e0a0'], ['placa', 1630, 25, 'ARCO-ÍRIS →']],
  },
  arco: {
    nome: 'TOPO DO ARCO-ÍRIS', pagina: 4, largura: 1900, papel: 'grade', ceu: '#fff4fa', linha: '#f0d8e8', morro: ['#ffffff', '#f6eeff'], chao: '#ffffff', risca: '#e0d0f0',
    vento: 220,
    saidas: { esq: { area: 'cidade_nuvem', x: 1640 } },
    trava: { flag: 'altaria', x: 1680 }, proxima: { flag: 'altaria', x: 1850, area: 'selva1', txt: 'PÁGINA 5: SELVA GIGANTE' },
    decor: [['placa', 110, 25, 'TOPO DO ARCO-ÍRIS'], ['arcoiris', 500, 0], ['nuvem', 850, 120], ['arcoiris', 1250, 0], ['nuvem', 1500, 5], ['placa', 1860, 30, 'DESCER ↓']],
    vagantes: [[600, 90, 2, 'swablu'], [950, 40, 3, 'swablu'], [1300, 110, 2, 'hoppip']],
  },
});

NPCS.push(
  { id: 'swablu_escada', area: 'escada', esp: 'swablu', x: 250, z: 80,
    falas: () => ['Piu! Você subiu até o CÉU?!', 'Cuidado com o VENTO: de vez em quando vem uma rajada e te empurra pra trás! 💨'] },
  { id: 'pidgeotto', area: 'escada', esp: 'pidgeotto', x: 1700, z: 50,
    desafio: { time: ['pidgeotto'], fala: ['Eu já fui um PIDGEY igual o carteiro da tua vila!', 'Agora eu voo até as nuvens. Batalha?'], depois: ['Você voa sem asa! Como?!'] } },
  { id: 'meowth_ceu', area: 'cidade_nuvem', esp: 'meowth', x: 520, z: 70, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Bem-vindo à LOJA MAIS ALTA DO MUNDO!', 'Os preços também são altos. Miau.'] },
  { id: 'hoppip_dica', area: 'cidade_nuvem', esp: 'hoppip', x: 900, z: 40,
    falas: () => ['O ALTARIA mora no TOPO DO ARCO-ÍRIS.', 'Ele VOA lá pro alto e aí o GOLPE não alcança!', 'Quando ele tiver lá em cima, usa ESPECIAL ou ITEM. Ou espera ele descer!'] },
  { id: 'swablus', area: 'cidade_nuvem', esp: 'swablu', x: 1400, z: 90,
    desafio: { time: ['swablu', 'swablu', 'swablu'], fala: ['♪ Lá lá lá ♪ A gente canta e faz DORMIR!', 'Três vozes! Batalha?'], depois: ['♪ Desafinamos... ♪'] } },
  { id: 'altaria', area: 'arco', esp: 'altaria', x: 1770, z: 60, chefe: 4, tam: 1.25,
    falas: () => G.flags.altaria ? ['♪ Que batalha linda... ♪', 'Pode descer pelo arco-íris. Lá embaixo tem uma SELVA GIGANTE.']
      : ['♪ Hmmm hmmm... ♪', 'Eu sou o ALTARIA. Eu canto e as nuvens dançam.', 'Quer ver eu cantar BATALHANDO?'],
    escolha: () => G.flags.altaria ? null : { pergunta: 'Desafiar o ALTARIA?',
      sim: n => abrirDialogo(n, ['♪ Então vamos voar! ♪'], { fim: () => comecarBatalha(n, ['altaria']) }),
      nao: n => abrirDialogo(n, ['♪ Fica pra próxima ♪']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'caminha', area: 'cidade_nuvem', x: 1000, z: 120, txt: 'Você deitou na cama de nuvem. PV e PE cheios! ☁️' },
  { tipo: 'presente', id: 'pc1', area: 'escada', x: 1000, z: 130, item: 'melouro', n: 1 },
  { tipo: 'presente', id: 'pc2', area: 'cidade_nuvem', x: 160, z: 120, item: 'lum', n: 2 },
  { tipo: 'presente', id: 'pc3', area: 'arco', x: 1100, z: 20, item: 'superbomba', n: 2 },
);
RESPAWN[4] = { area: 'cidade_nuvem', x: 900, quem: { esp: 'hoppip' }, falas: ['Você caiu de uma nuvem! Eu te trouxe flutuando até aqui. 🌸', 'Descansa na cama de nuvem e tenta de novo!'] };
FIM_TEXTO[4] = ['Você venceu o ALTARIA, a voz das nuvens!', 'Desce o arco-íris: a PÁGINA 5 é a SELVA GIGANTE!'];
