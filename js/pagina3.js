// POKÉMON PAPER — PÁGINA 3: MONTANHA DE GELO
// VILA DO GELO (a família do EISCUE) → LAGO CONGELADO (escorrega!) → PICO DA NEVASCA (precisa do GORRO DE LÃ) — chefe ABOMASNOW

// ---------------- bichos ----------------
function desSnover(t, a) {
  const pe = Math.sin(a.passo || 0) * 2;
  traco(oval(-5, 17 + pe, 4, 2.5, 8), { fill: '#a8743a', larg: 1.3 }); traco(oval(6, 17 - pe, 4, 2.5, 8), { fill: '#a8743a', larg: 1.3 });
  traco([[-12, 2], [12, 2], [14, 16], [7, 13], [0, 17], [-7, 13], [-14, 16]], { fill: '#5aa84a' });
  traco([[-13, 4], [-21, 0], [-18, 8]], { fill: '#5aa84a', larg: 1.4 }); traco([[13, 4], [21, 0], [18, 8]], { fill: '#5aa84a', larg: 1.4 });
  const top = []; for (let i = 0; i < 12; i++) { const an = Math.PI + i / 11 * Math.PI; top.push([Math.cos(an) * 14, 3 + Math.sin(an) * (i % 2 ? 18 : 21)]); }
  traco(top, { fill: '#f8fbff' });
  traco([[-6, -15], [-2, -24], [1, -15]], { fill: '#5aa84a', larg: 1.2 }); traco([[3, -16], [8, -24], [9, -14]], { fill: '#5aa84a', larg: 1.2 });
  olho(-1, -6, 1.8, 2.2); olho(7, -6, 1.8, 2.2);
  traco([[1, -1], [3, 0.5], [5, -1]], { fechado: false, larg: 1.1, treme: 0.3 });
}
function desSwinub(t, a) {
  const pe = Math.sin(a.passo || 0) * 2;
  for (const [x, d] of [[-8, pe], [7, -pe]]) traco(oval(x, 14 + d, 3.5, 3, 8), { fill: '#6a4a2a', larg: 1.2 });
  const pelo = []; for (let i = 0; i < 18; i++) { const an = i / 18 * Math.PI * 2; const r = i % 2 ? 15 : 17; pelo.push([Math.cos(an) * r, 2 + Math.sin(an) * r * 0.8]); }
  traco(pelo, { fill: '#a8743a' });
  for (const y of [-6, -1, 4]) risco(-10, y, 6, y - 2, { larg: 1, cor: '#5a3a1a' });
  traco(oval(13, 5, 5, 3.5, 10), { fill: '#f0a0a0', larg: 1.4 });
  bolinha(12, 4.5, 0.9, '#5a2a2a', { semLinha: true }); bolinha(15, 4.5, 0.9, '#5a2a2a', { semLinha: true });
}
function desSnorunt(t, a) {
  const pe = Math.sin(a.passo || 0) * 2;
  traco(oval(-5, 17 + pe, 4, 2.5, 8), { fill: '#222', larg: 1.2 }); traco(oval(6, 17 - pe, 4, 2.5, 8), { fill: '#222', larg: 1.2 });
  traco([[0, -26], [-15, 14], [-6, 12], [0, 15], [6, 12], [15, 14]], { fill: '#e8a040' });
  for (const [x, y] of [[-6, -2], [7, 4], [-3, 8]]) traco([[x - 2.5, y], [x, y - 2.5], [x + 2.5, y], [x, y + 2.5]], { fill: '#fff', larg: 0.8, treme: 0.3 });
  traco(oval(1, -6, 7, 6, 12), { fill: '#222', larg: 1.2 });
  traco(oval(-1.5, -6, 2, 2.6, 8), { fill: '#fff6a0', larg: 0.6, cor: '#222' }); traco(oval(4, -6, 2, 2.6, 8), { fill: '#fff6a0', larg: 0.6, cor: '#222' });
}
function desSpheal(t, a) {
  const rola = Math.sin(t * 3) * 0.1;
  ctx.rotate(rola);
  traco(oval(0, 2, 16, 15, 18), { fill: '#6ab0e8' });
  traco(oval(3, 7, 10, 8, 14), { fill: '#f4ecd0', larg: 1.2 });
  traco(oval(-13, 9, 5, 3, 8, 0.5), { fill: '#6ab0e8', larg: 1.3 }); traco(oval(13, 10, 5, 3, 8, -0.5), { fill: '#6ab0e8', larg: 1.3 });
  for (const s of [-1, 1]) for (const [x, y] of [[-6, -9], [-11, -5], [-12, 1]]) bolinha(s * x * -0.5 + (s > 0 ? 6 : -6), y, 1.4, '#e8f6ff', { semLinha: true });
  olho(-2, -4, 1.8, 2.3); olho(7, -4, 1.8, 2.3);
  traco([[1, 1], [3, 3], [5, 1]], { fechado: false, larg: 1.1, treme: 0.3 });
}
function desAbomasnow(t, a) {
  const b = Math.sin(t * 2) * 2;
  traco(oval(-14, 44, 9, 5, 10), { fill: '#f8fbff' }); traco(oval(14, 44, 9, 5, 10), { fill: '#f8fbff' });
  traco([[-26, -10], [26, -10], [30, 30], [20, 26], [12, 38], [0, 30], [-12, 38], [-20, 26], [-30, 30]], { fill: '#f8fbff' });
  traco([[-24, 18], [-16, 28], [-8, 20], [0, 30], [8, 20], [16, 28], [24, 18], [26, 40], [-26, 40]], { fill: '#4a8a5a' });
  for (const s of [-1, 1]) {
    traco([[s * 24, -6], [s * 44, 0 + b * s], [s * 46, 16 + b * s], [s * 30, 10]], { fill: '#f8fbff' });
    for (const k of [0, 6, 12]) traco([[s * (38 + k * 0.3), 4 + k + b * s], [s * (50 + k * 0.2), 2 + k + b * s], [s * (40 + k * 0.3), 9 + k + b * s]], { fill: '#4a8a5a', larg: 1 });
  }
  traco(oval(0, -26, 20, 18, 16), { fill: '#f8fbff' });
  traco([[-18, -32], [-26, -44], [-12, -38], [-4, -48], [2, -38], [12, -46], [14, -36], [24, -40], [18, -28]], { fill: '#f8fbff', larg: 1.8 });
  traco([[-10, -16], [-4, -10], [0, -14], [4, -10], [10, -16], [6, -6], [-6, -6]], { fill: '#4a8a5a', larg: 1.4 });
  for (const s of [-1, 1]) { traco([[s * 3, -30], [s * 12, -32], [s * 11, -26]], { fill: '#5a3a5a', larg: 1.1 }); }
}
Object.assign(DES, { snover: desSnover, swinub: desSwinub, snorunt: desSnorunt, spheal: desSpheal, abomasnow: desAbomasnow });
Object.assign(PES, { abomasnow: 48, spheal: 18 });
Object.assign(NOMES, { snover: 'SNOVER', swinub: 'SWINUB', snorunt: 'SNORUNT', spheal: 'SPHEAL', abomasnow: 'ABOMASNOW' });
Object.assign(FORCA, {
  swinub: { hp: 9, atk: 3, def: 1, xp: 70 },
  snorunt: { hp: 8, atk: 3, xp: 70, trava: { chance: 0.3, txt: 'CONGELOU 🧊' } },
  spheal: { hp: 10, atk: 3, xp: 70 },
  snover: { hp: 10, atk: 3, xp: 80 },
  abomasnow: { hp: 44, atk: 5, xp: 500, pagina: 3, chama: ['snover', 'snover'],
    clima: { nome: 'NEVASCA', dano: 3, som: 2500, cor: 'rgba(240,248,255,0.6)', risco: 'rgba(255,255,255,0.95)', trava: { chance: 0.4, txt: 'CONGELOU 🧊' } } },
});

