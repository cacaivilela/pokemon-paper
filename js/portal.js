// POKÉMON PAPER — depois do LIVRO 2: a CENA do PORTAL (a mão do desenhista desenha um portal) e o
// PORTAL DO DESENHISTA, que fica na mesa (FORA DO LIVRO 2). Nele dá pra:
//   🎬 rever as CUTSCENES · 🎵 ouvir as MÚSICAS · ⚔️ REVANCHE contra os chefes · 📖 ir pra qualquer PÁGINA

// ---------------- a área fora do livro 2 ----------------
AREAS.saida2 = {
  nome: 'FORA DO LIVRO 2', pagina: 29, largura: 1900, papel: 'pardo', ceu: '#b88a5a', linha: '#a87a4a', morro: ['#9a6a3a', '#8a5a2e'], chao: '#c89a68', risca: '#a07848',
  foraDoLivro: true,
  saidas: { esq: { area: 'chamas3', x: 1750 } },
  decor: [['placa', 110, 25, 'FORA DO LIVRO 2'], ['cadernofechado', 420, 4], ['lapisgigante', 1300, 120, '#e3364a'], ['caneca', 1650, 2]],
};
RESPAWN[29] = { area: 'saida2', x: 600, quem: { esp: 'smeargle' }, falas: ['Smear! Você apagou na revanche! Te trouxe de volta pro PORTAL.'] };
NPCS.push({ id: 'smeargle_portal', area: 'saida2', esp: 'smeargle', x: 330, z: 110,
  falas: () => ['Smear! VOCÊ TERMINOU O LIVRO 1 E O LIVRO 2!', 'O desenhista desenhou esse PORTAL só pra você.', 'Entra nele: dá pra rever as CENAS, ouvir as MÚSICAS, lutar de novo com os CHEFES e voltar pra qualquer PÁGINA!'] });
COISAS.push({ tipo: 'portal', area: 'saida2', x: 900, z: 60 });

