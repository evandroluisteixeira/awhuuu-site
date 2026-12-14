// Guia do Detetive Musical (14/12/2026, Muse) — camada de condução por cima do motor:
// a narradora acompanha o jogador passo a passo (balão-guia com o objetivo de agora),
// narração em áudio nos marcos do caso e sons de ação. Caso 1 (a Bruxa) tem narração
// completa em fala manezinha; os demais casos ganham o guia visual e os sons por enquanto.
// Não toca no motor: observa cliques e telas do #det.
(function () {
  if (window.__DET_V2_ATIVO) return;
  "use strict";
  var box = document.getElementById("det");
  if (!box || !window.DET_CASOS) return;
  var qs = new URLSearchParams(location.search);
  var RAPIDO = qs.get("modo") === "rapido";
  var casos = (window.DET_CASOS || {}).casos || [];
  var caso = casos.filter(function (c) { return String(c.numero) === qs.get("caso"); })[0] || casos[0];
  if (!caso) return;
  var narradora = (caso.narradora && caso.narradora.personagem) || "Bruxa";
  var RETRATOS = { "Bruxa": "/img/personagens/bruxa.webp", "Vampira": "/img/personagens/vampira-loja-de-discos.webp" };
  var VOZ = (String(caso.numero) === "1" && !RAPIDO) ? {
    abertura: "/audio/bruxa-abertura.mp3", mesa: "/audio/bruxa-mesa.mp3",
    pista1: "/audio/bruxa-pista1.mp3", pista2: "/audio/bruxa-pista2.mp3",
    pista3: "/audio/bruxa-pista3.mp3", pista4: "/audio/bruxa-pista4.mp3",
    inter: "/audio/bruxa-inter.mp3", deducao: "/audio/bruxa-deducao.mp3",
    acerto: "/audio/bruxa-acerto.mp3", erro: "/audio/bruxa-erro.mp3"
  } : {};
  function mudo() { try { return localStorage.getItem("awhuuu-som") === "0"; } catch (e) { return false; } }

  // ---------- balão-guia ----------
  var guia = document.createElement("div");
  guia.className = "guia-caso";
  guia.innerHTML = '<img src="' + (RETRATOS[narradora] || RETRATOS.Bruxa) + '" alt="' + narradora + ', quem te guia no caso" width="64" height="64">' +
    '<div class="guia-balao"><p class="guia-nome">' + narradora + ' te guia</p><p class="guia-obj" id="guia-obj" aria-live="polite">Carregando o caso…</p><p class="guia-prog" id="guia-prog"></p></div>';
  box.parentNode.insertBefore(guia, box);
  var objEl = document.getElementById("guia-obj"), progEl = document.getElementById("guia-prog");
  function objetivo(t, p) { if (objEl) objEl.textContent = t; if (progEl) progEl.textContent = p || ""; }

  // ---------- áudio: narração + sons de ação ----------
  var vozAtual = null, tocadas = {};
  function narra(chave) {
    var u = VOZ[chave]; if (!u || mudo() || tocadas[chave]) return;
    tocadas[chave] = 1;
    try {
      if (vozAtual) vozAtual.pause();
      vozAtual = new Audio(u); vozAtual.volume = 1.0;
      var p = vozAtual.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === "suspended") AC.resume(); return AC; }
  function batida(f, t0, d, g, tipo) { var c = ac(); if (!c) return; var o = c.createOscillator(), gn = c.createGain(); o.type = tipo || "sine"; o.frequency.value = f; var t = c.currentTime + t0; gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.015); gn.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(gn); gn.connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
  function somCarimbo() { if (mudo()) return; batida(140, 0, 0.14, 0.25, "square"); batida(90, 0.02, 0.2, 0.2, "sine"); }
  function somTensao() { if (mudo()) return; batida(196, 0, 0.5, 0.10, "sawtooth"); batida(185, 0.1, 0.5, 0.10, "sawtooth"); }

  // ---------- máquina de estados por observação ----------
  var estado = "", pistasVistas = 0, apontou = false, interNarrado = false;
  var totalPistas = (caso.pistas || []).length;
  function observa() {
    var dossie = box.querySelector(".dt-dossie"), mesa = box.querySelector(".dt-mesa"), ded = box.querySelector(".dt-ded");
    if (dossie && box.querySelector("#dt-abre")) {
      if (estado !== "abertura") { estado = "abertura"; objetivo("Toca em “Abrir a mesa de evidências” e vem passear pelo caso comigo.", "Caso nº " + caso.numero + " · " + totalPistas + " evidências · " + (caso.suspeitos || []).length + " suspeitos"); narra("abertura"); }
      return;
    }
    if (mesa) {
      var n = box.querySelectorAll(".dt-pista").length;
      var temMais = !!box.querySelector("#dt-mais");
      var inter = box.querySelector(".dt-inter");
      var pergPendentes = box.querySelectorAll(".dt-perg").length;
      if (n !== pistasVistas && estado === "mesa") { pistasVistas = n; if (n > 0) { somCarimbo(); narra("pista" + n); } }
      if (estado !== "mesa") { estado = "mesa"; pistasVistas = n; narra("mesa"); if (n > 0) narra("pista" + n); }
      if (inter && pergPendentes > 0 && !interNarrado) { interNarrado = true; narra("inter"); }
      if (temMais) objetivo("Revela a próxima evidência e lê com calma — cada uma risca suspeitos.", "Evidências: " + n + " de " + totalPistas);
      else if (inter && pergPendentes > 0) objetivo("Conversa com a testemunha: as respostas amarram as pistas.", "Evidências completas · interrogatório aberto");
      else objetivo("A mesa tá completa. Junta tudo e toca em “Fazer a dedução”.", "Evidências: " + n + " de " + totalPistas + " · hora de apontar");
      return;
    }
    if (ded) {
      if (estado !== "deducao") {
        if (estado === "deducao-erro") { /* volta da dedução após erro */ }
        estado = "deducao"; objetivo("Aponta o álbum que sumiu" + (box.querySelector('input[name="dt-esc"]') ? " e onde ele está escondido." : "."), "Sem chute: usa as evidências.");
        narra("deducao"); somTensao();
      }
      return;
    }
    if (estado === "deducao" && dossie && !box.querySelector("#dt-abre")) {
      estado = "fim"; objetivo("Caso encerrado. A história real tá logo aí embaixo — e o próximo caso te espera.", "Resolvido");
      narra("acerto");
    }
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (t && t.id === "dt-aponta") {
      apontou = true;
      setTimeout(function () {
        if (box.querySelector(".dt-ded") && estado === "deducao") { narra("erro"); }
        apontou = false;
      }, 900);
    }
    if (t && t.id === "dt-zera") { tocadas = {}; interNarrado = false; pistasVistas = 0; estado = ""; }
  }, true);
  setInterval(observa, 700);
  observa();
})();
