// POKÉMON PAPER — ITENS: mochila (tecla M), loja do MEOWTH, presentes espalhados e moedas.

const ITENS = {
  oran:     { nome: 'FRUTA ORAN',      diz: 'cura 5 PV',                       preco: 10, uso: 'cura', v: 5 },
  sitrus:   { nome: 'FRUTA SITRUS',    diz: 'cura 12 PV',                      preco: 25, uso: 'cura', v: 12 },
  mel:      { nome: 'MEL',             diz: '+5 PE',                           preco: 15, uso: 'pe', v: 5 },
  bomba:    { nome: 'BOMBA DE PAPEL',  diz: '3 de dano em TODOS os inimigos',  preco: 20, uso: 'todos', v: 3 },
  borracha: { nome: 'BORRACHA',        diz: 'apaga 5 PV de um inimigo',        preco: 18, uso: 'um', v: 5 },
  lapis:    { nome: 'LÁPIS DE COR',    diz: '+1 de força até o fim da batalha', preco: 30, uso: 'forca', v: 1 },
  gelo:     { nome: 'CUBO DE GELO',    diz: 'congela um inimigo (perde a vez)', preco: 22, uso: 'congela' },
  oculos:   { nome: 'ÓCULOS DE AREIA', diz: 'deixa enxergar na tempestade de areia', chave: true },
};
const ORDEM_ITENS = Object.keys(ITENS);

function dar(id, n = 1) { G.itens[id] = (G.itens[id] || 0) + n; }
function tem(id) { return (G.itens[id] || 0) > 0; }
function usaveis(naBatalha) {
  return ORDEM_ITENS.filter(id => tem(id) && !ITENS[id].chave && (naBatalha || ITENS[id].uso === 'cura' || ITENS[id].uso === 'pe'));
}

// ---- desenho dos itens (a lápis também) ----
function desItem(id, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = id.length * 31;
  if (id === 'oran' || id === 'sitrus') {
    const c = id === 'oran' ? '#3a6fd8' : '#f8d030';
    traco(oval(0, 2, 8, 7.5, 10), { fill: c, larg: 1.5 });
    traco([[0, -5], [6, -11], [8, -6]], { fill: '#5aa84a', larg: 1.1 });
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-3, -1, 2, 0, 7); ctx.fill();
  } else if (id === 'mel') {
    traco(retPts(-7, -6, 14, 15, 7), { fill: '#f8b830', larg: 1.5 });
    traco(retPts(-8, -10, 16, 5, 8), { fill: '#c88a4a', larg: 1.3 });
    escreve('MEL', 0, 2, 8, { cor: '#6a3a0a' });
  } else if (id === 'bomba') {
    const pts = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; pts.push([Math.cos(a) * (8 + (i % 2) * 2), 2 + Math.sin(a) * (8 + (i % 2) * 2)]); }
    traco(pts, { fill: '#f7f4ee', larg: 1.4 }); risco(-3, 0, 3, 4, { larg: 0.8 });
    traco([[4, -7], [7, -12], [10, -13]], { fechado: false, larg: 1.4 });
    bolinha(10, -14, 2, Math.floor(tempo * 8) % 2 ? '#f8d030' : '#e34a3c');
  } else if (id === 'borracha') {
    ctx.rotate(-0.4);
    traco(retPts(-10, -5, 20, 10, 10), { fill: '#f5a0b0', larg: 1.4 });
    traco(retPts(2, -5, 8, 10, 10), { fill: '#5a8ad8', larg: 1.2 });
  } else if (id === 'lapis') {
    ctx.rotate(-0.7);
    traco([[-12, -3], [6, -3], [12, 0], [6, 3], [-12, 3]], { fill: '#e3364a', larg: 1.3 });
    traco([[6, -3], [12, 0], [6, 3]], { fill: '#f2d6a8', larg: 1 });
  } else if (id === 'gelo') {
    traco(retPts(-8, -8, 16, 16, 8), { fill: 'rgba(170,225,250,0.85)', larg: 1.5, cor: '#3a8ac0' });
    risco(-5, -5, 0, -5, { larg: 1.4, cor: '#fff' }); risco(-5, -5, -5, 0, { larg: 1.4, cor: '#fff' });
  } else if (id === 'oculos') {
    traco(oval(-6, 0, 5.5, 5, 10), { fill: '#8ad0e8', larg: 1.6 }); traco(oval(6, 0, 5.5, 5, 10), { fill: '#8ad0e8', larg: 1.6 });
    risco(-12, 0, -16, -2, { larg: 2, cor: '#a8642a' }); risco(12, 0, 16, -2, { larg: 2, cor: '#a8642a' });
  } else if (id === 'moeda') {
    traco(oval(0, 0, 7, 7, 10), { fill: '#f8d030', larg: 1.4 }); escreve('P', 0, 0, 10, { cor: '#8a6a00' });
  }
  ctx.restore();
}

