// POKÉMON PAPER — começa o jogo (vem por último, depois de todas as páginas)
// ?ganhar=N: põe N moedas no save (uma vez só; o endereço limpa sozinho)
if (q.get('ganhar')) {
  const g = carregar();
  if (g) { g.moedas += +q.get('ganhar'); try { localStorage.setItem(CHAVE, JSON.stringify(g)); } catch (e) {} salvo = g; menuSel = 4; }
  console.log('GANHAR', g ? 'moedas agora: ' + g.moedas : 'sem save');
  history.replaceState(null, '', location.pathname + (q.get('perfil') ? '?perfil=' + q.get('perfil') : ''));
}
// atalhos de teste
if (q.get('ja') && DES[q.get('ja')]) {
  novoJogo(q.get('ja'));
  if (q.get('area') && AREAS[q.get('area')]) { G.area = q.get('area'); entrarMundo(); }
  if (q.get('x')) eu.x = +q.get('x');
  if (q.get('z')) eu.z = +q.get('z');
  if (q.get('itens')) for (const p of q.get('itens').split(',')) { const [id, n] = p.split(':'); dar(id, +(n || 1)); }
  if (q.get('moedas')) G.moedas = +q.get('moedas');
  if (q.get('flags')) for (const f of q.get('flags').split(',')) G.flags[f] = true;
  if (q.get('batalha')) { const t = q.get('batalha').split(','); comecarBatalha({ id: 'teste', desafio: { depois: ['(teste)'] }, chefe: FORCA[t[0]].pagina || false }, t); }
}
// ?sim=N&aperta=K: adianta N quadros apertando ESPAÇO a cada K quadros (teste sem tela)
if (q.get('sim')) {
  const n = +q.get('sim'), k = +(q.get('aperta') || 10);
  for (let i = 0; i < n; i++) { if (q.get('opcao') && bat && bat.fase === 'menu') bat.sel = +q.get('opcao'); if (i % k === 0) apertou.Space = true; if (q.get('direita')) tecla.ArrowRight = true; passo(1 / 60); }
  console.log('SIM', estado, bat ? bat.fase : '-', 'pv', G && G.pv, 'nv', G && G.nivel, 'xp', G && G.xp, 'ini', bat ? bat.ini.map(e => e.esp + ':' + e.hp).join(' ') : '-', 'flags', G && Object.keys(G.flags).join(','));
}
(document.fonts ? document.fonts.load('20px "Patrick Hand"').catch(() => {}) : Promise.resolve()).then(() => requestAnimationFrame(quadro));
window.paper = { get G() { return G; }, get bat() { return bat; }, get estado() { return estado; } };
