// POKÉMON PAPER — LIVRO 2, páginas 2 a 7 (internas 20 a 25). Temas que ele aprovou:
// 2 NAVIO PIRATA AFUNDADO (DHELMISE: âncora, papel pendurado balançando)
// 3 FLORESTA DOS COGUMELOS QUE BRILHAM (SHIINOTIC: escuro, só os cogumelos iluminam; esporos dão sono)
// 4 CIDADE NAS COSTAS DO WAILORD (WAILORD: mergulha e a água sobe no papel; sem ar = perde vida)
// 5 TORRE DE LIVROS GIGANTES (SIGILYPH DOURADO: vira a página e os inimigos vencidos voltam)
// 6 CIDADE DOS FANTOCHES (MR. MIME: paredes invisíveis rebatem seus golpes)
// 7 PIRÂMIDE DOS PIXELS (PORYGON-Z: tela pixelada, números de dano errados)

const NOVOS = (lista) => { for (const [id, nome, pes, des, forca] of lista) { DES[id] = des; PES[id] = pes; NOMES[id] = nome; FORCA[id] = forca; } };
const LOJA_L2 = ['oran', 'sitrus', 'lum', 'mel', 'melouro', 'bomba', 'superbomba', 'borracha', 'lapis', 'gelo', 'bombavoltorb'];
function paginaPadrao(o) {   // monta as 3 áreas + guia + loja + 2 desafios + chefe + coisas + respawn + fim
  const P = o.pag, [a1, a2, a3] = o.areas.map(a => a.id);
  o.areas.forEach((a, i) => {
    AREAS[a.id] = Object.assign({ pagina: P, largura: i === 1 ? 2100 : 1900, papel: ['pautado', 'grade', 'pardo'][i] }, a.dados, {
      saidas: i === 0 ? { esq: { area: o.voltar.area, x: o.voltar.x }, dir: { area: a2, x: 60 } } : i === 1 ? { esq: { area: a1, x: 1840 }, dir: { area: a3, x: 60 } } : { esq: { area: a2, x: 2040 } },
    });
    delete AREAS[a.id].id;
  });
  AREAS[a3].trava = { flag: o.chefe.id, x: 1560 };
  AREAS[a3].proxima = o.proxima ? { flag: o.chefe.id, x: 1800, area: o.proxima.area, txt: o.proxima.txt } : { flag: o.chefe.id, x: 1800, falta: `(A PÁGINA ${P - 17} do LIVRO 2 ainda tá sendo desenhada... o livro 2 vai ter 10 páginas!)` };
  NPCS.push(
    { id: 'guia' + P, area: a1, esp: o.guia.esp, x: 260, z: 110, falas: () => o.guia.falas },
    { id: 'meowth' + P, area: a1, esp: 'meowth', x: 760, z: 60, loja: LOJA_L2, falas: () => o.meowth },
    { id: 'desafioA' + P, area: a2, esp: o.desafios[0].time[0], x: 1050, z: 50, desafio: o.desafios[0] },
    { id: 'desafioB' + P, area: a3, esp: o.desafios[1].time[0], x: 1430, z: 40, desafio: o.desafios[1] },
    { id: o.chefe.id, area: a3, esp: o.chefe.id, x: 1680, z: 60, chefe: P, tam: o.chefe.tam || 1.4,
      falas: () => G.flags[o.chefe.id] ? o.chefe.depois : o.chefe.antes,
      escolha: () => G.flags[o.chefe.id] ? null : { pergunta: `Desafiar o ${NOMES[o.chefe.id]}?`,
        sim: n => abrirDialogo(n, [o.chefe.grito], { fim: () => comecarBatalha(n, [o.chefe.id, ...(o.chefe.junto || [])]) }),
        nao: n => abrirDialogo(n, ['...']) } },
  );
  COISAS.push(
    { tipo: 'cura', desenho: o.cura.desenho, area: a1, x: 1100, z: 125, txt: o.cura.txt },
    { tipo: 'presente', id: 'pp' + P + 'a', area: a1, x: 1750, z: 130, item: 'lum', n: 4 },
    { tipo: 'presente', id: 'pp' + P + 'b', area: a2, x: 1950, z: 125, item: 'superbomba', n: 3 },
    { tipo: 'cura', desenho: o.cura.desenho, area: a3, x: 1300, z: 125, txt: o.cura.txt },
    { tipo: 'presente', id: 'pp' + P + 'c', area: a3, x: 750, z: 20, item: 'bombavoltorb', n: 2 },
  );
  RESPAWN[P] = { area: a1, x: 1000, quem: { esp: o.guia.esp }, falas: o.respawn };
  FIM_TEXTO[P] = o.fim;
}
function* dorL2(e, n, txt) { G.pv = Math.max(0, G.pv - n); e.treme = 0.5; numero(e.x, e.y - 90, n); som(250, 60, 0.25, 'sawtooth', 0.07); if (txt) msg(txt, 1.3); yield* espera(0.9); }
const pertoDeVoce = (x, e, r = 70) => Math.abs(x - e.x) < r;

// =====================================================================================
// PÁGINA 2: NAVIO PIRATA AFUNDADO — DHELMISE
// =====================================================================================
NOVOS([
  ['wailmer', 'WAILMER', 34, (t, a) => {   // igual à arte oficial: bola creme com listras, tampa azul, "dentes" brancos, nadadeiras largas
    const b = Math.sin(t * 2 + (a.fase || 0)) * 2, nad = Math.sin(t * 3 + (a.fase || 0)) * 0.12;
    const AZ = '#2e64a8', CR = '#f6e2b0';
    ctx.translate(0, b - 16);
    // nadadeira de trás
    ctx.save(); ctx.translate(-14, -2); ctx.rotate(-nad); traco([[0, 0], [-16, -4], [-26, 4], [-22, 12], [-10, 10], [0, 8]], { fill: AZ, larg: 1.6 }); ctx.restore();
    // barriga creme com listras curvas
    traco(oval(0, 4, 22, 19, 20), { fill: CR, larg: 1.8 });
    for (const x of [-12, -4, 5, 13]) { ctx.strokeStyle = '#c8a870'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, -4); ctx.quadraticCurveTo(x + (x > 0 ? 3 : -3), 10, x * 0.7, 22); ctx.stroke(); }
    // tampa azul em cima, descendo pro rabo atrás
    traco([[-22, 2], [-20, -10], [-8, -20], [8, -21], [18, -14], [23, -6], [20, -4], [12, -6], [-4, -6], [-16, -2]], { fill: AZ, larg: 1.8 });
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(0, -16, 7, 2.5, 0, 0, 7); ctx.fill();
    // a "boca" branca listrada embaixo da tampa (na frente)
    traco([[4, -6], [20, -4], [17, 2], [4, 0]], { fill: '#ffffff', larg: 1.2 });
    for (let x = 6; x < 19; x += 2.2) risco(x, -5.5, x - 0.4, 0.6, { larg: 0.7 });
    // olhinho e narinas
    bolinha(16, -13, 1.2, '#1b1b1b', { semLinha: true }); bolinha(8, -19, 0.8, '#1b1b1b', { semLinha: true }); bolinha(11, -19.5, 0.8, '#1b1b1b', { semLinha: true });
    // nadadeira da frente, larga
    ctx.save(); ctx.translate(14, 2); ctx.rotate(nad); traco([[0, -4], [16, 2], [28, 12], [24, 18], [14, 16], [4, 8]], { fill: AZ, larg: 1.6 });
    for (const k of [0, 1, 2]) risco(12 + k * 4, 10 + k, 16 + k * 4, 16, { larg: 0.8, cor: '#1e4478' }); ctx.restore();
    // bolhinhas
    for (let i = 0; i < 2; i++) { const k = (t * 1.2 + i / 2) % 1; ctx.globalAlpha = 1 - k; bolinha(8 + i * 3, -24 - k * 16, 1.6, '#8ac8f0'); ctx.globalAlpha = 1; }
  }, { hp: 44, atk: 19, xp: 470 }],
  ['clamperl', 'CLAMPERL', 30, (t, a) => {   // igual à arte oficial: concha azul em pé bem aberta, dentes, pérola rosa dormindo
    const ab = Math.sin(t * 1.5 + (a.fase || 0)) * 0.05;
    const AZ = '#4a72b8', PRETO = '#141820';
    const dentes = (cx, cy, rx, ry, a0, a1, n, prof) => { const p = []; for (let i = 0; i <= n * 2; i++) { const an = a0 + (a1 - a0) * i / (n * 2), r = i % 2 ? 1 : 1 - prof; p.push([cx + Math.cos(an) * rx * r, cy + Math.sin(an) * ry * r]); } return p; };
    // metade de cima (atrás, inclinada pra trás)
    ctx.save(); ctx.translate(0, -2); ctx.rotate(-0.08 + ab);
    const casca = []; for (let i = 0; i <= 16; i++) { const an = Math.PI * 1.02 + i / 16 * Math.PI * 0.96; casca.push([Math.cos(an) * 26 + Math.sin(i * 1.3) * 1.5, -6 + Math.sin(an) * 30]); }
    traco(casca, { fill: AZ, larg: 2 });
    traco(dentes(0, -6, 22, 25, Math.PI * 1.06, Math.PI * 1.94, 6, 0.16), { fill: PRETO, larg: 1.4, cor: '#f6f6f6' });
    ctx.restore();
    // metade de baixo (na frente)
    const baixo = []; for (let i = 0; i <= 12; i++) { const an = i / 12 * Math.PI; baixo.push([Math.cos(an) * 27, 8 + Math.sin(an) * 20 + Math.sin(i * 2.1) * 1.2]); }
    traco(baixo, { fill: AZ, larg: 2 });
    traco(dentes(0, 8, 23, 15, 0.05, Math.PI - 0.05, 5, 0.22), { fill: PRETO, larg: 1.4, cor: '#f6f6f6' });
    // almofadinhas azul-claras segurando a pérola
    for (const [x, y, r] of [[-15, 4, 6], [-8, 9, 6], [0, 11, 6], [8, 9, 6], [15, 4, 6], [-11, 0, 5], [11, 0, 5]]) traco(oval(x, y, r, r * 0.85, 10), { fill: '#a8d0f0', larg: 1.1, cor: '#5a8ab8' });
    // pérola rosa dormindo
    traco(oval(0, -6, 10, 10, 16), { fill: '#f4a8b0', larg: 1.5 });
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(5, -2, 2, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(-3, -12, 1.4, 0, 7); ctx.fill();
    traco([[-6, -7], [-4, -5.5], [-2, -7]], { fechado: false, larg: 1 }); traco([[2, -7], [4, -5.5], [6, -7]], { fechado: false, larg: 1 });
    traco(oval(-1, -2, 1, 1.2, 6), { larg: 0.8 });
    // bolhinhas de sono
    const k = (t * 0.5 + (a.fase || 0)) % 1; ctx.globalAlpha = 1 - k; traco(oval(14 + k * 4, -22 - k * 16, 2 + k * 2, 2 + k * 2, 8), { larg: 0.8, cor: '#8ac8f0' }); ctx.globalAlpha = 1;
  }, { hp: 42, atk: 18, xp: 460, def: 3 }],
  ['frillish', 'FRILLISH', 46, (t, a) => {   // igual à arte oficial: ♂ azul-esverdeado (cara brava) ou ♀ rosa (sorriso e cílios)
    const femea = Math.floor(Math.abs((a.fase || 0) * 10)) % 2 === 1;
    const COR = femea ? '#f4b8d4' : '#7ac8d8', ESC = femea ? '#c888b0' : '#3a8aa0', CLARO = femea ? '#fbe0ee' : '#bfe6ee';
    const b = Math.sin(t * 1.8 + (a.fase || 0)) * 3, ond = Math.sin(t * 2.2 + (a.fase || 0));
    ctx.translate(0, b - 18);
    // tentáculos compridos de baixo
    for (const [x, l, dx] of [[-6, 34, -8], [-2, 40, -2], [2, 40, 3], [6, 34, 9]]) {
      if (femea) { const p = [[x - 3, 6]]; for (let k = 1; k <= 4; k++) p.push([x + dx * k / 4 + (k % 2 ? -4 : 4), 6 + l * k / 4]); p.push([x + 3, 6]); traco(p, { fill: CLARO, larg: 1, cor: ESC }); }
      else traco([[x - 3, 6], [x + dx * 0.6 + ond * 2, 6 + l * 0.6], [x + dx, 6 + l], [x + 3, 6]], { fill: COR, larg: 1, cor: ESC });
    }
    // 2 braços largos pros lados, com a ponta ondulada
    for (const s2 of [-1, 1]) traco([[s2 * 4, 4], [s2 * 20, 0 + ond * s2], [s2 * 34, 2 + ond * 2], [s2 * 38, 8 + ond], [s2 * 30, 10], [s2 * 18, 8], [s2 * 4, 10]], { fill: femea ? CLARO : COR, larg: 1.3, cor: ESC });
    // corpinho fino
    traco([[-4, 2], [4, 2], [3, 14], [-3, 14]], { fill: COR, larg: 1.2, cor: ESC });
    // golinha franzida
    const g = []; for (let i = 0; i <= 8; i++) g.push([-9 + i * 2.25, 1 + (i % 2 ? 3 : 0)]); g.push([9, -1], [-9, -1]); traco(g, { fill: CLARO, larg: 1.1, cor: ESC });
    // cabeça redonda
    traco(oval(0, -12, 13, 12, 18), { fill: COR, larg: 1.8, cor: ESC });
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-5, -19, 4, 2.4, -0.4, 0, 7); ctx.fill();
    traco([[-3, -23], [-4, -29], [-1, -26], [0, -31], [1, -26], [4, -29], [3, -23]], { fill: CLARO, larg: 1, cor: ESC });   // tufinho
    for (const s2 of [-1, 1]) {
      traco(oval(s2 * 4.5, -12, 2.6, 3.4, 8), { fill: '#5a7ad8', larg: 0.8 }); bolinha(s2 * 4.5, -12, 1.4, '#e3364a', { semLinha: true });
      if (femea) { risco(s2 * 7, -14, s2 * 10, -16, { larg: 0.9 }); risco(s2 * 7, -11, s2 * 10, -10, { larg: 0.9 }); }
    }
    if (femea) traco([[-2.5, -6], [0, -4], [2.5, -6]], { fechado: false, larg: 1.1 });
    else traco([[-2, -5], [0, -7], [2, -5]], { fechado: false, larg: 1.1 });
  }, { hp: 43, atk: 19, xp: 465, trava: { chance: 0.25, txt: 'FICOU COM MEDO 👻' } }],
  ['jellicent', 'JELLICENT', 52, (t, a) => {   // igual à arte oficial: ♂ azul (bigodão) ou ♀ rosa (gola de nuvem + boca de coração)
    const femea = Math.floor(Math.abs((a.fase || 0) * 10)) % 2 === 1;
    const COR = femea ? '#f0a8c8' : '#5aaee8', ESC = femea ? '#d888b0' : '#3a8ad0', GOLA = femea ? '#f8eef4' : '#c8e6f8', TENT = femea ? '#f4d8e8' : '#8ac8f0';
    const b = Math.sin(t * 1.6 + (a.fase || 0)) * 3, ond = Math.sin(t * 2 + (a.fase || 0));
    ctx.translate(0, b - 10);
    // braços largos e ondulados pros lados
    for (const s2 of [-1, 1]) traco([[s2 * 8, 22], [s2 * 22, 18 + ond * 2], [s2 * 34, 22 + ond * 3], [s2 * 38, 30 + ond * 2], [s2 * 28, 32], [s2 * 18, 28], [s2 * 6, 30]], { fill: TENT, larg: 1.3, cor: ESC });
    // tentáculos que descem
    for (let i = 0; i < 4; i++) { const x = -9 + i * 6; traco([[x - 2.5, 24], [x + Math.sin(t * 2 + i) * 3, 38 + (i % 2) * 6], [x + 2.5, 24]], { fill: femea ? '#c8b8e0' : COR, larg: 1, cor: ESC }); }
    // cabeça (cúpula)
    traco(oval(0, -6, 22, 22, 20), { fill: COR, larg: 2 });
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-8, -18, 7, 4, -0.4, 0, 7); ctx.fill();
    // coroinha
    traco([[-5, -26], [-6, -34], [-2, -29], [0, -36], [2, -29], [6, -34], [5, -26]], { fill: '#e8eef8', larg: 1.1 });
    // olhos (anel azul com miolo vermelho) — a fêmea tem cílios
    for (const s2 of [-1, 1]) {
      traco(oval(s2 * 7, -10, 3.4, 3.8, 10), { fill: '#f6f6f6', larg: 1.1 }); traco(oval(s2 * 7, -10, 2.4, 2.8, 8), { fill: '#7a8ad8', larg: 0.6 }); bolinha(s2 * 7, -10, 1.2, '#e3364a', { semLinha: true });
      if (femea) { risco(s2 * 10, -12, s2 * 14, -14, { larg: 1 }); risco(s2 * 10, -9, s2 * 14, -8, { larg: 1 }); }
    }
    if (femea) traco([[0, -2], [-3, -5], [-3, -1], [0, 2], [3, -1], [3, -5]], { fill: '#f0705a', larg: 1 });   // boca de coração
    // gola: bigodão (♂) ou nuvem fofa (♀)
    if (femea) { const p = []; for (let i = 0; i <= 14; i++) { const u = i / 14, x = -26 + u * 52; p.push([x, 6 + (i % 2 ? -4 : 0)]); } for (let i = 14; i >= 0; i--) { const u = i / 14; p.push([-26 + u * 52, 20 + (i % 2 ? 3 : 0)]); } traco(p, { fill: GOLA, larg: 1.6, cor: '#b8a8c0' }); }
    else traco([[-28, 14], [-30, 4], [-22, -2], [-8, 4], [0, 8], [8, 4], [22, -2], [30, 4], [28, 14], [14, 20], [0, 16], [-14, 20]], { fill: GOLA, larg: 1.8, cor: '#6a9ac8' });
  }, { hp: 50, atk: 21, xp: 540, trava: { chance: 0.25, txt: 'FICOU COM MEDO 👻' } }],
  ['dhelmise', 'DHELMISE', 56, (t, a) => {   // igual à arte oficial: timão roxo/dourado atrás, âncora enferrujada, alga verde-escura, olho de vigia
    const b = Math.sin(t * 1.3) * 4, bal = Math.sin(t * 1.6) * 0.05, ond = t * 2.2;
    const ALGA = '#2a7a78', ALGA2 = '#1e5e5c', FERR = '#8a5a3a';
    ctx.translate(0, b - 10); ctx.rotate(bal);
    // o TIMÃO atrás (aro roxo, raios e anel dourados, pegadores)
    ctx.save(); ctx.translate(4, -16); ctx.rotate(t * 0.15);
    for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; risco(Math.cos(an) * 10, Math.sin(an) * 10, Math.cos(an) * 40, Math.sin(an) * 40, { larg: 3.2, cor: '#d8c040' }); traco(oval(Math.cos(an) * 44, Math.sin(an) * 44, 3.2, 3.2, 8), { fill: '#e8d050', larg: 1 }); }
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 33, 0, 7); ctx.stroke(); ctx.strokeStyle = '#8a7090'; ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.stroke(); ctx.strokeStyle = '#e0c840'; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.restore();
    // a ÂNCORA enferrujada (braços com ponta de flecha subindo)
    for (const s2 of [-1, 1]) {
      traco([[0, 30], [s2 * 18, 26], [s2 * 30, 14], [s2 * 34, -2], [s2 * 40, -4], [s2 * 32, -14], [s2 * 26, -2], [s2 * 26, 10], [s2 * 16, 18], [0, 22]], { fill: FERR, larg: 1.8 });
      for (const [x, y] of [[26, 8], [20, 20]]) bolinha(s2 * x, y, 1.8, '#5a3a24');
    }
    // a haste coberta de alga
    traco([[-6, -30], [6, -30], [8, 24], [-8, 24]], { fill: ALGA, larg: 1.8 });
    // a "cabeça" de alga com folhas enroladas pra cima
    traco(oval(0, -34, 12, 10, 14), { fill: ALGA, larg: 1.8 });
    for (const [x, y, x2, y2] of [[-4, -42, -14, -62], [4, -42, 12, -64], [8, -38, 26, -50], [-8, -38, -24, -46]]) traco([[x - 2, y], [x2, y2], [x2 + (x2 > 0 ? 5 : -5), y2 + 6], [x + 3, y + 2]], { fill: ALGA, larg: 1.3 });
    // alga caindo embaixo, com pontas onduladas
    const saia = [[-30, 18]];
    for (let i = 0; i <= 8; i++) { const u = i / 8, x = -30 + u * 60; saia.push([x + Math.sin(ond + i) * 2, 38 + (i % 2 ? 16 : 4) + Math.sin(ond * 0.8 + i * 1.7) * 3]); }
    saia.push([30, 18], [14, 24], [0, 20], [-14, 24]);
    traco(saia, { fill: ALGA, larg: 1.8 });
    for (const x of [-18, -6, 8, 20]) traco([[x, 26], [x + 2, 32], [x + 4, 26]], { fill: ALGA2, larg: 0.8 });
    // o OLHO (redondo, de vigia) do lado direito do timão
    traco(oval(30, -20, 8, 8, 14), { fill: '#d8c040', larg: 1.6 });
    traco(oval(30, -20, 5.5, 5.5, 12), { fill: '#f8e8b0', larg: 1 });
    traco([[30, -25], [31.5, -20], [30, -15], [28.5, -20]], { fill: '#e3364a', larg: 0.8 });
    risco(38, -20, 48, -22, { larg: 3, cor: '#d8c040' });
  }, { hp: 320, atk: 23, xp: 6500, pagina: 20, chama: ['jellicent', 'jellicent'], ancora: true }],
]);
TURNO_CHEFE.ancora = function* (a, e) {
  bat.balanco = Math.min(0.32, (bat.balanco || 0) + 0.06);
  const x = Math.random() < 0.55 ? e.x + (Math.random() - 0.5) * 60 : 150 + Math.random() * 650;
  bat.ancoraCai = { x, y: -120, alvoY: 420, v: 0 };
  msg('O DHELMISE JOGOU A ÂNCORA! ⚓ O papel balança...', 1.6); som(300, 120, 0.4, 'sine', 0.06);
  while (bat.ancoraCai && bat.ancoraCai.y < bat.ancoraCai.alvoY) yield;
  bat.ancoras = bat.ancoras || []; bat.ancoras.push({ x }); bat.ancoraCai = null; bat.chacoalha = 0.5;
  som(90, 30, 0.6, 'sawtooth', 0.1); rabiscoSom(0.4, 300, 0.25);
  if (pertoDeVoce(x, e)) yield* dorL2(e, 9, 'A ÂNCORA CAIU EM VOCÊ! ⚓'); else yield* espera(0.5);
};
EFEITOS_DESENHO.push(b => {
  const ancora = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); risco(0, -80, 0, 0, { larg: 8, cor: '#4a4040' }); traco([[-30, -10], [-34, 4], [-4, 16], [0, 8], [4, 16], [34, 4], [30, -10], [18, 2], [0, 6], [-18, 2]], { fill: '#5a5050', larg: 2 }); traco(oval(0, -86, 10, 10, 12), { larg: 4, cor: '#4a4040' }); ctx.restore(); };
  if (b.ancoras) for (const a of b.ancoras) ancora(a.x, 440, 0.9);
  if (b.ancoraCai) { const A = b.ancoraCai; A.v += DT * 1400; A.y += A.v * DT; risco(A.x, -20, A.x, A.y - 80, { larg: 3, cor: '#6a5e50' }); ancora(A.x, A.y, 1); }
});

