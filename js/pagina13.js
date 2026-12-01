// POKÉMON PAPER — PÁGINA 13: TORRE DO TEMPO
// RUÍNAS DO RELÓGIO → ESCADARIA DAS ENGRENAGENS → TOPO DA TORRE DO TEMPO
// Chefe DIALGA: o TEMPO VOLTA (desfaz o dano que você deu, a tela rebobina) e o TEMPO PARA (você perde a vez).

function desBaltoy(t, a) {
  const gira = Math.sin(t * 3 + (a.fase || 0)) * 0.3;
  ctx.translate(0, -10); ctx.rotate(gira * 0.3);
  traco([[-14, 4], [0, -2], [14, 4], [0, 14]], { fill: '#c8a070', larg: 1.4 });
  traco(oval(0, -4, 7, 9, 12), { fill: '#d8b080', larg: 1.4 });
  traco([[0, 14], [-4, 22], [4, 22]], { fill: '#c8a070', larg: 1.2 });
  traco(oval(0, -14, 5, 5, 10), { fill: '#d8b080', larg: 1.2 });
  for (const s of [-1, 1]) bolinha(s * 2.5, -4, 1.6, '#e3364a');
  for (const x of [-4, 0, 4]) bolinha(x, 2, 1, '#1b1b1b', { semLinha: true });
}
function desNatu(t, a) {
  traco(oval(0, 6, 12, 12, 14), { fill: '#5ab04a' });
  traco([[-8, -4], [0, -12], [8, -4]], { fill: '#e3364a', larg: 1 });
  traco([[-4, -6], [0, -10], [4, -6]], { fill: '#f8d030', larg: 0.8 });
  traco([[8, 4], [16, 7], [8, 9]], { fill: '#f8d030', larg: 1 });
  olho(3, 2, 2, 2.6);
  for (const s of [-1, 1]) traco(retPts(s * 4 - 1.5, 16, 3, 4, 4), { fill: '#e3a030', larg: 0.8 });
}
function desBronzor(t, a) {
  const gira = t * 1.5 + (a.fase || 0);
  ctx.translate(0, Math.sin(t * 2) * 3 - 16);
  traco(oval(0, 0, 16, 16, 18), { fill: '#3a8a8a', larg: 1.8 });
  traco(oval(0, 0, 9, 9, 14), { fill: '#2a6a6a', larg: 1.2 });
  for (let i = 0; i < 6; i++) { const an = gira + i / 6 * Math.PI * 2; traco(oval(Math.cos(an) * 12.5, Math.sin(an) * 12.5, 1.8, 1.8, 6), { fill: '#5ac0c0', larg: 0.6 }); }
  for (const s of [-1, 1]) traco(oval(s * 4, -2, 2.2, 2.2, 8), { fill: '#f8d030', larg: 0.8 });
}
function desDialga(t, a) {
  const b = Math.sin(t * 1.6) * 1.5, AZ = '#4a6ab0', CL = '#8ab0e0', AÇO = '#a8b8c8';
  // pernas
  for (const [x, y] of [[-24, 30], [-8, 34], [14, 34], [28, 30]]) { traco(retPts(x - 6, y - 14, 12, 26, 10), { fill: AZ, larg: 1.6 }); for (const k of [-1, 1]) traco([[x + k * 3, y + 12], [x + k * 5, y + 16], [x + k * 1, y + 12]], { fill: '#fff', larg: 0.7 }); }
  // rabo
  traco([[-30, 8], [-54, 0], [-58, 10], [-34, 18]], { fill: AZ, larg: 1.6 });
  // corpo
  traco(oval(0, 10, 34, 20, 18), { fill: AZ });
  traco([[-20, -6], [-30, -26], [-6, -10]], { fill: AÇO, larg: 1.4 });   // barbatanas das costas
  traco([[-10, -8], [-14, -30], [4, -10]], { fill: AÇO, larg: 1.4 });
  // peito: o DIAMANTE
  traco(oval(14, 6, 14, 14, 14), { fill: AÇO, larg: 1.6 });
  const br = 0.6 + Math.sin(t * 4) * 0.4;
  traco([[14, -2], [21, 6], [14, 14], [7, 6]], { fill: `rgba(120,200,255,${0.7 + br * 0.3})`, larg: 1.3 });
  ctx.save(); ctx.globalAlpha = 0.35 * br; ctx.fillStyle = '#a0e0ff'; ctx.beginPath(); ctx.arc(14, 6, 18, 0, 7); ctx.fill(); ctx.restore();
  // pescoço e cabeça
  ctx.translate(0, b);
  traco([[18, -6], [30, -24], [40, -22], [30, 0]], { fill: AZ, larg: 1.6 });
  traco(oval(40, -30, 11, 9, 12), { fill: AZ });
  traco([[34, -38], [44, -54], [50, -36]], { fill: AÇO, larg: 1.4 });   // a "coroa"
  traco([[46, -28], [58, -26], [48, -22]], { fill: AÇO, larg: 1.2 });
  risco(32, -26, 48, -30, { larg: 2, cor: CL });
  traco(oval(42, -32, 2.4, 2.4, 8), { fill: '#e3364a', larg: 0.8 });
}
Object.assign(DES, { baltoy: desBaltoy, natu: desNatu, bronzor: desBronzor, dialga: desDialga });
Object.assign(PES, { baltoy: 32, natu: 20, bronzor: 34, dialga: 48 });
Object.assign(NOMES, { baltoy: 'BALTOY', natu: 'NATU', bronzor: 'BRONZOR', dialga: 'DIALGA' });
Object.assign(FORCA, {
  baltoy: { hp: 29, atk: 12, xp: 300, def: 1 },
  natu: { hp: 28, atk: 12, xp: 295, trava: { chance: 0.25, txt: 'FICOU CONFUSO 💫' } },
  bronzor: { hp: 31, atk: 12, xp: 310, def: 2 },
  dialga: { hp: 160, atk: 14, xp: 3300, pagina: 13, chama: ['bronzor', 'baltoy'], tempo: true },
});

