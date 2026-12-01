// POKÉMON PAPER — RPG de papel: anda pelo mundo, conversa com os Pokémon e aceita DESAFIOS DE BATALHA.
// ← → ↑ ↓ anda · ESPAÇO fala / confirma · X ou ESC volta
// Na batalha: GOLPE = aperta ESPAÇO quando o círculo fecha · ESPECIAL = aperta ESPAÇO várias vezes rápido
//             quando o inimigo vem, aperta ESPAÇO na hora do "!" pra DEFENDER.
// Atalhos de teste: ?ja=pikachu · &area=floresta&x=1500 · &batalha=snorlax · &nivel=5 · &perfil=nome

const q = new URLSearchParams(location.search);
const PERFIL = q.get('perfil') || 'principal';
const CHAO = 300, FUNDO_Z = 140;
const telaY = z => CHAO + 20 + z * 1.4;
const escalaZ = z => 1.3 + (z / FUNDO_Z) * 0.35;
let DT = 0, tempo = 0;

// ---------------- teclado ----------------
const tecla = {}, apertou = {};
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (!tecla[e.code]) apertou[e.code] = true;
  tecla[e.code] = true; audio();
});
addEventListener('keyup', e => { tecla[e.code] = false; });
const deu = () => apertou.Space || apertou.Enter || apertou.KeyZ;
const volta = () => apertou.KeyX || apertou.Escape || apertou.Backspace;
const ap = (...k) => k.some(c => apertou[c]);

// ---------------- os bichos (desenho + força na batalha) ----------------
const DES = {
  pikachu: (t, a) => desPikachu(t, a.passo || 0), charmander: (t, a) => desCharmander(t, a.passo || 0),
  squirtle: (t, a) => desSquirtle(t, a.passo || 0), bulbasaur: (t, a) => desBulbasaur(t, a.passo || 0),
  zubat: (t, a) => desZubat(t, a), geodude: (t, a) => desGeodude(t, a), voltorb: (t, a) => desVoltorb(t, a),
  gastly: (t, a) => desGastly(t, { x: 0, y: 0 }, a.px || 0, a.py || 0),
  pidgey: desPidgey, rattata: desRattata, jigglypuff: desJigglypuff, snorlax: desSnorlax,
};
const PES = { geodude: 14, voltorb: 13, jigglypuff: 17, snorlax: 40, zubat: 46, gastly: 48 }; // do centro até o chão
const NOMES = { pikachu: 'PIKACHU', charmander: 'CHARMANDER', squirtle: 'SQUIRTLE', bulbasaur: 'BULBASAUR', zubat: 'ZUBAT', geodude: 'GEODUDE',
  voltorb: 'VOLTORB', gastly: 'GASTLY', pidgey: 'PIDGEY', rattata: 'RATTATA', jigglypuff: 'JIGGLYPUFF', snorlax: 'SNORLAX' };
const FORCA = {
  rattata: { hp: 4, atk: 1, xp: 30 }, pidgey: { hp: 4, atk: 1, xp: 30 }, geodude: { hp: 6, atk: 2, def: 1, xp: 50 },
  voltorb: { hp: 4, atk: 3, xp: 40, explode: true }, zubat: { hp: 4, atk: 2, xp: 40 }, gastly: { hp: 6, atk: 2, xp: 60 },
  pikachu: { hp: 10, atk: 2, xp: 80 }, charmander: { hp: 10, atk: 2, xp: 80 }, squirtle: { hp: 11, atk: 2, xp: 80 }, bulbasaur: { hp: 11, atk: 2, xp: 80 },
  snorlax: { hp: 20, atk: 3, xp: 200, descansa: true, pagina: 1 },
};
// ganchos que as páginas de cima usam pros efeitos dos chefes
const EFEITOS_DESENHO = [];   // f(bat) desenha por cima da batalha (antes da ficha)
const TURNO_CHEFE = {};       // TURNO_CHEFE[chave] = function*(a, e) — roda se o inimigo tem a[chave]; devolver 'fim' acaba o turno dele
const INICIO_BATALHA = [];    // f(bat) quando começa uma batalha
const ESPECIAL = {
  pikachu: { nome: 'CHOQUE DO TROVÃO', diz: 'acerta TODO MUNDO', tiro: 'raio' },
  charmander: { nome: 'LANÇA-CHAMAS', diz: '+1 de dano', tiro: 'brasa' },
  squirtle: { nome: "JATO D'ÁGUA", diz: 'e cura 2 PV', tiro: 'bolha' },
  bulbasaur: { nome: 'FOLHA NAVALHA', diz: 'e rouba vida', tiro: 'folha' },
};

function desenharBicho(esp, x, y, s, dir = 1, a = {}) {
  ctx.save(); ctx.translate(x, y - (PES[esp] || 17) * s); ctx.scale(s * dir, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  DES[esp](tempo, a);
  ctx.restore();
}
function sombra(x, y, rx) { ctx.fillStyle = 'rgba(0,0,0,0.13)'; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.28, 0, 0, 7); ctx.fill(); }

// ---------------- o mundo ----------------
const AREAS = {
  vila: {
    nome: 'VILA DO CADERNO', largura: 1500, papel: 'pautado', ceu: '#fbf6e9', linha: '#a9c4e6', morro: ['#bfe0a0', '#9ccc7c'], chao: '#e9d9a8', risca: '#c9b47a',
    saidas: { dir: { area: 'rota', x: 60 } },
    decor: [['casa', 160, 8, '#f0a0a0'], ['placa', 380, 30, 'VILA DO CADERNO'], ['arvore', 520, 4], ['casa', 640, 6, '#a0c4f0'], ['flor', 560, 110], ['flor', 300, 120],
            ['arvore', 900, 10], ['casa', 1120, 6, '#f5d27a'], ['moita', 980, 125], ['flor', 1250, 115], ['placa', 1420, 25, 'ROTA →'], ['arvore', 40, 2]],
  },
  rota: {
    nome: 'ROTA DO RABISCO', largura: 2000, papel: 'grade', ceu: '#ffffff', linha: '#cfe3d8', morro: ['#d6e6a8', '#b4d38a'], chao: '#dfe7b0', risca: '#a8bf70',
    saidas: { esq: { area: 'vila', x: 1440 }, dir: { area: 'floresta', x: 60 } },
    decor: [['placa', 110, 25, 'ROTA DO RABISCO'], ['cerca', 260, 4], ['arvore', 420, 6], ['pedra', 700, 120], ['moita', 820, 10], ['cerca', 1000, 4],
            ['arvore', 1150, 2], ['flor', 1220, 120], ['pedra', 1480, 15], ['arvore', 1600, 8], ['moita', 1700, 125], ['placa', 1930, 25, 'FLORESTA →']],
  },
  floresta: {
    nome: 'FLORESTA DO LÁPIS DE COR', largura: 1900, papel: 'pardo', ceu: '#d8b98b', linha: '#b8955f', morro: ['#7cae6a', '#5c9a5a'], chao: '#9cc47a', risca: '#6a9a4a',
    saidas: { esq: { area: 'rota', x: 1940 } },
    trava: { flag: 'snorlax', x: 1660 }, proxima: { flag: 'snorlax', x: 1840, area: 'oasis', txt: 'PÁGINA 2: DESERTO DOS TRAPINCH' },
    decor: [['arvore', 80, 4, '#e86a6a'], ['arvore', 260, 8, '#6a9ae8'], ['moita', 380, 120], ['arvore', 560, 3, '#e8c84a'], ['arvore', 760, 10, '#b46ae8'],
            ['flor', 840, 118], ['arvore', 1060, 5, '#e88a3a'], ['moita', 1180, 15], ['arvore', 1420, 6, '#4ac8b8'], ['arvore', 1620, 3, '#e86ab4'], ['placa', 1860, 30, 'PÁGINA 2 →']],
  },
};

// os moradores: quem fala, quem desafia
const NPCS = [
  { id: 'amigo0', area: 'vila', amigo: 0, x: 760, z: 60,
    falas: () => G.flags.snorlax ? ['Você acordou o SNORLAX?! Você é o mais forte da vila!']
      : ['Oi, {eu}! Você ficou sabendo?', 'Um SNORLAX ENORME deitou no fim da FLORESTA DO LÁPIS DE COR e tapou o caminho pra PÁGINA 2!',
         'Dizem que só um Pokémon bem forte consegue acordar ele...', 'Vai pela ROTA DO RABISCO e aceita os desafios de batalha pra ficar mais forte!'] },
  { id: 'pidgey_carteiro', area: 'vila', esp: 'pidgey', x: 470, z: 50,
    falas: () => ['Sou o carteiro da vila! Uma dica de batalha:', 'Quando você for dar um GOLPE, aperta ESPAÇO bem na hora que o CÍRCULO fecha. Bate mais forte!',
                  'E quando alguém vier te atacar, aperta ESPAÇO na hora do  !  pra DEFENDER.'] },
  { id: 'jiggly', area: 'vila', esp: 'jigglypuff', x: 1040, z: 95,
    falas: () => G.flags.jiggly ? ['♪ Jiggly... puff... ♪ (ela tá cantarolando baixinho)'] : ['Jiggly! Você quer ouvir a minha música?'],
    escolha: () => G.flags.jiggly ? null : {
      sim: n => abrirDialogo(n, ['♪ Jigglyyyy... puuuuuff... jiggly... puuuuuuff... ♪', '...', 'Você NÃO DORMIU?! Ninguém aguenta a minha música!', 'Toma, uma FRUTA de presente! 🍓'],
        { fim: () => { G.flags.jiggly = true; dar('oran'); som(900, 1600, 0.2, 'triangle', 0.07); salvar(); } }),
      nao: n => abrirDialogo(n, ['Hmpf! Ninguém quer ouvir... 😤']) } },
  { id: 'rattata', area: 'vila', esp: 'rattata', x: 1320, z: 110,
    desafio: { time: ['rattata'], fala: ['Ei, você! Eu sou o Pokémon mais RÁPIDO da vila!', 'Duvido você me vencer numa batalha!'],
               depois: ['Você é rápido também... Treina na rota que lá tem gente mais forte!'] } },

  { id: 'pidgeys', area: 'rota', esp: 'pidgey', x: 520, z: 40,
    desafio: { time: ['pidgey', 'pidgey'], fala: ['Eu e meu irmão voamos juntos!', 'Batalha em DUPLA! Topa?'], depois: ['Piu... a gente vai treinar mais voo.'] } },
  { id: 'geodude', area: 'rota', esp: 'geodude', x: 900, z: 100,
    desafio: { time: ['geodude'], fala: ['Eu sou PEDRA! Golpe fraco nem faz cosquinha!', 'Quer testar?'], depois: ['Uau... você bate mais forte que uma marreta!'] } },
  { id: 'voltorb', area: 'rota', esp: 'voltorb', x: 1310, z: 55,
    desafio: { time: ['voltorb', 'voltorb'], fala: ['Sou inventor! Inventei uma coisa INCRÍVEL...', '...EXPLODIR! Quer ver de perto?'],
               depois: ['BUM! Hehe. Amanhã eu invento outra coisa. Tipo explodir DE NOVO.'] } },
  { id: 'amigo1', area: 'rota', amigo: 1, x: 1760, z: 85,
    desafio: { time: ['amigo1'], fala: ['{eu}! Eu tava treinando aqui na rota!', 'Vamos ver quem treinou mais? Batalha!'],
               depois: ['Você tá forte mesmo! Acho que dá pra acordar o SNORLAX.'] } },

  { id: 'zubats', area: 'floresta', esp: 'zubat', x: 460, z: 50,
    desafio: { time: ['zubat', 'zubat'], fala: ['Zuuu! Essa floresta é escura e é NOSSA!', 'Quem passa tem que batalhar!'], depois: ['Zu... pode passar...'] } },
  { id: 'gastly', area: 'floresta', esp: 'gastly', x: 900, z: 90,
    desafio: { time: ['gastly'], fala: ['BUUUUU!', 'Hehehe, te assustei? Não? Então BATALHA!'], depois: ['Ninguém mais tem medo de mim... 👻'] } },
  { id: 'amigo2', area: 'floresta', amigo: 2, x: 1300, z: 40,
    falas: () => G.flags.presente2 ? ['O SNORLAX tá logo ali. Boa sorte, {eu}!']
      : ['{eu}! Eu vim olhar o SNORLAX. Ele ronca MUITO alto.', 'Toma essas 2 FRUTAS. Vai precisar! 🍓🍓'],
    fim: () => { if (!G.flags.presente2) { G.flags.presente2 = true; dar('oran', 2); som(900, 1600, 0.2, 'triangle', 0.07); salvar(); } } },
  { id: 'snorlax', area: 'floresta', esp: 'snorlax', x: 1740, z: 60, chefe: true,
    falas: () => G.flags.snorlax ? ['Hmm... tô com fome. Você tem uma fruta aí?', '(O SNORLAX saiu do caminho. A PÁGINA 2 tá logo ali!)']
      : ['Zzzzz... zzzzzz... 💤', '(O SNORLAX tá dormindo e tapando o caminho inteiro.)'],
    escolha: () => G.flags.snorlax ? null : { pergunta: 'Acordar o SNORLAX?',
      sim: n => abrirDialogo(n, ['SNOOOOOR!!', 'QUEM ME ACORDOU?!'], { fim: () => comecarBatalha(n, ['snorlax']) }),
      nao: n => abrirDialogo(n, ['Zzzzz...']) } },
];
const especieNpc = n => n.amigo != null ? amigos()[n.amigo] : n.esp;
const amigos = () => ['pikachu', 'charmander', 'squirtle', 'bulbasaur'].filter(e => e !== G.esp);
const fala = s => s.replace(/\{eu\}/g, NOMES[G.esp]);

