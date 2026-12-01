// POKÉMON PAPER — FOGO QUEIMANDO A BORDA DO PAPEL (GROUDON, página 7).
// A folha queima de fora pra dentro: buraco preto onde já queimou, uma linha de brasa laranja que
// pisca, papel tostado (marrom) logo na frente, chamas de verdade subindo da linha e fumaça.
// estado = { L: quanto já queimou (px a partir da borda), alvo: até onde vai queimar }

const FOGO_RES = 3;                                   // 1 pixel do fogo = 3x3 do jogo
const FW = Math.ceil(960 / FOGO_RES), FH = Math.ceil(540 / FOGO_RES);
let fogoCampo = null, fogoPisca = null, fogoCv = null, fogoCtx = null, fogoImg = null;
const fogoChamas = [], fogoFumaca = [];
// sprites prontos (desenhar gradiente novo pra cada chama deixava o jogo lento)
function spriteRadial(paradas) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [k, cor] of paradas) gr.addColorStop(k, cor);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
}
const SPR_CHAMA = spriteRadial([[0, 'rgba(255,240,180,0.55)'], [0.35, 'rgba(255,150,40,0.45)'], [0.7, 'rgba(200,50,10,0.25)'], [1, 'rgba(120,20,0,0)']]);
const SPR_FUMACA = spriteRadial([[0, 'rgba(60,55,50,1)'], [1, 'rgba(60,55,50,0)']]);

function fogoMontar() {
  // ruído "de valor" em várias camadas: deixa a borda queimada torta e natural
  const hash = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const ruido = (x, y, s) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return (a + (b - a) * u) + ((c + (d - c) * u) - (a + (b - a) * u)) * v;
  };
  const fbm = (x, y, s) => { let t = 0, amp = 0.5, f = 1; for (let o = 0; o < 5; o++) { t += ruido(x * f, y * f, s + o) * amp; amp *= 0.5; f *= 2.1; } return t; };
  fogoCampo = new Float32Array(FW * FH); fogoPisca = new Float32Array(FW * FH);
  for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) {
    const x = (i + 0.5) * FOGO_RES, y = (j + 0.5) * FOGO_RES;
    const borda = Math.min(x, 960 - x, y, 540 - y);
    fogoCampo[j * FW + i] = borda + (fbm(x / 90, y / 90, 1) - 0.5) * 70 + (fbm(x / 22, y / 22, 9) - 0.5) * 16;
    fogoPisca[j * FW + i] = fbm(x / 30, y / 30, 20) * 12;
  }
  fogoCv = document.createElement('canvas'); fogoCv.width = FW; fogoCv.height = FH;
  fogoCtx = fogoCv.getContext('2d'); fogoImg = fogoCtx.createImageData(FW, FH);
}

