// POKÉMON PAPER — PÁGINA 10: LUMIOSE
// AVENIDA DE LUMIOSE (dia) → ZONA DE BATALHA (noite; a porta da torre precisa do CARTÃO DA TORRE do FURFROU) → TOPO DA TORRE PRISMA
// Chefe ZYGARDE: a cada turno ele ARRANCA CÉLULAS do papel (buracos de hexágono que voam até ele e curam ele).
// Na metade da vida ele junta tudo e vira a FORMA COMPLETA (maior e mais forte).

function desFlabebe(t, a) {
  const b = Math.sin(t * 3 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 10);
  risco(0, 4, 2, 22, { larg: 1.4, cor: '#3a8a3a' }); traco([[2, 14], [10, 10], [4, 18]], { fill: '#5ab04a', larg: 1 });
  for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + i / 5 * Math.PI * 2; traco(oval(Math.cos(an) * 7, -16 + Math.sin(an) * 7, 5, 5, 8), { fill: '#f05a6a', larg: 1.1 }); }
  bolinha(0, -16, 3.5, '#f8d030');
  traco(oval(0, 0, 6, 6, 10), { fill: '#fff6e0', larg: 1.3 });
  olho(-2, -1, 0.9, 1.3); olho(2.5, -1, 0.9, 1.3);
  for (const s of [-1, 1]) traco([[s * 2, -6], [s * 4, -9], [s * 6, -6]], { fill: '#fff6e0', larg: 0.8 });
}
function desLitleo(t, a) {
  const p = Math.sin(a.passo || 0) * 2;
  for (const [x, s] of [[-10, 1], [-3, -1], [6, 1], [12, -1]]) traco(retPts(x - 3, 8 + s * p * 0.3, 6, 10, 8), { fill: '#a8703a', larg: 1.3 });
  traco([[-16, 2], [-24, -4], [-20, 2]], { fill: '#a8703a', larg: 1.2 }); bolinha(-24, -5, 2.5, '#f05a2a');
  traco(oval(-2, 4, 16, 9, 12), { fill: '#a8703a' });
  // juba de fogo
  traco([[4, -18], [0, -26], [8, -22], [12, -30], [16, -20], [24, -22], [20, -12], [8, -8]], { fill: '#f05a2a', larg: 1.4 });
  traco(oval(14, -8, 9, 8, 12), { fill: '#a8703a' });
  traco(oval(18, -4, 4, 3, 8), { fill: '#f6e0b0', larg: 1 }); bolinha(21, -5, 1.3, '#1b1b1b', { semLinha: true });
  olho(14, -10, 1.3, 1.8);
}
function desHonedge(t, a) {
  const b = Math.sin(t * 2.2 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 8); ctx.rotate(-0.15);
  traco([[-3, -36], [0, -44], [3, -36], [3, 4], [-3, 4]], { fill: '#c8ccd8', larg: 1.5 });
  risco(0, -38, 0, 0, { larg: 0.8, cor: '#8a90a0' });
  traco(retPts(-12, 4, 24, 6, 8), { fill: '#d8a830', larg: 1.4 });
  traco(retPts(-3, 10, 6, 12, 8), { fill: '#8a5a3a', larg: 1.2 });
  traco(oval(0, 7, 4, 4, 8), { fill: '#f8f0e0', larg: 1 }); bolinha(0.8, 7, 1.6, '#3a6ad8', { semLinha: true });
  traco([[3, 18], [18, 14], [26, 22], [14, 20]], { fill: '#6a3ac8', larg: 1.1, treme: 0.5 });   // a fita azul-roxa
}
function desFurfrou(t, a) {   // poodle branco de pelo fofo (corte de Lumiose)
  const p = Math.sin(a.passo || 0) * 2;
  for (const x of [-12, -4, 6, 13]) { traco(retPts(x - 2.5, 6, 5, 14, 6), { fill: '#e8e0d8', larg: 1.2 }); traco(oval(x, 18, 4, 3.5, 8), { fill: '#ffffff', larg: 1.1 }); }
  traco(oval(-20, -6, 5, 5, 10), { fill: '#ffffff', larg: 1.3 });
  traco(oval(-2, 0, 17, 11, 16), { fill: '#ffffff', larg: 1.8 });
  for (const [x, y] of [[-10, -4], [-2, -6], [6, -4], [-6, 4], [4, 5]]) traco(oval(x, y, 3, 2.5, 8), { fill: '#f6f2ee', larg: 0.6 });
  traco(oval(16, -12, 8, 8, 12), { fill: '#ffffff', larg: 1.6 });
  traco(oval(22, -8, 5, 3.5, 10), { fill: '#e8e0d8', larg: 1.1 }); bolinha(26, -9, 1.3, '#1b1b1b', { semLinha: true });
  traco([[10, -16], [8, -26], [14, -18]], { fill: '#e8e0d8', larg: 1 });
  olho(18, -13, 1.2, 1.7);
  traco(oval(16, -20, 4, 2.5, 8), { fill: '#e86a9a', larg: 0.8 });   // lacinho
}
function desZygarde(t, a) {
  const comp = a.forma === 'completa', b = Math.sin(t * 1.6) * 2;
  const PRETO = '#22262a', VERDE = '#4ae06a';
  // aura verde quando tá completo
  if (comp) { ctx.save(); ctx.globalAlpha = 0.3 + Math.sin(t * 4) * 0.1; ctx.fillStyle = VERDE; ctx.beginPath(); ctx.ellipse(0, -10, 46, 62, 0, 0, 7); ctx.fill(); ctx.restore(); }
  // 5 "patas" de baixo
  for (const x of [-16, -8, 0, 8, 16]) traco([[x - 3, 30], [x, 48], [x + 3, 30]], { fill: PRETO, larg: 1.4 });
  // corpo de serpente em pé, curvado pra frente
  traco([[-12, 34], [-16, 10], [-12, -14], [0, -30 + b], [14, -36 + b], [22, -30 + b], [14, -20 + b], [6, -6], [8, 14], [12, 34]], { fill: PRETO, larg: 2 });
  // linhas verdes e hexágonos brilhando
  ctx.save(); ctx.globalAlpha = 0.7 + Math.sin(t * 5) * 0.3;
  risco(-8, 30, -10, 0, { larg: 2.2, cor: VERDE }); risco(-10, 0, -2, -22 + b, { larg: 2.2, cor: VERDE });
  for (const [x, y] of [[-4, 14], [0, -2], [-6, -14]]) { const h = []; for (let k = 0; k < 6; k++) h.push([x + Math.cos(k / 6 * Math.PI * 2) * 3.5, y + Math.sin(k / 6 * Math.PI * 2) * 3.5]); traco(h, { fill: VERDE, larg: 0.8 }); }
  ctx.restore();
  // cabeça com as barbatanas pra trás (o "Z")
  ctx.save(); ctx.translate(16, -36 + b);
  traco([[-6, -4], [-22, -18], [-14, -4]], { fill: PRETO, larg: 1.4 }); traco([[-2, -6], [-10, -24], [2, -8]], { fill: PRETO, larg: 1.4 });
  traco(oval(0, 0, 10, 7, 12), { fill: PRETO });
  traco([[6, -3], [16, 0], [6, 4]], { fill: PRETO, larg: 1.4 });
  traco(oval(4, -1, 3, 2, 8), { fill: '#f6f6f6', larg: 0.8 }); bolinha(4.6, -1, 1, VERDE, { semLinha: true });
  risco(-6, -4, -18, -16, { larg: 1.2, cor: VERDE });
  ctx.restore();
  if (comp) for (const s of [-1, 1]) traco([[s * 10, -10], [s * 44, -30 + b], [s * 36, -6], [s * 46, 8], [s * 12, 4]], { fill: PRETO, larg: 1.6 });  // "capa" da forma completa
}
Object.assign(DES, { furfrou: desFurfrou, flabebe: desFlabebe, litleo: desLitleo, honedge: desHonedge, zygarde: desZygarde });
Object.assign(PES, { furfrou: 22, flabebe: 26, litleo: 18, honedge: 30, zygarde: 48 });
Object.assign(NOMES, { furfrou: 'FURFROU', flabebe: 'FLABÉBÉ', litleo: 'LITLEO', honedge: 'HONEDGE', zygarde: 'ZYGARDE' });
Object.assign(FORCA, {
  flabebe: { hp: 22, atk: 9, xp: 220, trava: { chance: 0.25, txt: 'DORMIU 💤' } },
  litleo: { hp: 24, atk: 9, xp: 230 },
  honedge: { hp: 23, atk: 9, xp: 235, def: 2 },
  zygarde: { hp: 125, atk: 11, xp: 2300, pagina: 10, chama: ['honedge', 'honedge'], celulas: true,
    clima: { nome: 'MIL FLECHAS', dano: 6, som: 400, cor: 'rgba(60,200,90,0.35)', risco: 'rgba(30,40,40,0.9)' } },
});