// ---------------- o jogo salvo ----------------
let paginaFim = 1;
let G = null, estado = 'menu', menuSel = 0, dialogo = null, bat = null, faixa = null, fimPagina = 0, transicao = 0;
const CHAVE = 'paper_rpg_' + PERFIL;
function carregar() {
  try {
    const g = JSON.parse(localStorage.getItem(CHAVE));
    if (g) { if (!g.itens) g.itens = { oran: g.frutas || 0 }; g.moedas = g.moedas || 0; delete g.frutas; }
    return g;
  } catch (e) { return null; }
}
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(G)); } catch (e) {} }
let salvo = carregar();

function novoJogo(esp) {
  G = { esp, nivel: 1, xp: 0, pvMax: 10, pv: 10, peMax: 5, pe: 5, atk: 1, itens: { oran: 1 }, moedas: 0, area: 'vila', x: 230, z: 80, flags: {} };
  const nv = +(q.get('nivel') || 1); for (let i = 1; i < nv; i++) subirNivel();
  G.pv = G.pvMax; G.pe = G.peMax;
  entrarMundo();
}
const xpPara = nv => 60 + nv * 40;   // nível 1 → 100 XP, nível 10 → 460 XP
function subirNivel() { G.nivel++; G.pvMax += 3; G.peMax += 1; if (G.nivel % 2 === 0) G.atk++; }
let eu = null;
function entrarMundo() {
  eu = { x: G.x, z: G.z, dir: 1, vira: 1, passo: 0, andando: false };
  const sn = NPCS.find(n => n.id === 'snorlax');
  if (G.flags.snorlax) { sn.x = 1790; sn.z = 0; } else { sn.x = 1740; sn.z = 60; }
  estado = 'mundo'; faixa = { txt: AREAS[G.area].nome, t: 2.5 };
}

// ---------------- conversa ----------------
function abrirDialogo(npc, linhas, o = {}) {
  dialogo = { npc, linhas: linhas.map(fala), i: 0, letras: 0, escolha: o.escolha || null, sel: 0, fim: o.fim || null };
  rabiscoSom(0.05, 3000, 0.06);
}
function falarCom(n) {
  if (n.tipo) { usarCoisa(n); return; }
  n.olha = Math.sign(eu.x - n.x) || 1;
  if (n.loja) { abrirDialogo(n, n.falas(), { fim: () => abrirLoja(n.loja) }); return; }
  if (n.desafio) {
    if (G.flags[n.id]) abrirDialogo(n, n.desafio.depois);
    else abrirDialogo(n, n.desafio.fala, { escolha: { pergunta: 'Aceitar o desafio?',
      sim: () => comecarBatalha(n, n.desafio.time.map(e => e === 'amigo1' ? amigos()[1] : e)),
      nao: () => abrirDialogo(n, ['Tá com medo? Volta quando quiser!']) } });
    return;
  }
  abrirDialogo(n, n.falas(), { escolha: n.escolha ? n.escolha() : null, fim: n.fim });
}
function atualizarDialogo() {
  const d = dialogo, linha = d.linhas[d.i];
  if (d.letras < linha.length) {
    const antes = Math.floor(d.letras); d.letras += DT * 45;
    if (Math.floor(d.letras) > antes && Math.floor(d.letras) % 3 === 0) som(500 + Math.random() * 300, 400, 0.03, 'square', 0.015);
    if (deu()) d.letras = linha.length;
    return;
  }
  const ultima = d.i === d.linhas.length - 1;
  if (ultima && d.escolha) {
    if (ap('ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown')) { d.sel = 1 - d.sel; rabiscoSom(0.04); }
    if (deu()) { dialogo = null; const n = d.npc; (d.sel === 0 ? d.escolha.sim : d.escolha.nao)(n); }
    return;
  }
  if (deu()) {
    if (ultima) { dialogo = null; if (d.fim) d.fim(); }
    else { d.i++; d.letras = 0; }
  }
}

// ---------------- andar ----------------
function npcsAqui() { return NPCS.filter(n => n.area === G.area && (!n.mostra || n.mostra())); }
function pertoDe() {
  let melhor = null, md = 1e9;
  for (const n of [...npcsAqui(), ...coisasAqui()]) {
    const dx = Math.abs(n.x - eu.x), dz = Math.abs(n.z - eu.z), alcance = n.chefe ? 140 : n.esp === 'snorlax' || n.esp === 'cacturne' || n.desenho === 'poca' ? 110 : 70;
    if (dx < alcance && dz < 40 && dx + dz < md) { md = dx + dz; melhor = n; }
  }
  return melhor;
}
function atualizarMundo() {
  if (fimPagina > 0) { fimPagina += DT; if (fimPagina > 1.5 && deu()) fimPagina = 0; return; }
  if (transicao > 0) { transicao -= DT; return; }
  if (dialogo) { atualizarDialogo(); return; }
  if (janela) { atualizarJanela(); return; }
  eu.inv = Math.max(0, (eu.inv || 0) - DT);
  if (apertou.KeyM || apertou.KeyI) { abrirMochila(); return; }
  if (atualizarBuracos()) return;
  const A = AREAS[G.area];
  const mx = (tecla.ArrowRight || tecla.KeyD ? 1 : 0) - (tecla.ArrowLeft || tecla.KeyA ? 1 : 0);
  const mz = (tecla.ArrowDown || tecla.KeyS ? 1 : 0) - (tecla.ArrowUp || tecla.KeyW ? 1 : 0);
  eu.andando = !!(mx || mz);
  if (mx) eu.dir = mx;
  eu.x += velX(mx) * DT; eu.z = Math.max(0, Math.min(FUNDO_Z, eu.z + mz * (A.mar ? 105 : 140) * DT));
  if (eu.andando) { eu.passo += DT * 14; if (Math.floor(eu.passo / Math.PI) !== Math.floor((eu.passo - DT * 14) / Math.PI)) rabiscoSom(0.03, 1500, 0.035); }
  eu.vira += Math.sign(eu.dir - eu.vira) * Math.min(Math.abs(eu.dir - eu.vira), DT * 9);   // vira igual folha de papel
  // o chefe da página tapa o caminho
  if (A.trava && !G.flags[A.trava.flag]) eu.x = Math.min(eu.x, A.trava.x);
  // saídas
  if (eu.x < 20) { if (A.saidas.esq) trocarArea(A.saidas.esq); else eu.x = 20; }
  if (eu.x > A.largura - 20) { if (A.saidas.dir) trocarArea(A.saidas.dir); else eu.x = A.largura - 20; }
  // passou do chefe: vai pra próxima página
  if (A.proxima && G.flags[A.proxima.flag] && eu.x > A.proxima.x) {
    if (A.proxima.area && AREAS[A.proxima.area]) { trocarArea({ area: A.proxima.area, x: 60 }); faixa = { txt: A.proxima.txt, t: 3.5 }; return; }
    eu.x = A.proxima.x; eu.vx = 0; if (!dialogo) abrirDialogo({}, [A.proxima.falta || '(A próxima página ainda tá sendo desenhada... volta depois!)']);
  }
  atualizarTempestade();
  if (atualizarVagantes()) return;

  const n = pertoDe();
  for (const o of npcsAqui()) { o.olha = o === n ? (Math.sign(eu.x - o.x) || 1) : (o.olha || -1); }
  if (n && deu()) falarCom(n);
  if (faixa) { faixa.t -= DT; if (faixa.t <= 0) faixa = null; }
}
function trocarArea(s) {
  G.x = eu.x; G.area = s.area; eu.x = s.x; G.x = s.x; G.z = eu.z;
  transicao = 0.35; faixa = { txt: AREAS[s.area].nome, t: 2.5 };
  rabiscoSom(0.3, 1200, 0.12); salvar();
}

