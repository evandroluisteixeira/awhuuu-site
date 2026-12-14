// jogo-kit.js — kit comum dos jogos individuais do Awhuuu! (v3, 13/12/2026, Claude).
// Som curto (WebAudio, com botão de mudo guardado no aparelho), vibração, confete,
// ranking no Supabase (tabela ranking_jogos + funções ranking_top / ranking_resultados /
// ranking_posicao) e apelido opcional com sugestões. Nada aqui depende de biblioteca.
// Na prévia (window.JOGO_PREVIA) o ranking só LÊ: nenhuma partida é gravada,
// e o que fica no aparelho usa outro prefixo, para não misturar com a página no ar.
(function () {
  "use strict";
  var PREVIA = !!window.JOGO_PREVIA;
  var PREF = PREVIA ? "awhuuu-previa-" : "awhuuu-";
  var DB = window.JOGO_DB || {};
  var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function le(k, pad) { try { var v = JSON.parse(localStorage.getItem(PREF + k)); return v == null ? pad : v; } catch (e) { return pad; } }
  function guarda(k, v) { try { localStorage.setItem(PREF + k, JSON.stringify(v)); } catch (e) {} }

  // O mesmo visitante anônimo dos jogos antigos (nunca sai do aparelho além do ranking).
  function visitante() {
    var v;
    try {
      v = localStorage.getItem("awhuuu-visitante");
      if (!v) { v = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now(); localStorage.setItem("awhuuu-visitante", v); }
    } catch (e) { v = "anon-" + Date.now() + "-" + String(Math.random()).slice(2, 8); }
    return v;
  }

  // ---------- som ----------
  var ctx = null, mudo = (function () { try { return localStorage.getItem("awhuuu-som") === "0"; } catch (e) { return false; } })();
  function ac() {
    if (mudo) return null;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); } catch (e) { ctx = null; }
    return ctx;
  }
  function tom(f, dur, tipo, vol, quando, ate) {
    var a = ac(); if (!a) return;
    var t = a.currentTime + (quando || 0), o = a.createOscillator(), g = a.createGain();
    o.type = tipo || "square"; o.frequency.setValueAtTime(f, t);
    if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  var SONS = {
    toque: function () { tom(220, 0.07, "square", 0.05); },
    escolha: function () { tom(330, 0.08, "square", 0.06); tom(495, 0.12, "square", 0.05, 0.06); },
    acerto: function () { tom(523, 0.09, "triangle", 0.09); tom(784, 0.16, "triangle", 0.08, 0.08); },
    erro: function () { tom(180, 0.22, "sawtooth", 0.06, 0, 90); },
    fase: function () { tom(196, 0.12, "sawtooth", 0.05); tom(262, 0.12, "sawtooth", 0.05, 0.1); tom(392, 0.25, "sawtooth", 0.05, 0.2); },
    vitoria: function () { [392, 494, 587, 784].forEach(function (f, i) { tom(f, 0.22, "square", 0.06, i * 0.11); }); },
    uivo: function () { tom(300, 0.9, "sine", 0.09, 0, 620); tom(620, 0.6, "sine", 0.06, 0.85, 380); }
  };
  function som(nome) { try { (SONS[nome] || SONS.toque)(); } catch (e) {} }
  function vibra(p) { if (reduz) return; try { if (navigator.vibrate) navigator.vibrate(p || 12); } catch (e) {} }

  function botaoMudo(el) {
    if (!el) return;
    function pinta() { el.textContent = mudo ? "🔇 som desligado" : "🔊 som ligado"; el.setAttribute("aria-pressed", mudo ? "true" : "false"); }
    el.addEventListener("click", function () {
      mudo = !mudo; try { localStorage.setItem("awhuuu-som", mudo ? "0" : "1"); } catch (e) {}
      pinta(); if (!mudo) som("toque");
    });
    pinta();
  }

  // ---------- confete ----------
  function confete(el, n) {
    if (!el || reduz) return;
    var cores = ["#D5060C", "#F4D49A", "#D99E62", "#B9B2A2"], cx = document.createElement("div");
    cx.className = "kit-confete"; cx.setAttribute("aria-hidden", "true");
    for (var i = 0; i < (n || 60); i++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%";
      p.style.background = cores[i % cores.length];
      p.style.animationDelay = Math.random() * 0.35 + "s";
      p.style.animationDuration = 1.1 + Math.random() * 0.9 + "s";
      p.style.setProperty("--x", (Math.random() * 160 - 80) + "px");
      p.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      cx.appendChild(p);
    }
    el.appendChild(cx);
    setTimeout(function () { if (cx.parentNode) cx.parentNode.removeChild(cx); }, 2600);
  }

  // ---------- apelido ----------
  // Campo livre com sugestões (o visitante escolhe; nada obrigatório). Filtro simples de palavrão.
  var FEIO = /(porra|caralh|buceta|cuzao|cuzão|viado|puta|merda|fdp|vagabund|arrombad|piroca|pinto|xoxota|nazi|hitler)/i;
  var SUGESTOES = ["Lobo da Estrada", "Uivo Noturno", "Matilha 666", "Lobo de Vinil", "Fera do Palco", "Lua Cheia", "Lobo Solitário", "Garra de Aço"];
  function limpaApelido(s) {
    s = String(s || "").replace(/[<>{}\[\]\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
    if (!s || FEIO.test(s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s)) return "";
    return s;
  }
  function apelido(v) { if (v !== undefined) { v = limpaApelido(v); guarda("apelido", v); return v; } return le("apelido", ""); }

  // ---------- ranking ----------
  function cab() {
    var h = { apikey: DB.chave, "Content-Type": "application/json" };
    if (DB.chave && !/^sb_/.test(DB.chave)) h.Authorization = "Bearer " + DB.chave;
    return h;
  }
  function rpc(nome, corpo) {
    if (!DB.url || !DB.chave || !window.fetch) return Promise.reject(new Error("sem banco"));
    return fetch(DB.url + "/rest/v1/rpc/" + nome, { method: "POST", headers: cab(), body: JSON.stringify(corpo) })
      .then(function (r) { if (!r.ok) throw new Error("rpc " + r.status); return r.json(); });
  }
  var ranking = {
    // { jogo, edicao, pontos, resultado } -> Promise. Na prévia não grava nada.
    envia: function (p) {
      if (PREVIA) return Promise.resolve({ previa: true });
      if (!DB.url || !DB.chave || !window.fetch) return Promise.reject(new Error("sem banco"));
      var h = cab(); h.Prefer = "return=minimal";
      return fetch(DB.url + "/rest/v1/ranking_jogos", {
        method: "POST", headers: h,
        body: JSON.stringify({ jogo: p.jogo, edicao: String(p.edicao).slice(0, 60), visitante: visitante(),
          apelido: limpaApelido(p.apelido != null ? p.apelido : apelido()) || null,
          pontos: Math.max(0, Math.min(1000000, Math.round(p.pontos || 0))), resultado: p.resultado ? String(p.resultado).slice(0, 80) : null })
      }).then(function (r) { if (!r.ok) throw new Error("envio " + r.status); return true; });
    },
    top: function (jogo, edicao, limite) { return rpc("ranking_top", { p_jogo: jogo, p_edicao: edicao, p_limite: limite || 10 }); },
    resultados: function (jogo, edicao) { return rpc("ranking_resultados", { p_jogo: jogo, p_edicao: edicao }); },
    posicao: function (jogo, edicao) {
      return rpc("ranking_posicao", { p_jogo: jogo, p_edicao: edicao, p_visitante: visitante() })
        .then(function (r) { return (r && r[0]) || null; });
    }
  };

  // Semana ISO (edição semanal dos rankings dos jogos de pontos), no fuso de Brasília.
  function semana(d) {
    d = d || new Date(); var t = new Date(d.getTime() - 3 * 3600e3);
    var u = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()));
    var dia = u.getUTCDay() || 7; u.setUTCDate(u.getUTCDate() + 4 - dia);
    var ano = u.getUTCFullYear(), n = Math.ceil(((u - Date.UTC(ano, 0, 1)) / 864e5 + 1) / 7);
    return ano + "-s" + (n < 10 ? "0" : "") + n;
  }


  // ---------- peças de tela reutilizáveis ----------
  function e_(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Campo livre de apelido com sugestões em botões. Guarda no aparelho ao digitar.
  function campoApelido(el, rotulo) {
    if (!el) return;
    var atual = apelido();
    el.innerHTML = '<div class="kit-apelido"><label><span>' + e_(rotulo || "Seu apelido no ranking (opcional)") + '</span>' +
      '<input type="text" maxlength="20" autocomplete="nickname" placeholder="Lobo anônimo" value="' + e_(atual) + '"></label>' +
      '<p class="kit-sug">' + SUGESTOES.slice(0, 4).map(function (x) { return '<button type="button">' + e_(x) + "</button>"; }).join("") + "</p>" +
      '<p class="kit-aviso miudo" aria-live="polite"></p></div>';
    var inp = el.querySelector("input"), av = el.querySelector(".kit-aviso");
    function salva() {
      var bruto = inp.value, v = apelido(bruto);
      av.textContent = bruto.trim() && !v ? "Esse apelido não passa. Escolha outro." : (v ? "Guardado: " + v + "." : "");
    }
    inp.addEventListener("change", salva);
    inp.addEventListener("blur", salva);
    Array.prototype.forEach.call(el.querySelectorAll(".kit-sug button"), function (b) {
      b.onclick = function () { inp.value = b.textContent; salva(); som("toque"); };
    });
  }

  // Painel de ranking de pontos: grava a partida (fora da prévia), depois mostra os 10 melhores
  // (a melhor partida de cada pessoa) e a sua posição. o = { jogo, edicao, titulo, unidade, pontos, resultado, enviar }
  function painelRanking(el, o) {
    if (!el) return Promise.resolve();
    el.innerHTML = '<div class="kit-ranking"><p class="rotulo">' + e_(o.titulo || "Ranking") + '</p><p class="miudo">Carregando…</p></div>';
    var un = o.unidade || "pts";
    var envio = o.enviar === false ? Promise.resolve() : ranking.envia({ jogo: o.jogo, edicao: o.edicao, pontos: o.pontos, resultado: o.resultado });
    var ler = function () { return Promise.all([ranking.top(o.jogo, o.edicao, 10), ranking.posicao(o.jogo, o.edicao).catch(function () { return null; })]); };
    return envio.then(ler, ler).then(function (r) {
      var top = r[0] || [], pos = r[1];
      var meu = apelido();
      var linhas = top.map(function (x, i) {
        var nome = x.apelido || "Lobo anônimo";
        return '<li><span class="pos">' + (i + 1) + '</span><span class="nome">' + e_(nome) + '</span><span class="pts">' + Number(x.pontos).toLocaleString("pt-BR") + " " + e_(un) + "</span></li>";
      }).join("");
      var sua = "";
      if (PREVIA) sua = "Na prévia sua partida não entra no ranking.";
      else if (pos && pos.melhor != null) sua = "Você está em " + pos.posicao + "º de " + pos.jogadores + ", com " + Number(pos.melhor).toLocaleString("pt-BR") + " " + un + (meu ? " (" + meu + ")" : "") + ".";
      el.innerHTML = '<div class="kit-ranking"><p class="rotulo">' + e_(o.titulo || "Ranking") + "</p>" +
        (linhas ? '<ol class="kit-top">' + linhas + "</ol>" : '<p class="miudo">O ranking aparece assim que as primeiras partidas entrarem.</p>') +
        (sua ? '<p class="kit-sua">' + e_(sua) + "</p>" : "") +
        (!PREVIA && !meu ? '<p class="miudo">Você aparece como Lobo anônimo. Dá para escolher um apelido para as próximas partidas:</p><div class="kit-ap"></div>' : "") +
        "</div>";
      var ap = el.querySelector(".kit-ap"); if (ap) campoApelido(ap, "Apelido");
    }).catch(function () {
      el.innerHTML = '<div class="kit-ranking"><p class="rotulo">' + e_(o.titulo || "Ranking") + '</p><p class="miudo">O ranking aparece assim que as primeiras partidas entrarem.</p></div>';
    });
  }

  // Deslizar o dedo para os lados (troca de pista, de opção). cb(-1 | 1)
  function deslize(el, cb, min) {
    if (!el) return;
    var x0 = null, y0 = 0;
    el.addEventListener("touchstart", function (e) { var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 == null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > (min || 40) && Math.abs(dx) > Math.abs(dy) * 1.3) cb(dx < 0 ? -1 : 1);
    }, { passive: true });
  }

  window.AwKit = {
    previa: PREVIA, reduz: reduz, le: le, guarda: guarda, visitante: visitante,
    som: som, vibra: vibra, botaoMudo: botaoMudo, confete: confete,
    apelido: apelido, limpaApelido: limpaApelido, sugestoes: SUGESTOES,
    ranking: ranking, semana: semana,
    campoApelido: campoApelido, painelRanking: painelRanking, deslize: deslize, esc: e_
  };
  // botão de som padrão dos jogos (id="kit-som"), se a página tiver
  botaoMudo(document.getElementById("kit-som"));
})();
