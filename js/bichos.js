// POKÉMON PAPER — os bichos desenhados a lápis. Cada um é desenhado em volta de (0,0),
// virado pra DIREITA (o jogo espelha quando anda pra esquerda). Uns 40 px de altura.

const PRETO = '#222';

// ===================== OS 4 QUE VOCÊ PODE SER =====================
function desPikachu(t, passo) {
  const Y = '#f8d030', pe = Math.sin(passo) * 2;
  traco([[-8, 6], [-17, 1], [-12, -4], [-24, -13], [-16, -19], [-9, -8], [-5, 0]], { fill: Y });
  traco([[-9, 6], [-12, 3], [-8, 1]], { fill: '#a8642a', larg: 1.2 });
  traco([[-6, -14], [-13, -33], [-1, -17]], { fill: Y });
  traco([[-10.5, -26], [-13, -33], [-7, -27]], { fill: PRETO, larg: 1.2 });
  traco([[6, -16], [12, -34], [12, -15]], { fill: Y });
  traco([[10, -28], [12, -34], [12.5, -27]], { fill: PRETO, larg: 1.2 });
  traco(oval(-5, 16 + pe, 4, 2.5, 8), { fill: Y, larg: 1.4 });
  traco(oval(6, 16 - pe, 4, 2.5, 8), { fill: Y, larg: 1.4 });
  traco(oval(0, 7, 11, 10), { fill: Y });
  traco([[-4, -2], [-8, -1], [-4, -3.5], [-6, -6]], { fill: '#a8642a', larg: 1.2, semLinha: true, alfa: 0.5 });
  traco(oval(3, -8, 12.5, 10), { fill: Y });
  olho(0, -10, 2.2, 2.4); olho(9, -10, 2.2, 2.4);
  traco(oval(-5, -4, 3, 2.4, 8), { fill: '#e8473a', larg: 1, treme: 0.4 });
  traco(oval(13, -4, 3, 2.4, 8), { fill: '#e8473a', larg: 1, treme: 0.4 });
  traco([[2.5, -5], [4.2, -3.6], [5.6, -5], [7, -3.6], [8.5, -5]], { fechado: false, larg: 1.3, treme: 0.35 });
  risco(8, 5, 13, 1, { larg: 1.6 });
}

function desCharmander(t, passo) {
  const C = '#f39a3c', pe = Math.sin(passo) * 2;
  traco([[-6, 9], [-15, 6], [-21, -2], [-22, -9]], { fechado: false, larg: 5.5, cor: TRACO });
  traco([[-6, 9], [-15, 6], [-21, -2], [-22, -9]], { fechado: false, larg: 3, cor: C, treme: 0.3 });
  const f = 1 + Math.sin(t * 25) * 0.15;
  traco([[-27, -10], [-25, -20 * f], [-22, -15], [-20, -25 * f], [-17, -12], [-22, -7]], { fill: '#f5492a', larg: 1.4 });
  traco([[-24, -11], [-22, -17 * f], [-19, -11]], { fill: '#ffd23a', larg: 1, semLinha: true });
  traco(oval(-5, 17 + pe, 4.5, 2.6, 8), { fill: C, larg: 1.4 });
  traco(oval(6, 17 - pe, 4.5, 2.6, 8), { fill: C, larg: 1.4 });
  traco(oval(0, 6, 10, 11), { fill: C });
  traco(oval(3, 8, 5.5, 7), { fill: '#f7e09a', larg: 1.2 });
  traco(oval(4, -9, 11, 10), { fill: C });
  olho(2, -11, 2, 3); olho(10, -11, 2, 3);
  traco([[6, -4], [10, -3], [14, -5]], { fechado: false, larg: 1.3, treme: 0.35 });
  risco(8, 3, 13, 0, { larg: 1.8 });
}

