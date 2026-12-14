// Banda do Dia — versão 3 (13/12/2026, Claude): a v2 + sugestões próprias enquanto digita (setas e Enter),
// resposta na hora (erro treme a foto e o campo, acerto uiva com confete), e no fim quanto da matilha
// acertou hoje e o ranking das maiores sequências (Supabase, jogo "banda-do-dia"). Usa jogo-kit.js.
// Banda do Dia — versão 2.
// Mantém a mesma banda do dia, as mesmas pistas e o mesmo placar da versão 1. Novidades:
//  • foto da banda que vai clareando a cada erro (só bandas da lista banda_do_dia.fotos_liberadas,
//    que o Muse mantém em jogos.json; na prévia, todas as bandas mostram a foto);
//  • cada chute errado que é uma banda do cadastro mostra se bate o país, a década e o estilo;
//  • modo difícil (escolhido antes do 1º chute): 4 chances, sem sugestões, sem foto, sem a letra inicial;
//  • as últimas 7 noites em fases da lua, e a sequência vira lua (🌒 → 🌕).
(function () {
  "use strict";
  var todas = window.BANDAS || [], BD = window.BD || {}, K = window.AwKit;
  var sem = function (t) { return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^the /, '').replace(/[^a-z0-9]+/g, ''); };
  var e_ = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ler = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  var grava = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var $ = function (id) { return document.getElementById(id); };

  // ——— a banda do dia (igual à versão 1) ———
  var ok = todas.filter(function (b) { return b.inicio && b.estilos && b.estilos.length && b.pais; }).sort(function (a, b) { return a.slug < b.slug ? -1 : 1; });
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var agora = window.BD_AGORA ? new Date(window.BD_AGORA) : new Date(Date.now() - 3 * 3600e3), hoje = agora.toISOString().slice(0, 10);
  var p = String(BD.inicio).split('-'), dia = Math.max(0, Math.floor((Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate()) - Date.UTC(+p[0], +p[1] - 1, +p[2])) / 864e5));
  var destaque = null;
  (BD.destaques || []).forEach(function (d) { if (d.data === hoje) destaque = { nome: d.nome, slug: '', tipo: 'banda', pais: 'Brasil', cidade: d.cidade, inicio: String(d.inicio), estilos: String(d.estilo || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean), integrantesN: +d.integrantes || 0, cena: true }; });
  var ciclo = Math.floor(dia / ok.length), r = rng(666 + ciclo * 7919), ordem = ok.slice();
  for (var k = ordem.length - 1; k > 0; k--) { var j = Math.floor(r() * (k + 1)); var x = ordem[k]; ordem[k] = ordem[j]; ordem[j] = x; }
  var alvo = destaque || ordem[dia % ordem.length], num = dia + 1, ano = String(alvo.inicio).slice(0, 4);
  if (!alvo) return;
  var pessoa = alvo.tipo === 'artista';
  function pistaFormacao() {
    if (pessoa) return 'Formação atual: carreira em nome próprio';
    var vistos = {}, n = alvo.integrantesN || 0;
    if (!n) (alvo.integrantes || []).forEach(function (m) { if (!m.ate && !vistos[m.nome]) { vistos[m.nome] = 1; n++; } });
    if (n) return 'Formação atual: ' + n + ' integrantes';
    return 'O nome tem ' + alvo.nome.replace(/\s/g, '').length + ' letras';
  }
  var artigoPais = { 'Inglaterra': 'da', 'Suécia': 'da', 'Austrália': 'da', 'França': 'da', 'Nova Zelândia': 'da', 'Alemanha': 'da', 'Estados Unidos': 'dos' };
  var PISTAS = [
    { t: 'Estilo: ' + alvo.estilos.slice(0, 3).join(', '), ic: '🎸' },
    { t: (pessoa ? 'Artista solo' : 'Banda') + ' ' + (artigoPais[alvo.pais] || 'do') + ' ' + alvo.pais, ic: '🌍' },
    { t: alvo.cidade ? 'Cidade: ' + alvo.cidade : 'O nome tem ' + alvo.nome.replace(/\s/g, '').length + ' letras', ic: '📍', facil: true },
    { t: pistaFormacao(), ic: '👥' },
    { t: (pessoa ? 'Nascimento' : 'Formação') + ': ' + ano, ic: '📅' },
    { t: 'Começa com ' + alvo.nome.replace(/^(The|Os|As) /, '').charAt(0).toUpperCase() + (/^(The|Os|As) /.test(alvo.nome) ? ' (sem contar o artigo)' : ''), ic: '🔤', facil: true }
  ];
  if (destaque) {
    var dl = document.querySelector('.jogo-cab .jogo-quando'); if (dl) dl.textContent = 'Sexta da Cena · hoje a banda é da Cena da Grande Florianópolis';
    var dn = document.createElement('option'); dn.value = destaque.nome; $('bd-nomes').appendChild(dn);
  }

  // ——— foto ———
  var liberadas = BD.fotos_liberadas || [];
  var temFoto = !!(alvo.foto && (window.BD_PREVIA || liberadas.indexOf(alvo.slug) >= 0));
  var BLUR = [26, 18, 12, 7, 4, 2];

  // ——— estado do dia ———
  var chave = (window.BD_PREVIA ? 'awhuuu-previa-bd-' : 'awhuuu-bd-') + hoje;
  var PFX = window.BD_PREVIA ? 'awhuuu-previa-bd-' : 'awhuuu-bd-';
  var est = ler(chave) || { chutes: [], fim: false };
  function salva() { grava(chave, est); }
  function max() { return est.dificil ? 4 : 6; }
  function pistas() { return est.dificil ? PISTAS.filter(function (q) { return !q.facil; }) : PISTAS; }
  function acertou(c) { return sem(c) === sem(alvo.nome); }
  function venceu() { return est.chutes.some(acertou); }
  function ontem(d) { var t = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) - 864e5); return t.toISOString().slice(0, 10); }

  // ——— placar, histórico e lua ———
  function placar(fimAgora) {
    var s = ler(PFX + 'placar') || { jogos: 0, vitorias: 0, seq: 0, ult: '' };
    var h = ler(PFX + 'hist') || {};
    if (fimAgora && s.ult !== hoje) {
      var v = venceu();
      s.jogos++;
      if (v) { s.vitorias++; s.seq = (s.ultVit === ontem(hoje) ? s.seq : 0) + 1; s.ultVit = hoje; } else s.seq = 0;
      s.ult = hoje; grava(PFX + 'placar', s);
      h[hoje] = v ? (est.dificil ? 'V' : 'v') : 'd'; grava(PFX + 'hist', h);
    }
    return { s: s, h: h };
  }
  function faseSeq(n) { return n >= 7 ? '🌕' : n >= 5 ? '🌔' : n >= 3 ? '🌓' : n >= 1 ? '🌒' : '🌑'; }
  function noites(h) {
    var dias = [], d = hoje;
    for (var n = 0; n < 7; n++) { dias.unshift(d); d = ontem(d); }
    return dias.map(function (d) {
      var v = h[d], ic = v === 'V' ? '🌕' : v === 'v' ? '🌕' : v === 'd' ? '🌘' : '🌑';
      var rot = v === 'V' ? 'acertou no difícil' : v === 'v' ? 'acertou' : v === 'd' ? 'errou' : (d === hoje ? 'hoje' : 'não jogou');
      return { d: d, ic: ic, rot: rot, dif: v === 'V' };
    });
  }
  function desenhaLua() {
    var P = placar(), s = P.s, ns = noites(P.h);
    if (!s.jogos) { $('bd-placar').innerHTML = ''; return; }
    var txt = 'Você jogou ' + s.jogos + ' vez' + (s.jogos > 1 ? 'es' : '') + ', acertou ' + s.vitorias + '.';
    var selo = s.seq >= 30 ? ' 🏆 30 noites seguidas: você é da matilha raiz.' : s.seq >= 7 ? ' Lua cheia: uma semana uivando todo dia.' : '';
    $('bd-placar').innerHTML = '<div class="bd-lua"><span class="bd-lua-grande" aria-hidden="true">' + faseSeq(s.seq) + '</span><div><strong>' + s.seq + ' noite' + (s.seq === 1 ? '' : 's') + ' seguida' + (s.seq === 1 ? '' : 's') + '</strong>' + e_(selo) + '<br><span class="miudo">' + e_(txt) + '</span></div></div>' +
      '<ol class="bd-noites" aria-label="Suas últimas 7 noites">' + ns.map(function (n) { return '<li title="' + n.d.slice(8, 10) + '/' + n.d.slice(5, 7) + ': ' + n.rot + '"' + (n.dif ? ' class="dif"' : '') + '><span aria-hidden="true">' + n.ic + '</span><small>' + n.d.slice(8, 10) + '</small><span class="sr">' + n.d.slice(8, 10) + '/' + n.d.slice(5, 7) + ': ' + n.rot + '</span></li>'; }).join('') + '</ol>';
  }

  // ——— comparação de um chute errado ———
  function compara(c) {
    if (est.dificil) return '';
    var b = todas.find(function (x) { return sem(x.nome) === sem(c); });
    if (!b || !b.inicio) return '';
    var dA = Math.floor(+String(alvo.inicio).slice(0, 4) / 10) * 10, dB = Math.floor(+String(b.inicio).slice(0, 4) / 10) * 10;
    var est1 = (alvo.estilos || []).map(sem), comum = (b.estilos || []).some(function (x) { return est1.indexOf(sem(x)) >= 0; });
    var tag = function (okk, t) { return '<span class="bd-tag ' + (okk ? 'sim' : 'nao') + '">' + (okk ? '✓ ' : '✗ ') + e_(t) + '</span>'; };
    var dec = dA === dB ? tag(true, 'anos ' + String(dB).slice(2)) : '<span class="bd-tag nao">' + (dB < dA ? 'anos ' + String(dB).slice(2) + ' · é depois ↑' : 'anos ' + String(dB).slice(2) + ' · é antes ↓') + '</span>';
    return '<span class="bd-comp">' + tag(b.pais === alvo.pais, b.pais) + dec + tag(comum, comum ? 'estilo parecido' : 'outro estilo') + '</span>';
  }

  // ——— desenho ———
  function desenha(novo) {
    var M = max(), ps = pistas(), restam = M - est.chutes.length;
    $('bd-num').textContent = 'Banda do Dia nº ' + num + (est.dificil ? ' · difícil' : '') + ' · ' + restam + ' chance' + (restam === 1 ? '' : 's');
    var abertas = est.fim ? ps.length : Math.min(est.chutes.length + 1, ps.length);
    $('bd-pistas').innerHTML = ps.map(function (q, k) {
      var aberta = k < abertas;
      return '<li class="' + (aberta ? 'aberta' : 'fechada') + (aberta && novo && k === abertas - 1 && !est.fim ? ' nova' : '') + '"><span class="bd-ic" aria-hidden="true">' + (aberta ? q.ic : '?') + '</span>' + (aberta ? e_(q.t) : 'Pista ' + (k + 1)) + '</li>';
    }).join('');
    $('bd-chutes').innerHTML = est.chutes.map(function (c) { var a = acertou(c); return '<li class="' + (a ? 'certo' : 'errado') + '"><span>' + e_(c) + '</span>' + (a ? '' : compara(c)) + '</li>'; }).join('');
    // dificuldade: só antes do 1º chute
    var dif = $('bd-dif');
    if (dif) { dif.hidden = est.chutes.length > 0 || est.fim; dif.querySelector('input').checked = !!est.dificil; }
    var inp = $('bd-chute');
    inp.removeAttribute('list'); // as sugestões agora são as do próprio jogo (abaixo)
    // foto
    var f = $('bd-foto');
    if (f) {
      var mostra = temFoto && !est.dificil;
      f.hidden = !mostra;
      if (mostra) {
        var img = f.querySelector('img'), nivel = est.fim ? 0 : BLUR[Math.min(est.chutes.length, BLUR.length - 1)];
        if (!img.getAttribute('src')) img.src = alvo.foto;
        img.style.setProperty('--blur', nivel + 'px');
        img.style.setProperty('--cinza', est.fim ? 0 : 1);
        f.classList.toggle('revelada', !!est.fim);
        f.querySelector('figcaption').innerHTML = est.fim ? (alvo.foto_credito ? e_(String(alvo.foto_credito).replace(/^"|"$/g, '')) : '') + (alvo.foto_fonte ? ' <span class="miudo">Foto: ' + e_(alvo.foto_fonte) + '</span>' : '') : 'A foto clareia a cada erro.';
      }
    }
    if (est.fim) fim(); else desenhaLua();
  }

  function fim() {
    $('bd-form').hidden = true; fechaSug();
    var primeiro = (ler(PFX + 'placar') || {}).ult !== hoje;
    var v = venceu(), P = placar(true), s = P.s;
    if (window.Palhetas) window.Palhetas.resumo(window.Palhetas.partida('banda-do-dia', { silencio: true }));
    desenhaLua();
    var grade = est.chutes.map(function (c) { return acertou(c) ? '🟩' : '🟥'; }).join('') + (v ? '' : '⬛');
    var luas = noites(P.h).map(function (n) { return n.ic; }).join('');
    var linkFim = alvo.cena ? '<a class="botao contorno" href="/cena/grande-florianopolis/">Conhecer a Cena da Grande Florianópolis</a>' : '<a class="botao contorno" href="/bandas/' + alvo.slug + '/">Ver a página da banda</a>';
    $('bd-fim').innerHTML = '<div class="resultado so-texto bd-res"><p class="rotulo">' + (v ? 'Acertou em ' + est.chutes.length + '.' : 'Não foi hoje.') + (est.dificil ? ' No difícil!' : '') + (destaque ? ' Sexta da Cena!' : '') + '</p><h2 class="grande">' + e_(alvo.nome) + '</h2>' +
      '<p class="botoes">' + linkFim + ' <button type="button" class="botao" id="bd-comp">Compartilhar</button></p><p class="miudo">Amanhã tem outra. A resposta comentada da semana sai quinta, no Bilhete do Lobo.</p></div>';
    var t = '🐺 Banda do Dia nº ' + num + (est.dificil ? ' (difícil)' : '') + ': ' + (v ? est.chutes.length : 'X') + '/' + max() + '\n' + grade + '\n' + luas + (s.seq >= 2 ? ' ' + s.seq + ' noites seguidas' : '');
    $('bd-comp').onclick = function () {
      var bt = this, tt = t + '\n' + location.origin + location.pathname;
      if (navigator.share) navigator.share({ text: tt }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(tt).then(function () { bt.textContent = 'Copiado'; });
    };
    if (K) {
      var box = document.createElement('div'); box.className = 'bd-matilha'; box.innerHTML = '<p class="miudo">Contando a matilha…</p>';
      $('bd-fim').appendChild(box);
      var seqBox = document.createElement('div'); $('bd-fim').appendChild(seqBox);
      if (primeiro && est.fresco) { if (v) { K.som('uivo'); K.confete($('bd-fim'), 70); K.vibra([30, 50, 30]); } else { K.som('erro'); } }
      var envio = primeiro ? K.ranking.envia({ jogo: 'banda-do-dia', edicao: hoje, pontos: v ? (max() - est.chutes.length + 1) * 100 + (est.dificil ? 300 : 0) : 0, resultado: v ? String(est.chutes.length) : 'x' }) : Promise.resolve();
      var le = function () { return K.ranking.resultados('banda-do-dia', hoje); };
      envio.then(le, le).then(function (rs) {
        var tot = 0, ac = 0, dist = {};
        (rs || []).forEach(function (x) { var n = Number(x.pessoas || 0); tot += n; if (x.resultado !== 'x') { ac += n; dist[x.resultado] = n; } });
        if (!tot) { box.innerHTML = '<p class="miudo">' + (K.previa ? 'Na prévia seu jogo não entra na conta da matilha.' : 'Você é o primeiro da matilha a jogar hoje.') + '</p>'; return; }
        var pct = Math.round(ac * 100 / tot), moda = Object.keys(dist).sort(function (a, b) { return dist[b] - dist[a]; })[0];
        box.innerHTML = '<p class="rotulo">A matilha hoje</p><p><b>' + pct + '%</b> acertaram' + (moda ? ', a maioria em ' + moda + ' chute' + (moda === '1' ? '' : 's') : '') + '. ' + tot + ' jogaram.' + (K.previa ? ' <span class="miudo">(O seu não conta, é prévia.)</span>' : '') + '</p>' +
          '<ol class="bd-dist">' + ['1', '2', '3', '4', '5', '6', 'x'].map(function (k) {
            var n = k === 'x' ? tot - ac : (dist[k] || 0), p = Math.round(n * 100 / tot), meu = (v ? String(est.chutes.length) : 'x') === k;
            return '<li class="' + (meu ? 'meu' : '') + '"><span>' + (k === 'x' ? '✗' : k) + '</span><i style="width:' + Math.max(2, p) + '%"></i><small>' + p + '%</small></li>';
          }).join('') + '</ol>';
      }).catch(function () { box.innerHTML = '<p class="miudo">A conta da matilha aparece assim que as primeiras partidas entrarem.</p>'; });
      K.painelRanking(seqBox, { jogo: 'banda-do-dia', edicao: 'sequencias', titulo: 'Maiores sequências da matilha', unidade: 'noites', pontos: s.seq, resultado: hoje, enviar: primeiro && v && s.seq > 0 });
    }
    if (window.jogoFim) jogoFim($('bd-social'), { slug: 'banda-do-dia', texto: t.replace(/\n/g, ' '), convite: 'Acertou ou errou, a história completa dessa banda sai comentada no Bilhete do Lobo de quinta — e a prévia da banda de amanhã também. Deixa teu e-mail: o Bilhete é grátis e chega toda quinta.' });
  }

  $('bd-form').onsubmit = function (ev) {
    ev.preventDefault(); var inp = $('bd-chute'), v = inp.value.trim(); if (!v) return;
    if (est.chutes.some(function (c) { return sem(c) === sem(v); })) { inp.value = ''; return; }
    est.chutes.push(v); inp.value = ''; fechaSug();
    if (acertou(v) || est.chutes.length >= max()) est.fim = true;
    salva(); est.fresco = true; desenha(true); est.fresco = false;
    if (!est.fim) {
      var u = $('bd-chutes').lastElementChild; if (u) u.classList.add('treme');
      if (K) {
        K.som('erro'); K.vibra([25, 40, 25]);
        ['bd-foto', 'bd-chute'].forEach(function (id) { var el = $(id); if (el) { el.classList.remove('kit-treme'); void el.offsetWidth; el.classList.add('kit-treme'); } });
      }
      inp.focus();
    }
  };

  // ——— sugestões enquanto digita (substituem a lista do navegador) ———
  var nomes = todas.map(function (b) { return b.nome; }); if (destaque) nomes.push(destaque.nome);
  var sug = document.createElement('ul'); sug.id = 'bd-sug'; sug.className = 'bd-sug'; sug.setAttribute('role', 'listbox'); sug.hidden = true;
  $('bd-form').appendChild(sug);
  var inpS = $('bd-chute'), sel = -1, itens = [];
  inpS.setAttribute('role', 'combobox'); inpS.setAttribute('aria-autocomplete', 'list'); inpS.setAttribute('aria-controls', 'bd-sug'); inpS.setAttribute('aria-expanded', 'false');
  function fechaSug() { sug.hidden = true; sug.innerHTML = ''; itens = []; sel = -1; inpS.setAttribute('aria-expanded', 'false'); }
  function mostraSug() {
    var q = sem(inpS.value);
    if (est.dificil || q.length < 1) return fechaSug();
    var ja = est.chutes.map(sem);
    var a = [], b = [];
    nomes.forEach(function (n) { var t = sem(n); if (ja.indexOf(t) >= 0) return; if (t.indexOf(q) === 0) a.push(n); else if (t.indexOf(q) > 0) b.push(n); });
    itens = a.sort().concat(b.sort()).slice(0, 6); sel = -1;
    if (!itens.length) return fechaSug();
    sug.innerHTML = itens.map(function (n, k) { return '<li role="option" id="bd-sug-' + k + '" data-k="' + k + '">' + e_(n) + '</li>'; }).join('');
    sug.hidden = false; inpS.setAttribute('aria-expanded', 'true');
  }
  function marca() {
    Array.prototype.forEach.call(sug.children, function (li, k) { li.classList.toggle('sel', k === sel); li.setAttribute('aria-selected', k === sel ? 'true' : 'false'); });
    if (sel >= 0) inpS.setAttribute('aria-activedescendant', 'bd-sug-' + sel); else inpS.removeAttribute('aria-activedescendant');
  }
  function usa(k) { inpS.value = itens[k]; fechaSug(); if (K) K.som('toque'); $('bd-form').requestSubmit ? $('bd-form').requestSubmit() : $('bd-form').onsubmit({ preventDefault: function () {} }); }
  inpS.addEventListener('input', mostraSug);
  inpS.addEventListener('keydown', function (ev) {
    if (sug.hidden) return;
    if (ev.key === 'ArrowDown') { ev.preventDefault(); sel = (sel + 1) % itens.length; marca(); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); sel = (sel - 1 + itens.length) % itens.length; marca(); }
    else if (ev.key === 'Enter' && sel >= 0) { ev.preventDefault(); usa(sel); }
    else if (ev.key === 'Escape') fechaSug();
  });
  sug.addEventListener('mousedown', function (ev) { var li = ev.target.closest('li'); if (li) { ev.preventDefault(); usa(+li.dataset.k); } });
  inpS.addEventListener('blur', function () { setTimeout(fechaSug, 150); });
  var dif = $('bd-dif');
  if (dif) dif.querySelector('input').onchange = function () { if (est.chutes.length) return; est.dificil = this.checked; salva(); desenha(); };
  desenha();
})();
