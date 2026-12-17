// Conta da Matilha — sincronia (Claude, 14/12/2026; pedido em muse/pedidos/2026-12-14-colaboracao-conta-moedas-podcast.md).
// Carrega em toda página que tem palhetas.js, logo depois dele.
// Com conta ligada neste aparelho: manda a fila de ganhos e gastos ao servidor (ganhar/gastar, 0006),
// e só depois copia o saldo e os destraves da conta para o aparelho. O servidor manda no saldo.
// Sem conta: não faz nada e não baixa nada (a biblioteca do Supabase só é buscada se houver conta ligada).
(function () {
  "use strict";
  var P = window.Palhetas;
  if (!P || P.previa || window.ContaSync) return;
  var FILA = "awhuuu-fila-conta", ATIVA = "awhuuu-conta-ativa", CARTEIRA = "awhuuu-palhetas";
  var cfg = window.AW_SUPABASE || (window.JOGO_DB && { url: window.JOGO_DB.url, chave: window.JOGO_DB.chave });
  var sb = null, uid = null, rodando = false, deNovo = false, timer = null;
  // Na página da Carteira a biblioteca já veio: cria o cliente já, para o conta.js usar o mesmo.
  if (window.supabase && window.supabase.createClient && cfg && cfg.url && cfg.chave) sb = window.supabase.createClient(cfg.url, cfg.chave);

  function lsLe(k, pad) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? pad : v; } catch (e) { return pad; } }
  function lsGrava(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function cliente() {
    if (sb) return Promise.resolve(sb);
    if (!cfg || !cfg.url || !cfg.chave) return Promise.reject(new Error("sem-config"));
    var cria = function () { sb = window.supabase.createClient(cfg.url, cfg.chave); return sb; };
    if (window.supabase && window.supabase.createClient) return Promise.resolve(cria());
    return new Promise(function (ok, erro) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
      s.onload = function () { ok(cria()); }; s.onerror = erro;
      document.head.appendChild(s);
    });
  }

  // Manda a fila em ordem. Um evento só sai da fila quando o servidor respondeu (pagando ou não).
  // Se a rede cair, ele fica e vai na próxima vez; o id do evento impede pagar ou cobrar duas vezes.
  function esvazia() {
    var fila = lsLe(FILA, []);
    if (!fila.length) return Promise.resolve();
    var ev = fila[0], chamada;
    if (ev.k === "g") chamada = sb.rpc("ganhar", { p_acao: ev.acao, p_ref: ev.ref, p_valor: ev.valor, p_evento: ev.id });
    else if (ev.k === "s") chamada = sb.rpc("gastar", { p_item: ev.item, p_ref: ev.ref, p_evento: ev.id });
    else chamada = Promise.resolve({});
    return chamada.then(function (r) {
      if (r && r.error && (!r.error.code || /^PGRST3/.test(r.error.code))) throw r.error; // rede ou sessão vencida: para e tenta depois
      var f = lsLe(FILA, []);
      if (f.length && f[0].id === ev.id) { f.shift(); lsGrava(FILA, f); }
      return esvazia();
    });
  }

  // Copia a conta para o aparelho: saldo, teto do dia e destraves (soma os destraves, não apaga os do aparelho).
  function reconcilia() {
    if (lsLe(FILA, []).length) return Promise.resolve();
    return Promise.all([
      sb.from("carteiras").select("saldo, total_ganho, ganho_dia, dia").eq("usuario", uid).single(),
      sb.from("destraves_conta").select("item").eq("usuario", uid)
    ]).then(function (rs) {
      var c = rs[0].data; if (!c || lsLe(FILA, []).length) return;
      var e = lsLe(CARTEIRA, null); if (!e) return;
      var mudou = e.saldo !== c.saldo || e.ganhoDia !== c.ganho_dia;
      e.saldo = c.saldo; e.total = Math.max(e.total || 0, c.total_ganho); e.ganhoDia = c.ganho_dia; e.dia = c.dia;
      (rs[1].data || []).forEach(function (d) { if (!e.destraves[d.item]) { e.destraves[d.item] = c.dia; mudou = true; } });
      if (!mudou) return;
      lsGrava(CARTEIRA, e);
      // o evento "storage" não chega na própria aba: repinta os selos de saldo à mão
      Array.prototype.forEach.call(document.querySelectorAll("[data-palhetas]"), function (el) { P.selo(el); });
      var big = document.getElementById("plt-saldo"); if (big) big.textContent = c.saldo;
      document.dispatchEvent(new CustomEvent("conta:reconciliada", { detail: c }));
    });
  }

  function sincroniza() {
    if (!uid) return Promise.resolve();
    if (rodando) { deNovo = true; return Promise.resolve(); }
    rodando = true;
    return esvazia().then(reconcilia).catch(function () {}).then(function () {
      rodando = false;
      if (deNovo) { deNovo = false; return sincroniza(); }
    });
  }
  function agenda() { clearTimeout(timer); timer = setTimeout(sincroniza, 1500); }

  function liga(sessao) {
    if (sessao && sessao.user) {
      uid = sessao.user.id;
      try { localStorage.setItem(ATIVA, uid); } catch (e) {}
      sincroniza();
    } else {
      uid = null;
      try { localStorage.removeItem(ATIVA); localStorage.removeItem(FILA); } catch (e) {}
    }
  }

  window.ContaSync = {
    logado: function () { return !!uid; },
    sincroniza: sincroniza,
    // Roleta com conta: o servidor sorteia. Devolve { ok, casa (0–11), premio, pago, saldo } ou { ok:false, motivo }.
    girar: function (ficha, alvo) {
      if (!uid) return Promise.reject(new Error("sem-conta"));
      return sincroniza().then(function () { return sb.rpc("girar_roleta", { p_ficha: ficha, p_alvo: alvo }); })
        .then(function (r) { if (r.error) throw r.error; reconcilia(); return r.data; });
    },
    // Para a página da Carteira (conta.js): o mesmo cliente e o aviso de entrou/saiu.
    _sb: function () { return sb; },
    _liga: liga
  };

  P.ouve(function () { if (uid) agenda(); });
  window.addEventListener("online", function () { if (uid) sincroniza(); });

  // Só busca a biblioteca se este aparelho já entrou numa conta (ou se a página da Carteira já a trouxe).
  if (!localStorage.getItem(ATIVA) && !(window.supabase && window.AW_SUPABASE)) return;
  cliente().then(function (c) {
    c.auth.getSession().then(function (r) { liga(r.data && r.data.session); });
    c.auth.onAuthStateChange(function (_ev, s) { if (!!s !== !!uid) liga(s); });
  }).catch(function () {});
})();
