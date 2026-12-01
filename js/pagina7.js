// POKÉMON PAPER — PÁGINA 7: CÂNION LABAREDA
// ENTRADA DO CÂNION (o TORKOAL dá as BOTAS DE PEDRA) → RIO DE LAVA (sem botas não passa) → CRATERA DO GROUDON
// Chefe GROUDON: a cada turno dele o FOGO queima mais a borda do papel (js/fogo.js). Se o fogo chegar em você, queima!

function desSlugma(t, a) {   // igual à arte oficial: base de lava com bolhas, pescoço fino, cabeça com 2 chamas, olhões amarelos
  const b = Math.sin(t * 2.2 + (a.fase || 0)) * 1.2, ping = (t * 0.6 + (a.fase || 0)) % 1;
  const COR = '#e8685a', CLARO = '#f0907a';
  // base: poça grossa e torta
  traco([[-26, 20], [-28, 14], [-22, 8], [-12, 6], [-4, 4], [12, 4], [20, 2], [26, 6], [24, 12], [30, 16], [26, 20]], { fill: COR, larg: 2 });
  for (const [x, y, r] of [[-14, 15, 3.2], [-4, 17, 1.6], [16, 15, 2.4], [-18, 9, 1.4], [8, 9, 1.2]]) traco(oval(x, y, r, r * 0.8, 10), { fill: CLARO, larg: 1 });
  // pescoço fino subindo
  traco([[-4, 6], [-3, -2], [-6, -8], [18, -8], [14, -2], [14, 6]], { fill: COR, larg: 2 });
  // 2 chamas em cima da cabeça
  ctx.save(); ctx.translate(0, b);
  for (const [x, s2] of [[-6, 1], [10, 1.1]]) traco([[x - 5, -26], [x - 8 * s2, -38], [x - 3, -34], [x - 1, -44 * s2], [x + 3, -35], [x + 9 * s2, -40], [x + 6, -26]], { fill: CLARO, larg: 1.6 });
  // cabeça larga
  traco([[-14, -18], [-10, -28], [0, -30], [14, -30], [24, -24], [26, -16], [20, -10], [6, -8], [-8, -8], [-14, -12]], { fill: COR, larg: 2 });
  // pingos pendurados no queixo
  for (const [x, l] of [[2, 8], [14, 6]]) {
    traco([[x - 2.5, -9], [x - 3, -9 + l], [x, -9 + l + 3], [x + 3, -9 + l], [x + 2.5, -9]], { fill: COR, larg: 1.4 });
  }
  ctx.globalAlpha = 1 - ping; bolinha(-12, -12 + ping * 14, 2.4, COR); ctx.globalAlpha = 1;
  // olhões amarelo-claros, sem pupila, com ruguinhas em cima
  for (const [x, y] of [[4, -19], [17, -18]]) { traco(oval(x, y, 5.2, 4.2, 12), { fill: '#f6ef8a', larg: 1.6 }); }
  risco(-1, -25, 8, -25.5, { larg: 1 }); risco(12, -24.5, 21, -24, { larg: 1 }); risco(10, -24, 11, -14, { larg: 0.9 });
  ctx.restore();
}
function desNumel(t, a) {
  const p = Math.sin((a.passo || 0)) * 3;
  for (const [x, s] of [[-12, 1], [-4, -1], [6, 1], [13, -1]]) traco(retPts(x - 3, 8 + (s > 0 ? p : -p) * 0.3, 6, 12, 8), { fill: '#e8c040', larg: 1.4 });
  traco(oval(0, 2, 18, 11), { fill: '#f0d050' });
  traco(oval(2, 7, 12, 5, 10), { fill: '#f6e8b0', larg: 1 });
  traco(oval(-3, -9, 9, 6, 12), { fill: '#5aa85a', larg: 1.4 });       // a "corcova" verde
  traco(oval(17, -6, 9, 8, 12), { fill: '#f0d050' });
  traco([[10, -12], [8, -18], [13, -14]], { fill: '#e8c040', larg: 1 });
  olho(19, -8, 1.3, 1.8);
  traco([[22, -2], [25, -1]], { fechado: false, larg: 1 });
  traco([[-18, 0], [-22, -2]], { fechado: false, larg: 1.4 });
}
function desTorkoal(t, a) {
  const fum = t * 0.7;
  for (let i = 0; i < 3; i++) { const k = (fum + i / 3) % 1; ctx.globalAlpha = (1 - k) * 0.6; traco(oval(-6 + k * 6, -26 - k * 30, 5 + k * 9, 4 + k * 7, 10), { fill: '#9a9490', semLinha: true }); ctx.globalAlpha = 1; }
  for (const x of [-14, -4, 8, 16]) traco(retPts(x - 4, 10, 8, 10, 8), { fill: '#e8603a', larg: 1.4 });
  traco([[-24, 10], [-22, -8], [-10, -20], [6, -20], [18, -10], [22, 10]], { fill: '#3a3230', larg: 2 });   // casco preto
  for (const [x, y] of [[-12, -6], [2, -10], [12, -2], [-4, 4]]) traco(oval(x, y, 3.5, 3, 8), { fill: '#e8603a', larg: 1 });
  traco(retPts(-26, 8, 50, 6, 10), { fill: '#f0b040', larg: 1.4 });
  traco(oval(26, 2, 9, 8, 12), { fill: '#e8603a' });
  risco(21, -1, 30, -2, { larg: 1.4 });                                   // olho fechadinho (torkoal é cego)
  traco([[28, 6], [33, 6]], { fechado: false, larg: 1 });
}
function desGroudon(t, a) {
  const b = Math.sin(t * 1.4) * 1.5, braco = Math.sin(t * 2) * 2;
  const R = '#d8382e', R2 = '#b82a22', CINZA = '#8a8686';
  // rabo
  traco([[-18, 8], [-52, 16], [-76, 36], [-46, 34], [-16, 28]], { fill: R2, larg: 2 });
  traco([[-48, 18], [-58, 6], [-54, 22]], { fill: CINZA, larg: 1.2 }); traco([[-64, 26], [-76, 18], [-68, 32]], { fill: CINZA, larg: 1.2 });
  // pernas grossas
  for (const x of [-12, 18]) {
    traco(oval(x, 32, 13, 14, 12), { fill: R2 });
    for (const dx of [-7, 0, 7]) traco([[x + dx - 3, 44], [x + dx, 50], [x + dx + 3, 44]], { fill: '#f6f2ea', larg: 1 });
  }
  // corpo
  ctx.translate(0, b);
  traco(oval(0, 4, 34, 32, 22), { fill: R });
  // marcas cinzas do corpo
  for (const [x, y, x2, y2] of [[-26, -6, -10, -2], [-10, -2, -4, 14], [-24, 12, -6, 18], [6, 18, 20, 10]]) risco(x, y, x2, y2, { larg: 3.5, cor: '#4a4040' });
  // espinhos das costas
  for (const [x, y, s] of [[-26, -14, 1], [-16, -26, 1.2], [-2, -30, 1]]) traco([[x - 6 * s, y + 4], [x - 4 * s, y - 14 * s], [x + 6 * s, y]], { fill: CINZA, larg: 1.4 });
  // braço com garras brancas
  traco(oval(28, 6 + braco, 10, 7, 10), { fill: R2 });
  for (const dy of [-4, 1, 6]) traco([[35, 4 + dy + braco], [43, 3 + dy + braco], [36, 7 + dy + braco]], { fill: '#f6f2ea', larg: 0.9 });
  // cabeça
  traco(oval(22, -26, 18, 14, 16), { fill: R });
  traco([[28, -36], [50, -32], [52, -20], [30, -14]], { fill: R, larg: 2 });           // focinho
  traco([[30, -18], [50, -20], [46, -13], [30, -12]], { fill: '#e8e2d8', larg: 1.4 });  // boca/queixo claro
  for (const x of [36, 42]) traco([[x, -19], [x + 2, -15], [x + 4, -19]], { fill: '#fff', larg: 0.7 });
  traco([[10, -36], [4, -50], [18, -38]], { fill: CINZA, larg: 1.3 }); traco([[16, -38], [16, -48], [24, -38]], { fill: CINZA, larg: 1.2 });
  risco(14, -24, 26, -30, { larg: 3, cor: '#4a4040' });
  traco(oval(34, -30, 4.5, 3, 10), { fill: '#f8d030', larg: 1.3 }); bolinha(35.5, -30, 1.5, '#222', { semLinha: true });
  risco(29, -35, 40, -33, { larg: 2 });                                                  // sobrancelha brava
  // calor saindo do corpo
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 3; i++) { const k = (t * 0.9 + i / 3) % 1; risco(-10 + i * 14, -30 - k * 30, -6 + i * 14 + Math.sin(t * 4 + i) * 4, -40 - k * 30, { larg: 1.5, cor: '#f8803a' }); }
  ctx.globalAlpha = 1;
}
Object.assign(DES, { slugma: desSlugma, numel: desNumel, torkoal: desTorkoal, groudon: desGroudon });
Object.assign(PES, { slugma: 20, numel: 20, torkoal: 20, groudon: 48 });
Object.assign(NOMES, { slugma: 'SLUGMA', numel: 'NUMEL', torkoal: 'TORKOAL', groudon: 'GROUDON' });
Object.assign(FORCA, {
  slugma: { hp: 15, atk: 6, xp: 150, espinhos: true },
  numel: { hp: 17, atk: 6, xp: 155 },
  torkoal: { hp: 20, atk: 6, xp: 170, def: 1 },
  groudon: { hp: 92, atk: 8, xp: 1600, pagina: 7, chama: ['slugma', 'slugma'], descansa: true,
    queima: { passo: 16, max: 175, dano: 2 },
    clima: { nome: 'ERUPÇÃO', dano: 5, som: 250, cor: 'rgba(240,90,20,0.45)', risco: 'rgba(255,200,60,0.85)' } },
});