// =====================================================================================
// PÁGINA 3: FLORESTA DOS COGUMELOS QUE BRILHAM — SHIINOTIC
// =====================================================================================
// --- desenhos iguais às artes oficiais ---
function capaPokebola(cx, cy, w, h, corBase, corVerm, corLinha, botao) {   // chapéu de cogumelo com desenho de pokébola
  const capa = []; for (let i = 0; i <= 18; i++) { const an = Math.PI + i / 18 * Math.PI; capa.push([cx + Math.cos(an) * w, cy + Math.sin(an) * h]); }
  traco(capa, { fill: corBase, larg: 2 });
  ctx.save(); ctx.beginPath(); capa.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
  ctx.fillStyle = corVerm; ctx.beginPath(); ctx.moveTo(cx + w * 0.38, cy); ctx.lineTo(cx + w * 0.38, cy - h * 0.55); ctx.lineTo(cx, cy - h * 1.2); ctx.lineTo(cx + w * 1.2, cy - h * 1.2); ctx.lineTo(cx + w * 1.2, cy); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = corLinha; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + w * 0.38, cy); ctx.quadraticCurveTo(cx + w * 0.45, cy - h * 0.5, cx + w * 0.12, cy - h * 0.86); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - w * 0.9, cy - h * 0.25); ctx.quadraticCurveTo(cx - w * 0.5, cy - h * 0.95, cx - w * 0.1, cy - h * 0.9); ctx.stroke();
  traco(oval(cx + w * 0.02, cy - h * 0.86, w * 0.24, h * 0.16, 14), { fill: botao, larg: 2.4, cor: corLinha });
}
function desFoongus(t, a) {
  const b = Math.sin(t * 2.4 + (a.fase || 0)) * 1.2;
  traco([[-9, -2], [-12, 10], [-8, 18], [8, 18], [12, 10], [9, -2]], { fill: '#f4ece0', larg: 1.6 });   // corpo
  for (const s2 of [-1, 1]) traco([[s2 * 11, 8], [s2 * 17, 11], [s2 * 11, 13]], { fill: '#f4ece0', larg: 1 });
  traco(oval(-4, 6, 1.8, 2.6, 8), { fill: '#1b1b1b', semLinha: true }); traco(oval(4, 6, 1.8, 2.6, 8), { fill: '#1b1b1b', semLinha: true });
  traco(oval(0, 12, 4, 3.4, 10), { fill: '#f08ab8', larg: 1 }); bolinha(0, 12, 0.9, '#1b1b1b', { semLinha: true });
  ctx.translate(0, b); capaPokebola(0, 0, 20, 18, '#f4ece0', '#e3544a', '#5a4a40', '#f4ece0');
}
function desAmoonguss(t, a) {
  const b = Math.sin(t * 1.8 + (a.fase || 0)) * 1.2, CIN = '#b8c8b0';
  for (const s2 of [-1, 1]) {   // as "mãos" de pokébola dos lados
    const x = s2 * 26, y = 12 + Math.sin(t * 2 + s2) * 1.5;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.clip(); ctx.fillStyle = '#e05a78'; ctx.fillRect(x - 10, y - 10, 20, 10); ctx.fillStyle = CIN; ctx.fillRect(x - 10, y, 20, 10); ctx.restore();
    traco(oval(x, y, 9, 9, 14), { larg: 1.6, cor: '#5a4a40' }); risco(x - 9, y, x + 9, y, { larg: 1.6, cor: '#5a4a40' }); traco(oval(x + s2 * 3, y, 3, 3, 10), { fill: CIN, larg: 1.2, cor: '#5a4a40' });
  }
  traco([[-8, -6], [-13, 10], [-12, 20], [12, 20], [13, 10], [8, -6]], { fill: CIN, larg: 1.6 });     // corpo
  risco(-12, 17, 12, 17, { larg: 2.4, cor: '#5a4a40' });
  traco([[-6, 0], [-2, 0]], { fechado: false, larg: 1.3 }); traco([[2, 0], [6, 0]], { fechado: false, larg: 1.3 });   // olhos sonolentos
  traco(oval(-4, 1.5, 2, 1, 6), { fill: '#7a8ad8', semLinha: true }); traco(oval(4, 1.5, 2, 1, 6), { fill: '#7a8ad8', semLinha: true });
  traco(oval(0, 6, 3.6, 3.2, 10), { fill: '#f08ab8', larg: 1 }); bolinha(-1, 6, 0.8, '#1b1b1b', { semLinha: true });
  ctx.translate(0, b - 8);
  traco(oval(0, 0, 25, 6, 16), { fill: '#7a8ab0', larg: 1.4 });   // embaixo do chapéu
  capaPokebola(0, 0, 25, 20, CIN, '#e05a78', '#5a4a40', CIN);
  for (const [x, y] of [[8, -10], [15, -6]]) traco(oval(x, y, 2.4, 1.4, 8), { fill: '#c8406a', larg: 0.6 });
}
function desMorelull(t, a) {
  const br = 0.5 + Math.sin(t * 3 + (a.fase || 0)) * 0.5, b = Math.sin(t * 2 + (a.fase || 0)) * 1.2;
  ctx.save(); ctx.globalAlpha = 0.3 * br; ctx.fillStyle = '#d8b8ff'; ctx.beginPath(); ctx.arc(0, -26, 24, 0, 7); ctx.fill(); ctx.restore();
  // perninhas de raiz enroladas
  for (const s2 of [-1, 1]) traco([[s2 * 2, 10], [s2 * 4, 16], [s2 * 9, 18], [s2 * 11, 16]], { fechado: false, larg: 1.4, cor: '#8ac878' });
  traco(oval(0, 4, 8, 7, 12), { fill: '#fbf8f0' });
  traco(oval(-2.8, 3, 1.4, 2.4, 8), { fill: '#1b1b1b', semLinha: true }); traco(oval(2.8, 3, 1.4, 2.4, 8), { fill: '#1b1b1b', semLinha: true });
  bolinha(-6, 6, 1.4, '#a8e8a0'); bolinha(6, 6, 1.4, '#a8e8a0');
  // topete fofo
  for (const [x, y] of [[-6, -4], [-2, -6], [3, -6], [7, -4]]) traco(oval(x, y, 3.4, 3, 8), { fill: '#fbf8f0', larg: 1 });
  ctx.translate(0, b);
  // 3 chapeuzinhos lilás com "pingos"
  const chapeu = (x, y, w, h, ang) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    risco(0, 0, 0, h * 0.9, { larg: 2, cor: '#fbf8f0' });
    traco([[-w, 0], [-w * 0.9, -h * 0.7], [0, -h], [w * 0.9, -h * 0.7], [w, 0]], { fill: '#f4c8dc', larg: 1.3 });
    traco([[-w, 0], [-w * 0.95, -h * 0.35], [-w * 0.4, -h * 0.25], [0, -h * 0.45], [w * 0.5, -h * 0.25], [w * 0.95, -h * 0.35], [w, 0]], { fill: `rgba(${170 + br * 40},${140 + br * 30},230,1)`, larg: 1 });
    ctx.restore();
  };
  chapeu(-8, -14, 6, 12, -0.4); chapeu(9, -14, 5.5, 11, 0.4); chapeu(0, -22, 7, 16, 0.05);
}
function desShiinotic(t, a) {
  const br = 0.5 + Math.sin(t * 2.5) * 0.5, b = Math.sin(t * 1.5) * 2;
  ctx.save(); ctx.globalAlpha = 0.35 * br; const g = ctx.createRadialGradient(0, -30, 5, 0, -30, 80); g.addColorStop(0, '#f0d0ff'); g.addColorStop(1, 'rgba(240,208,255,0)'); ctx.fillStyle = g; ctx.fillRect(-80, -110, 160, 160); ctx.restore();
  // saia rosa fofa embaixo
  traco([[-10, 36], [-12, 42], [-6, 48], [0, 44], [6, 48], [12, 42], [10, 36], [0, 32]], { fill: '#f4a8c8', larg: 1.4 });
  // corpinho fino branco e braços de raiz descendo
  traco([[-3, -10], [3, -10], [2, 34], [-2, 34]], { fill: '#fbf8f0', larg: 1.3 });
  for (const s2 of [-1, 1]) { traco([[s2 * 2, 8], [s2 * 10, 20], [s2 * 14, 34], [s2 * 18, 40]], { fechado: false, larg: 1.4, cor: '#d0e8c0' }); traco([[s2 * 2, 12], [s2 * 6, 26], [s2 * 8, 40]], { fechado: false, larg: 1.2, cor: '#d0e8c0' }); }
  traco(oval(0, -6, 7, 8, 12), { fill: '#fbf8f0', larg: 1.4 });
  bolinha(-2.5, -8, 1.3, '#1b1b1b', { semLinha: true }); bolinha(2.5, -8, 1.3, '#1b1b1b', { semLinha: true });
  traco([[-3, -4], [0, -2], [3, -4]], { fechado: false, larg: 1.1 });
  ctx.translate(0, b);
  // o chapéu enorme: verde embaixo, babado rosa, roxo em cima com bolinhas verdes
  const W2 = 40;
  const baixo = []; for (let i = 0; i <= 14; i++) { const u = i / 14; baixo.push([-W2 + u * W2 * 2, -14 + (i % 2 ? 4 : 0)]); } baixo.push([W2 * 0.4, -20], [-W2 * 0.4, -20]);
  traco(baixo, { fill: '#c8e8a8', larg: 1.3 });
  const rosa = []; for (let i = 0; i <= 16; i++) { const u = i / 16; rosa.push([-W2 - 2 + u * (W2 * 2 + 4), -20 + Math.sin(u * Math.PI * 6) * 2.5]); } rosa.push([W2 * 0.8, -30], [-W2 * 0.8, -30]);
  traco(rosa, { fill: '#f6c0d8', larg: 1.4 });
  const roxo = []; for (let i = 0; i <= 16; i++) { const an = Math.PI + i / 16 * Math.PI; roxo.push([Math.cos(an) * W2 * 0.95, -24 + Math.sin(an) * 30]); }
  for (let i = 16; i >= 0; i--) { const u = i / 16; roxo.push([-W2 * 0.95 + u * W2 * 1.9, -24 + Math.sin(u * Math.PI * 5) * 3]); }
  traco(roxo, { fill: '#9a6ab8', larg: 1.8 });
  for (const [x, y, r] of [[-20, -40, 3.4], [-6, -48, 3], [10, -46, 3.4], [24, -36, 2.8], [0, -36, 2.2], [-28, -30, 2]]) traco(oval(x, y, r * 1.3, r, 10), { fill: `rgba(${190 + br * 40},240,170,1)`, larg: 0.8 });
}
const desCogumeloBicho = (cor, grande) => (t, a) => {
  const s = grande ? 1.4 : 1, b = Math.sin(t * 2.4 + (a.fase || 0)) * 1.5;
  ctx.scale(s, s); ctx.translate(0, b);
  traco(oval(0, 6, 10, 9, 12), { fill: '#f0e8dc' });
  for (const sx of [-1, 1]) traco(oval(sx * 13, 4, 5, 6, 10), { fill: cor, larg: 1 });
  traco([[-16, -4], [-12, -14], [0, -18], [12, -14], [16, -4]], { fill: cor, larg: 1.6 });
  for (const [x, y] of [[-8, -10], [4, -13], [10, -7]]) bolinha(x, y, 2.2, '#f6f6f6');
  olho(-3, 4, 1.2, 1.6); olho(3, 4, 1.2, 1.6);
};
NOVOS([
  ['foongus', 'FOONGUS', 18, desFoongus, { hp: 46, atk: 20, xp: 480, trava: { chance: 0.25, txt: 'DORMIU 💤' } }],
  ['amoonguss', 'AMOONGUSS', 20, desAmoonguss, { hp: 52, atk: 21, xp: 520, descansa: true }],
  ['morelull', 'MORELULL', 18, desMorelull, { hp: 44, atk: 20, xp: 475 }],
  ['shiinotic', 'SHIINOTIC', 48, desShiinotic, { hp: 340, atk: 24, xp: 7000, pagina: 21, chama: ['morelull', 'foongus'], esporos: true }],
]);
TURNO_CHEFE.esporos = function* (a, e) {
  bat.escuroCog = Math.min(0.94, (bat.escuroCog || 0.55) + 0.1);
  bat.cogus = bat.cogus || [];
  bat.cogus.push({ x: 110 + Math.random() * 740, y: 340 + Math.random() * 170, f: Math.random() * 9, cor: [[180, 120, 255], [90, 220, 255], [140, 255, 170], [255, 140, 220]][Math.floor(Math.random() * 4)], s: 0.8 + Math.random() * 0.5, nasce: 0 });   // 1 cogumelo por turno, num lugar aleatório
  msg('O SHIINOTIC APAGOU A LUZ... só os cogumelos brilham! 🍄', 1.6); som(600, 200, 0.8, 'sine', 0.05);
  bat.esporosT = 1.6; yield* espera(1.4);
  // os cogumelos que estão PERTO de você sugam sua vida (e curam o SHIINOTIC)
  const vizinhos = bat.cogus.filter(c => Math.abs(c.x - e.x) < 120 && Math.abs(c.y - e.y0) < 110);
  if (vizinhos.length) {
    const n = vizinhos.length * 2;
    msg(`${vizinhos.length} cogumelo${vizinhos.length > 1 ? 's' : ''} do seu lado sugou sua vida! 🍄`, 1.6);
    bat.suga = { de: vizinhos, t: 1 };
    yield* espera(0.7); yield* dorL2(e, n);
    const c = Math.min(n, a.max - a.hp); if (c > 0) { a.hp += c; numero(a.x, a.y - 120, '+' + c, '#3aa84a'); }
  }
  // AZAR DO SHIINOTIC: cogumelo que nasceu em cima dele suga a vida DELE e te dá o DOBRO
  const doChefe = bat.cogus.filter(c => Math.abs(c.x - a.x) < 110 && Math.abs(c.y - a.y0) < 110);
  if (doChefe.length) {
    const n = doChefe.length * 2;
    msg(`AZAR DO SHIINOTIC! ${doChefe.length} cogumelo${doChefe.length > 1 ? 's' : ''} em cima dele sugou a vida DELE! 🍄💚`, 2);
    bat.sugaChefe = { de: doChefe, alvo: a, t: 1.2 };
    yield* espera(0.8);
    const tira = Math.min(n, a.hp - 1); a.hp -= tira; a.treme = 0.5; numero(a.x, a.y - 100, tira);
    yield* espera(0.5);
    const ganha = Math.min(tira * 2, G.pvMax - G.pv); G.pv += ganha; numero(e.x, e.y - 90, '+' + ganha, '#3aa84a'); som(700, 1400, 0.3, 'triangle', 0.06);
    yield* espera(0.9);
  }
  if (Math.random() < 0.3 && !bat.congelado) {
    msg('Os ESPOROS te deram sono... os cogumelos sugaram sua vida! 😴', 1.8); yield* espera(0.6);
    yield* dorL2(e, 6); bat.congelado = 'DORMIU 💤';
    const c = Math.min(6, a.max - a.hp); if (c > 0) { a.hp += c; numero(a.x, a.y - 120, '+' + c, '#3aa84a'); }
  }
};
// cogumelo bioluminescente REALISTA (pintado com luz e sombra, não a lápis)
function cogumeloReal(c) {
  c.nasce = Math.min(1, (c.nasce || 0) + DT * 1.5);
  const k = c.nasce, s = c.s * (0.3 + 0.7 * k), [r, g, b] = c.cor, pul = 0.75 + Math.sin(tempo * 2.2 + c.f) * 0.25;
  const x = c.x, y = c.y, h = 46 * s, w = 34 * s;
  ctx.save();
  // brilho em volta (luz somando)
  ctx.globalCompositeOperation = 'lighter';
  const halo = ctx.createRadialGradient(x, y - h, 2, x, y - h, 90 * s);
  halo.addColorStop(0, `rgba(${r},${g},${b},${0.35 * pul})`); halo.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = halo; ctx.fillRect(x - 90 * s, y - h - 90 * s, 180 * s, 180 * s);
  ctx.globalCompositeOperation = 'source-over';
  // sombra no chão
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(x, y + 2, w * 0.6, 4 * s, 0, 0, 7); ctx.fill();
  // caule (um pouco torto, com fibras)
  const cx = x + Math.sin(c.f) * 4 * s;
  const gc = ctx.createLinearGradient(x - 6 * s, 0, x + 6 * s, 0);
  gc.addColorStop(0, '#9a9080'); gc.addColorStop(0.45, '#f4eee0'); gc.addColorStop(1, '#b8ac98');
  ctx.fillStyle = gc; ctx.beginPath();
  ctx.moveTo(x - 6 * s, y); ctx.quadraticCurveTo(cx - 5 * s, y - h * 0.5, cx - 4 * s, y - h * 0.82); ctx.lineTo(cx + 4 * s, y - h * 0.82); ctx.quadraticCurveTo(cx + 5 * s, y - h * 0.5, x + 6 * s, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,110,95,0.35)'; ctx.lineWidth = 0.7;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * 2 * s, y - 2); ctx.quadraticCurveTo(cx + i * 1.6 * s, y - h * 0.5, cx + i * 1.4 * s, y - h * 0.8); ctx.stroke(); }
  // anelzinho do caule
  ctx.fillStyle = 'rgba(230,222,205,0.9)'; ctx.beginPath(); ctx.ellipse(cx, y - h * 0.62, 6 * s, 2 * s, 0, 0, 7); ctx.fill();
  // lamelas (embaixo do chapéu)
  const cy = y - h * 0.82;
  ctx.fillStyle = `rgb(${r * 0.25 | 0},${g * 0.22 | 0},${b * 0.3 | 0})`; ctx.beginPath(); ctx.ellipse(cx, cy, w, 6 * s, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = `rgba(${r},${g},${b},${0.45 * pul})`; ctx.lineWidth = 0.8;
  for (let i = 0; i < 22; i++) { const an = Math.PI * (i / 21); ctx.beginPath(); ctx.moveTo(cx, cy + 1); ctx.lineTo(cx + Math.cos(an) * w * 0.95, cy + Math.sin(an) * 5.5 * s); ctx.stroke(); }
  // chapéu em cúpula, com luz de cima e borda translúcida acesa
  ctx.beginPath(); ctx.moveTo(cx - w, cy); ctx.bezierCurveTo(cx - w, cy - h * 0.75, cx + w, cy - h * 0.75, cx + w, cy); ctx.quadraticCurveTo(cx, cy + 4 * s, cx - w, cy); ctx.closePath();
  const gt = ctx.createRadialGradient(cx - w * 0.3, cy - h * 0.45, 2, cx, cy - h * 0.2, w * 1.2);
  gt.addColorStop(0, `rgb(${Math.min(255, r + 70)},${Math.min(255, g + 70)},${Math.min(255, b + 70)})`);
  gt.addColorStop(0.5, `rgb(${r * 0.7 | 0},${g * 0.7 | 0},${b * 0.75 | 0})`);
  gt.addColorStop(1, `rgb(${r * 0.35 | 0},${g * 0.32 | 0},${b * 0.45 | 0})`);
  ctx.fillStyle = gt; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.globalCompositeOperation = 'lighter';   // a borda que brilha por dentro
  const gb = ctx.createLinearGradient(0, cy - h * 0.15, 0, cy + 2);
  gb.addColorStop(0, `rgba(${r},${g},${b},0)`); gb.addColorStop(1, `rgba(${r},${g},${b},${0.75 * pul})`);
  ctx.fillStyle = gb; ctx.fillRect(cx - w - 2, cy - h, w * 2 + 4, h + 4);
  for (let i = 0; i < 7; i++) { const px = cx + (h2(i, c.f * 10 | 0) - 0.5) * w * 1.4, py = cy - h * 0.15 - h2(c.f * 10 | 0, i) * h * 0.35; ctx.fillStyle = `rgba(255,255,255,${0.25 * pul})`; ctx.beginPath(); ctx.ellipse(px, py, 2.4 * s, 1.6 * s, 0, 0, 7); ctx.fill(); }
  ctx.restore();
  // brilho de umidade
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(cx - w * 0.35, cy - h * 0.42, w * 0.22, h * 0.07, -0.5, 0, 7); ctx.fill();
  ctx.restore();
}
let mascaraCog = null;
EFEITOS_DESENHO.push(b => {
  if (!b.escuroCog) return;
  if (!mascaraCog) { mascaraCog = document.createElement('canvas'); mascaraCog.width = W; mascaraCog.height = H; }
  const m = mascaraCog.getContext('2d');
  m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, H);
  m.fillStyle = `rgba(8,4,20,${b.escuroCog})`; m.fillRect(0, 0, W, H);
  m.globalCompositeOperation = 'destination-out';
  const luzes = [...(b.cogus || []), { x: b.eu.x, y: b.eu.y - 30, f: 0, fraca: true }];
  for (const c of luzes) {
    const r = (c.fraca ? 70 : 130) + Math.sin(tempo * 2 + c.f) * 12;
    const g = m.createRadialGradient(c.x, c.y - 20, 5, c.x, c.y - 20, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    m.fillStyle = g; m.fillRect(c.x - r, c.y - 20 - r, r * 2, r * 2);
  }
  ctx.drawImage(mascaraCog, 0, 0, W, H);
  for (const c of b.cogus || []) cogumeloReal(c);
  if (b.sugaChefe && b.sugaChefe.t > 0) {   // luz saindo do SHIINOTIC pros cogumelos e vindo pra você
    b.sugaChefe.t -= DT; const A = b.sugaChefe.alvo;
    for (let i = 0; i < 6; i++) { const q = ((tempo * 1.5 + i / 6) % 1), x = A.x + (b.eu.x - A.x) * q, y = A.y - 60 + (b.eu.y - A.y) * q - Math.sin(q * Math.PI) * 60; ctx.fillStyle = `rgba(120,255,140,${Math.min(1, b.sugaChefe.t)})`; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
  }
  if (b.suga && b.suga.t > 0) {   // fiozinhos de luz saindo de você pros cogumelos
    b.suga.t -= DT;
    for (const c of b.suga.de) for (let i = 0; i < 4; i++) { const q = ((tempo * 1.5 + i / 4) % 1), x = b.eu.x + (c.x - b.eu.x) * q, y = b.eu.y - 40 + (c.y - 40 - b.eu.y + 40) * q; ctx.fillStyle = `rgba(${c.cor[0]},${c.cor[1]},${c.cor[2]},${b.suga.t})`; ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); }
  }
  if (b.esporosT > 0) { b.esporosT -= DT; for (let i = 0; i < 30; i++) { const x = (h2(i, 41) * W + tempo * 20) % W, y = (h2(41, i) * H + tempo * 30 * (1 + i % 3)) % H; ctx.fillStyle = 'rgba(220,180,255,0.7)'; ctx.beginPath(); ctx.arc(x, y, 2 + i % 3, 0, 7); ctx.fill(); } }
});

// =====================================================================================
// PÁGINA 4: CIDADE NAS COSTAS DO WAILORD — WAILORD
// =====================================================================================
NOVOS([
  ['wingull', 'WINGULL', 30, (t, a) => {
    const asa = Math.sin(t * 6 + (a.fase || 0)) * 8; ctx.translate(0, -18);
    traco([[-4, 0], [-30, -6 - asa], [-34, 0], [-6, 4]], { fill: '#f6f6f6', larg: 1.2 }); traco([[4, 0], [30, -6 - asa], [34, 0], [6, 4]], { fill: '#f6f6f6', larg: 1.2 });
    for (const s of [-1, 1]) risco(s * 22, -4 - asa * 0.7, s * 32, -2 - asa * 0.2, { larg: 2.5, cor: '#3a6ad8' });
    traco(oval(0, 2, 7, 6, 10), { fill: '#f6f6f6' }); traco([[4, 2], [14, 3], [4, 5]], { fill: '#f8d030', larg: 0.8 }); olho(2, 0, 1, 1.3);
  }, { hp: 46, atk: 21, xp: 490 }],
  ['corphish', 'CORPHISH', 18, (t, a) => {
    const p = Math.sin(t * 4 + (a.fase || 0)) * 0.2;
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 14, -6); ctx.rotate(s * p); traco([[0, 0], [s * 10, -12], [s * 16, -6], [s * 8, -4], [s * 14, 2], [s * 4, 4]], { fill: '#e3502a', larg: 1.3 }); ctx.restore(); }
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) risco(s * 6, 8, s * (10 + i * 3), 16, { larg: 1.4, cor: '#c8401a' });
    traco(oval(0, 4, 11, 9, 12), { fill: '#e3502a' }); traco([[-4, -4], [0, -10], [4, -4]], { fill: '#f6e8c8', larg: 0.9 });
    olho(-3, 0, 1.2, 1.6); olho(3, 0, 1.2, 1.6);
  }, { hp: 48, atk: 22, xp: 500 }],
  ['luvdisc', 'LUVDISC', 26, (t, a) => {
    const b = Math.sin(t * 3 + (a.fase || 0)) * 3; ctx.translate(0, b - 12);
    traco([[0, 12], [-14, 0], [-12, -10], [-4, -12], [0, -6], [4, -12], [12, -10], [14, 0]], { fill: '#f08aa8', larg: 1.4 });
    traco([[0, 12], [-4, 18], [4, 18]], { fill: '#f08aa8', larg: 1 }); olho(-4, -2, 1.2, 1.6); traco(oval(4, 2, 2, 1.5, 6), { fill: '#e3364a', larg: 0.6 });
  }, { hp: 44, atk: 21, xp: 485, trava: { chance: 0.25, txt: 'FICOU APAIXONADO 💕' } }],
  ['wailord', 'WAILORD', 34, (t, a) => {   // igual à arte oficial: baleia comprida tipo dirigível, cabeça redonda na frente
    const b = Math.sin(t * 1.1) * 3, cauda = Math.sin(t * 1.6) * 0.12;
    const AZ = '#2e7ac8', BR = '#e4e2de', CIN = '#b8b4ae';
    ctx.translate(0, b);
    // rabo (cauda de baleia) atrás, à esquerda
    ctx.save(); ctx.translate(-70, -2); ctx.rotate(cauda);
    traco([[0, 0], [-22, -14], [-34, -10], [-20, 0], [-30, 12], [-18, 10], [0, 6]], { fill: AZ, larg: 1.8 }); ctx.restore();
    // corpo inteiro (forma de dirigível: grosso na frente, afina atrás)
    const corpo = [[78, -6], [74, -26], [56, -38], [24, -40], [-20, -30], [-56, -16], [-72, -2], [-66, 10], [-40, 20], [0, 30], [40, 34], [66, 26], [78, 12]];
    traco(corpo, { fill: BR, larg: 2 });
    // parte de cima azul
    traco([[78, -6], [74, -26], [56, -38], [24, -40], [-20, -30], [-56, -16], [-72, -2], [-50, -4], [-20, -8], [20, -10], [56, -6], [70, 0]], { fill: AZ, larg: 1.8 });
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(54, -30, 9, 4, -0.2, 0, 7); ctx.fill();
    // a barriga com sulcos compridos
    ctx.strokeStyle = '#6a6660'; ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) { const y = -4 + i * 5; ctx.beginPath(); ctx.moveTo(72 - i * 2, y); ctx.quadraticCurveTo(10, y + 6 + i, -48 + i * 4, y - 2 + i * 1.5); ctx.stroke(); }
    // sombra embaixo
    ctx.fillStyle = 'rgba(120,116,110,0.35)'; ctx.beginPath(); ctx.moveTo(-40, 20); ctx.quadraticCurveTo(10, 36, 66, 26); ctx.quadraticCurveTo(10, 30, -40, 20); ctx.fill();
    // 2 nadadeiras nas costas
    traco([[-10, -26], [-2, -40], [10, -38], [4, -28]], { fill: AZ, larg: 1.4 }); traco([[-34, -18], [-26, -30], [-16, -28], [-22, -20]], { fill: AZ, larg: 1.4 });
    // nadadeira de baixo
    traco([[-38, 18], [-52, 26], [-44, 28], [-30, 22]], { fill: CIN, larg: 1.2 });
    // olhinho
    bolinha(48, -22, 1.6, '#1b1b1b', { semLinha: true });
    // jato de água
    for (let i = 0; i < 4; i++) { const k = (t * 0.8 + i / 4) % 1; ctx.globalAlpha = 1 - k; risco(30 + i * 3, -42 - k * 30, 26 + i * 6, -50 - k * 40, { larg: 2.5, cor: '#8ac8f0' }); ctx.globalAlpha = 1; }
  }, { hp: 360, atk: 25, xp: 7500, pagina: 22, chama: ['wailmer', 'luvdisc'], afunda: true }],
]);
INICIO_BATALHA.push(b => { if (b.ini.some(e => e.afunda)) b.agua = H + 10; });
TURNO_CHEFE.afunda = function* (a, e) {
  bat.aguaAlvo = Math.max(60, (bat.aguaAlvo || H + 10) - 70);
  msg('O WAILORD MERGULHOU! 🌊 A água tá subindo no papel!', 1.6); rabiscoSom(1, 300, 0.15); som(150, 80, 1, 'sine', 0.06);
  yield* espera(1.4);
  if (bat.agua < e.y0 - 70) yield* dorL2(e, 6, 'VOCÊ TÁ SEM AR! 🫧');
};
EFEITOS_DESENHO.push(b => {
  if (b.agua == null) return;
  if (b.aguaAlvo != null) b.agua += (b.aguaAlvo - b.agua) * Math.min(1, DT * 1.2);
  const y0 = b.agua;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 16) ctx.lineTo(x, y0 + Math.sin(x * 0.02 + tempo * 2) * 6 + Math.sin(x * 0.05 - tempo * 3) * 3);
  ctx.lineTo(W, H); ctx.closePath();
  if (!(window.agua3d && window.agua3d.ok)) {   // sem 3D: água desenhada (com 3D, a água realista é feita em js/agua3d.js)
    ctx.fillStyle = 'rgba(40,110,210,0.42)'; ctx.fill();
    ctx.strokeStyle = 'rgba(220,245,255,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  }
  for (let i = 0; i < 20; i++) { const bx = h2(i, 61) * W, by = H - ((tempo * (30 + i * 3) + h2(61, i) * H) % Math.max(1, H - y0)); ctx.strokeStyle = 'rgba(220,245,255,0.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(bx, by, 3 + i % 4, 0, 7); ctx.stroke(); }
  ctx.restore();
  if (y0 < b.eu.y0 - 70) escreve('🫧 SEM AR! 🫧', b.eu.x, b.eu.y - 150, 22, { cor: '#3a6ad8', contorno: '#fff' });
});

// =====================================================================================
// PÁGINA 5: TORRE DE LIVROS GIGANTES — SIGILYPH DOURADO
// =====================================================================================
// SIGILYPH igual à arte oficial (e a versão DOURADA do chefe)
function desSigilyphReal(t, a, ouro) {
  const b = Math.sin(t * 2 + (a.fase || 0)) * 3, asa = Math.sin(t * 4 + (a.fase || 0)) * 0.08;
  const PRETO = ouro ? '#8a6a18' : '#2e2a28', VERDE = ouro ? '#e8c040' : '#4aa060', LAR = '#f0b040', AZ = '#7ab0e0', VER = '#e04a4a';
  if (ouro) { ctx.save(); ctx.globalAlpha = 0.3 + Math.sin(t * 3) * 0.1; const g = ctx.createRadialGradient(0, -20, 5, 0, -20, 80); g.addColorStop(0, '#fff0a0'); g.addColorStop(1, 'rgba(255,240,160,0)'); ctx.fillStyle = g; ctx.fillRect(-80, -100, 160, 160); ctx.restore(); }
  ctx.translate(0, b - 16);
  const pena = (x0, y0, x1, y1, larg) => {   // pena comprida: laranja perto do corpo, ponta azul-vermelho-azul
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * larg, ny = dx / L * larg;
    const P = k => [x0 + dx * k, y0 + dy * k];
    const faixa = (k0, k1, cor) => { const [ax, ay] = P(k0), [bx, by] = P(k1); traco([[ax + nx, ay + ny], [bx + nx * (k1 > 0.95 ? 0.2 : 1), by + ny * (k1 > 0.95 ? 0.2 : 1)], [bx - nx * (k1 > 0.95 ? 0.2 : 1), by - ny * (k1 > 0.95 ? 0.2 : 1)], [ax - nx, ay - ny]], { fill: cor, larg: 0.9 }); };
    faixa(0, 0.45, LAR); faixa(0.45, 0.6, AZ); faixa(0.6, 0.75, VER); faixa(0.75, 1, AZ);
  };
  // asas: 4 penas de cada lado
  for (const s2 of [-1, 1]) {
    ctx.save(); ctx.scale(s2, 1); ctx.rotate(asa);
    for (const [ang, comp] of [[-1.05, 44], [-0.7, 46], [-0.4, 40], [-0.12, 32]]) pena(6, -12, 6 + Math.cos(ang) * comp, -12 + Math.sin(ang) * comp - 8, 2.6);
    ctx.restore();
  }
  // rabo: 4 penas descendo
  risco(0, 14, 0, 20, { larg: 3, cor: '#a8783a' });
  for (const x of [-6, -2, 2, 6]) pena(x * 0.4, 20, x * 1.2, 50, 2.2);
  // braços pretos em pente (3 dentes)
  for (const s2 of [-1, 1]) { traco([[s2 * 13, -2], [s2 * 20, -4], [s2 * 20, 8], [s2 * 13, 6]], { fill: PRETO, larg: 1.1 }); for (const y of [-4, 2, 8]) traco([[s2 * 20, y - 1.4], [s2 * 27, y - 1], [s2 * 27, y + 1], [s2 * 20, y + 1.4]], { fill: PRETO, larg: 0.8 }); }
  // corpo redondo com as faixas
  ctx.save(); ctx.beginPath(); ctx.arc(0, 2, 14, 0, 7); ctx.clip();
  const faixas = [[-14, -9, LAR], [-9, -6, '#f4f4f4'], [-6, -3, PRETO], [-3, 3, VERDE], [3, 10, PRETO], [10, 20, VERDE]];
  for (const [y0, y1, c] of faixas) { ctx.fillStyle = c; ctx.fillRect(-15, 2 + y0, 30, y1 - y0); }
  ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let x = -14; x <= 14; x += 4) ctx.lineTo(x, 5 + ((x / 4) % 2 ? -2 : 1)); ctx.stroke();
  ctx.restore();
  traco(oval(0, 2, 14, 14, 18), { larg: 1.6 });
  for (const [x, y] of [[-5, 8], [7, 7]]) { traco(oval(x, y, 2.4, 2.4, 8), { fill: '#f4f4f4', larg: 0.8 }); bolinha(x, y, 1.3, AZ, { semLinha: true }); }
  for (const x of [-7, 7]) traco([[x - 2, 14], [x, 19], [x + 2, 14]], { fill: '#8a8e98', larg: 0.7 });
  // cabeça preta com o olho azul grandão e o topo comprido inclinado
  traco([[-6, -12], [-7, -22], [-4, -28], [-7, -40], [-4, -44], [0, -36], [5, -26], [6, -14]], { fill: PRETO, larg: 1.5 });
  traco(oval(0, -22, 4.4, 4.4, 12), { fill: '#f4f4f4', larg: 1 }); bolinha(0, -22, 2.8, AZ, { semLinha: true }); bolinha(-0.8, -23, 0.8, '#ffffff', { semLinha: true });
}
NOVOS([
  ['unown', 'UNOWN', 30, (t, a) => {   // letras com olho, igual à arte oficial (a letra A é o desenho da foto)
    const b = Math.sin(t * 2.5 + (a.fase || 0)) * 3; ctx.translate(0, b - 20);
    const letra = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.abs(((a.fase || 0) * 7) | 0) % 26];
    const CIN = '#3e4652', BORDA = '#1b1e24';
    const olhoU = (x, y, r) => {
      ctx.strokeStyle = BORDA; ctx.lineWidth = r * 0.75 + 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
      ctx.strokeStyle = CIN; ctx.lineWidth = r * 0.75; ctx.stroke();
      ctx.fillStyle = '#eef0f4'; ctx.beginPath(); ctx.arc(x, y, r * 0.62, 0, 7); ctx.fill();
      ctx.fillStyle = '#1e3a6a'; ctx.beginPath(); ctx.arc(x + r * 0.05, y - r * 0.08, r * 0.2, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(x - r * 0.02, y - r * 0.16, r * 0.07, 0, 7); ctx.fill();
    };
    const tubo = (pts, w = 5) => { for (const [lw, c] of [[w + 2, BORDA], [w, CIN]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); } };
    if (letra === 'A') {   // o da foto: olho redondo, braço em triângulo, perna com pézinho bifurcado
      tubo([[8, -10], [20, -12], [12, -2], [6, -8]]);
      tubo([[-2, 4], [-4, 22]]); tubo([[-4, 22], [-10, 28]]); tubo([[-4, 22], [2, 28]]);
      tubo([[-3, 12], [6, 9]]);
      olhoU(-2, -6, 11);
      return;
    }
    // as outras letras: a letra grossa e o olho no meio dela
    ctx.save(); ctx.font = 'bold 40px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.strokeStyle = BORDA; ctx.strokeText(letra, 0, 4); ctx.lineWidth = 4; ctx.strokeStyle = CIN; ctx.strokeText(letra, 0, 4);
    ctx.fillStyle = CIN; ctx.fillText(letra, 0, 4);
    ctx.restore();
    const OLHO = { B: [-2, -4], C: [0, 4], D: [-1, 4], G: [0, 2], O: [0, 4], P: [-1, -4], Q: [0, 2], R: [-1, -4], U: [0, 2], V: [0, -2] };
    const [ox, oy] = OLHO[letra] || [0, -6];
    olhoU(ox, oy, 8);
  }, { hp: 46, atk: 22, xp: 500 }],
  ['xatu', 'XATU', 34, (t, a) => {   // igual à arte oficial: cabeça verde redonda, bico laranja, capa branca com listras, peito com "olhos"
    const b = Math.sin(t * 1.2 + (a.fase || 0)) * 0.6, fita = Math.sin(t * 1.5 + (a.fase || 0)) * 3;
    // fitas vermelhas compridas atrás da cabeça
    traco([[-6, -38], [-12, -16 + fita], [-16, 6 + fita], [-12, 8 + fita], [-6, -14], [-2, -36]], { fill: '#e05a6a', larg: 1.3 });
    // pernas vermelhas com pés brancos
    for (const s2 of [-1, 1]) { risco(s2 * 5, 24, s2 * 6, 32, { larg: 3, cor: '#d8506a' }); traco([[s2 * 6 - 4, 32], [s2 * 6 + 6, 32], [s2 * 6 + 8, 35], [s2 * 6 - 4, 35]], { fill: '#f4f4f4', larg: 1 }); }
    // asa verde de lado, com listras amarela e vermelha
    traco([[-14, -10], [-18, 10], [-14, 26], [-8, 26], [-8, -10]], { fill: '#6ab84a', larg: 1.3 });
    for (const [y, c] of [[16, '#f0b030'], [20, '#e05a6a']]) risco(-17, y, -9, y, { larg: 2.4, cor: c });
    // capa branca (forma de sino)
    traco([[-12, -14], [-16, 10], [-14, 26], [14, 26], [16, 10], [12, -14]], { fill: '#eef2f6', larg: 1.6 });
    risco(-15, 20, 15, 20, { larg: 3, cor: '#e05a6a' }); risco(-15, 24, 15, 24, { larg: 2.6, cor: '#2b2b2b' });
    for (const x of [-6, 0, 6]) risco(x, 6, x, 18, { larg: 0.8, cor: '#a8b0b8' });
    // listras amarela/vermelha no ombro da capa
    traco([[8, -6], [14, -2], [13, 2], [7, -2]], { fill: '#f0b030', larg: 0.8 }); traco([[7, -2], [13, 2], [12, 5], [6, 1]], { fill: '#e05a6a', larg: 0.8 });
    // peito verde em V com os "olhos" rosados
    traco([[-7, -14], [7, -14], [0, 2]], { fill: '#6ab84a', larg: 1.2 });
    for (const s2 of [-1, 1]) { traco(oval(s2 * 3, -8, 2.2, 1.3, 8), { fill: '#f08aa0', larg: 0.7 }); bolinha(s2 * 3, -8, 0.7, '#2b2b2b', { semLinha: true }); }
    // golinha preta
    traco([[-12, -14], [-8, -18], [-4, -14], [0, -18], [4, -14], [8, -18], [12, -14], [0, -12]], { fill: '#2b2b2b', larg: 1 });
    // cabeça redonda verde
    ctx.save(); ctx.translate(0, b);
    traco(oval(0, -30, 13, 13, 16), { fill: '#6ab84a', larg: 1.7 });
    traco([[10, -34], [22, -32], [24, -26], [18, -28], [10, -26]], { fill: '#f0a030', larg: 1.4 });   // bico laranja curvado
    traco(oval(2, -32, 4, 2.6, 10), { fill: '#f4f4f4', larg: 1 }); bolinha(3, -32, 1.3, '#1b1b1b', { semLinha: true });
    risco(-2, -35, 6, -35, { larg: 1.4 });   // pálpebra (olhar sério)
    ctx.restore();
  }, { hp: 50, atk: 22, xp: 520, trava: { chance: 0.25, txt: 'FICOU CONFUSO 💫' } }],
  ['litwick', 'LITWICK', 24, (t, a) => {   // igual à arte oficial: vela lilás, cera branca derretida, chama roxa-azul, 1 olho amarelo
    const ch = Math.sin(t * 7 + (a.fase || 0)), b = Math.sin(t * 2 + (a.fase || 0)) * 1;
    ctx.translate(0, b);
    // brilho da chama
    ctx.save(); ctx.globalAlpha = 0.25 + ch * 0.05; ctx.fillStyle = '#a090ff'; ctx.beginPath(); ctx.arc(0, -34, 18, 0, 7); ctx.fill(); ctx.restore();
    // corpo (vela) com a base derretida
    traco([[-13, -10], [-14, 12], [-11, 20], [-6, 18], [0, 21], [6, 18], [11, 20], [14, 12], [13, -10]], { fill: '#c4cce8', larg: 1.6 });
    for (const s2 of [-1, 1]) traco([[s2 * 13, 6], [s2 * 17, 9], [s2 * 13, 12]], { fill: '#c4cce8', larg: 1 });   // bracinhos
    // a cera branca derretida (o "cabelo")
    traco([[-14, -12], [-14, -2], [-11, 4], [-7, 0], [-4, 6], [2, 2], [4, -2], [7, 8], [11, 10], [14, 4], [14, -12]], { fill: '#f4f4f8', larg: 1.5 });
    // topo achatado
    traco(oval(0, -12, 14, 4, 16), { fill: '#d8e0f4', larg: 1.3 });
    // chama (gota roxa em cima, azul embaixo) com miolo claro
    ctx.save(); ctx.translate(0, -16);
    const g = ctx.createLinearGradient(0, -26, 0, 0); g.addColorStop(0, '#6a5ab8'); g.addColorStop(1, '#6a9ae0');
    ctx.fillStyle = g; ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-11, -2, -10, -14, ch * 1.5, -28); ctx.bezierCurveTo(10, -14, 11, -2, 0, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c8d8f8'; ctx.beginPath(); ctx.moveTo(0, -3); ctx.bezierCurveTo(-3, -6, -2, -12, ch * 0.6, -15); ctx.bezierCurveTo(2, -12, 3, -6, 0, -3); ctx.fill();
    ctx.restore();
    // olho amarelo (só um aparece) e sorriso
    traco(oval(6, 6, 2.2, 3, 8), { fill: '#d8b030', larg: 1 }); bolinha(6.4, 6.6, 0.9, '#5a4a10', { semLinha: true });
    traco([[-4, 12], [-1, 14], [2, 12]], { fechado: false, larg: 1.1 });
  }, { hp: 45, atk: 23, xp: 505 }],
  ['sigilyphouro', 'SIGILYPH DOURADO', 40, (t, a) => desSigilyphReal(t, a, true), { hp: 380, atk: 26, xp: 8000, pagina: 23, chama: ['unown', 'unown'], virapagina: true }],
]);
TURNO_CHEFE.virapagina = function* (a, e) {
  if (a.turno % 2 !== 0) return;
  bat.virando = { t: 0 };
  msg('O SIGILYPH DOURADO VIROU A PÁGINA! 📖', 1.6); rabiscoSom(0.9, 1800, 0.2);
  yield* espera(0.6);
  let voltaram = 0;
  for (const v of bat.ini) if (v !== a && v.hp <= 0) { v.hp = Math.ceil(v.max / 2); v.morto = 0; v.y = v.y0; v.x = v.x0; voltaram++; }
  yield* espera(0.8);
  if (voltaram) { msg(`Na página nova, ${voltaram} inimigo${voltaram > 1 ? 's' : ''} VOLTOU! 😱`, 1.6); yield* espera(1.2); }
  else if (vivos().length < 3) { chamarAjuda(['unown']); msg('Na página nova tinha um UNOWN!', 1.4); yield* espera(1); }
};
EFEITOS_DESENHO.push(b => {
  if (!b.virando) return;
  b.virando.t += DT * 0.9; const k = b.virando.t; if (k > 1) { b.virando = null; return; }
  // uma folha passando da direita pra esquerda
  const x = W - k * (W + 200), curva = Math.sin(k * Math.PI) * 160;
  ctx.save();
  const g = ctx.createLinearGradient(x - 60, 0, x + 60, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = g; ctx.fillRect(x - 60, 0, 120, H);
  ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x - curva, H / 2, x, H); ctx.lineTo(W + 10, H); ctx.lineTo(W + 10, 0); ctx.closePath();
  ctx.fillStyle = '#fbf6e9'; ctx.fill(); ctx.strokeStyle = '#c8bca8'; ctx.lineWidth = 2; ctx.stroke();
  ctx.clip(); ctx.strokeStyle = '#c8dcee'; ctx.lineWidth = 1; for (let y = 30; y < H; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
});

// =====================================================================================
// PÁGINA 6: CIDADE DOS FANTOCHES — MR. MIME
// =====================================================================================
function desMimeJr(t, a) {   // igual à arte oficial: cabeção rosa, gorro azul com pompom, nariz vermelho, bracinhos compridos
  // de vez em quando ele dá uma cambalhota e fica DE CABEÇA PRA BAIXO (plantando bananeira)
  const ciclo = ((t + (a.fase || 0) * 3) % 8 + 8) % 8, virada = ciclo < 4 ? 0 : 1, troca = Math.min(1, (ciclo % 4) / 0.45);
  const giro = virada ? Math.PI * troca : (ciclo < 0.45 ? Math.PI * (1 - troca) : 0);
  const pulo = Math.sin(Math.min(1, troca) * Math.PI) * (ciclo % 4 < 0.45 ? 14 : 0);
  ctx.translate(0, -pulo); ctx.translate(0, 1.5); ctx.rotate(giro); ctx.translate(0, -1.5);
  const b = Math.sin(t * 3 + (a.fase || 0)) * 2, ac = Math.sin(t * 4 + (a.fase || 0)) * 4, AZ = '#5a6a90', RS = '#f6dce6';
  // pezinhos azuis
  for (const s2 of [-1, 1]) traco([[s2 * 3, 18], [s2 * 8, 26], [s2 * 2, 24]], { fill: AZ, larg: 1 });
  // corpo rosa com babado e bolinha vermelha
  const babado = []; for (let i = 0; i <= 10; i++) { const an = i / 10 * Math.PI; babado.push([Math.cos(an) * 11, 12 + Math.sin(an) * 9 + (i % 2 ? 2 : 0)]); }
  traco([[-10, 4], [10, 4], ...babado], { fill: RS, larg: 1.4 });
  traco(oval(3, 12, 3.4, 3.4, 10), { fill: '#e8604a', larg: 0.9 });
  // bracinhos compridos com mãos redondas
  traco([[-8, 6], [-24, 14 + ac * 0.5]], { fechado: false, larg: 2.6, cor: RS }); traco(oval(-25, 14 + ac * 0.5, 2.6, 2.6, 8), { fill: RS, larg: 0.9 });
  traco([[8, 4], [20, -14 - ac]], { fechado: false, larg: 2.6, cor: RS }); traco(oval(20, -15 - ac, 2.6, 2.6, 8), { fill: RS, larg: 0.9 });
  ctx.translate(0, b);
  // cabeção
  traco(oval(0, -10, 14, 13, 16), { fill: RS, larg: 1.6 });
  // gorro azul com as bolotas dos lados e o pompom
  traco([[-14, -10], [-15, -20], [-8, -26], [4, -28], [8, -36], [12, -40], [14, -26], [16, -18], [14, -10], [8, -18], [-6, -18]], { fill: AZ, larg: 1.5 });
  for (const s2 of [-1, 1]) traco(oval(s2 * 15, -10, 4.6, 5.4, 10), { fill: AZ, larg: 1.3 });
  traco(oval(12, -43, 4, 4, 10), { fill: '#f4f4f4', larg: 1.2 });
  // olhos, nariz vermelho e boca aberta feliz
  traco(oval(-5, -11, 1.8, 2.6, 8), { fill: '#1b1b1b', semLinha: true }); traco(oval(6, -11, 1.8, 2.6, 8), { fill: '#1b1b1b', semLinha: true });
  traco(oval(1, -6, 3.6, 3, 10), { fill: '#e8604a', larg: 1 });
  traco([[-3, -2], [5, -2], [3, 3], [-1, 3]], { fill: '#8a2a3a', larg: 1 }); traco(oval(1, 1.4, 2, 1.2, 8), { fill: '#f08aa0', semLinha: true });
}
const desMimico = (grande) => (t, a) => {
  const s = grande ? 1 : 0.7, b = Math.sin(t * 3 + (a.fase || 0)) * 1.5;
  ctx.scale(s, s); ctx.translate(0, b);
  for (const sx of [-1, 1]) { traco(oval(sx * 8, 26, 8, 5, 10), { fill: '#3a6ad8' }); risco(sx * 6, 4, sx * 8, 22, { larg: 4, cor: '#f6e0e8' }); }
  traco(oval(0, 0, 14, 14, 14), { fill: '#f6e0e8' });
  for (const [x, y] of [[-6, -2], [6, 4], [0, 10]]) bolinha(x, y, 3, '#e3364a');
  for (const sx of [-1, 1]) { const mx = sx * (22 + Math.sin(t * 3) * 2); risco(sx * 12, -4, mx, -14, { larg: 3.5, cor: '#f6e0e8' }); traco(oval(mx, -16, 5, 5, 10), { fill: '#f6f6f6', larg: 1 }); }
  traco(oval(0, -22, 10, 9, 12), { fill: '#f6e0e8' });
  for (const sx of [-1, 1]) traco(oval(sx * 9, -30, 5, 5, 10), { fill: '#3a6ad8', larg: 1 });
  olho(-3, -23, 1.2, 1.6); olho(3, -23, 1.2, 1.6); traco([[-3, -17], [0, -15], [3, -17]], { fechado: false, larg: 1 });
  traco(oval(0, -20, 2.4, 2, 6), { fill: '#e3364a', larg: 0.6 });
};
NOVOS([
  ['mimejr', 'MIME JR.', 26, desMimeJr, { hp: 48, atk: 23, xp: 520 }],
  ['hatenna', 'HATENNA', 16, (t, a) => {
    traco(oval(0, 4, 11, 12, 12), { fill: '#e8a0d0' }); traco(oval(0, 8, 7, 6, 10), { fill: '#f6e8f0', larg: 0.8 });
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([Math.sin(u * 6 + t * 2) * 4, -6 - u * 26]); } traco(pts, { fechado: false, larg: 4, cor: '#e8a0d0' });
    bolinha(pts[10][0], pts[10][1], 3, '#8ae8f0'); olho(-3, 6, 1, 1.4); olho(3, 6, 1, 1.4);
  }, { hp: 46, atk: 23, xp: 515, trava: { chance: 0.25, txt: 'FICOU CONFUSO 💫' } }],
  ['inkay', 'INKAY', 30, (t, a) => {
    const b = Math.sin(t * 2.6 + (a.fase || 0)) * 3; ctx.translate(0, b - 14);
    traco(oval(0, -4, 12, 12, 14), { fill: '#3a4ab0' }); for (const [x, y] of [[-6, -6], [6, -6], [0, 2]]) bolinha(x, y, 2.4, '#f8d030');
    for (let i = 0; i < 4; i++) traco([[-6 + i * 4, 6], [-8 + i * 5 + Math.sin(t * 3 + i) * 2, 18], [-4 + i * 4, 6]], { fill: '#f6f6f6', larg: 0.8 });
    olho(-4, -6, 1.2, 1.6); olho(4, -6, 1.2, 1.6);
  }, { hp: 47, atk: 23, xp: 520 }],
  ['mrmime', 'MR. MIME', 32, desMimico(true), { hp: 400, atk: 27, xp: 8500, pagina: 24, chama: ['mimejr', 'mimejr'], parede: true }],
]);
TURNO_CHEFE.parede = function* (a, e) {
  if ((bat.paredeHp || 0) > 0) return;
  bat.paredeHp = 3; bat.paredeT = 0;
  msg('O MR. MIME DESENHOU UMA PAREDE INVISÍVEL! 🧱 (seus golpes voltam!)', 2);
  for (let i = 0; i < 5; i++) { rabiscoSom(0.1, 2600, 0.08); yield* espera(0.15); }
  yield* espera(0.6);
};
const _baterL2 = bater;
bater = function (alvo, dano) {
  if (alvo && alvo.parede && bat && bat.paredeHp > 0 && alvo.hp > 0) {   // bateu na parede: volta pra você
    bat.paredeHp--; const volta = Math.ceil(dano / 2);
    G.pv = Math.max(0, G.pv - volta); bat.eu.treme = 0.4; numero(bat.eu.x, bat.eu.y - 90, volta);
    bat.nums.push({ x: alvo.x - 120, y: alvo.y - 150, n: bat.paredeHp ? `BATEU NA PAREDE! (${bat.paredeHp})` : 'A PAREDE QUEBROU! 💥', cor: '#8a5ab0', t: 1.3 });
    som(1800, 600, 0.2, 'square', 0.06);
    return 0;
  }
  return _baterL2(alvo, dano);
};
EFEITOS_DESENHO.push(b => {
  if (!(b.paredeHp > 0)) return;
  const m = b.ini.find(e => e.parede); if (!m) return;
  const x = m.x - 120, br = 0.5 + Math.sin(tempo * 4) * 0.2;
  ctx.save(); ctx.globalAlpha = br;
  ctx.fillStyle = 'rgba(200,230,255,0.25)'; ctx.fillRect(x - 12, 160, 24, 290);
  ctx.strokeStyle = '#8ab8e8'; ctx.lineWidth = 2; ctx.strokeRect(x - 12, 160, 24, 290);
  for (let i = 0; i < b.paredeHp * 3; i++) risco(x - 10, 180 + i * 28, x + 10, 194 + i * 28, { larg: 1.2, cor: '#ffffff' });
  ctx.restore();
});

