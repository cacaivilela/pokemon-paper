// POKÉMON PAPER — PÁGINA 14: ULTRA ESPAÇO
// ULTRA FENDA → CIDADE DAS ULTRA BESTAS → MEGALÓPOLIS SEM LUZ
// Chefe NECROZMA: a cada turno ele ROUBA AS CORES do papel. Quando fica tudo cinza, ele fica mais forte.

function desNihilego(t, a) {   // igual à arte oficial: chapéu de vidro com estrelas cinza, babado azul, "vestido" roxinho e tentáculos
  const b = Math.sin(t * 1.8 + (a.fase || 0)) * 3, ond = Math.sin(t * 2.2 + (a.fase || 0));
  const BR = 'rgba(236,242,250,0.92)', AZ = '#5aa0d8', LIN = '#9ab8d8';
  ctx.translate(0, b - 8);
  // 2 tentáculos finos compridos do meio
  for (const s of [-1, 1]) traco([[s * 2, 4], [s * 4 + ond * 2, 30], [s * 3 + ond * 3, 46], [s * 1, 30]], { fill: BR, larg: 1.1, cor: LIN });
  // 2 tentáculos grossos que descem (com furinhos na ponta)
  for (const s of [-1, 1]) {
    traco([[s * 8, 0], [s * 16, 22], [s * 18 + ond * s * 2, 36], [s * 14 + ond * s * 2, 40], [s * 10, 24], [s * 4, 6]], { fill: BR, larg: 1.3, cor: LIN });
    for (const k of [0, 1]) { ctx.strokeStyle = LIN; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(s * 15 + ond * s * 2 + k * 2.5 * s, 36 + k * 1.5, 1, 0, 7); ctx.stroke(); }
  }
  // 2 braços dobrados que sobem nas pontas
  for (const s of [-1, 1]) traco([[s * 8, -2], [s * 22, 2], [s * 26 + ond * s, -6], [s * 30 + ond * s, -12], [s * 27 + ond * s, -12], [s * 22, -4], [s * 10, 4]], { fill: BR, larg: 1.3, cor: LIN });
  // "vestido" que desce do chapéu, roxinho no meio
  traco([[-11, -14], [11, -14], [10, 0], [12, 8], [-12, 8], [-10, 0]], { fill: BR, larg: 1.4, cor: LIN });
  ctx.save(); ctx.globalAlpha = 0.55; traco(oval(0, -2, 7, 10, 12), { fill: '#8a80b8', semLinha: true }); ctx.restore();
  // chapéu (cúpula) um pouco torto, com as estrelas cinza dentro
  ctx.save(); ctx.rotate(-0.12);
  traco([[-20, -14], [-18, -30], [-8, -40], [8, -40], [18, -32], [20, -14]], { fill: BR, larg: 1.6, cor: LIN });
  for (const [x, y, r] of [[-11, -24, 4], [-1, -27, 4.5], [9, -28, 4], [-4, -35, 2.5], [14, -21, 2.5]]) {
    const st = []; for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i / 10 * Math.PI * 2, rr = i % 2 ? r * 0.45 : r; st.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); }
    traco(st, { fill: '#a8aab0', larg: 0.6, cor: '#8a8c92' });
  }
  ctx.save(); ctx.globalAlpha = 0.7; risco(-14, -32, -8, -38, { larg: 1.6, cor: '#fff' }); ctx.restore();
  // babado azul ondulado embaixo do chapéu
  const bab = []; for (let i = 0; i <= 12; i++) { const u = i / 12; bab.push([-22 + u * 44, -14 + Math.sin(u * Math.PI * 4 + t * 2) * 2.5]); }
  for (let i = 12; i >= 0; i--) { const u = i / 12; bab.push([-22 + u * 44, -10 + Math.sin(u * Math.PI * 4 + t * 2) * 2.5]); }
  traco(bab, { fill: AZ, larg: 1.2, cor: '#3a78b0' });
  ctx.restore();
}
function desPoipole(t, a) {
  const b = Math.sin(t * 3 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 14);
  traco([[0, -14], [4, -26], [8, -14]], { fill: '#b070d8', larg: 1.1 }); bolinha(4, -27, 2.4, '#f8d030');
  traco(oval(0, -4, 11, 11, 14), { fill: '#c890e8' });
  traco(oval(0, -1, 6, 4, 10), { fill: '#f0e8ff', larg: 0.8 });
  olho(-3, -5, 1.5, 2); olho(3, -5, 1.5, 2);
  traco([[-1, 0], [1, 2], [3, 0]], { fechado: false, larg: 0.9 });
  traco([[-8, 6], [-12, 18], [-4, 8]], { fill: '#c890e8', larg: 1 }); traco([[8, 6], [12, 18], [4, 8]], { fill: '#c890e8', larg: 1 });
}
function desNecrozma(t, a) {
  const b = Math.sin(t * 1.4) * 2.5, br = 0.5 + Math.sin(t * 4) * 0.5;
  const PRETO = '#1e2028', CRIS = 'rgba(160,190,255,0.85)';
  ctx.translate(0, b - 4);
  // pernas e braços pontudos de cristal
  for (const s of [-1, 1]) {
    traco([[s * 8, 18], [s * 18, 48], [s * 12, 48], [s * 4, 22]], { fill: PRETO, larg: 1.6 });
    traco([[s * 14, -16], [s * 52, -36], [s * 58, -20], [s * 18, -4]], { fill: PRETO, larg: 1.6 });
    traco([[s * 38, -30], [s * 56, -50], [s * 50, -26]], { fill: CRIS, larg: 1.2 });
    traco([[s * 46, -24], [s * 70, -22], [s * 52, -18]], { fill: CRIS, larg: 1.2 });
  }
  traco([[-16, -20], [16, -20], [12, 20], [-12, 20]], { fill: PRETO, larg: 2 });
  // prisma do peito
  traco([[0, -14], [8, 0], [0, 12], [-8, 0]], { fill: CRIS, larg: 1.4 });
  ctx.save(); ctx.globalAlpha = 0.4 * br; ctx.fillStyle = '#c8e0ff'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.restore();
  // cabeça
  traco([[-8, -22], [0, -40], [8, -22]], { fill: PRETO, larg: 1.6 });
  traco([[-3, -30], [3, -30], [0, -26]], { fill: '#5ad0f0', larg: 0.8 });
  for (const s of [-1, 1]) traco([[s * 4, -34], [s * 14, -50], [s * 8, -30]], { fill: CRIS, larg: 1 });
}
Object.assign(DES, { nihilego: desNihilego, poipole: desPoipole, necrozma: desNecrozma });
Object.assign(PES, { nihilego: 50, poipole: 34, necrozma: 48 });
Object.assign(NOMES, { nihilego: 'NIHILEGO', poipole: 'POIPOLE', necrozma: 'NECROZMA' });
Object.assign(FORCA, {
  nihilego: { hp: 32, atk: 13, xp: 330, trava: { chance: 0.25, txt: 'FICOU CONFUSO 💫' } },
  poipole: { hp: 30, atk: 13, xp: 320, espinhos: true },
  necrozma: { hp: 170, atk: 15, xp: 3600, pagina: 14, chama: ['nihilego', 'poipole'], cores: true,
    clima: { nome: 'RAIO PRISMÁTICO', dano: 8, som: 1400, cor: 'rgba(255,255,255,0.6)', risco: 'rgba(160,190,255,0.9)' } },
});