// ---------------- decoração ----------------
DECOR.pinheiro = (x, y, s) => {
  traco(retPts(x - 6 * s, y - 26 * s, 12 * s, 26 * s, 12), { fill: '#8a5a2a', larg: 1.8 });
  for (let k = 0; k < 3; k++) {
    const w = (52 - k * 12) * s, yb = y - 20 * s - k * 30 * s;
    traco([[x - w, yb], [x, yb - 50 * s], [x + w, yb]], { fill: '#3a7a4a', larg: 2 });
    traco([[x - w * 0.7, yb - 12 * s], [x - w * 0.2, yb - 32 * s], [x, yb - 50 * s], [x + w * 0.3, yb - 30 * s], [x + w * 0.6, yb - 14 * s]], { fill: '#fff', larg: 1.2, semLinha: false });
  }
};
DECOR.boneco = (x, y, s) => {
  traco(oval(x, y - 18 * s, 20 * s, 18 * s, 14), { fill: '#fff', larg: 2 });
  traco(oval(x, y - 48 * s, 14 * s, 13 * s, 12), { fill: '#fff', larg: 2 });
  bolinha(x - 4 * s, y - 51 * s, 1.8, '#222'); bolinha(x + 5 * s, y - 51 * s, 1.8, '#222');
  traco([[x, y - 47 * s], [x + 14 * s, y - 45 * s], [x, y - 43 * s]], { fill: '#f39a3c', larg: 1.2 });
  traco(retPts(x - 12 * s, y - 66 * s, 24 * s, 6 * s, 10), { fill: '#3a3a3a', larg: 1.4 }); traco(retPts(x - 8 * s, y - 82 * s, 16 * s, 16 * s, 10), { fill: '#3a3a3a', larg: 1.4 });
  risco(x - 18 * s, y - 30 * s, x - 34 * s, y - 44 * s, { larg: 1.8, cor: '#8a5a2a' }); risco(x + 18 * s, y - 30 * s, x + 34 * s, y - 40 * s, { larg: 1.8, cor: '#8a5a2a' });
};
DECOR.iglu = (x, y, s, cor) => {
  const pts = []; for (let i = 0; i <= 14; i++) { const an = Math.PI + i / 14 * Math.PI; pts.push([x + Math.cos(an) * 70 * s / 1.4, y + Math.sin(an) * 60 * s / 1.4]); }
  ctx.save(); ctx.translate(5, 5); traco(pts, { fill: 'rgba(0,0,0,.1)', semLinha: true }); ctx.restore();
  traco(pts, { fill: '#f2f8ff', larg: 2.2 });
  for (let k = 1; k < 4; k++) { const yy = y - k * 15 * s / 1.4, w = Math.sqrt(1 - (k * 15 / 60) ** 2) * 70 * s / 1.4; risco(x - w, yy, x + w, yy, { larg: 0.9, cor: '#8ab8d8' }); }
  const port = []; for (let i = 0; i <= 8; i++) { const an = Math.PI + i / 8 * Math.PI; port.push([x + Math.cos(an) * 18, y + Math.sin(an) * 26]); }
  traco(port, { fill: cor || '#3a4a6a', larg: 1.8 });
};
DECOR.cristal = (x, y, s) => {
  traco([[x - 12 * s, y], [x - 16 * s, y - 30 * s], [x - 4 * s, y - 60 * s], [x + 6 * s, y - 34 * s], [x + 12 * s, y]], { fill: 'rgba(170,225,250,0.85)', larg: 1.8, cor: '#4a9ac8' });
  traco([[x + 6 * s, y], [x + 10 * s, y - 22 * s], [x + 20 * s, y - 38 * s], [x + 22 * s, y]], { fill: 'rgba(190,235,255,0.85)', larg: 1.6, cor: '#4a9ac8' });
  risco(x - 8 * s, y - 40 * s, x - 6 * s, y - 20 * s, { larg: 1.4, cor: '#fff' });
};
DESENHO_COISA.fogueira = (x, y, s) => {
  for (const k of [-1, 1]) risco(x - 18, y - 2 + k * 2, x + 18, y - 6 - k * 2, { larg: 4, cor: '#8a5a2a' });
  const f = 1 + Math.sin(tempo * 20) * 0.12;
  traco([[x - 14, y - 6], [x - 10, y - 26 * f], [x - 3, y - 18], [x, y - 36 * f], [x + 5, y - 18], [x + 10, y - 28 * f], [x + 14, y - 6]], { fill: '#f5692a', larg: 1.6 });
  traco([[x - 7, y - 6], [x - 3, y - 20 * f], [x + 2, y - 12], [x + 6, y - 20 * f], [x + 8, y - 6]], { fill: '#ffd23a', semLinha: true });
};

