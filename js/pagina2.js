// POKÉMON PAPER — PÁGINA 2: DESERTO DOS TRAPINCH
// OÁSIS DOS TRAPINCH → DUNAS DA TEMPESTADE (precisa dos ÓCULOS DE AREIA) → VALE DO ESPANTALHO (de noite, chefe CACTURNE)
// Buracos de areia puxam você pra batalha com TRAPINCH. De noite tem CACNEA de montão andando por aí.

Object.assign(DES, {
  meowth: desMeowth, trapinch: desTrapinch, sandshrew: desSandshrew, cacnea: desCacnea, cacturne: desCacturne, eiscue: desEiscue,
  sandshrew_alola: (t, a) => desSandshrew(t, { ...a, alola: true }),
});
Object.assign(PES, { cacturne: 46, eiscue: 21, trapinch: 18, cacnea: 18 });
Object.assign(NOMES, { meowth: 'MEOWTH', trapinch: 'TRAPINCH', sandshrew: 'SANDSHREW', cacnea: 'CACNEA', cacturne: 'CACTURNE',
  sandshrew_alola: 'SANDSHREW DE ALOLA', eiscue: 'EISCUE' });
Object.assign(FORCA, {
  trapinch: { hp: 5, atk: 2, xp: 40 },
  sandshrew: { hp: 7, atk: 2, def: 1, xp: 55 },
  cacnea: { hp: 5, atk: 2, xp: 35, espinhos: true },
  sandshrew_alola: { hp: 8, atk: 2, def: 1, xp: 70, trava: { chance: 0.35, txt: 'CONGELOU 🧊' } },
  cacturne: { hp: 32, atk: 4, xp: 350, pagina: 2, espinhos: true, chama: ['cacnea', 'cacnea'],
    clima: { nome: 'TEMPESTADE DE AREIA', dano: 2, cor: 'rgba(220,180,100,0.45)', risco: 'rgba(150,110,40,0.7)' } },
});

Object.assign(AREAS, {
  oasis: {
    nome: 'OÁSIS DOS TRAPINCH', pagina: 2, largura: 1600, papel: 'pautado', ceu: '#fbefd0', linha: '#e8c890', morro: ['#f2d79a', '#e8c070'], chao: '#f6e0a8', risca: '#d8b060',
    saidas: { esq: { area: 'floresta', x: 1800 }, dir: { area: 'dunas', x: 60 } },
    decor: [['placa', 110, 25, 'OÁSIS DOS TRAPINCH'], ['palmeira', 300, 6], ['tenda', 520, 4, '#e86a6a'], ['palmeira', 720, 2], ['cacto', 230, 128],
            ['palmeira', 1030, 8], ['tenda', 1180, 4, '#6a9ae8'], ['cacto', 1380, 10], ['placa', 1530, 25, 'DUNAS →']],
    buracos: [{ id: 'b_oculos', x: 1330, z: 105, time: ['trapinch'], premio: 'oculos', umaVez: true }],
  },
  dunas: {
    nome: 'DUNAS DA TEMPESTADE', pagina: 2, largura: 2200, papel: 'pardo', ceu: '#e8c890', linha: '#c8a060', morro: ['#e8c070', '#d8a858'], chao: '#ecd08a', risca: '#c8a050',
    tempestade: true, bloqueio: { item: 'oculos', x: 380, falas: ['A AREIA ENTRA NO OLHO! Não dá pra ver nada! 😣', 'Sem ÓCULOS DE AREIA não dá pra atravessar a tempestade...', '(Fala com o SANDSHREW lá no OÁSIS.)'] },
    saidas: { esq: { area: 'oasis', x: 1540 }, dir: { area: 'vale', x: 60 } },
    decor: [['placa', 110, 25, 'DUNAS DA TEMPESTADE'], ['cacto', 420, 8], ['pedra', 760, 125], ['cacto', 980, 4], ['osso', 1250, 120], ['cacto', 1520, 6],
            ['pedra', 1800, 10], ['cacto', 2050, 120], ['placa', 2140, 25, 'VALE →']],
    buracos: [{ id: 'b1', x: 620, z: 70, time: ['trapinch'] }, { id: 'b2', x: 1150, z: 40, time: ['trapinch', 'trapinch'] },
              { id: 'b3', x: 1680, z: 100, time: ['trapinch', 'trapinch', 'trapinch'] }],
  },
  vale: {
    nome: 'VALE DO ESPANTALHO', pagina: 2, largura: 2000, papel: 'pardo', ceu: '#c8a878', linha: '#a88858', morro: ['#c89a60', '#b08850'], chao: '#d8b878', risca: '#a88850',
    noite: true,
    saidas: { esq: { area: 'dunas', x: 2140 } },
    trava: { flag: 'cacturne', x: 1720 }, proxima: { flag: 'cacturne', x: 1900, area: 'pe_neve', txt: 'PÁGINA 3: MONTANHA DE GELO' },
    decor: [['placa', 110, 25, 'VALE DO ESPANTALHO'], ['cacto', 330, 6], ['cacto', 520, 120], ['osso', 690, 10], ['cacto', 880, 4], ['cacto', 1140, 125],
            ['cacto', 1380, 3], ['pedra', 1560, 120], ['cacto', 1650, 4], ['placa', 1940, 30, 'PÁGINA 3 →']],
    // CACNEA de montão andando por aí: encostou = batalha
    vagantes: [[300, 90, 2], [460, 30, 1], [620, 120, 3], [800, 60, 2], [980, 110, 2], [1100, 20, 3], [1260, 80, 1], [1420, 40, 3], [1500, 120, 2], [1600, 70, 3]],
  },
});

