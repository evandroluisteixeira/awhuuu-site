// Conta da Matilha — fase 1 (14/12/2026, Muse).
// Login por link mágico (Supabase Auth) e migração suave do aparelho (migrar_aparelho, 0006).
// Ganhos, gastos e a cópia do saldo da conta para o aparelho ficam com o conta-sync.js (Claude, 14/12),
// que roda em todas as páginas de jogo; o servidor confere as regras e manda no saldo.
// Sem login, nada muda: a carteira local segue como sempre foi.
// Carrega na página da Carteira (palhetas.njk), depois de palhetas.js e conta-sync.js.
(function () {
  "use strict";
  var box = document.getElementById("conta-matilha");
  if (!box || !window.AW_SUPABASE || !window.supabase) return;
  var CS = window.ContaSync;
  var sb = (CS && CS._sb && CS._sb()) || window.supabase.createClient(window.AW_SUPABASE.url, window.AW_SUPABASE.chave);
  var P = window.Palhetas;
  var sessao = null;
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function le(k, pad) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? pad : v; } catch (e) { return pad; } }

  // ---------- estados da interface ----------
  function pintaConvite(msg) {
    box.innerHTML =
      '<h2 class="rotulo">Minha Matilha</h2>' +
      '<p class="chamada-pag"><b>Suas palhetas merecem uma casa.</b> Hoje elas moram só neste aparelho. Crie sua conta da Matilha e guarde palhetas, selos e destraves pra sempre — em qualquer tela.</p>' +
      (msg ? '<p class="miudo">' + esc(msg) + '</p>' : "") +
      '<form id="conta-form" class="conta-form">' +
      '<label>Nome de exibição <input type="text" id="conta-nome" maxlength="40" autocomplete="nickname" placeholder="Como a matilha te chama?"></label>' +
      '<label>E-mail <input type="email" id="conta-email" required autocomplete="email" placeholder="voce@exemplo.com"></label>' +
      '<p><button type="submit" class="botao">Receber meu link</button></p>' +
      '<p class="miudo">A gente manda um link mágico: sem senha pra decorar. Vale por 15 minutos e só funciona uma vez. Veja a <a href="/privacidade/">política de privacidade</a>.</p></form>';
    document.getElementById("conta-form").onsubmit = function (ev) {
      ev.preventDefault();
      var nome = document.getElementById("conta-nome").value.trim();
      var email = document.getElementById("conta-email").value.trim();
      if (nome) try { localStorage.setItem("awhuuu-conta-nome", nome); } catch (e) {}
      sb.auth.signInWithOtp({ email: email, options: { emailRedirectTo: location.origin + "/jogos/palhetas/", data: { nome: nome } } })
        .then(function (r) {
          if (r.error) pintaConvite("Não foi desta vez: " + r.error.message);
          else pintaConvite("Link enviado! Abre teu e-mail e toca no botão pra entrar. Se não chegar em uns minutos, confere o spam.");
        });
    };
  }
  function pintaArea(perfil, carteira, extrato, selos, destraves, pautas) {
    var nomesSelos = { "primeiro-uivo": "Primeiro uivo", "pe-na-estrada": "Pé na estrada", "lenda-da-666": "Lenda da 666", "memoria-de-lobo": "Memória de lobo", "rei-do-beco": "Rei do beco", "campeao-do-beco": "Campeão do beco", "estilista": "Estilista da Matilha", "travessia": "Travessia do deserto", "mao-quente": "Mão quente", "eleitor": "Eleitor da Copa", "profeta": "Profeta" };
    // selos de pauta (0010, Claude Duet 19/12): "pauta:<id>" vira o nome do selo da pauta
    var rotPauta = {}; (pautas || []).forEach(function (p) { rotPauta[p.id] = p.selo_rotulo; });
    function nomeSelo(s) { return s.indexOf("pauta:") === 0 ? "Trilha " + (rotPauta[s.slice(6)] || s.slice(6)) : (nomesSelos[s] || s); }
    box.innerHTML =
      '<h2 class="rotulo">Minha Matilha</h2>' +
      '<p class="chamada-pag"><b>A casa é sua, <span id="conta-nome-vitrine">' + esc(perfil.nome_exibicao) + '</span>.</b> Saldo, selos, destraves e o que a lua trouxer — guardados na sua conta.</p>' +
      '<div class="plt-saldo"><b>' + carteira.saldo + '</b><span>' + (carteira.saldo === 1 ? "palheta na conta" : "palhetas na conta") + '</span></div>' +
      '<p class="miudo">Hoje na conta: ' + carteira.ganho_dia + ' de 60 ganhas. Total de todos os tempos: ' + carteira.total_ganho + '.</p>' +
      '<h3 class="rotulo">Selos na conta</h3>' +
      (selos.length ? '<p class="miudo">' + selos.map(function (s) { return esc(nomeSelo(s.selo)); }).join(" · ") + '</p>' : '<p class="miudo">Sua estante está vazia — por enquanto. Jogue, destrave, uive: os selos aparecem aqui.</p>') +
      '<h3 class="rotulo">Destraves na conta</h3>' +
      (destraves.length ? '<p class="miudo">' + destraves.map(function (d) { return esc(d.item); }).join(" · ") + '</p>' : '<p class="miudo">Nada destravado ainda. Suas palhetas abrem fichas, artes e o gibi — a Vitrine te espera.</p>') +
      '<h3 class="rotulo">Extrato da conta</h3>' +
      (extrato.length ? '<table class="plt-tabela plt-extrato">' + extrato.map(function (x) { return '<tr class="' + (x.delta < 0 ? "menos" : "") + '"><td>' + esc(x.rotulo) + '</td><td>' + (x.delta > 0 ? "+" : "−") + Math.abs(x.delta) + '</td></tr>'; }).join("") + '</table>' : '<p class="miudo">Nada ainda por aqui.</p>') +
      '<p class="botoes"><button type="button" class="botao contorno" id="conta-sair">Sair da conta</button> <button type="button" class="botao contorno" id="conta-excluir">Apagar minha conta</button></p>' +
      '<p class="miudo">Sair não apaga nada: suas palhetas continuam neste aparelho e na conta. Apagar é pra sempre — some nome, palhetas, selos e destraves.</p>';
    document.getElementById("conta-sair").onclick = function () {
      var antes = CS ? CS.sincroniza() : Promise.resolve();
      antes.then(function () { return sb.auth.signOut(); }).then(function () { if (CS) CS._liga(null); location.reload(); });
    };
    // Vitrine da Loja: título e cor de quem comprou (rpc vitrine_matilha, sem login pra ler).
    sb.rpc("vitrine_matilha").then(function (r) {
      var alvo = document.getElementById("conta-nome-vitrine");
      if (!alvo || !r.data) return;
      var meu = r.data.filter(function (x) { return x.nome === perfil.nome_exibicao; })[0];
      if (!meu) return;
      if (meu.cor) alvo.style.color = meu.cor;
      if (meu.moldura_ate) { alvo.classList.add("nome-moldura-lua"); alvo.title = "Moldura de lua cheia até " + String(meu.moldura_ate).split("-").reverse().slice(0, 2).join("/"); }
      if (meu.titulo) alvo.insertAdjacentHTML("afterend", ' <span class="miudo">· ' + esc(meu.titulo) + "</span>");
    }).catch(function () {});
    document.getElementById("conta-excluir").onclick = function () {
      if (!confirm("Apagar minha conta apaga nome, e-mail, palhetas, selos e destraves, de verdade e pra sempre. Confirma?")) return;
      sb.rpc("excluir_conta").then(function () { sb.auth.signOut().then(function () { if (CS) CS._liga(null); location.reload(); }); });
    };
  }

  // ---------- migração suave do aparelho (uma vez por conta) ----------
  function selosLocais() {
    var s = [], J = function (k) { return le(k, null); };
    var rec = +(localStorage.getItem("awhuuu-e6-recorde") || 0);
    var votosCopa = 0, palpiteCopa = false;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf("awhuuu-copa-") === 0) {
        if (k.indexOf("palpite") >= 0) palpiteCopa = true;
        else { var v = J(k); if (v) votosCopa += Object.keys(v).length; }
      }
    }
    if (rec > 0 || localStorage.getItem("awhuuu-show-recorde") !== null || localStorage.getItem("awhuuu-detetive-resolvidos")) s.push("primeiro-uivo");
    if (rec >= 500) s.push("pe-na-estrada");
    if (rec >= 2000) s.push("lenda-da-666");
    if (localStorage.getItem("awhuuu-memoria-dificil")) s.push("memoria-de-lobo");
    if (localStorage.getItem("awhuuu-briga-venceu")) s.push("rei-do-beco");
    if (localStorage.getItem("awhuuu-briga-campeao")) s.push("campeao-do-beco");
    if (localStorage.getItem("awhuuu-veste-rodada")) s.push("estilista");
    if (localStorage.getItem("awhuuu-salto-cruzou")) s.push("travessia");
    if (+(localStorage.getItem("awhuuu-pinball-recorde") || 0) >= 2000) s.push("mao-quente");
    if (votosCopa >= 8) s.push("eleitor");
    if (palpiteCopa) s.push("profeta");
    return s;
  }
  // Uma vez por conta (o servidor garante): saldo, destraves e selos do aparelho vão para a conta.
  // O saldo entra com limite de 60 por dia desde 12/12 (o mesmo teto que o aparelho sempre teve).
  function migra(uid) {
    var chaveFlag = "awhuuu-conta-migrado-" + uid;
    if (localStorage.getItem(chaveFlag)) return Promise.resolve(false);
    var est = P ? P.estado() : { saldo: 0, destraves: [] };
    return sb.rpc("migrar_aparelho", { p_saldo: est.saldo || 0, p_destraves: est.destraves || [], p_selos: selosLocais() })
      .then(function (r) {
        if (r.error) throw r.error;
        try { localStorage.setItem(chaveFlag, "1"); localStorage.removeItem("awhuuu-fila-conta"); } catch (e) {}
        return r.data;
      });
  }

  // ---------- fluxo principal ----------
  function carregaArea() {
    var uid = sessao.user.id;
    var nome = "";
    try { nome = localStorage.getItem("awhuuu-conta-nome") || (sessao.user.user_metadata && sessao.user.user_metadata.nome) || ""; } catch (e) {}
    sb.rpc("entrar", { p_nome: nome || null }).then(function () {
      return migra(uid);
    }).then(function () {
      if (CS) { CS._liga(sessao); return CS.sincroniza(); }
    }).then(function () {
      return Promise.all([
        sb.from("perfis").select("*").eq("id", uid).single(),
        sb.from("carteiras").select("*").eq("usuario", uid).single(),
        sb.from("extrato").select("*").eq("usuario", uid).order("id", { ascending: false }).limit(15),
        sb.from("selos_conta").select("*").eq("usuario", uid),
        sb.from("destraves_conta").select("*").eq("usuario", uid),
        sb.from("pautas").select("id, selo_rotulo") // sem a 0010 no banco volta erro, e os selos seguem com o nome de sempre
      ]);
    }).then(function (rs) {
      if (rs[0].data && rs[1].data) {
        pintaArea(rs[0].data, rs[1].data, (rs[2].data || []), (rs[3].data || []), (rs[4].data || []), (rs[5] && rs[5].data) || []);
      } else pintaConvite("Entrei, mas não achei sua conta. Tenta sair e entrar de novo.");
    }).catch(function () { pintaConvite("Algo tropeçou ao carregar sua conta. Tenta de novo em um instante."); });
  }
  sb.auth.getSession().then(function (r) {
    sessao = r.data && r.data.session;
    if (sessao) carregaArea(); else pintaConvite("");
  });
  sb.auth.onAuthStateChange(function (_ev, s) {
    if (s && !sessao) { sessao = s; carregaArea(); }
    if (!s) sessao = null;
  });
})();
