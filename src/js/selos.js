// Selos de conquista dos jogos do Awhuuu!.
// Tudo no aparelho: lê o que cada jogo já guarda no localStorage; nada vai para servidor.
// • Em /jogos/ (div#selos-estante): desenha a estante com os selos ganhos e os que faltam.
// • Em qualquer página de jogo: confere a cada 2 s e mostra um aviso quando sai um selo novo.
// Nomes, textos e metas ficam na lista SELOS abaixo (pode editar à vontade; jogos.json → selos
// sobrescreve nome/texto por id, se existir).
(function () {
  "use strict";
  if (window.__awhuuuSelos) return; window.__awhuuuSelos = true;
  var LS; try { LS = window.localStorage; LS.getItem('x'); } catch (e) { return; }
  var J = function (k) { try { return JSON.parse(LS.getItem(k)); } catch (e) { return null; } };
  var chaves = function (pref) { var r = []; for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && k.indexOf(pref) === 0) r.push(k); } return r; };
  var provas = function () { return chaves('awhuuu-prova-').filter(function (k) { return /^awhuuu-prova-\d{4}-\d{2}-\d{2}$/.test(k); }); };
  var votos = function () { return chaves('awhuuu-copa-').filter(function (k) { return k.indexOf('awhuuu-copa-palpite-') !== 0; }).reduce(function (n, k) { var v = J(k); return n + (v ? Object.keys(v).length : 0); }, 0); };

  var SELOS = [
    { id: 'primeiro-uivo', jogo: 'todos', ic: '🐺', nome: 'Primeiro uivo', texto: 'Jogou um jogo do Awhuuu! até o fim.', ok: function () { return !!(LS.getItem('awhuuu-bd-placar') || provas().length || LS.getItem('awhuuu-monstro') || +LS.getItem('awhuuu-e6-recorde') > 0 || votos() || LS.getItem('awhuuu-show-recorde') !== null || LS.getItem('awhuuu-detetive-resolvidos')); } },
    { id: 'lua-cheia', jogo: 'banda-do-dia', ic: '🌕', nome: 'Lua cheia', texto: '7 noites seguidas acertando a Banda do Dia.', ok: function () { var s = J('awhuuu-bd-placar'); return !!s && s.seq >= 7; } },
    { id: 'matilha-raiz', jogo: 'banda-do-dia', ic: '🏆', nome: 'Matilha raiz', texto: '30 noites seguidas acertando a Banda do Dia.', ok: function () { var s = J('awhuuu-bd-placar'); return !!s && s.seq >= 30; } },
    { id: 'uivo-no-escuro', jogo: 'banda-do-dia', ic: '🕯️', nome: 'Uivo no escuro', texto: 'Acertou a Banda do Dia no modo difícil.', ok: function () { var h = J('awhuuu-bd-hist') || {}; return Object.keys(h).some(function (d) { return h[d] === 'V'; }); } },
    { id: 'lobo-alfa', jogo: 'prova-do-lobo', ic: '📜', nome: 'Lobo alfa', texto: 'Gabaritou uma Prova do Lobo.', ok: function () { return provas().some(function (k) { var v = String(LS.getItem(k) || '').split('/'); return v.length === 2 && v[0] === v[1] && +v[1] > 0; }); } },
    { id: 'leitor-voraz', jogo: 'prova-do-lobo', ic: '📚', nome: 'Leitor voraz', texto: 'Fez 4 Provas do Lobo diferentes.', ok: function () { return provas().length >= 4; } },
    { id: 'rapidez-de-lobo', jogo: 'prova-do-lobo', ic: '⚡', nome: 'Rapidez de lobo', texto: '1.200 pontos numa Prova do Lobo.', ok: function () { return +(LS.getItem('awhuuu-prova-recorde') || 0) >= 1200; } },
    { id: 'conhece-teu-monstro', jogo: 'qual-monstro', ic: '🦇', nome: 'Conhece teu monstro', texto: 'Descobriu qual monstro você é.', ok: function () { return !!LS.getItem('awhuuu-monstro'); } },
    { id: 'eleitor', jogo: 'copa-do-rock', ic: '🗳️', nome: 'Eleitor da Copa', texto: 'Votou em 8 confrontos da Copa do Rock.', ok: function () { return votos() >= 8; } },
    { id: 'profeta', jogo: 'copa-do-rock', ic: '🔮', nome: 'Profeta', texto: 'Cravou um campeão na Copa do Rock.', ok: function () { return chaves('awhuuu-copa-palpite-').length > 0; } },
    { id: 'pe-na-estrada', jogo: 'estrada-666', ic: '🏍️', nome: 'Pé na estrada', texto: '500 pontos na Estrada 666.', ok: function () { return +(LS.getItem('awhuuu-e6-recorde') || 0) >= 500; } },
    { id: 'lenda-da-666', jogo: 'estrada-666', ic: '🔥', nome: 'Lenda da 666', texto: '2.000 pontos na Estrada 666.', ok: function () { return +(LS.getItem('awhuuu-e6-recorde') || 0) >= 2000; } },
    // Detetive Musical: um selo por caso, com nome e texto do próprio caso (window.SELOS_DETETIVE vem de detetive_casos.json).
  ].concat((window.SELOS_DETETIVE || []).map(function (c) {
    return { id: c.id, jogo: 'detetive-musical', ic: '🔎', nome: c.nome, texto: c.texto, ok: function () { return (J('awhuuu-detetive-selos') || []).indexOf(c.id) >= 0; } };
  })).concat([
    { id: 'matilha-completa', jogo: 'todos', ic: '🎖️', nome: 'Matilha completa', texto: 'Ganhou selo em 4 jogos diferentes.', ok: function (ganhos) { var j = {}; ganhos.forEach(function (s) { if (s.jogo !== 'todos') j[s.jogo] = 1; }); return Object.keys(j).length >= 4; } }
  ]);
  var textos = window.SELOS_TEXTOS || {};
  SELOS.forEach(function (s) { var t = textos[s.id]; if (t) { if (t.nome) s.nome = t.nome; if (t.texto) s.texto = t.texto; } });

  function ganhos() {
    var g = [];
    SELOS.forEach(function (s) { try { if (s.id !== 'matilha-completa' && s.ok()) g.push(s); } catch (e) {} });
    var mc = SELOS[SELOS.length - 1]; if (mc.ok(g)) g.push(mc);
    return g;
  }
  var e_ = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function vistos() { return J('awhuuu-selos') || {}; }
  function marca(g) { var v = vistos(), d = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10), mudou = []; g.forEach(function (s) { if (!v[s.id]) { v[s.id] = d; mudou.push(s); } }); if (mudou.length) try { LS.setItem('awhuuu-selos', JSON.stringify(v)); } catch (e) {} return mudou; }

  // ——— estante em /jogos/ ———
  function estante(el) {
    var g = ganhos(), ids = {}; g.forEach(function (s) { ids[s.id] = 1; });
    var novos = marca(g), nov = {}; novos.forEach(function (s) { nov[s.id] = 1; });
    var v = vistos();
    el.innerHTML = '<div class="selos-topo"><h2 class="sub-pag">Sua estante de selos</h2><p class="selos-conta"><strong>' + g.length + '</strong> de ' + SELOS.length + '</p></div>' +
      '<p class="miudo">Os selos ficam neste aparelho: nada de cadastro. Trocou de celular ou limpou o navegador, a estante recomeça.</p>' +
      '<ul class="selos-grade">' + SELOS.map(function (s) {
        var tem = !!ids[s.id];
        return '<li class="selo' + (tem ? ' ganho' : '') + (nov[s.id] ? ' novo' : '') + '"><span class="selo-patch" aria-hidden="true"><span class="selo-ic">' + (tem ? s.ic : '?') + '</span></span><strong>' + e_(s.nome) + '</strong><span class="selo-txt">' + e_(s.texto) + '</span>' + (tem && v[s.id] ? '<span class="selo-data">' + v[s.id].slice(8, 10) + '/' + v[s.id].slice(5, 7) + '</span>' : '') + '</li>';
      }).join('') + '</ul>' +
      (g.length && window.cartaoAwhuuu ? '<p class="botoes"><button type="button" class="botao contorno" id="selos-comp">Cartão da minha estante</button></p>' : '');
    var b = document.getElementById('selos-comp');
    if (b) b.onclick = function () {
      cartaoAwhuuu({ img: '/img/personagens/matilha-sofa.webp', rotulo: 'ESTANTE DE SELOS', titulo: g.length + (g.length === 1 ? ' SELO' : ' SELOS'), linha: g.map(function (s) { return s.ic; }).join(' ') + ' · ' + g.length + ' de ' + SELOS.length + ' nos jogos do Awhuuu!', arquivo: 'awhuuu-selos.png', texto: 'Já tenho ' + g.length + ' selos nos jogos do Awhuuu!. E você?', url: location.origin + '/jogos/' });
    };
  }

  // ——— aviso de selo novo nas páginas de jogo ———
  function aviso(s) {
    var t = document.createElement('a');
    t.className = 'selo-aviso'; t.href = '/jogos/#selos'; t.setAttribute('role', 'status');
    t.innerHTML = '<span class="selo-patch pequeno" aria-hidden="true"><span class="selo-ic">' + s.ic + '</span></span><span><small>Selo novo</small><strong>' + e_(s.nome) + '</strong></span>';
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('sai'); }, 5200);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 6000);
  }
  function vigia() {
    // na primeira passada só registra o que já existia, sem aviso (quem já jogava não leva 10 avisos de uma vez)
    var primeira = !LS.getItem('awhuuu-selos');
    var fila = [];
    function confere() {
      var novos = marca(ganhos());
      if (primeira) { primeira = false; return; }
      novos.forEach(function (s) { fila.push(s); });
    }
    function mostra() { if (fila.length && !document.querySelector('.selo-aviso')) aviso(fila.shift()); }
    confere();
    setInterval(function () { confere(); mostra(); }, 2000);
  }

  function inicia() {
    var el = document.getElementById('selos-estante');
    if (el) estante(el); else vigia();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
  window.awhuuuSelos = { lista: SELOS, ganhos: ganhos };
})();
