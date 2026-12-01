// POKÉMON PAPER — PÁGINA 8: A CAMADA DE OZÔNIO
// ESTRATOSFERA (vento forte) → CAMADA DE OZÔNIO (raios UV: precisa do PROTETOR SOLAR do LUNATONE) → BURACO NA CAMADA
// Chefe RAYQUAZA: a cada turno ele RASGA O PAPEL (js/rasgo.js). Se o rasgo passar em você, machuca!

function desMinior(t, a) {   // forma meteoro: pedra marrom com estrelinha em volta
  const b = Math.sin(t * 2.4 + (a.fase || 0)) * 3, gira = t * 0.6 + (a.fase || 0);
  ctx.translate(0, b);
  traco(oval(0, 0, 15, 14, 14), { fill: '#a8806a', larg: 2 });
  for (const [x, y, r] of [[-5, -4, 3], [6, 3, 2.5], [-2, 8, 2]]) traco(oval(x, y, r, r * 0.8, 8), { fill: '#8a6450', larg: 0.9 });
  for (let i = 0; i < 5; i++) { const an = gira + i / 5 * Math.PI * 2; traco([[Math.cos(an) * 14, Math.sin(an) * 13], [Math.cos(an) * 20, Math.sin(an) * 19], [Math.cos(an + 0.2) * 14, Math.sin(an + 0.2) * 13]], { fill: '#c8a088', larg: 1 }); }
  olho(-4, -1, 1.4, 2); olho(5, -1, 1.4, 2);
  traco([[-2, 5], [1, 6.5], [4, 5]], { fechado: false, larg: 1 });
}
function desSolrock(t, a) {   // igual à arte oficial: bola de pedra marrom, 8 pontas de cristal amarelo-claro, olhos de "sol"
  const b = Math.sin(t * 1.8 + (a.fase || 0)) * 3, gira = t * 0.35;
  ctx.translate(0, b - 6);
  // 8 pontas compridas de cristal (giram devagar)
  ctx.save(); ctx.rotate(gira);
  for (let i = 0; i < 8; i++) {
    const an = i / 8 * Math.PI * 2 + (i % 2 ? 0.08 : 0), c = Math.cos(an), s2 = Math.sin(an), px = -s2, py = c;
    const comp = i % 2 ? 31 : 35, larg = 5.5;
    const P = (d, l) => [c * d + px * l, s2 * d + py * l];
    traco([P(13, -larg), P(comp * 0.62, -larg - 1.5), P(comp, -1), P(comp * 0.9, 2.5), P(13, larg)], { fill: '#f2d890', larg: 1.4, cor: '#3a2a1a' });
    risco(...P(15, 0), ...P(comp * 0.8, 0.5), { larg: 0.7, cor: '#c8a860' });
  }
  ctx.restore();
  // corpo: bola de pedra laranja-marrom
  traco(oval(0, 0, 17, 17, 18), { fill: '#c8743a', larg: 2 });
  ctx.save(); ctx.globalAlpha = 0.35; traco(oval(-5, -6, 8, 6, 10), { fill: '#e8985a', semLinha: true }); ctx.restore();
  // lasquinhas amarelas grudadas na pedra
  for (const [x, y] of [[-12, -6], [-6, 9], [2, 13], [10, -12], [-2, -14], [12, 8]]) traco([[x - 2, y - 1], [x, y - 3], [x + 2.5, y], [x, y + 2]], { fill: '#f2d890', larg: 0.8 });
  // olhos de sol: círculo amarelo, faixa preta com o miolo vermelho, risquinhos em volta
  for (const [x, y, r] of [[-7, -1, 4.2], [6, -1, 5]]) {
    for (let k = 0; k < 8; k++) { const an = k / 8 * Math.PI * 2; risco(x + Math.cos(an) * (r + 0.8), y + Math.sin(an) * (r + 0.8), x + Math.cos(an) * (r + 3), y + Math.sin(an) * (r + 3), { larg: 1.1, cor: '#1b1b1b' }); }
    traco(oval(x, y, r, r, 14), { fill: '#f6e8a0', larg: 1.3 });
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x - r, y - 1.1, r * 2, 2.2);
    ctx.fillStyle = '#e3364a'; ctx.fillRect(x - r * 0.35, y - 0.8, r * 0.7, 1.6);
  }
}
function desLunatone(t, a) {
  const b = Math.sin(t * 1.6 + (a.fase || 0)) * 3;
  ctx.translate(0, b - 4);
  const pts = []; for (let i = 0; i <= 20; i++) { const an = -Math.PI / 2 + i / 20 * Math.PI * 1.4; pts.push([Math.cos(an) * 20, Math.sin(an) * 22]); }
  for (let i = 20; i >= 0; i--) { const an = -Math.PI / 2 + i / 20 * Math.PI * 1.4; pts.push([Math.cos(an) * 12 + 9, Math.sin(an) * 15 + 2]); }
  traco(pts, { fill: '#f2e6a0', larg: 1.8 });
  for (const [x, y, r] of [[-10, -6, 2.5], [-8, 10, 2]]) traco(oval(x, y, r, r, 8), { fill: '#d8c878', larg: 0.8 });
  traco(oval(-4, -2, 2.4, 3, 8), { fill: '#e3364a', larg: 1 });
  risco(-10, -2, -6, -6, { larg: 1 });
}
function desRayquaza(t, a) {
  const VERDE = '#2e9a4a', ESC = '#1a5a2a', AM = '#f8d030';
  // corpo de serpente em "S" ondulando
  const P = [];
  for (let i = 0; i <= 30; i++) {
    const s = i / 30;
    P.push([-62 + s * 96, 30 - s * 36 + Math.sin(s * 7 + t * 2.2) * 12 * (1 - s * 0.4)]);
  }
  P.push([40, -14], [46, -26]);
  const grossura = i => 5 + Math.sin(Math.min(1, i / P.length) * Math.PI) * 6;
  // barbatanas
  for (let i = 4; i < P.length - 4; i += 5) { const [x, y] = P[i]; traco([[x - 4, y - 4], [x - 2, y - 18 - (i % 2) * 4], [x + 6, y - 4]], { fill: VERDE, larg: 1.3 }); }
  // contorno e corpo
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < P.length - 1; i++) {
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = grossura(i) * 2 + 3;
    ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[i + 1][0], P[i + 1][1]); ctx.stroke();
  }
  for (let i = 0; i < P.length - 1; i++) {
    ctx.strokeStyle = VERDE; ctx.lineWidth = grossura(i) * 2;
    ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[i + 1][0], P[i + 1][1]); ctx.stroke();
  }
  // anéis amarelos com pretinho
  for (let i = 3; i < P.length - 3; i += 4) { const [x, y] = P[i]; traco(oval(x, y, 3.5, 2.2, 8), { fill: AM, larg: 1 }); risco(x - 5, y + 4, x + 5, y + 4, { larg: 1, cor: ESC }); }
  // rabo (ponta em leque)
  traco([[-62, 30], [-76, 22], [-70, 32], [-78, 42], [-60, 36]], { fill: VERDE, larg: 1.6 });
  // cabeça
  ctx.save(); ctx.translate(48, -32);
  for (const s of [-1, 1]) traco([[-6, -4 + s * 2], [-34, -12 + s * 8], [-30, -4 + s * 4], [-4, 2]], { fill: VERDE, larg: 1.6 });   // os "chifres" compridos pra trás
  traco(oval(0, 0, 13, 9, 14), { fill: VERDE });
  traco([[6, -4], [22, -2], [24, 4], [8, 7]], { fill: VERDE, larg: 1.8 });            // focinho
  risco(8, 3, 22, 2, { larg: 1.6, cor: AM });                                          // linha amarela da boca
  risco(-4, -6, 8, -7, { larg: 1.6, cor: AM });
  traco(oval(6, -3, 3.4, 2.4, 10), { fill: AM, larg: 1.1 }); bolinha(7, -3, 1.2, '#1b1b1b', { semLinha: true });
  ctx.restore();
}
Object.assign(DES, { minior: desMinior, solrock: desSolrock, lunatone: desLunatone, rayquaza: desRayquaza });
Object.assign(PES, { minior: 30, solrock: 34, lunatone: 34, rayquaza: 46 });
Object.assign(NOMES, { minior: 'MINIOR', solrock: 'SOLROCK', lunatone: 'LUNATONE', rayquaza: 'RAYQUAZA' });
Object.assign(FORCA, {
  minior: { hp: 16, atk: 7, xp: 170, def: 1 },
  solrock: { hp: 19, atk: 7, xp: 185 },
  lunatone: { hp: 19, atk: 7, xp: 185, trava: { chance: 0.25, txt: 'DORMIU 💤' } },
  rayquaza: { hp: 105, atk: 9, xp: 1800, pagina: 8, chama: ['minior', 'minior'],
    rasga: { dano: 3 },
    clima: { nome: 'METEORO DO DRAGÃO', dano: 6, som: 500, cor: 'rgba(60,180,90,0.4)', risco: 'rgba(255,230,120,0.9)' } },
});

