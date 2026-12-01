// POKÉMON PAPER — PÁGINA 18: FORA DO LIVRO (a última!)
// A MESA DO DESENHISTA → O ESTOJO GIGANTE → EM CIMA DO CADERNO
// Chefe final: A MÃO DO DESENHISTA — mão 3D de verdade (js/mao3d.js) segurando um LÁPIS.
// Ataques: RABISCO (risca você de grafite), PUNHO (amassa o papel), DESENHA INIMIGOS (rabiscos vivos).

function desSmeargle(t, a) {
  const p = Math.sin(a.passo || 0) * 2;
  for (const s of [-1, 1]) traco(retPts(s * 5 - 3, 10 + s * p * 0.3, 6, 10, 6), { fill: '#f0e8d8', larg: 1.2 });
  // rabo-pincel
  traco([[-8, 6], [-20, -4], [-26, -20], [-22, -24], [-16, -8]], { fechado: false, larg: 3, cor: '#f0e8d8' });
  traco(oval(-24, -26, 4, 5, 8), { fill: '#3aa84a', larg: 1 });
  traco(oval(0, 2, 10, 11, 12), { fill: '#f0e8d8' });
  traco([[-8, -8], [8, -8], [10, -2], [-10, -2]], { fill: '#8a6a4a', larg: 1 });   // gola marrom
  traco(oval(2, -14, 10, 9, 12), { fill: '#f0e8d8' });
  traco([[-6, -20], [-12, -28], [0, -22], [4, -30], [8, -20]], { fill: '#8a6a4a', larg: 1.2 });   // boina
  for (const s of [-1, 1]) traco([[s * 9, -16], [s * 13, -8], [s * 8, -10]], { fill: '#f0e8d8', larg: 1 });
  olho(-1, -14, 1.2, 1.6); olho(5, -14, 1.2, 1.6);
  traco([[1, -9], [3, -8], [5, -9]], { fechado: false, larg: 0.9 });
}
function desRabisco(t, a) {   // um rabisco vivo que a mão desenhou
  const b = Math.sin(t * 4 + (a.fase || 0)) * 2;
  ctx.translate(0, b - 12);
  ctx.strokeStyle = 'rgba(50,50,56,0.85)'; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let i = 0; i < 60; i++) { const an = i * 0.7 + t * 2, r = 10 + Math.sin(i * 1.7 + t) * 5; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r * 0.9); }
  ctx.stroke();
  for (const s of [-1, 1]) { traco(oval(s * 4, -2, 3, 3.6, 8), { fill: '#fff', larg: 1 }); bolinha(s * 4 + 0.6, -1.6, 1.3, '#1b1b1b', { semLinha: true }); }
  for (const s of [-1, 1]) risco(s * 4, 10, s * 6, 18, { larg: 1.4, cor: '#323238' });
}
function desMao2D(t, a) {   // sem 3D (ou no mapa): a ponta de um lápis gigante descendo + sombra da mão
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(40, 20, 70, 26, 0.2, 0, 7); ctx.fill(); ctx.restore();
  const b = Math.sin(t * 1.4) * 6;
  ctx.translate(0, b);
  traco([[30, -160], [62, -140], [10, -6], [0, 0], [-4, -10]], { fill: '#f2b81c', larg: 2 });
  traco([[-4, -10], [0, 0], [10, -6], [2, -30], [-10, -24]], { fill: '#e2bc8a', larg: 1.6 });
  traco([[0, 0], [3, -7], [-2, -8]], { fill: '#2a2a2e', larg: 1 });
}
Object.assign(DES, { smeargle: desSmeargle, rabisco: desRabisco, mao: (t, a) => { if (!(window.mao3d && window.mao3d.pronto && estado === 'batalha')) desMao2D(t, a); } });
Object.assign(PES, { smeargle: 20, rabisco: 30, mao: 0 });
Object.assign(NOMES, { smeargle: 'SMEARGLE', rabisco: 'RABISCO', mao: 'A MÃO DO DESENHISTA' });
Object.assign(FORCA, {
  smeargle: { hp: 40, atk: 17, xp: 430 },
  rabisco: { hp: 24, atk: 15, xp: 200 },
  mao: { hp: 280, atk: 20, xp: 9999, pagina: 18, mao: true },
});

