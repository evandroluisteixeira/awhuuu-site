// Destraves das Palhetas (Claude, 14/12/2026). Desenho: muse/entregas/2026-12-13-sistema-moedas-jukebox.md, seção 3.
// Lê window.AW_DESTRAVES (src/_data/destraves.json) e preenche:
//   <div data-vitrine></div>                    -> vitrine completa, por tipo (quadrinho, fichas, arte)
//   <div data-vitrine="arte-casa"></div>        -> só um tipo
//   <div data-destrave="ficha-completa:lobo"></div> -> um botão avulso (por exemplo dentro da ficha do Lobo)
//   <div data-destrave-conteudo="ficha-completa:lobo" hidden>…</div> -> bloco que só aparece para quem destravou
// Gastar pede confirmação em dois toques. Comprado é para sempre (Palhetas.tem). Fase 1: tudo no aparelho; o conteúdo
// não é secreto de verdade (quem abrir o código acha o endereço), como já diz o desenho das moedas.
(function () {
  "use strict";
  var P = window.Palhetas, D = window.AW_DESTRAVES;
  if (!P || !D || !D.tipos) return;
  var e_ = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ORDEM = ["quadrinho-cap", "ficha-completa", "arte-casa"];

  // Na prévia, ?demo=1 põe itens de teste rotulados como tal, para ver o fluxo sem conteúdo real.
  if (P.previa && /[?&]demo=1/.test(location.search)) {
    ORDEM.forEach(function (t) {
      if (!D.tipos[t].itens.length) D.tipos[t].itens = [1, 2].map(function (n) {
        return { id: "teste-" + n, titulo: "Item de teste " + n, resumo: "Marcador da prévia: o conteúdo real vem do Muse.", conteudo: t === "arte-casa" ? "/img/og-awhuuu.jpg" : "#", arquivo: t === "arte-casa" ? "awhuuu-teste.jpg" : "", teste: true };
      });
    });
  }

  function acha(tipo, id) { var T = D.tipos[tipo]; if (!T) return null; return T.itens.filter(function (i) { return i.id === id; })[0] || null; }
  function abrir(tipo, it) {
    var T = D.tipos[tipo];
    if (!it.conteudo) return '<span class="dtv-sua">Seu</span>';
    return '<a class="botao" href="' + e_(it.conteudo) + '"' + (tipo === "arte-casa" ? ' download="' + e_(it.arquivo || "") + '"' : "") + ">" + e_(T.acao) + "</a>";
  }
  function botao(tipo, it) {
    var preco = P.preco(tipo);
    if (P.tem(tipo, it.id)) return '<p class="dtv-acao"><span class="dtv-sua">Seu para sempre</span> ' + abrir(tipo, it) + "</p>";
    if (!P.pode(tipo)) return '<p class="dtv-acao"><button type="button" class="botao" disabled>Destravar por ' + preco + '</button></p><p class="miudo">Faltam ' + (preco - P.saldo()) + " palhetas. Jogando você junta.</p>";
    return '<p class="dtv-acao"><button type="button" class="botao" data-dtv="pede">Destravar por ' + preco + "</button></p>";
  }
  function cartao(tipo, it) {
    return '<li class="dtv-item' + (P.tem(tipo, it.id) ? " sua" : "") + '" data-tipo="' + e_(tipo) + '" data-id="' + e_(it.id) + '">' +
      (it.capa ? '<img class="dtv-capa" src="' + e_(it.capa) + '" alt="" loading="lazy">' : '<span class="dtv-capa dtv-capa-vazia" aria-hidden="true"></span>') +
      '<div class="dtv-texto"><p class="dtv-tit">' + e_(it.titulo) + (it.teste ? ' <small>(teste)</small>' : "") + "</p>" + (it.resumo ? '<p class="miudo">' + e_(it.resumo) + "</p>" : "") +
      '<div class="dtv-zona">' + botao(tipo, it) + "</div></div></li>";
  }
  function vitrine(el) {
    var so = el.getAttribute("data-vitrine"), tipos = so ? [so] : ORDEM;
    el.classList.add("dtv-vitrine");
    el.innerHTML = tipos.filter(function (t) { return D.tipos[t]; }).map(function (t) {
      var T = D.tipos[t];
      return '<section class="dtv-tipo"><h3 class="dtv-nome">' + e_(T.nome) + ' <span class="miudo">' + P.preco(t) + " palhetas cada, para sempre</span></h3>" +
        (T.itens.length ? '<ul class="dtv-lista">' + T.itens.map(function (it) { return cartao(t, it); }).join("") + "</ul>" : '<p class="miudo dtv-vazio">Em breve. ' + e_(T.vazio) + "</p>") + "</section>";
    }).join("");
  }
  function avulso(el) {
    var k = el.getAttribute("data-destrave").split(":"), it = acha(k[0], k[1]);
    if (!it) { el.innerHTML = ""; return; }
    el.classList.add("dtv-avulso"); el.setAttribute("data-tipo", k[0]); el.setAttribute("data-id", k[1]);
    el.innerHTML = '<div class="dtv-zona">' + botao(k[0], it) + "</div>";
  }
  function conteudos() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-destrave-conteudo]"), function (el) {
      var k = el.getAttribute("data-destrave-conteudo").split(":"); el.hidden = !P.tem(k[0], k[1]);
    });
  }
  function tudo() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-vitrine]"), vitrine);
    Array.prototype.forEach.call(document.querySelectorAll("[data-destrave]"), avulso);
    conteudos();
  }

  // dois toques: "Destravar por 30" -> "Gastar 30 palhetas?" [Sim, destravar] [Agora não]
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-dtv]"); if (!b) return;
    var caixa = b.closest("[data-tipo]"), zona = b.closest(".dtv-zona"), tipo = caixa.getAttribute("data-tipo"), id = caixa.getAttribute("data-id"), it = acha(tipo, id);
    if (!it) return;
    var a = b.getAttribute("data-dtv");
    if (a === "pede") {
      zona.innerHTML = '<p class="dtv-confirma">Gastar ' + P.preco(tipo) + " palhetas em <b>" + e_(it.titulo) + '</b>? Fica seu para sempre neste aparelho.</p>' +
        '<p class="dtv-acao"><button type="button" class="botao" data-dtv="sim">Sim, destravar</button> <button type="button" class="botao contorno" data-dtv="nao">Agora não</button></p>';
      zona.querySelector('[data-dtv="sim"]').focus();
    } else if (a === "nao") { zona.innerHTML = botao(tipo, it); }
    else if (a === "sim") {
      if (P.gasta(tipo, id, "Destravou: " + it.titulo)) { if (window.AwKit) AwKit.som("vitoria"); }
      tudo();
      var novo = document.querySelector('[data-tipo="' + tipo + '"][data-id="' + id + '"] a.botao'); if (novo) novo.focus();
    }
  });
  P.ouve(function () { /* saldo mudou em outra aba ou por ganho: refaz os botões que dependem do saldo */
    Array.prototype.forEach.call(document.querySelectorAll(".dtv-zona"), function (z) { if (!z.querySelector(".dtv-confirma")) { var c = z.closest("[data-tipo]"), it = acha(c.getAttribute("data-tipo"), c.getAttribute("data-id")); if (it) z.innerHTML = botao(c.getAttribute("data-tipo"), it); } });
    conteudos();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tudo); else tudo();
  window.Destraves = { refaz: tudo };
})();