function desSquirtle(t, passo) {
  const B = '#7cc6e8', pe = Math.sin(passo) * 2;
  traco(oval(-14, 8, 6, 5.5, 12), { fill: B });
  traco([[-14, 8], [-12, 7], [-13, 5], [-16, 6], [-17, 9]], { fechado: false, larg: 1.1 });
  traco(oval(-5, 17 + pe, 4.5, 2.6, 8), { fill: B, larg: 1.4 });
  traco(oval(6, 17 - pe, 4.5, 2.6, 8), { fill: B, larg: 1.4 });
  traco(oval(-3, 5, 11.5, 11.5), { fill: '#b9773a' });
  risco(-12, 0, -7, 3, { larg: 1 }); risco(-11, 10, -6, 8, { larg: 1 });
  traco(oval(2, 6, 9, 10), { fill: B });
  traco(oval(5, 8, 5, 7), { fill: '#f2dc8c', larg: 1.2 });
  risco(1, 5, 9, 5, { larg: 0.9 }); risco(1, 9, 9, 9, { larg: 0.9 });
  traco(oval(4, -9, 11.5, 10), { fill: B });
  olho(2, -11, 2.2, 3, '#6a2414'); olho(10, -11, 2.2, 3, '#6a2414');
  traco([[4, -4], [8, -2.5], [13, -5]], { fechado: false, larg: 1.3, treme: 0.35 });
}

function desBulbasaur(t, passo) {
  const T = '#6fc8a8', pe = Math.sin(passo) * 1.8;
  for (const [x, d] of [[-9, pe], [-2, -pe], [5, pe], [11, -pe]]) traco(oval(x, 15 + d, 3.5, 3, 8), { fill: T, larg: 1.3 });
  traco(oval(0, 6, 14, 9), { fill: T });
  traco(oval(-4, -6, 10, 9.5), { fill: '#4c9a4a' });
  risco(-4, -15, -4, 1, { larg: 1 }); risco(-12, -8, -5, -1, { larg: 1 }); risco(4, -9, -3, -1, { larg: 1 });
  traco(oval(-8, 8, 2.5, 2, 6), { fill: '#3e8a72', semLinha: true }); traco(oval(2, 11, 2, 1.6, 6), { fill: '#3e8a72', semLinha: true });
  traco([[4, -8], [5, -15], [9, -9]], { fill: T, larg: 1.4 });
  traco([[13, -8], [17, -14], [18, -6]], { fill: T, larg: 1.4 });
  traco(oval(10, 0, 10, 8.5), { fill: T });
  traco(oval(13, -4, 2, 1.6, 6), { fill: '#3e8a72', semLinha: true });
  olho(7, 0, 2, 2.4, '#c8303a'); olho(15, 0, 2, 2.4, '#c8303a');
  traco([[8, 5], [12, 6.5], [17, 4]], { fechado: false, larg: 1.3, treme: 0.35 });
}

const ESPECIES = {
  pikachu:    { nome: 'PIKACHU',    des: desPikachu,    cor: '#f8d030', tiro: 'raio',  municao: 8,  dano: 1, recuo: -70,  atravessa: false, grito: [1300, 700],
                fala: 'Choque do Trovão pra baixo!' },
  charmander: { nome: 'CHARMANDER', des: desCharmander, cor: '#f39a3c', tiro: 'brasa', municao: 6,  dano: 2, recuo: -60,  atravessa: false, grito: [500, 900],
                fala: 'Brasa forte, mata pedra rápido!' },
  squirtle:   { nome: 'SQUIRTLE',   des: desSquirtle,   cor: '#7cc6e8', tiro: 'bolha', municao: 10, dano: 1, recuo: -130, atravessa: false, grito: [700, 1100],
                fala: 'Bolhas seguram a queda!' },
  bulbasaur:  { nome: 'BULBASAUR',  des: desBulbasaur,  cor: '#6fc8a8', tiro: 'folha', municao: 7,  dano: 1, recuo: -70,  atravessa: true,  grito: [400, 300],
                fala: 'Folha Navalha atravessa todo mundo!' },
};
const ORDEM = ['pikachu', 'charmander', 'squirtle', 'bulbasaur'];