NPCS.push(
  { id: 'meowth_vila', area: 'vila', esp: 'meowth', x: 1200, z: 35, loja: ['oran', 'mel', 'bomba', 'borracha'],
    falas: () => ['Miau! Bem-vindo à LOJA DO MEOWTH!', 'Batalhando você ganha MOEDAS. Aqui você troca por itens!'] },
  { id: 'meowth_oasis', area: 'oasis', esp: 'meowth', x: 560, z: 70, loja: ['oran', 'sitrus', 'mel', 'bomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['Miau! Sou primo do MEOWTH da vila!', 'Aqui no deserto eu tenho coisa MELHOR. E mais cara. Miau.'] },
  { id: 'sandshrew_oculos', area: 'oasis', esp: 'sandshrew', x: 900, z: 60,
    falas: () => G.flags.b_oculos ? ['Você achou meus ÓCULOS DE AREIA? Pode ficar! Eu tenho outro.', 'Com eles dá pra atravessar a TEMPESTADE nas DUNAS!']
      : ['Socorro! Um TRAPINCH roubou meus ÓCULOS DE AREIA!', 'Ele se escondeu no BURACO DE AREIA ali do lado →', 'Sem óculos ninguém atravessa a tempestade das dunas...', 'Pisa no buraco que ele te puxa pra batalha!'] },
  { id: 'trapinch_kid', area: 'oasis', esp: 'trapinch', x: 1100, z: 120,
    falas: () => ['Sabia que eu cavo buracos na areia e espero alguém cair? Hehe.', 'Mas cuidado lá no VALE DO ESPANTALHO...', 'De noite o CACTURNE acorda. Ele é o chefe do deserto!'] },

  { id: 'cacnea_duna', area: 'dunas', esp: 'cacnea', x: 860, z: 100,
    desafio: { time: ['cacnea', 'cacnea'], fala: ['Pssst! Quer abraço?', 'Cuidado que eu tenho ESPINHOS! Se errar o círculo do GOLPE, você se espeta!'], depois: ['Ai... ninguém nunca quer meu abraço.'] } },
  { id: 'sandshrews', area: 'dunas', esp: 'sandshrew', x: 1420, z: 30,
    desafio: { time: ['sandshrew', 'sandshrew'], fala: ['A gente rola na areia mais rápido que o vento!', 'Batalha em dupla?'], depois: ['Rolamos pro lado errado...'] } },
  { id: 'trapinch_duna', area: 'dunas', esp: 'trapinch', x: 1950, z: 60,
    falas: () => ['Ufa, chegou! Ali na frente é o VALE DO ESPANTALHO.', 'Lá é sempre de noite. E tá CHEIO de CACNEA andando...', 'Se encostar em um, vem a turma toda!'] },

  { id: 'alolas', area: 'vale', esp: 'sandshrew_alola', x: 740, z: 50,
    desafio: { time: ['sandshrew_alola', 'sandshrew_alola'], fala: ['Brrr... A gente é SANDSHREW DE ALOLA, de gelo!', 'De noite o deserto fica gelado, a gente adora.', 'Se a gente te acertar, você pode CONGELAR! Batalha?'],
               depois: ['Você é quente demais pra gente... ☀️'] } },
  { id: 'eiscue', area: 'vale', esp: 'eiscue', x: 1230, z: 95,
    falas: () => G.flags.eiscue_salvo ? ['Obrigado de novo! Quando ficar de dia eu acho o caminho de casa.', 'Eu moro num lugar BEM frio... depois da PÁGINA 3!']
      : ['Eiscuuu... 🥶 Eu tô PERDIDO!', 'Eu caí de uma nuvem de neve e vim parar no deserto!', 'E esses CACNEA ficam me cercando... Me ajuda?'],
    escolha: () => G.flags.eiscue_salvo ? null : { pergunta: 'Proteger o EISCUE?',
      sim: n => abrirDialogo({ esp: 'cacnea' }, ['Pssst! Esse pinguim é NOSSO amigo de abraço!', 'Vai ter que passar pela gente!'], { fim: () => comecarBatalha({ id: 'eiscue_luta', missao: 'eiscue' }, ['cacnea', 'cacnea', 'cacnea']) }),
      nao: n => abrirDialogo(n, ['Eiscu... 😢']) } },
  { id: 'cacturne', area: 'vale', esp: 'cacturne', x: 1800, z: 60, chefe: 2,
    falas: () => G.flags.cacturne ? ['Hm. Você é o primeiro que me venceu.', 'Pode seguir. A PÁGINA 3 tá logo ali... quando terminarem de desenhar.']
      : ['...', 'Hehehe... Um viajante no MEU deserto, de noite...', 'Eu sou o CACTURNE. O espantalho do deserto.'],
    escolha: () => G.flags.cacturne ? null : { pergunta: 'Desafiar o CACTURNE?',
      sim: n => abrirDialogo(n, ['Então vem! Meus CACNEA vão me ajudar!'], { fim: () => comecarBatalha(n, ['cacturne']) }),
      nao: n => abrirDialogo(n, ['Volta quando tiver coragem... hehehe.']) } },
);

COISAS.push(
  { tipo: 'cura', desenho: 'poca', area: 'oasis', x: 820, z: 125, txt: 'Você bebeu a água do oásis. PV e PE cheios! 💧' },
  { tipo: 'presente', id: 'po1', area: 'oasis', x: 1460, z: 30, item: 'mel', n: 2 },
  { tipo: 'presente', id: 'pd1', area: 'dunas', x: 1320, z: 130, item: 'lapis', n: 1 },
  { tipo: 'presente', id: 'pd2', area: 'dunas', x: 2000, z: 15, item: 'sitrus', n: 1 },
  { tipo: 'presente', id: 'pn1', area: 'vale', x: 1000, z: 20, item: 'sitrus', n: 2 },
  { tipo: 'presente', id: 'pn2', area: 'vale', x: 1480, z: 130, item: 'gelo', n: 2 },
);

// ---------------- decoração do deserto ----------------
function decorDeserto(tipo, x, y, s, extra) {
  if (tipo === 'palmeira') {
    const pts = [[x - 6, y], [x - 2, y - 60 * s], [x + 6, y - 110 * s], [x + 14, y - 110 * s], [x + 8, y - 60 * s], [x + 8, y]];
    traco(pts, { fill: '#b88a50', larg: 2 });
    for (let i = 1; i < 6; i++) risco(x - 4 + i * 1.5, y - i * 18 * s, x + 8 + i * 1.2, y - i * 18 * s - 4, { larg: 1 });
    const tx = x + 10, ty = y - 112 * s;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.55 + Math.sin(tempo * 1.5 + i) * 0.04, L = 60 * s;
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + 25 * s * Math.abs(i - 2.5) / 2.5;
      traco([[tx, ty], [(tx + ex) / 2 + Math.cos(a + 1.5) * 8, (ty + ey) / 2 - 12], [ex, ey], [(tx + ex) / 2 + Math.cos(a - 1.5) * 8, (ty + ey) / 2 - 2]], { fill: '#5aa84a', larg: 1.8 });
    }
    bolinha(tx - 4, ty + 6, 5, '#8a5a2a'); bolinha(tx + 5, ty + 7, 5, '#8a5a2a');
  } else if (tipo === 'tenda') {
    const w = 130 * s / 1.4, h = 100 * s / 1.4;
    ctx.save(); ctx.translate(6, 6); traco([[x - w / 2, y], [x, y - h], [x + w / 2, y]], { fill: 'rgba(0,0,0,.12)', semLinha: true }); ctx.restore();
    traco([[x - w / 2, y], [x, y - h], [x + w / 2, y]], { fill: extra, larg: 2.3 });
    for (let i = 1; i < 4; i++) risco(x, y - h, x - w / 2 + i * w / 4, y, { larg: 1, cor: 'rgba(0,0,0,.35)' });
    traco([[x - 16, y], [x, y - 44], [x + 16, y]], { fill: '#3a2a2a', larg: 1.6 });
    risco(x, y - h, x + 6, y - h - 22, { larg: 1.6 }); traco([[x + 6, y - h - 22], [x + 24, y - h - 16], [x + 6, y - h - 12]], { fill: '#f8d030', larg: 1.2 });
  } else if (tipo === 'cacto') {
    traco(retPts(x - 10 * s, y - 80 * s, 20 * s, 80 * s, 14), { fill: '#6ab04c', larg: 2 });
    traco(retPts(x - 30 * s, y - 55 * s, 20 * s, 10 * s, 10), { fill: '#6ab04c', larg: 1.8 });
    traco(retPts(x - 30 * s, y - 75 * s, 10 * s, 25 * s, 10), { fill: '#6ab04c', larg: 1.8 });
    traco(retPts(x + 10 * s, y - 45 * s, 18 * s, 9 * s, 10), { fill: '#6ab04c', larg: 1.8 });
    traco(retPts(x + 19 * s, y - 62 * s, 9 * s, 22 * s, 10), { fill: '#6ab04c', larg: 1.8 });
    for (let i = 0; i < 5; i++) risco(x - 2 * s, y - 70 * s + i * 14 * s, x + 2 * s, y - 72 * s + i * 14 * s, { larg: 0.8 });
  } else if (tipo === 'osso') {
    traco(retPts(x - 22, y - 8, 44, 7, 12), { fill: '#f6efe0', larg: 1.6 });
    for (const s2 of [-1, 1]) { bolinha(x + s2 * 24, y - 9, 5, '#f6efe0'); bolinha(x + s2 * 24, y - 1, 5, '#f6efe0'); }
  } else return false;
  return true;
}

// ---------------- buracos de areia (TRAPINCH) ----------------
let puxando = null;
function buracosAqui() { return (AREAS[G.area].buracos || []).filter(b => !(b.umaVez && G.flags[b.id])); }
function dentroBuraco(b) { const dx = (eu.x - b.x) / 70, dz = (eu.z - b.z) / 22; return dx * dx + dz * dz < 1; }
function desenharBuracos(cam) {
  for (const b of buracosAqui()) {
    const x = b.x - cam, y = telaY(b.z), s = escalaZ(b.z);
    if (x < -120 || x > W + 120) continue;
    SAL = b.x | 0;
    traco(oval(x, y, 75 * s / 1.4, 24 * s / 1.4, 18), { fill: '#c8a050', larg: 2 });
    traco(oval(x, y, 50 * s / 1.4, 15 * s / 1.4, 14), { fill: '#a88038', larg: 1.4 });
    traco(oval(x, y, 22 * s / 1.4, 6 * s / 1.4, 10), { fill: '#6a5020', larg: 1.2 });
    // espiral girando
    const pts = []; for (let i = 0; i < 30; i++) { const a = i * 0.5 + tempo * 3, r = 70 * (1 - i / 30) * s / 1.4; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.31]); }
    traco(pts, { fechado: false, larg: 1, cor: 'rgba(80,60,20,.55)', treme: 0.5 });
    if (b.premio && !G.flags[b.id]) { escreve('✨', x + 30, y - 20 - Math.abs(Math.sin(tempo * 3)) * 6, 18); }
  }
}
function atualizarBuracos() {
  if (puxando) {
    const b = puxando; puxando.t += DT;
    eu.x += (b.x - eu.x) * Math.min(1, DT * 4); eu.z += (b.z - eu.z) * Math.min(1, DT * 4);
    eu.vira = Math.cos(puxando.t * 18); eu.andando = false;
    if (puxando.t > 1) { puxando = null; b.dentro = true; comecarBatalha({ id: b.id, selvagem: true, buraco: b }, b.time); }
    return true;
  }
  for (const b of buracosAqui()) {
    const d = dentroBuraco(b);
    if (d && !b.dentro && (eu.inv || 0) <= 0) {
      puxando = b; b.t = 0; puxando.t = 0;
      dialogo = null; som(600, 100, 1, 'sawtooth', 0.05); rabiscoSom(1, 600, 0.12);
      return true;
    }
    if (!d) b.dentro = false;
  }
  return false;
}