TURNO_CHEFE.tempo = function* (a, e) {
  a.hist = a.hist || [];
  a.hist.push(a.hp);
  if (a.turno % 3 === 2 && a.hist.length >= 3) {   // TEMPO VOLTA
    const volta = a.hist[a.hist.length - 3];
    bat.rebobina = 2;
    msg('RUGIDO DO TEMPO! O TEMPO VOLTOU! ⏪', 2); som(1200, 200, 1.6, 'sawtooth', 0.05); rabiscoSom(1.5, 900, 0.15);
    yield* espera(1.4);
    if (volta > a.hp) { const c = volta - a.hp; a.hp = volta; numero(a.x, a.y - 120, '+' + c, '#3a6ad8'); bat.nums.push({ x: a.x, y: a.y - 170, n: 'O DANO SUMIU!', cor: '#3a6ad8', t: 1.3 }); }
    yield* espera(1);
    return 'fim';
  }
  if (a.turno % 3 === 0) {   // TEMPO PARA
    bat.parou = 1.6;
    msg('O DIALGA PAROU O TEMPO! ⏳', 1.6); som(800, 800, 0.8, 'sine', 0.05);
    yield* espera(1.2);
    bat.congelado = 'PAROU NO TEMPO ⏳';
  }
};
EFEITOS_DESENHO.push(b => {
  if (b.rebobina > 0) {
    b.rebobina -= DT;
    ctx.save();
    ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(160,120,60,${Math.min(0.8, b.rebobina)})`; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 6; i++) { const y = (i * 97 + tempo * 600) % H; ctx.fillRect(0, y, W, 4 + (i % 3) * 3); }
    const cx = W / 2, cy = H / 2 - 40;
    traco(oval(cx, cy, 70, 70, 24), { fill: 'rgba(250,240,210,0.6)', larg: 3 });
    for (const [l, v] of [[50, -6], [34, -0.5]]) risco(cx, cy, cx + Math.cos(tempo * v) * l, cy + Math.sin(tempo * v) * l, { larg: 3 });
    escreve('◀◀', cx, cy + 100, 48, { cor: '#3a2a10', contorno: '#fff' });
    ctx.restore();
  }
  if (b.parou > 0 || (b.congelado && String(b.congelado).includes('TEMPO'))) {
    b.parou = Math.max(0, (b.parou || 0) - DT);
    ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,0.85)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.fillStyle = 'rgba(80,120,200,0.12)'; ctx.fillRect(0, 0, W, H);
    escreve('⏳ TEMPO PARADO ⏳', W / 2, 24, 22, { cor: '#3a5ab0', contorno: '#fff' });
  }
});

// decoração
DECOR.engrenagem = (x, y, s, r) => {
  const R = r || 50, cy = y - 120 - R, gira = tempo * (x % 200 > 100 ? 0.5 : -0.5);
  const pts = []; for (let i = 0; i < 24; i++) { const an = gira + i / 24 * Math.PI * 2, rr = i % 2 ? R : R + 10; pts.push([x + Math.cos(an) * rr, cy + Math.sin(an) * rr]); }
  traco(pts, { fill: '#c8a060', larg: 2 });
  traco(oval(x, cy, R * 0.4, R * 0.4, 12), { fill: '#a88040', larg: 1.6 });
};
DECOR.relogio = (x, y, s) => {
  traco(retPts(x - 40, y - 240, 80, 240, 12), { fill: '#d8c8a8', larg: 2 });
  traco(oval(x, y - 190, 32, 32, 20), { fill: '#fffaf0', larg: 2 });
  risco(x, y - 190, x + Math.cos(tempo * 0.5) * 24, y - 190 + Math.sin(tempo * 0.5) * 24, { larg: 2 });
  risco(x, y - 190, x + Math.cos(tempo * 0.05) * 16, y - 190 + Math.sin(tempo * 0.05) * 16, { larg: 3 });
  for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; bolinha(x + Math.cos(an) * 27, y - 190 + Math.sin(an) * 27, 1.2, '#2b2b2b'); }
};
DECOR.coluna = (x, y, s) => {
  traco(retPts(x - 18, y - 200, 36, 200, 10), { fill: '#e0d8c8', larg: 2 });
  for (let i = 1; i < 4; i++) risco(x - 18 + i * 9, y - 196, x - 18 + i * 9, y - 4, { larg: 0.8, cor: '#b0a898' });
  traco(retPts(x - 26, y - 214, 52, 16, 8), { fill: '#d0c8b8', larg: 1.8 });
};
DESENHO_COISA.ampulheta = (x, y) => {
  traco([[x - 18, y - 60], [x + 18, y - 60], [x + 2, y - 32], [x + 18, y - 4], [x - 18, y - 4], [x - 2, y - 32]], { fill: 'rgba(200,230,255,0.6)', larg: 2 });
  const k = (tempo * 0.2) % 1;
  traco([[x - 14 * (1 - k), y - 56 + k * 20], [x + 14 * (1 - k), y - 56 + k * 20], [x, y - 34]], { fill: '#e8c878', semLinha: true });
  traco([[x - 14 * k, y - 4 - k * 18], [x + 14 * k, y - 4 - k * 18], [x + 16, y - 6], [x - 16, y - 6]], { fill: '#e8c878', semLinha: true });
  risco(x, y - 34, x, y - 6, { larg: 1, cor: '#e8c878' });
};

Object.assign(AREAS, {
  torretempo: {
    nome: 'RUÍNAS DO RELÓGIO', pagina: 13, largura: 1900, papel: 'pautado', ceu: '#e8dcc0', linha: '#d0c0a0', morro: ['#c8b890', '#b0a078'], chao: '#e0d4b8', risca: '#b8a888',
    saidas: { esq: { area: 'coracao', x: 1700 }, dir: { area: 'engrenagens', x: 60 } },
    decor: [['placa', 110, 25, 'TORRE DO TEMPO'], ['coluna', 330, 4], ['relogio', 600, 2], ['coluna', 900, 125], ['engrenagem', 1200, 0, 60], ['coluna', 1550, 6], ['placa', 1840, 25, 'ENGRENAGENS →']],
    vagantes: [[600, 80, 1, 'baltoy'], [1000, 40, 2, 'natu'], [1450, 110, 2, 'bronzor']],
  },
  engrenagens: {
    nome: 'ESCADARIA DAS ENGRENAGENS', pagina: 13, largura: 2100, papel: 'grade', ceu: '#d8c8a0', linha: '#c0b088', morro: ['#a89068', '#907850'], chao: '#d0c0a0', risca: '#a89878',
    saidas: { esq: { area: 'torretempo', x: 1840 }, dir: { area: 'topotempo', x: 60 } },
    decor: [['placa', 110, 25, 'ENGRENAGENS'], ['engrenagem', 350, 0, 50], ['engrenagem', 470, 0, 34], ['relogio', 800, 2], ['engrenagem', 1150, 0, 70], ['engrenagem', 1500, 0, 40], ['coluna', 1800, 6], ['placa', 2040, 25, 'TOPO ↑']],
    vagantes: [[500, 60, 2, 'bronzor'], [900, 100, 2, 'baltoy'], [1300, 40, 3, 'natu'], [1750, 110, 2, 'bronzor']],
  },
  topotempo: {
    nome: 'TOPO DA TORRE DO TEMPO', pagina: 13, largura: 1900, papel: 'pardo', ceu: '#3a4a7a', linha: '#4a5a8a', morro: ['#5a6a9a', '#4a5a88'], chao: '#c8c0b0', risca: '#a09888',
    saidas: { esq: { area: 'engrenagens', x: 2040 } },
    trava: { flag: 'dialga', x: 1560 }, proxima: { flag: 'dialga', x: 1800, area: 'ultra1', txt: 'PÁGINA 14: ULTRA ESPAÇO' },
    decor: [['placa', 110, 25, 'TOPO DA TORRE'], ['coluna', 400, 4], ['engrenagem', 700, 0, 60], ['coluna', 1000, 6], ['relogio', 1300, 2], ['coluna', 1820, 5]],
    vagantes: [[550, 70, 3, 'natu'], [950, 110, 2, 'bronzor'], [1250, 40, 2, 'baltoy']],
  },
});
NPCS.push(
  { id: 'natu_guia', area: 'torretempo', esp: 'natu', x: 260, z: 110,
    falas: () => ['...', '(O NATU fica olhando parado. Ele vê o passado e o futuro.)', 'O DIALGA manda no TEMPO. Ele faz o tempo VOLTAR e desfaz o dano que você deu!', 'Bate forte e rápido... antes do rugido dele!'] },
  { id: 'meowth_tempo', area: 'torretempo', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Eu sou o MEOWTH de amanhã. Ou de ontem? Sei lá!', 'O preço é o mesmo em qualquer época!'] },
  { id: 'bronzors', area: 'engrenagens', esp: 'bronzor', x: 1050, z: 50,
    desafio: { time: ['bronzor', 'bronzor', 'baltoy'], fala: ['DOOONG! A gente é o sino do tempo!', 'Batalha?'], depois: ['Dooong... pode passar.'] } },
  { id: 'baltoys', area: 'topotempo', esp: 'baltoy', x: 1430, z: 40,
    desafio: { time: ['baltoy', 'natu', 'bronzor'], fala: ['A gente gira o tempo todo! Ninguém chega no DIALGA!'], depois: ['Tonto... vai lá.'] } },
  { id: 'dialga', area: 'topotempo', esp: 'dialga', x: 1680, z: 60, chefe: 13, tam: 1.5,
    falas: () => G.flags.dialga ? ['...', '(O DIALGA olha o relógio e o tempo anda normal de novo.)', '(Tic, tac, tic, tac.)']
      : ['GYAAAAAAOOOOHHH!!', '(O diamante do peito brilha. Os relógios todos param.)', 'EU SOU O DONO DO TEMPO. POSSO DESFAZER TUDO QUE VOCÊ FIZER!'],
    escolha: () => G.flags.dialga ? null : { pergunta: 'Desafiar o DIALGA?',
      sim: n => abrirDialogo(n, ['ENTÃO VAMOS VER... QUANTAS VEZES EU VOLTO O TEMPO! ⏪'], { fim: () => comecarBatalha(n, ['dialga']) }),
      nao: n => abrirDialogo(n, ['...(Os relógios voltam a andar.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'ampulheta', area: 'torretempo', x: 1100, z: 125, txt: 'Você virou a ampulheta e voltou no tempo de quando tava descansado! PV e PE cheios! ⌛' },
  { tipo: 'presente', id: 'pt1', area: 'torretempo', x: 1750, z: 130, item: 'lum', n: 3 },
  { tipo: 'presente', id: 'pt2', area: 'engrenagens', x: 1600, z: 125, item: 'superbomba', n: 3 },
  { tipo: 'cura', desenho: 'ampulheta', area: 'topotempo', x: 1300, z: 125, txt: 'Outra ampulheta! PV e PE cheios! ⌛' },
  { tipo: 'presente', id: 'pt3', area: 'topotempo', x: 750, z: 20, item: 'lapis', n: 3 },
);
RESPAWN[13] = { area: 'torretempo', x: 1000, quem: { esp: 'natu' }, falas: ['...', '(O NATU viu que você ia cair e te trouxe de volta antes.)', 'A ampulheta cura você. Tenta de novo!'] };
FIM_TEXTO[13] = ['Você venceu o DIALGA, o dono do tempo!', 'Uma fenda de luz abriu no céu... a PÁGINA 14 é o ULTRA ESPAÇO! 🌌'];