// ---------------- BATALHA ----------------
function comecarBatalha(npc, time) {
  G.x = eu.x; G.z = eu.z;
  const ini = time.map((esp, i) => {
    const f = FORCA[esp];
    const x = time.length === 1 ? 700 : 640 + i * 170, y = 420 + (i % 2) * 14;
    return criarInimigo(esp, x, y);
  });
  bat = { npc, ini, eu: { x: 250, y: 420, x0: 250, y0: 420, treme: 0 }, fase: 'abrindo', sel: 0, alvo: 0, msg: '', msgT: 0,
          nums: [], anel: null, barra: null, alerta: null, tiros: [], abre: 0, roteiro: null };
  if (ini.some(e => e.queima)) bat.queima = { L: 0, alvo: 16 };
  if (ini.some(e => e.rasga)) bat.rasgos = [];
  if (ini.some(e => e.infecta)) bat.infec = 0;
  for (const f of INICIO_BATALHA) f(bat);
  bat.roteiro = abertura();
  estado = 'batalha';
  som(400, 800, 0.15, 'square', 0.05); setTimeout(() => som(600, 1200, 0.2, 'square', 0.05), 150);
}
function criarInimigo(esp, x, y) {
  const f = FORCA[esp];
  return { ...f, esp, hp: f.hp, max: f.hp, atk: f.atk, def: f.def || 0, xp: f.xp,
           x, y, x0: x, y0: y, turno: 0, sal: (Math.random() * 1e6) | 0, fase: Math.random() * 9, morto: 0, treme: 0 };
}
function chamarAjuda(esps) {
  const livres = [540, 860, 990].filter(x => !vivos().some(e => Math.abs(e.x0 - x) < 60));
  esps.forEach((esp, i) => { if (livres[i] == null) return; const e = criarInimigo(esp, livres[i], 432); e.y = -60; e.cai = true; bat.ini.push(e); });
}
const vivos = () => bat.ini.filter(e => e.hp > 0);
function* espera(s) { let t = 0; while (t < s) { t += DT; yield; } }
function* pular(o, x, y, s, alt) {
  const x0 = o.x, y0 = o.y; let t = 0;
  while (t < s) { t += DT; const k = Math.min(1, t / s); o.x = x0 + (x - x0) * k; o.y = y0 + (y - y0) * k - Math.sin(k * Math.PI) * alt; yield; }
}
function msg(t, s = 1.4) { bat.msg = fala(t); bat.msgT = s; }
function numero(x, y, n, cor = '#e3364a') { bat.nums.push({ x, y, n, cor, t: 1.1 }); }

function* abertura() {
  bat.abre = 0;
  while (bat.abre < 1) { bat.abre = Math.min(1, bat.abre + DT * 1.8); yield; }
  const nomes = [...new Set(bat.ini.map(e => NOMES[e.esp]))];
  msg(bat.ini.length > 1 ? `${nomes.join(' e ')} x${bat.ini.length} querem batalhar!` : `${nomes[0]} quer batalhar!`, 1.6);
  yield* espera(1.2);
  bat.fase = 'menu';
}

const OPCOES = ['GOLPE', 'ESPECIAL', 'ITEM', 'DESCANSAR'];
function atualizarBatalha() {
  for (const k of bat.nums) { k.t -= DT; k.y -= 30 * DT; }
  bat.nums = bat.nums.filter(k => k.t > 0);
  bat.msgT -= DT;
  for (const e of bat.ini) { e.treme = Math.max(0, e.treme - DT); if (e.hp <= 0) e.morto += DT; if (e.cai) { e.y = Math.min(e.y0, e.y + 900 * DT); if (e.y >= e.y0) { e.cai = false; rabiscoSom(0.1, 1500, 0.1); } } }
  bat.eu.treme = Math.max(0, bat.eu.treme - DT);
  for (const t of bat.tiros) { t.k = Math.min(1, t.k + DT / t.dur); }
  if (bat.roteiro) {
    const r = bat.roteiro;
    let fim;
    try { fim = r.next().done; } catch (err) { mostrarErro(err); fim = true; if (bat && bat.roteiro === r && G.pv > 0 && vivos().length) { bat.fase = 'menu'; bat.portal = null; bat.maoTip = null; bat.alerta = null; } }
    if (fim && bat && bat.roteiro === r) bat.roteiro = null; return;
  }

  if (bat.fase === 'menu') {
    if (ap('ArrowLeft', 'ArrowUp', 'KeyA', 'KeyW')) { bat.sel = (bat.sel + (bat.avesso ? 1 : 3)) % 4; rabiscoSom(0.04); }
    if (ap('ArrowRight', 'ArrowDown', 'KeyD', 'KeyS')) { bat.sel = (bat.sel + (bat.avesso ? 3 : 1)) % 4; rabiscoSom(0.04); }
    if (deu()) {
      const o = OPCOES[bat.sel];
      if (window.aoEscolher && window.aoEscolher(bat.sel) === false) return;   // gancho dos chefes (ex.: ZAPDOS eletrifica um botão)
      if (bat.cobertos && bat.cobertos.includes(bat.sel)) { msg('Tá coberto de CHANTILLY! 🍦 Escolhe outra coisa!'); som(300, 200, 0.15, 'sine', 0.05); return; }
      if (o === 'ESPECIAL' && G.pe < 3) { msg('Precisa de 3 PE pro especial!'); som(200, 150, 0.1, 'square', 0.04); return; }
      if (o === 'ITEM') {
        if (!usaveis(true).length) { msg('Sua mochila tá vazia!'); som(200, 150, 0.1, 'square', 0.04); return; }
        bat.fase = 'item'; bat.itemSel = 0; rabiscoSom(0.05); return;
      }
      const todos = o === 'ESPECIAL' && G.esp === 'pikachu';
      if ((o === 'GOLPE' || o === 'ESPECIAL') && !todos && vivos().length > 1) { bat.fase = 'alvo'; bat.acao = o; bat.alvo = 0; rabiscoSom(0.05); return; }
      bat.fase = 'acao'; bat.roteiro = turno(o, vivos()[0]);
    }
  } else if (bat.fase === 'alvo') {
    const v = vivos();
    if (ap('ArrowLeft', 'ArrowUp')) { bat.alvo = (bat.alvo + v.length - 1) % v.length; rabiscoSom(0.04); }
    if (ap('ArrowRight', 'ArrowDown')) { bat.alvo = (bat.alvo + 1) % v.length; rabiscoSom(0.04); }
    if (volta()) bat.fase = 'menu';
    else if (deu()) { bat.fase = 'acao'; bat.roteiro = turno(bat.acao, v[bat.alvo]); }
  } else if (bat.fase === 'item') {
    const L = usaveis(true);
    if (ap('ArrowUp', 'ArrowLeft', 'KeyW')) { bat.itemSel = (bat.itemSel + L.length - 1) % L.length; rabiscoSom(0.04); }
    if (ap('ArrowDown', 'ArrowRight', 'KeyS')) { bat.itemSel = (bat.itemSel + 1) % L.length; rabiscoSom(0.04); }
    if (volta()) { bat.fase = 'menu'; return; }
    if (deu()) {
      const id = L[bat.itemSel], it = ITENS[id];
      if (it.uso === 'cura' && G.pv >= G.pvMax) { msg('Seu PV já tá cheio!'); return; }
      if (it.uso === 'pe' && G.pe >= G.peMax) { msg('Seu PE já tá cheio!'); return; }
      if ((it.uso === 'um' || it.uso === 'congela') && vivos().length > 1) { bat.fase = 'alvo'; bat.acao = { item: id }; bat.alvo = 0; rabiscoSom(0.05); return; }
      bat.fase = 'acao'; bat.roteiro = turno({ item: id }, vivos()[0]);
    }
  }
}

function* turno(acao, alvo) {
  yield;
  if (acao === 'GOLPE') yield* golpe(alvo);
  else if (acao === 'ESPECIAL') yield* especial(alvo);
  else if (acao.item) yield* usarItem(acao.item, alvo);
  else {
    const c = Math.min(2, G.peMax - G.pe); G.pe += c;
    msg(`Respirou fundo... +${c} PE ⭐`); numero(bat.eu.x, bat.eu.y - 90, '+' + c + ' PE', '#d8a800');
    som(400, 800, 0.4, 'sine', 0.06); yield* espera(1);
  }
  if (G.pv <= 0) { yield* derrota(); return; }
  if (!vivos().length) { yield* vitoria(); return; }
  yield* espera(0.3);
  for (const e of vivos()) {
    yield* ataqueInimigo(e);
    if (G.pv <= 0) { yield* derrota(); return; }
    if (!vivos().length) { yield* vitoria(); return; }
  }
  if (bat.infec > 0) {
    msg(`A INFECÇÃO DO DEOXYS se espalha... 🧬 (FRUTA LUM cura!)`, 1.6); som(150, 400, 0.4, 'sawtooth', 0.05);
    yield* espera(0.8);
    G.pv = Math.max(0, G.pv - bat.infec); bat.eu.treme = 0.4; numero(bat.eu.x, bat.eu.y - 90, bat.infec, '#9a2ab0');
    yield* espera(0.9);
    if (G.pv <= 0) { yield* derrota(); return; }
  }
  while (bat.congelado) {
    const tv = bat.congelado; bat.congelado = false; bat.travaVisto = tv;
    msg(`Você ${typeof tv === 'string' ? tv : 'CONGELOU 🧊'}! Perdeu a vez`, 1.4); som(1500, 700, 0.3, 'sine', 0.05); yield* espera(1.4);
    for (const e of vivos()) { yield* ataqueInimigo(e); if (G.pv <= 0) { yield* derrota(); return; } }
  }
  bat.fase = 'menu';
}

function* usarItem(id, alvo) {
  const it = ITENS[id], e = bat.eu;
  G.itens[id]--;
  bat.itemMostra = id;
  msg(`Usou ${it.nome}!`);
  yield* pular(e, e.x, e.y, 0.35, 30);
  yield* espera(0.2);
  bat.itemMostra = null;
  if (id === 'lum' && bat.infec) { bat.infec = 0; bat.nums.push({ x: e.x, y: e.y - 150, n: 'INFECÇÃO CURADA! ✨', cor: '#3aa84a', t: 1.4 }); }
  if (it.uso === 'cura') { const c = Math.min(it.v, G.pvMax - G.pv); G.pv += c; numero(e.x, e.y - 90, '+' + c, '#3aa84a'); som(700, 1400, 0.25, 'triangle', 0.07); }
  else if (it.uso === 'pe') { const c = Math.min(it.v, G.peMax - G.pe); G.pe += c; numero(e.x, e.y - 90, '+' + c + ' PE', '#d8a800'); som(500, 1000, 0.3, 'sine', 0.06); }
  else if (it.uso === 'forca') { bat.forca = (bat.forca || 0) + it.v; bat.nums.push({ x: e.x, y: e.y - 120, n: '+1 FORÇA ✏️', cor: '#e3364a', t: 1.2 }); som(400, 1200, 0.3, 'square', 0.05); }
  else {
    const alvos = it.uso === 'todos' ? vivos() : [alvo];
    for (const a of alvos) bat.tiros.push({ tipo: id, x0: e.x + 30, y0: e.y - 50, x1: a.x, y1: a.y - 40, k: 0, dur: 0.5 });
    yield* espera(0.52); bat.tiros = [];
    if (it.uso === 'todos') { rabiscoSom(0.4, 500, 0.2); som(150, 40, 0.4, 'sawtooth', 0.08); for (const a of alvos) bater(a, it.v); }
    else if (it.uso === 'um') { rabiscoSom(0.3, 3500, 0.15); bater(alvo, it.v + alvo.def); }
    else if (it.uso === 'congela') { alvo.congelado = true; bat.nums.push({ x: alvo.x, y: alvo.y - 130, n: 'CONGELOU! 🧊', cor: '#3a8ac0', t: 1.2 }); som(1500, 600, 0.3, 'sine', 0.07); }
  }
  yield* espera(0.6);
}

function bater(alvo, dano) {
  dano = Math.max(1, dano - alvo.def);
  alvo.hp = Math.max(0, alvo.hp - dano); alvo.treme = 0.35;
  numero(alvo.x, alvo.y - 90, dano);
  rabiscoSom(0.12, 2500, 0.14); som(300, 90, 0.15, 'square', 0.05);
  if (alvo.hp <= 0) { som(800, 100, 0.5, 'triangle', 0.06); msg(`${NOMES[alvo.esp]} amassou!`); }
  return dano;
}