// =====================================================================================
// PÁGINA 7: PIRÂMIDE DOS PIXELS — PORYGON-Z
// =====================================================================================
const desPory = (z) => (t, a) => {
  const b = Math.sin(t * 2.4 + (a.fase || 0)) * 2; ctx.translate(0, b - 6);
  const R = '#e85a8a', A = '#3a8ad8';
  traco([[-12, -6], [8, -6], [16, 0], [8, 6], [-12, 6]], { fill: R, larg: 1.4 });           // cabeça bico
  traco(retPts(-18, -14, 14, 10, 4), { fill: z ? A : R, larg: 1.2 });
  traco(retPts(-14, 6, 18, 14, 4), { fill: A, larg: 1.4 });
  for (const s of [-1, 1]) traco(retPts(-6 + s * 10, 20, 6, 6, 3), { fill: R, larg: 1 });
  if (z) { traco([[-18, -14], [-28, -24], [-22, -10]], { fill: R, larg: 1 }); traco(oval(4, -2, 3, 3, 8), { fill: '#f8d030', larg: 0.8 }); bolinha(4 + Math.sin(t * 5) * 1, -2, 1.2, '#e3364a', { semLinha: true }); }
  else { traco(oval(2, -2, 2, 2, 6), { fill: '#fff', larg: 0.7 }); }
};
NOVOS([
  ['porygon', 'PORYGON', 26, desPory(false), { hp: 50, atk: 24, xp: 540 }],
  ['rotom', 'ROTOM', 30, (t, a) => {
    const b = Math.sin(t * 4 + (a.fase || 0)) * 3; ctx.translate(0, b - 16);
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#8ad8ff'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.restore();
    traco(oval(0, 0, 11, 11, 14), { fill: '#f06a3a' }); for (const s of [-1, 1]) traco([[s * 8, -6], [s * 18, -14 + Math.sin(t * 6) * 3], [s * 12, -2]], { fill: '#8ad8ff', larg: 1 });
    traco(oval(-4, -2, 2.6, 3.2, 8), { fill: '#8ad8ff', larg: 0.8 }); traco(oval(4, -2, 2.6, 3.2, 8), { fill: '#8ad8ff', larg: 0.8 });
    traco([[-4, 5], [0, 7], [4, 5]], { fechado: false, larg: 1 });
  }, { hp: 48, atk: 25, xp: 545, trava: { chance: 0.25, txt: 'FICOU PARALISADO ⚡' } }],
  ['magneton', 'MAGNETON', 34, (t, a) => {
    const b = Math.sin(t * 2.2 + (a.fase || 0)) * 3; ctx.translate(0, b - 16);
    for (const [x, y] of [[0, -12], [-12, 6], [12, 6]]) { ctx.save(); ctx.translate(x, y); ctx.scale(0.7, 0.7); DES.magnemite(t, a); ctx.restore(); }
  }, { hp: 52, atk: 25, xp: 560, def: 2 }],
  ['porygonz', 'PORYGON-Z', 34, desPory(true), { hp: 420, atk: 28, xp: 9000, pagina: 25, chama: ['porygon', 'rotom'], pixel: true }],
]);
TURNO_CHEFE.pixel = function* (a, e) {
  bat.pix = Math.min(9, (bat.pix || 1) + 2);
  msg('O PORYGON-Z BUGOU O PAPEL! 👾 Tudo virou PIXEL!', 1.6);
  for (let i = 0; i < 6; i++) { som(200 + Math.random() * 1800, 200 + Math.random() * 1800, 0.06, 'square', 0.05); yield* espera(0.08); }
  bat.glitchT = 0.6; yield* espera(0.7);
};
const _numeroL2 = numero;
numero = function (x, y, n, cor) {   // com a tela bugada, o número mostrado pode estar errado
  if (bat && bat.pix >= 3 && typeof n === 'number' && Math.random() < 0.5) n = Math.floor(Math.random() * 999);
  return _numeroL2(x, y, n, cor);
};
let pixTmp = null;
const _desenharBatalhaL2b = desenharBatalha;
desenharBatalha = function () {
  // DHELMISE: o papel pendurado balança
  if (bat && bat.balanco) {
    ctx.fillStyle = '#123a5a'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) { ctx.fillStyle = 'rgba(200,240,255,0.25)'; ctx.beginPath(); ctx.arc(h2(i, 81) * W, H - ((tempo * 40 + h2(81, i) * H) % H), 3 + i % 4, 0, 7); ctx.fill(); }
    ctx.save(); ctx.translate(W / 2, -60); ctx.rotate(Math.sin(tempo * 1.4) * bat.balanco); ctx.translate(-W / 2, 60);
    _desenharBatalhaL2b(); ctx.restore();
    risco(W / 2, -60, W / 2, 0, { larg: 4, cor: '#6a5e50' });
  } else _desenharBatalhaL2b();
  // PORYGON-Z: tudo pixelado
  if (bat && bat.pix > 1) {
    const cv = ctx.canvas, b = bat.pix;
    if (!pixTmp) pixTmp = document.createElement('canvas');
    const pw = Math.max(1, Math.round(cv.width / (b * ESCALA))), ph = Math.max(1, Math.round(cv.height / (b * ESCALA)));
    if (pixTmp.width !== pw || pixTmp.height !== ph) { pixTmp.width = pw; pixTmp.height = ph; }
    const pc = pixTmp.getContext('2d'); pc.imageSmoothingEnabled = true; pc.drawImage(cv, 0, 0, pw, ph);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(pixTmp, 0, 0, cv.width, cv.height); ctx.restore();
    if (bat.glitchT > 0) {
      bat.glitchT -= DT;
      for (let i = 0; i < 8; i++) { ctx.fillStyle = ['rgba(232,90,138,0.6)', 'rgba(58,138,216,0.6)', 'rgba(90,232,120,0.5)'][i % 3]; ctx.fillRect(Math.random() * W, Math.random() * H, 40 + Math.random() * 160, 6 + Math.random() * 20); }
    }
  }
};