// ---------------- os ataques da MÃO ----------------
const lerp = (a, b, k) => a + (b - a) * k;
function* tipPara(x, y, z, seg, rapido) {   // leva a ponta do lápis até (x,y,z) e espera
  bat.maoTip = { x, y, z, rapido };
  yield* espera(seg);
}
TURNO_CHEFE.mao = function* (a, e) {
  const tipo = a.turno % 3 === 0 && vivos().length < 3 ? 'desenha' : a.turno % 2 === 0 ? 'punho' : 'rabisco';
  if (tipo === 'rabisco') {
    msg('A MÃO VAI TE RABISCAR! ✏️ (aperta ESPAÇO no ! pra desviar)', 2);
    yield* tipPara(e.x + 140, e.y0 - 120, 40, 0.9);
    // suspense + defender
    const sus = 0.4 + Math.random() * 0.6; let t = 0, desviou = false, cedo = false;
    while (t < sus) { t += DT; bat.alerta = t > sus - 0.32 ? { x: e.x, y: e.y - 110 } : null; if (deu() && !desviou && !cedo) { if (t > sus - 0.32) desviou = true; else cedo = true; } yield; }
    bat.alerta = null;
    const risco = []; bat.riscos = bat.riscos || []; bat.riscos.push(risco);
    rabiscoSom(1.2, 900, 0.3);
    for (let i = 0; i <= 40; i++) {   // zigue-zague de grafite em cima de você
      const k = i / 40, x = e.x + 140 - k * 280, y = e.y0 - 110 + (i % 2 ? 90 : 0) + Math.sin(k * 9) * 10;
      bat.maoTip = { x, y, z: 0, rapido: true };
      for (let f = 0; f < 2; f++) { yield; const p = (window.mao3d && window.mao3d.pronto && bat.maoPonta) || bat.maoTip; if (p && p.z < 8) risco.push([p.x, p.y]); }
    }
    const dano = desviou ? 2 : a.atk - 13;
    G.pv = Math.max(0, G.pv - dano); e.treme = 0.6; numero(e.x, e.y - 90, dano, '#3a3a40');
    if (desviou) bat.nums.push({ x: e.x - 40, y: e.y - 130, n: 'DESVIOU!', cor: '#3a6fd8', t: 1 });
    yield* tipPara(a.x, a.y - 30, 80, 0.8);
  } else if (tipo === 'punho') {
    msg('A MÃO VAI DAR UM SOCO NO PAPEL! 👊', 1.6);
    yield* tipPara(e.x + 40, e.y0 - 60, 420, 1.1);
    const sus = 0.3 + Math.random() * 0.5; let t = 0, desviou = false, cedo = false;
    while (t < sus) { t += DT; bat.alerta = t > sus - 0.3 ? { x: e.x, y: e.y - 110 } : null; if (deu() && !desviou && !cedo) { if (t > sus - 0.3) desviou = true; else cedo = true; } yield; }
    bat.alerta = null;
    bat.maoTip = { x: e.x + 40, y: e.y0 - 60, z: 0, rapido: true };
    yield* espera(0.12);
    som(90, 30, 0.6, 'sawtooth', 0.12); rabiscoSom(0.6, 300, 0.35);
    bat.vincos = bat.vincos || [];
    for (let i = 0; i < 6; i++) { const an = Math.random() * Math.PI * 2, l = 120 + Math.random() * 220; bat.vincos.push([e.x + 40, e.y0 - 60, e.x + 40 + Math.cos(an) * l, e.y0 - 60 + Math.sin(an) * l]); }
    bat.chacoalha = 0.6;
    const dano = desviou ? 3 : a.atk - 11;
    G.pv = Math.max(0, G.pv - dano); e.treme = 0.6; numero(e.x, e.y - 90, dano);
    if (desviou) bat.nums.push({ x: e.x - 40, y: e.y - 130, n: 'DESVIOU!', cor: '#3a6fd8', t: 1 });
    yield* espera(0.7);
    yield* tipPara(a.x, a.y - 30, 80, 0.8);
  } else {
    msg('A MÃO TÁ DESENHANDO INIMIGOS NOVOS! ✏️', 1.8);
    for (const cx of [560, 880]) {
      const risco = []; bat.riscos = bat.riscos || []; bat.riscos.push(risco);
      for (let i = 0; i <= 30; i++) { const an = i * 0.8; bat.maoTip = { x: cx + Math.cos(an) * 26, y: 390 + Math.sin(an) * 22, z: 0, rapido: true }; yield; yield; const p = (window.mao3d && window.mao3d.pronto && bat.maoPonta) || bat.maoTip; if (p && p.z < 8) risco.push([p.x, p.y]); }
      rabiscoSom(0.4, 1200, 0.2);
    }
    chamarAjuda(['rabisco', 'rabisco']);
    yield* espera(0.8);
    yield* tipPara(a.x, a.y - 30, 80, 0.8);
  }
  bat.maoTip = null;
  return 'fim';
};
INICIO_BATALHA.push(b => { if (b.ini.some(e => e.mao) && window.mao3d) window.mao3d.carregar(); });
EFEITOS_DESENHO.push(b => {
  if (b.vincos) {   // papel amassado: vincos claros e escuros
    ctx.save();
    for (const [x1, y1, x2, y2] of b.vincos) {
      ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1 + 2, y1 + 2); ctx.lineTo(x2 + 2, y2 + 2); ctx.stroke();
    }
    ctx.restore();
  }
  if (b.riscos) {   // grafite de verdade: traço cinza brilhante, meio falhado
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const r of b.riscos) {
      if (r.length < 2) continue;
      for (const [lw, c] of [[5, 'rgba(60,60,66,0.35)'], [2.4, 'rgba(40,40,46,0.85)']]) {
        ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); r.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      }
    }
    ctx.restore();
  }
  if (b.chacoalha > 0) b.chacoalha -= DT;
  const m = b.ini.find(e => e.mao);
  if (m && window.mao3d && !window.mao3d.pronto && !window.mao3d.falhou && window.mao3d.ok) escreve('(a mão tá chegando...)', m.x, m.y - 200, 22, { cor: '#5a5a5a', contorno: '#fff' });
});
// tremedeira do soco
const _desenharBatalhaP18 = desenharBatalha;
desenharBatalha = function () {
  if (bat && bat.chacoalha > 0) { ctx.save(); ctx.translate((Math.random() - 0.5) * 16 * bat.chacoalha, (Math.random() - 0.5) * 16 * bat.chacoalha); _desenharBatalhaP18(); ctx.restore(); }
  else _desenharBatalhaP18();
};