function* golpe(alvo) {
  const e = bat.eu;
  if (alvo.voando) { msg(`Não alcança! ${NOMES[alvo.esp]} tá voando lá no alto! Usa ESPECIAL ou ITEM.`, 2.2); yield* pular(e, e.x, e.y, 0.4, 60); yield* espera(1); return; }
  msg('GOLPE! Aperta ESPAÇO quando o círculo fechar!', 2);
  yield* pular(e, alvo.x - 95, alvo.y, 0.45, 70);
  // o círculo encolhendo
  bat.anel = { x: alvo.x, y: alvo.y - 40, r: 70, ok: null };
  let tentou = false;
  while (bat.anel.r > 4) {
    bat.anel.r -= DT * 85;
    if (!tentou && deu()) { tentou = true; bat.anel.ok = Math.abs(bat.anel.r - 18) < 9; }
    yield;
  }
  const certo = bat.anel.ok === true;
  bat.anel = null;
  yield* pular(e, alvo.x - 60, alvo.y, 0.12, 10);
  bater(alvo, G.atk + (bat.forca || 0) + 1 + (certo ? 1 : 0));
  if (!certo && alvo.espinhos) {
    yield* espera(0.15);
    G.pv = Math.max(0, G.pv - 1); e.treme = 0.4; numero(e.x, e.y - 90, 1);
    bat.nums.push({ x: e.x - 30, y: e.y - 135, n: 'AI! ESPINHOS! 🌵', cor: '#3aa84a', t: 1.1 }); som(900, 300, 0.15, 'square', 0.05);
  }
  if (certo) { msg('BOA!! ⭐', 1); bat.nums.push({ x: alvo.x + 40, y: alvo.y - 120, n: 'BOA!', cor: '#d8a800', t: 1 }); som(1200, 1800, 0.15, 'triangle', 0.06); }
  yield* espera(0.35);
  yield* pular(e, e.x0, e.y0, 0.45, 50);
  yield* espera(0.25);
}

function* especial(alvo) {
  const e = bat.eu, sp = ESPECIAL[G.esp];
  G.pe -= 3;
  msg(`${sp.nome}! Aperta ESPAÇO bem rápido!`, 2.4);
  bat.barra = { v: 0, t: 0 };
  while (bat.barra.t < 2.2) {
    bat.barra.t += DT; bat.barra.v = Math.max(0, bat.barra.v - DT * 0.25);
    if (deu()) { bat.barra.v = Math.min(1, bat.barra.v + 0.11); som(300 + bat.barra.v * 900, 300 + bat.barra.v * 900, 0.04, 'square', 0.03); }
    e.treme = bat.barra.v > 0.5 ? 0.05 : 0;
    yield;
  }
  const v = bat.barra.v, extra = v >= 0.85 ? 2 : v >= 0.5 ? 1 : 0;
  bat.barra = null;
  const alvos = G.esp === 'pikachu' ? vivos() : [alvo];
  for (const a of alvos) bat.tiros.push({ tipo: sp.tiro, x0: e.x + 30, y0: e.y - 50, x1: a.x, y1: a.y - 40, k: 0, dur: 0.4 });
  som(G.esp === 'pikachu' ? 1500 : 500, 200, 0.4, G.esp === 'pikachu' ? 'square' : 'sawtooth', 0.06); rabiscoSom(0.4, 1800, 0.12);
  yield* espera(0.42);
  bat.tiros = [];
  let total = 0;
  for (const a of alvos) total += bater(a, G.atk + (bat.forca || 0) + 2 + extra + (G.esp === 'charmander' ? 1 : 0));
  if (extra === 2) bat.nums.push({ x: alvo.x + 40, y: alvo.y - 130, n: 'INCRÍVEL!', cor: '#d8a800', t: 1.1 });
  yield* espera(0.5);
  let cura = 0;
  if (G.esp === 'squirtle') cura = 2;
  if (G.esp === 'bulbasaur') cura = Math.ceil(total / 2);
  cura = Math.min(cura, G.pvMax - G.pv);
  if (cura > 0) { G.pv += cura; numero(e.x, e.y - 90, '+' + cura, '#3aa84a'); som(700, 1300, 0.2, 'triangle', 0.05); yield* espera(0.5); }
}

function* ataqueInimigo(a) {
  const e = bat.eu;
  a.turno++;
  if (a.congelado) { a.congelado = false; msg(`${NOMES[a.esp]} tá congelado! Perdeu a vez 🧊`); som(1500, 800, 0.2, 'sine', 0.05); yield* espera(1.1); return; }
  for (const k in TURNO_CHEFE) if (a[k] && a.hp > 0) { const r = yield* TURNO_CHEFE[k](a, e); if (G.pv <= 0 || r === 'fim') return; }
  if (a.celulas && window.celulasZygarde) { yield* celulasZygarde(a, e); if (G.pv <= 0) return; }
  if (a.portal && window.portalHoopa && a.turno % 3 !== 0) { yield* portalHoopa(a, e); return; }
  if (a.rasga && bat.rasgos && window.novoRasgo) {   // RAYQUAZA: rasga o papel a cada turno
    const r = novoRasgo(bat.rasgos, e.x, e.y0 - 40);
    msg('RAAAASSSGO! O RAYQUAZA RASGOU O PAPEL!', 1.6); rasgoSom();
    yield* espera(1.2);
    if (r.pegou) {
      G.pv = Math.max(0, G.pv - a.rasga.dano); e.treme = 0.6; numero(e.x, e.y - 90, a.rasga.dano, '#2a8a4a');
      msg('O RASGO PASSOU EM VOCÊ! 📄💥', 1.4); som(300, 80, 0.3, 'sawtooth', 0.07); yield* espera(1.1);
      if (G.pv <= 0) return;
    }
  }
  if (a.queima && bat.queima) {   // GROUDON: a cada turno a borda do papel queima mais
    bat.queima.alvo = Math.min(a.queima.max, bat.queima.alvo + a.queima.passo);
    msg('🔥 A BORDA DO PAPEL QUEIMA MAIS! 🔥', 1.6); rabiscoSom(1.2, 300, 0.2); som(120, 60, 0.6, 'sawtooth', 0.05);
    yield* espera(1.3);
    if (fogoChegou(bat.queima, e.x, e.y0 + 6) || fogoChegou(bat.queima, e.x, e.y0 - 90)) {
      G.pv = Math.max(0, G.pv - a.queima.dano); e.treme = 0.5; numero(e.x, e.y - 90, a.queima.dano, '#f06a1a');
      msg('O FOGO CHEGOU EM VOCÊ! AI AI AI! 🔥', 1.4); som(300, 80, 0.3, 'sawtooth', 0.07); yield* espera(1.1);
      if (G.pv <= 0) return;
    }
  }
  if (a.clima && a.turno % 3 === (a.clima.logo ? 1 : 0)) {
    const c = a.clima;
    msg(`${c.nome}! Não dá pra defender!`, 1.6);
    if (c.agua3d && window.agua3d && window.agua3d.ok) { window.agua3d.onda(); yield* espera(window.agua3d.QUEBRA + 0.1); }
    else { bat.areia = c; rabiscoSom(1.4, c.som || 700, 0.18); yield* espera(0.9); }
    G.pv = Math.max(0, G.pv - c.dano); e.treme = 0.5; numero(e.x, e.y - 90, c.dano); som(250, 60, 0.25, 'sawtooth', 0.07);
    if (c.trava && Math.random() < c.trava.chance) { bat.congelado = c.trava.txt; bat.nums.push({ x: e.x, y: e.y - 160, n: 'VOCÊ ' + c.trava.txt + '!', cor: '#3a8ac0', t: 1.3 }); }
    yield* espera(0.8); bat.areia = null; return;
  }
  if (a.chama && !a.chamou && a.hp <= a.max / 2) {
    a.chamou = true; msg(`${NOMES[a.esp]} chamou ajuda: ${a.chama.map(x => NOMES[x]).join(' e ')}!`); som(300, 600, 0.4, 'square', 0.05); yield* espera(0.6);
    chamarAjuda(a.chama); yield* espera(1.2); return;
  }
  if (a.geiser && window.agua3d && window.agua3d.ok) {   // KYOGRE: todo ataque faz GÊISERES subirem do chão
    msg('GÊISERES!', 1.2);
    const xs = [e.x - 120 + Math.random() * 40, e.x + (Math.random() - 0.5) * 30, e.x + 100 + Math.random() * 40];
    bat.rachas = xs.map(x => ({ x, t: 0 })); rabiscoSom(0.5, 400, 0.15);
    yield* espera(0.55);
    bat.rachas = null; window.agua3d.geiser(xs, e.y0 + 8); e.treme = 0.3;
    yield* espera(0.7);
  }
  if (a.musculo && a.turno % 3 === 0 && (a.atkBase == null || a.atk < a.atkBase + 3)) {
    a.atkBase = a.atkBase || a.atk; a.atk++; a.treme = 0.6;
    msg(`${NOMES[a.esp]} mostrou os MÚSCULOS! 💪 +1 de ataque`, 1.6); som(150, 400, 0.5, 'sawtooth', 0.07); rabiscoSom(0.4, 600, 0.15);
    numero(a.x, a.y - 130, '+1 💪', '#e3364a'); yield* espera(1.4); return;
  }
  if (a.voando) {
    a.voando = false; a.y0 = a.yChao; msg(`${NOMES[a.esp]} mergulhou lá de cima!`, 1.2); som(1200, 300, 0.4, 'triangle', 0.06);
  }
  if (a.descansa && a.turno % 3 === 0) {
    const c = Math.min(4, a.max - a.hp); a.hp += c;
    msg(NOMES[a.esp] + ' tirou um cochilo... +' + c + ' PV 💤'); numero(a.x, a.y - 120, '+' + c, '#3aa84a');
    som(200, 150, 0.8, 'sine', 0.07); yield* espera(1.3); return;
  }
  msg(a.explode ? `${NOMES[a.esp]} vai EXPLODIR!` : `${NOMES[a.esp]} atacou!`, 1.2);
  yield* espera(0.4);
  yield* pular(a, e.x + 110, a.y0, 0.4 + Math.random() * 0.25, a.esp === 'snorlax' ? 40 : 60);
  // ESPERA de suspense — o "!" aparece na hora certa de defender
  const suspense = 0.25 + Math.random() * 0.7, janela = 0.32;
  let t = 0, defendeu = false, cedo = false;
  while (t < suspense) {
    t += DT;
    bat.alerta = t > suspense - janela ? { x: e.x, y: e.y - 110 } : null;
    if (deu() && !defendeu && !cedo) { if (t > suspense - janela) defendeu = true; else cedo = true; }
    yield;
  }
  bat.alerta = null;
  yield* pular(a, e.x + 55, a.y0, 0.1, 0);
  let dano = a.atk - (defendeu ? 1 : 0);
  if (dano > 0) { G.pv = Math.max(0, G.pv - dano); e.treme = 0.4; numero(e.x, e.y - 90, dano); som(250, 60, 0.25, 'sawtooth', 0.07); rabiscoSom(0.15, 900, 0.15); }
  if (a.infecta && bat.infec != null && dano > 0 && !defendeu && bat.infec < 4) {
    bat.infec++; bat.nums.push({ x: e.x, y: e.y - 170, n: `INFECTADO! 🧬 x${bat.infec}`, cor: '#9a2ab0', t: 1.4 }); som(200, 900, 0.4, 'square', 0.05);
  }
  if (defendeu) { bat.nums.push({ x: e.x - 40, y: e.y - 130, n: 'DEFENDEU!', cor: '#3a6fd8', t: 1 }); som(900, 900, 0.08, 'square', 0.05); }
  else if (a.trava && dano > 0 && Math.random() < a.trava.chance) { bat.congelado = a.trava.txt; bat.nums.push({ x: e.x, y: e.y - 160, n: 'VOCÊ ' + a.trava.txt + '!', cor: '#3a8ac0', t: 1.3 }); som(1500, 600, 0.3, 'sine', 0.07); }
  if (a.rouba && dano > 0 && !defendeu && G.moedas > 0) { const r = Math.min(5, G.moedas); G.moedas -= r; bat.roubado = (bat.roubado || 0) + r; bat.nums.push({ x: a.x, y: a.y - 150, n: `roubou ${r} moedas!`, cor: '#8a5ab0', t: 1.3 }); som(1800, 900, 0.15, 'square', 0.04); }
  else if (cedo) bat.nums.push({ x: e.x - 40, y: e.y - 130, n: 'cedo demais!', cor: '#888', t: 0.9 });
  if (a.explode) {
    a.hp = 0; msg(`${NOMES[a.esp]} explodiu! BUM!`); rabiscoSom(0.5, 400, 0.2); som(150, 40, 0.5, 'sawtooth', 0.08);
    for (let i = 0; i < 14; i++) bat.nums.push({ x: a.x + rnd(-40, 40), y: a.y - rnd(20, 90), n: '✸', cor: i % 2 ? '#e34a3c' : '#f8d030', t: 0.6 });
    yield* espera(0.7); return;
  }
  yield* espera(0.25);
  yield* pular(a, a.x0, a.y0, 0.45, 40);
  if (a.voa && !a.voando && a.hp > 0) {
    a.voando = true; a.yChao = a.y0; a.y0 -= 170; msg(`${NOMES[a.esp]} voou lá pro alto! ☁️ GOLPE não alcança!`, 1.6);
    som(400, 1200, 0.4, 'triangle', 0.05); yield* pular(a, a.x0, a.y0, 0.5, 0);
  }
  yield* espera(0.2);
}
function rnd(a, b) { return a + Math.random() * (b - a); }

