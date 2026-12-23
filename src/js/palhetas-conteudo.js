// Palhetas do conteúdo — fase de janeiro (Claude Duet, 19/12/2026). No ar desde 23/12/2026 (chave em src/_data/palhetasConteudo.js).
// Proposta: docs/PROPOSTA-FLUXO-E-PALHETAS.md (Parte B) no awhuuu-cerebro. Banco: 0010_palhetas_conteudo.sql (lá também).
// Quem confere tudo é o servidor: aqui o navegador só avisa "abri" e "cheguei ao fim"; o servidor mede o tempo,
// paga uma vez por conteúdo, guarda a resposta certa da pergunta e aplica os tetos do dia.
// Sem conta: mostra o convite e a pergunta (sem responder). Nada de palheta local, porque não daria para conferir.
// Prévia (?previa-palhetas=1): usa um servidor de mentira na memória (palhetas-conteudo-previa.js), para testar sem banco.
(function () {
  "use strict";
  if (window.PalhetasConteudo) return;
  var PREVIA = /[?&]previa-palhetas=1/.test(location.search);
  var ATIVA = "awhuuu-conta-ativa";
  var cfg = window.AW_SUPABASE;
  var sb = null;

  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function logadoNoAparelho() { try { return !!localStorage.getItem(ATIVA); } catch (e) { return false; } }

  function cliente() {
    if (sb) return Promise.resolve(sb);
    if (PREVIA && window.PalhetasPrevia) { sb = window.PalhetasPrevia; return Promise.resolve(sb); }
    if (!cfg || !cfg.url || !cfg.chave) return Promise.reject(new Error("sem-config"));
    var cria = function () { sb = (window.ContaSync && window.ContaSync._sb && window.ContaSync._sb()) || window.supabase.createClient(cfg.url, cfg.chave); return sb; };
    if (window.supabase && window.supabase.createClient) return Promise.resolve(cria());
    return new Promise(function (ok, erro) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
      s.onload = function () { ok(cria()); }; s.onerror = erro;
      document.head.appendChild(s);
    });
  }
  // Devolve o cliente só se houver sessão de verdade (o aparelho pode achar que está logado e a sessão ter vencido).
  function sessao() {
    if (!PREVIA && !logadoNoAparelho()) return Promise.resolve(null);
    return cliente().then(function (c) {
      return c.auth.getSession().then(function (r) { return r.data && r.data.session ? c : null; });
    }).catch(function () { return null; });
  }
  // Leitura sem login (pergunta, placar): chamada direta à API, sem baixar a biblioteca do Supabase.
  function rpcPublico(nome, args) {
    if (PREVIA && window.PalhetasPrevia) return rpc(window.PalhetasPrevia, nome, args);
    if (!cfg || !cfg.url || !cfg.chave) return Promise.reject(new Error("sem-config"));
    return fetch(cfg.url + "/rest/v1/rpc/" + nome, {
      method: "POST", headers: { "apikey": cfg.chave, "Authorization": "Bearer " + cfg.chave, "Content-Type": "application/json" },
      body: JSON.stringify(args)
    }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); });
  }
  function rpc(c, nome, args) {
    return c.rpc(nome, args).then(function (r) { if (r.error) throw r.error; return r.data; });
  }

  // Aviso curto no canto, igual ao dos jogos.
  function aviso(txt, sub) {
    var el = document.createElement("div");
    el.className = "pltc-aviso"; el.setAttribute("role", "status");
    el.innerHTML = "<b>" + esc(txt) + "</b>" + (sub ? "<span>" + esc(sub) + "</span>" : "");
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add("sai"); }, 3200);
    setTimeout(function () { el.remove(); }, 4000);
  }
  function avisoTrilha(t) {
    if (!t) return "";
    if (t.completa) return "Trilha completa: o selo " + t.selo + " é seu" + (t.pago ? " e mais " + t.pago + " palhetas." : ".");
    if (t.total >= 2) return "Trilha: " + t.feitos + " de " + t.total + ". Complete o resto da mesma história e o selo é seu.";
    return "";
  }
  var MOTIVO = {
    "teto-do-dia": "O teto de 60 palhetas de hoje já foi. Amanhã tem mais.",
    "teto-da-acao": "Por hoje esta ação já pagou o que podia. Amanhã tem mais.",
    "ja-pago": "Esta você já ganhou.",
    "nao-publicado": "Ainda não está valendo palhetas."
  };

  // ---------- Matéria: ler até o fim + pergunta ----------
  function materia(box) {
    var ref = box.getAttribute("data-ref");
    var fim = document.querySelector(box.getAttribute("data-fim") || ".fontes") || box;
    var ep = box.getAttribute("data-ep");
    var estado = { concluido: false, respondeu: false, falta: 0, aberto: Date.now() };

    function pinta(c, q, msg) {
      var h = '<h2 class="pltc-tit">Palhetas desta matéria</h2>';
      if (!c) {
        h += '<p>Com a sua conta da Matilha, <b>ler até o fim vale 5 palhetas</b>' + (q ? ' e <b>acertar a pergunta vale 3</b>' : '') + '. ' +
             '<a href="/jogos/palhetas/">Criar conta ou entrar</a></p>';
      } else {
        h += '<ul class="pltc-lista"><li class="' + (estado.concluido ? "feito" : "") + '">Ler até o fim: 5 palhetas' +
             (estado.concluido ? " · feito" : " · desça até as fontes") + '</li>' +
             (q ? '<li class="' + (estado.respondeu ? "feito" : "") + '">Acertar a pergunta: 3 palhetas' + (estado.respondeu ? " · respondida" : "") + '</li>' : "") +
             (ep ? '<li><a href="/podcast/">Ouvir o ep. ' + esc(ep) + ', da mesma história</a>: 8 palhetas. Os dois juntos dão o selo e mais 10</li>' : "") +
             '</ul>';
      }
      if (q) {
        h += '<form class="pltc-pergunta"><p class="pltc-q">' + esc(q.pergunta) + '</p>';
        q.opcoes.forEach(function (o, i) {
          var cls = q.resposta == null ? "" : (i === q.certa ? "certa" : (i === q.resposta ? "errada" : ""));
          h += '<button type="button" class="botao contorno pltc-op ' + cls + '" data-i="' + i + '"' +
               ((!c || q.resposta != null || !estado.concluido) ? " disabled" : "") + '>' + esc(o) + '</button>';
        });
        if (c && q.resposta == null) h += '<p class="miudo">' + (estado.concluido ? "Uma tentativa só. Pense bem." : "A pergunta abre quando você chegar ao fim do texto.") + '</p>';
        if (q.resposta != null) h += '<p class="miudo">' + (q.resposta === q.certa ? "Acertou." : "Não foi desta vez. A certa está marcada.") + '</p>';
        h += '</form>';
      }
      if (msg) h += '<p class="miudo">' + esc(msg) + '</p>';
      h += '<p class="miudo">Onde gastar: <a href="/pauta/votar/">vote no próximo disco da Pedrada</a>.</p>';
      box.innerHTML = h;
      Array.prototype.forEach.call(box.querySelectorAll(".pltc-op"), function (b) {
        b.onclick = function () { responde(c, q, +b.getAttribute("data-i")); };
      });
    }
    function responde(c, q, i) {
      Array.prototype.forEach.call(box.querySelectorAll(".pltc-op"), function (b) { b.disabled = true; });
      rpc(c, "responder_pergunta", { p_ref: ref, p_opcao: i }).then(function (r) {
        if (!r.ok && r.motivo !== "ja-respondeu") { pinta(c, q, "Não deu para responder agora. Tente de novo em um instante."); return; }
        q.resposta = r.ok ? i : r.resposta; q.certa = r.certa; estado.respondeu = true;
        pinta(c, q, r.pago ? "" : (MOTIVO[r.motivo] && r.acertou ? MOTIVO[r.motivo] : ""));
        if (r.pago) aviso("+" + r.pago + " palhetas", "Acertou a pergunta da matéria");
      }).catch(function () { pinta(c, q, "A conexão falhou. Tente de novo."); });
    }
    function conclui(c, q) {
      rpc(c, "concluir_conteudo", { p_ref: ref }).then(function (r) {
        if (r.motivo === "cedo-demais") { setTimeout(function () { conclui(c, q); }, (r.falta_s + 1) * 1000); return; }
        if (r.motivo === "conteudo-desconhecido" || r.motivo === "nao-abriu") return;
        estado.concluido = true;
        var t = avisoTrilha(r.trilha);
        pinta(c, q, t || (r.pago ? "" : MOTIVO[r.motivo] || ""));
        if (r.pago) aviso("+" + r.pago + " palhetas", "Leu até o fim");
        if (r.trilha && r.trilha.completa) setTimeout(function () { aviso("Selo novo", r.trilha.selo); }, 1500);
      }).catch(function () {});
    }

    sessao().then(function (c) {
      {
        // com conta, a pergunta vem pela sessão (assim volta a resposta dela, se já respondeu)
        var qP = (c ? rpc(c, "pergunta_da_materia", { p_ref: ref }) : rpcPublico("pergunta_da_materia", { p_ref: ref })).catch(function () { return null; });
        var aP = c ? rpc(c, "abrir_conteudo", { p_ref: ref }).catch(function () { return null; }) : Promise.resolve(null);
        return Promise.all([qP, aP]).then(function (rs) {
          var q = rs[0], a = rs[1];
          if (c && (!a || !a.ok)) { if (q) pinta(null, q); return; } // conteúdo fora da lista: não promete palheta
          if (a) { estado.concluido = a.concluido; estado.respondeu = a.respondeu; estado.falta = a.falta_s; }
          pinta(c, q);
          if (!c || estado.concluido) return;
          // chegou ao fim (o bloco das fontes apareceu na tela): avisa o servidor; se for cedo, ele diz quanto falta
          var visto = false;
          var obs = new IntersectionObserver(function (es) {
            if (visto || !es.some(function (e) { return e.isIntersecting; })) return;
            visto = true; obs.disconnect(); conclui(c, q);
          }, { rootMargin: "0px 0px -20% 0px" });
          obs.observe(fim);
        });
      }
    });
  }

  // ---------- Episódio: 80% ouvido no player do site ----------
  function episodio(audio) {
    var ref = audio.getAttribute("data-ref"), aberto = false, pedido = false, cli = null;
    audio.addEventListener("play", function () {
      if (aberto) return; aberto = true;
      sessao().then(function (c) { cli = c; if (c) rpc(c, "abrir_conteudo", { p_ref: ref }).catch(function () {}); });
    });
    audio.addEventListener("timeupdate", function () {
      if (pedido || !cli || !audio.duration || audio.currentTime / audio.duration < 0.8) return;
      pedido = true;
      rpc(cli, "concluir_conteudo", { p_ref: ref }).then(function (r) {
        if (r.motivo === "cedo-demais") { pedido = false; return; } // pulou para o fim: o servidor não aceita, tenta de novo mais tarde
        if (r.pago) aviso("+" + r.pago + " palhetas", "Ouviu o episódio");
        var t = avisoTrilha(r.trilha); if (t) setTimeout(function () { aviso(r.trilha.completa ? "Selo novo" : "Trilha", t); }, 1500);
      }).catch(function () { pedido = false; });
    });
  }

  // ---------- Tirinha: abriu a página (5 s) ----------
  function tirinha(el) {
    var ref = el.getAttribute("data-ref");
    sessao().then(function (c) {
      if (!c) return;
      rpc(c, "abrir_conteudo", { p_ref: ref }).then(function (a) {
        if (!a || !a.ok || a.concluido) return;
        setTimeout(function () {
          rpc(c, "concluir_conteudo", { p_ref: ref }).then(function (r) {
            if (r.pago) aviso("+" + r.pago + " palhetas", "Leu a tirinha da semana");
            var t = avisoTrilha(r.trilha); if (t) setTimeout(function () { aviso(r.trilha.completa ? "Selo novo" : "Trilha", t); }, 1500);
          }).catch(function () {});
        }, (a.falta_s + 1) * 1000);
      }).catch(function () {});
    });
  }

  // ---------- Neste Dia: 1 palheta por dia ----------
  function nesteDia() {
    var hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10), k = "awhuuu-nd-pago";
    try { if (localStorage.getItem(k) === hoje) return; } catch (e) {}
    sessao().then(function (c) {
      if (!c) return;
      setTimeout(function () {
        rpc(c, "ganhar", { p_acao: "neste-dia", p_ref: null, p_valor: null, p_evento: "nd-" + hoje }).then(function (r) {
          try { localStorage.setItem(k, hoje); } catch (e) {}
          if (r.pago) aviso("+" + r.pago + " palheta", "Abriu o Neste Dia de hoje");
        }).catch(function () {});
      }, 4000);
    });
  }

  window.PalhetasConteudo = { _sessao: sessao, _rpc: rpc, _rpcPublico: rpcPublico, _aviso: aviso, _esc: esc, previa: PREVIA };
  function liga() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-plt-conteudo="materia"]'), materia);
    Array.prototype.forEach.call(document.querySelectorAll('audio[data-plt-conteudo="episodio"]'), episodio);
    Array.prototype.forEach.call(document.querySelectorAll('[data-plt-conteudo="tirinha"]'), tirinha);
    if (document.querySelector("[data-plt-neste-dia]")) nesteDia();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", liga); else liga();
})();
