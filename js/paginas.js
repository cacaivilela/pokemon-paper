// POKÉMON PAPER — coisas que TODAS as páginas usam: chão de gelo, vento, neve, nevasca, fundo do mar,
// escuridão, folhas na frente da tela, onde você acorda quando perde e o texto de fim de cada página.
// O jogo vai ter 18 PÁGINAS. Cada página nova = um arquivo js/paginaN.js que só põe dados aqui.

const DECOR = {};          // DECOR.tipo = (x, y, s, extra, d) => desenha
const DESENHO_COISA = {};  // desenho de lugar de descanso (fogueira, concha...)

const RESPAWN = {
  1: { area: 'vila', x: 230, quem: { amigo: 0, x: 0 }, falas: ['Ei, {eu}! Você amassou feio... Te trouxe pra casa e cuidei de você.', 'Tenta de novo! Lembra de DEFENDER na hora do  !'] },
  2: { area: 'oasis', x: 760, quem: { esp: 'sandshrew' }, falas: ['Ei! Achei você desmaiado na areia e te trouxe pro OÁSIS.', 'Descansa aqui e tenta de novo! Dá pra comprar itens com o MEOWTH.'] },
};
const FIM_TEXTO = {
  1: ['Você acordou o SNORLAX e abriu o caminho!', 'Segue pela floresta: a PÁGINA 2 é o DESERTO DOS TRAPINCH!'],
  2: ['Você venceu o CACTURNE, o espantalho do deserto!', 'Segue pelo vale: a PÁGINA 3 é a MONTANHA DE GELO!'],
};

// itens novos das páginas de cima
Object.assign(ITENS, {
  lum:        { nome: 'FRUTA LUM',      diz: 'cura 25 PV',                    preco: 50, uso: 'cura', v: 25 },
  melouro:    { nome: 'MEL DOURADO',    diz: '+10 PE',                        preco: 35, uso: 'pe', v: 10 },
  superbomba: { nome: 'SUPER BOMBA',    diz: '7 de dano em TODOS os inimigos', preco: 45, uso: 'todos', v: 7 },
  gorro:      { nome: 'GORRO DE LÃ',    diz: 'esquenta: dá pra atravessar a NEVASCA', chave: true },
});
ORDEM_ITENS.splice(0, ORDEM_ITENS.length, 'oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo', 'oculos', 'gorro');
const _desItemVelho = desItem;
desItem = function (id, x, y, s = 1) {
  if (id === 'lum') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 77; traco(oval(0, 2, 8, 8, 10), { fill: '#7ad84a', larg: 1.5 }); traco([[0, -5], [-6, -11], [-7, -5]], { fill: '#3a8a3a', larg: 1.1 }); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-3, -1, 2, 0, 7); ctx.fill(); ctx.restore(); return; }
  if (id === 'melouro') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 78; traco(retPts(-7, -6, 14, 15, 7), { fill: '#ffd84a', larg: 1.5 }); traco(retPts(-8, -10, 16, 5, 8), { fill: '#d8a800', larg: 1.3 }); escreve('★', 0, 2, 10, { cor: '#a87800' }); ctx.restore(); return; }
  if (id === 'superbomba') { ctx.save(); ctx.translate(x, y); ctx.scale(s * 1.2, s * 1.2); _desItemVelho('bomba', 0, 0, 1); escreve('!', 0, 2, 9, { cor: '#e3364a' }); ctx.restore(); return; }
  if (id === 'gorro') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); SAL = 79; traco([[-10, 6], [-9, -4], [0, -10], [9, -4], [10, 6]], { fill: '#e3364a', larg: 1.5 }); traco(retPts(-11, 3, 22, 6, 8), { fill: '#fff', larg: 1.3 }); bolinha(0, -12, 3.5, '#fff'); ctx.restore(); return; }
  _desItemVelho(id, x, y, s);
};