TURNO_CHEFE.cores = function* (a, e) {
  if ((bat.cinza || 0) >= 1) return;
  bat.cinza = Math.min(1, (bat.cinza || 0) + 0.25);
  msg(bat.cinza >= 1 ? 'O NECROZMA ROUBOU TODAS AS CORES! ⚫ (+2 de ataque)' : 'O NECROZMA ESTÁ ROUBANDO AS CORES DO PAPEL! 🌈➡⚫', 1.8);
  som(1600, 200, 1, 'sine', 0.05); rabiscoSom(0.6, 3000, 0.12);
  bat.sugando = 1.4;
  yield* espera(1.5);
  if (bat.cinza >= 1) { a.atk += 2; a.treme = 0.8; }
};
EFEITOS_DESENHO.push(b => {
  if (b.cinza) {
    ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = `rgba(128,128,128,${b.cinza})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.fillStyle = `rgba(10,10,20,${b.cinza * 0.25})`; ctx.fillRect(0, 0, W, H);
  }
  if (b.sugando > 0) {   // raios de cor indo até o NECROZMA
    b.sugando -= DT;
    const n = vivos().find(v => v.cores); if (!n) return;
    const cores = ['#e3364a', '#f39a3c', '#f8d030', '#3aa84a', '#3a8ad8', '#8a5ab0'];
    for (let i = 0; i < 12; i++) {
      const k = ((tempo * 1.2 + i / 12) % 1), sx = h2(i, 51) * W, sy = h2(51, i) * H;
      const x = sx + (n.x - sx) * k, y = sy + (n.y - 60 - sy) * k;
      ctx.fillStyle = cores[i % 6]; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(x, y, 6 * (1 - k) + 2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
  }
});

DECOR.predioultra = (x, y, s) => {
  const h = 200 + (x % 3) * 50;
  traco(retPts(x - 40, y - h, 80, h, 10), { fill: '#2a2a3a', larg: 2 });
  for (let r = 0; r < h / 30 - 1; r++) for (const dx of [-20, 0, 20]) { const ac = h2(x | 0, r * 3 + dx) > 0.75; ctx.fillStyle = ac ? '#f8e8a0' : '#3a3a4a'; ctx.fillRect(x + dx - 5, y - h + 14 + r * 30, 10, 14); }
};
DECOR.fenda = (x, y, s) => {
  const br = 0.6 + Math.sin(tempo * 3 + x) * 0.4;
  ctx.save(); ctx.translate(x, y - 260); ctx.rotate(0.3);
  ctx.globalAlpha = 0.4 * br; ctx.fillStyle = '#ffe0ff'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 22, 0, 0, 7); ctx.fill();
  ctx.globalAlpha = 1; traco(oval(0, 0, 50, 12, 16), { fill: '#fff8ff', larg: 2, cor: '#c890e8' });
  ctx.restore();
};
DESENHO_COISA.prisma = (x, y) => {
  traco([[x - 22, y - 4], [x, y - 50], [x + 22, y - 4]], { fill: 'rgba(200,220,255,0.7)', larg: 2 });
  const cores = ['#e3364a', '#f8d030', '#3aa84a', '#3a8ad8'];
  cores.forEach((c, i) => risco(x + 8, y - 28, x + 50, y - 40 + i * 8, { larg: 2, cor: c }));
};

Object.assign(AREAS, {
  ultra1: {
    nome: 'ULTRA FENDA', pagina: 14, largura: 1900, papel: 'grade', ceu: '#3a2a5a', linha: '#4a3a6a', morro: ['#4a3a6a', '#3a2c58'], chao: '#a098b8', risca: '#7a7090',
    saidas: { esq: { area: 'topotempo', x: 1700 }, dir: { area: 'ultra2', x: 60 } },
    decor: [['placa', 110, 25, 'ULTRA ESPAÇO'], ['fenda', 400, 0], ['predioultra', 650, 2], ['fenda', 1000, 0], ['predioultra', 1300, 4], ['fenda', 1600, 0], ['placa', 1840, 25, 'CIDADE →']],
    vagantes: [[600, 80, 1, 'poipole'], [1000, 40, 2, 'nihilego'], [1450, 110, 2, 'poipole']],
  },
  ultra2: {
    nome: 'CIDADE DAS ULTRA BESTAS', pagina: 14, largura: 2100, papel: 'grade', ceu: '#2a2040', linha: '#3a3050', morro: ['#3a3050', '#2c2442'], chao: '#9088a8', risca: '#6a6280',
    noite: true,
    saidas: { esq: { area: 'ultra1', x: 1840 }, dir: { area: 'ultra3', x: 60 } },
    decor: [['placa', 110, 25, 'CIDADE ULTRA'], ['predioultra', 320, 2], ['predioultra', 520, 4], ['fenda', 800, 0], ['predioultra', 1100, 3], ['predioultra', 1400, 5], ['predioultra', 1750, 2], ['placa', 2040, 25, 'MEGALÓPOLIS →']],
    vagantes: [[500, 60, 2, 'nihilego'], [900, 100, 2, 'poipole'], [1300, 40, 3, 'nihilego'], [1750, 110, 2, 'poipole']],
  },
  ultra3: {
    nome: 'MEGALÓPOLIS SEM LUZ', pagina: 14, largura: 1900, papel: 'pardo', ceu: '#101018', linha: '#1a1a24', morro: ['#22222e', '#1a1a24'], chao: '#6a6878', risca: '#4a4858',
    noite: true, escuro: 0.55,
    saidas: { esq: { area: 'ultra2', x: 2040 } },
    trava: { flag: 'necrozma', x: 1560 }, proxima: { flag: 'necrozma', x: 1800, area: 'tempestade1', txt: 'PÁGINA 15: TEMPESTADE NEGRA' },
    decor: [['placa', 110, 25, 'MEGALÓPOLIS'], ['predioultra', 400, 2], ['predioultra', 700, 4], ['predioultra', 1000, 3], ['predioultra', 1300, 5], ['predioultra', 1820, 2]],
    vagantes: [[550, 70, 3, 'poipole'], [950, 110, 2, 'nihilego'], [1250, 40, 2, 'nihilego']],
  },
});
NPCS.push(
  { id: 'poipole_guia', area: 'ultra1', esp: 'poipole', x: 260, z: 110,
    falas: () => ['Pwi pwi! Você passou pela ULTRA FENDA!', 'Aqui antes era tudo cheio de luz e de cor... até o NECROZMA chegar.', 'Ele COME a luz. Se lutar com ele, ele vai roubar as cores do seu papel!'] },
  { id: 'meowth_ultra', area: 'ultra1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Eu sou o ULTRA MEOWTH! ...Mentira, sou o normal.', 'Compra antes que o NECROZMA coma a cor das moedas!'] },
  { id: 'nihilegos', area: 'ultra2', esp: 'nihilego', x: 1050, z: 50,
    desafio: { time: ['nihilego', 'nihilego', 'poipole'], fala: ['...BZZZ... (Duas águas-vivas de vidro flutuam.)', 'Batalha?'], depois: ['...bzz.'] } },
  { id: 'poipoles', area: 'ultra3', esp: 'poipole', x: 1430, z: 40,
    desafio: { time: ['poipole', 'nihilego', 'poipole'], fala: ['Pwi! A gente tá com medo, mas não vai deixar você passar!'], depois: ['Pwi... boa sorte com o NECROZMA.'] } },
  { id: 'necrozma', area: 'ultra3', esp: 'necrozma', x: 1680, z: 60, chefe: 14, tam: 1.5,
    falas: () => G.flags.necrozma ? ['...', '(O prisma do NECROZMA solta toda a luz de volta.)', '(As cores voltam pro mundo!)']
      : ['...LUZ...', '(Um corpo preto de cristal se mexe no escuro.)', 'MAIS... LUZ... ME DÁ... AS SUAS CORES!'],
    escolha: () => G.flags.necrozma ? null : { pergunta: 'Desafiar o NECROZMA?',
      sim: n => abrirDialogo(n, ['VOU COMER TODAS AS CORES DESSE PAPEL! ⚫'], { fim: () => comecarBatalha(n, ['necrozma']) }),
      nao: n => abrirDialogo(n, ['...luz...']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'prisma', area: 'ultra1', x: 1100, z: 125, txt: 'O prisma jogou um arco-íris em você! PV e PE cheios! 🌈' },
  { tipo: 'presente', id: 'pu1', area: 'ultra1', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pu2', area: 'ultra2', x: 1600, z: 125, item: 'superbomba', n: 3 },
  { tipo: 'cura', desenho: 'prisma', area: 'ultra3', x: 1300, z: 125, txt: 'Mais um prisma! PV e PE cheios! 🌈' },
  { tipo: 'presente', id: 'pu3', area: 'ultra3', x: 750, z: 20, item: 'melouro', n: 3 },
);
RESPAWN[14] = { area: 'ultra1', x: 1000, quem: { esp: 'poipole' }, falas: ['Pwi pwi! Você apagou! Te levei pra ULTRA FENDA.', 'O prisma cura você. Tenta de novo!'] };
FIM_TEXTO[14] = ['Você venceu o NECROZMA e as cores voltaram!', 'Mas o céu tá ficando preto e cheio de raios... a PÁGINA 15 é a TEMPESTADE NEGRA! ⚡'];