// ---------------- áreas ----------------
Object.assign(AREAS, {
  pe_neve: {
    nome: 'VILA DO GELO', pagina: 3, largura: 1700, papel: 'grade', ceu: '#eef6fc', linha: '#cfe2f0', morro: ['#e4eef8', '#cfe0f0'], chao: '#f6fbff', risca: '#b8d4ea',
    neve: true,
    saidas: { esq: { area: 'vale', x: 1880 }, dir: { area: 'lago', x: 60 } },
    decor: [['placa', 110, 25, 'VILA DO GELO'], ['pinheiro', 260, 4], ['iglu', 480, 6, '#3a4a6a'], ['boneco', 700, 125], ['pinheiro', 860, 3],
            ['iglu', 1080, 5, '#6a3a4a'], ['cristal', 1300, 120], ['pinheiro', 1450, 6], ['placa', 1630, 25, 'LAGO →']],
  },
  lago: {
    nome: 'LAGO CONGELADO', pagina: 3, largura: 2100, papel: 'grade', ceu: '#e6f2fc', linha: '#c8dcee', morro: ['#dce8f4', '#c2d6ec'], chao: '#f2f8ff', risca: '#b0cce6',
    neve: true, gelo: [[380, 950], [1250, 1800]],
    saidas: { esq: { area: 'pe_neve', x: 1640 }, dir: { area: 'pico', x: 60 } },
    decor: [['placa', 110, 25, 'LAGO CONGELADO'], ['pinheiro', 300, 2], ['cristal', 1000, 6], ['boneco', 1120, 128], ['pinheiro', 1900, 4], ['placa', 2040, 25, 'PICO →']],
    vagantes: [[560, 60, 1, 'swinub'], [800, 110, 2, 'swinub'], [1450, 40, 2, 'snorunt'], [1650, 100, 1, 'swinub']],
  },
  pico: {
    nome: 'PICO DA NEVASCA', pagina: 3, largura: 2000, papel: 'pardo', ceu: '#dfe8f2', linha: '#c0ccda', morro: ['#c8d6e6', '#b0c0d6'], chao: '#eef4fa', risca: '#a8bcd2',
    nevasca: true, bloqueio: { item: 'gorro', x: 360, falas: ['BRRRRR! A NEVASCA é forte demais! 🥶', 'Sem um GORRO DE LÃ não dá pra subir...', '(A mãe do EISCUE, lá na VILA DO GELO, tem um.)'] },
    saidas: { esq: { area: 'lago', x: 2040 } },
    trava: { flag: 'abomasnow', x: 1700 }, proxima: { flag: 'abomasnow', x: 1900, area: 'escada', txt: 'PÁGINA 4: CÉU NAS NUVENS' },
    decor: [['placa', 110, 25, 'PICO DA NEVASCA'], ['cristal', 420, 4], ['pinheiro', 620, 2], ['cristal', 900, 125], ['pinheiro', 1150, 4], ['cristal', 1420, 8], ['placa', 1940, 30, 'NUVENS ↑']],
    vagantes: [[600, 70, 2, 'snorunt'], [950, 30, 3, 'snover'], [1250, 110, 2, 'snorunt']],
  },
});