function* vitoria() {
  yield* espera(0.6);
  const xp = bat.ini.reduce((s, e) => s + e.xp, 0);
  bat.fase = 'fim'; bat.vitoria = { xp, subiu: 0 };
  som(523, 523, 0.15, 'square', 0.05); yield* espera(0.15); som(659, 659, 0.15, 'square', 0.05); yield* espera(0.15); som(784, 1046, 0.4, 'square', 0.05);
  G.xp += xp;
  while (G.xp >= xpPara(G.nivel)) { G.xp -= xpPara(G.nivel); subirNivel(); bat.vitoria.subiu++; }
  if (bat.vitoria.subiu) { G.pv = G.pvMax; G.pe = G.peMax; som(800, 1600, 0.5, 'triangle', 0.07); }
  const moedas = Math.round(xp / 4) + (bat.roubado || 0); G.moedas += moedas; bat.vitoria.moedas = moedas;
  if (Math.random() < 0.4 || bat.npc.chefe) {
    const sorteio = ['oran', 'oran', 'mel', 'borracha', 'bomba'];
    const id = bat.npc.chefe ? 'sitrus' : sorteio[Math.floor(Math.random() * sorteio.length)];
    dar(id); bat.vitoria.item = id;
  }
  if (bat.npc.buraco && bat.npc.buraco.premio) { dar(bat.npc.buraco.premio); bat.vitoria.premio = bat.npc.buraco.premio; }
  yield* espera(1);
  while (!deu()) yield;
  if (bat.npc.cena && window[bat.npc.cena]) yield* window[bat.npc.cena]();   // cena depois do chefe (ex.: o LIVRO 2)
  const n = bat.npc;
  G.flags[n.id] = true;
  if (n.chefe === true) G.flags.snorlax = true;
  if (n.chefe === 2) G.flags.cacturne = true;
  if (n.vagante) n.vagante.vivo = false;
  if (n.missao === 'eiscue') { G.flags.eiscue_salvo = true; dar('gelo', 3); }
  G.pe = Math.min(G.peMax, G.pe + 2);
  salvar();
  bat = null; estado = 'mundo'; eu.inv = 2;
  if (n.revanche) { entrarMundo(); faixa = { txt: 'REVANCHE VENCIDA! ⚔️', t: 2.5 }; }
  else if (n.chefe) { paginaFim = n.chefe === true ? 1 : n.chefe; fimPagina = 0.01; entrarMundo(); faixa = null; }
  else if (n.desafio) abrirDialogo(n, n.desafio.depois);
  else if (n.missao === 'eiscue') abrirDialogo({ esp: 'eiscue' }, ['EISCUUU!! Você me salvou! 🐧', 'Toma 3 CUBOS DE GELO da minha cabeça! Na batalha eles congelam o inimigo!']);
  else if (n.buraco && n.buraco.premio) abrirDialogo({}, [`Você pegou de volta os ${ITENS[n.buraco.premio].nome}! 🥽`, 'Agora dá pra atravessar a TEMPESTADE nas DUNAS!']);
}
function* derrota() {
  yield* espera(0.8);
  bat.fase = 'fim'; bat.derrota = true;
  som(500, 60, 1, 'triangle', 0.08); rabiscoSom(0.6, 800, 0.15);
  yield* espera(1);
  while (!deu()) yield;
  const R = RESPAWN[AREAS[G.area].pagina || 1] || RESPAWN[1];
  G.pv = G.pvMax; G.pe = G.peMax; G.area = R.area; G.x = R.x; G.z = 80;
  salvar(); bat = null; puxando = null; entrarMundo(); eu.inv = 2;
  abrirDialogo(R.quem, R.falas);
}

// ---------------- DESENHO: mundo ----------------
function desenharPapel(A, x0, y0, w, h, desloc = 0) {
  ctx.fillStyle = A.ceu; ctx.fillRect(x0, y0, w, h);
  ctx.lineWidth = 1; ctx.strokeStyle = A.linha;
  if (A.papel === 'pautado') {
    ctx.beginPath(); for (let y = y0 + 30; y < y0 + h; y += 30) { ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); } ctx.stroke();
    ctx.strokeStyle = '#e89a9a'; ctx.lineWidth = 1.5; const mx = ((70 - desloc) % 2000 + 2000) % 2000; ctx.beginPath(); ctx.moveTo(mx, y0); ctx.lineTo(mx, y0 + h); ctx.stroke();
  } else if (A.papel === 'grade') {
    ctx.beginPath();
    for (let y = y0 + 20; y < y0 + h; y += 20) { ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); }
    for (let x = -(desloc % 20); x < w; x += 20) { ctx.moveTo(x0 + x, y0); ctx.lineTo(x0 + x, y0 + h); }
    ctx.stroke();
  } else {
    ctx.fillStyle = A.linha;
    for (let i = 0; i < 140; i++) { const hx = ((h2(i, 7) * 3000 - desloc) % w + w) % w; ctx.fillRect(x0 + hx, y0 + h2(7, i) * h, 2 + h2(i, 9) * 10, 1); }
  }
}

function desenharDecor(d, x, y, s) {
  const [tipo, , , extra] = d; SAL = (d[1] * 7 + d[2]) | 0;
  if (decorDeserto(tipo, x, y, s, extra)) return;
  if (DECOR[tipo]) { DECOR[tipo](x, y, s, extra, d); return; }
  if (tipo === 'casa') {
    const w = 150 * s / 1.4, h = 105 * s / 1.4, cor = extra;
    const corpo = retPts(x - w / 2, y - h, w, h, 20), teto = [[x - w / 2 - 14, y - h], [x, y - h - 70 * s / 1.4], [x + w / 2 + 14, y - h]];
    ctx.save(); ctx.translate(6, 6); traco(corpo, { fill: 'rgba(0,0,0,.12)', semLinha: true }); traco(teto, { fill: 'rgba(0,0,0,.12)', semLinha: true }); ctx.restore();
    traco(corpo, { fill: '#fdf8ec', larg: 2.2 });
    traco(teto, { fill: cor, larg: 2.4 });
    for (let i = 1; i < 5; i++) risco(x - w / 2 - 14 + i * 8, y - h - 2, x - 6 + i * 4, y - h - 60 * s / 1.4 + i * 10, { larg: 0.8 });
    traco(retPts(x - 14, y - 52, 28, 52, 12), { fill: '#b07a4a', larg: 2 }); bolinha(x + 7, y - 26, 2, '#f8d030');
    traco(retPts(x + w / 2 - 50, y - h + 22, 32, 28, 12), { fill: '#bfe3f5', larg: 1.8 });
    risco(x + w / 2 - 34, y - h + 22, x + w / 2 - 34, y - h + 50, { larg: 1.2 }); risco(x + w / 2 - 50, y - h + 36, x + w / 2 - 18, y - h + 36, { larg: 1.2 });
    traco(retPts(x - w / 2 + 18, y - h + 22, 32, 28, 12), { fill: '#bfe3f5', larg: 1.8 });
  } else if (tipo === 'arvore') {
    const cor = extra || '#6ab04c';
    traco(retPts(x - 9 * s, y - 70 * s, 18 * s, 70 * s, 14), { fill: '#9a6a3a', larg: 2 });
    risco(x - 3 * s, y - 50 * s, x - 2 * s, y - 20 * s, { larg: 0.9 });
    const copa = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = (i % 2 ? 46 : 54) * s; copa.push([x + Math.cos(a) * r * 1.05, y - 105 * s + Math.sin(a) * r * 0.85]); }
    ctx.save(); ctx.translate(5, 5); traco(copa, { fill: 'rgba(0,0,0,.12)', semLinha: true }); ctx.restore();
    traco(copa, { fill: cor, larg: 2.2 });
    for (let i = 0; i < 5; i++) { const ax = x + (h2(SAL, i) - .5) * 60 * s, ay = y - 105 * s + (h2(i, SAL) - .5) * 50 * s; risco(ax, ay, ax + 8 * s, ay + 5 * s, { larg: 1 }); }
  } else if (tipo === 'placa') {
    traco(retPts(x - 4, y - 70, 8, 70, 14), { fill: '#9a6a3a', larg: 1.8 });
    ctx.font = `20px ${FONTE}`; const w = Math.max(90, ctx.measureText(extra).width + 30);
    traco(retPts(x - w / 2, y - 100, w, 40, 16), { fill: '#e9c98a', larg: 2 });
    escreve(extra, x, y - 80, 20, { cor: '#3a2614' });
  } else if (tipo === 'flor') {
    risco(x, y, x + 2, y - 22, { larg: 1.5, cor: '#4a8a3a' });
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + tempo * 0.3; traco(oval(x + 2 + Math.cos(a) * 6, y - 26 + Math.sin(a) * 6, 4, 4, 7), { fill: ['#e86a8a', '#f8d030', '#8a6ae8'][(d[1] / 100 | 0) % 3], larg: 1 }); }
    bolinha(x + 2, y - 26, 3, '#f8f0a0');
  } else if (tipo === 'moita') {
    const pts = []; for (let i = 0; i < 12; i++) { const a = Math.PI + i / 11 * Math.PI; pts.push([x + Math.cos(a) * 50, y + Math.sin(a) * (i % 2 ? 26 : 34)]); }
    traco(pts, { fill: '#7cbc5a', larg: 2 });
  } else if (tipo === 'pedra') {
    traco(oval(x, y - 16, 34, 20, 10), { fill: '#b8b2a4', larg: 2 }); risco(x - 10, y - 24, x + 4, y - 14, { larg: 1 });
  } else if (tipo === 'cerca') {
    for (let i = 0; i < 5; i++) traco([[x + i * 34 - 6, y], [x + i * 34 - 6, y - 50], [x + i * 34, y - 58], [x + i * 34 + 6, y - 50], [x + i * 34 + 6, y]], { fill: '#f6efe0', larg: 1.8 });
    traco(retPts(x - 12, y - 42, 160, 8, 20), { fill: '#f6efe0', larg: 1.6 }); traco(retPts(x - 12, y - 20, 160, 8, 20), { fill: '#f6efe0', larg: 1.6 });
  }
}