// ---------------- chão de gelo (escorrega) e vento ----------------
function naGelo() { return (AREAS[G.area].gelo || []).some(([a, b]) => eu.x > a && eu.x < b); }
function ventoAgora() {
  const A = AREAS[G.area]; if (!A.vento) return 0;
  const ciclo = tempo % 5; return ciclo > 3.2 ? -A.vento * Math.sin((ciclo - 3.2) / 1.8 * Math.PI) : 0;
}
function velX(mx) {
  const A = AREAS[G.area];
  let v;
  if (naGelo()) {
    eu.vx = (eu.vx || 0) + mx * 380 * DT;
    eu.vx *= Math.pow(0.55, DT);
    eu.vx = Math.max(-300, Math.min(300, eu.vx));
    v = eu.vx; eu.escorrega = Math.abs(v) > 30;
  } else { v = mx * 230 * (A.mar ? 0.75 : 1); eu.vx = v; eu.escorrega = false; }
  return v + ventoAgora();
}
function desenharGelo(cam) {
  for (const [a, b] of AREAS[G.area].gelo || []) {
    const x1 = a - cam, x2 = b - cam; if (x2 < 0 || x1 > W) continue;
    SAL = a | 0; const top = CHAO + 26, bot = H - 4;
    traco([[x1 + 30, top], [x2 - 30, top], [x2 + 10, bot], [x1 - 10, bot]], { fill: '#d4eefa', larg: 2, cor: '#7ab8d8' });
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.beginPath();
    for (let x = a + 40; x < b - 40; x += 90) { const px = x - cam, py = top + 30 + (x * 7 % 140); ctx.moveTo(px, py); ctx.lineTo(px + 26, py - 8); }
    ctx.stroke();
  }
}

// ---------------- bloqueio do clima (areia sem óculos, nevasca sem gorro) ----------------
function atualizarTempestade() {
  const A = AREAS[G.area], b = A.bloqueio;
  if (!b || tem(b.item)) return;
  if (eu.x > b.x) { eu.x = b.x; eu.vx = 0; eu.inv = 0; if (!dialogo) abrirDialogo({}, b.falas); }
}

