// POKÉMON PAPER — MÚSICA. Cada mapa tem a SUA música (composta na hora a partir do nome do mapa e do
// jeito dele: noite = menor e lenta, mar = suave com arpejo, neve = sininhos, fogo = rápida, pixel = chiptune...).
// Batalha normal e batalha de CHEFE têm música própria, escrita nota por nota.
// A música fica SEMPRE ligada (ele pediu pra não ter como tirar).

const MUS = { ligada: true, faixa: null, gain: null, prox: 0, passo: 0, musica: null, timer: null };
try { localStorage.removeItem('paper_musica'); } catch (e) {}   // a música fica SEMPRE ligada

// ---------------- sorteio com semente (mesmo mapa = mesma música sempre) ----------------
function sementeDe(txt) { let h = 2166136261; for (const c of txt) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rngDe(seed) { let s = seed || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const ESCALAS = { maior: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10], harmonica: [0, 2, 3, 5, 7, 8, 11], dorica: [0, 2, 3, 5, 7, 9, 10], mixo: [0, 2, 4, 5, 7, 9, 10] };
const PROG = { maior: [[0, 4, 5, 3], [0, 5, 3, 4], [0, 3, 4, 3], [5, 3, 0, 4], [0, 3, 0, 4]], menor: [[0, 5, 2, 6], [0, 3, 4, 0], [0, 6, 5, 6], [0, 5, 3, 4]] };
const midiHz = m => 440 * Math.pow(2, (m - 69) / 12);

// ---------------- o "jeito" de cada mapa ----------------
function estiloDoMapa(A, id) {
  const st = { modo: 'maior', bpm: 112, lead: 'triangle', baixo: 'triangle', bateria: 1, arpejo: false, sino: false, chip: false, piano: false, filtro: 2600 };
  if (A.noite || A.escuro) Object.assign(st, { modo: 'menor', bpm: 92, bateria: 0.5, filtro: 1800 });
  if (A.mar) Object.assign(st, { bpm: 88, arpejo: true, bateria: 0.35, lead: 'sine', filtro: 1600 });
  if (A.neve || A.nevasca || A.gelo) Object.assign(st, { sino: true, bpm: 100 });
  if (A.brasas || A.queimado) Object.assign(st, { modo: 'harmonica', bpm: 138, lead: 'sawtooth', bateria: 1.2, filtro: 2200 });
  if (A.dimensao || A.distorcido) Object.assign(st, { modo: 'harmonica', bpm: 104, arpejo: true });
  if (A.uv || A.ozonio || A.virus) Object.assign(st, { modo: 'dorica', arpejo: true, sino: true });
  if (A.tempestade || A.tempestade2) Object.assign(st, { modo: 'menor', bpm: 140, bateria: 1.3, lead: 'sawtooth' });
  if (A.foraDoLivro) Object.assign(st, { modo: 'maior', bpm: 84, piano: true, bateria: 0, lead: 'triangle', filtro: 3000 });
  if (/pixel|fab|engrenagens|ultra|torretempo|topotempo/.test(id)) Object.assign(st, { chip: true, lead: 'square', baixo: 'square', bpm: Math.max(st.bpm, 126) });
  if (A.folhas) Object.assign(st, { modo: 'mixo', bpm: 118 });
  if (A.tempestade && !A.noite) Object.assign(st, { modo: 'dorica', bpm: 122 });
  return st;
}

// ---------------- compositor de mapa ----------------
function comporMapa(id) {
  const A = AREAS[id] || {}, r = rngDe(sementeDe('paper:' + id));
  const st = estiloDoMapa(A, id);
  const escala = ESCALAS[st.modo] || ESCALAS.maior;
  const prog = (st.modo === 'maior' || st.modo === 'mixo' ? PROG.maior : PROG.menor)[Math.floor(r() * 4)];
  const raiz = 55 + Math.floor(r() * 9);   // tom
  st.bpm += Math.floor(r() * 14) - 7;
  const nota = (grau, oit = 0) => raiz + escala[((grau % 7) + 7) % 7] + 12 * (Math.floor(grau / 7) + oit);
  // um "motivo" de 2 compassos e variações dele
  const motivo = () => {
    const out = []; let g = 2 + Math.floor(r() * 4);
    for (let c = 0; c < 2; c++) for (let p = 0; p < 8; p++) {
      const forte = p % 4 === 0, x = r();
      if (!forte && x < 0.22) { out.push(null); continue; }          // pausa
      if (!forte && x < 0.4) { out.push('-'); continue; }            // segura a nota
      g += forte ? 0 : (r() < 0.5 ? 1 : -1) * (r() < 0.75 ? 1 : 2);
      g = Math.max(-1, Math.min(9, g)); out.push(g);
    }
    return out;
  };
  const m1 = motivo(), m2 = motivo();
  const variar = m => m.map((g, i) => typeof g === 'number' && i % 4 !== 0 && r() < 0.35 ? g + (r() < 0.5 ? 1 : -1) : g);
  const melodia = [...m1, ...variar(m1), ...m2, ...m1.slice(0, 12), 0, '-', '-', '-'];   // 8 compassos (A A' B A)
  // encaixa a melodia nos acordes: nota forte vira nota do acorde
  for (let i = 0; i < melodia.length; i += 4) {
    const ac = prog[Math.floor(i / 8) % 4], g = melodia[i];
    if (typeof g === 'number') { const opc = [ac, ac + 2, ac + 4, ac + 7]; melodia[i] = opc.reduce((m, o) => Math.abs(o - g) < Math.abs(m - g) ? o : m, opc[0]); }
  }
  return { st, prog, nota, melodia, passos: 64 };
}

// ---------------- as músicas de batalha (escritas à mão) ----------------
// notas: número = grau da escala (0 = tônica), '-' = segura, null = pausa. 8 passos por compasso (colcheias).
// Estilo "batalha de Game Boy": duas vozes quadradas, baixo triangular rápido, introdução descendo em escala
// cromática e depois a melodia. Melodias ORIGINAIS (inventadas pra este jogo).
const BATALHA = {
  st: { modo: 'menor', bpm: 172, lead: 'pulso25', baixo: 'triangle', bateria: 1.1, filtro: 5200, gb: true, eco: true },
  //      Lám  Fá   Sol  Lám  Rém  Fá   Mi   Mi  |  Fá   Sol  Lám  Rém  Fá   Sol  Mi   Mi
  prog: [0, 5, 6, 0, 3, 5, 4, 4, 5, 6, 0, 3, 5, 6, 4, 4],
  raiz: 57,
  intro: [14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, '-'],
  melodia: [
    // A — o tema
    7, '-', 7, 6, 7, '-', 9, '-',      10, '-', 9, '-', 7, '-', 5, '-',
    6, '-', 8, '-', 9, '-', 11, '-',   9, '-', 7, '-', '-', '-', 4, 6,
    7, '-', 8, '-', 10, '-', 8, 7,     5, '-', 7, '-', 9, '-', 12, '-',
    11, '-', 10, 9, 8, '-', 9, 10,     11, '-', '-', '-', null, 4, 6, 7,
    // B — mais alto, a parte "heroica"
    12, '-', 11, '-', 12, '-', 14, '-', 13, '-', 11, '-', 9, '-', 11, '-',
    14, '-', '-', 12, 11, '-', 9, '-', 10, '-', 12, '-', 10, 9, 7, '-',
    12, '-', 11, 12, 14, '-', 12, '-', 13, '-', 14, '-', 15, '-', 13, '-',
    14, '-', 13, '-', 11, '-', 10, '-', 11, '-', '-', '-', 9, 8, 7, 6],
};
const CHEFE = {
  st: { modo: 'harmonica', bpm: 188, lead: 'pulso12', baixo: 'sawtooth', bateria: 1.5, filtro: 5200, chefe: true, gb: true, eco: true },
  prog: [0, 0, 5, 4, 0, 0, 5, 4, 5, 3, 4, 4, 5, 3, 4, 4],
  raiz: 52,
  intro: [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, '-', '-', '-'],
  melodia: [
    // A — o riff pesado
    0, 0, 7, 0, 0, 6, 0, 5,     0, 0, 4, 0, 3, '-', 4, '-',
    0, 0, 7, 0, 0, 9, 0, 10,    11, '-', 10, '-', 9, '-', 6, '-',
    7, '-', '-', 9, 10, '-', 9, 7,   8, '-', '-', 7, 6, '-', 4, '-',
    7, 6, 7, 9, 10, 9, 10, 11,  14, '-', '-', '-', 13, '-', 11, '-',
    // B — notas longas e dramáticas
    14, '-', '-', '-', 13, '-', 11, '-',  12, '-', '-', '-', 11, '-', 9, '-',
    10, '-', 11, '-', 12, '-', 13, '-',   14, '-', '-', '-', '-', '-', '-', '-',
    7, '-', 9, '-', 10, '-', 11, '-',     12, '-', 11, '-', 10, '-', 9, '-',
    8, '-', '-', '-', 9, '-', 10, '-',    11, '-', '-', '-', 6, 5, 4, 3],
};
function prepararFixa(M) { const escala = ESCALAS[M.st.modo]; return { st: M.st, prog: M.prog, melodia: M.melodia, intro: M.intro, raiz: M.raiz, passos: M.melodia.length, nota: (g, o = 0) => M.raiz + escala[((g % 7) + 7) % 7] + 12 * (Math.floor(g / 7) + o) }; }

// ---------------- instrumentos ----------------
let ruidoBuf = null;
function ruido(a) { if (!ruidoBuf) { ruidoBuf = a.createBuffer(1, a.sampleRate * 0.5, a.sampleRate); const d = ruidoBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return ruidoBuf; }
const PULSOS = {};
function pulso(a, duty) {   // onda quadrada "fininha" igual ao chip do Game Boy
  if (PULSOS[duty]) return PULSOS[duty];
  const n = 64, re = new Float32Array(n), im = new Float32Array(n);
  for (let k = 1; k < n; k++) { re[k] = 0; im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty); }
  return (PULSOS[duty] = a.createPeriodicWave(re, im));
}
function tocarNota(a, t, freq, dur, tipo, vol, filtro, ataque = 0.01, sol = 0.6, vibrato = false) {
  const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter();
  if (tipo === 'pulso25') o.setPeriodicWave(pulso(a, 0.25)); else if (tipo === 'pulso12') o.setPeriodicWave(pulso(a, 0.125)); else o.type = tipo;
  o.frequency.setValueAtTime(freq, t);
  if (vibrato && dur > 0.3) { const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(freq * 0.012, t + 0.25); l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + 0.05); }
  f.type = 'lowpass'; f.frequency.value = filtro;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * sol), t + dur * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f).connect(g).connect(MUS.saida || MUS.gain); o.start(t); o.stop(t + dur + 0.05);
}
function bateria(a, t, tipo, vol) {
  if (tipo === 'bumbo') { const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g).connect(MUS.gain); o.start(t); o.stop(t + 0.2); return; }
  const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
  s.buffer = ruido(a); f.type = tipo === 'caixa' ? 'bandpass' : 'highpass'; f.frequency.value = tipo === 'caixa' ? 1800 : 7000;
  const d = tipo === 'caixa' ? 0.14 : 0.04; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(f).connect(g).connect(MUS.gain); s.start(t); s.stop(t + d + 0.02);
}

