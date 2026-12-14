// Prova do Lobo — versão 3 (13/12/2026, Claude): a v2 + resposta na hora (som, vibração,
// botão que pulsa ou treme), teclas 1 a 4 e Enter, e ranking de cada prova no Supabase
// (só a primeira tentativa entra; prova de arquivo e prévia não entram). Usa jogo-kit.js.
// Prova do Lobo — versão 2.
// Novidades: pontos por acerto + bônus de rapidez (relógio de 20 s por pergunta, desligável),
// sequência de acertos multiplica (x1,5 a partir de 2 seguidas, x2 a partir de 3),
// capa da matéria na explicação, placar animado, cartão com os pontos.
// O placar da temporada continua contando acertos (compatível com a versão 1);
// os pontos ficam guardados à parte (awhuuu-prova-pontos-<data>).
(function () {
  "use strict";
  var box = document.getElementById('pq'), K = window.AwKit;
  if (!box || !window.PROVAS) return;
  // na prévia, tudo grava com outro prefixo para não ocupar a 'primeira tentativa' de verdade
  var PFX = window.PROVA_PREVIA ? 'awhuuu-previa-prova' : 'awhuuu-prova';
  var SEG = 20, BASE = 100, BONUS = 100;
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  var liberadas = window.PROVAS.filter(function (p) { return p.data <= hoje; }).sort(function (a, b) { return b.data < a.data ? -1 : 1; });
  var quer = new URLSearchParams(location.search).get('p');
  var P = liberadas.find(function (p) { return p.data === quer; }) || liberadas[0];
  if (!P) return;
  var arquivo = !!(quer && P !== liberadas[0]);
  var e_ = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ler = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var grava = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  var semRelogio = ler('awhuuu-prova-sem-relogio') === '1';
  var i, certas, pontos, seq, melhorSeq, t0, tick, respondida;

  document.querySelectorAll('[data-placar]').forEach(function (el) {
    var v = ler(PFX + '-' + el.dataset.placar), pt = ler(PFX + '-pontos-' + el.dataset.placar);
    if (v) el.textContent = '· você fez ' + v + (pt ? ' (' + pt + ' pts)' : '');
  });
  function temporada() { try { return JSON.parse(ler(PFX + '-temporada')) || {}; } catch (e) { return {}; } }
  function selo(c, n) { return c === n ? '🏆 Lobo Alfa' : (c >= n - 2 ? '🐺 Uivo Forte' : '🌙 Filhote'); }
  function mult(s) { return s >= 3 ? 2 : s >= 2 ? 1.5 : 1; }

  function placar() {
    return '<div class="pq-placar"><span class="pq-pts" id="pq-pts">' + pontos + '</span><span class="pq-pts-rot">pontos</span>' +
      '<span class="pq-seq' + (seq >= 2 ? ' quente' : '') + '" id="pq-seq">' + (seq >= 2 ? '🔥 ' + seq + ' seguidas · x' + String(mult(seq)).replace('.', ',') : 'sequência: ' + seq) + '</span></div>';
  }

  function comeca() { i = 0; certas = 0; pontos = 0; seq = 0; melhorSeq = 0; pergunta(); }

  function pergunta() {
    respondida = false;
    var p = P.perguntas[i], ordem = p.opcoes.map(function (o, k) { return k; }).sort(function () { return Math.random() - .5; });
    box.innerHTML = (arquivo ? '<p class="rotulo">Prova de arquivo · fora do ranking</p>' : '') +
      '<div class="pq-topo"><p class="passo">' + (i + 1) + ' de ' + P.perguntas.length + '</p>' + placar() + '</div>' +
      (semRelogio ? '' : '<div class="pq-relogio" aria-hidden="true"><span id="pq-tempo"></span></div>') +
      '<div class="pq-cena"><h2>' + e_(p.pergunta) + '</h2><div class="opcoes">' +
      ordem.map(function (k) { return '<button type="button" class="opcao" data-k="' + k + '">' + e_(p.opcoes[k]) + '</button>'; }).join('') +
      '</div><div class="explica" aria-live="polite"></div></div>' +
      '<p class="pq-ajuste"><label><input type="checkbox" id="pq-semrel"' + (semRelogio ? ' checked' : '') + '> Jogar sem relógio (sem bônus de rapidez)</label></p>';
    document.getElementById('pq-semrel').onchange = function () {
      semRelogio = this.checked; grava('awhuuu-prova-sem-relogio', semRelogio ? '1' : '0');
      if (!respondida) { para(); pergunta(); }
    };
    box.querySelectorAll('.opcao').forEach(function (b) { b.onclick = function () { responde(b); }; });
    box.querySelector('.opcao').focus();
    t0 = Date.now(); para();
    if (!semRelogio) { anda(); tick = setInterval(anda, 100); }
  }
  function para() { if (tick) { clearInterval(tick); tick = null; } }
  function resta() { return Math.max(0, 1 - (Date.now() - t0) / (SEG * 1000)); }
  function anda() {
    var el = document.getElementById('pq-tempo'); if (!el) return para();
    var r = resta(); el.style.width = (r * 100).toFixed(1) + '%';
    el.className = r < .25 ? 'fim' : r < .5 ? 'meio' : '';
    if (r <= 0) para();
  }

  function sobe(de, ate) {
    var el = document.getElementById('pq-pts'); if (!el) return;
    if (reduz || de === ate) { el.textContent = ate; return; }
    var t = Date.now(), d = 600;
    (function passo() { var f = Math.min(1, (Date.now() - t) / d); el.textContent = Math.round(de + (ate - de) * f); if (f < 1) requestAnimationFrame(passo); })();
  }

  function responde(b) {
    if (respondida) return; respondida = true;
    var p = P.perguntas[i], ok = +b.dataset.k === +p.certa, r = semRelogio ? 0 : resta();
    para();
    var ganho = 0, antes = pontos, detalhe = '';
    if (ok) {
      certas++; seq++; melhorSeq = Math.max(melhorSeq, seq);
      var bonus = Math.round(BONUS * r), m = mult(seq);
      ganho = Math.round((BASE + bonus) * m); pontos += ganho;
      detalhe = '+' + BASE + (bonus ? ' +' + bonus + ' de rapidez' : '') + (m > 1 ? ' · x' + String(m).replace('.', ',') : '') + ' = <b>+' + ganho + '</b>';
    } else { seq = 0; }
    box.querySelectorAll('.opcao').forEach(function (x) { x.disabled = true; if (+x.dataset.k === +p.certa) x.classList.add('certa'); });
    if (!ok) b.classList.add('errada');
    if (K) {
      if (ok) { K.som(seq >= 3 ? 'fase' : 'acerto'); K.vibra(15); b.classList.add('kit-pulso'); }
      else { K.som('erro'); K.vibra([30, 40, 30]); b.classList.add('kit-treme'); }
    }
    var topo = box.querySelector('.pq-placar'); if (topo) topo.outerHTML = placar();
    var ptsEl = document.getElementById('pq-pts'); if (ptsEl) ptsEl.textContent = antes;
    sobe(antes, pontos);
    if (ok && !reduz) { var g = document.createElement('span'); g.className = 'pq-ganho'; g.textContent = '+' + ganho; b.appendChild(g); }
    var mt = (window.MATS || {})[p.materia];
    var foto = mt && mt.capa ? '<a class="pq-materia" href="' + mt.url + '"><img src="' + mt.capa + '" alt="" loading="lazy"><span><small>A resposta está em</small>' + e_(mt.titulo) + '</span></a>' : (mt ? ' <a href="' + mt.url + '">Ler a matéria →</a>' : '');
    box.querySelector('.explica').innerHTML = '<p><strong>' + (ok ? 'Acertou.' : 'Não foi dessa vez.') + '</strong> ' + e_(p.explicacao) + '</p>' +
      (ok ? '<p class="pq-conta">' + detalhe + '</p>' : '') + foto +
      '<p><button type="button" class="botao" id="pq-seg">' + (i + 1 < P.perguntas.length ? 'Próxima' : 'Ver resultado') + '</button></p>';
    document.getElementById('pq-seg').onclick = function () { i++; i < P.perguntas.length ? pergunta() : fim(); };
    document.getElementById('pq-seg').focus();
  }

  function fim() {
    para();
    var n = P.perguntas.length, frase = certas === n ? 'Lobo alfa. Leu tudo.' : certas >= n - 2 ? 'Uivo forte. Quase lá.' : 'Filhote. Bora ler as matérias.';
    var primeira = !ler(PFX + '-' + P.data);
    if (primeira) { grava(PFX + '-' + P.data, certas + '/' + n); grava(PFX + '-pontos-' + P.data, String(pontos)); }
    if (window.Palhetas) window.Palhetas.resumo(window.Palhetas.partida('prova-do-lobo', { silencio: true }));
    var recordeK = PFX + '-recorde', rec = +(ler(recordeK) || 0), novoRec = pontos > rec;
    if (novoRec) grava(recordeK, String(pontos));
    var temp = temporada();
    if (primeira && !arquivo) { temp[P.data] = certas; grava(PFX + '-temporada', JSON.stringify(temp)); }
    var soma = 0, feitas = 0; Object.keys(temp).forEach(function (k) { soma += +temp[k] || 0; feitas++; });
    var linhaTemp = feitas ? '<p class="miudo">Na temporada: ' + soma + ' acertos em ' + feitas + ' prova' + (feitas > 1 ? 's' : '') + '.</p>' : '';
    var treino = (!primeira || arquivo) ? '<p class="miudo">Tentativa de treino: o placar da temporada guarda a sua primeira tentativa.</p>' : '';
    box.innerHTML = '<div class="resultado so-texto pq-fim"><p class="rotulo">' + e_(P.titulo) + (arquivo ? ' · arquivo' : '') + '</p>' +
      '<h2 class="grande"><span id="pq-pts">0</span> pontos</h2>' +
      '<p class="pq-resumo">' + certas + ' de ' + n + ' certas · melhor sequência: ' + melhorSeq + (semRelogio ? ' · sem relógio' : '') + '</p>' +
      (novoRec && rec > 0 ? '<p class="pq-recorde">Recorde seu! O anterior era ' + rec + '.</p>' : '') +
      '<p>' + frase + '</p><p><span class="prova-selo">' + selo(certas, n) + '</span></p>' + linhaTemp + treino +
      '<p class="botoes"><button type="button" class="botao" id="pq-comp">Cartão pros Stories</button> <button type="button" class="botao contorno" id="pq-de-novo">Fazer de novo</button></p>' +
      '<div id="pq-ranking"></div></div>';
    sobe(0, pontos);
    if (K) {
      K.som(certas === n ? 'uivo' : certas >= n - 2 ? 'vitoria' : 'fase');
      if (certas === n || (novoRec && rec > 0)) K.confete(box, 70);
      K.painelRanking(document.getElementById('pq-ranking'), { jogo: 'prova-do-lobo', edicao: 'prova-' + P.data, titulo: 'Ranking desta prova', unidade: 'pts', pontos: pontos, resultado: certas + '/' + n, enviar: primeira && !arquivo });
    }
    var txt = 'Fiz ' + pontos + ' pontos (' + certas + ' de ' + n + ') na Prova do Lobo do Awhuuu!. Encara?';
    document.getElementById('pq-de-novo').onclick = comeca;
    document.getElementById('pq-comp').onclick = function () {
      cartaoAwhuuu({ img: '/img/capas/hora-do-lobo.webp', rotulo: 'PROVA DO LOBO · ' + certas + ' DE ' + n, titulo: pontos + ' PONTOS', linha: frase + ' ' + selo(certas, n) + (melhorSeq >= 3 ? ' · ' + melhorSeq + ' seguidas' : ''), arquivo: 'awhuuu-prova.png', texto: txt, url: location.origin + location.pathname });
    };
    if (window.jogoFim) jogoFim(document.getElementById('pq-social'), { slug: 'prova-do-lobo', texto: txt, convite: 'O gabarito comentado completo — e a sua entrada no placar da temporada — chegam no Bilhete do Lobo de quinta. Deixa teu e-mail: é grátis, e a próxima prova cai sobre as matérias da semana.' });
  }

  // teclado: 1 a 4 respondem, Enter segue
  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var t = ev.target && ev.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA') return;
    if (!respondida && /^[1-4]$/.test(ev.key)) { var bs = box.querySelectorAll('.opcao'), b = bs[+ev.key - 1]; if (b) { ev.preventDefault(); responde(b); } }
    else if (respondida && ev.key === 'Enter') { var sg = document.getElementById('pq-seg'); if (sg && document.activeElement !== sg) { ev.preventDefault(); sg.click(); } }
  });

  comeca();
})();