// ---------------- itens ----------------
Object.assign(ITENS, { botas: { nome: 'BOTAS DE PEDRA', diz: 'não derrete: dá pra atravessar o RIO DE LAVA', chave: true } });
ORDEM_ITENS.push('botas');
const _desItemP7 = desItem;
desItem = function (id, x, y, s = 1) {
  if (id === 'botas') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 81;
    for (const dx of [-6, 5]) traco([[dx - 4, -10], [dx + 3, -10], [dx + 3, 4], [dx + 8, 5], [dx + 8, 9], [dx - 4, 9]], { fill: '#8a8278', larg: 1.3 });
    ctx.restore(); return;
  }
  _desItemP7(id, x, y, s);
};

// ---------------- decoração ----------------
DECOR.lava = (x, y, s, larg) => {   // poça/rio de lava brilhando
  const w = (larg || 120) * s;
  const pts = []; for (let i = 0; i <= 16; i++) { const an = i / 16 * Math.PI * 2; pts.push([x + Math.cos(an) * w, y - 6 + Math.sin(an) * 14 * s]); }
  traco(pts, { fill: '#e8501e', larg: 2.2, cor: '#5a2a1a' });
  ctx.globalAlpha = 0.7;
  for (let i = 0; i < 6; i++) { const k = (tempo * 0.4 + i / 6) % 1; traco(oval(x - w * 0.7 + i * w * 0.28, y - 6 + Math.sin(i * 3) * 5 * s, 10 * s * (1 - k * 0.3), 3 * s, 8), { fill: '#ffc040', semLinha: true }); }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 2; i++) { const k = (tempo * 0.7 + i * 0.5) % 1; ctx.globalAlpha = 1 - k; bolinha(x + (i ? 0.4 : -0.3) * w, y - 10 - k * 18, 4 * (1 - k) + 1, '#f8a030'); ctx.globalAlpha = 1; }
};
DECOR.rochafogo = (x, y, s) => {
  traco([[x - 40 * s, y], [x - 28 * s, y - 120 * s], [x - 6 * s, y - 150 * s], [x + 16 * s, y - 110 * s], [x + 36 * s, y]], { fill: '#a84a2a', larg: 2.2 });
  for (let i = 1; i < 4; i++) risco(x - 30 * s, y - i * 32 * s, x + 26 * s, y - i * 32 * s - 4, { larg: 1, cor: '#7a2a1a' });
};
DECOR.vulcao = (x, y, s) => {
  traco([[x - 160 * s, y], [x - 40 * s, y - 200 * s], [x + 40 * s, y - 200 * s], [x + 160 * s, y]], { fill: '#7a3a2a', larg: 2.4 });
  traco([[x - 40 * s, y - 200 * s], [x - 20 * s, y - 160 * s], [x, y - 185 * s], [x + 22 * s, y - 150 * s], [x + 40 * s, y - 200 * s]], { fill: '#f06a1e', larg: 1.6 });
  for (let i = 0; i < 4; i++) { const k = (tempo * 0.3 + i / 4) % 1; ctx.globalAlpha = (1 - k) * 0.5; traco(oval(x + k * 30, y - 210 * s - k * 120, (14 + k * 40) * s, (10 + k * 26) * s, 12), { fill: '#8a7a74', semLinha: true }); ctx.globalAlpha = 1; }
};
DESENHO_COISA.termal = (x, y) => {   // fonte termal: água quentinha que cura
  traco(oval(x, y - 6, 46, 14, 16), { fill: '#7ac8e8', larg: 2, cor: '#5a4a3a' });
  for (const dx of [-50, -30, 30, 50]) traco(oval(x + dx, y - 6, 9, 7, 8), { fill: '#a8a098', larg: 1.4 });
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 3; i++) { const k = (tempo * 0.6 + i / 3) % 1; risco(x - 20 + i * 20, y - 14 - k * 40, x - 16 + i * 20 + Math.sin(tempo * 3 + i) * 5, y - 26 - k * 40, { larg: 2, cor: '#ffffff' }); }
  ctx.globalAlpha = 1;
};

