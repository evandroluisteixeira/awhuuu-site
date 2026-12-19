// Voto na pauta da semana seguinte (Claude Duet, 19/12/2026). RAMO DE TESTE: a página só existe com site.palhetas_conteudo.
// 5 palhetas por voto, até 3 votos por pessoa em cada votação; quem cobra, conta e limita é o servidor (votar_pauta, 0010).
(function () {
  "use strict";
  var box = document.getElementById("pauta-voto"), PC = window.PalhetasConteudo;
  if (!box || !PC) return;
  var esc = PC._esc, cfg = window.AW_SUPABASE, PREVIA = PC.previa;

  function abertas() {
    if (PREVIA && window.PalhetasPrevia) return window.PalhetasPrevia.votacoesAbertas();
    var agora = new Date().toISOString();
    return fetch(cfg.url + "/rest/v1/votacoes?select=*&abre_em=lte." + encodeURIComponent(agora) + "&fecha_em=gt." + encodeURIComponent(agora) + "&order=fecha_em.asc&limit=1",
      { headers: { apikey: cfg.chave, Authorization: "Bearer " + cfg.chave } }).then(function (r) { return r.json(); });
  }
  function pinta(v, placar, c, meus, msg) {
    if (!v) { box.innerHTML = '<p class="chamada-pag">Nenhuma votação aberta agora. A próxima abre na sexta de manhã, com as três pautas da semana seguinte.</p>'; return; }
    var total = placar.reduce(function (s, p) { return s + p.votos; }, 0) || 1;
    var fecha = new Date(v.fecha_em).toLocaleString("pt-BR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    var h = '<h2 class="pltc-tit">' + esc(v.titulo) + '</h2><p class="miudo">Fecha ' + esc(fecha) + '. Cada voto custa 5 palhetas, até ' + v.max_votos + ' votos por pessoa.</p><ul class="pltc-opcoes">';
    v.opcoes.forEach(function (o) {
      var p = placar.filter(function (x) { return x.opcao === o.id; })[0] || { votos: 0 };
      var pct = Math.round(p.votos * 100 / total);
      h += '<li><div class="pltc-op-cab"><b>' + esc(o.titulo) + '</b><span>' + p.votos + (p.votos === 1 ? " voto" : " votos") + '</span></div>' +
           (o.texto ? '<p>' + esc(o.texto) + '</p>' : "") +
           '<div class="pltc-barra"><i style="width:' + pct + '%"></i></div>' +
           (c ? '<button type="button" class="botao" data-op="' + esc(o.id) + '"' + (meus >= v.max_votos ? " disabled" : "") + '>Votar (5 palhetas)</button>' : "") + '</li>';
    });
    h += '</ul>';
    if (!c) h += '<p>Para votar, <a href="/jogos/palhetas/">entre na sua conta da Matilha</a>. O placar é aberto para todo mundo.</p>';
    else h += '<p class="miudo">Você já usou ' + meus + ' de ' + v.max_votos + ' votos nesta semana.</p>';
    if (msg) h += '<p class="miudo">' + esc(msg) + '</p>';
    box.innerHTML = h;
    Array.prototype.forEach.call(box.querySelectorAll("[data-op]"), function (b) {
      b.onclick = function () {
        b.disabled = true;
        var ev = "voto-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
        PC._rpc(c, "votar_pauta", { p_votacao: v.id, p_opcao: b.getAttribute("data-op"), p_evento: ev }).then(function (r) {
          var m = { "saldo-insuficiente": "Faltam palhetas. Ler as matérias e jogar enche a carteira.", "limite-de-votos": "Você já usou todos os seus votos desta semana.", "votacao-fechada": "Esta votação fechou." };
          if (r.ok) PC._aviso("Voto contado", "−5 palhetas");
          carrega(r.ok ? "" : (m[r.motivo] || "Não deu para votar agora."));
        }).catch(function () { carrega("A conexão falhou. Tente de novo."); });
      };
    });
  }
  function carrega(msg) {
    Promise.all([abertas(), PC._sessao()]).then(function (rs) {
      var v = rs[0] && rs[0][0], c = rs[1];
      if (!v) return pinta(null);
      var meusP = c ? c.from("votos_pauta").select("votos").eq("votacao", v.id).then(function (r) { return (r.data || []).reduce(function (s, x) { return s + x.votos; }, 0); }) : Promise.resolve(0);
      return Promise.all([PC._rpcPublico("placar_pauta", { p_votacao: v.id }), meusP]).then(function (r2) { pinta(v, r2[0] || [], c, r2[1], msg); });
    }).catch(function () { box.innerHTML = '<p class="miudo">Não deu para carregar a votação agora.</p>'; });
  }
  carrega("");
})();