// ---------------- ZYGARDE arranca células do papel ----------------
function hexPts(x, y, r) { const p = []; for (let k = 0; k < 6; k++) p.push([x + Math.cos(k / 6 * Math.PI * 2 + Math.PI / 6) * r, y + Math.sin(k / 6 * Math.PI * 2 + Math.PI / 6) * r]); return p; }
function* celulasZygarde(a, e) {
  if (!a.completo && a.hp <= a.max / 2) {
    a.completo = true; a.forma = 'completa'; a.grande = 1.25; a.atk += 2; a.treme = 1;
    msg('O ZYGARDE JUNTOU AS CÉLULAS: FORMA COMPLETA! 💚', 2); som(200, 900, 1, 'sawtooth', 0.06); rabiscoSom(0.8, 500, 0.2);
    yield* espera(2);
  }
  bat.hex = bat.hex || [];
  bat.voando = [];
  msg('O ZYGARDE ARRANCA CÉLULAS DO PAPEL! ⬢', 1.6);
  for (let i = 0; i < 5; i++) {
    const x = 140 + Math.random() * 680, y = 70 + Math.random() * 330, r = 16 + Math.random() * 12;
    bat.hex.push({ x, y, r, t: 0 });
    bat.voando.push({ x0: x, y0: y, r, k: -i * 0.12 });
    rabiscoSom(0.15, 2000 + i * 300, 0.12);
  }
  yield* espera(1.4);
  bat.voando = null;
  const c = Math.min(4, a.max - a.hp);
  if (c > 0) { a.hp += c; numero(a.x, a.y - 120, '+' + c, '#3aa84a'); som(500, 1200, 0.4, 'triangle', 0.06); yield* espera(0.8); }
}
function desenharHex(b) {
  ctx.save();
  for (const h of b.hex) {   // buracos no papel onde as células saíram
    h.t += DT;
    const p = hexPts(h.x, h.y, h.r);
    ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    ctx.fillStyle = '#0c1410'; ctx.fill();
    ctx.strokeStyle = `rgba(74,224,106,${0.5 + Math.sin(tempo * 4 + h.x) * 0.3})`; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,253,245,0.9)'; ctx.lineWidth = 1; ctx.stroke();
  }
  if (b.voando) {
    const z = vivos().find(v => v.celulas);
    for (const v of b.voando) {
      v.k += DT * 0.9; if (v.k < 0 || v.k > 1 || !z) continue;
      const k = v.k * v.k, x = v.x0 + (z.x - v.x0) * k, y = v.y0 + (z.y - 60 - v.y0) * k - Math.sin(v.k * Math.PI) * 60;
      ctx.save(); ctx.translate(x, y); ctx.rotate(tempo * 6);
      const p = hexPts(0, 0, v.r * (1 - k * 0.6));
      ctx.shadowColor = '#4ae06a'; ctx.shadowBlur = 14;
      ctx.beginPath(); p.forEach(([x2, y2], i) => i ? ctx.lineTo(x2, y2) : ctx.moveTo(x2, y2)); ctx.closePath();
      ctx.fillStyle = '#fbf6e9'; ctx.fill(); ctx.strokeStyle = '#4ae06a'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

// ---------------- itens ----------------
Object.assign(ITENS, { cartao: { nome: 'CARTÃO DA TORRE', diz: 'abre a porta da TORRE PRISMA', chave: true } });
ORDEM_ITENS.push('cartao');
const _desItemP10 = desItem;
desItem = function (id, x, y, s = 1) {
  if (id === 'cartao') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 84;
    traco(retPts(-10, -7, 20, 14, 6), { fill: '#f0f0ff', larg: 1.3 }); traco([[-4, 4], [0, -5], [4, 4]], { fill: '#f8d030', larg: 0.9 });
    ctx.restore(); return;
  }
  _desItemP10(id, x, y, s);
};

// ---------------- decoração de Lumiose ----------------
DECOR.predio = (x, y, s, cor) => {   // prédio de Paris: pedra creme, telhado cinza-azul, sacadas
  const w = 170, h = 190;
  ctx.save(); ctx.translate(5, 5); traco(retPts(x - w / 2, y - h, w, h, 10), { fill: 'rgba(0,0,0,.12)', semLinha: true }); ctx.restore();
  traco(retPts(x - w / 2, y - h, w, h, 14), { fill: cor || '#f2e6cc', larg: 2.2 });
  traco([[x - w / 2 - 6, y - h], [x - w / 2 + 14, y - h - 46], [x + w / 2 - 14, y - h - 46], [x + w / 2 + 6, y - h]], { fill: '#6a7a90', larg: 2.2 });
  for (const dx of [-50, 0, 50]) traco(retPts(x + dx - 9, y - h - 38, 18, 22, 8), { fill: '#bfe3f5', larg: 1.4 });
  for (let r = 0; r < 3; r++) for (const dx of [-55, -18, 18, 55]) {
    const wx = x + dx, wy = y - h + 22 + r * 52, noite = AREAS[G.area].noite;
    traco(retPts(wx - 11, wy, 22, 32, 8), { fill: noite && h2(wx | 0, r) > 0.4 ? '#ffe08a' : '#bfe3f5', larg: 1.4 });
    if (r < 2) risco(wx - 15, wy + 34, wx + 15, wy + 34, { larg: 2.2, cor: '#2b2b2b' });
  }
  traco(retPts(x - 16, y - 40, 32, 40, 10), { fill: '#7a4a3a', larg: 1.8 });
};
DECOR.torre = (x, y, s) => {   // TORRE PRISMA: torre de ferro que brilha no topo
  const noite = AREAS[G.area].noite, br = 0.6 + Math.sin(tempo * 3) * 0.4;
  if (noite) { ctx.save(); ctx.globalAlpha = 0.35 * br; ctx.fillStyle = '#a0f0ff'; ctx.beginPath(); ctx.arc(x, y - 380, 70, 0, 7); ctx.fill(); ctx.restore(); }
  traco([[x - 80, y], [x - 26, y - 200], [x - 10, y - 340], [x, y - 400], [x + 10, y - 340], [x + 26, y - 200], [x + 80, y]], { fill: '#8a9ab0', larg: 2.4 });
  for (let i = 1; i < 9; i++) { const yy = y - i * 42, w = 80 - i * 8.5; risco(x - w, yy, x + w, yy - 4, { larg: 1, cor: '#5a6a80' }); risco(x - w, yy, x + w * 0.6, yy - 38, { larg: 0.7, cor: '#5a6a80' }); }
  traco(retPts(x - 34, y - 70, 68, 70, 12), { fill: '#3a4a60', larg: 1.8 });
  traco([[x - 12, y - 360], [x, y - 410], [x + 12, y - 360], [x, y - 330]], { fill: noite ? `rgba(160,240,255,${0.6 + br * 0.4})` : '#c8f0ff', larg: 1.6 });
};
DECOR.poste = (x, y, s) => {
  const noite = AREAS[G.area].noite;
  risco(x, y, x, y - 120, { larg: 4, cor: '#2b2b2b' }); traco(retPts(x - 10, y - 140, 20, 22, 8), { fill: noite ? '#ffe08a' : '#f6f2d8', larg: 1.6 });
  if (noite) { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(x, y - 130, 50, 0, 7); ctx.fill(); ctx.restore(); }
};
DECOR.cafe = (x, y, s) => {
  for (const dx of [-30, 30]) { risco(x + dx, y, x + dx, y - 30, { larg: 2 }); traco(oval(x + dx, y - 30, 14, 4, 10), { fill: '#fdf8ec', larg: 1.4 }); }
  risco(x, y, x, y - 80, { larg: 2 });
  traco([[x - 50, y - 70], [x, y - 100], [x + 50, y - 70]], { fill: '#e3364a', larg: 1.8 });
  for (const k of [-30, 0, 30]) risco(x + k * 0.9, y - 72, x + k * 0.3, y - 97, { larg: 0.8, cor: '#fff' });
};
DESENHO_COISA.banco = (x, y) => {   // banco da praça com um chafariz
  traco(oval(x, y - 6, 40, 12, 16), { fill: '#a8d8f0', larg: 2, cor: '#6a7a90' });
  risco(x, y - 6, x, y - 40, { larg: 3, cor: '#6a7a90' });
  ctx.globalAlpha = 0.7;
  for (let i = 0; i < 6; i++) { const k = (tempo * 1.2 + i / 6) % 1, an = i / 6 * Math.PI; traco(oval(x + Math.cos(an) * 30 * k, y - 42 + k * k * 36 - Math.sin(k * Math.PI) * 20, 2, 2, 6), { fill: '#c0ecff', semLinha: true }); }
  ctx.globalAlpha = 1;
};

Object.assign(AREAS, {
  avenida: {
    nome: 'AVENIDA DE LUMIOSE', pagina: 10, largura: 2000, papel: 'pautado', ceu: '#dcecfa', linha: '#bcd4ec', morro: ['#c8d0dc', '#b4bccc'], chao: '#e0dcd4', risca: '#b8b0a4',
    saidas: { esq: { area: 'nucleo', x: 1700 }, dir: { area: 'zona', x: 60 } },
    decor: [['placa', 110, 25, 'LUMIOSE'], ['predio', 330, 0, '#f2e6cc'], ['poste', 520, 125], ['cafe', 700, 115], ['predio', 900, 0, '#ecdcc0'], ['torre', 1300, 0], ['predio', 1650, 0, '#f6ecd8'], ['poste', 1850, 125], ['placa', 1940, 25, 'ZONA →']],
    vagantes: [[600, 80, 1, 'flabebe'], [1100, 110, 2, 'litleo'], [1500, 50, 2, 'flabebe']],
  },
  zona: {
    nome: 'ZONA DE BATALHA', pagina: 10, largura: 2100, papel: 'grade', ceu: '#2a3060', linha: '#3a4070', morro: ['#3a4068', '#2e3458'], chao: '#9a96a8', risca: '#7a7688',
    noite: true,
    bloqueio: { item: 'cartao', x: 1100, falas: ['(A porta da TORRE PRISMA tá trancada.)', 'Só entra quem tem o CARTÃO DA TORRE.', '(O FURFROU estilista aqui atrás deve ter um.)'] },
    saidas: { esq: { area: 'avenida', x: 1940 }, dir: { area: 'torre', x: 60 } },
    decor: [['placa', 110, 25, 'ZONA DE BATALHA'], ['poste', 300, 125], ['predio', 520, 0, '#d8ccb8'], ['poste', 780, 125], ['torre', 1200, 0], ['predio', 1600, 0, '#e0d4c0'], ['poste', 1850, 125], ['placa', 2040, 25, 'TORRE ↑']],
    vagantes: [[450, 60, 2, 'litleo'], [850, 100, 2, 'honedge'], [1400, 40, 3, 'flabebe'], [1750, 110, 2, 'honedge']],
  },
  torre: {
    nome: 'TOPO DA TORRE PRISMA', pagina: 10, largura: 1900, papel: 'pardo', ceu: '#141a40', linha: '#20285a', morro: ['#2a3058', '#20264a'], chao: '#8a9ab0', risca: '#5a6a80',
    noite: true,
    saidas: { esq: { area: 'zona', x: 2040 } },
    trava: { flag: 'zygarde', x: 1560 }, proxima: { flag: 'zygarde', x: 1800, area: 'fenda_mega', txt: 'PÁGINA 11: MEGA DIMENSÃO' },
    decor: [['placa', 110, 25, 'TOPO DA TORRE PRISMA'], ['poste', 400, 125], ['poste', 800, 125], ['poste', 1200, 125], ['poste', 1820, 125]],
    vagantes: [[550, 70, 3, 'honedge'], [950, 110, 2, 'litleo'], [1300, 40, 3, 'flabebe']],
  },
});

NPCS.push(
  { id: 'flabebe_guia', area: 'avenida', esp: 'flabebe', x: 260, z: 110,
    falas: () => ['Bonjour! Bem-vindo a LUMIOSE, a cidade das luzes! 🌸', 'De NOITE aparecem as ZONAS DE BATALHA... cheias de Pokémon bravos.', 'E lá no topo da TORRE PRISMA tem um bicho que junta CÉLULAS: o ZYGARDE!'] },
  { id: 'meowth_lumiose', area: 'avenida', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Bonjour! Aqui em LUMIOSE tudo é chique!', 'Até minhas frutas são chiques. Mesmo preço, viu?'] },
  { id: 'litleos', area: 'zona', esp: 'litleo', x: 650, z: 40,
    desafio: { time: ['litleo', 'litleo'], fala: ['ROAR! A gente bagunçou o salão do FURFROU!', 'Ele perdeu o CARTÃO DA TORRE na confusão. Quer? Batalha!'], depois: ['Rawr... o cartão caiu ali, devolve pra ele.'] } },
  { id: 'furfrou_cartao', area: 'zona', esp: 'furfrou', x: 860, z: 100,
    falas: () => G.flags.cartao ? ['Com o CARTÃO DA TORRE a porta da TORRE PRISMA abre. ✨', 'O ZYGARDE arranca pedaços do mundo... e fica mais forte com eles!']
      : G.flags.litleos ? ['Você expulsou os LITLEO do meu salão! Merci!', 'Achou meu CARTÃO DA TORRE? Pode ficar com ele! 🎫', 'Ele abre a porta da TORRE PRISMA.']
      : ['Sou o estilista daqui. Os LITLEO bagunçaram meu salão!', 'Se você expulsar eles, te dou um presente!'],
    fim: () => { if (G.flags.litleos && !G.flags.cartao) { G.flags.cartao = true; dar('cartao'); som(900, 1600, 0.25, 'triangle', 0.07); salvar(); } } },
  { id: 'honedges', area: 'torre', esp: 'honedge', x: 1430, z: 40,
    desafio: { time: ['honedge', 'honedge', 'honedge'], fala: ['Shiiing! Somos as espadas que guardam o topo!'], depois: ['Shiing... pode passar.'] } },
  { id: 'zygarde', area: 'torre', esp: 'zygarde', x: 1680, z: 60, chefe: 10, tam: 1.5,
    falas: () => G.flags.zygarde ? ['...', '(O ZYGARDE se desmancha em células verdes e some no chão.)', '(Lá longe, uma luz roxa abre um ANEL no céu...)']
      : ['...ZZZZZZ...', '(Milhares de células verdes sobem pela torre e viram um bicho enorme.)', 'EU PROTEJO O EQUILÍBRIO. E VOCÊ... ESTÁ DESEQUILIBRANDO TUDO.'],
    escolha: () => G.flags.zygarde ? null : { pergunta: 'Desafiar o ZYGARDE?',
      sim: n => abrirDialogo(n, ['VOU ARRANCAR AS CÉLULAS DESSE PAPEL! ⬢'], { fim: () => comecarBatalha(n, ['zygarde']) }),
      nao: n => abrirDialogo(n, ['...ZZZ. (As células se espalham de novo.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'banco', area: 'avenida', x: 1100, z: 125, txt: 'Você sentou no chafariz da praça. PV e PE cheios! ⛲' },
  { tipo: 'presente', id: 'pl1', area: 'avenida', x: 1800, z: 130, item: 'melouro', n: 2 },
  { tipo: 'presente', id: 'pl2', area: 'zona', x: 1500, z: 125, item: 'superbomba', n: 2 },
  { tipo: 'cura', desenho: 'banco', area: 'torre', x: 1300, z: 125, txt: 'Um chafariz no alto da torre! PV e PE cheios! ⛲' },
  { tipo: 'presente', id: 'pl3', area: 'torre', x: 750, z: 20, item: 'lum', n: 3 },
);
RESPAWN[10] = { area: 'avenida', x: 1000, quem: { esp: 'flabebe' }, falas: ['Oh là là! Você desmaiou! Te trouxe pra AVENIDA.', 'O chafariz cura você. Tenta de novo!'] };
FIM_TEXTO[10] = ['Você venceu o ZYGARDE, o guardião do equilíbrio!', 'Um anel roxo se abriu no céu... a PÁGINA 11 é a MEGA DIMENSÃO! 💫'];