// =====================================================================================
// DECORAÇÃO NOVA
// =====================================================================================
DECOR.bau = (x, y) => { traco(retPts(x - 40, y - 46, 80, 46, 8), { fill: '#8a5a2a', larg: 2 }); traco(retPts(x - 42, y - 62, 84, 20, 10), { fill: '#a06a32', larg: 2 }); traco(retPts(x - 6, y - 50, 12, 12, 4), { fill: '#e8c040', larg: 1.2 }); ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(tempo * 3) * 0.3; escreve('✦', x + 30, y - 70, 18, { cor: '#e8c040' }); ctx.restore(); };
DECOR.canhao = (x, y) => { traco([[x - 50, y - 30], [x + 40, y - 50], [x + 46, y - 34], [x - 44, y - 14]], { fill: '#3a3a40', larg: 2 }); traco(oval(x - 30, y - 10, 16, 16, 12), { fill: '#6a4a2a', larg: 1.6 }); traco(oval(x + 20, y - 10, 16, 16, 12), { fill: '#6a4a2a', larg: 1.6 }); };
DECOR.cogubrilho = (x, y, s, cor) => {
  const c = cor || '#a87ae0', br = 0.6 + Math.sin(tempo * 2 + x) * 0.4;
  ctx.save(); ctx.globalAlpha = 0.3 * br; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - 120, 110, 0, 7); ctx.fill(); ctx.restore();
  traco(retPts(x - 14, y - 120, 28, 120, 12), { fill: '#e8dcc8', larg: 2 });
  traco([[x - 90, y - 110], [x - 60, y - 170], [x, y - 190], [x + 60, y - 170], [x + 90, y - 110]], { fill: c, larg: 2.2 });
  for (const [dx, dy] of [[-40, -150], [20, -168], [50, -130], [-10, -130]]) traco(oval(x + dx, y + dy, 9, 7, 10), { fill: '#f0e0ff', larg: 1 });
};
DECOR.palmeira = (x, y) => {
  traco([[x - 8, y], [x - 2, y - 160], [x + 6, y - 160], [x + 10, y]], { fill: '#a87a4a', larg: 2 });
  for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * 0.6; traco([[x + 2, y - 160], [x + 2 + Math.cos(an) * 70, y - 160 + Math.sin(an) * 30 + 30], [x + 2 + Math.cos(an) * 40, y - 150]], { fill: '#4aa84a', larg: 1.6 }); }
};
DECOR.onda = (x, y) => { ctx.save(); ctx.strokeStyle = '#3a8ad8'; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k <= 200; k += 10) ctx.lineTo(x - 100 + k, y - 10 + Math.sin(k * 0.06 + tempo * 2) * 8); ctx.stroke(); ctx.restore(); };
DECOR.pilhalivros = (x, y, s, n) => {
  const cores = ['#c8303a', '#3a6ad8', '#3aa84a', '#e8a030', '#8a5ab0', '#2a4a6a'];
  for (let i = 0; i < (n || 6); i++) { const w = 150 - (i % 3) * 14, dx = Math.sin(i * 2.3) * 12; traco(retPts(x - w / 2 + dx, y - 34 - i * 34, w, 32, 8), { fill: cores[i % 6], larg: 1.8 }); risco(x - w / 2 + dx + 8, y - 18 - i * 34, x + w / 2 + dx - 8, y - 18 - i * 34, { larg: 1, cor: 'rgba(255,255,255,0.5)' }); }
};
DECOR.vela = (x, y) => { traco(retPts(x - 8, y - 60, 16, 60, 6), { fill: '#f6f2ea', larg: 1.6 }); traco([[x, y - 62], [x - 6, y - 74], [x + Math.sin(tempo * 8) * 2, y - 88], [x + 6, y - 74]], { fill: '#f8a030', larg: 1 }); ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffd080'; ctx.beginPath(); ctx.arc(x, y - 76, 40, 0, 7); ctx.fill(); ctx.restore(); };
DECOR.teatrinho = (x, y) => {
  traco(retPts(x - 90, y - 220, 180, 220, 10), { fill: '#8a3a4a', larg: 2.2 });
  traco(retPts(x - 70, y - 190, 140, 100, 8), { fill: '#2a1a2a', larg: 1.8 });
  for (const s of [-1, 1]) traco([[x + s * 70, y - 190], [x + s * 30, y - 190], [x + s * 50, y - 120], [x + s * 70, y - 90]], { fill: '#c8303a', larg: 1.4 });
  const b = Math.sin(tempo * 3 + x) * 6; traco(oval(x, y - 130 + b, 14, 14, 12), { fill: '#f6e0e8', larg: 1.4 }); olho(x - 4, y - 132 + b, 1.4, 1.8); olho(x + 4, y - 132 + b, 1.4, 1.8);
  risco(x, y - 260, x, y - 145 + b, { larg: 1, cor: '#888' });
};
DECOR.piramidepixel = (x, y) => {
  const t = Math.floor(tempo * 2);
  for (let r = 0; r < 8; r++) for (let c = 0; c <= r; c++) {
    const bx = x - r * 16 + c * 32, by = y - 260 + r * 32;
    ctx.fillStyle = h2(r * 9 + c, t) > 0.92 ? '#5ae878' : ((r + c) % 2 ? '#c8a040' : '#b89030'); ctx.fillRect(bx - 16, by, 32, 32);
    ctx.strokeStyle = '#6a5010'; ctx.lineWidth = 1; ctx.strokeRect(bx - 16, by, 32, 32);
  }
};
DECOR.blocos = (x, y) => { for (let i = 0; i < 5; i++) { const bx = x - 40 + (i % 3) * 30, by = y - 30 - Math.floor(i / 3) * 30; ctx.fillStyle = ['#e85a8a', '#3a8ad8', '#5ae878'][i % 3]; ctx.fillRect(bx, by, 28, 28); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, 28, 28); } };
DESENHO_COISA.concha2 = (x, y) => DESENHO_COISA.concha(x, y);
DESENHO_COISA.cogucura = (x, y) => { DECOR.cogubrilho(x, y + 60, 0.4, '#5ae0a0'); escreve('✚', x, y - 150, 20, { cor: '#3aa84a', contorno: '#fff' }); };
DESENHO_COISA.rede = (x, y) => { traco(oval(x, y - 20, 40, 14, 14), { fill: '#e8dcc0', larg: 2 }); for (const s of [-1, 1]) risco(x + s * 40, y - 20, x + s * 46, y - 70, { larg: 3, cor: '#8a5a3a' }); };
DESENHO_COISA.livrocura = (x, y) => { traco(retPts(x - 40, y - 30, 80, 26, 6), { fill: '#3aa84a', larg: 2 }); escreve('✚', x, y - 17, 18, { cor: '#fff' }); };
DESENHO_COISA.cortina = (x, y) => { traco(retPts(x - 34, y - 70, 68, 66, 6), { fill: '#c8303a', larg: 2 }); escreve('♥', x, y - 38, 22, { cor: '#fff' }); };
DESENHO_COISA.disquete = (x, y) => { traco(retPts(x - 24, y - 50, 48, 48, 6), { fill: '#3a4a8a', larg: 2 }); ctx.fillStyle = '#c8ccd6'; ctx.fillRect(x - 14, y - 50, 28, 16); ctx.fillStyle = '#f6f6f6'; ctx.fillRect(x - 16, y - 26, 32, 20); escreve('✚', x, y - 16, 14, { cor: '#3aa84a' }); };