// ===================== OS INIMIGOS =====================
function desZubat(t, e) {
  const a = Math.sin(t * 16 + e.fase);
  for (const s of [-1, 1]) {
    traco([[s * 5, -2], [s * 18, -12 + a * 8], [s * 27, -4 + a * 6], [s * 21, 2 + a * 3], [s * 25, 8 + a * 2], [s * 13, 5], [s * 6, 5]], { fill: '#9a6ad0' });
    risco(s * 8, 2, s * 20, -6 + a * 6, { larg: 1 });
    traco([[s * 3, -8], [s * 8, -20], [s * 7, -6]], { fill: '#5a8fd8', larg: 1.4 });
    risco(s * 3, 9, s * 5, 17, { larg: 2.5, cor: '#9a6ad0' });
  }
  traco(oval(0, 0, 8, 10), { fill: '#5a8fd8' });
  traco(oval(0, 3, 4.5, 3.5, 10), { fill: '#5a1a3a', larg: 1.3 });
  traco([[-3, 0.5], [-2, 3.5], [-1, 0.5]], { fill: '#fff', larg: 0.8, treme: 0.2 });
  traco([[1, 0.5], [2, 3.5], [3, 0.5]], { fill: '#fff', larg: 0.8, treme: 0.2 });
}

function desGeodude(t, e) {
  const b = Math.sin(t * 3 + e.fase) * 2;
  for (const s of [-1, 1]) {
    risco(s * 12, 2, s * 19, 4 + b, { larg: 5, cor: TRACO });
    risco(s * 12, 2, s * 19, 4 + b, { larg: 3, cor: '#a8a08f', treme: 0.3 });
    traco(oval(s * 23, 4 + b, 7, 6, 10), { fill: '#a8a08f' });
    risco(s * 20, 1 + b, s * 20, 7 + b, { larg: 0.9 }); risco(s * 23, 0 + b, s * 23, 8 + b, { larg: 0.9 });
  }
  traco(oval(0, 0, 15, 13, 11), { fill: '#a8a08f' });
  risco(-10, -6, -6, -2, { larg: 1 }); risco(8, 6, 12, 2, { larg: 1 }); risco(-2, 8, 2, 11, { larg: 1 });
  traco([[-9, -6], [-2, -4], [-3, -2], [-9, -4]], { fill: PRETO, larg: 1 });
  traco([[9, -6], [2, -4], [3, -2], [9, -4]], { fill: PRETO, larg: 1 });
  olho(-5, -1, 1.6, 2); olho(5, -1, 1.6, 2);
  traco([[-5, 6], [0, 4.5], [5, 6]], { fechado: false, larg: 1.4, treme: 0.3 });
}

function desGastly(t, e, px, py) {
  const aura = oval(0, 0, 21 + Math.sin(t * 5) * 2, 20, 18);
  traco(aura, { fill: 'rgba(160,90,200,0.45)', cor: 'rgba(120,60,160,0.7)', larg: 1.4, treme: 3 });
  traco(oval(0, 0, 12, 12), { fill: '#3a2848' });
  const ang = Math.atan2(py - e.y, px - e.x), ox = Math.cos(ang) * 1.5, oy = Math.sin(ang) * 1.5;
  for (const s of [-1, 1]) {
    traco([[s * 2, -7], [s * 9, -6], [s * 8, -1], [s * 3, -2]], { fill: '#fff', larg: 1, treme: 0.4 });
    ctx.fillStyle = PRETO; ctx.beginPath(); ctx.arc(s * 6 + ox, -4 + oy, 1.7, 0, 7); ctx.fill();
  }
  traco([[-7, 3], [7, 3], [5, 8], [0, 9.5], [-5, 8]], { fill: '#d0466a', larg: 1.2 });
  traco([[-5, 3], [-4, 6], [-3, 3]], { fill: '#fff', larg: 0.7, treme: 0.2 });
  traco([[3, 3], [4, 6], [5, 3]], { fill: '#fff', larg: 0.7, treme: 0.2 });
}