NPCS.push(
  { id: 'meowth_gelo', area: 'pe_neve', esp: 'meowth', x: 620, z: 70, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'gelo'],
    falas: () => ['Miau! Brrr... Até aqui na neve tem MEOWTH!', 'Trouxe coisa nova: FRUTA LUM, MEL DOURADO e SUPER BOMBA!'] },
  { id: 'mae_eiscue', area: 'pe_neve', esp: 'eiscue', x: 1150, z: 50, tam: 1.35,
    falas: () => G.flags.gorro ? ['Obrigada por trazer meu filho pra casa! 💙', 'Com o GORRO DE LÃ dá pra subir o PICO DA NEVASCA.']
      : G.flags.eiscue_salvo ? ['Você é quem salvou meu filhinho lá no deserto?!', 'EISCUUU! Obrigada! Toma meu GORRO DE LÃ de presente! 🧶', 'Com ele dá pra atravessar a NEVASCA do PICO!']
      : ['Eiscu... 😢 Meu filhinho sumiu! Caiu de uma nuvem de neve...', 'Dizem que ele foi parar lá no DESERTO, no VALE DO ESPANTALHO!', 'Se você achar ele, eu te dou um presente!'],
    fim: () => { if (G.flags.eiscue_salvo && !G.flags.gorro) { G.flags.gorro = true; dar('gorro'); som(900, 1600, 0.25, 'triangle', 0.07); salvar(); } } },
  { id: 'eiscue_casa', area: 'pe_neve', esp: 'eiscue', x: 1230, z: 70, mostra: () => !!G.flags.eiscue_salvo,
    falas: () => ['EISCUUU! Eu achei o caminho de casa! 🐧', 'Aqui é bem melhor que o deserto. Não derrete nada!'] },
  { id: 'spheal_kid', area: 'pe_neve', esp: 'spheal', x: 860, z: 110,
    falas: () => ['Eu adoro rolar no LAGO CONGELADO! Ele ESCORREGA!', 'Se você andar no gelo, vai deslizar. Cuidado pra não bater nos SWINUB!'] },
  { id: 'snoruns', area: 'lago', esp: 'snorunt', x: 1100, z: 60,
    desafio: { time: ['snorunt', 'snorunt'], fala: ['Fiu fiu! A gente congela qualquer um!', 'Se a gente te acertar, você pode virar picolé! Batalha?'], depois: ['Brrr... você é quente demais.'] } },
  { id: 'spheais', area: 'lago', esp: 'spheal', x: 1980, z: 90,
    desafio: { time: ['spheal', 'spheal', 'spheal'], fala: ['Somos os SPHEAL rolantes!', 'TRÊS contra um! Topa?'], depois: ['Rolamos pra longe... 🌀'] } },
  { id: 'snovers', area: 'pico', esp: 'snover', x: 1500, z: 50,
    desafio: { time: ['snover', 'snover'], fala: ['Ninguém chega no ABOMASNOW sem passar pela gente!'], depois: ['Pode ir... O ABOMASNOW é o nosso pai.'] } },
  { id: 'abomasnow', area: 'pico', esp: 'abomasnow', x: 1790, z: 60, chefe: 3, tam: 1.25,
    falas: () => G.flags.abomasnow ? ['GRRR... você é forte. Lá em cima tem uma ESCADA DE NUVENS.', 'Ela leva pro CÉU. Pode subir.']
      : ['GRRROOOOAR!!', 'EU SOU O ABOMASNOW! O dono da NEVASCA!', 'Ninguém sobe a minha montanha!'],
    escolha: () => G.flags.abomasnow ? null : { pergunta: 'Desafiar o ABOMASNOW?',
      sim: n => abrirDialogo(n, ['Então vem! Vou te enterrar na NEVE!'], { fim: () => comecarBatalha(n, ['abomasnow']) }),
      nao: n => abrirDialogo(n, ['Foge mesmo! GRRR!']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'fogueira', area: 'pe_neve', x: 330, z: 110, txt: 'Você se esquentou na fogueira. PV e PE cheios! 🔥' },
  { tipo: 'presente', id: 'pg1', area: 'pe_neve', x: 1520, z: 20, item: 'melouro', n: 1 },
  { tipo: 'presente', id: 'pg2', area: 'lago', x: 700, z: 25, item: 'lum', n: 1 },
  { tipo: 'presente', id: 'pg3', area: 'lago', x: 1550, z: 130, item: 'superbomba', n: 1 },
  { tipo: 'cura', desenho: 'fogueira', area: 'pico', x: 1600, z: 125, txt: 'Uma fogueira no meio da neve! PV e PE cheios! 🔥' },
  { tipo: 'presente', id: 'pg4', area: 'pico', x: 800, z: 130, item: 'lum', n: 2 },
);
RESPAWN[3] = { area: 'pe_neve', x: 380, quem: { esp: 'spheal' }, falas: ['Achei você congelado na neve! Te trouxe pra fogueira da vila.', 'Se esquenta e tenta de novo!'] };
FIM_TEXTO[3] = ['Você venceu o ABOMASNOW, o dono da nevasca!', 'Sobe a escada: a PÁGINA 4 é o CÉU NAS NUVENS!'];