// ---------------- o lado de fora do livro ----------------
DECOR.lapisgigante = (x, y, s, cor) => {
  ctx.save(); ctx.translate(x, y - 20); ctx.rotate(-0.08);
  traco(retPts(-260, -26, 420, 34, 10), { fill: cor || '#f2b81c', larg: 2.2 });
  for (const yy of [-14, -2]) risco(-256, yy, 156, yy, { larg: 1, cor: 'rgba(0,0,0,0.2)' });
  traco([[160, -26], [230, -9], [160, 8]], { fill: '#e2bc8a', larg: 2 });
  traco([[212, -14], [230, -9], [212, -4]], { fill: '#2a2a2e', larg: 1.2 });
  traco(retPts(-300, -26, 40, 34, 8), { fill: '#c8c8cc', larg: 1.8 }); traco(retPts(-340, -24, 40, 30, 10), { fill: '#f08aa0', larg: 1.8 });
  ctx.restore();
};
DECOR.borrachagigante = (x, y, s) => {
  traco(retPts(x - 90, y - 70, 180, 70, 14), { fill: '#f6f2ea', larg: 2.2 });
  traco(retPts(x - 90, y - 70, 70, 70, 10), { fill: '#3a7ad8', larg: 2 });
  escreve('BORRACHA', x + 30, y - 35, 16, { cor: '#3a3a3a' });
};
DECOR.caneca = (x, y, s) => {
  traco(retPts(x - 70, y - 190, 140, 190, 12), { fill: '#e8e0d6', larg: 2.4 });
  ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + 82, y - 100, 28, 42, 0, -1.4, 1.4); ctx.stroke();
  traco(oval(x, y - 190, 70, 14, 16), { fill: '#5a3a24', larg: 2 });
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const k = (tempo * 0.4 + i / 3) % 1; risco(x - 20 + i * 20, y - 210 - k * 70, x - 14 + i * 20 + Math.sin(tempo * 2 + i) * 8, y - 230 - k * 70, { larg: 2.5, cor: '#fff' }); } ctx.restore();
};
DECOR.apontador = (x, y, s) => {
  traco(retPts(x - 50, y - 70, 100, 70, 8), { fill: '#c8303a', larg: 2.2 });
  traco(oval(x - 10, y - 36, 16, 16, 14), { fill: '#3a2a2a', larg: 1.6 });
  traco(retPts(x + 14, y - 62, 30, 8, 4), { fill: '#c8c8cc', larg: 1.2 });
};
DECOR.cadernofechado = (x, y, s) => {
  traco(retPts(x - 200, y - 50, 400, 50, 8), { fill: '#f6f2ea', larg: 2 });
  for (let i = 1; i < 6; i++) risco(x - 196, y - i * 8, x + 196, y - i * 8, { larg: 0.6, cor: '#c8c0b0' });
  traco(retPts(x - 206, y - 60, 412, 12, 6), { fill: '#2a4a8a', larg: 2 });
  escreve('POKÉMON PAPER', x, y - 54, 14, { cor: '#fff' });
};
DESENHO_COISA.biscoito = (x, y) => {
  traco(oval(x, y - 10, 36, 12, 18), { fill: '#d8a060', larg: 2 });
  for (const [dx, dy] of [[-14, -12], [6, -8], [16, -14], [-4, -16]]) bolinha(x + dx, y + dy, 3, '#5a3a24');
};
const _desenharClimaP18 = desenharClima;
desenharClima = function (cam) {
  const A = AREAS[G.area];
  if (A.foraDoLivro) {
    if (window.mao3d) window.mao3d.carregar();   // já vai carregando a mão 3D
    const g = ctx.createRadialGradient(W * 0.2, -100, 50, W * 0.2, -100, 900);   // luz da luminária
    g.addColorStop(0, 'rgba(255,240,200,0.25)'); g.addColorStop(1, 'rgba(40,20,10,0.25)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  _desenharClimaP18(cam);
};

Object.assign(AREAS, {
  mesa1: {
    nome: 'A MESA DO DESENHISTA', pagina: 18, largura: 2000, papel: 'pardo', ceu: '#b88a5a', linha: '#a87a4a', morro: ['#9a6a3a', '#8a5a2e'], chao: '#c89a68', risca: '#a07848',
    foraDoLivro: true,
    saidas: { esq: { area: 'salao3', x: 1700 }, dir: { area: 'mesa2', x: 60 } },
    decor: [['placa', 110, 25, 'FORA DO LIVRO'], ['cadernofechado', 420, 4], ['caneca', 900, 2], ['lapisgigante', 1350, 120], ['borrachagigante', 1700, 6], ['placa', 1940, 25, 'ESTOJO →']],
  },
  mesa2: {
    nome: 'O ESTOJO GIGANTE', pagina: 18, largura: 2100, papel: 'pardo', ceu: '#a87a4a', linha: '#986a3e', morro: ['#2a4a8a', '#24407a'], chao: '#c09060', risca: '#987040',
    foraDoLivro: true,
    saidas: { esq: { area: 'mesa1', x: 1940 }, dir: { area: 'mesa3', x: 60 } },
    decor: [['placa', 110, 25, 'O ESTOJO'], ['lapisgigante', 450, 6, '#3a8ad8'], ['apontador', 800, 125], ['lapisgigante', 1200, 4, '#e3364a'], ['lapisgigante', 1650, 120, '#3aa84a'], ['placa', 2040, 25, 'CADERNO →']],
  },
  mesa3: {
    nome: 'EM CIMA DO CADERNO', pagina: 18, largura: 1900, papel: 'pautado', ceu: '#fbf6e9', linha: '#c8dcee', morro: ['#f0ead8', '#e6dcc6'], chao: '#fbf6e9', risca: '#d8d0c0',
    foraDoLivro: true, folha3d: true, lapisChefe: { x: 1610, z: 60 },
    saidas: { esq: { area: 'mesa2', x: 2040 } },
    trava: { flag: 'mao', x: 1500 }, proxima: { flag: 'mao', x: 1800, area: 'fab1', txt: 'LIVRO 2 · PÁGINA 1: FÁBRICA DE POKÉBOLAS' },
    decor: [['placa', 110, 25, 'EM CIMA DO CADERNO'], ['borrachagigante', 450, 6], ['lapisgigante', 900, 120, '#f2b81c'], ['apontador', 1250, 4]],
  },
});
NPCS.push(
  { id: 'smeargle_guia', area: 'mesa1', esp: 'smeargle', x: 260, z: 110,
    falas: () => ['Smear! VOCÊ SAIU DO LIVRO!', 'Isso aqui é a MESA de quem desenhou o mundo inteiro... a gente é tudo desenho!', 'Lá na frente, em cima do caderno, a MÃO DO DESENHISTA tá esperando.', 'Aqui fora não tem inimigo nenhum... só ELA. A mão RABISCA, dá SOCO no papel e DESENHA inimigos. Aperta ESPAÇO no  !  pra desviar!'] },
  { id: 'meowth_mesa', area: 'mesa1', esp: 'meowth', x: 760, z: 60, loja: ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo'],
    falas: () => ['MIAU! A gente tá FORA do caderno! Que medo!', 'Última loja do jogo! Leva tudo que der!'] },
  { id: 'mao', area: 'mesa3', esp: 'mao', x: 1600, z: 60, chefe: 18, cena: 'cenaLivro2',
    falas: () => G.flags.mao ? ['(A mão larga o lápis. Ela fica um tempão parada em cima do caderno...)', '(...e desenha um coração do lado de {eu}. ♥)', 'FIM.']
      : ['(Um LÁPIS GIGANTE desce do céu. Atrás dele... uma MÃO de verdade.)', '(A mão de quem desenhou você. E o mundo todo.)', '(Ela parece querer APAGAR o fim do livro...)'],
    escolha: () => G.flags.mao ? null : { pergunta: 'Enfrentar A MÃO DO DESENHISTA?',
      sim: n => abrirDialogo(n, ['(A mão aperta o lápis com força. Vai começar!) ✏️'], { fim: () => comecarBatalha(n, ['mao']) }),
      nao: n => abrirDialogo(n, ['(A mão fica batendo o lápis no papel, esperando.)']) } },
);
COISAS.push(
  { tipo: 'cura', desenho: 'biscoito', area: 'mesa1', x: 1100, z: 125, txt: 'Um farelo de biscoito do desenhista! Gigante pra você. PV e PE cheios! 🍪' },
  { tipo: 'presente', id: 'pf18a', area: 'mesa1', x: 1850, z: 130, item: 'lum', n: 5 },
  { tipo: 'presente', id: 'pf18b', area: 'mesa2', x: 1950, z: 125, item: 'superbomba', n: 5 },
  { tipo: 'cura', desenho: 'biscoito', area: 'mesa3', x: 1150, z: 125, txt: 'Outro farelo de biscoito! PV e PE cheios! 🍪' },
  { tipo: 'presente', id: 'pf18c', area: 'mesa3', x: 750, z: 20, item: 'sitrus', n: 6 },
);
RESPAWN[18] = { area: 'mesa1', x: 1000, quem: { esp: 'smeargle' }, falas: ['Smear! A mão te amassou... Te desamassei e trouxe pra mesa.', 'Come o farelo de biscoito e tenta de novo!'] };
FIM_TEXTO[18] = ['VOCÊ VENCEU A MÃO DO DESENHISTA! E ela desenhou um LIVRO 2!', 'Você pulou no buraco... bem-vindo à PÁGINA 1 do LIVRO 2! ✏️'];


// ---------------- FORA DO LIVRO em 3D (js/mesa3d.js desenha a mesa; aqui vão os desenhos de papel por cima) ----------------
const _desenharMundoP18 = desenharMundo;
desenharMundo = function () {
  const A = AREAS[G.area];
  if (!(A.foraDoLivro && window.mesa3d && window.mesa3d.ok)) { _desenharMundoP18(); return; }
  if (window.mao3d) window.mao3d.carregar();
  const cam = Math.max(0, Math.min(A.largura - W, eu.x - W / 2));
  window.mesa3d.cam = cam + W / 2;
  ctx.clearRect(0, 0, W, H);
  if (!window.mesa3d.pronto) { ctx.fillStyle = '#1e140c'; ctx.fillRect(0, 0, W, H); escreve('saindo do livro...', W / 2, H / 2, 30, { cor: '#f6e8c8' }); }
  TRACO = '#2b2b2b';
  const P = (x, z) => window.mesa3d.projetar(x, z), esc = p => p.ppu * 1.4;
  const coisas = [];
  for (const d of A.decor) if (d[0] === 'placa') coisas.push({ z: d[2], f: () => { const p = P(d[1], d[2]); desenharDecor(d, p.x, p.y, esc(p)); } });
  const perto = !dialogo ? pertoDe() : null;
  for (const n of npcsAqui()) {
    coisas.push({ z: n.z, f: () => {
      const p = P(n.x, n.z), sc = esc(p), esp = especieNpc(n);
      if (p.x < -100 || p.x > W + 100) return;
      if (esp !== 'mao') { sombra(p.x, p.y, 18 * sc); SAL = n.x | 0; desenharBicho(esp, p.x, p.y - Math.abs(Math.sin(tempo * 2 + n.x)) * 2, sc * (n.tam || 1), n.olha || -1, { fase: n.x, passo: 0, px: (eu.x - n.x) * (n.olha || -1), py: 0 }); }
      if (n === perto) { SAL = 5; const by = p.y - (esp === 'mao' ? 200 : 95 * sc) - Math.abs(Math.sin(tempo * 5)) * 6; traco(oval(p.x, by, 16, 16, 10), { fill: '#fff', larg: 2 }); escreve('!', p.x, by, 24, { cor: '#d8334a' }); }
    } });
  }
  for (const c of coisasAqui()) coisas.push({ z: c.z, f: () => { const p = P(c.x, c.z); desenharCoisa(c, p.x, p.y, esc(p)); } });
  coisas.push({ z: eu.z + 0.1, f: () => {
    const p = P(eu.x, eu.z), sc = esc(p);
    sombra(p.x, p.y, 18 * sc);
    const quica = eu.andando ? -Math.abs(Math.sin(eu.passo)) * 5 : 0;
    const v = Math.abs(eu.vira) < 0.06 ? 0.06 * Math.sign(eu.vira || 1) : eu.vira;
    SAL = 4242; desenharBicho(G.esp, p.x, p.y + quica, sc, v, { passo: eu.andando ? eu.passo : 0 });
  } });
  coisas.sort((a, b) => a.z - b.z).forEach(c => c.f());
  // HUD (igual ao mundo normal)
  desenharFicha(14, 10);
  escreve('M = mochila', 24, 102, 18, { alinha: 'left', cor: '#4a4a4a', contorno: '#fff', contornoLarg: 4 });
  if (perto && !dialogo && !janela) escreve(perto.tipo === 'presente' ? 'ESPAÇO: abrir o presente' : perto.tipo === 'cura' ? 'ESPAÇO: descansar' : perto.loja ? 'ESPAÇO: loja' : 'ESPAÇO: falar', W / 2, H - 22, 24, { cor: '#2b2b2b', contorno: '#fff' });
  if (faixa) { ctx.globalAlpha = Math.min(1, faixa.t); SAL = 8; traco(retPts(W / 2 - 220, 70, 440, 54, 30), { fill: '#fffdf0', larg: 2 }); escreve(faixa.txt, W / 2, 97, 34); ctx.globalAlpha = 1; }
  if (dialogo) desenharDialogo();
  if (janela) desenharJanela();
  if (transicao > 0) { ctx.fillStyle = `rgba(30,20,12,${transicao / 0.35})`; ctx.fillRect(0, 0, W, H); }
  if (fimPagina > 0) desenharFimPagina();
};