// =====================================================================================
// AS 6 PÁGINAS
// =====================================================================================
paginaPadrao({ pag: 20, voltar: { area: 'fab3', x: 1750 }, proxima: { area: 'cogu1', txt: 'LIVRO 2 · PÁGINA 3: FLORESTA DOS COGUMELOS' },
  areas: [
    { id: 'naufragio1', dados: { nome: 'RECIFE DO NAUFRÁGIO', ceu: '#3a8ac8', linha: '#5aa0d8', morro: ['#2a6aa0', '#205a90'], chao: '#e0d0a0', risca: '#c0b080', mar: true, escuro: 0.2,
      decor: [['placa', 110, 25, 'NAVIO AFUNDADO'], ['coral', 300, 8, '#f07a8a'], ['navio', 700, 2], ['alga', 1000, 120], ['canhao', 1300, 6], ['coral', 1600, 4, '#f8a040'], ['placa', 1840, 25, 'CONVÉS →']],
      vagantes: [[600, 80, 1, 'clamperl'], [1050, 40, 2, 'wailmer'], [1450, 110, 2, 'frillish']] } },
    { id: 'naufragio2', dados: { nome: 'DENTRO DO NAVIO', ceu: '#2a4a6a', linha: '#3a5a7a', morro: ['#5a3a2a', '#4a2e20'], chao: '#8a6a4a', risca: '#6a4a2a', mar: true, escuro: 0.5,
      decor: [['placa', 110, 25, 'DENTRO DO NAVIO'], ['canhao', 400, 6], ['bau', 700, 125], ['canhao', 1000, 4], ['alga', 1300, 10], ['bau', 1650, 6], ['placa', 2040, 25, 'PORÃO →']],
      vagantes: [[500, 60, 2, 'frillish'], [900, 100, 2, 'clamperl'], [1300, 40, 3, 'wailmer']] } },
    { id: 'naufragio3', dados: { nome: 'PORÃO DO TESOURO', ceu: '#1a2a40', linha: '#2a3a50', morro: ['#3a2a1e', '#2e2016'], chao: '#6a5a3a', risca: '#4a3a2a', mar: true, escuro: 0.65,
      decor: [['placa', 110, 25, 'PORÃO DO TESOURO'], ['bau', 400, 4], ['bau', 700, 120], ['canhao', 1000, 6], ['bau', 1820, 5]],
      vagantes: [[550, 70, 3, 'wailmer'], [950, 110, 2, 'jellicent']] } },
  ],
  guia: { esp: 'clamperl', falas: ['Plim! Você caiu num NAVIO PIRATA AFUNDADO!', 'O capitão daqui é o DHELMISE: uma âncora viva cheia de alga.', 'Ele joga a ÂNCORA no papel e o papel fica pendurado, BALANÇANDO!'] },
  meowth: ['Miau! Blub! Eu achei esse tesouro aqui! Quer comprar?', 'Tem BOMBA VOLTORB também!'],
  desafios: [{ time: ['wailmer', 'wailmer', 'clamperl'], fala: ['FUUUSH! A gente guarda o navio!', 'Batalha?'], depois: ['Fush... pode passar.'] },
             { time: ['jellicent', 'jellicent', 'frillish'], fala: ['Uuuh... ninguém mexe no tesouro do capitão!'], depois: ['Uuuh... vai lá.'] }],
  chefe: { id: 'dhelmise', tam: 1.5, grito: 'ÂNCORA AO MAR! ⚓',
    antes: ['...', '(Uma âncora enorme se mexe sozinha. Algas saem dela como cabelo.)', 'QUEM ENTROU NO MEU NAVIO?! VAI BALANÇAR ATÉ ENJOAR!'],
    depois: ['...', '(O DHELMISE afunda devagar no porão e fica quietinho.)'] },
  cura: { desenho: 'concha2', txt: 'A concha mágica soltou bolhas de cura! PV e PE cheios! 🐚' },
  respawn: ['Plim! Você afundou! Te levei de volta pro RECIFE.', 'A concha cura você. Tenta de novo!'],
  fim: ['Você venceu o DHELMISE, o capitão afundado!', 'Uma corrente te puxou pra uma floresta escura... a PÁGINA 3 é a FLORESTA DOS COGUMELOS! 🍄'],
});
paginaPadrao({ pag: 21, voltar: { area: 'naufragio3', x: 1750 }, proxima: { area: 'wailord1', txt: 'LIVRO 2 · PÁGINA 4: CIDADE NAS COSTAS DO WAILORD' },
  areas: [
    { id: 'cogu1', dados: { nome: 'ENTRADA DOS COGUMELOS', ceu: '#2a1a4a', linha: '#3a2a5a', morro: ['#3a2a5a', '#2e2048'], chao: '#5a4a6a', risca: '#4a3a5a', noite: true,
      decor: [['placa', 110, 25, 'FLORESTA DOS COGUMELOS'], ['cogubrilho', 350, 4, '#a87ae0'], ['cogubrilho', 700, 120, '#5ae0c0'], ['cogubrilho', 1050, 6, '#e87ab0'], ['cogubrilho', 1450, 4], ['placa', 1840, 25, 'TRILHA →']],
      vagantes: [[600, 80, 1, 'morelull'], [1050, 40, 2, 'foongus'], [1450, 110, 2, 'morelull']] } },
    { id: 'cogu2', dados: { nome: 'TRILHA DOS ESPOROS', ceu: '#1e1238', linha: '#2e2048', morro: ['#2e2048', '#24183a'], chao: '#4a3a5a', risca: '#3a2a4a', noite: true, escuro: 0.55,
      decor: [['placa', 110, 25, 'TRILHA DOS ESPOROS'], ['cogubrilho', 400, 6, '#5ae0c0'], ['cogubrilho', 800, 120], ['cogubrilho', 1200, 4, '#e87ab0'], ['cogubrilho', 1650, 6, '#5ae0c0'], ['placa', 2040, 25, 'CLAREIRA →']],
      vagantes: [[500, 60, 2, 'foongus'], [900, 100, 2, 'amoonguss'], [1300, 40, 3, 'morelull']] } },
    { id: 'cogu3', dados: { nome: 'CLAREIRA DO SHIINOTIC', ceu: '#140a28', linha: '#22163a', morro: ['#24183a', '#1a1030'], chao: '#3a2e4a', risca: '#2e2240', noite: true, escuro: 0.7,
      decor: [['placa', 110, 25, 'CLAREIRA'], ['cogubrilho', 400, 4, '#e87ab0'], ['cogubrilho', 800, 125, '#a87ae0'], ['cogubrilho', 1200, 6, '#5ae0c0'], ['cogubrilho', 1830, 4]],
      vagantes: [[550, 70, 3, 'morelull'], [950, 110, 2, 'amoonguss']] } },
  ],
  guia: { esp: 'morelull', falas: ['Zzz... oi... aqui é a FLORESTA DOS COGUMELOS QUE BRILHAM...', 'O SHIINOTIC apaga toda a luz. Só os cogumelos brilham.', 'E os ESPOROS dele dão sono... e aí os cogumelos sugam sua vida... zzz...'] },
  meowth: ['Miau! Tá escuro! Mas minha loja brilha!', 'Leva FRUTA LUM, ela acorda você!'],
  desafios: [{ time: ['foongus', 'foongus', 'amoonguss'], fala: ['Hehe! A gente parece POKÉBOLA!', 'Batalha?'], depois: ['Hehe... era pegadinha.'] },
             { time: ['amoonguss', 'morelull', 'amoonguss'], fala: ['Ninguém acorda o SHIINOTIC!'], depois: ['Zzz... pode ir.'] }],
  chefe: { id: 'shiinotic', tam: 1.4, grito: 'APAGUEM AS LUZES... 🍄',
    antes: ['...', '(Um cogumelo enorme com pernas se acende no escuro.)', 'Shhh... DURMA... os cogumelos estão com fome...'],
    depois: ['...', '(O SHIINOTIC brilha bem fraquinho e deixa você passar.)'] },
  cura: { desenho: 'cogucura', txt: 'O cogumelo verde curou você! PV e PE cheios! 🍄' },
  respawn: ['Zzz... você dormiu demais. Te acordei aqui na ENTRADA.', 'O cogumelo verde cura você. Tenta de novo!'],
  fim: ['Você venceu o SHIINOTIC e a floresta acendeu!', 'Lá na frente tem uma ilha que se mexe... a PÁGINA 4 é a CIDADE NAS COSTAS DO WAILORD! 🐋'],
});
paginaPadrao({ pag: 22, voltar: { area: 'cogu3', x: 1750 }, proxima: { area: 'livros1', txt: 'LIVRO 2 · PÁGINA 5: TORRE DE LIVROS GIGANTES' },
  areas: [
    { id: 'wailord1', dados: { nome: 'CAUDA DO WAILORD', ceu: '#a8d8f8', linha: '#8ac0e8', morro: ['#3a6ad8', '#3060c8'], chao: '#5a80d8', risca: '#4a6ac8', vento: 120,
      decor: [['placa', 110, 25, 'CIDADE NO WAILORD'], ['onda', 300, 0], ['palmeira', 500, 6], ['onda', 800, 0], ['casa', 1100, 4, '#f0a060'], ['palmeira', 1450, 120], ['placa', 1840, 25, 'VILA →']],
      vagantes: [[600, 80, 1, 'wingull'], [1050, 40, 2, 'corphish'], [1450, 110, 2, 'wingull']] } },
    { id: 'wailord2', dados: { nome: 'VILA NAS COSTAS', ceu: '#b8e0fa', linha: '#98c8ec', morro: ['#3a6ad8', '#3060c8'], chao: '#5a80d8', risca: '#4a6ac8',
      decor: [['placa', 110, 25, 'VILA NAS COSTAS'], ['casa', 400, 4, '#e86a6a'], ['palmeira', 650, 120], ['casa', 900, 6, '#6ac0e8'], ['casa', 1300, 4, '#f0d060'], ['palmeira', 1700, 6], ['placa', 2040, 25, 'CABEÇA →']],
      vagantes: [[500, 60, 2, 'luvdisc'], [900, 100, 2, 'corphish'], [1300, 40, 3, 'wingull']] } },
    { id: 'wailord3', dados: { nome: 'CABEÇA DO WAILORD', ceu: '#88c8f0', linha: '#68b0e0', morro: ['#2a5ac8', '#2050b8'], chao: '#4a70c8', risca: '#3a5ab8', vento: 160,
      decor: [['placa', 110, 25, 'CABEÇA DO WAILORD'], ['onda', 400, 0], ['palmeira', 700, 4], ['onda', 1100, 0], ['onda', 1800, 0]],
      vagantes: [[550, 70, 3, 'wingull'], [950, 110, 2, 'luvdisc']] } },
  ],
  guia: { esp: 'wingull', falas: ['Piu! Sabia que essa ILHA é um WAILORD de verdade?!', 'A cidade inteira mora nas costas dele.', 'Se lutar com ele, ele MERGULHA... e a água sobe no papel! Se cobrir você, fica SEM AR!'] },
  meowth: ['Miau! Até numa baleia eu tenho loja!', 'Compra rápido, antes que ele mergulhe!'],
  desafios: [{ time: ['corphish', 'corphish', 'luvdisc'], fala: ['CLAC CLAC! A praia é nossa!', 'Batalha?'], depois: ['Clac... ok.'] },
             { time: ['wingull', 'wingull', 'corphish'], fala: ['PIU! Ninguém acorda o WAILORD!'], depois: ['Piu... boa sorte.'] }],
  chefe: { id: 'wailord', tam: 1.6, grito: 'FUUUUSHHH!! VOU MERGULHAR! 🌊',
    antes: ['...', '(O chão inteiro treme. A cidade fica em silêncio.)', 'BUOOOOOM... QUEM TÁ ANDANDO NA MINHA CABEÇA?'],
    depois: ['...', '(O WAILORD solta um jato de água bem alto, feliz.)'] },
  cura: { desenho: 'rede', txt: 'Você deitou na rede de praia. PV e PE cheios! 🏝️' },
  respawn: ['Piu! Você afogou! Te puxei pra CAUDA.', 'A rede cura você. Tenta de novo!'],
  fim: ['Você venceu o WAILORD, a ilha que nada!', 'Ele te deixou numa torre feita de LIVROS... a PÁGINA 5 é a TORRE DE LIVROS GIGANTES! 📚'],
});
paginaPadrao({ pag: 23, voltar: { area: 'wailord3', x: 1750 }, proxima: { area: 'fantoche1', txt: 'LIVRO 2 · PÁGINA 6: CIDADE DOS FANTOCHES' },
  areas: [
    { id: 'livros1', dados: { nome: 'PÉ DA TORRE DE LIVROS', ceu: '#f0e4c8', linha: '#e0d0a8', morro: ['#c8a878', '#b89868'], chao: '#d8c4a0', risca: '#b8a480',
      decor: [['placa', 110, 25, 'TORRE DE LIVROS'], ['pilhalivros', 350, 4, 5], ['vela', 600, 120], ['pilhalivros', 850, 6, 8], ['pilhalivros', 1250, 4, 6], ['vela', 1500, 125], ['placa', 1840, 25, 'ESCADA →']],
      vagantes: [[600, 80, 1, 'unown'], [1050, 40, 2, 'litwick'], [1450, 110, 2, 'xatu']] } },
    { id: 'livros2', dados: { nome: 'ESCADA DE ENCICLOPÉDIAS', ceu: '#e0d0b0', linha: '#d0bc98', morro: ['#a88858', '#987848'], chao: '#c8b490', risca: '#a89470',
      decor: [['placa', 110, 25, 'ESCADA DE LIVROS'], ['pilhalivros', 400, 6, 9], ['vela', 700, 125], ['pilhalivros', 1000, 4, 7], ['pilhalivros', 1400, 6, 10], ['vela', 1750, 120], ['placa', 2040, 25, 'TOPO →']],
      vagantes: [[500, 60, 2, 'litwick'], [900, 100, 2, 'unown'], [1300, 40, 3, 'unown']] } },
    { id: 'livros3', dados: { nome: 'TOPO DA TORRE', ceu: '#3a2a4a', linha: '#4a3a5a', morro: ['#5a4a6a', '#4a3a5a'], chao: '#b8a480', risca: '#988460', noite: true,
      decor: [['placa', 110, 25, 'TOPO DA TORRE'], ['vela', 400, 120], ['pilhalivros', 700, 4, 4], ['vela', 1000, 125], ['pilhalivros', 1820, 4, 5]],
      vagantes: [[550, 70, 3, 'xatu'], [950, 110, 2, 'litwick']] } },
  ],
  guia: { esp: 'xatu', falas: ['...', '(O XATU vira a cabeça devagar.)', 'O SIGILYPH DOURADO VIRA AS PÁGINAS. NA PÁGINA NOVA, QUEM VOCÊ VENCEU... VOLTA.', 'VENÇA OS AJUDANTES POR ÚLTIMO... OU NÃO VENÇA.'] },
  meowth: ['Miau! Eu leio os livros daqui... só as figurinhas.', 'Compra alguma coisa!'],
  desafios: [{ time: ['unown', 'unown', 'unown'], fala: ['?!?!', '(Três letras vivas pulam em você!)'], depois: ['...!'] },
             { time: ['litwick', 'xatu', 'litwick'], fala: ['A luz das velas protege o topo!'], depois: ['...pode subir.'] }],
  chefe: { id: 'sigilyphouro', tam: 1.4, grito: 'VIRANDO A PÁGINA! 📖', junto: ['unown'],
    antes: ['...', '(Um pássaro dourado flutua entre os livros. As asas parecem páginas.)', 'EU SOU O GUARDIÃO DOS LIVROS. TODA HISTÓRIA PODE SER LIDA DE NOVO.'],
    depois: ['...', '(O SIGILYPH DOURADO fecha o livro e se acomoda na estante.)'] },
  cura: { desenho: 'livrocura', txt: 'Você leu um livro de receitas de cura! PV e PE cheios! 📗' },
  respawn: ['...VOCÊ CAIU DA TORRE. EU TE TROUXE DE VOLTA.', 'O livro verde cura você. Tenta de novo!'],
  fim: ['Você venceu o SIGILYPH DOURADO!', 'No último livro tinha uma cidade de fantoches... a PÁGINA 6 é a CIDADE DOS FANTOCHES! 🎭'],
});
paginaPadrao({ pag: 24, voltar: { area: 'livros3', x: 1750 }, proxima: { area: 'pixel1', txt: 'LIVRO 2 · PÁGINA 7: PIRÂMIDE DOS PIXELS' },
  areas: [
    { id: 'fantoche1', dados: { nome: 'PRAÇA DOS FANTOCHES', ceu: '#f0d8e0', linha: '#e0c0cc', morro: ['#c88898', '#b87888'], chao: '#e0c8b0', risca: '#c0a890',
      decor: [['placa', 110, 25, 'CIDADE DOS FANTOCHES'], ['teatrinho', 400, 4], ['predio', 750, 0, '#f6e0e8'], ['teatrinho', 1100, 6], ['predio', 1500, 0, '#e8d8f0'], ['placa', 1840, 25, 'RUA →']],
      vagantes: [[600, 80, 1, 'mimejr'], [1050, 40, 2, 'hatenna'], [1450, 110, 2, 'inkay']] } },
    { id: 'fantoche2', dados: { nome: 'RUA DAS CORDINHAS', ceu: '#e0c8d8', linha: '#d0b0c4', morro: ['#a87888', '#986878'], chao: '#d0b8a0', risca: '#b09880',
      decor: [['placa', 110, 25, 'RUA DAS CORDINHAS'], ['teatrinho', 450, 6], ['predio', 800, 0, '#f0d0d8'], ['teatrinho', 1200, 4], ['teatrinho', 1650, 6], ['placa', 2040, 25, 'TEATRO →']],
      vagantes: [[500, 60, 2, 'inkay'], [900, 100, 2, 'mimejr'], [1300, 40, 3, 'hatenna']] } },
    { id: 'fantoche3', dados: { nome: 'GRANDE TEATRO', ceu: '#2a1a2a', linha: '#3a2a3a', morro: ['#6a2a3a', '#5a2030'], chao: '#8a5a3a', risca: '#6a4a2a', noite: true,
      decor: [['placa', 110, 25, 'GRANDE TEATRO'], ['teatrinho', 400, 4], ['teatrinho', 800, 120], ['teatrinho', 1200, 6], ['teatrinho', 1830, 4]],
      vagantes: [[550, 70, 3, 'mimejr'], [950, 110, 2, 'inkay']] } },
  ],
  guia: { esp: 'mimejr', falas: ['(O MIME JR. faz mímica: ele empurra uma parede que não existe.)', '(Depois ele aponta pro GRANDE TEATRO e faz cara de medo.)', 'Psst... o MR. MIME desenha PAREDES INVISÍVEIS. Seus golpes batem nelas e VOLTAM. Bate 3 vezes que quebra!'] },
  meowth: ['Miau! Aqui todo mundo fala por mímica. Menos eu!', 'Compra alguma coisa!'],
  desafios: [{ time: ['hatenna', 'hatenna', 'inkay'], fala: ['A gente lê sua mente! Você vai dizer "SIM"!', 'Batalha?'], depois: ['Viu? A gente sabia.'] },
             { time: ['mimejr', 'inkay', 'mimejr'], fala: ['(Os dois fazem mímica de briga.)'], depois: ['(Eles fazem uma reverência.)'] }],
  chefe: { id: 'mrmime', tam: 1.5, grito: '(O MR. MIME desenha uma parede no ar e sorri.) 🧱',
    antes: ['...', '(O MR. MIME faz uma reverência... e bate numa parede que ninguém vê.)', '(Ele aponta pra você e faz sinal de "PODE VIR".)'],
    depois: ['...', '(O MR. MIME aplaude, de mímica.)'] },
  cura: { desenho: 'cortina', txt: 'Atrás da cortina tinha um camarim confortável! PV e PE cheios! 🎭' },
  respawn: ['(O MIME JR. te carrega de mímica até a PRAÇA.)', 'A cortina cura você. Tenta de novo!'],
  fim: ['Você venceu o MR. MIME e quebrou todas as paredes!', 'Atrás do palco tinha um portal quadradinho... a PÁGINA 7 é a PIRÂMIDE DOS PIXELS! 👾'],
});
paginaPadrao({ pag: 25, voltar: { area: 'fantoche3', x: 1750 },
  areas: [
    { id: 'pixel1', dados: { nome: 'DESERTO DE 8 BITS', ceu: '#f8e0a0', linha: '#e8c880', morro: ['#d8a850', '#c89840'], chao: '#e8c878', risca: '#c8a858',
      decor: [['placa', 110, 25, 'PIRÂMIDE DOS PIXELS'], ['blocos', 350, 6], ['piramidepixel', 700, 0], ['blocos', 1100, 120], ['piramidepixel', 1450, 0], ['placa', 1840, 25, 'ENTRADA →']],
      vagantes: [[600, 80, 1, 'porygon'], [1050, 40, 2, 'rotom'], [1450, 110, 2, 'magneton']] } },
    { id: 'pixel2', dados: { nome: 'CORREDOR BUGADO', ceu: '#2a2a3a', linha: '#3a3a4a', morro: ['#3a3a50', '#2e2e42'], chao: '#5a5a6a', risca: '#4a4a5a', noite: true,
      decor: [['placa', 110, 25, 'CORREDOR BUGADO'], ['blocos', 400, 6], ['blocos', 800, 120], ['blocos', 1200, 4], ['blocos', 1650, 6], ['placa', 2040, 25, 'CÂMARA →']],
      vagantes: [[500, 60, 2, 'rotom'], [900, 100, 2, 'porygon'], [1300, 40, 3, 'magneton']] } },
    { id: 'pixel3', dados: { nome: 'CÂMARA DO PORYGON-Z', ceu: '#101018', linha: '#1a1a28', morro: ['#20203a', '#18182e'], chao: '#4a4a5a', risca: '#3a3a4a', noite: true, escuro: 0.5,
      decor: [['placa', 110, 25, 'CÂMARA'], ['blocos', 400, 4], ['blocos', 800, 120], ['blocos', 1200, 6], ['blocos', 1830, 4]],
      vagantes: [[550, 70, 3, 'magneton'], [950, 110, 2, 'rotom']] } },
  ],
  guia: { esp: 'porygon', falas: ['BIP BOP! VOCÊ ENTROU NUM JOGO ANTIGO!', 'O PORYGON-Z deixa TUDO PIXELADO. Quanto mais ele bate, maiores os quadradinhos.', 'E com a tela bugada, os NÚMEROS DE DANO MENTEM! BIP!'] },
  meowth: ['M14U! ...Desculpa, tô meio bugado.', 'Compra alguma coisa!'],
  desafios: [{ time: ['rotom', 'rotom', 'porygon'], fala: ['BZZT! A gente mora dentro das máquinas!', 'Batalha?'], depois: ['Bzz... desligando.'] },
             { time: ['magneton', 'porygon', 'magneton'], fala: ['ERRO 404: PASSAGEM NÃO ENCONTRADA!'], depois: ['ERRO 200: PODE PASSAR.'] }],
  chefe: { id: 'porygonz', tam: 1.6, grito: 'INICIANDO.EXE... BUGANDO TUDO! 👾',
    antes: ['B1P B0P B1P!!', '(Um bicho quadradinho dá cambalhotas no ar, piscando.)', 'ESTE PAPEL... SERÁ... PIXELADO!'],
    depois: ['...bip.', '(O PORYGON-Z se desliga e a tela volta ao normal.)'] },
  cura: { desenho: 'disquete', txt: 'Você salvou o jogo no disquete! PV e PE cheios! 💾' },
  respawn: ['BIP! GAME OVER! ...Brincadeira, você voltou pro começo.', 'O disquete cura você. Tenta de novo!'],
  fim: ['Você venceu o PORYGON-Z e desbugou o papel!', 'A PÁGINA 8 do LIVRO 2 ainda está sendo desenhada... (o livro 2 vai ter 10 páginas!)'],
});

// o SIGILYPH comum (MEGA DIMENSÃO, livro 1) também fica igual à arte oficial
DES.sigilyph = (t, a) => desSigilyphReal(t, a, false); PES.sigilyph = 40;