function desenharMundo() {
  const A = AREAS[G.area];
  const cam = Math.max(0, Math.min(A.largura - W, eu.x - W / 2));
  TRACO = '#2b2b2b';
  desenharPapel(A, 0, 0, W, CHAO + 30, cam * 0.15);
  // sol rabiscado
  SAL = 3; const sx = 820 - cam * 0.05;
  if (!A.noite && !A.mar) traco(oval(sx, 70, 30, 30, 14), { fill: '#ffd84a', larg: 2 });
  if (!A.noite && !A.mar) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + tempo * 0.2; risco(sx + Math.cos(a) * 40, 70 + Math.sin(a) * 40, sx + Math.cos(a) * 54, 70 + Math.sin(a) * 54, { larg: 2 }); }
  // morros recortados (2 camadas)
  for (let c = 0; c < 2; c++) {
    const par = c ? 0.45 : 0.22, base = CHAO + 25, pts = [[0, base]];
    for (let x = 0; x <= W + 40; x += 40) { const wx = x + cam * par; pts.push([x, base - 60 - c * 10 - Math.sin(wx * 0.006 + c * 2) * 40 - Math.sin(wx * 0.017) * 14]); }
    pts.push([W, base]);
    SAL = 50 + c;
    ctx.save(); ctx.translate(4, 4); traco(pts, { fill: 'rgba(0,0,0,.1)', semLinha: true }); ctx.restore();
    traco(pts, { fill: A.morro[c], larg: 2 });
  }
  // chão
  ctx.fillStyle = A.chao; ctx.fillRect(0, CHAO + 20, W, H - CHAO - 20);
  SAL = 9; const borda = []; for (let x = 0; x <= W; x += 30) borda.push([x, CHAO + 20]);
  traco(borda, { fechado: false, larg: 2.4 });
  ctx.save(); ctx.globalAlpha = 0.5;
  for (let wx = Math.floor(cam / 40) * 40; wx < cam + W + 40; wx += 40) for (let k = 0; k < 3; k++) {
    SAL = wx + k; const x = wx - cam + h2(wx, k) * 30, y = CHAO + 40 + h2(k, wx) * (H - CHAO - 60);
    risco(x, y, x + 10, y - 6, { larg: 1, cor: A.risca, treme: 0.5 });
  }
  ctx.restore();
  desenharBuracos(cam);
  desenharGelo(cam);

  // tudo que fica em pé, de trás pra frente
  const coisas = [];
  for (const d of A.decor) coisas.push({ z: d[2], f: () => desenharDecor(d, d[1] - cam, telaY(d[2]), escalaZ(d[2])) });
  const perto = !dialogo ? pertoDe() : null;
  for (const n of npcsAqui()) {
    const esp = especieNpc(n), sc = escalaZ(n.z), x = n.x - cam, y = telaY(n.z);
    coisas.push({ z: n.z, f: () => {
      sombra(x, y, (esp === 'snorlax' ? 50 : 18) * sc);
      SAL = n.x | 0;
      const dorm = esp === 'snorlax' && !G.flags.snorlax;
      const pulo = esp === 'zubat' || esp === 'gastly' ? Math.sin(tempo * 3 + n.x) * 6 : -Math.abs(Math.sin(tempo * 2 + n.x)) * 2;
      desenharBicho(esp, x, y + pulo, sc * (n.tam || 1), n.olha || -1, { medo: !G.flags.eiscue_salvo, dormindo: dorm, fase: n.x, passo: 0, px: (eu.x - n.x) * (n.olha || -1), py: 0 });
      if (dorm) for (let i = 0; i < 3; i++) { const k = (tempo * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - k; escreve('Z', x + 40 + k * 40, y - 140 - k * 60, 20 + k * 16, { cor: '#3a6fd8' }); ctx.globalAlpha = 1; }
      if (n.desafio && !G.flags[n.id]) { SAL = 77; escreve('⚔', x + 24 * sc, y - (esp === 'snorlax' ? 150 : 62 * sc), 24, { cor: '#d8334a', contorno: '#fff' }); }
      if (n === perto) {
        SAL = 5; const by = y - (esp === 'snorlax' ? 190 : 95 * sc) - Math.abs(Math.sin(tempo * 5)) * 6;
        traco(oval(x, by, 16, 16, 10), { fill: '#fff', larg: 2 }); escreve('!', x, by, 24, { cor: '#d8334a' });
      }
    } });
  }
  for (const c of coisasAqui()) coisas.push({ z: c.z - (c.desenho === 'poca' ? 300 : 0), f: () => desenharCoisa(c, c.x - cam, telaY(c.z), escalaZ(c.z)) });
  for (const v of vagantesAqui()) coisas.push({ z: v.z, f: () => {
    const s2 = escalaZ(v.z), x = v.x - cam, y = telaY(v.z);
    if (x < -60 || x > W + 60) return;
    sombra(x, y, 18 * s2); SAL = v.i * 99;
    desenharBicho(v.esp, x, y - Math.abs(Math.sin(v.passo)) * 6, s2, v.dir, {});
    if (v.viu) escreve('!', x, y - 70 * s2, 28, { cor: '#d8334a', contorno: '#fff' });
    if (v.n > 1) escreve('x' + v.n, x + 26, y - 50 * s2, 20, { cor: '#2b2b2b', contorno: '#fff' });
  } });
  const sc = escalaZ(eu.z), ex = eu.x - cam, ey = telaY(eu.z);
  coisas.push({ z: eu.z + 0.1, f: () => {
    sombra(ex, ey, 18 * sc);
    const quica = eu.andando ? -Math.abs(Math.sin(eu.passo)) * 5 : 0;
    const v = Math.abs(eu.vira) < 0.06 ? 0.06 * Math.sign(eu.vira || 1) : eu.vira;
    SAL = 4242; desenharBicho(G.esp, ex, ey + quica, sc, v, { passo: eu.andando ? eu.passo : 0 });
    if (A.mar) traco(oval(ex, ey - 22 * sc + quica, 30 * sc, 30 * sc, 16), { fill: 'rgba(210,245,255,0.22)', larg: 1.6, cor: '#cfefff' });
  } });
  coisas.sort((a, b) => a.z - b.z).forEach(c => c.f());
  desenharClima(cam);

  // HUD: bilhete com fita
  desenharFicha(14, 10);
  escreve('M = mochila', 24, 102, 18, { alinha: 'left', cor: '#4a4a4a', contorno: '#fff', contornoLarg: 4 });
  if (perto && !dialogo && !janela) escreve(perto.tipo === 'presente' ? 'ESPAÇO: abrir o presente' : perto.tipo === 'cura' ? 'ESPAÇO: descansar' : perto.loja ? 'ESPAÇO: loja' : 'ESPAÇO: falar', W / 2, H - 22, 24, { cor: '#2b2b2b', contorno: '#fff' });
  if (faixa) { ctx.globalAlpha = Math.min(1, faixa.t); SAL = 8; traco(retPts(W / 2 - 220, 70, 440, 54, 30), { fill: '#fffdf0', larg: 2 }); escreve(faixa.txt, W / 2, 97, 34); ctx.globalAlpha = 1; }
  if (dialogo) desenharDialogo();
  if (janela) desenharJanela();
  if (transicao > 0) { ctx.fillStyle = `rgba(251,246,233,${transicao / 0.35})`; ctx.fillRect(0, 0, W, H); }
  if (fimPagina > 0) desenharFimPagina();
}

function desenharFicha(x, y) {
  SAL = 3; TRACO = '#2b2b2b';
  traco(retPts(x, y, 300, 78, 30), { fill: 'rgba(255,253,240,0.95)', larg: 1.8 });
  traco(retPts(x + 120, y - 8, 60, 16, 30), { fill: 'rgba(230,220,150,0.75)', semLinha: true });
  escreve(`${NOMES[G.esp]}  nv ${G.nivel}`, x + 14, y + 22, 24, { alinha: 'left' });
  SAL = 4; traco(coracaoPts(x + 24, y + 54, 10), { fill: '#e3364a', larg: 1.6 });
  escreve(`${G.pv}/${G.pvMax}`, x + 40, y + 54, 22, { alinha: 'left' });
  escreve(`⭐ ${G.pe}/${G.peMax}`, x + 112, y + 54, 22, { alinha: 'left', cor: '#b08800' });
  desItem('moeda', x + 212, y + 54, 1.3); escreve(`${G.moedas}`, x + 226, y + 54, 22, { alinha: 'left' });
  // XP
  ctx.fillStyle = '#ddd'; ctx.fillRect(x + 200, y + 18, 84, 8); ctx.fillStyle = '#7ab8f5'; ctx.fillRect(x + 200, y + 18, 84 * Math.min(1, G.xp / xpPara(G.nivel)), 8);
  ctx.strokeStyle = '#2b2b2b'; ctx.lineWidth = 1.2; ctx.strokeRect(x + 200, y + 18, 84, 8);
}

