// POKÉMON PAPER — PÁGINA 12: MUNDO DISTORCIDO
// PORTÃO DISTORCIDO → ILHAS DE CABEÇA PRA BAIXO → CORAÇÃO DISTORCIDO
// Chefe GIRATINA (forma origem): a cada turno ele VIRA O PAPEL DO AVESSO (a batalha fica espelhada e as setas trocam).

function desDuskull(t, a) {
  const b = Math.sin(t * 2.5 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 12);
  traco([[-12, 0], [-14, 14], [-6, 26], [0, 18], [6, 26], [14, 14], [12, 0]], { fill: '#3a3a40', larg: 1.4 });
  traco(oval(0, -6, 13, 13, 14), { fill: '#e8e4d8', larg: 1.6 });
  for (const s of [-1, 1]) traco([[s * 8, -16], [s * 14, -26], [s * 12, -14]], { fill: '#e8e4d8', larg: 1.2 });
  traco(retPts(-12, -10, 24, 8, 8), { fill: '#1b1b1b', larg: 1 });
  traco(oval(3, -6, 2.8, 2.8, 8), { fill: '#e3364a', semLinha: true });
}
function desMisdreavus(t, a) {
  const b = Math.sin(t * 2 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 12);
  for (let i = 0; i < 4; i++) { const an = Math.PI * 0.2 + i * 0.6; traco([[Math.cos(an) * 10, Math.sin(an) * 10 + 2], [Math.cos(an) * 20, 20 + Math.sin(t * 3 + i) * 3], [Math.cos(an + 0.3) * 10, Math.sin(an) * 10 + 4]], { fill: '#5a6ac8', larg: 1.1 }); }
  traco(oval(0, -2, 13, 13, 14), { fill: '#5a6ac8' });
  for (const [x, y] of [[-8, 10], [0, 12], [8, 10]]) bolinha(x, y, 2.6, '#e86aa8');
  traco([[-12, -8], [-20, -20], [-8, -12], [0, -20], [8, -12], [20, -20], [12, -8]], { fill: '#5a6ac8', larg: 1.4 });
  for (const s of [-1, 1]) { traco(oval(s * 5, -2, 3.6, 4, 10), { fill: '#f8e040', larg: 1 }); bolinha(s * 5, -1, 1.6, '#e3364a', { semLinha: true }); }
}
function desShuppet(t, a) {
  const b = Math.sin(t * 2.6 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 14);
  traco([[-10, 2], [-12, -8], [-4, -16], [8, -14], [12, -4], [8, 6], [0, 16], [-2, 8]], { fill: '#4a4a5a', larg: 1.5 });
  traco([[2, -16], [10, -28], [6, -14]], { fill: '#4a4a5a', larg: 1.2 });
  for (const s of [-1, 1]) traco(oval(s * 4, -6, 2.6, 3.4, 8), { fill: '#5ad0f0', larg: 0.9 });
}
function desGiratina(t, a) {   // forma origem: corpo de serpente fantasma, asas de sombra com pontas vermelhas
  const b = Math.sin(t * 1.4) * 4, CINZA = '#8a8a90', OURO = '#d8b040';
  ctx.translate(0, b - 10);
  // asas de sombra (tentáculos)
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const pts = [[s * 8, -14 + k * 6]];
    for (let i = 1; i <= 6; i++) { const u = i / 6; pts.push([s * (8 + u * (40 + k * 6)), -14 + k * 10 + u * (14 + k * 8) + Math.sin(u * 5 + t * 2 + k) * 6]); }
    traco(pts, { fechado: false, larg: 7 - k, cor: '#1b1b1b' });
    const [ex, ey] = pts[pts.length - 1]; traco([[ex, ey], [ex + s * 7, ey + 2], [ex + s * 2, ey + 6]], { fill: '#e3364a', larg: 1 });
  }
  // corpo de serpente
  const P = []; for (let i = 0; i <= 14; i++) { const u = i / 14; P.push([Math.sin(u * 4 + t * 1.5) * 8 * u, -10 + u * 56]); }
  ctx.lineCap = 'round';
  for (let i = 0; i < P.length - 1; i++) { ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 18 - i + 3; ctx.beginPath(); ctx.moveTo(...P[i]); ctx.lineTo(...P[i + 1]); ctx.stroke(); }
  for (let i = 0; i < P.length - 1; i++) { ctx.strokeStyle = CINZA; ctx.lineWidth = 18 - i; ctx.beginPath(); ctx.moveTo(...P[i]); ctx.lineTo(...P[i + 1]); ctx.stroke(); }
  for (let i = 1; i < P.length - 2; i += 3) { const [x, y] = P[i]; risco(x - 7, y, x + 7, y, { larg: 2.5, cor: OURO }); risco(x - 5, y + 3, x + 5, y + 3, { larg: 2, cor: '#e3364a' }); }
  // peito e cabeça
  traco(oval(0, -18, 14, 12, 14), { fill: CINZA });
  for (const s of [-1, 1]) traco([[s * 4, -24], [s * 14, -16], [s * 6, -12]], { fill: OURO, larg: 1 });
  traco(oval(6, -36, 9, 7, 12), { fill: CINZA });
  traco([[-2, -42], [4, -50], [14, -44], [16, -38], [8, -40]], { fill: OURO, larg: 1.3 });   // coroa dourada
  traco(oval(10, -36, 2.6, 2, 8), { fill: '#e3364a', larg: 0.8 });
  traco([[14, -32], [20, -31], [15, -29]], { fill: '#1b1b1b', larg: 0.8 });
}
Object.assign(DES, { duskull: desDuskull, misdreavus: desMisdreavus, shuppet: desShuppet, giratina: desGiratina });
Object.assign(PES, { duskull: 40, misdreavus: 36, shuppet: 34, giratina: 48 });
Object.assign(NOMES, { duskull: 'DUSKULL', misdreavus: 'MISDREAVUS', shuppet: 'SHUPPET', giratina: 'GIRATINA' });
Object.assign(FORCA, {
  duskull: { hp: 27, atk: 11, xp: 280, trava: { chance: 0.25, txt: 'FICOU COM MEDO 👻' } },
  misdreavus: { hp: 28, atk: 11, xp: 285 },
  shuppet: { hp: 26, atk: 11, xp: 275, rouba: true },
  giratina: { hp: 150, atk: 13, xp: 3000, pagina: 12, chama: ['duskull', 'misdreavus'], avesso: true,
    clima: { nome: 'FORÇA DA SOMBRA', dano: 7, som: 200, cor: 'rgba(30,20,40,0.55)', risco: 'rgba(230,54,74,0.8)' } },
});