function desVoltorb(t, e) {
  const pisca = e.pavio != null && Math.floor(t * (e.pavio < 0.4 ? 24 : 10)) % 2 === 0;
  ctx.save(); ctx.rotate(e.giro || 0);
  traco(oval(0, 0, 13, 13), { fill: pisca ? '#ffffff' : '#f4f4f4' });
  const cima = []; for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI; cima.push([Math.cos(a) * 13, Math.sin(a) * 13]); }
  traco(cima, { fill: pisca ? '#ffef5a' : '#e34a3c' });
  risco(-13, 0, 13, 0, { larg: 1.6 });
  ctx.restore();
  traco([[-9, -5], [-3, -3], [-4, -1], [-9, -2]], { fill: '#fff', larg: 1 });
  traco([[9, -5], [3, -3], [4, -1], [9, -2]], { fill: '#fff', larg: 1 });
  ctx.fillStyle = PRETO; ctx.fillRect(-6.5, -3.5, 2, 2); ctx.fillRect(4.5, -3.5, 2, 2);
}

const INIMIGOS = {
  zubat:   { des: desZubat,   r: 14, vida: 1, pisavel: true },
  geodude: { des: desGeodude, r: 16, vida: 2, pisavel: false }, // pedra: pisar machuca!
  gastly:  { des: desGastly,  r: 15, vida: 1, pisavel: true },
  voltorb: { des: desVoltorb, r: 13, vida: 1, pisavel: true },
};

// ===================== FRUTAS E TIROS =====================
function desFruta(t, f) {
  const cor = f.oran ? '#3a6fd8' : '#d8334a';
  const y = Math.sin(t * 3 + f.fase) * 2;
  traco(oval(0, y, 6.5, 6, 10), { fill: cor, larg: 1.5 });
  traco([[0, y - 6], [5, y - 11], [7, y - 7]], { fill: '#5aa84a', larg: 1.1 });
  ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-2, y - 2, 1.5, 0, 7); ctx.fill();
}

function desTiro(t, p) {
  if (p.tipo === 'raio') {
    traco([[-3, -16], [4, -8], [-3, -2], [4, 6], [-1, 16]], { fechado: false, larg: 6, cor: TRACO });
    traco([[-3, -16], [4, -8], [-3, -2], [4, 6], [-1, 16]], { fechado: false, larg: 3.5, cor: '#f8d030', treme: 0.5 });
  } else if (p.tipo === 'brasa') {
    const f = 1 + Math.sin(t * 30) * 0.2;
    traco([[-6, -4], [-4, -14 * f], [0, -8], [3, -16 * f], [6, -3], [0, 8]], { fill: '#f5492a', larg: 1.5 });
    traco([[-3, -1], [0, -8], [3, -1], [0, 4]], { fill: '#ffd23a', semLinha: true });
  } else if (p.tipo === 'bolha') {
    traco(oval(0, 0, 8, 8, 12), { fill: 'rgba(140,210,245,0.55)', cor: '#3a8ac0', larg: 1.5 });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-3, -3, 2, 0, 7); ctx.fill();
  } else {
    ctx.save(); ctx.rotate(t * 14);
    traco([[-9, 0], [-3, -5], [6, -4], [10, 0], [4, 4], [-3, 4]], { fill: '#5aa84a', larg: 1.5 });
    risco(-8, 0, 9, 0, { larg: 0.9 });
    ctx.restore();
  }
}

// ===================== MORADORES NOVOS (jogo de andar) =====================
function desPidgey(t, a) {
  const M = '#c08a4a', pe = Math.sin(a.passo || 0) * 2;
  traco([[-9, 2], [-20, -2], [-18, 4], [-21, 8], [-9, 9]], { fill: '#8a5a2a' });
  risco(-5, 15 + pe, -5, 19 + pe, { larg: 1.6, cor: '#d88a8a' }); risco(4, 15 - pe, 4, 19 - pe, { larg: 1.6, cor: '#d88a8a' });
  traco(oval(0, 5, 11, 10), { fill: M });
  traco(oval(4, 6, 6, 7), { fill: '#f2dcaa', larg: 1.2 });
  traco(oval(-3, 4, 8, 5, 12, 0.4), { fill: '#8a5a2a', larg: 1.3 });
  traco([[-2, -14], [-6, -22], [2, -16], [1, -23], [6, -16]], { fill: M, larg: 1.4 });
  traco(oval(5, -9, 9.5, 8), { fill: M });
  traco(oval(8, -7, 5, 4, 10), { fill: '#f2dcaa', semLinha: true });
  traco([[13, -9], [19, -6.5], [13, -4.5]], { fill: '#8a8a8a', larg: 1.2 });
  risco(3, -11, 12, -10, { larg: 1.8 });
  olho(8, -10, 1.6, 1.9);
}