// ---- presentes e lugares de descanso (coisas que dá pra usar com ESPAÇO) ----
const COISAS = [
  { tipo: 'cura', area: 'vila', x: 160, z: 40, txt: 'Você descansou em casa. PV e PE cheios! 💤' },
  { tipo: 'presente', id: 'pv1', area: 'vila', x: 300, z: 20, item: 'oran', n: 2 },
  { tipo: 'presente', id: 'pr1', area: 'rota', x: 1080, z: 130, item: 'bomba', n: 1 },
  { tipo: 'presente', id: 'pf1', area: 'floresta', x: 650, z: 125, item: 'mel', n: 1 },
  { tipo: 'presente', id: 'pf2', area: 'floresta', x: 1500, z: 20, item: 'borracha', n: 2 },
];
function coisasAqui() { return COISAS.filter(c => c.area === G.area && !(c.tipo === 'presente' && G.flags[c.id])); }
function usarCoisa(c) {
  if (c.tipo === 'cura') {
    G.pv = G.pvMax; G.pe = G.peMax; som(523, 1046, 0.5, 'triangle', 0.06); salvar();
    abrirDialogo({}, [c.txt]);
  } else if (c.tipo === 'presente') {
    G.flags[c.id] = true; dar(c.item, c.n); salvar();
    som(700, 1400, 0.15, 'triangle', 0.06); setTimeout(() => som(1000, 1800, 0.25, 'triangle', 0.06), 120);
    abrirDialogo({}, [`Você abriu o presente! Ganhou ${c.n > 1 ? c.n + 'x ' : ''}${ITENS[c.item].nome}! 🎁`, `(${ITENS[c.item].diz})`]);
  }
}
function desenharCoisa(c, x, y, s) {
  SAL = c.x | 0;
  if (c.tipo === 'presente') {
    const pulo = -Math.abs(Math.sin(tempo * 2 + c.x)) * 3;
    traco(retPts(x - 14 * s / 1.4, y - 24 * s / 1.4 + pulo, 28 * s / 1.4, 24 * s / 1.4, 10), { fill: '#e86a8a', larg: 2 });
    risco(x, y - 24 * s / 1.4 + pulo, x, y + pulo, { larg: 3, cor: '#f8d030' });
    traco([[x, y - 24 * s / 1.4 + pulo], [x - 9, y - 32 * s / 1.4 + pulo], [x - 3, y - 25 * s / 1.4 + pulo], [x + 3, y - 25 * s / 1.4 + pulo], [x + 9, y - 32 * s / 1.4 + pulo]], { fill: '#f8d030', larg: 1.4 });
  } else if (c.tipo === 'cura' && c.desenho === 'poca') {
    // poça do oásis
    traco(oval(x, y - 6, 70, 18, 16), { fill: '#6ab8e8', larg: 2.2 });
    for (let i = 0; i < 3; i++) { const k = (tempo * 0.6 + i / 3) % 1; ctx.globalAlpha = 1 - k; traco(oval(x - 20 + i * 20, y - 6, 6 + k * 14, 2 + k * 4, 10), { fechado: true, larg: 1, cor: '#fff' }); ctx.globalAlpha = 1; }
  }
}