// brasas subindo + calor + a borda já queimada da cratera
const _desenharClimaP7 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.brasas) {
    ctx.fillStyle = 'rgba(240,110,30,0.10)'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) {
      const bx = ((h2(i, 31) * 2400 - cam * 0.5 + Math.sin(tempo * 1.5 + i) * 14) % W + W) % W, by = H - ((tempo * (40 + h2(31, i) * 50) + h2(i, 32) * H) % (H + 20));
      ctx.globalAlpha = 0.5 + Math.sin(tempo * 6 + i) * 0.4; ctx.fillStyle = i % 3 ? '#ff8a2a' : '#ffd04a';
      ctx.fillRect(bx, by, 3, 3); ctx.globalAlpha = 1;
    }
  }
  _desenharClimaP7(cam);
  if (A.queimado) { A._fogo = A._fogo || { L: A.queimado, alvo: A.queimado }; desenharQueima(A._fogo, true); }
};

Object.assign(AREAS, {
  canion1: {
    nome: 'ENTRADA DO CÂNION', pagina: 7, largura: 1900, papel: 'pardo', ceu: '#f6c890', linha: '#e8ac70', morro: ['#d0784a', '#b45e3a'], chao: '#e6ae7e', risca: '#c08050',
    brasas: true,
    saidas: { esq: { area: 'abismo', x: 1700 }, dir: { area: 'rio', x: 60 } },
    decor: [['placa', 110, 25, 'CÂNION LABAREDA'], ['rochafogo', 300, 4, null], ['vulcao', 640, 2], ['rochafogo', 980, 125], ['lava', 1250, 110, 70], ['rochafogo', 1600, 6], ['placa', 1840, 25, 'RIO DE LAVA →']],
    vagantes: [[700, 80, 1, 'numel'], [1100, 40, 2, 'slugma'], [1500, 110, 2, 'numel']],
  },
  rio: {
    nome: 'RIO DE LAVA', pagina: 7, largura: 2100, papel: 'pardo', ceu: '#f0a870', linha: '#dc8c58', morro: ['#b85a3a', '#9a4430'], chao: '#d89a6a', risca: '#a86a40',
    brasas: true, bloqueio: { item: 'botas', x: 380, falas: ['AI! O chão aqui é LAVA! 🔥', 'Sem BOTAS DE PEDRA não dá pra passar...', '(O TORKOAL lá da ENTRADA DO CÂNION tem umas.)'] },
    saidas: { esq: { area: 'canion1', x: 1840 }, dir: { area: 'cratera', x: 60 } },
    decor: [['placa', 110, 25, 'RIO DE LAVA'], ['lava', 470, 60, 150], ['lava', 700, 120, 110], ['rochafogo', 950, 5], ['lava', 1200, 90, 160], ['vulcao', 1500, 3], ['lava', 1750, 40, 100], ['placa', 2040, 25, 'CRATERA →']],
    vagantes: [[600, 30, 2, 'slugma'], [1000, 100, 2, 'torkoal'], [1400, 50, 3, 'slugma'], [1800, 110, 2, 'numel']],
  },
  cratera: {
    nome: 'CRATERA DO GROUDON', pagina: 7, largura: 1900, papel: 'pardo', ceu: '#a84a2a', linha: '#c05a34', morro: ['#7a2e1e', '#5a2016'], chao: '#8a5a44', risca: '#6a3a2a',
    brasas: true, queimado: 22,
    saidas: { esq: { area: 'rio', x: 2040 } },
    trava: { flag: 'groudon', x: 1560 }, proxima: { flag: 'groudon', x: 1800, area: 'estratosfera', txt: 'PÁGINA 8: A CAMADA DE OZÔNIO' },
    decor: [['placa', 110, 25, 'CRATERA DO GROUDON'], ['lava', 400, 120, 120], ['rochafogo', 650, 4], ['lava', 950, 50, 140], ['rochafogo', 1250, 125], ['lava', 1820, 100, 90]],
    vagantes: [[550, 70, 3, 'slugma'], [900, 110, 2, 'torkoal'], [1250, 40, 3, 'numel']],
  },
});