function desRattata(t, a) {
  const R = '#9a6ab0', pe = Math.sin(a.passo || 0) * 2;
  traco([[-12, 6], [-20, 2], [-24, -6], [-20, -12], [-16, -8]], { fechado: false, larg: 1.8 });
  for (const [x, d] of [[-8, pe], [7, -pe]]) traco(oval(x, 14 + d, 4, 2.5, 8), { fill: R, larg: 1.3 });
  traco(oval(-1, 5, 13, 9), { fill: R });
  traco(oval(3, 9, 7, 4.5), { fill: '#f2e6c0', larg: 1, semLinha: true });
  traco(oval(4, -12, 4.5, 5.5, 10), { fill: R, larg: 1.4 }); traco(oval(4, -12, 2.5, 3, 8), { fill: '#f2c0c8', semLinha: true });
  traco(oval(13, -13, 4.5, 5.5, 10), { fill: R, larg: 1.4 }); traco(oval(13, -13, 2.5, 3, 8), { fill: '#f2c0c8', semLinha: true });
  traco(oval(10, -2, 10, 8.5), { fill: R });
  olho(11, -5, 2.6, 3, '#c8303a');
  traco(retPts(15, 2, 4, 4, 6), { fill: '#fff', larg: 1, treme: 0.3 });
  risco(17, -1, 25, -3, { larg: 0.8 }); risco(17, 0, 25, 2, { larg: 0.8 });
  bolinha(19.5, -2, 1.3, '#5a3a5a');
}

function desJigglypuff(t, a) {
  const P = '#f7b8c8', pe = Math.sin(a.passo || 0) * 2;
  traco(oval(-6, 15 + pe, 5, 3, 8), { fill: P, larg: 1.3 }); traco(oval(7, 15 - pe, 5, 3, 8), { fill: P, larg: 1.3 });
  traco([[-12, -8], [-14, -22], [-3, -13]], { fill: P }); traco([[-11, -11], [-12.5, -19], [-6, -13]], { fill: '#3a2a3a', semLinha: true });
  traco([[12, -8], [14, -22], [3, -13]], { fill: P }); traco([[11, -11], [12.5, -19], [6, -13]], { fill: '#3a2a3a', semLinha: true });
  traco(oval(0, 0, 15, 15, 18), { fill: P });
  traco([[-3, -15], [0, -10], [5, -13], [3, -8], [-1, -9]], { fechado: false, larg: 1.6 });
  for (const s of [-1, 1]) {
    traco(oval(s * 6, -2, 4.5, 5, 12), { fill: '#fff', larg: 1.3 });
    traco(oval(s * 6 + 0.5, -1, 3, 3.6, 10), { fill: '#3a9aa8', larg: 0.8, treme: 0.3 });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s * 6 - 0.8, -3, 1.3, 0, 7); ctx.fill();
  }
  traco([[-2, 7], [0, 8.5], [2, 7]], { fechado: false, larg: 1.2, treme: 0.3 });
}

