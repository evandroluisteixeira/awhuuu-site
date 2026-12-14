// Clima da Copa do Rock (14/12/2026, Muse) — camada de atmosfera por cima do motor da operação:
// a Vampira apresenta (retrato, falas e voz), música de tensão, sons de voto e a FINAL PESSOAL
// do jogador: quando ele vota em todos os duelos da rodada, os discos que ELE escolheu se
// enfrentam numa mini-chave só dele, até sobrar o preferido. Não toca no motor nem no Supabase:
// a final pessoal mora no aparelho, como o palpite de campeão.
(function () {
  "use strict";
  var C = window.COPA; if (!C) return;
  var CAPAS = window.CAPAS || {}, VOZ = window.COPA_VOZ || {};
  var porId = {}; C.discos.forEach(function (d) { porId[d.id] = d; });
  function mudo() { try { return localStorage.getItem("awhuuu-som") === "0"; } catch (e) { return false; } }
  function le(k, pad) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? pad : v; } catch (e) { return pad; } }
  function guarda(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function e_(t) { return String(t || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function capa(d, tam) { var u = d && d.spotify && CAPAS[d.spotify]; return u ? '<img src="' + u + '" alt="Capa de ' + e_(d.disco) + '" width="' + tam + '" height="' + tam + '" loading="lazy">' : '<span class="sem-capa"></span>'; }
  function hojeBR() { return new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); }
  function rodadaAtual() { var h = hojeBR(); for (var r = 0; r < C.rodadas.length; r++) { if (h >= C.rodadas[r].inicio && h <= C.rodadas[r].fim) return r; } return h < C.rodadas[0].inicio ? -1 : C.rodadas.length; }

  // ---------- sons inventados (WebAudio) ----------
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === "suspended") AC.resume(); return AC; }
  function nota(f, t0, d, g, tipo) {
    var c = ac(); if (!c) return; var o = c.createOscillator(), gn = c.createGain();
    o.type = tipo || "triangle"; o.frequency.value = f; var t = c.currentTime + t0;
    gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(gn); gn.connect(c.destination); o.start(t); o.stop(t + d + 0.05);
  }
  function somVoto() { if (mudo()) return; nota(180, 0, 0.12, 0.20, "square"); nota(660, 0.05, 0.18, 0.10); nota(880, 0.12, 0.22, 0.08); }
  function somFanfarra() { if (mudo()) return; [523, 659, 784, 1046, 784, 1046].forEach(function (f, i) { nota(f, i * 0.13, 0.34, 0.12); }); nota(262, 0, 0.8, 0.06, "sawtooth"); }

  // ---------- música de tensão + voz da apresentadora ----------
  var tensao = null, vozAtual = null;
  function comecaTensao() {
    if (tensao || mudo()) return;
    try { tensao = new Audio("/audio/copa-tensao.mp3"); tensao.loop = true; tensao.volume = 0.30; var p = tensao.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function falaVoz(chave) {
    var u = VOZ[chave]; if (!u || mudo()) return;
    try {
      if (vozAtual) vozAtual.pause();
      vozAtual = new Audio(u); vozAtual.volume = 1.0;
      if (tensao) tensao.volume = 0.10;
      vozAtual.onended = function () { if (tensao) tensao.volume = 0.30; };
      var p = vozAtual.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  // ---------- a apresentadora ----------
  var LINHAS_DUELO = [
    "Dois discos no palco. Um voto só. Qual fica?",
    "Esse duelo é dos bons. Ouve os dois e decide com o ouvido.",
    "Sem dó: um avança, o outro volta pra prateleira.",
    "A urna do cemitério tá aberta. Qual disco merece seguir?"
  ];
  var LINHAS_VOTO = [
    "Voto guardado. A urna não aceita arrependimento.",
    "Boa escolha. Esse disco agradece do além.",
    "Anotado no livro da loja. Próximo duelo!"
  ];
  var idxLinha = 0;
  var palco = document.getElementById("cp-palco");
  var copaEl = document.querySelector(".copa");
  if (!palco || !copaEl) return;
  var anfitria = document.createElement("div");
  anfitria.className = "clima-anfitria";
  anfitria.innerHTML = '<img src="/img/personagens/vampira-loja-de-discos.webp" alt="Vampira, balconista da loja de discos" width="76" height="76">' +
    '<div class="clima-balao"><p class="clima-nome">Vampira · balconista da loja</p><p class="clima-fala" id="clima-fala" aria-live="polite">Bem-vindo à minha loja depois da meia-noite. Dezesseis discos entraram; um sai com a coroa — e quem decide é você.</p></div>';
  copaEl.insertBefore(anfitria, palco);
  var falaEl = document.getElementById("clima-fala");
  function diz(t) { if (falaEl) falaEl.textContent = t; }

  // ---------- a final pessoal ----------
  // Estado: { fase: [ids da fase], prox: [vencedores], par: índice do par atual, campeao: id|null }
  var secaoFinal = document.createElement("section");
  secaoFinal.className = "clima-final"; secaoFinal.id = "clima-final"; secaoFinal.hidden = true;
  palco.parentNode.insertBefore(secaoFinal, palco.nextSibling);
  var atual = rodadaAtual();
  var chaveMF = "awhuuu-copa-minifinal-" + C.slug + "-" + atual;
  function meusVotos() { return le("awhuuu-copa-" + C.slug, {}); }
  function finalistas() {
    if (atual < 0 || atual >= C.rodadas.length) return null;
    var meus = meusVotos(), n = C.discos.length / Math.pow(2, atual + 1), l = [];
    for (var i = 0; i < n; i++) { var v = meus["r" + atual + "-" + i]; if (!v) return null; l.push(v); }
    return l;
  }
  function estadoMF() { return le(chaveMF, null); }
  function renderFinal() {
    var fin = finalistas();
    if (!fin) { secaoFinal.hidden = true; return; }
    var st = estadoMF();
    if (!st) { st = { fase: fin.slice(), prox: [], par: 0, campeao: null }; guarda(chaveMF, st); }
    secaoFinal.hidden = false;
    if (st.campeao) {
      var d = porId[st.campeao];
      secaoFinal.innerHTML = '<p class="rotulo">Sua final pessoal · ' + e_(C.rodadas[atual].nome) + '</p>' +
        '<div class="clima-campeao">' + capa(d, 300) + '<div><h3 class="clima-campeao-nome">' + e_(d.disco) + '</h3>' +
        '<p>' + e_(d.banda) + ', ' + d.ano + ' — o seu preferido entre os que você escolheu nesta rodada.</p>' +
        '<p class="botoes"><button type="button" class="botao" id="mf-cartao">Compartilhar meu preferido</button> <button type="button" class="botao contorno" id="mf-refazer">Refazer a final</button></p></div></div>';
      var bc = document.getElementById("mf-cartao");
      if (bc) bc.onclick = function () {
        if (!window.cartaoAwhuuu) return;
        window.cartaoAwhuuu({ img: d.spotify && CAPAS[d.spotify], arquivo: "meu-preferido-" + d.id + ".png", url: "https://awhuuu.com.br/jogos/copa-do-rock/", rotulo: "MEU PREFERIDO · COPA DO ROCK", titulo: d.disco, linha: d.banda + ", " + d.ano + ". O melhor entre os meus escolhidos.", texto: "Meu disco preferido na Copa do Rock do Awhuuu!: " + d.disco + " (" + d.banda + "). E o seu?" });
      };
      var br = document.getElementById("mf-refazer");
      if (br) br.onclick = function () { try { localStorage.removeItem(chaveMF); } catch (e) {} renderFinal(); };
      return;
    }
    var a = st.fase[st.par * 2], b = st.fase[st.par * 2 + 1];
    if (!a || !b) { secaoFinal.hidden = true; return; }
    var nomeFase = st.fase.length === 2 ? "A grande final" : st.fase.length === 4 ? "Semifinal" : "Duelo";
    secaoFinal.innerHTML = '<p class="rotulo">Sua final pessoal · ' + e_(C.rodadas[atual].nome) + '</p>' +
      '<h3 class="clima-final-tit">' + nomeFase + ' dos seus escolhidos</h3>' +
      '<p class="miudo">Os discos em que você votou se enfrentam agora, só entre eles e só pra você. Toque no que fica.</p>' +
      '<div class="clima-duelo">' + [a, b].map(function (id) { var d = porId[id]; return '<button type="button" class="clima-lado" data-id="' + id + '">' + capa(d, 220) + '<strong>' + e_(d.disco) + '</strong><span>' + e_(d.banda) + ', ' + d.ano + '</span></button>'; }).join("") + '<span class="x" aria-hidden="true">×</span></div>';
    secaoFinal.querySelectorAll(".clima-lado").forEach(function (btn) {
      btn.onclick = function () {
        somVoto();
        var s = estadoMF(); if (!s || s.campeao) return;
        s.prox.push(btn.dataset.id); s.par++;
        if (s.par * 2 >= s.fase.length) {
          if (s.prox.length === 1) {
            s.campeao = s.prox[0]; guarda(chaveMF, s);
            somFanfarra(); falaVoz("campeao");
            diz("Temos um campeão — pelo menos no seu cemitério particular: " + porId[s.campeao].disco + ".");
          } else { s.fase = s.prox; s.prox = []; s.par = 0; guarda(chaveMF, s); }
        } else guarda(chaveMF, s);
        renderFinal();
      };
    });
  }

  // ---------- reação ao palco oficial ----------
  var jaVozAbertura = false, jaVozFinal = false;
  function observa() {
    var atualEl = document.getElementById("cp-atual"); if (!atualEl) return;
    if (atualEl.querySelector(".palco-fim")) {
      if (!jaVozFinal) { jaVozFinal = true; diz("Você votou em tudo! Agora a sua final: dos discos que você escolheu, qual é O disco? Desce um pouco e decide."); falaVoz("final"); }
      renderFinal();
    } else if (finalistas()) renderFinal();
  }
  document.addEventListener("pointerdown", function () {
    comecaTensao();
    if (!jaVozAbertura) { jaVozAbertura = true; setTimeout(function () { falaVoz("abertura"); }, 400); }
  });
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest("#cp-atual .votar") : null;
    if (b) { somVoto(); setTimeout(function () { diz(LINHAS_VOTO[idxLinha++ % LINHAS_VOTO.length]); observa(); }, 350); }
  }, true);
  var obs = new MutationObserver(function () { observa(); });
  var cpAtual = document.getElementById("cp-atual");
  if (cpAtual) obs.observe(cpAtual, { childList: true, subtree: true });
  var ultimoDuelo = "";
  setInterval(function () {
    var d = document.querySelector("#cp-atual .duelo");
    if (d && d.dataset.c && d.dataset.c !== ultimoDuelo) {
      ultimoDuelo = d.dataset.c;
      if (!d.querySelector(".selo-voto") && !document.querySelector("#cp-atual .palco-fim")) diz(LINHAS_DUELO[idxLinha++ % LINHAS_DUELO.length]);
    }
    observa();
  }, 900);
  observa();
})();