TURNO_CHEFE.avesso = function* (a, e) {
  bat.avesso = !bat.avesso;
  msg(bat.avesso ? 'O GIRATINA VIROU O PAPEL DO AVESSO! 🔄' : 'O papel desvirou... por enquanto! 🔄', 1.8);
  rabiscoSom(0.7, 1800, 0.2); som(600, 120, 0.6, 'triangle', 0.06);
  yield* espera(1.4);
};

// decoração
DECOR.ilhainv = (x, y, s) => {   // ilha de cabeça pra baixo com árvore pendurada
  const b = Math.sin(tempo * 0.8 + x) * 8, cy = y - 260 + b;
  traco([[x - 60, cy], [x + 60, cy], [x + 40, cy - 30], [x - 30, cy - 40]], { fill: '#5a4a6a', larg: 2 });
  traco(retPts(x - 6, cy, 12, 40, 10), { fill: '#6a4a3a', larg: 1.6 });
  traco(oval(x, cy + 60, 34, 26, 12), { fill: '#4a6a5a', larg: 2 });
};
DECOR.cachoeirainv = (x, y, s) => {   // cachoeira que cai pra CIMA
  ctx.save(); ctx.globalAlpha = 0.6;
  for (let i = 0; i < 5; i++) { const k = (tempo * 0.8 + i / 5) % 1; risco(x - 14 + i * 7, y - k * 300, x - 14 + i * 7, y - k * 300 - 40, { larg: 3, cor: '#8ab0e0' }); }
  ctx.restore();
  traco(oval(x, y - 4, 30, 8, 12), { fill: '#6a8ac0', larg: 1.6 });
};
DESENHO_COISA.espelho = (x, y) => {
  traco(oval(x, y - 50, 26, 40, 16), { fill: '#c8d0e8', larg: 3, cor: '#5a3a7a' });
  ctx.save(); ctx.globalAlpha = 0.5; risco(x - 10, y - 70, x + 4, y - 40, { larg: 3, cor: '#fff' }); ctx.restore();
  risco(x, y - 10, x, y, { larg: 4, cor: '#5a3a7a' });
};