function quebrar(txt, larg, tam) {
  ctx.font = `${tam}px ${FONTE}`;
  const out = []; let l = '';
  for (const p of txt.split(' ')) { const t = l ? l + ' ' + p : p; if (ctx.measureText(t).width > larg && l) { out.push(l); l = p; } else l = t; }
  if (l) out.push(l); return out;
}
function desenharDialogo() {
  const d = dialogo, x = 70, y = H - 150, w = W - 140, h = 130;
  SAL = 11; TRACO = '#2b2b2b';
  ctx.save(); ctx.translate(5, 5); traco(retPts(x, y, w, h, 30), { fill: 'rgba(0,0,0,.15)', semLinha: true }); ctx.restore();
  traco(retPts(x, y, w, h, 30), { fill: '#fffdf2', larg: 2.4, alfa: 1 });
  ctx.strokeStyle = '#cfe0f2'; ctx.lineWidth = 1; ctx.beginPath(); for (let ly = y + 40; ly < y + h - 6; ly += 32) { ctx.moveTo(x + 8, ly + 6); ctx.lineTo(x + w - 8, ly + 6); } ctx.stroke();
  const esp = d.npc.amigo != null ? amigos()[d.npc.amigo] : d.npc.esp;
  if (esp) {
    SAL = 12; traco(retPts(x + 20, y - 22, 170, 36, 20), { fill: '#f8d8a0', larg: 2, alfa: 1 });
    escreve(NOMES[esp], x + 105, y - 4, 24);
  }
  const linha = d.linhas[d.i].slice(0, Math.floor(d.letras));
  quebrar(linha, w - 60, 26).forEach((l, i) => escreve(l, x + 30, y + 36 + i * 32, 26, { alinha: 'left' }));
  const pronto = d.letras >= d.linhas[d.i].length;
  if (pronto && d.i === d.linhas.length - 1 && d.escolha) {
    const bx = x + w - 260, by = y - 70;
    SAL = 13; traco(retPts(bx, by, 250, 56, 20), { fill: '#fffdf2', larg: 2, alfa: 1 });
    if (d.escolha.pergunta) escreve(d.escolha.pergunta, bx + 125, by - 18, 22, { contorno: '#fffdf2' });
    ['SIM', 'NÃO'].forEach((t, i) => {
      const cx = bx + 65 + i * 120;
      if (d.sel === i) { SAL = 20 + i + Math.floor(tempo * 3); traco(oval(cx, by + 28, 46, 20, 14), { larg: 2.6, cor: '#d8334a', treme: 1.5 }); }
      escreve(t, cx, by + 28, 28, { cor: d.sel === i ? '#d8334a' : '#2b2b2b' });
    });
  } else if (pronto && Math.floor(tempo * 3) % 2) escreve('▼', x + w - 30, y + h - 22, 22);
}

function desenharFimPagina() {
  const a = Math.min(1, fimPagina * 1.5);
  ctx.globalAlpha = a * 0.9; ctx.fillStyle = '#fbf6e9'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = a;
  SAL = 30; TRACO = '#2b2b2b';
  const pts = []; for (let x = 0; x <= W; x += 24) pts.push([x, 150 + (x / 24 % 2 ? 8 : -8)]);
  traco(pts, { fechado: false, larg: 2.6 });
  escreve(paginaFim > 18 ? `✂ FIM DA PÁGINA ${paginaFim - 18} (LIVRO 2) ✂` : `✂ FIM DA PÁGINA ${paginaFim} ✂`, W / 2, 240, paginaFim > 18 ? 50 : 64, { cor: '#f8d030', contorno: '#2b2b2b', contornoLarg: 8 });
  const ft = FIM_TEXTO[paginaFim] || ['Você venceu o chefe!', 'Continua...'];
  escreve(ft[0], W / 2, 310, 30);
  escreve(ft[1], W / 2, 350, 26, { cor: '#6b6b6b' });
  if (fimPagina > 1.5) escreve('ESPAÇO', W / 2, 440, 26, { cor: '#d8334a' });
  ctx.globalAlpha = 1;
}

// ---------------- DESENHO: batalha ----------------
function desenharBatalha() {
  const A = AREAS[G.area];
  TRACO = '#2b2b2b';
  if (bat.avesso) { ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); }   // GIRATINA: o papel do avesso
  // palco de teatro de papel
  desenharPapel(A, 0, 0, W, H, 0);
  SAL = 40;
  const fundo = []; for (let x = 0; x <= W; x += 40) fundo.push([x, 300 - 50 - Math.sin(x * 0.01) * 30]);
  traco([[0, 330], ...fundo, [W, 330]], { fill: A.morro[1], larg: 2 });
  ctx.fillStyle = '#c99a62'; ctx.fillRect(0, 330, W, H - 330);
  ctx.strokeStyle = '#a87a42'; ctx.lineWidth = 1.5;
  ctx.beginPath(); for (let y = 360; y < H; y += 34) { ctx.moveTo(0, y); ctx.lineTo(W, y); } ctx.stroke();
  SAL = 41; traco([[0, 330], [W / 2, 330], [W, 330]], { fechado: false, larg: 2.6 });
  // cortinas
  for (const s of [0, 1]) {
    const pts = s ? [[W, 0], [W - 120, 0], [W - 95, 140], [W - 70, 300], [W - 85, 540], [W, 540]] : [[0, 0], [120, 0], [95, 140], [70, 300], [85, 540], [0, 540]];
    SAL = 42 + s; traco(pts, { fill: '#c8303a', larg: 2.4 });
    for (let i = 1; i < 4; i++) risco(s ? W - i * 22 : i * 22, 10, s ? W - i * 20 : i * 20, 530, { larg: 1, cor: '#7a1a20' });
  }
  SAL = 44; const topo = [[0, 0], [W, 0], [W, 40]]; for (let x = W; x >= 0; x -= 60) topo.push([x, 40 + (x / 60 % 2 ? 18 : 0)]);
  traco(topo, { fill: '#c8303a', larg: 2.4 });

  if (A.mar) { ctx.fillStyle = 'rgba(20,70,150,0.42)'; ctx.fillRect(0, 0, W, H); }
  if (A.noite) { ctx.fillStyle = 'rgba(25,30,80,0.42)'; ctx.fillRect(0, 0, W, H); SAL = 301; traco(oval(800, 120, 30, 30, 16), { fill: '#fdf6d0', larg: 2, cor: '#e8e0a0' }); }
  const abre = bat.abre;
  ctx.save(); ctx.globalAlpha = abre;
  // inimigos
  const v = vivos();
  bat.ini.forEach((e, i) => {
    if (e.hp <= 0 && e.morto > 1.2) return;
    const tx = e.treme > 0 ? rnd(-4, 4) : 0;
    ctx.save();
    if (e.hp <= 0) { const k = Math.min(1, e.morto / 1.2); ctx.globalAlpha = 1 - k; ctx.translate(e.x + k * 120, e.y - k * 140); ctx.rotate(k * 6); ctx.translate(-e.x, -e.y); }
    sombra(e.x, e.y, e.esp === 'snorlax' ? 70 : 26);
    SAL = e.sal;
    desenharBicho(e.esp, e.x + tx, e.y, (e.esp === 'snorlax' ? 1.7 : 2) * (e.grande || 1), -1, { forma: e.forma, fase: e.fase, passo: 0, px: e.x - bat.eu.x, py: 0,
      pavio: e.explode && bat.roteiro && e.x < 500 ? 0.3 : null });
    ctx.restore();
    if (e.congelado && e.hp > 0) { SAL = e.sal + 1; traco(retPts(e.x - 40, e.y - 85, 80, 85, 20), { fill: 'rgba(170,225,250,0.45)', larg: 2, cor: '#3a8ac0' }); }
    if (e.hp > 0) {
      const bw = 70, bx = e.x - bw / 2, by = e.y + 18;
      ctx.fillStyle = '#fff'; ctx.fillRect(bx, by, bw, 10); ctx.fillStyle = e.hp / e.max > 0.3 ? '#5ab84a' : '#e3364a'; ctx.fillRect(bx, by, bw * e.hp / e.max, 10);
      SAL = 60 + i; traco(retPts(bx, by, bw, 10, 20), { larg: 1.5, treme: 0.5 });
      escreve(`${e.hp}`, bx + bw + 14, by + 5, 18);
      if (bat.fase === 'alvo' && v[bat.alvo] === e) { SAL = 70 + Math.floor(tempo * 4); escreve('▼', e.x, e.y - (e.esp === 'snorlax' ? 200 : e.esp === 'cacturne' ? 240 : 110) - Math.abs(Math.sin(tempo * 6)) * 8, 34, { cor: '#d8334a' }); }
    }
  });
  // você
  const eb = bat.eu, tx = eb.treme > 0 ? rnd(-4, 4) : 0;
  sombra(eb.x, bat.eu.y0, 26); SAL = 4242;
  if (!bat.derrota) desenharBicho(G.esp, eb.x + tx, eb.y, 2, 1, { passo: bat.roteiro ? tempo * 14 : 0 });
  else { ctx.save(); ctx.translate(eb.x, eb.y - 20); ctx.scale(1.4, 0.3); desenharBicho(G.esp, 0, 20, 2, 1, {}); ctx.restore(); }
  if (bat.congelado && !String(bat.congelado).includes('CONGEL')) escreve(String(bat.congelado).slice(-2), eb.x + 30, eb.y - 100 - Math.sin(tempo * 3) * 6, 30);
  else if (bat.congelado) { SAL = 4243; traco(retPts(eb.x - 42, eb.y - 90, 84, 90, 20), { fill: 'rgba(170,225,250,0.45)', larg: 2, cor: '#3a8ac0' }); }
  if (bat.itemMostra) desItem(bat.itemMostra, eb.x, eb.y - 120, 2.2);
  ctx.restore();

  // tiros do especial
  for (const t of bat.tiros) {
    const x = t.x0 + (t.x1 - t.x0) * t.k, y = t.y0 + (t.y1 - t.y0) * t.k - Math.sin(t.k * Math.PI) * 40;
    ctx.save(); ctx.translate(x, y); ctx.scale(2, 2); if (t.tipo === 'raio') ctx.rotate(-Math.PI / 2); SAL = 7;
    if (ITENS[t.tipo]) { ctx.rotate(t.k * 8); desItem(t.tipo, 0, 0, 1); } else desTiro(tempo, t);
    ctx.restore();
  }
  // círculo do golpe
  if (bat.anel) {
    const a = bat.anel; SAL = 80;
    traco(oval(a.x, a.y, 18, 18, 14), { fill: 'rgba(248,208,48,0.35)', larg: 2.5, cor: '#d8a800' });
    traco(oval(a.x, a.y, a.r, a.r, 20), { larg: 3, cor: a.ok === true ? '#3aa84a' : a.ok === false ? '#888' : '#d8334a' });
    escreve('ESPAÇO!', a.x, a.y - 90, 24, { cor: '#d8334a', contorno: '#fff' });
  }
  if (bat.barra) {
    const b = bat.barra, x = bat.eu.x - 80, y = bat.eu.y - 150;
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y, 160, 22);
    ctx.fillStyle = b.v >= 0.85 ? '#f8d030' : b.v >= 0.5 ? '#f39a3c' : '#e3364a'; ctx.fillRect(x, y, 160 * b.v, 22);
    SAL = 81; traco(retPts(x, y, 160, 22, 20), { larg: 2.2 });
    risco(x + 80, y, x + 80, y + 22, { larg: 1 }); risco(x + 136, y, x + 136, y + 22, { larg: 1 });
    escreve('ESPAÇO ESPAÇO ESPAÇO!', bat.eu.x, y - 20, 22, { cor: '#d8334a', contorno: '#fff' });
  }
  if (bat.rachas) {   // chão rachando antes do gêiser
    for (const r of bat.rachas) {
      r.t += DT; const k = Math.min(1, r.t / 0.5), y = bat.eu.y0 + 8;
      ctx.strokeStyle = '#2a4a7a'; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let j = -2; j <= 2; j++) { ctx.moveTo(r.x, y); ctx.lineTo(r.x + j * 14 * k, y + (j % 2 ? 6 : -4) * k); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(80,160,240,0.8)';
      for (let j = 0; j < 4; j++) { const f = (tempo * 3 + j * 0.25) % 1; ctx.beginPath(); ctx.arc(r.x + Math.sin(j * 7) * 10, y - f * 40 * k, 3, 0, 7); ctx.fill(); }
    }
  }
  if (bat.areia) {
    ctx.fillStyle = bat.areia.cor || 'rgba(220,180,100,0.45)'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = bat.areia.risco || 'rgba(150,110,40,0.7)'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i < 120; i++) { const sx = ((h2(i, 5) * W * 2 - tempo * 900) % (W + 100) + W + 100) % (W + 100) - 50, sy = h2(i, 6) * H; ctx.moveTo(sx, sy); ctx.lineTo(sx + 30, sy + 5); }
    ctx.stroke();
  }
  if (bat.alerta) { SAL = 82; traco(oval(bat.alerta.x, bat.alerta.y, 22, 22, 10), { fill: '#fff', larg: 2.5 }); escreve('!', bat.alerta.x, bat.alerta.y, 40, { cor: '#d8334a' }); }
  for (const k of bat.nums) {
    ctx.globalAlpha = Math.min(1, k.t * 2); SAL = 90;
    if (typeof k.n === 'number') { traco(oval(k.x, k.y, 22, 22, 10), { fill: '#fff', larg: 2 }); escreve(String(k.n), k.x, k.y, 30, { cor: k.cor }); }
    else escreve(k.n, k.x, k.y, 30, { cor: k.cor, contorno: '#fff' });
    ctx.globalAlpha = 1;
  }

  if (bat.hex && window.desenharHex) desenharHex(bat);
  if (bat.portal && window.desenharPortal) desenharPortal(bat.portal);
  if (bat.queima && window.desenharQueima) desenharQueima(bat.queima);
  if (bat.rasgos && bat.rasgos.length && window.desenharRasgos) desenharRasgos(bat.rasgos);
  if (bat.infec && window.desenharInfeccao) desenharInfeccao(bat);
  for (const f of EFEITOS_DESENHO) f(bat);
  // ficha + mensagem
  desenharFicha(130, 52);
  if (bat.msgT > 0 && bat.msg) { SAL = 50; ctx.font = `28px ${FONTE}`; const w = ctx.measureText(bat.msg).width + 50; traco(retPts(W / 2 - w / 2, 145, w, 50, 30), { fill: '#fffdf0', larg: 2 }); escreve(bat.msg, W / 2, 170, 28); }

  if (bat.fase === 'menu') {
    const icones = ['👊', '✨', '🎒', '💤'];
    const info = [`${G.atk + (bat.forca || 0) + 1} de dano (+1 no círculo)`, `${ESPECIAL[G.esp].nome}: 3 PE, ${ESPECIAL[G.esp].diz}`, 'usar um item da mochila', '+2 PE'];
    OPCOES.forEach((o, i) => {
      const x = 120 + i * 135, y = 470, sel = bat.sel === i;
      SAL = 100 + i;
      ctx.save(); ctx.translate(x, y - (sel ? 12 : 0)); ctx.rotate((i - 1.5) * 0.04);
      traco(retPts(-58, -38, 116, 76, 20), { fill: sel ? '#fff6c0' : '#fffdf2', larg: sel ? 3 : 2, cor: sel ? '#d8334a' : '#2b2b2b' });
      escreve(icones[i], 0, -12, 26); escreve(o, 0, 20, o.length > 7 ? 18 : 22, { cor: sel ? '#d8334a' : '#2b2b2b' });
      ctx.restore();
    });
    escreve(info[bat.sel], 360, 525, 20, { cor: '#3a2614' });
  }
  if (bat.fase === 'item') {
    const L = usaveis(true), x = 250, y = 225, w = 460, h = 40 + L.length * 36;
    SAL = 130; traco(retPts(x, y, w, h, 30), { fill: '#fffdf2', larg: 2.6, alfa: 1 });
    L.forEach((id, i) => {
      const ly = y + 30 + i * 36, sel = i === bat.itemSel;
      if (sel) { SAL = 140 + Math.floor(tempo * 3); traco(retPts(x + 12, ly - 16, w - 24, 32, 30), { fill: '#fff6c0', larg: 2, cor: '#d8334a' }); }
      desItem(id, x + 34, ly, 1.1);
      escreve(`${ITENS[id].nome}  x${G.itens[id]}`, x + 56, ly, 21, { alinha: 'left', cor: sel ? '#d8334a' : '#2b2b2b' });
    });
    if (L[bat.itemSel]) escreve(ITENS[L[bat.itemSel]].diz + '   ·   X volta', W / 2, y + h + 22, 21, { cor: '#3a2614', contorno: '#fff' });
  }
  if (bat.fase === 'alvo') escreve('← → escolhe quem atacar · X volta', W / 2, 510, 24, { contorno: '#fff' });
  if (bat.fase === 'fim') {
    SAL = 120; traco(retPts(W / 2 - 230, 150, 460, 220, 30), { fill: '#fffdf2', larg: 3 });
    if (bat.derrota) { escreve('AMASSOU...', W / 2, 210, 60, { cor: '#e3364a', contorno: '#2b2b2b', contornoLarg: 6 }); escreve('Você foi levado pra casa.', W / 2, 280, 26); }
    else {
      escreve('VENCEU!', W / 2, 200, 64, { cor: '#f8d030', contorno: '#2b2b2b', contornoLarg: 8 });
      escreve(`+${bat.vitoria.xp} XP`, W / 2, 255, 30);
      if (bat.vitoria.subiu) escreve(`⭐ SUBIU PRO NÍVEL ${G.nivel}! PV e PE cheios! ⭐`, W / 2, 292, 26, { cor: '#d8a800' });
      escreve(`+${bat.vitoria.moedas} moedas` + (bat.vitoria.item ? `  ·  ganhou ${ITENS[bat.vitoria.item].nome}` : ''), W / 2, 325, 22, { cor: '#3aa84a' });
      if (bat.vitoria.premio) escreve(`🎉 ACHOU: ${ITENS[bat.vitoria.premio].nome}! 🎉`, W / 2, 128, 32, { cor: '#d8334a', contorno: '#fff' });
    }
    if (Math.floor(tempo * 2) % 2) escreve('ESPAÇO', W / 2, 352, 22, { cor: '#d8334a' });
  }
  if (bat.avesso) { ctx.restore(); ctx.fillStyle = 'rgba(236,228,210,0.42)'; ctx.fillRect(0, 0, W, H); escreve('🔄 PAPEL DO AVESSO! (as setas tão trocadas)', W / 2, 24, 20, { cor: '#5a3a7a', contorno: '#fff' }); }
  if (abre < 1) { ctx.fillStyle = `rgba(251,246,233,${1 - abre})`; ctx.fillRect(0, 0, W, H); }
}