function desSnorlax(t, a) {
  const S = '#3c6e7a', C = '#f2e2c0';
  const resp = a.dormindo ? Math.sin(t * 2) * 1.5 : 0;
  traco(oval(-22, 30, 13, 9), { fill: C }); traco(oval(22, 30, 13, 9), { fill: C });
  for (const s of [-1, 1]) for (const k of [-4, 0, 4]) bolinha(s * 22 + k, 31, 1.6, '#b89868', { semLinha: true });
  traco(oval(0, 0 - resp, 40 + resp, 34 + resp, 22), { fill: S });
  traco(oval(2, 6 - resp, 30, 26, 20), { fill: C });
  traco(oval(-36, 4, 9, 14, 12, 0.3), { fill: S }); traco(oval(38, 4, 9, 14, 12, -0.3), { fill: S });
  traco([[-20, -44], [-17, -58], [-9, -48]], { fill: S }); traco([[22, -44], [19, -58], [11, -48]], { fill: S });
  traco(oval(1, -38, 26, 17, 18), { fill: S });
  traco(oval(2, -33, 18, 12, 16), { fill: C });
  if (a.dormindo) { risco(-8, -36, -2, -35, { larg: 1.8 }); risco(6, -35, 12, -36, { larg: 1.8 }); }
  else { olho(-5, -37, 1.6, 3.2); olho(9, -37, 1.6, 3.2); }
  traco([[-5, -28], [2, -25], [9, -28]], { fechado: false, larg: 1.6 });
  traco([[-3, -27.5], [-1.5, -30.5], [0, -27]], { fill: '#fff', larg: 0.8, treme: 0.2 });
  traco([[4, -27], [5.5, -30.5], [7, -27.5]], { fill: '#fff', larg: 0.8, treme: 0.2 });
}

// ===================== PÁGINA 2: DESERTO DOS TRAPINCH =====================
function desMeowth(t, a) {
  const C = '#f4e6c0', pe = Math.sin(a.passo || 0) * 2;
  traco([[-8, 8], [-18, 4], [-22, -8], [-18, -14], [-15, -10]], { fechado: false, larg: 2 });
  traco(oval(-15, -11, 3, 2.5, 8), { fill: '#a8642a', larg: 1.2 });
  traco(oval(-5, 16 + pe, 4.5, 2.5, 8), { fill: C, larg: 1.3 }); traco(oval(6, 16 - pe, 4.5, 2.5, 8), { fill: C, larg: 1.3 });
  traco(oval(0, 7, 9, 10), { fill: C });
  traco([[-9, -14], [-14, -27], [-2, -18]], { fill: C }); traco([[-9.5, -17], [-12, -23], [-5, -18]], { fill: '#5a3a2a', semLinha: true });
  traco([[9, -16], [12, -29], [15, -15]], { fill: C }); traco([[10.5, -18], [12, -25], [13.5, -17]], { fill: '#5a3a2a', semLinha: true });
  traco(oval(3, -8, 13, 10.5), { fill: C });
  traco(oval(3, -17, 4.5, 4, 10), { fill: '#f8d030', larg: 1.4 });
  traco(oval(2, -10, 2.2, 3, 8), { fill: '#fff', larg: 1 }); traco(oval(9, -10, 2.2, 3, 8), { fill: '#fff', larg: 1 });
  risco(2, -12, 2, -8, { larg: 1.4 }); risco(9, -12, 9, -8, { larg: 1.4 });
  traco([[4, -4], [6, -2.5], [8, -4]], { fechado: false, larg: 1.2, treme: 0.3 });
  for (const s of [-1, 1]) { risco(s > 0 ? 15 : -8, -6, s > 0 ? 24 : -16, -8, { larg: 0.9 }); risco(s > 0 ? 15 : -8, -4, s > 0 ? 24 : -16, -2, { larg: 0.9 }); }
}

function desTrapinch(t, a) {
  const L = '#f0904a', mord = a.morde ? Math.abs(Math.sin(t * 10)) * 5 : Math.abs(Math.sin(t * 2)) * 2;
  for (const x of [-7, 0, 7]) traco(oval(x - 6, 15, 3, 3, 7), { fill: L, larg: 1.2 });
  traco(oval(-7, 8, 9, 7), { fill: L });
  traco(oval(2, -4, 17, 15, 18), { fill: L });
  // a bocona: mandíbula de cima e de baixo
  traco([[8, -6 - mord], [22, -10 - mord], [20, -2 - mord * 0.5], [10, -1]], { fill: L, larg: 1.8 });
  traco([[8, 2 + mord], [22, 6 + mord], [20, -1 + mord * 0.5], [10, 0]], { fill: L, larg: 1.8 });
  for (const k of [12, 16]) { traco([[k, -2 - mord * 0.7], [k + 1.5, 1 - mord * 0.3], [k + 3, -2 - mord * 0.7]], { fill: '#fff', larg: 0.8, treme: 0.2 }); }
  bolinha(-2, -11, 2.8, '#222', { larg: 1 });
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-3, -12, 1, 0, 7); ctx.fill();
  risco(-10, 0, -5, 3, { larg: 0.9 });
}