const _desenharClimaP12 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.distorcido) {
    ctx.save(); ctx.globalAlpha = 0.14;
    for (let i = 0; i < 6; i++) { ctx.strokeStyle = i % 2 ? '#8a5aa8' : '#2a1a3a'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x <= W; x += 16) ctx.lineTo(x, 40 + i * 80 + Math.sin(x * 0.02 + tempo * 2 + i) * 12); ctx.stroke(); }
    ctx.restore();
  }
  _desenharClimaP12(cam);
};

Object.assign(AREAS, {
  portao: {
    nome: 'PORTÃO DISTORCIDO', pagina: 12, largura: 1900, papel: 'grade', ceu: '#3a3048', linha: '#4a3e5a', morro: ['#4a3a5a', '#3a2c4a'], chao: '#8a8098', risca: '#6a6078',
    distorcido: true,
    saidas: { esq: { area: 'trono', x: 1700 }, dir: { area: 'ilhasinv', x: 60 } },
    decor: [['placa', 110, 25, 'MUNDO DISTORCIDO'], ['ilhainv', 400, 0], ['cachoeirainv', 650, 125], ['ilhainv', 1000, 0], ['cachoeirainv', 1300, 110], ['ilhainv', 1600, 0], ['placa', 1840, 25, 'ILHAS →']],
    vagantes: [[600, 80, 1, 'duskull'], [1000, 40, 2, 'shuppet'], [1450, 110, 2, 'misdreavus']],
  },
  ilhasinv: {
    nome: 'ILHAS DE CABEÇA PRA BAIXO', pagina: 12, largura: 2100, papel: 'grade', ceu: '#2a2238', linha: '#3a3048', morro: ['#3a2c4a', '#2c2038'], chao: '#7a7088', risca: '#5a5068',
    distorcido: true, vento: 160,
    saidas: { esq: { area: 'portao', x: 1840 }, dir: { area: 'coracao', x: 60 } },
    decor: [['placa', 110, 25, 'ILHAS INVERTIDAS'], ['ilhainv', 350, 0], ['ilhainv', 700, 0], ['cachoeirainv', 950, 120], ['ilhainv', 1250, 0], ['ilhainv', 1650, 0], ['placa', 2040, 25, 'CORAÇÃO →']],
    vagantes: [[500, 60, 2, 'misdreavus'], [900, 100, 2, 'duskull'], [1300, 40, 3, 'shuppet'], [1750, 110, 2, 'duskull']],
  },
  coracao: {
    nome: 'CORAÇÃO DISTORCIDO', pagina: 12, largura: 1900, papel: 'pardo', ceu: '#1a1222', linha: '#2a2032', morro: ['#2a1e36', '#20162a'], chao: '#6a5e78', risca: '#4a4058',
    distorcido: true, noite: true,
    saidas: { esq: { area: 'ilhasinv', x: 2040 } },
    trava: { flag: 'giratina', x: 1560 }, proxima: { flag: 'giratina', x: 1800, area: 'torretempo', txt: 'PÁGINA 13: TORRE DO TEMPO' },
    decor: [['placa', 110, 25, 'CORAÇÃO DISTORCIDO'], ['ilhainv', 450, 0], ['cachoeirainv', 800, 120], ['ilhainv', 1100, 0], ['ilhainv', 1800, 0]],
    vagantes: [[550, 70, 3, 'shuppet'], [950, 110, 2, 'misdreavus'], [1250, 40, 3, 'duskull']],
  },
});
NPCS.push(
  { id: 'duskull_guia', area: 'portao', esp: 'duskull', x: 260, z: 110,
    falas: () => ['Ooooh... aqui é o MUNDO DISTORCIDO.', 'Aqui a água cai pra CIMA e as ilhas ficam de cabeça pra baixo.', 'O GIRATINA mora no fundo. Ele vira o PAPEL DO AVESSO... e aí as setas ficam trocadas!'] },
  { id: 'meowth_distorcido', area: 'portao', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['OAIM! ...Quer dizer, MIAU! Aqui até eu falo ao contrário!', 'Compra aí, as moedas funcionam do mesmo jeito.'] },
  { id: 'shuppets', area: 'ilhasinv', esp: 'shuppet', x: 1050, z: 50,
    desafio: { time: ['shuppet', 'shuppet', 'misdreavus'], fala: ['Hihihi... a gente rouba moedas!', 'Batalha?'], depois: ['Hihi... tá bom, toma suas moedas.'] } },
  { id: 'duskulls', area: 'coracao', esp: 'duskull', x: 1430, z: 40,
    desafio: { time: ['duskull', 'duskull', 'misdreavus'], fala: ['NINGUÉM ACORDA O GIRATINA!'], depois: ['...Ooooh. Vai lá então.'] } },
  { id: 'giratina', area: 'coracao', esp: 'giratina', x: 1680, z: 60, chefe: 12, tam: 1.5,
    falas: () => G.flags.giratina ? ['...', '(O GIRATINA se enrola em volta de uma ilha e fecha os olhos.)', '(As coisas voltam pro lugar certo... quase todas.)']
      : ['GRRRAAAAHHH!!', '(Uma sombra enorme com asas de fumaça sai do chão.)', 'NO MEU MUNDO... TUDO FICA DO AVESSO!'],
    escolha: () => G.flags.giratina ? null : { pergunta: 'Desafiar o GIRATINA?',
      sim: n => abrirDialogo(n, ['ENTÃO VEM... SE CONSEGUIR LER AS SETAS! 🔄'], { fim: () => comecarBatalha(n, ['giratina']) }),
      nao: n => abrirDialogo(n, ['...(Ele afunda na sombra.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'espelho', area: 'portao', x: 1100, z: 125, txt: 'Você olhou no espelho do avesso e se sentiu ótimo! PV e PE cheios! 🪞' },
  { tipo: 'presente', id: 'pg1', area: 'portao', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pg2', area: 'ilhasinv', x: 1600, z: 125, item: 'superbomba', n: 3 },
  { tipo: 'cura', desenho: 'espelho', area: 'coracao', x: 1300, z: 125, txt: 'Mais um espelho! PV e PE cheios! 🪞' },
  { tipo: 'presente', id: 'pg3', area: 'coracao', x: 750, z: 20, item: 'melouro', n: 3 },
);
RESPAWN[12] = { area: 'portao', x: 1000, quem: { esp: 'duskull' }, falas: ['Ooooh... você apagou. Te trouxe pro PORTÃO.', 'O espelho cura você. Tenta de novo!'] };
FIM_TEXTO[12] = ['Você venceu o GIRATINA, o dono do mundo distorcido!', 'Tem um relógio gigante lá na frente... a PÁGINA 13 é a TORRE DO TEMPO! ⏳'];