function desenharQueima(q, parado) {
  if (!fogoCampo) fogoMontar();
  if (!parado) q.L += Math.sign(q.alvo - q.L) * Math.min(Math.abs(q.alvo - q.L), DT * 26);   // o fogo anda devagar
  const L = q.L, d = fogoImg.data, frente = [];
  for (let k = 0, p = 0; k < FW * FH; k++, p += 4) {
    const e = fogoCampo[k] - L;
    if (e > 16) { d[p + 3] = 0; continue; }
    if (e < -9) {                       // já queimou: buraco (a mesa escura atrás da folha) com cinza
      const c = 18 + (fogoPisca[k] > 8.5 ? 22 : 0);
      d[p] = c + 6; d[p + 1] = c; d[p + 2] = c - 4; d[p + 3] = 255; continue;
    }
    if (e < -2.5) {                     // carvão: preto com brasinha vermelha que pulsa
      const g = Math.max(0, Math.sin(tempo * 4 + fogoPisca[k]) * 0.5 + 0.2) * (1 + e / 9);
      d[p] = 30 + g * 170; d[p + 1] = 14 + g * 40; d[p + 2] = 8; d[p + 3] = 255; continue;
    }
    if (e < 2.5) {                      // a LINHA DE BRASA: laranja quase amarelo, piscando
      const g = 0.65 + 0.35 * Math.sin(tempo * 11 + fogoPisca[k] * 1.7);
      d[p] = 255; d[p + 1] = 110 + g * 120; d[p + 2] = 20 + g * 60; d[p + 3] = 255;
      if (q.L > 1) frente.push(k); continue;
    }
    const t = (e - 2.5) / 13.5;         // papel tostando: marrom escuro → amarelado → nada
    d[p] = 70 + t * 80; d[p + 1] = 34 + t * 50; d[p + 2] = 8 + t * 20; d[p + 3] = (1 - t) * (1 - t) * 235;
  }
  fogoCtx.putImageData(fogoImg, 0, 0);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(fogoCv, 0, 0, 960, 540);

  // chamas nascem na linha de brasa (mais quando o fogo tá andando)
  const anda = Math.abs(q.alvo - q.L) > 0.5;
  const nasce = Math.min(anda ? 70 : 28, Math.floor(frente.length / (anda ? 12 : 30)));
  for (let n = 0; n < nasce && fogoChamas.length < 400; n++) {
    const k = frente[(Math.random() * frente.length) | 0], x = (k % FW + Math.random()) * FOGO_RES, y = ((k / FW | 0) + Math.random()) * FOGO_RES;
    const vida = 0.35 + Math.random() * 0.55;
    fogoChamas.push({ x, y, vx: (Math.random() - 0.5) * 20, vy: -50 - Math.random() * 70, r: 7 + Math.random() * 12, t: 0, vida, f: Math.random() * 6 });
    if (Math.random() < 0.12 && fogoFumaca.length < 160) fogoFumaca.push({ x, y: y - 20, vx: (Math.random() - 0.5) * 16, vy: -25 - Math.random() * 25, r: 14 + Math.random() * 14, t: 0, vida: 1.6 + Math.random() * 1.4 });
  }
  // fumaça (por baixo das chamas)
  for (let i = fogoFumaca.length - 1; i >= 0; i--) {
    const s = fogoFumaca[i]; s.t += DT; if (s.t > s.vida) { fogoFumaca.splice(i, 1); continue; }
    s.x += (s.vx + Math.sin(tempo * 1.3 + i) * 10) * DT; s.y += s.vy * DT; s.r += DT * 16;
    ctx.globalAlpha = Math.sin(Math.PI * s.t / s.vida) * 0.22;
    ctx.drawImage(SPR_FUMACA, s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
    ctx.globalAlpha = 1;
  }
  // chamas: somam luz (branco-amarelo no meio, laranja, vermelho, some)
  ctx.globalCompositeOperation = 'lighter';
  for (let i = fogoChamas.length - 1; i >= 0; i--) {
    const c = fogoChamas[i]; c.t += DT; if (c.t > c.vida) { fogoChamas.splice(i, 1); continue; }
    const k = c.t / c.vida;
    c.x += (c.vx + Math.sin(tempo * 9 + c.f) * 18) * DT; c.y += c.vy * DT; c.vy -= 60 * DT;
    const r = c.r * (1 - k * 0.7), a = (1 - k) * (k < 0.15 ? k / 0.15 : 1);
    ctx.globalAlpha = a;
    ctx.drawImage(SPR_CHAMA, c.x - r * 0.75, c.y - r * 1.35, r * 1.5, r * 2.7);   // chama é mais alta que larga
  }
  ctx.globalAlpha = 1;
  // brilho quente na borda da tela toda
  if (L > 2) {
    const g = ctx.createRadialGradient(480, 270, 200, 480, 270, 620);
    g.addColorStop(0, 'rgba(255,90,20,0)'); g.addColorStop(1, `rgba(255,90,20,${Math.min(0.22, L / 500)})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 540);
  }
  ctx.restore();
}
// se o fogo já chegou num ponto da tela (pra saber se queimou você)
function fogoChegou(q, x, y) {
  if (!fogoCampo) fogoMontar();
  const i = Math.max(0, Math.min(FW - 1, (x / FOGO_RES) | 0)), j = Math.max(0, Math.min(FH - 1, (y / FOGO_RES) | 0));
  return fogoCampo[j * FW + i] < q.alvo;
}
