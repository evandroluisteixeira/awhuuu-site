// Qual monstro é você? — versão 3 (13/12/2026, Claude): a v2 + som e vibração a cada resposta,
// teclas 1 a 4, revelação com uivo e o painel "a matilha": quanto da matilha deu cada monstro
// (ranking_resultados no Supabase; uma partida por dia por aparelho entra na conta; a prévia não entra). Usa jogo-kit.js.
// Qual monstro é você? — versão 2.
// Novidades: barra de progresso com volta, névoa que engrossa a cada resposta,
// retrato que surge da névoa, resultado como mistura (% dos 3 monstros mais fortes),
// cartão com a mistura e desafio entre amigos (?desafio=<chave>).
// Textos editáveis em jogos.json → monstro.desafio (o Muse ajusta a voz).
(function () {
  "use strict";
  var M = window.MONSTRO, box = document.getElementById('mq'), K = window.AwKit;
  if (!M || !box) return;
  var D = M.desafio || {};
  var TX = {
    convite: D.convite || '{nome} chamou você pra este teste. Responde e vê se vocês são da mesma matilha.',
    botao: D.botao || 'Desafiar um amigo',
    compartilhar: D.compartilhar || 'Deu {nome} no teste do Awhuuu!. Duvido dar o mesmo que eu:',
    iguais: D.iguais || 'Mesmo monstro que quem te chamou. Matilha fechada.',
    diferentes: D.diferentes || 'Quem te chamou deu {outro}. Você deu {nome}. Monstros diferentes, mesma noite.'
  };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var e_ = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var por = function (ch) { return M.resultados.find(function (x) { return x.chave === ch; }); };
  var troca = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); };

  var desafio = null;
  try { var q = new URLSearchParams(location.search).get('desafio'); if (q && por(q)) desafio = q; } catch (e) {}

  var N = M.perguntas.length, i = 0, escolhas = [], ordens = [];
  var nevoa = document.createElement('div'); nevoa.className = 'mq-nevoa'; nevoa.setAttribute('aria-hidden', 'true');
  box.parentNode.insertBefore(nevoa, box);
  box.classList.add('mq2');

  function pontos() {
    var p = {};
    escolhas.slice(0, i).forEach(function (o) { Object.keys(o.pontos || {}).forEach(function (k) { p[k] = (p[k] || 0) + (+o.pontos[k] || 0); }); });
    return p;
  }
  function lider() {
    var p = pontos(), ks = Object.keys(p).sort(function (a, b) { return p[b] - p[a]; });
    return ks[0];
  }
  function ajustaNevoa(fim) {
    var f = fim ? 0 : Math.min(1, i / N);
    nevoa.style.setProperty('--n', f.toFixed(2));
    var l = !fim && i >= 3 ? por(lider()) : null;
    nevoa.style.backgroundImage = l ? 'url("' + l.imagem + '")' : 'none';
  }

  function barra() {
    var s = '';
    for (var k = 0; k < N; k++) s += '<span class="' + (k < i ? 'feito' : k === i ? 'agora' : '') + '"></span>';
    return '<div class="mq-prog" role="progressbar" aria-valuemin="1" aria-valuemax="' + N + '" aria-valuenow="' + (i + 1) + '" aria-label="Pergunta ' + (i + 1) + ' de ' + N + '">' + s + '</div>';
  }

  function inicio() {
    if (!desafio) return pergunta();
    var r = por(desafio);
    box.innerHTML = '<div class="mq-convite"><img src="' + r.imagem + '" alt="" class="mq-sombra"><div><p class="rotulo">Desafio</p><h2>' + e_(troca(TX.convite, { nome: r.nome })) + '</h2><p class="botoes"><button type="button" class="botao" id="mq-bora">Responder</button></p></div></div>';
    document.getElementById('mq-bora').onclick = pergunta;
    document.getElementById('mq-bora').focus();
  }

  function pergunta(dir) {
    var p = M.perguntas[i];
    if (!ordens[i]) ordens[i] = p.opcoes.slice().sort(function () { return Math.random() - .5; });
    var ops = ordens[i];
    box.innerHTML = barra() +
      '<div class="mq-cena ' + (dir === 'volta' ? 'de-tras' : 'de-frente') + '">' +
      '<p class="passo">' + (i + 1) + ' de ' + N + (i > 0 ? ' · <button type="button" class="mq-voltar" id="mq-voltar">voltar</button>' : '') + '</p>' +
      '<h2>' + e_(p.pergunta) + '</h2><div class="opcoes">' +
      ops.map(function (o, k) { return '<button type="button" class="opcao' + (escolhas[i] === o ? ' marcada' : '') + '" data-k="' + k + '">' + e_(o.texto) + '</button>'; }).join('') +
      '</div></div>';
    box.querySelectorAll('.opcao').forEach(function (b) {
      b.onclick = function () {
        if (K) { K.som('toque'); K.vibra(8); }
        escolhas[i] = ops[+b.dataset.k];
        escolhas.length = i + 1;
        b.classList.add('marcada');
        box.querySelectorAll('.opcao').forEach(function (x) { x.disabled = true; });
        setTimeout(function () { i++; ajustaNevoa(); i < N ? pergunta() : decide(); }, reduz ? 0 : 260);
      };
    });
    var v = document.getElementById('mq-voltar');
    if (v) v.onclick = function () { i--; ajustaNevoa(); pergunta('volta'); };
    var f = box.querySelector('.opcao.marcada') || box.querySelector('.opcao'); if (f) f.focus();
  }

  // Mistura = os três monstros mais fortes, em proporção entre eles (somam 100%).
  function mistura() {
    var p = pontos();
    var ks = Object.keys(p).filter(function (k) { return p[k] > 0 && por(k); }).sort(function (a, b) { return p[b] - p[a]; }).slice(0, 3);
    var total = ks.reduce(function (s, k) { return s + p[k]; }, 0);
    var top = ks.map(function (k) { return { chave: k, pct: total ? Math.round(p[k] / total * 100) : 0 }; });
    if (top.length) { var soma = top.reduce(function (s, t) { return s + t.pct; }, 0); top[0].pct += 100 - soma; }
    return { top: top };
  }

  function decide() {
    var p = pontos(), ordem = Object.keys(p).sort(function (a, b) { return p[b] - p[a]; });
    if (ordem.length > 1 && p[ordem[0]] === p[ordem[1]]) return desempate(ordem[0], ordem[1]);
    resultado(ordem[0]);
  }

  function desempate(a, b) {
    var ra = por(a), rb = por(b);
    box.innerHTML = '<div class="mq-desempate"><p class="rotulo">Dois monstros disputam você</p><h2>Quem te chama?</h2><div class="mq-duelo">' +
      [ra, rb].map(function (r) { return '<button type="button" class="opcao mq-lado" data-m="' + r.chave + '"><img src="' + r.imagem + '" alt=""><strong>' + e_(r.nome) + '</strong><span>' + e_(r.frase || '') + '</span></button>'; }).join('') +
      '</div></div>';
    box.querySelectorAll('.mq-lado').forEach(function (bt) { bt.onclick = function () { resultado(bt.dataset.m, true); }; });
  }

  function resultado(chave, desempatou) {
    var r = por(chave) || M.resultados[0];
    var mx = mistura();
    // no desempate, quem foi escolhido vai para o topo da mistura
    if (desempatou && mx.top.length > 1 && mx.top[0].chave !== chave) {
      var ix = mx.top.findIndex(function (t) { return t.chave === chave; });
      if (ix > 0) { var t = mx.top.splice(ix, 1)[0]; mx.top.unshift(t); }
    }
    var linhaCartao = mx.top.map(function (t) { return t.pct + '% ' + por(t.chave).nome.replace(/^(O|A) /, ''); }).join(' · ');
    try { localStorage.setItem('awhuuu-monstro', JSON.stringify({ chave: r.chave, mistura: mx.top, quando: new Date().toISOString().slice(0, 10) })); } catch (e) {}
    ajustaNevoa(true);

    var barras = mx.top.map(function (t, k) {
      var m = por(t.chave);
      return '<li class="' + (k === 0 ? 'mq-principal' : '') + '"><span class="mq-nome">' + e_(m.nome) + '</span><span class="mq-trilho"><span class="mq-enche" style="--p:' + t.pct + '%"></span></span><span class="mq-pct">' + t.pct + '%</span></li>';
    }).join('');

    var comp = '';
    if (desafio) {
      var o = por(desafio);
      comp = '<p class="mq-compara">' + e_(troca(desafio === r.chave ? TX.iguais : TX.diferentes, { nome: r.nome, outro: o.nome })) + '</p>';
    }

    box.innerHTML = '<div class="resultado mq-res' + (reduz ? ' sem-mov' : '') + '">' +
      '<div class="mq-moldura"><img class="mq-retrato" src="' + r.imagem + '" alt="' + e_(r.nome) + '"><span class="mq-fumaca" aria-hidden="true"></span></div>' +
      '<div class="mq-texto"><p class="rotulo">Você é</p><h2 class="grande">' + e_(r.nome) + '</h2>' +
      (r.frase ? '<p class="mq-frase">“' + e_(r.frase) + '”</p>' : '') +
      '<p class="mq-sub">Sua mistura</p><ul class="mq-mistura">' + barras + '</ul>' + comp +
      '<p>' + e_(r.texto) + '</p>' + (r.disco ? '<p class="mq-disco">🎵 ' + e_(r.disco) + '</p>' : '') +
      '<p class="botoes"><button type="button" class="botao" id="mq-comp">Cartão pros Stories</button> <button type="button" class="botao contorno" id="mq-desafia">' + e_(TX.botao) + '</button></p>' +
      '<p class="botoes"><a class="botao contorno" href="/' + r.editoria + '/">' + e_(r.link_texto) + '</a> <button type="button" class="botao contorno" id="mq-de-novo">Jogar de novo</button></p>' +
      '<div id="mq-matilha" class="mq-matilha"></div>' +
      '</div></div>';
    if (K) { K.som('uivo'); K.vibra([40, 60, 40]); matilha(r.chave); }
    if (window.Palhetas) window.Palhetas.resumo(window.Palhetas.partida('qual-monstro', { silencio: true }));

    var urlBase = location.origin + location.pathname;
    var urlDesafio = urlBase + '?desafio=' + encodeURIComponent(r.chave);
    var textoComp = troca(TX.compartilhar, { nome: r.nome });
    document.getElementById('mq-de-novo').onclick = function () { i = 0; escolhas = []; ordens = []; ajustaNevoa(); pergunta(); };
    document.getElementById('mq-comp').onclick = function () {
      cartaoAwhuuu({ img: r.imagem, rotulo: 'QUAL MONSTRO É VOCÊ?', titulo: r.nome, linha: linhaCartao, arquivo: 'awhuuu-monstro.png', texto: textoComp, url: urlDesafio });
    };
    document.getElementById('mq-desafia').onclick = function () {
      var bt = this, t = textoComp + ' ' + urlDesafio;
      if (navigator.share) { navigator.share({ text: textoComp, url: urlDesafio }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { bt.textContent = 'Link copiado'; setTimeout(function () { bt.textContent = TX.botao; }, 2500); }).catch(function () {});
    };
    if (window.jogoFim) jogoFim(document.getElementById('mq-social'), { slug: 'qual-monstro', texto: textoComp, url: urlDesafio, convite: 'Gostou do seu monstro? O cartão pra postar nos Stories você baixa aqui mesmo. E o Bilhete do Lobo chega toda sexta, de graça, no teu e-mail, com o que saiu no site, os shows do fim de semana e os achados da semana.' });
    var h = box.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }

  // ——— a matilha: quanto da matilha deu cada monstro ———
  function matilha(chave) {
    var el = document.getElementById('mq-matilha'); if (!el || !K) return;
    var hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    var ja = K.le('monstro-enviado', '') === hoje;
    var envio = ja ? Promise.resolve() : K.ranking.envia({ jogo: 'qual-monstro', edicao: 'geral', pontos: 0, resultado: chave }).then(function (x) { if (!K.previa) K.guarda('monstro-enviado', hoje); return x; });
    var le = function () { return K.ranking.resultados('qual-monstro', 'geral'); };
    el.innerHTML = '<p class="miudo">Contando a matilha…</p>';
    envio.then(le, le).then(function (rs) {
      rs = (rs || []).filter(function (x) { return por(x.resultado); });
      var tot = rs.reduce(function (s, x) { return s + Number(x.pessoas || 0); }, 0);
      if (!tot) { el.innerHTML = '<p class="miudo">' + (K.previa ? 'Na prévia sua resposta não entra na conta da matilha.' : 'Você é o primeiro da matilha a fazer o teste.') + '</p>'; return; }
      var eu = rs.filter(function (x) { return x.resultado === chave; })[0], pct = eu ? Math.round(Number(eu.pessoas) * 100 / tot) : 0;
      el.innerHTML = '<p class="mq-sub">A matilha</p>' +
        '<p>' + (eu ? (pct < 1 ? 'Menos de 1%' : pct + '%') + ' da matilha também deu ' + e_(por(chave).nome) + '.' : 'Ninguém da matilha tinha dado ' + e_(por(chave).nome) + ' ainda.') + (K.previa ? ' <span class="miudo">(A sua não conta, é prévia.)</span>' : '') + '</p>' +
        '<ul class="mq-mistura">' + rs.slice(0, 6).map(function (x) {
          var p = Math.round(Number(x.pessoas) * 100 / tot);
          return '<li class="' + (x.resultado === chave ? 'mq-principal' : '') + '"><span class="mq-nome">' + e_(por(x.resultado).nome) + '</span><span class="mq-trilho"><span class="mq-enche" style="--p:' + p + '%"></span></span><span class="mq-pct">' + p + '%</span></li>';
        }).join('') + '</ul>';
    }).catch(function () { el.innerHTML = '<p class="miudo">A conta da matilha aparece assim que as primeiras respostas entrarem.</p>'; });
  }

  // teclado: 1 a 4 escolhem
  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || !/^[1-4]$/.test(ev.key)) return;
    var t = ev.target && ev.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA') return;
    var b = box.querySelectorAll('.opcao:not([disabled])')[+ev.key - 1]; if (b) { ev.preventDefault(); b.click(); }
  });

  ajustaNevoa();
  inicio();
})();