// ---------------- a CENA do portal (depois de vencer o MOLTRES) ----------------
window.cenaPortal = function* (replay) {
  bat.fase = 'cena'; bat.vitoria = null;
  if (!bat.ini.some(e => e.esp === 'mao')) bat.ini.push(Object.assign(criarInimigo('mao', 1200, 420), { hp: 0, morto: 99 }));
  if (window.mao3d) window.mao3d.carregar();
  msg('A página se abriu... você caiu pra FORA DO LIVRO!', 2); yield* espera(1.4);
  bat.maoTip = { x: 620, y: 240, z: 260 };
  yield* espera(1.6);
  balao('Uau... os 3 pássaros?!', 760, 120, 2.2); yield* espera(2.2);
  balao('err...', 760, 120, 1.6); yield* espera(1.6);
  balao('💡!', 760, 110, 1.6, true); bat.ideia = 1.6; som(1200, 1800, 0.25, 'triangle', 0.07); yield* espera(1.6);
  // desenha um círculo grande (o portal)
  const cx = 560, cy = 280, R = 110;
  bat.portalCena = { x: cx, y: cy, r: R, riscos: [], cheio: 0 };
  for (let volta = 0; volta < 2; volta++) {
    const r = []; bat.portalCena.riscos.push(r);
    for (let i = 0; i <= 44; i++) {
      const an = i / 44 * Math.PI * 2 - Math.PI / 2, rr = R + volta * 6 + Math.sin(i * 1.7) * 3;
      bat.maoTip = { x: cx + Math.cos(an) * rr, y: cy + Math.sin(an) * rr * 0.92, z: 0, rapido: true };
      yield; const p = (window.mao3d && window.mao3d.pronto && bat.maoPonta) || bat.maoTip; if (p && p.z < 10) r.push([p.x, p.y]);
    }
    rabiscoSom(0.4, 1500, 0.15);
  }
  balao('PORTAL!', 820, 110, 1.4);
  bat.maoTip = { x: 860, y: 200, z: 320 };
  for (let i = 0; i < 60; i++) { bat.portalCena.cheio = i / 60; yield; }
  som(300, 1600, 1, 'sine', 0.07);
  balao('Entra quando quiser rever TUDO! ✏️', 760, 110, 2.4); yield* espera(2.6);
  bat.maoTip = null;
  yield* espera(0.8);
  if (!replay) { G.area = 'saida2'; G.x = 700; G.z = 70; G.flags.portal = true; }
};
EFEITOS_DESENHO.push(b => { if (b.portalCena) desenharPortalDesenhista(b.portalCena.x, b.portalCena.y, b.portalCena.r, b.portalCena.cheio, b.portalCena.riscos); });
function desenharPortalDesenhista(x, y, R, cheio, riscos) {
  ctx.save();
  if (cheio > 0) {   // dentro: redemoinho colorido com pedacinhos de páginas antigas
    ctx.beginPath(); ctx.ellipse(x, y, R * cheio, R * 0.92 * cheio, 0, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(x, y, 5, x, y, R); g.addColorStop(0, '#fff8d0'); g.addColorStop(0.4, '#8a6ae8'); g.addColorStop(1, '#2a1a5a');
    ctx.fillStyle = g; ctx.fillRect(x - R, y - R, R * 2, R * 2);
    for (let i = 0; i < 5; i++) { ctx.strokeStyle = ['rgba(255,255,255,0.5)', 'rgba(248,208,48,0.5)', 'rgba(90,200,255,0.5)'][i % 3]; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 18 + i * 18, tempo * (1 + i * 0.3), tempo * (1 + i * 0.3) + 3.6); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const an = tempo * 0.8 + i, d = (tempo * 30 + i * 30) % R; ctx.save(); ctx.translate(x + Math.cos(an) * d, y + Math.sin(an) * d * 0.9); ctx.rotate(an); ctx.fillStyle = 'rgba(251,246,233,0.85)'; ctx.fillRect(-8, -10, 16, 20); ctx.strokeStyle = '#9cc0e4'; ctx.lineWidth = 1; for (let k = -6; k < 10; k += 5) { ctx.beginPath(); ctx.moveTo(-8, k); ctx.lineTo(8, k); ctx.stroke(); } ctx.restore(); }
  }
  ctx.restore();
  ctx.save(); ctx.lineCap = 'round';
  if (riscos) for (const r of riscos) { if (r.length < 2) continue; ctx.strokeStyle = 'rgba(40,40,46,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); r.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); }
  else { ctx.strokeStyle = 'rgba(40,40,46,0.9)'; ctx.lineWidth = 3; for (const d of [0, 5]) { ctx.beginPath(); ctx.ellipse(x, y, R + d, (R + d) * 0.92, 0, 0, 7); ctx.stroke(); } }
  ctx.restore();
}
// o portal em pé na mesa
const _desenharCoisaPortal = desenharCoisa;
desenharCoisa = function (c, x, y, s) {
  if (c.tipo === 'portal') { const R = 52 * s; desenharPortalDesenhista(x, y - R * 1.05, R, 1, null); escreve('PORTAL', x, y - R * 2.3, 18, { cor: '#5a3a8a', contorno: '#fff' }); return; }
  _desenharCoisaPortal(c, x, y, s);
};
const _usarCoisaPortal = usarCoisa;
usarCoisa = function (c) { if (c.tipo === 'portal') { abrirPortal(); return; } _usarCoisaPortal(c); };

// ---------------- o MENU do portal ----------------
const PRIMEIRA_AREA = { 1: 'vila', 2: 'oasis', 3: 'pe_neve', 4: 'escada', 5: 'selva1', 6: 'recife', 7: 'canion1', 8: 'estratosfera', 9: 'pouso', 10: 'avenida', 11: 'fenda_mega', 12: 'portao', 13: 'torretempo', 14: 'ultra1', 15: 'tempestade1', 16: 'pesadelo1', 17: 'salao1', 18: 'mesa1',
  19: 'fab1', 20: 'naufragio1', 21: 'cogu1', 22: 'wailord1', 23: 'livros1', 24: 'fantoche1', 25: 'pixel1', 26: 'gelado1', 27: 'usina1', 28: 'chamas1' };
let portalUI = null;
function abrirPortal() { portalUI = { tela: 'menu', sel: 0, rolagem: 0 }; som(400, 1200, 0.4, 'sine', 0.06); }
function listaPortal() {
  const P = portalUI;
  if (P.tela === 'menu') return ['🎬 CUTSCENES', '🎵 MÚSICAS', '⚔️ REVANCHE', '📖 IR PRA UMA PÁGINA', '🚪 SAIR'].map(t => ({ t }));
  if (P.tela === 'cenas') return [
    G.flags.mao && { t: 'O DESENHISTA E O LIVRO 2  (err... 💡!)', cena: 'cenaLivro2' },
    G.flags.moltres && { t: 'O PORTAL DO DESENHISTA', cena: 'cenaPortal' },
  ].filter(Boolean);
  if (P.tela === 'musicas') {
    const L = [{ t: '⚔️ BATALHA NORMAL', faixa: 'BATALHA' }, { t: '👑 BATALHA DE CHEFE', faixa: 'CHEFE' }];
    const vistos = new Set();
    for (const id of Object.keys(AREAS)) { const A = AREAS[id]; if (!A.nome || vistos.has(A.nome)) continue; vistos.add(A.nome); L.push({ t: `${A.pagina > 18 && A.pagina < 29 ? 'L2·' + (A.pagina - 18) : A.pagina > 28 ? '✦' : 'L1·' + A.pagina}  ${A.nome}`, faixa: 'mapa:' + id }); }
    return L;
  }
  if (P.tela === 'chefes') return NPCS.filter(n => n.chefe && G.flags[n.id]).map(n => ({ t: `${NOMES[n.esp] || n.esp}`, npc: n }));
  if (P.tela === 'paginas') {
    const L = [];
    for (let p = 1; p <= 28; p++) { const id = PRIMEIRA_AREA[p]; if (!AREAS[id]) continue; L.push({ t: `${p <= 18 ? 'LIVRO 1 · PÁGINA ' + p : 'LIVRO 2 · PÁGINA ' + (p - 18)}  —  ${AREAS[id].nome}`, area: id }); }
    return L;
  }
  return [];
}
function fecharPortal() { portalUI = null; window.musicaForcada = null; }
function atualizarPortal() {
  const P = portalUI, L = listaPortal();
  if (ap('ArrowUp', 'KeyW')) { P.sel = (P.sel + L.length - 1) % Math.max(1, L.length); rabiscoSom(0.04); }
  if (ap('ArrowDown', 'KeyS')) { P.sel = (P.sel + 1) % Math.max(1, L.length); rabiscoSom(0.04); }
  if (volta()) { if (P.tela === 'menu') fecharPortal(); else { P.tela = 'menu'; P.sel = 0; window.musicaForcada = null; } return; }
  if (!deu() || !L.length) return;
  const it = L[P.sel];
  if (P.tela === 'menu') {
    const destinos = ['cenas', 'musicas', 'chefes', 'paginas'];
    if (P.sel === 4) { fecharPortal(); return; }
    P.tela = destinos[P.sel]; P.sel = 0; rabiscoSom(0.08, 1800, 0.08);
  } else if (it.cena) { fecharPortal(); tocarCena(it.cena); }
  else if (it.faixa) { window.musicaForcada = window.musicaForcada === it.faixa ? null : it.faixa; som(900, 1300, 0.1, 'triangle', 0.05); }
  else if (it.npc) { const n = it.npc; fecharPortal(); comecarBatalha(Object.assign({}, n, { id: 'revanche_' + n.id, revanche: true, cena: null }), [n.esp]); }
  else if (it.area) { fecharPortal(); trocarArea({ area: it.area, x: 80 }); }
}
function tocarCena(nome) {
  G.x = eu.x; G.z = eu.z;
  bat = { npc: { id: 'cena', revanche: true }, ini: [Object.assign(criarInimigo('mao', 1200, 420), { hp: 0, morto: 99 })],
    eu: { x: 250, y: 420, x0: 250, y0: 420, treme: 0 }, fase: 'cena', sel: 0, alvo: 0, msg: '', msgT: 0, nums: [], anel: null, barra: null, alerta: null, tiros: [], abre: 1, roteiro: null };
  for (const f of INICIO_BATALHA) f(bat);
  bat.roteiro = (function* () {
    yield* window[nome](true);
    yield* espera(0.6);
    bat = null; estado = 'mundo'; entrarMundo(); faixa = { txt: '🎬 FIM DA CENA', t: 2 };
  })();
  estado = 'batalha';
}
const _atualizarMundoPortal = atualizarMundo;
atualizarMundo = function () { if (portalUI) { atualizarPortal(); return; } _atualizarMundoPortal(); };
const _desenharMundoPortal = desenharMundo;
desenharMundo = function () {
  _desenharMundoPortal();
  if (!portalUI) return;
  const P = portalUI, L = listaPortal();
  ctx.save();
  ctx.fillStyle = 'rgba(20,10,40,0.6)'; ctx.fillRect(0, 0, W, H);
  SAL = 600; traco(retPts(150, 40, 660, 460, 24), { fill: '#fbf6e9', larg: 3, cor: '#5a3a8a' });
  const titulos = { menu: '✨ PORTAL DO DESENHISTA ✨', cenas: '🎬 CUTSCENES', musicas: '🎵 MÚSICAS', chefes: '⚔️ REVANCHE', paginas: '📖 IR PRA UMA PÁGINA' };
  escreve(titulos[P.tela], W / 2, 76, 32, { cor: '#5a3a8a' });
  const vis = 9; if (P.sel < P.rolagem) P.rolagem = P.sel; if (P.sel >= P.rolagem + vis) P.rolagem = P.sel - vis + 1;
  if (!L.length) escreve(P.tela === 'chefes' ? 'Você ainda não venceu nenhum chefe.' : 'Nada aqui ainda.', W / 2, 250, 24, { cor: '#6b6b6b' });
  L.slice(P.rolagem, P.rolagem + vis).forEach((it, k) => {
    const i = P.rolagem + k, y = 128 + k * 38, sel = i === P.sel;
    if (sel) { SAL = 610 + Math.floor(tempo * 3); traco(retPts(180, y - 16, 600, 32, 24), { fill: '#fff0c8', larg: 2, cor: '#d8334a' }); }
    const tocando = it.faixa && window.musicaForcada === it.faixa;
    escreve((tocando ? '🔊 ' : '') + it.t, 200, y, 21, { alinha: 'left', cor: sel ? '#d8334a' : '#2b2b2b' });
  });
  if (L.length > vis) escreve(`${P.sel + 1}/${L.length}`, 780, 470, 18, { alinha: 'right', cor: '#8a8a8a' });
  const dica = P.tela === 'musicas' ? 'ESPAÇO toca/para a música · X volta' : P.tela === 'menu' ? '↑ ↓ escolhe · ESPAÇO entra · X sai' : '↑ ↓ escolhe · ESPAÇO escolhe · X volta';
  escreve(dica, W / 2, 482, 20, { cor: '#5a3a8a' });
  ctx.restore();
};