// ---------------- CACNEA andando por aí ----------------
const vagantes = {};
function vagantesAqui() {
  const A = AREAS[G.area];
  if (!A.vagantes) return [];
  if (!vagantes[G.area]) vagantes[G.area] = A.vagantes.map(([x, z, n, esp], i) => ({ esp: esp || A.vaganteEsp || 'cacnea', x, z, x0: x, z0: z, n, vivo: true, alvo: null, t: Math.random() * 3, i, dir: -1, passo: 0 }));
  return vagantes[G.area].filter(v => v.vivo);
}
function atualizarVagantes() {
  for (const v of vagantesAqui()) {
    const dx = eu.x - v.x, dz = eu.z - v.z, d = Math.hypot(dx, dz);
    let vx = 0, vz = 0;
    if (d < 260 && (eu.inv || 0) <= 0) { const r = AREAS[G.area].mar ? 0.7 : 1; vx = dx / d * 95 * r; vz = dz / d * 60 * r; v.viu = true; }
    else {
      v.viu = false; v.t -= DT;
      if (v.t <= 0) { v.t = 1 + Math.random() * 2; v.alvo = [v.x0 + (Math.random() - 0.5) * 160, Math.max(0, Math.min(FUNDO_Z, v.z0 + (Math.random() - 0.5) * 60))]; }
      if (v.alvo) { const ax = v.alvo[0] - v.x, az = v.alvo[1] - v.z, ad = Math.hypot(ax, az); if (ad > 4) { vx = ax / ad * 40; vz = az / ad * 25; } }
    }
    v.x += vx * DT; v.z = Math.max(0, Math.min(FUNDO_Z, v.z + vz * DT));
    if (vx) v.dir = Math.sign(vx);
    if (vx || vz) v.passo += DT * 10;
    if (Math.abs(dx) < 34 && Math.abs(dz) < 22 && (eu.inv || 0) <= 0) {
      const time = Array(v.n).fill(v.esp);
      comecarBatalha({ id: 'vagante', selvagem: true, vagante: v }, time);
      return true;
    }
  }
  return false;
}