// ---------------- itens ----------------
Object.assign(ITENS, { protetor: { nome: 'PROTETOR SOLAR', diz: 'protege dos RAIOS UV da camada de ozônio', chave: true } });
ORDEM_ITENS.push('protetor');
const _desItemP8 = desItem;
desItem = function (id, x, y, s = 1) {
  if (id === 'protetor') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 82;
    traco(retPts(-6, -8, 12, 18, 6), { fill: '#f8d030', larg: 1.3 }); traco(retPts(-3, -12, 6, 5, 4), { fill: '#e3364a', larg: 1.1 });
    escreve('☀', 0, 2, 8, { cor: '#e36a1a' });
    ctx.restore(); return;
  }
  _desItemP8(id, x, y, s);
};

// ---------------- decoração ----------------
DECOR.satelite = (x, y, s) => {
  const b = Math.sin(tempo * 1.2 + x) * 6;
  ctx.save(); ctx.translate(x, y - 180 * s + b); ctx.rotate(Math.sin(tempo * 0.5) * 0.15);
  for (const d of [-1, 1]) { traco(retPts(d > 0 ? 14 : -54, -10, 40, 20, 10), { fill: '#3a5ab0', larg: 1.6 }); for (let i = 1; i < 4; i++) risco(d > 0 ? 14 + i * 10 : -54 + i * 10, -10, d > 0 ? 14 + i * 10 : -54 + i * 10, 10, { larg: 0.8, cor: '#a0b8f0' }); }
  traco(retPts(-14, -14, 28, 28, 10), { fill: '#d8d8d8', larg: 1.8 });
  risco(0, -14, 0, -26, { larg: 1.4 }); bolinha(0, -28, 3, '#e3364a');
  ctx.restore();
};
DECOR.meteoro = (x, y, s) => {
  const k = (tempo * 0.25 + x * 0.001) % 1;
  const mx = x + 200 - k * 400, my = y - 300 + k * 200;
  ctx.globalAlpha = Math.sin(k * Math.PI);
  risco(mx, my, mx + 60, my - 30, { larg: 3, cor: '#ffe0a0' });
  traco(oval(mx, my, 6, 6, 8), { fill: '#f8a040', larg: 1 });
  ctx.globalAlpha = 1;
};