function desSandshrew(t, a) {
  // a.alola = SANDSHREW DE ALOLA (gelo): casco branco-azulado com placas azuis
  const Y = a.alola ? '#dceef8' : '#e8c860', P = a.alola ? '#5a8ac8' : '#a07a2a', B = a.alola ? '#ffffff' : '#f6efd8', pe = Math.sin(a.passo || 0) * 2;
  traco([[-10, 6], [-19, 10], [-15, 3]], { fill: a.alola ? '#8ab8e0' : '#b08a3a' });
  traco(oval(-5, 16 + pe, 4.5, 2.5, 8), { fill: B, larg: 1.3 }); traco(oval(6, 16 - pe, 4.5, 2.5, 8), { fill: B, larg: 1.3 });
  traco(oval(-1, 5, 12, 11), { fill: Y });
  for (const y of [-2, 3, 8]) risco(-11, y, -4, y + 1, { larg: 1.1, cor: P });
  if (a.alola) for (const [x, y] of [[-6, -3], [-3, 6], [-9, 9]]) traco([[x - 2.5, y], [x, y - 2.5], [x + 2.5, y], [x, y + 2.5]], { fill: P, larg: 0.8, treme: 0.3 });
  traco(oval(4, 8, 6, 7), { fill: B, larg: 1 });
  traco([[-1, -15], [-6, -22], [4, -16]], { fill: Y });
  traco(oval(5, -8, 11, 9.5), { fill: Y });
  olho(8, -10, 1.6, 2.6, a.alola ? '#2a4a9a' : '#222');
  traco([[13, -6], [16, -5], [13, -3.5]], { fill: '#d88a8a', larg: 0.9 });
  for (const k of [0, 3]) risco(9 + k, 3, 13 + k, 6, { larg: 1.4 });
}

function desCacnea(t, a) {
  const G2 = '#7cbc5a', b = Math.sin(t * 3) * 3;
  risco(-3, 10, -4, 18, { larg: 3 }); risco(4, 10, 5, 18, { larg: 3 });
  for (const s of [-1, 1]) {
    risco(s * 10, 2, s * 20, -2 + b * s, { larg: 2.5 });
    traco(oval(s * 23, -3 + b * s, 6, 6, 10), { fill: G2, larg: 1.5 });
    for (let i = 0; i < 4; i++) { const an = i / 4 * Math.PI * 2; risco(s * 23 + Math.cos(an) * 6, -3 + b * s + Math.sin(an) * 6, s * 23 + Math.cos(an) * 9, -3 + b * s + Math.sin(an) * 9, { larg: 1 }); }
  }
  traco(oval(0, 0, 14, 13, 16), { fill: G2 });
  for (const [x, y] of [[-8, -6], [8, 6], [-6, 7], [9, -5]]) traco([[x - 2, y], [x, y - 2], [x + 2, y], [x, y + 2]], { fill: '#d8e870', larg: 0.8, treme: 0.3 });
  for (let i = 0; i < 5; i++) traco(oval(-6 + i * 3, -14 - (i % 2) * 2, 3, 3, 7), { fill: '#f8d030', larg: 1 });
  bolinha(-4, -2, 2.2, '#222'); bolinha(4, -2, 2.2, '#222');
  traco(oval(0, 5, 3, 2.2, 8), { fill: '#3a2a2a', larg: 1 });
}