NPCS.push(
  { id: 'numel_guia', area: 'canion1', esp: 'numel', x: 260, z: 110,
    falas: () => ['Nuuuh... Bem-vindo ao CÂNION LABAREDA!', 'Aqui é QUENTE. Lá no fundo, na CRATERA, mora o GROUDON.', 'Dizem que quando ele fica bravo... até o PAPEL pega fogo! 🔥'] },
  { id: 'meowth_fogo', area: 'canion1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Tá calor demais! Meu bigode tá torrando!', 'Compra alguma coisa, que eu quero ir embora pra casa!'] },
  { id: 'slugmas', area: 'canion1', esp: 'slugma', x: 1380, z: 40,
    desafio: { time: ['slugma', 'slugma'], fala: ['Blurp! A gente tá derretendo o casco do TORKOAL!', 'Quem encosta na gente se QUEIMA! Batalha?'], depois: ['Blurp... a gente vai escorrer pra outro lugar.'] } },
  { id: 'torkoal_botas', area: 'canion1', esp: 'torkoal', x: 1500, z: 90, tam: 1.3,
    falas: () => G.flags.botas ? ['Fffff... Com as BOTAS DE PEDRA você passa no RIO DE LAVA.', 'Cuidado com o GROUDON. Ele queima até as bordas do mundo.']
      : G.flags.slugmas ? ['Fffff! Você expulsou os SLUGMA do meu casco! Obrigado!', 'Toma as minhas BOTAS DE PEDRA de presente! 🥾', 'Pedra não derrete. Com elas dá pra atravessar o RIO DE LAVA!']
      : ['Fffff... Uns SLUGMA tão derretendo o meu casco...', 'Se você expulsar eles, eu te dou um presente!'],
    fim: () => { if (G.flags.slugmas && !G.flags.botas) { G.flags.botas = true; dar('botas'); som(900, 1600, 0.25, 'triangle', 0.07); salvar(); } } },
  { id: 'numels', area: 'rio', esp: 'numel', x: 1050, z: 50,
    desafio: { time: ['numel', 'numel', 'numel'], fala: ['Nuuuh! Somos a manada do rio de lava!', 'TRÊS NUMEL! Topa?'], depois: ['Nuuuh... a manada vai descansar.'] } },
  { id: 'torkoals', area: 'cratera', esp: 'torkoal', x: 1450, z: 40,
    desafio: { time: ['torkoal', 'slugma', 'torkoal'], fala: ['FFFF! Ninguém chega no GROUDON sem passar pela gente!'], depois: ['Pode ir... mas leva água. Muita água.'] } },
  { id: 'groudon', area: 'cratera', esp: 'groudon', x: 1680, z: 60, chefe: 7, tam: 1.6,
    falas: () => G.flags.groudon ? ['...', '(O GROUDON deita na lava, calmo.)', '(As bordas do papel pararam de queimar.)']
      : ['GRRRAAAAAOOOOOOOO!!', '(O chão treme. A lava sobe. É o GROUDON, o dono da terra!)', 'QUEM ENTROU NA MINHA CRATERA?!'],
    escolha: () => G.flags.groudon ? null : { pergunta: 'Desafiar o GROUDON?',
      sim: n => abrirDialogo(n, ['ENTÃO VOU QUEIMAR ESSE PAPEL INTEIRO! 🔥'], { fim: () => comecarBatalha(n, ['groudon']) }),
      nao: n => abrirDialogo(n, ['GRRR... (Ele volta pra lava.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'termal', area: 'canion1', x: 1100, z: 125, txt: 'Você entrou na FONTE TERMAL. Quentinho! PV e PE cheios! ♨️' },
  { tipo: 'presente', id: 'pf1', area: 'canion1', x: 1750, z: 130, item: 'gelo', n: 3 },
  { tipo: 'presente', id: 'pf2', area: 'rio', x: 1300, z: 125, item: 'superbomba', n: 2 },
  { tipo: 'cura', desenho: 'termal', area: 'cratera', x: 1300, z: 125, txt: 'Mais uma FONTE TERMAL! PV e PE cheios! ♨️' },
  { tipo: 'presente', id: 'pf3', area: 'cratera', x: 750, z: 20, item: 'lum', n: 3 },
);
RESPAWN[7] = { area: 'canion1', x: 1000, quem: { esp: 'numel' }, falas: ['Nuuuh! Você torrou! Eu te carreguei nas costas até a ENTRADA.', 'A fonte termal cura você. Tenta de novo!'] };
FIM_TEXTO[7] = ['Você venceu o GROUDON, o dono da terra!', 'O fogo apagou... Sobe pro céu: a PÁGINA 8 é A CAMADA DE OZÔNIO!'];