DESENHO_COISA.nuvemquente = (x, y) => {
  DECOR.nuvem(x, y, 0.9, '#fff2f6');
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 3; i++) { const k = (tempo * 0.6 + i / 3) % 1; risco(x - 20 + i * 20, y - 40 - k * 40, x - 16 + i * 20 + Math.sin(tempo * 3 + i) * 5, y - 52 - k * 40, { larg: 2, cor: '#f0a0b0' }); }
  ctx.globalAlpha = 1;
};

// a camada de ozônio (faixa brilhante no céu) + raios UV
const _desenharClimaP8 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.ozonio) {
    ctx.save();
    for (let c = 0; c < 3; c++) {
      ctx.beginPath(); ctx.moveTo(0, 0);
      for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 60 + c * 26 + Math.sin(x * 0.01 + tempo * (0.6 + c * 0.3) - cam * 0.002) * 16);
      ctx.lineTo(W, 0); ctx.closePath();
      ctx.fillStyle = ['rgba(120,200,255,0.18)', 'rgba(160,120,255,0.14)', 'rgba(120,255,220,0.1)'][c]; ctx.fill();
    }
    ctx.restore();
  }
  if (A.uv) {
    const forte = !tem('protetor');
    ctx.fillStyle = forte ? 'rgba(170,60,255,0.32)' : 'rgba(170,60,255,0.1)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = forte ? 0.5 : 0.2;
    for (let i = 0; i < 7; i++) {
      const lx = ((i * 170 - cam * 0.3 + tempo * 40) % (W + 200) + W + 200) % (W + 200) - 100, br = 0.5 + Math.sin(tempo * 5 + i) * 0.5;
      ctx.fillStyle = `rgba(220,160,255,${0.25 * br})`;
      ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + 20, 0); ctx.lineTo(lx + 90, H); ctx.lineTo(lx + 50, H); ctx.fill();
    }
    ctx.restore();
    if (forte) escreve('☢ RAIOS UV! ☢', W / 2, 150, 28, { cor: '#9a2ad0', contorno: '#fff' });
    else desItem('protetor', W - 40, 120, 1.8);
  }
  _desenharClimaP8(cam);
};