// ---------------- MENU ----------------
function atualizarMenu() {
  const n = salvo ? 5 : 4;
  if (ap('ArrowLeft', 'KeyA')) { menuSel = (menuSel + n - 1) % n; rabiscoSom(0.05); }
  if (ap('ArrowRight', 'KeyD')) { menuSel = (menuSel + 1) % n; rabiscoSom(0.05); }
  if (salvo && ap('ArrowUp')) menuSel = 4;
  if (salvo && ap('ArrowDown') && menuSel === 4) menuSel = 0;
  if (deu()) {
    if (menuSel === 4) { G = salvo; entrarMundo(); }
    else { novoJogo(ORDEM[menuSel]); salvar(); abrirDialogo({ amigo: 0, x: 0 }, ['Bom dia, {eu}! Acordou cedo hoje, hein?', 'Vem aqui na minha casa (a azul) que eu tenho uma notícia!']); }
    const e = G.esp; som(ESPECIES[e].grito[0], ESPECIES[e].grito[1], 0.25, 'square', 0.05);
  }
}
function desenharMenu() {
  TRACO = '#2b2b2b';
  desenharPapel(AREAS.vila, 0, 0, W, H, 0);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  SAL = 1;
  escreve('POKÉMON', W / 2, 70, 60, { cor: '#f8d030', contorno: '#2b2b2b', contornoLarg: 9, rot: -0.03 });
  escreve('PAPER', W / 2, 135, 84, { cor: '#fff', contorno: '#2b2b2b', contornoLarg: 10, rot: 0.02 });
  escreve('um mundo inteiro desenhado a lápis', W / 2, 190, 24, { cor: '#6b6b6b' });
  escreve(salvo ? 'ou começa de novo com:' : 'quem é você?', W / 2, 245, 28);
  for (let i = 0; i < 4; i++) {
    const x = 210 + i * 180, y = 380, sel = menuSel === i;
    if (sel) { SAL = 10 + Math.floor(tempo * 2); traco(oval(x, y - 32, 62, 66, 20), { larg: 3, cor: '#d8334a', treme: 2 }); }
    SAL = 500 + i;
    desenharBicho(ORDEM[i], x, y - (sel ? Math.abs(Math.sin(tempo * 5)) * 10 : 0), 2, 1, { passo: sel ? tempo * 10 : 0 });
    escreve(NOMES[ORDEM[i]], x, y + 40, 22, { cor: sel ? '#d8334a' : '#2b2b2b' });
  }
  if (salvo) {
    const sel = menuSel === 4; SAL = 30;
    traco(retPts(W - 260, 210, 230, 50, 20), { fill: sel ? '#fff6c0' : '#fffdf2', larg: sel ? 3 : 2, cor: sel ? '#d8334a' : '#2b2b2b' });
    escreve(`▶ CONTINUAR (${NOMES[salvo.esp]} nv ${salvo.nivel})`, W - 145, 235, 19, { cor: sel ? '#d8334a' : '#2b2b2b' });
  }
  escreve('← → escolhe · ESPAÇO começa · no jogo: setas andam, ESPAÇO fala', W / 2, 480, 22, { cor: '#3a5a9a' });
  if (Math.floor(tempo * 2) % 2) escreve('aperta ESPAÇO', W / 2, 515, 24, { cor: '#d8334a' });
}

// ---------------- laço ----------------
let antes = performance.now();
function passo(dt) {
  DT = dt; tempo += dt; FERV = Math.floor(tempo * 8);
  if (estado === 'menu') atualizarMenu();
  else if (estado === 'mundo') atualizarMundo();
  else if (estado === 'batalha') atualizarBatalha();
  for (const k in apertou) delete apertou[k];
}
// se der erro, o jogo NÃO trava: mostra o erro num bilhete vermelho e continua
let erroTela = null;
function mostrarErro(err) { console.error(err); erroTela = { txt: String(err && err.message || err).slice(0, 90), onde: String(err && err.stack || '').split('\n')[1] || '', t: 10 }; }
function quadro(agora) {
  try {
    passo(Math.min(1 / 30, (agora - antes) / 1000)); antes = agora;
    ctx.setTransform(ESCALA, 0, 0, ESCALA, 0, 0);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (estado === 'menu') desenharMenu();
    else if (estado === 'mundo') desenharMundo();
    else desenharBatalha();
  } catch (err) { mostrarErro(err); try { ctx.restore(); } catch (e) {} }
  if (erroTela && erroTela.t > 0) {
    erroTela.t -= 1 / 60;
    ctx.setTransform(ESCALA, 0, 0, ESCALA, 0, 0);
    ctx.fillStyle = 'rgba(200,30,40,0.92)'; ctx.fillRect(10, H - 62, W - 20, 52);
    ctx.fillStyle = '#fff'; ctx.font = `16px ${FONTE}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('ERRO (tira foto e manda pro Claude): ' + erroTela.txt, 20, H - 46);
    ctx.fillText(erroTela.onde.trim().slice(0, 110), 20, H - 24);
  }
  requestAnimationFrame(quadro);
}

