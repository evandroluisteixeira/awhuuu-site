// Jukebox do Awhuuu! (Claude, 14/12/2026). Desenho: muse/entregas/2026-12-13-sistema-moedas-jukebox.md (seção 4).
// Catálogo em src/_data/jukebox.json (window.JUKEBOX). Usa palhetas.js.
// Regras: faixa do dia (1 comum por dia, em rodízio) toca grátis o dia todo; comum fora do dia = 3 palhetas por play;
// rara não toca por play, só destravando por 60 (fica sua). Pausar e voltar não cobra; tocar de novo depois que acabou cobra;
// trocar de faixa no meio não devolve (é jukebox de bar). Faixa sem áudio aparece como "em breve".
(function () {
  "use strict";
  var J = window.JUKEBOX, P = window.Palhetas, raiz = document.getElementById("jb");
  if (!J || !P || !raiz) return;
  var SYN = 29.530588853, LUA_NOVA = Date.UTC(2000, 0, 6, 18, 14);
  function idadeLua(t) { var d = ((t - LUA_NOVA) / 864e5) % SYN; return d < 0 ? d + SYN : d; }
  function luaCheia(t) { var a = idadeLua(t || Date.now()); return a >= 13.8 && a <= 15.8; }
  function diaN() { return Math.floor((Date.now() - 3 * 3600e3) / 864e5); }
  var faixas = J.faixas.filter(function (f) { return !f.lua_cheia || luaCheia(); });
  var comuns = faixas.filter(function (f) { return f.tipo === "comum" && f.audio; });
  var doDia = comuns.length ? comuns[diaN() % comuns.length].slot : null;
  var sel = null, atual = null, pago = false;
  var audio = new Audio(); audio.preload = "none";
  function $(s) { return raiz.querySelector(s); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function acha(slot) { for (var i = 0; i < faixas.length; i++) if (faixas[i].slot === slot) return faixas[i]; return null; }
  function situacao(f) {
    if (!f.audio) return { tag: "em breve", tipo: "breve" };
    if (f.tipo === "rara") return P.tem("jukebox-rara", f.slot) ? { tag: "sua", tipo: "sua" } : { tag: "rara · " + P.preco("jukebox-rara"), tipo: "rara" };
    if (f.slot === doDia) return { tag: "hoje é grátis", tipo: "gratis" };
    return { tag: P.preco("jukebox-play") + " palhetas", tipo: "comum" };
  }
  function fmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  function vitrine() {
    $(".jb-vitrine").innerHTML = faixas.map(function (f) {
      var st = situacao(f);
      return '<li><button type="button" class="jb-slot jb-' + st.tipo + (sel === f.slot ? " sel" : "") + (atual && atual.slot === f.slot && !audio.paused ? " toca" : "") + '" data-slot="' + esc(f.slot) + '" aria-pressed="' + (sel === f.slot) + '">' +
        '<span class="jb-cod">' + esc(f.slot) + '</span><span class="jb-tit">' + esc(f.titulo) + '<small>' + esc(f.jogo) + '</small></span><span class="jb-tag">' + esc(st.tag) + "</span></button></li>";
    }).join("");
  }
  function painel() {
    var f = acha(sel), box = $(".jb-painel");
    if (!f) { box.innerHTML = '<p class="miudo">Escolha uma faixa na vitrine.</p>'; return; }
    var st = situacao(f), saldo = P.saldo(), botao = "", nota = "";
    if (st.tipo === "breve") botao = '<button type="button" class="botao" disabled>Em breve</button>';
    else if (st.tipo === "gratis" || st.tipo === "sua") botao = '<button type="button" class="botao" data-acao="tocar">' + (atual && atual.slot === f.slot && !audio.paused ? "Tocando" : "Tocar" + (st.tipo === "gratis" ? " grátis" : "")) + "</button>";
    else if (st.tipo === "comum") {
      var retoma = atual && atual.slot === f.slot && pago;
      if (retoma || P.pode("jukebox-play")) botao = '<button type="button" class="botao" data-acao="tocar">' + (retoma ? (audio.paused ? "Continuar" : "Tocando") : "Tocar por " + P.preco("jukebox-play") + " palhetas") + "</button>";
      else { botao = '<button type="button" class="botao" disabled>Tocar por ' + P.preco("jukebox-play") + " palhetas</button>"; nota = "Faltam " + (P.preco("jukebox-play") - saldo) + " palhetas. Uma partida em qualquer jogo resolve."; }
    } else if (st.tipo === "rara") {
      if (P.pode("jukebox-rara")) botao = '<button type="button" class="botao" data-acao="destravar">Destravar por ' + P.preco("jukebox-rara") + " palhetas, para sempre</button>";
      else { botao = '<button type="button" class="botao" disabled>Destravar por ' + P.preco("jukebox-rara") + " palhetas</button>"; nota = "Faixa rara: não toca por play, só destravando. Faltam " + (P.preco("jukebox-rara") - saldo) + " palhetas."; }
    }
    var convite = "";
    if (f.url_jogo) convite = (f.jogo_id && !P.jogou(f.jogo_id) ? '<p class="miudo">Esta é a trilha de um jogo que você ainda não jogou.</p>' : "") + '<p><a class="botao contorno" href="' + esc(f.url_jogo) + '">Jogar o jogo desta faixa</a></p>';
    box.innerHTML = (f.capa ? '<img class="jb-capa" src="' + esc(f.capa) + '" alt="" width="160" height="160" loading="lazy">' : '<div class="jb-capa jb-sem-capa" aria-hidden="true">' + esc(f.slot) + "</div>") +
      '<div class="jb-info"><p class="rotulo">' + esc(f.slot) + " · " + esc(f.jogo) + '</p><h2 class="jb-nome">' + esc(f.titulo) + "</h2>" +
      '<p class="jb-preco">' + esc(st.tipo === "breve" ? "Em breve na vitrine" : st.tipo === "gratis" ? "Hoje é grátis" : st.tipo === "sua" ? "Sua para sempre" : st.tipo === "rara" ? "Rara: destrava por " + P.preco("jukebox-rara") : P.preco("jukebox-play") + " palhetas por play") + "</p>" +
      '<p class="botoes">' + botao + "</p>" + (nota ? '<p class="miudo jb-nota">' + esc(nota) + "</p>" : "") + convite + "</div>";
  }
  function pinta() { vitrine(); painel(); player(); }

  function carrega(f) {
    atual = f; pago = false;
    var ok = audio.canPlayType && audio.canPlayType("audio/mpeg") ? f.audio : (f.audio_ogg || f.audio);
    audio.src = ok; audio.currentTime = 0;
  }
  function toca() {
    var f = acha(sel); if (!f || !f.audio) return;
    var st = situacao(f), mesma = atual && atual.slot === f.slot;
    if (mesma && pago && audio.paused && !audio.ended) { audio.play().catch(function () {}); return; }
    if (mesma && !audio.paused) return;
    if (st.tipo === "comum") { if (!P.gasta("jukebox-play", null, "Tocou " + f.slot + " no Jukebox")) { pinta(); return; } }
    carrega(f); pago = true;
    audio.play().catch(function () { mensagem("O navegador não deixou tocar. Toque de novo no play."); });
    if (window.AwKit) window.AwKit.vibra(20);
  }
  function destrava() {
    var f = acha(sel); if (!f) return;
    if (P.gasta("jukebox-rara", f.slot, "Destravou " + f.slot + " no Jukebox")) { mensagem(f.titulo + " agora é sua."); toca(); }
    pinta();
  }
  function mensagem(t) { var m = $(".jb-msg"); m.textContent = t; }
  function player() {
    var pl = $(".jb-player");
    raiz.classList.toggle("jb-acesa", !!atual && !audio.paused);
    if (!atual) { pl.hidden = true; return; }
    pl.hidden = false;
    $(".jb-agora").textContent = atual.slot + " · " + atual.titulo;
    var b = $(".jb-pp"); b.textContent = audio.paused ? "▶" : "❚❚"; b.setAttribute("aria-label", audio.paused ? (audio.ended || !pago ? "Tocar de novo" : "Continuar") : "Pausar");
    tempo();
  }
  function tempo() {
    var d = isFinite(audio.duration) ? audio.duration : 0, c = audio.currentTime || 0;
    $(".jb-barra i").style.width = (d ? Math.min(100, c / d * 100) : 0) + "%";
    $(".jb-tempo").textContent = fmt(c) + (d ? " / " + fmt(d) : "");
  }

  raiz.addEventListener("click", function (ev) {
    var s = ev.target.closest("[data-slot]"); if (s) { sel = s.getAttribute("data-slot"); mensagem(""); pinta(); var pn = $(".jb-painel"); if (pn.scrollIntoView && window.innerWidth < 760) pn.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    var a = ev.target.closest("[data-acao]"); if (a) { if (a.getAttribute("data-acao") === "tocar") toca(); else destrava(); pinta(); return; }
    if (ev.target.closest(".jb-pp")) {
      if (!atual) return;
      if (!audio.paused) audio.pause();
      else if (pago && !audio.ended) audio.play().catch(function () {});
      else { sel = atual.slot; toca(); }
      pinta(); return;
    }
    var br = ev.target.closest(".jb-barra");
    if (br && atual && isFinite(audio.duration) && pago) { var r = br.getBoundingClientRect(); audio.currentTime = Math.max(0, Math.min(1, (ev.clientX - r.left) / (r.width || 1))) * audio.duration; tempo(); }
  });
  audio.addEventListener("timeupdate", tempo);
  audio.addEventListener("play", pinta); audio.addEventListener("pause", pinta);
  audio.addEventListener("ended", function () { pago = false; pinta(); });
  P.ouve(function () { vitrine(); painel(); });
  sel = doDia || (faixas[0] && faixas[0].slot);
  pinta();
  window.__JB = { faixas: faixas, doDia: doDia, audio: audio, luaCheia: luaCheia, estado: function () { return { sel: sel, atual: atual && atual.slot, pago: pago }; } };
})();
