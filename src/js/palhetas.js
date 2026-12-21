// Palhetas — a moeda dos jogos do Awhuuu! (Claude, 14/12/2026).
// Desenho: muse/entregas/2026-12-13-sistema-moedas-jukebox.md no awhuuu-cerebro (nome decidido pelo Evandro em 13/12: PALHETAS).
// Fase 1: o saldo mora no aparelho (localStorage). Sem conta, sem servidor. Nada essencial é pago.
// Regras:
//  - Só se ganha por feito de jogo (terminar, acertar, resolver, votar, voltar), nunca por tempo parado ou clique vazio.
//  - Teto global de 60 por dia (dia de Brasília). Passou disso, o jogo segue, mas para de pagar até o dia seguinte.
//  - Primeira vez em cada jogo paga 10, uma vez para sempre. Repetição paga o valor-base ou nada.
//  - Recorde só paga quando é recorde de verdade (o jogo é quem diz).
//  - Coisas únicas (um caso resolvido, um voto num duelo, um campeão confirmado) pagam uma vez por "chave".
// Na prévia (window.JOGO_PREVIA) o saldo é outro (prefixo awhuuu-previa-), para não misturar com o do site.
// Tabelas em TABELA_GANHO e TABELA_GASTO: mudar um valor é mudar uma linha.
(function () {
  "use strict";
  if (window.Palhetas) return;
  var PREVIA = !!window.JOGO_PREVIA;
  var CHAVE = (PREVIA ? "awhuuu-previa-" : "awhuuu-") + "palhetas";
  var TETO_DIA = 60;

  // id: { base, rotulo, teto_dia (vezes pagas por dia), unica (paga 1x por chave), bonus(ctx) }
  var TABELA_GANHO = {
    "estrada-corrida":  { base: 5, rotulo: "Corrida na Estrada 666", bonus: function (c) { return Math.min(5, Math.max(0, c.discos | 0)); } },
    "estrada-recorde":  { base: 10, rotulo: "Recorde na Estrada 666" },
    "show-acerto":      { base: 2, rotulo: "Acerto no Show do Morto-Vivo" },
    "show-fase":        { base: 0, rotulo: "Fase vencida no Show do Morto-Vivo", bonus: function (c) { return ({ inicial: 10, media: 20, final: 40 })[c.faixa] || 0; } },
    "detetive-caso":    { base: 25, rotulo: "Caso resolvido no Detetive Musical", unica: true },
    "detetive-perfeito":{ base: 10, rotulo: "Caso sem dica no Detetive Musical", unica: true },
    "detetive-caso-do-dia": { base: 10, rotulo: "Caso do Dia no Detetive Musical", teto_dia: 1 }, // proposta do Muse, sim do Evandro 14/12
    "roleta-premio":    { base: 0, rotulo: "Prêmio da Roleta da Matilha", bonus: function (c) { return Math.max(0, c.valor | 0); } }, // prêmio variável, sempre sob o teto do dia
    "roleta-missao":    { base: 0, rotulo: "Missão da Roleta cumprida", teto_dia: 3, bonus: function (c) { return Math.max(0, c.valor | 0); } }, // missões do dia da Roleta (v2, 14/12)
    "pinball-partida":  { base: 6, rotulo: "Partida no Pinball do Lobo", teto_dia: 2, bonus: function (c) { return Math.min(6, Math.floor((c.pontos | 0) / 1000)); } },
    "salto-partida":    { base: 8, rotulo: "Travessia no Salto do Lobo", teto_dia: 2, bonus: function (c) { return Math.min(6, c.discos | 0); } },
    "briga-vitoria":    { base: 10, rotulo: "Vitória na Briga da Matilha", teto_dia: 2 },
    "trunfo-vitoria":   { base: 10, rotulo: "Vitória no Trunfo da Matilha", teto_dia: 2 },
    "veste-acerto":     { base: 5, rotulo: "Look certo no Veste a Matilha", teto_dia: 3 },
    "memoria-par":      { base: 1, rotulo: "Par na Memória da Matilha", teto_dia: 16 },
    "memoria-partida":  { base: 5, rotulo: "Partida completa na Memória da Matilha", teto_dia: 2 },
    "copa-voto":        { base: 1, rotulo: "Voto na Copa do Rock", teto_dia: 4, unica: true },
    "copa-campeao":     { base: 15, rotulo: "Seu campeão venceu a Copa", unica: true },
    "ficha-lida":       { base: 2, rotulo: "Ficha de criatura lida", teto_dia: 1 },
    "primeira-vez":     { base: 10, rotulo: "Primeira partida", unica: true },
    "sequencia":        { base: 0, rotulo: "Voltou no dia seguinte", teto_dia: 1 }
  };
  // id: { preco, rotulo, tipo: "consumo" (some ao usar) | "permanente" (fica do jogador) }
  var TABELA_GASTO = {
    "jukebox-play":     { preco: 0, rotulo: "Tocar uma faixa no jukebox", tipo: "consumo" },
    "jukebox-rara":     { preco: 60, rotulo: "Destravar faixa rara", tipo: "permanente" },
    "titulo-perfil":    { preco: 300, rotulo: "Título no perfil", tipo: "permanente" },
    "cor-nome":         { preco: 200, rotulo: "Cor do nome", tipo: "permanente" },
    "papel-parede":     { preco: 100, rotulo: "Papel de parede da Matilha", tipo: "permanente" },
    "voto-copa":        { preco: 150, rotulo: "Voto especial da Copa", tipo: "permanente" },
    "estrada-continuar":{ preco: 15, rotulo: "Continuar na Estrada 666", tipo: "consumo" },
    "quadrinho-cap":    { preco: 45, rotulo: "Capítulo do quadrinho", tipo: "permanente" },
    "ficha-completa":   { preco: 30, rotulo: "Ficha completa de personagem", tipo: "permanente" },
    "arte-casa":        { preco: 20, rotulo: "Arte da casa para baixar", tipo: "permanente" },
    "moldura-lua":      { preco: 80, rotulo: "Moldura de lua cheia (30 dias)", tipo: "permanente" },  // ref = dia da compra (21/12/2026)
    "carteirinha":      { preco: 100, rotulo: "Carteirinha da Matilha", tipo: "permanente" },
    "detetive-dica":    { preco: 8, rotulo: "Dica extra no Detetive", tipo: "consumo" },
    "roleta-5":         { preco: 5, rotulo: "Ficha de 5 na Roleta da Matilha", tipo: "consumo" },
    "roleta-10":        { preco: 10, rotulo: "Ficha de 10 na Roleta da Matilha", tipo: "consumo" },
    "roleta-20":        { preco: 20, rotulo: "Ficha de 20 na Roleta da Matilha", tipo: "consumo" }
  };
  // Nomes dos jogos para "primeira vez" (só estes pagam; jogo novo entra aqui com a linha dele aprovada).
  var JOGOS = { "estrada-666": "Estrada 666", "show-morto-vivo": "Show do Morto-Vivo", "detetive-musical": "Detetive Musical", "copa-do-rock": "Copa do Rock", "memoria-matilha": "Memória da Matilha", "roleta-matilha": "Roleta da Matilha", "pinball-lobo": "Pinball do Lobo", "salto-lobo": "Salto do Lobo", "briga-matilha": "Briga da Matilha", "trunfo-matilha": "Trunfo da Matilha" }; // clássicos entram em 15/12 (escolha deixada ao Claude pelo Evandro; teto do dia igual)

  function hojeBR(t) { return new Date((t || Date.now()) - 3 * 3600e3).toISOString().slice(0, 10); }
  function diasEntre(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
  function vazio() { return { v: 1, saldo: 0, total: 0, dia: hojeBR(), ganhoDia: 0, vezesDia: {}, chaves: {}, destraves: {}, seq: { ult: "", dias: 0 }, extrato: [] }; }
  function le() {
    var e; try { e = JSON.parse(localStorage.getItem(CHAVE) || "null"); } catch (x) { e = null; }
    if (!e || typeof e !== "object" || e.v !== 1) e = vazio();
    e.saldo = Math.max(0, e.saldo | 0);
    if (e.dia !== hojeBR()) { e.dia = hojeBR(); e.ganhoDia = 0; e.vezesDia = {}; }
    return e;
  }
  function grava(e) { try { localStorage.setItem(CHAVE, JSON.stringify(e)); } catch (x) {} avisa(e); }
  function anota(e, q, rotulo) { e.extrato.unshift({ q: q, r: rotulo, t: Date.now() }); if (e.extrato.length > 40) e.extrato.length = 40; }

  var ouvintes = [];
  // Fila para a Conta da Matilha (0006, Claude 14/12): com conta ligada neste aparelho, cada ganho e gasto
  // vira um evento que o conta-sync.js manda ao servidor (ganhar/gastar), que confere as regras e manda no saldo.
  // Sem conta, nada entra na fila. Na prévia, nunca.
  var FILA = "awhuuu-fila-conta", ATIVA = "awhuuu-conta-ativa";
  function enfileira(ev) {
    if (PREVIA) return;
    try {
      if (!localStorage.getItem(ATIVA)) return;
      var f = JSON.parse(localStorage.getItem(FILA) || "[]");
      ev.id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
      f.push(ev); if (f.length > 200) f = f.slice(-200);
      localStorage.setItem(FILA, JSON.stringify(f));
    } catch (x) {}
  }
  function avisa(e) { ouvintes.forEach(function (f) { try { f(e.saldo, e); } catch (x) {} }); }
  window.addEventListener("storage", function (ev) { if (ev.key === CHAVE) avisa(le()); });

  // Paga uma ação. ctx: { chave, discos, faixa, jogo, silencio }. Devolve { pago, motivo }.
  function ganha(acao, ctx) {
    ctx = ctx || {};
    var r = TABELA_GANHO[acao]; if (!r) return { pago: 0, motivo: "acao-desconhecida" };
    var e = le();
    var uk = r.unica ? acao + ":" + (ctx.chave || "") : null;
    if (uk && e.chaves[uk]) return { pago: 0, motivo: "ja-pago" };
    if (r.teto_dia && (e.vezesDia[acao] || 0) >= r.teto_dia) return { pago: 0, motivo: "teto-da-acao" };
    var q = r.base + (r.bonus ? r.bonus(ctx) : 0);
    if (acao === "sequencia") q = ctx.valor | 0;
    if (q <= 0) return { pago: 0, motivo: "zero" };
    // vai para a conta antes do teto local: o teto que vale para a conta é o do servidor.
    // O prêmio da roleta não entra: com conta, quem gira é o servidor (girar_roleta).
    // A Roleta Bônus (fim de partida) vai ao servidor como "roleta-bonus"; a Roleta da Matilha logada já sorteia no servidor.
    if (acao === "roleta-premio" && ctx.bonus) enfileira({ k: "g", acao: "roleta-bonus", ref: null, valor: q });
    else if (acao !== "roleta-premio" && !ctx.servidor) enfileira({ k: "g", acao: acao, ref: ctx.chave || null, valor: q });
    var resta = TETO_DIA - e.ganhoDia;
    if (resta <= 0) return { pago: 0, motivo: "teto-do-dia" };
    q = Math.min(q, resta);
    e.saldo += q; e.total += q; e.ganhoDia += q;
    e.vezesDia[acao] = (e.vezesDia[acao] || 0) + 1;
    if (uk) e.chaves[uk] = hojeBR();
    anota(e, q, ctx.rotulo || r.rotulo);
    grava(e);
    if (!ctx.silencio) aviso("+" + q, ctx.rotulo || r.rotulo, e.ganhoDia >= TETO_DIA);
    return { pago: q, motivo: "ok", rotulo: ctx.rotulo || r.rotulo, teto: e.ganhoDia >= TETO_DIA };
  }

  // Chamado ao fim de cada partida de qualquer jogo: paga a primeira vez no jogo e a sequência de dias.
  // Não paga por abrir página: só quem termina uma partida.
  function partida(jogo, opc) {
    var res = [], sil = !!(opc && opc.silencio), e0 = le();
    e0.jogados = e0.jogados || {}; if (!e0.jogados[jogo]) { e0.jogados[jogo] = hojeBR(); grava(e0); }
    if (JOGOS[jogo]) res.push(ganha("primeira-vez", { chave: jogo, rotulo: "Primeira partida: " + JOGOS[jogo], silencio: sil }));
    var e = le(), h = hojeBR();
    if (e.seq.ult !== h) {
      var d = e.seq.ult ? diasEntre(e.seq.ult, h) : 0;
      e.seq.dias = d === 1 ? e.seq.dias + 1 : 1; e.seq.ult = h; grava(e);
      // 2º dia seguido: 3; +1 por dia; teto de 9 por dia.
      if (e.seq.dias >= 2) res.push(ganha("sequencia", { valor: Math.min(9, 3 + (e.seq.dias - 2)), rotulo: e.seq.dias + "º dia seguido jogando", silencio: sil }));
    }
    return res;
  }

  // Junta vários ganhos de um fim de partida num aviso só. lista: resultados de ganha()/partida().
  function resumo(lista) {
    var pagos = [], tot = 0, teto = false, barrado = false;
    (lista || []).forEach(function (r) { if (!r) return; if (r.pago > 0) { tot += r.pago; pagos.push(r.rotulo); if (r.teto) teto = true; } else if (r.motivo === "teto-do-dia") barrado = true; });
    if (tot > 0) aviso("+" + tot, pagos.join(" · "), teto);
    else if (barrado) aviso("", "O teto de hoje já foi. O jogo segue, as palhetas voltam amanhã.", false);
    return tot;
  }
  // Texto curto dos bônus de fim de partida (primeira vez, sequência) para a caixa de fim do jogo.
  function bonusTexto(lista) {
    var tot = 0, nomes = [];
    (lista || []).forEach(function (r) { if (r && r.pago > 0) { tot += r.pago; nomes.push(r.rotulo); } });
    return tot > 0 ? " Mais " + tot + " de bônus (" + nomes.join(", ").replace(/[<>&]/g, "") + ")." : "";
  }
  function pode(item) { var g = TABELA_GASTO[item]; return !!g && le().saldo >= g.preco; }
  function tem(item, id) { return !!le().destraves[item + ":" + id]; }
  // Gasta. item da TABELA_GASTO, id para os permanentes (qual faixa, qual capítulo). Devolve true/false.
  function gasta(item, id, rotulo) {
    var g = TABELA_GASTO[item]; if (!g) return false;
    var e = le();
    if (g.tipo === "permanente" && e.destraves[item + ":" + id]) return true; // já é seu
    if (e.saldo < g.preco) return false;
    if (!/^roleta-/.test(item)) enfileira({ k: "s", item: item, ref: id == null ? null : String(id) });
    e.saldo -= g.preco;
    if (g.tipo === "permanente") e.destraves[item + ":" + id] = hojeBR();
    if (g.preco > 0) anota(e, -g.preco, rotulo || g.rotulo);
    grava(e);
    if (g.preco > 0) aviso("−" + g.preco, rotulo || g.rotulo, false);
    return true;
  }

  // ——— interface mínima: selo com o saldo e aviso de ganho. O objeto visual da palheta é do Muse. ———
  // Quando o Muse entregar o ícone, basta definir window.PALHETA_ICONE = "/img/palheta.webp" antes deste script.
  function icone() { return window.PALHETA_ICONE ? '<img class="plt-ico" src="' + window.PALHETA_ICONE + '" alt="" width="18" height="18">' : ""; }
  function nome(n) { return n === 1 ? "palheta" : "palhetas"; }
  function selo(el) {
    if (!el) return;
    el.classList.add("plt-selo");
    var pinta = function (s) { el.innerHTML = icone() + "<b>" + s + "</b> " + nome(s); el.setAttribute("aria-label", "Seu saldo: " + s + " " + nome(s)); };
    pinta(le().saldo); ouvintes.push(pinta);
  }
  var caixa = null, timer = 0;
  function aviso(q, rotulo, bateuTeto) {
    if (!document.body) return;
    if (!caixa) { caixa = document.createElement("div"); caixa.className = "plt-aviso"; caixa.setAttribute("role", "status"); caixa.setAttribute("aria-live", "polite"); document.body.appendChild(caixa); }
    caixa.innerHTML = icone() + "<b>" + q + "</b> " + rotulo.replace(/[<>&]/g, "") + (bateuTeto ? "<small>Você chegou ao teto de hoje (" + TETO_DIA + "). Amanhã tem mais.</small>" : "");
    caixa.classList.remove("some"); void caixa.offsetWidth; caixa.classList.add("mostra");
    clearTimeout(timer); timer = setTimeout(function () { caixa.classList.remove("mostra"); caixa.classList.add("some"); }, 2600);
  }
  function auto() { Array.prototype.forEach.call(document.querySelectorAll("[data-palhetas]"), selo); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();

  window.Palhetas = {
    previa: PREVIA, TETO_DIA: TETO_DIA, TABELA_GANHO: TABELA_GANHO, TABELA_GASTO: TABELA_GASTO, JOGOS: JOGOS,
    saldo: function () { return le().saldo; },
    estado: function () { var e = le(); return { saldo: e.saldo, total: e.total, ganhoHoje: e.ganhoDia, teto: TETO_DIA, sequencia: e.seq.ult === hojeBR() || diasEntre(e.seq.ult || hojeBR(), hojeBR()) === 1 ? e.seq.dias : 0, extrato: e.extrato.slice(), destraves: Object.keys(e.destraves) }; },
    ganha: ganha, partida: partida, resumo: resumo, bonusTexto: bonusTexto, pode: pode, gasta: gasta, tem: tem,
    jogou: function (jogo) { var e = le(); return !!((e.jogados && e.jogados[jogo]) || e.chaves["primeira-vez:" + jogo]); },
    preco: function (item) { var g = TABELA_GASTO[item]; return g ? g.preco : null; },
    selo: selo, aviso: aviso, ouve: function (f) { ouvintes.push(f); },
    _hoje: hojeBR
  };
})();
