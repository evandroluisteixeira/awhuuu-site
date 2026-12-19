// Servidor de mentira para a PRÉVIA das palhetas do conteúdo (Claude Duet, 19/12/2026).
// Só carrega com ?previa-palhetas=1. Imita as regras da 0010 com tempos curtos (matéria: 8 s; episódio: 80% de verdade),
// guarda tudo no sessionStorage (some ao fechar a aba) e nunca fala com o banco.
// Ver como visitante: ?previa-palhetas=1&sem-conta=1
(function () {
  "use strict";
  if (!/[?&]previa-palhetas=1/.test(location.search)) return;
  var SEM_CONTA = /[?&]sem-conta=1/.test(location.search), K = "awhuuu-previa-conteudo";
  var PERGUNTAS = {
    "materia:/rota-666/the-doors-60-anos/": { pergunta: "Em setembro de 1967, o disco dos Doors parou no nº 2 da Billboard. Quem estava no nº 1?", opcoes: ["Sgt. Pepper's, dos Beatles", "Pet Sounds, dos Beach Boys", "Are You Experienced, de Jimi Hendrix"], certa: 0 },
    "materia:/hora-do-lobo/peter-steele-65-anos/": { pergunta: "Onde Peter Steele contou que nasceu a música \"Black No. 1\"?", opcoes: ["Num camarim em Londres", "Na fila de um caminhão de lixo, no Brooklyn", "Numa igreja abandonada em Nova Jersey"], certa: 1 },
    "materia:/hora-do-lobo/bowie-80-anos/": { pergunta: "Quanto tempo depois de lançar Blackstar Bowie morreu?", opcoes: ["Dois dias", "Uma semana", "Um mês"], certa: 0 }
  };
  var PAUTA = { "materia:/rota-666/the-doors-60-anos/": "doors-60", "episodio:1": "doors-60", "tirinha:doors-60": "doors-60" };
  var VOTACAO = { id: "previa", titulo: "Qual história sai na semana que vem?", max_votos: 3,
    abre_em: new Date(Date.now() - 3600e3).toISOString(), fecha_em: new Date(Date.now() + 2 * 864e5).toISOString(),
    opcoes: [{ id: "a", titulo: "Pauta A (exemplo)", texto: "Aqui entra a linha fina da pauta que a operação propõe na sexta." },
             { id: "b", titulo: "Pauta B (exemplo)", texto: "Editoria e um gancho de uma linha." },
             { id: "c", titulo: "Pauta C (exemplo)", texto: "Editoria e um gancho de uma linha." }] };
  function le() { try { return JSON.parse(sessionStorage.getItem(K)) || null; } catch (e) { return null; } }
  var s = le() || { saldo: 20, dia: 0, l: {}, selos: [], votos: {}, nd: false, placar: { a: 4, b: 2, c: 1 } };
  function grava() { try { sessionStorage.setItem(K, JSON.stringify(s)); } catch (e) {} }
  function paga(q) { var v = Math.min(q, 60 - s.dia); if (v > 0) { s.saldo += v; s.dia += v; } grava(); return Math.max(0, v); }
  function ok(d) { return Promise.resolve({ data: d, error: null }); }
  var MIN = function (ref) { return ref.indexOf("materia:") === 0 ? 8 : ref.indexOf("tirinha:") === 0 ? 5 : 30; };
  function trilha(ref) {
    var p = PAUTA[ref]; if (!p) return null;
    var refs = Object.keys(PAUTA).filter(function (r) { return PAUTA[r] === p; });
    var feitos = refs.filter(function (r) { return s.l[r] && s.l[r].fim; }).length;
    if (feitos < refs.length) return { pauta: p, feitos: feitos, total: refs.length };
    if (s.selos.indexOf("pauta:" + p) >= 0) return null;
    s.selos.push("pauta:" + p); return { pauta: p, feitos: feitos, total: refs.length, completa: true, selo: "The Doors 60", pago: paga(10) };
  }
  var F = {
    abrir_conteudo: function (a) {
      var l = s.l[a.p_ref] = s.l[a.p_ref] || { ab: Date.now() }; grava();
      return { ok: true, concluido: !!l.fim, respondeu: l.resp != null, falta_s: Math.max(0, MIN(a.p_ref) - Math.floor((Date.now() - l.ab) / 1000)) };
    },
    concluir_conteudo: function (a) {
      var l = s.l[a.p_ref]; if (!l) return { pago: 0, motivo: "nao-abriu" };
      if (l.fim) return { pago: 0, motivo: "ja-pago" };
      var falta = MIN(a.p_ref) - Math.floor((Date.now() - l.ab) / 1000);
      if (falta > 0) return { pago: 0, motivo: "cedo-demais", falta_s: falta };
      l.fim = Date.now();
      var v = paga(a.p_ref.indexOf("materia:") === 0 ? 5 : a.p_ref.indexOf("episodio:") === 0 ? 8 : 2);
      return { pago: v, motivo: v ? "ok" : "teto-do-dia", trilha: trilha(a.p_ref), saldo: s.saldo };
    },
    pergunta_da_materia: function (a) {
      var q = PERGUNTAS[a.p_ref] || { pergunta: "Pergunta de exemplo: em que ano saiu o disco desta matéria?", opcoes: ["1967", "1977", "1987"], certa: 0 };
      var l = s.l[a.p_ref] || {};
      return { pergunta: q.pergunta, opcoes: q.opcoes, concluido: !!l.fim, resposta: SEM_CONTA ? null : (l.resp == null ? null : l.resp), certa: (!SEM_CONTA && l.resp != null) ? q.certa : null };
    },
    responder_pergunta: function (a) {
      var q = PERGUNTAS[a.p_ref] || { certa: 0 }, l = s.l[a.p_ref];
      if (!l || !l.fim) return { ok: false, motivo: "leia-antes" };
      if (l.resp != null) return { ok: false, motivo: "ja-respondeu", resposta: l.resp, certa: q.certa };
      l.resp = a.p_opcao; grava(); var acertou = a.p_opcao === q.certa;
      return { ok: true, acertou: acertou, certa: q.certa, pago: acertou ? paga(3) : 0, motivo: acertou ? "ok" : "errou", saldo: s.saldo };
    },
    ganhar: function (a) { if (a.p_acao !== "neste-dia" || s.nd) return { pago: 0, motivo: "teto-da-acao" }; s.nd = true; return { pago: paga(1), motivo: "ok" }; },
    votar_pauta: function (a) {
      var meus = Object.keys(s.votos).reduce(function (t, k) { return t + s.votos[k]; }, 0);
      if (meus >= 3) return { ok: false, motivo: "limite-de-votos" };
      if (s.saldo < 5) return { ok: false, motivo: "saldo-insuficiente" };
      s.saldo -= 5; s.votos[a.p_opcao] = (s.votos[a.p_opcao] || 0) + 1; s.placar[a.p_opcao] = (s.placar[a.p_opcao] || 0) + 1; grava();
      return { ok: true, motivo: "ok", saldo: s.saldo, meus: meus + 1, max: 3 };
    },
    placar_pauta: function () { return ["a", "b", "c"].map(function (k) { return { opcao: k, votos: s.placar[k] || 0, pessoas: s.placar[k] || 0 }; }); }
  };
  window.PalhetasPrevia = {
    auth: { getSession: function () { return ok({ session: SEM_CONTA ? null : { user: { id: "previa" } } }); } },
    rpc: function (nome, args) { return F[nome] ? ok(F[nome](args || {})) : Promise.resolve({ data: null, error: { message: "sem " + nome } }); },
    from: function () { var q = { select: function () { return q; }, eq: function () { return q; },
      then: function (f) { return ok(Object.keys(s.votos).map(function (k) { return { votos: s.votos[k] }; })).then(f); } }; return q; },
    votacoesAbertas: function () { return Promise.resolve([VOTACAO]); },
    estado: function () { return s; }
  };
  // faixa de aviso: deixa claro que é prévia e mostra o saldo de mentira
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.createElement("div"); b.className = "pltc-faixa-previa";
    b.innerHTML = "PRÉVIA das palhetas do conteúdo · nada aqui vale de verdade · saldo de teste: <b id='pltc-saldo-previa'>" + s.saldo + "</b>";
    document.body.insertBefore(b, document.body.firstChild);
    setInterval(function () { var e = document.getElementById("pltc-saldo-previa"); if (e) e.textContent = s.saldo; }, 1000);
  });
})();