Object.assign(AREAS, {
  estratosfera: {
    nome: 'ESTRATOSFERA', pagina: 8, largura: 1900, papel: 'pautado', ceu: '#a8c8f0', linha: '#8ab0e0', morro: ['#ffffff', '#e6f0ff'], chao: '#f4f8ff', risca: '#c0d4f0',
    vento: 200, ozonio: true,
    saidas: { esq: { area: 'cratera', x: 1700 }, dir: { area: 'ozonio', x: 60 } },
    decor: [['placa', 110, 25, 'ESTRATOSFERA'], ['nuvem', 330, 6], ['satelite', 600, 0], ['nuvem', 900, 125], ['meteoro', 1200, 0], ['nuvem', 1500, 4], ['placa', 1840, 25, 'OZÔNIO ↑']],
    vagantes: [[600, 70, 1, 'minior'], [1000, 110, 2, 'minior'], [1450, 40, 2, 'solrock']],
  },
  ozonio: {
    nome: 'CAMADA DE OZÔNIO', pagina: 8, largura: 2100, papel: 'grade', ceu: '#7a9ae0', linha: '#6a88d0', morro: ['#c8d8ff', '#b0c4f8'], chao: '#e8eeff', risca: '#b8c4ec',
    ozonio: true, uv: true,
    bloqueio: { item: 'protetor', x: 1000, falas: ['AAAI! Os RAIOS UV estão queimando! ☀️', 'Daqui pra frente a camada é FINA... Sem PROTETOR SOLAR não dá!', '(O LUNATONE aqui atrás tem um.)'] },
    saidas: { esq: { area: 'estratosfera', x: 1840 }, dir: { area: 'buraco', x: 60 } },
    decor: [['placa', 110, 25, 'CAMADA DE OZÔNIO'], ['nuvem', 300, 120], ['satelite', 700, 0], ['meteoro', 950, 0], ['nuvem', 1300, 6], ['satelite', 1700, 0], ['placa', 2040, 25, 'BURACO →']],
    vagantes: [[500, 60, 2, 'solrock'], [1300, 100, 2, 'lunatone'], [1700, 40, 3, 'minior']],
  },
  buraco: {
    nome: 'BURACO NA CAMADA', pagina: 8, largura: 1900, papel: 'pardo', ceu: '#1a1a48', linha: '#2a2a60', morro: ['#3a3a78', '#2a2a60'], chao: '#d8dcf0', risca: '#a0a8d0',
    ozonio: true, noite: true,
    saidas: { esq: { area: 'ozonio', x: 2040 } },
    trava: { flag: 'rayquaza', x: 1560 }, proxima: { flag: 'rayquaza', x: 1800, area: 'pouso', txt: 'PÁGINA 9: PLANETA DEOXYS' },
    decor: [['placa', 110, 25, 'BURACO NA CAMADA'], ['meteoro', 400, 0], ['satelite', 700, 0], ['meteoro', 1000, 0], ['nuvem', 1250, 125, '#c8d0f0'], ['meteoro', 1700, 0]],
    vagantes: [[550, 70, 3, 'minior'], [950, 110, 2, 'lunatone'], [1250, 40, 2, 'solrock']],
  },
});