// ---- mochila e loja (janelas por cima do mundo) ----
let janela = null;   // { tipo: 'mochila' | 'loja', sel, lista }
function abrirMochila() { janela = { tipo: 'mochila', sel: 0 }; rabiscoSom(0.08, 1800, 0.08); }
function abrirLoja(lista) { janela = { tipo: 'loja', sel: 0, lista }; rabiscoSom(0.08, 1800, 0.08); }
function listaJanela() { return janela.tipo === 'loja' ? janela.lista : ORDEM_ITENS.filter(tem); }
function atualizarJanela() {
  const L = listaJanela();
  if (ap('ArrowUp', 'KeyW')) { janela.sel = (janela.sel + L.length - 1) % Math.max(1, L.length); rabiscoSom(0.04); }
  if (ap('ArrowDown', 'KeyS')) { janela.sel = (janela.sel + 1) % Math.max(1, L.length); rabiscoSom(0.04); }
  if (volta() || (janela.tipo === 'mochila' && apertou.KeyM)) { janela = null; return; }
  if (!deu() || !L.length) return;
  const id = L[janela.sel], it = ITENS[id];
  if (janela.tipo === 'loja') {
    if (G.moedas < it.preco) { janela.aviso = 'Moedas não dão! 🪙'; som(200, 150, 0.1, 'square', 0.04); return; }
    G.moedas -= it.preco; dar(id); salvar(); janela.aviso = `Comprou ${it.nome}!`;
    som(1200, 1600, 0.08, 'square', 0.04); setTimeout(() => som(1600, 2000, 0.1, 'square', 0.04), 80);
  } else {
    if (it.uso === 'cura' && G.pv < G.pvMax) { G.itens[id]--; G.pv = Math.min(G.pvMax, G.pv + it.v); janela.aviso = `+${it.v} PV!`; som(700, 1400, 0.2, 'triangle', 0.06); }
    else if (it.uso === 'pe' && G.pe < G.peMax) { G.itens[id]--; G.pe = Math.min(G.peMax, G.pe + it.v); janela.aviso = `+${it.v} PE!`; som(500, 1000, 0.2, 'sine', 0.06); }
    else janela.aviso = it.chave ? 'Esse é um item especial, fica guardado.' : (it.uso === 'cura' || it.uso === 'pe') ? 'Já tá cheio!' : 'Esse só dá pra usar na batalha!';
    if (!tem(id)) janela.sel = Math.max(0, janela.sel - 1);
    salvar();
  }
}
function desenharJanela() {
  const L = listaJanela(), x = 230, y = 70, w = 500, h = 400;
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 0, W, H);
  SAL = 200; TRACO = '#2b2b2b';
  traco(retPts(x, y, w, h, 30), { fill: '#fffdf2', larg: 2.6, alfa: 1 });
  traco(retPts(x + 20, y - 22, 220, 40, 20), { fill: janela.tipo === 'loja' ? '#f8d030' : '#9ad08a', larg: 2, alfa: 1 });
  escreve(janela.tipo === 'loja' ? '🛒 LOJA DO MEOWTH' : '🎒 MOCHILA', x + 130, y - 2, 26);
  desItem('moeda', x + w - 90, y + 26, 1.4); escreve(`${G.moedas}`, x + w - 70, y + 26, 24, { alinha: 'left' });
  if (!L.length) escreve('(vazia)', x + w / 2, y + 120, 26, { cor: '#888' });
  L.forEach((id, i) => {
    const it = ITENS[id], ly = y + 70 + i * 40, sel = i === janela.sel;
    if (sel) { SAL = 210 + Math.floor(tempo * 3); traco(retPts(x + 16, ly - 18, w - 32, 36, 30), { fill: '#fff6c0', larg: 2, cor: '#d8334a' }); }
    desItem(id, x + 40, ly, 1.2);
    escreve(it.nome, x + 64, ly, 22, { alinha: 'left', cor: sel ? '#d8334a' : '#2b2b2b' });
    escreve(janela.tipo === 'loja' ? `${it.preco} 🪙` : `x${G.itens[id]}`, x + w - 40, ly, 22, { alinha: 'right' });
  });
  const id = L[janela.sel];
  if (id) escreve(ITENS[id].diz, x + w / 2, y + h - 52, 21, { cor: '#3a5a9a' });
  if (janela.aviso) escreve(janela.aviso, x + w / 2, y + h - 80, 22, { cor: '#d8334a' });
  escreve(janela.tipo === 'loja' ? '↑↓ escolhe · ESPAÇO compra · X sai' : '↑↓ escolhe · ESPAÇO usa · X ou M fecha', x + w / 2, y + h - 22, 19, { cor: '#6b6b6b' });
}