function desCacturne(t, a) {
  const V = '#4c9a5a', E = '#2f6e3e', b = Math.sin(t * 2.2) * 3;
  // pernas finas de espantalho
  traco([[-8, 22], [-10, 46], [-4, 46], [-3, 22]], { fill: V, larg: 1.8 });
  traco([[4, 22], [5, 46], [11, 46], [10, 22]], { fill: V, larg: 1.8 });
  // corpo
  traco([[-14, -18], [14, -18], [16, 24], [8, 28], [0, 22], [-8, 28], [-16, 24]], { fill: V });
  for (const [x, y] of [[-6, -4], [7, 8], [-8, 14]]) traco([[x - 3, y], [x, y - 3], [x + 3, y], [x, y + 3]], { fill: E, larg: 0.8, treme: 0.3 });
  // braços com mãos de espinho
  for (const s of [-1, 1]) {
    traco([[s * 13, -12], [s * 32, -14 + b * s], [s * 32, -8 + b * s], [s * 13, -5]], { fill: V, larg: 1.8 });
    traco(oval(s * 37, -11 + b * s, 7, 7, 10), { fill: V, larg: 1.6 });
    for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2; risco(s * 37 + Math.cos(an) * 7, -11 + b * s + Math.sin(an) * 7, s * 37 + Math.cos(an) * 11, -11 + b * s + Math.sin(an) * 11, { larg: 1.2 }); }
  }
  // cabeça + chapéu
  traco(oval(0, -30, 15, 13, 16), { fill: V });
  traco([[-22, -36], [22, -36], [14, -44], [10, -58], [4, -50], [0, -62], [-4, -50], [-10, -58], [-14, -44]], { fill: E, larg: 2 });
  for (const x of [-9, 0, 9]) traco([[x - 2.5, -42], [x, -46], [x + 2.5, -42], [x, -38]], { fill: '#f8d030', larg: 0.8, treme: 0.3 });
  // olhos amarelos com pupila de losango
  for (const s of [-1, 1]) {
    traco(oval(s * 6, -31, 5, 3.5, 10), { fill: '#f8e040', larg: 1.3 });
    traco([[s * 6 - 1.3, -31], [s * 6, -34], [s * 6 + 1.3, -31], [s * 6, -28]], { fill: '#222', larg: 0.6, treme: 0.2 });
  }
  traco([[-9, -22], [-5, -24], [-2, -21], [2, -24], [5, -21], [9, -23]], { fechado: false, larg: 1.6 });
}

function desEiscue(t, a) {
  const N = '#33407a', pe = Math.sin(a.passo || 0) * 2, treme = a.medo ? Math.sin(t * 40) * 0.8 : 0;
  ctx.translate(treme, 0);
  traco(oval(-5, 18 + pe, 5, 2.5, 8), { fill: '#f8d030', larg: 1.3 }); traco(oval(6, 18 - pe, 5, 2.5, 8), { fill: '#f8d030', larg: 1.3 });
  traco(oval(-12, 5, 3.5, 8, 10, 0.3), { fill: N, larg: 1.5 }); traco(oval(12, 5, 3.5, 8, 10, -0.3), { fill: N, larg: 1.5 });
  traco(oval(0, 6, 11, 13), { fill: N });
  traco(oval(2, 8, 6.5, 9), { fill: '#e8eef8', larg: 1.1 });
  // a cabeça de gelo
  traco(oval(1, -20, 9, 8.5, 14), { fill: '#f2f6ff', larg: 1.3 });
  bolinha(-2, -22, 1.6, '#222', { larg: 0.6 }); bolinha(5, -22, 1.6, '#222', { larg: 0.6 });
  traco([[0, -18], [7, -16.5], [0, -15]], { fill: '#f8d030', larg: 1 });
  traco(retPts(-14, -36, 29, 28, 10), { fill: 'rgba(170,225,250,0.55)', larg: 2, cor: '#5aa8d8' });
  risco(-10, -33, -4, -33, { larg: 1.6, cor: '#fff' }); risco(-11, -30, -11, -24, { larg: 1.6, cor: '#fff' });
  traco([[1, -36], [-1, -42], [3, -46], [7, -43], [4, -40]], { fechado: false, larg: 2.2, cor: N });
}