// ---------------- o sequenciador ----------------
function tocarPasso(a, M, i, t) {
  const st = M.st, dur8 = 60 / st.bpm / 2, compasso = Math.floor(i / 8), p = i % 8;
  if (M.intro && M.introFalta > 0) {   // introdução: descida cromática em semicolcheias (2 por passo)
    const k = M.intro.length - M.introFalta;
    for (const [j, dt] of [[k, 0], [k + 1, dur8 / 2]]) { const g = M.intro[j]; if (typeof g === 'number') { const f = midiHz(M.raiz + 12 + g); tocarNota(a, t + dt, f, dur8 * 0.45, 'pulso12', 0.07, 4200, 0.003, 0.7); tocarNota(a, t + dt, f / 2, dur8 * 0.45, 'pulso25', 0.04, 3000, 0.003, 0.7); } }
    M.introFalta -= 2; if (M.introFalta <= 0) MUS.passo = -1;
    if (p % 2 === 0) bateria(a, t, 'chimbal', 0.03);
    return;
  }
  const acorde = M.prog[compasso % M.prog.length];
  // melodia
  const g = M.melodia[i % M.melodia.length];
  if (typeof g === 'number') {
    let len = 1; while (M.melodia[(i + len) % M.melodia.length] === '-' && len < 8) len++;
    const f = midiHz(M.nota(g, 1)), d = dur8 * len * 0.95;
    if (st.piano) tocarNota(a, t, f, Math.max(d, 0.6), 'triangle', 0.16, 2400, 0.005, 0.3);
    else if (st.sino) { tocarNota(a, t, f, d, st.lead, 0.1, st.filtro); tocarNota(a, t, f * 2, 0.6, 'sine', 0.05, 6000, 0.002, 0.2); }
    else tocarNota(a, t, f, d, st.lead, /square|sawtooth|pulso/.test(st.lead) ? 0.075 : 0.13, st.filtro, 0.005, 0.7, st.gb);
    if (st.gb) tocarNota(a, t, midiHz(M.nota(g - 2, 1)), d, 'pulso25', 0.032, 3600, 0.005, 0.6);
  }
  // baixo
  const fb = midiHz(M.nota(acorde, -2));
  if (st.gb) { const quinta = midiHz(M.nota(acorde + 4, -2)), padrao = [fb, fb * 2, fb, fb * 2, quinta, quinta * 2, fb, fb * 2]; tocarNota(a, t, padrao[p], dur8 * 0.85, st.baixo, st.baixo === 'triangle' ? 0.2 : 0.08, st.baixo === 'triangle' ? 2000 : 1100, 0.004, 0.6); }
  else if (st.baixoRapido) tocarNota(a, t, fb * (p % 2 ? 2 : 1), dur8 * 0.9, st.baixo, 0.1, 900, 0.005, 0.5);
  else if (p === 0 || p === 4 || (st.bpm > 125 && p % 2 === 0)) tocarNota(a, t, fb, dur8 * (st.bpm > 125 ? 1.8 : 3.6), st.baixo, 0.14, 700, 0.01, 0.7);
  // arpejo / acorde
  if (st.arpejo || st.chip) { const graus = [acorde, acorde + 2, acorde + 4, acorde + 7]; tocarNota(a, t, midiHz(M.nota(graus[p % 4], 0)), dur8 * 0.8, st.chip ? 'square' : 'sine', st.chip ? 0.03 : 0.05, st.chip ? 2000 : 3000, 0.005, 0.4); }
  else if (p === 0 && !st.gb) for (const k of [0, 2, 4]) tocarNota(a, t, midiHz(M.nota(acorde + k, 0)), dur8 * 7.5, 'sine', 0.025, 1500, 0.15, 0.8);
  // bateria
  const b = st.bateria;
  if (b > 0) {
    const virada = st.gb && compasso % 4 === 3 && p >= 4;   // virada de bateria no fim de cada 4 compassos
    if (virada) { bateria(a, t, 'caixa', 0.08 * b); bateria(a, t + dur8 / 2, 'caixa', 0.06 * b); }
    else {
      if (p === 0 || p === 4 || (st.chefe && (p === 3 || p === 6))) bateria(a, t, 'bumbo', 0.22 * b);
      if (p === 2 || p === 6) bateria(a, t, 'caixa', 0.09 * b);
    }
    if (b >= 0.5) bateria(a, t, 'chimbal', (p % 2 ? 0.02 : 0.035) * b);
  }
}
function tick() {
  const a = window.audio && AC;
  if (!a || a.state !== 'running') return;
  if (!MUS.gain) {
    MUS.gain = a.createGain(); MUS.gain.gain.value = 0; MUS.gain.connect(a.destination);
    MUS.eco = a.createDelay(1); MUS.eco.delayTime.value = 0.17; const fb = a.createGain(); fb.gain.value = 0.28; MUS.ecoVol = a.createGain(); MUS.ecoVol.gain.value = 0;
    MUS.saida = a.createGain(); MUS.saida.connect(MUS.gain); MUS.saida.connect(MUS.eco); MUS.eco.connect(fb).connect(MUS.eco); MUS.eco.connect(MUS.ecoVol).connect(MUS.gain);
  }
  // qual música devia estar tocando?
  let faixa = null;
  if (window.musicaForcada) faixa = window.musicaForcada;   // o PORTAL escolhe a música
  else if (MUS.ligada) {
    if (estado === 'batalha' && bat) faixa = bat.npc && bat.npc.chefe ? 'CHEFE' : 'BATALHA';
    else if (estado === 'mundo' && G) faixa = 'mapa:' + G.area;
    else if (estado === 'menu') faixa = 'mapa:vila';
  }
  if (faixa !== MUS.faixa) {
    MUS.faixa = faixa;
    MUS.gain.gain.cancelScheduledValues(a.currentTime);
    MUS.gain.gain.setTargetAtTime(0, a.currentTime, 0.12);
    if (faixa) {
      MUS.musica = faixa === 'CHEFE' ? prepararFixa(CHEFE) : faixa === 'BATALHA' ? prepararFixa(BATALHA) : comporMapa(faixa.slice(5));
      MUS.passo = 0; MUS.prox = a.currentTime + 0.35; if (MUS.musica.intro) MUS.musica.introFalta = MUS.musica.intro.length;
      MUS.ecoVol.gain.setTargetAtTime(MUS.musica.st.eco ? 0.35 : 0.12, a.currentTime, 0.2);
      MUS.gain.gain.setTargetAtTime(faixa.startsWith('mapa') ? 1.0 : 1.1, a.currentTime + 0.35, 0.25);
    } else MUS.musica = null;
  }
  if (!MUS.musica) return;
  const dur8 = 60 / MUS.musica.st.bpm / 2;
  while (MUS.prox < a.currentTime + 0.25) {
    if (MUS.prox > a.currentTime - 0.05) tocarPasso(a, MUS.musica, MUS.passo, MUS.prox);
    MUS.passo = (MUS.passo + 1) % MUS.musica.passos; MUS.prox += dur8;
  }
}
MUS.timer = setInterval(() => { try { tick(); } catch (e) { console.error(e); } }, 60);
// o navegador só deixa tocar som depois de um aperto de tecla/clique: acorda o áudio NA HORA do aperto
for (const ev of ['keydown', 'pointerdown', 'touchstart']) addEventListener(ev, () => { try { const a = audio(); if (a && a.state !== 'running') a.resume(); } catch (e) {} }, { capture: true });