// ---------------- o clima desenhado por cima do mundo ----------------
function chuvaRiscos(n, vel, ang, cor, larg, comp) {
  ctx.strokeStyle = cor; ctx.lineWidth = larg; ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const sx = ((h2(i, 5) * W * 2 - tempo * vel * (0.7 + h2(5, i) * 0.6)) % (W + 100) + W + 100) % (W + 100) - 50;
    const sy = (h2(i, 6) * H + tempo * vel * ang * (0.6 + h2(i, 8))) % H;
    ctx.moveTo(sx, sy); ctx.lineTo(sx + comp, sy + comp * ang);
  }
  ctx.stroke();
}
function desenharClima(cam) {
  const A = AREAS[G.area];
  if (A.folhas) {
    // folhas gigantes na frente da tela (selva)
    for (let i = 0; i < 6; i++) {
      const fx = ((i * 380 - cam * 1.25) % (W + 400) + W + 400) % (W + 400) - 200, emCima = i % 2 === 0;
      const fy = emCima ? -10 : H + 10, d = emCima ? 1 : -1;
      SAL = 400 + i;
      traco([[fx - 90, fy], [fx - 40, fy + d * 70], [fx + 20, fy + d * 95], [fx + 80, fy + d * 60], [fx + 110, fy]], { fill: i % 3 ? '#4a9a3a' : '#5ab04a', larg: 2.2 });
      risco(fx - 70, fy, fx + 60, fy + d * 60, { larg: 1.2, cor: '#2a6a2a' });
    }
  }
  if (A.mar) {
    ctx.fillStyle = 'rgba(20,70,150,0.35)'; ctx.fillRect(0, 0, W, H);
    // bolhas subindo
    for (let i = 0; i < 26; i++) {
      const bx = ((h2(i, 11) * 2400 - cam * 0.6) % W + W) % W, by = H - ((tempo * (30 + h2(11, i) * 40) + h2(i, 12) * H) % (H + 40));
      ctx.strokeStyle = 'rgba(220,245,255,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(bx + Math.sin(tempo * 2 + i) * 6, by, 3 + h2(i, 13) * 5, 0, 7); ctx.stroke();
    }
    // raios de luz lá de cima
    if (!A.escuro || A.escuro < 0.5) for (let i = 0; i < 4; i++) {
      const lx = ((i * 300 - cam * 0.2) % (W + 200) + W + 200) % (W + 200) - 100;
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + 80, 0); ctx.lineTo(lx + 180, H); ctx.lineTo(lx + 60, H); ctx.fill();
    }
  }
  if (A.noite) { ctx.fillStyle = 'rgba(25,30,80,0.5)'; ctx.fillRect(0, 0, W, H); }
  if (A.escuro || A.noite) {
    const esc = A.escuro || 0;
    if (esc) {
      // só enxerga perto (no fundo do mar). A luz do CHINCHOU ajuda.
      const ex = eu.x - cam, ey = telaY(eu.z) - 30, raio = (G.flags.luz_chinchou ? 260 : 150);
      ctx.save();
      const g = ctx.createRadialGradient(ex, ey, raio * 0.3, ex, ey, raio);
      g.addColorStop(0, 'rgba(5,10,30,0)'); g.addColorStop(1, `rgba(5,10,30,${esc})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    } else {
      const ex = eu.x - cam, ey = telaY(eu.z) - 30;
      const g = ctx.createRadialGradient(ex, ey, 10, ex, ey, 170);
      g.addColorStop(0, 'rgba(255,240,200,0.22)'); g.addColorStop(1, 'rgba(255,240,200,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
  }
  if (A.noite) {
    SAL = 300; traco(oval(780 - cam * 0.03, 70, 34, 34, 16), { fill: '#fdf6d0', larg: 2, cor: '#e8e0a0' });
    for (let i = 0; i < 30; i++) {
      const sx = ((h2(i, 1) * 2000 - cam * 0.05) % W + W) % W, sy = h2(1, i) * 220;
      ctx.globalAlpha = 0.5 + Math.sin(tempo * 3 + i) * 0.4; escreve('✦', sx, sy, 10 + h2(i, 3) * 8, { cor: '#fdf6d0' }); ctx.globalAlpha = 1;
    }
  }
  if (A.tempestade) {
    const forte = !tem('oculos');
    ctx.fillStyle = forte ? 'rgba(220,180,100,0.55)' : 'rgba(220,180,100,0.2)'; ctx.fillRect(0, 0, W, H);
    chuvaRiscos(forte ? 160 : 70, 600, 0.15, 'rgba(150,110,40,0.6)', 1.5, 26);
    if (!forte) desItem('oculos', W - 40, 120, 1.5);
  }
  if (A.neve) {
    // flocos de neve caindo devagar
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 60; i++) {
      const fx = ((h2(i, 21) * 2400 - cam * 0.4 + Math.sin(tempo + i) * 20) % W + W) % W, fy = (h2(21, i) * H + tempo * (30 + h2(i, 22) * 30)) % H;
      ctx.beginPath(); ctx.arc(fx, fy, 1.5 + h2(i, 23) * 2.5, 0, 7); ctx.fill();
    }
  }
  if (A.nevasca) {
    const forte = !tem('gorro');
    ctx.fillStyle = forte ? 'rgba(240,248,255,0.6)' : 'rgba(240,248,255,0.25)'; ctx.fillRect(0, 0, W, H);
    chuvaRiscos(forte ? 170 : 80, 650, 0.35, 'rgba(255,255,255,0.9)', 2, 18);
    if (!forte) desItem('gorro', W - 40, 120, 1.6);
  }
  if (A.vento) {
    const v = -ventoAgora();
    if (v > 20) { ctx.globalAlpha = Math.min(1, v / A.vento); chuvaRiscos(40, 900, 0.02, 'rgba(120,150,200,0.7)', 2, 50); ctx.globalAlpha = 1; escreve('💨 VENTO!', W / 2, 150, 28, { cor: '#5a7ab0', contorno: '#fff' }); }
  }
}

// lugares de descanso com desenho próprio
const _desenharCoisaVelha = desenharCoisa;
desenharCoisa = function (c, x, y, s) {
  if (c.desenho && DESENHO_COISA[c.desenho]) { SAL = c.x | 0; DESENHO_COISA[c.desenho](x, y, s); return; }
  _desenharCoisaVelha(c, x, y, s);
};