NPCS.push(
  { id: 'minior_guia', area: 'estratosfera', esp: 'minior', x: 260, z: 110,
    falas: () => ['Vrrrr! Eu caí do espaço! Você tá MUITO alto!', 'Lá em cima fica a CAMADA DE OZÔNIO. Ela protege a Terra do sol.', 'Mas tem um BURACO nela... e quem mora lá é o RAYQUAZA!'] },
  { id: 'meowth_ozonio', area: 'estratosfera', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Como é que eu subi até aqui?! Nem eu sei!', 'Compra logo que eu tô com medo de altura!'] },
  { id: 'solrocks', area: 'ozonio', esp: 'solrock', x: 650, z: 40,
    desafio: { time: ['solrock', 'solrock'], fala: ['Somos os SOLROCK! A gente esquenta tudo!', 'O LUNATONE não deixa ninguém usar o protetor dele... Batalha?'], depois: ['Tá bom... a gente esfria um pouco.'] } },
  { id: 'lunatone_protetor', area: 'ozonio', esp: 'lunatone', x: 820, z: 100, tam: 1.2,
    falas: () => G.flags.protetor ? ['Com o PROTETOR SOLAR você aguenta os RAIOS UV. 🌙', 'Cuidado: o RAYQUAZA é tão forte que RASGA O PAPEL do mundo.']
      : G.flags.solrocks ? ['Os SOLROCK pararam de me queimar! Obrigado!', 'Toma meu PROTETOR SOLAR! ☀️🧴', 'Com ele dá pra atravessar a parte FINA da camada!']
      : ['Os SOLROCK ficam me esquentando o dia inteiro...', 'Se você vencer eles, eu te dou um PROTETOR SOLAR.'],
    fim: () => { if (G.flags.solrocks && !G.flags.protetor) { G.flags.protetor = true; dar('protetor'); som(900, 1600, 0.25, 'triangle', 0.07); salvar(); } } },
  { id: 'miniors', area: 'buraco', esp: 'minior', x: 1400, z: 40,
    desafio: { time: ['minior', 'minior', 'minior'], fala: ['Vrrrr! Chuva de MINIOR!', 'Ninguém chega no RAYQUAZA! Batalha?'], depois: ['Vrrr... vamos voltar pro espaço.'] } },
  { id: 'rayquaza', area: 'buraco', esp: 'rayquaza', x: 1680, z: 60, chefe: 8, tam: 1.6,
    falas: () => G.flags.rayquaza ? ['...', '(O RAYQUAZA voa em círculos em volta do buraco.)', '(Ele aponta lá pra cima, pras estrelas. Parece que quer te mostrar alguma coisa.)']
      : ['KRAAAAAAAAAAH!!', '(Um dragão verde gigante sai do buraco na camada de ozônio!)', 'QUEM SUBIU ATÉ O MEU CÉU?!'],
    escolha: () => G.flags.rayquaza ? null : { pergunta: 'Desafiar o RAYQUAZA?',
      sim: n => abrirDialogo(n, ['ENTÃO VOU RASGAR ESSE PAPEL EM PEDACINHOS! 📄💥'], { fim: () => comecarBatalha(n, ['rayquaza']) }),
      nao: n => abrirDialogo(n, ['KRAAAH... (Ele volta pro buraco.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'nuvemquente', area: 'estratosfera', x: 1100, z: 125, txt: 'Uma nuvem quentinha. Você deitou nela. PV e PE cheios! ☁️' },
  { tipo: 'presente', id: 'po1', area: 'estratosfera', x: 1750, z: 130, item: 'melouro', n: 2 },
  { tipo: 'presente', id: 'po2', area: 'ozonio', x: 1500, z: 125, item: 'lum', n: 2 },
  { tipo: 'cura', desenho: 'nuvemquente', area: 'buraco', x: 1300, z: 125, txt: 'Mais uma nuvem quentinha! PV e PE cheios! ☁️' },
  { tipo: 'presente', id: 'po3', area: 'buraco', x: 750, z: 20, item: 'superbomba', n: 2 },
);
RESPAWN[8] = { area: 'estratosfera', x: 1000, quem: { esp: 'minior' }, falas: ['Vrrrr! Você caiu lá do buraco! Eu te segurei.', 'Descansa na nuvem quentinha e tenta de novo!'] };
FIM_TEXTO[8] = ['Você venceu o RAYQUAZA, o dragão do céu!', 'Ele te levou nas costas pro espaço... a PÁGINA 9 é o PLANETA DEOXYS! 🪐'];
