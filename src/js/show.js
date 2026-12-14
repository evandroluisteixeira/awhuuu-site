// Show do Morto-Vivo — motor do quiz (Claude, 14/12/2026).
// Desenho: muse/entregas/2026-12-13-ideias-repensar-jogos-evandro.md (formato) e
// muse/entregas/2026-12-13-show-banco-questoes-v1.md + show-questoes-v1.json (banco e regras), no awhuuu-cerebro.
// Regras do banco: 15 perguntas em 3 fases de 5 (fase 1 dificuldades 1-2, fase 2 a 3, final 4-5);
// tempo por fase 30/25/20 s; nunca repete pergunta na partida; embaralha as alternativas a cada exibição;
// explicação depois da resposta, na voz do apresentador; Palhetas: 2 por acerto + 10/20/40 por fase vencida.
// Premiação crescente (escada de pontos): errar ou deixar o tempo acabar leva o último MARCO garantido
// (fim da fase 1 e da fase 2); "Parar" antes de responder leva o que já ganhou.
// Espaços para o Muse (sem código): window.SHOW_ARTE { apresentador }, window.SHOW_SONS { tensao, climax, vinheta },
// window.SHOW_FALAS (substitui falas), window.SHOW_AJUDAS (lista de ajudas ligadas: 'cartas', 'pular'; padrão as duas, decisão do Evandro 14/12).
(function () {
  "use strict";
  var box = document.getElementById("show"), K = window.AwKit, P = window.Palhetas;
  var BANCO = window.SHOW_Q;
  if (!box || !BANCO || !BANCO.questoes) return;
  var PREVIA = !!window.JOGO_PREVIA;
  var PFX = PREVIA ? "awhuuu-previa-show-" : "awhuuu-show-";
  var JOGO = "show-morto-vivo";
  var reduz = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var e_ = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ler = function (k) { try { return localStorage.getItem(PFX + k); } catch (e) { return null; } };
  var grava = function (k, v) { try { localStorage.setItem(PFX + k, v); } catch (e) {} };

  // ---------- regras (mudar um valor = mudar uma linha) ----------
  var FASES = [
    { nome: "Fase 1", dif: [1, 2], seg: 30, faixa: "inicial" },
    { nome: "Fase 2", dif: [3], seg: 25, faixa: "media" },
    { nome: "Fase final", dif: [4, 5], seg: 20, faixa: "final" }
  ];
  var POR_FASE = 5, TOTAL = FASES.length * POR_FASE;
  var ESCADA = [100, 200, 300, 500, 1000, 2000, 3000, 5000, 7500, 10000, 15000, 25000, 40000, 60000, 100000];
  var regras = BANCO.regras_de_uso || {};
  if (regras.tempo_segundos_por_fase && regras.tempo_segundos_por_fase.length === FASES.length) {
    FASES.forEach(function (f, k) { f.seg = +regras.tempo_segundos_por_fase[k] || f.seg; });
  }
  function marco(i) { // pontos garantidos antes da pergunta i (0..14)
    var f = Math.floor(i / POR_FASE); return f === 0 ? 0 : ESCADA[f * POR_FASE - 1];
  }
  var ARTE = window.SHOW_ARTE || {};
  var RETRATO = ARTE.apresentador || "/img/personagens/morto-vivo.webp";
  // Falas: as do Muse (banco v1) + provisórias marcadas, até o Muse escrever (pedido em muse/pedidos).
  var FALAS = {
    abertura: "Boa noite. Eu sou o Morto-Vivo, e este é o meu show. Quinze perguntas entre você e a glória — eu, pessoalmente, já não tenho pressa nenhuma.",
    acerto: "Correto. A plateia dos mortos aplaude — do jeito dela.",
    erro: "Não foi dessa vez. Mas repare: até eu aprendi alguma coisa morrendo.",
    final: "A pergunta final. O relógio corre pra você. Pra mim, ele parou faz tempo.",
    vitoria: "Você venceu o show. Leve suas Palhetas — e volte, que a eternidade é longa e eu gosto de companhia.",
    // provisórias (Claude):
    tempo: "O tempo acabou. Acontece com os vivos o tempo todo.",
    parar: "Saiu na hora certa. Quem sabe a hora de deixar o palco volta pro bis.",
    fase: "Fim da fase. Esses pontos já são seus: nem a morte tira.",
    pergunta: "Valendo. Sem pressa… mas com relógio."
  };
  var F = window.SHOW_FALAS || {}; Object.keys(F).forEach(function (k) { if (F[k]) FALAS[k] = F[k]; });

  // ---------- ajudas (ligadas pelo Evandro em 14/12; window.SHOW_AJUDAS = [] desliga) ----------
  var AJUDAS_DEF = {
    cartas: { rotulo: "Riscar duas", desc: "Tira duas alternativas erradas", usa: function () { riscaDuas(); } },
    pular: { rotulo: "Trocar pergunta", desc: "Troca por outra da mesma dificuldade", usa: function () { trocaPergunta(); } }
  };
  var AJUDAS = (window.SHOW_AJUDAS || ["cartas", "pular"]).filter(function (k) { return AJUDAS_DEF[k]; });

  // ---------- som: trilha do Muse se houver; efeitos do kit ----------
  var SONS = window.SHOW_SONS || {}, faixa = null, faixaNome = "";
  function mudo() { try { return localStorage.getItem("awhuuu-som") === "0"; } catch (e) { return false; } }
  function trilha(nome) {
    if (faixaNome === nome && faixa && !faixa.paused) return;
    paraTrilha();
    if (!nome || !SONS[nome] || mudo()) return;
    try { faixa = new Audio(SONS[nome]); faixa.loop = nome !== "vinheta"; faixa.volume = (typeof vozAtual !== "undefined" && vozAtual && !vozAtual.paused && !vozAtual.ended) ? 0.14 : 0.5; faixaNome = nome; var p = faixa.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { faixa = null; }
  }
  function paraTrilha() { if (faixa) { try { faixa.pause(); } catch (e) {} } faixa = null; faixaNome = ""; }
  var som = function (n) { if (K) K.som(n); }, vibra = function (p) { if (K) K.vibra(p); };
  document.addEventListener("click", function (ev) { if (ev.target && ev.target.id === "kit-som") setTimeout(function () { if (mudo()) paraTrilha(); }, 0); });
  // voz do apresentador (áudios do Muse, 14/12): cada fala-chave toca a sua
  var VOZ = window.SHOW_VOZ || {}, vozAtual = null;
  // a trilha abaixa enquanto ele fala (ducking, pedido do Evandro 14/12: a voz ficava baixa com a trilha)
  function preparaVoz(a) {
    if (faixa) { try { faixa.volume = 0.14; } catch (e) {} }
    a.onended = function () { if (vozAtual === a && faixa) { try { faixa.volume = 0.5; } catch (e) {} } };
  }
  function tocaVoz(chave) {
    var u = VOZ[chave]; if (!u || mudo()) return;
    try { if (vozAtual) vozAtual.pause(); vozAtual = new Audio(u); vozAtual.volume = 1.0; preparaVoz(vozAtual); var pr = vozAtual.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  // voz lendo a pergunta em si (áudio por id: /audio/perguntas/<id>.mp3)
  function tocaPergunta(id) {
    if (mudo()) return;
    try { if (vozAtual) vozAtual.pause(); vozAtual = new Audio("/audio/perguntas/" + id + ".mp3"); vozAtual.volume = 1.0; preparaVoz(vozAtual); var pr = vozAtual.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  // tic-tac do relógio (arquivo do Muse já no site: /audio/show-tic-tac.mp3)
  function ticTac() {
    if (!SONS.tictac || mudo()) return;
    try { var t = new Audio(SONS.tictac); t.volume = 0.55; var pr = t.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }

  // ---------- sorteio: sem repetir na partida e preferindo as que a pessoa não viu há pouco ----------
  function vistas() { try { return JSON.parse(ler("vistas")) || []; } catch (e) { return []; } }
  function embaralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sorteia(dif, n, fora) {
    var v = vistas(), pool = BANCO.questoes.filter(function (q) { return dif.indexOf(+q.dificuldade) >= 0 && fora.indexOf(q.id) < 0; });
    var novas = embaralha(pool.filter(function (q) { return v.indexOf(q.id) < 0; })), velhas = embaralha(pool.filter(function (q) { return v.indexOf(q.id) >= 0; }));
    if (dif.length > 1) novas.sort(function (a, b) { return a.dificuldade - b.dificuldade; }); // dentro da fase, a mais fácil vem antes
    return novas.concat(velhas).slice(0, n);
  }
  function anotaVista(id) { var v = vistas().filter(function (x) { return x !== id; }); v.push(id); if (v.length > 45) v = v.slice(-45); grava("vistas", JSON.stringify(v)); }

  // ---------- estado ----------
  var est = {};
  function novo() {
    paraRelogio();
    var usadas = [], lista = [];
    FASES.forEach(function (f) { var s = sorteia(f.dif, POR_FASE, usadas); s.forEach(function (q) { usadas.push(q.id); }); lista = lista.concat(s); });
    est = { lista: lista, i: 0, certas: 0, ganho: 0, modo: "abertura", ajudas: {}, palhetas: [], t0: 0, tick: null, fim: null, ordem: null };
  }

  // ---------- telas ----------
  function escadaHTML() {
    var h = '<ol class="sh-escada" aria-label="Escada de prêmios">';
    for (var k = TOTAL - 1; k >= 0; k--) {
      var cls = [];
      if (k === est.i && est.modo !== "abertura" && est.modo !== "fim") cls.push("atual");
      if (k < est.i) cls.push("feita");
      if ((k + 1) % POR_FASE === 0) cls.push("marco");
      h += '<li class="' + cls.join(" ") + '"><span class="n">' + (k + 1) + '</span><span class="v">' + fmt(ESCADA[k]) + "</span></li>";
    }
    return h + "</ol>";
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function palco(conteudo, fala, humor, chaveVoz) {
    if (chaveVoz) tocaVoz(chaveVoz);
    box.innerHTML =
      '<div class="sh-palco">' +
        '<div class="sh-apres ' + (humor || "") + '"><img src="' + e_(RETRATO) + '" alt="O Morto-Vivo, apresentador do show" width="400" height="800">' +
          '<p class="sh-fala" aria-live="polite"><b>Morto-Vivo:</b> ' + e_(fala || "") + "</p></div>" +
        '<div class="sh-centro">' + conteudo + "</div>" +
        '<div class="sh-lado">' + escadaHTML() + "</div>" +
      "</div>";
  }

  function abertura() {
    novo(); paraTrilha();
    var rec = +(ler("recorde") || 0);
    palco(
      '<p class="rotulo">O programa de perguntas da casa</p>' +
      '<h2 class="sh-tit">Quinze perguntas. Três fases. Um relógio.</h2>' +
      '<ul class="sh-regras">' +
        "<li><b>Fase 1</b> · perguntas fáceis · " + FASES[0].seg + " s cada</li>" +
        "<li><b>Fase 2</b> · médias · " + FASES[1].seg + " s · fechar a fase 1 garante " + fmt(ESCADA[4]) + " pontos</li>" +
        "<li><b>Fase final</b> · difíceis · " + FASES[2].seg + " s · fechar a fase 2 garante " + fmt(ESCADA[9]) + "</li>" +
        "<li>Errou ou o tempo acabou: você leva o último marco. Antes de responder, pode <b>parar</b> e levar o que já ganhou.</li>" +
        "<li>Cada acerto vale 2 palhetas; cada fase vencida, 10, 20 e 40.</li>" +
      "</ul>" +
      (rec ? '<p class="miudo">Seu recorde: ' + fmt(rec) + " pontos.</p>" : "") +
      '<p><button type="button" class="botao" id="sh-comeca">Começar o show</button></p>' +
      '<p class="miudo">Teclas: 1 a 4 (ou A a D) respondem · P para parar · Enter segue.</p>',
      FALAS.abertura, "fala", "abertura");
    var b = document.getElementById("sh-comeca"); b.onclick = function () { som("escolha"); pergunta(); }; b.focus();
  }

  function pergunta(semSuspense) {
    var i0 = est.i;
    if (!est.lista[i0]) return fim("venceu");
    if (!semSuspense && !reduz) {
      // suspense pedido pelo Evandro (14/12): segura a pergunta, relógio parado
      est.modo = "suspense"; paraRelogio();
      var chave = i0 === TOTAL - 1 ? "final" : (i0 % POR_FASE === 0 && i0 > 0 ? "fase" : "pergunta");
      palco('<div class="sh-suspense" aria-live="polite"><p class="passo">Pergunta ' + (i0 + 1) + ' de ' + TOTAL + '</p>' +
        '<p class="sh-valendo-grande">Valendo <b>' + fmt(ESCADA[i0]) + '</b> pontos…</p></div>',
        FALAS[chave], "fala", chave);
      trilha(Math.floor(i0 / POR_FASE) === FASES.length - 1 ? "climax" : "tensao");
      setTimeout(function () { if (est.modo === "suspense" && est.i === i0) mostraPergunta(); }, 1600);
      return;
    }
    mostraPergunta();
  }
  function mostraPergunta() {
    var i = est.i, f = FASES[Math.floor(i / POR_FASE)], q = est.lista[i];
    if (!q) return fim("venceu");
    est.modo = "pergunta"; est.q = q; est.ordem = embaralha([0, 1, 2, 3]); est.riscadas = [];
    anotaVista(q.id);
    var valendo = ESCADA[i], seErrar = marco(i), seParar = i ? ESCADA[i - 1] : 0;
    var aj = AJUDAS.length ? '<p class="sh-ajudas">' + AJUDAS.map(function (k) {
      var d = AJUDAS_DEF[k]; return '<button type="button" class="sh-ajuda" data-ajuda="' + k + '"' + (est.ajudas[k] ? " disabled" : "") + ' title="' + e_(d.desc) + '">' + e_(d.rotulo) + (est.ajudas[k] ? " (usada)" : "") + "</button>";
    }).join("") + "</p>" : "";
    palco(
      '<div class="sh-topo"><p class="passo">' + e_(f.nome) + " · pergunta " + (i + 1) + " de " + TOTAL + "</p>" +
        '<p class="sh-valendo">Valendo <b>' + fmt(valendo) + "</b></p></div>" +
      '<div class="sh-relogio" aria-hidden="true"><span id="sh-barra"></span></div><p class="sh-seg" id="sh-seg" aria-hidden="true"></p>' +
      '<div class="sh-cena"><h2>' + e_(q.pergunta) + '</h2><div class="opcoes sh-opcoes">' +
        est.ordem.map(function (k, n) { return '<button type="button" class="opcao sh-op" data-k="' + k + '"><span class="sh-letra">' + "ABCD"[n] + "</span> " + e_(q.alternativas[k]) + "</button>"; }).join("") +
      "</div></div>" + aj +
      '<p class="sh-trinca"><span>Se errar: <b>' + fmt(seErrar) + '</b></span><span>Se parar: <b>' + fmt(seParar) + '</b></span><span>Se acertar: <b>' + fmt(valendo) + "</b></span></p>" +
      '<p><button type="button" class="botao contorno sh-parar" id="sh-parar">Parar e levar ' + fmt(seParar) + " pontos</button></p>",
      i === TOTAL - 1 ? FALAS.final : (i % POR_FASE === 0 && i > 0 ? FALAS.fase : FALAS.pergunta), "fala");
    // (a voz dessa fala já tocou no suspense; sem suspense, toca agora)
    if (reduz) tocaVoz(i === TOTAL - 1 ? "final" : (i % POR_FASE === 0 && i > 0 ? "fase" : "pergunta"));
    // e o Morto-Vivo lê a pergunta (um respiro depois da fala de abertura dela)
    var qLida = q;
    setTimeout(function () { if (est.modo === "pergunta" && est.q === qLida) tocaPergunta(qLida.id); }, 400);
    box.querySelectorAll(".sh-op").forEach(function (b) { b.onclick = function () { escolhe(b); }; });
    box.querySelectorAll(".sh-ajuda").forEach(function (b) { b.onclick = function () { usaAjuda(b.dataset.ajuda); }; });
    document.getElementById("sh-parar").onclick = parar;
    box.querySelector(".sh-op").focus();
    trilha(Math.floor(i / POR_FASE) === FASES.length - 1 ? "climax" : "tensao");
    est.seg = f.seg; est.t0 = Date.now(); est.ultSeg = null; paraRelogio(); anda(); est.tick = setInterval(anda, 100);
  }
  function paraRelogio() { if (est && est.tick) { clearInterval(est.tick); est.tick = null; } }
  function resta() { return Math.max(0, est.seg - (Date.now() - est.t0) / 1000); }
  function anda() {
    var b = document.getElementById("sh-barra"), s = document.getElementById("sh-seg");
    if (!b || est.modo !== "pergunta") return paraRelogio();
    var r = resta(), fr = r / est.seg, inteiro = Math.ceil(r);
    b.style.width = (fr * 100).toFixed(1) + "%"; b.className = fr < 0.25 ? "fim" : fr < 0.5 ? "meio" : "";
    if (s) s.textContent = inteiro + " s";
    if (inteiro !== est.ultSeg) { est.ultSeg = inteiro; if (inteiro <= 10 && inteiro > 0) { ticTac(); if (inteiro <= 5 && s) s.className = "sh-seg quente"; } }
    if (r <= 0) { paraRelogio(); estoura(); }
  }

  function escolhe(b) {
    if (est.modo !== "pergunta") return;
    est.modo = "travou"; paraRelogio();
    box.querySelectorAll(".sh-op, .sh-ajuda, #sh-parar").forEach(function (x) { x.disabled = true; });
    b.classList.add("sh-travada"); som("escolha");
    setTimeout(function () { revela(b); }, reduz ? 250 : 900);
  }
  function estoura() {
    if (est.modo !== "pergunta") return;
    est.modo = "travou";
    box.querySelectorAll(".sh-op, .sh-ajuda, #sh-parar").forEach(function (x) { x.disabled = true; });
    revela(null);
  }
  function revela(b) {
    var q = est.q, ok = !!b && +b.dataset.k === +q.correta, i = est.i;
    est.modo = "revela";
    box.querySelectorAll(".sh-op").forEach(function (x) { if (+x.dataset.k === +q.correta) x.classList.add("certa"); });
    if (b && !ok) b.classList.add("errada");
    var fala, humor, seguir, rotulo;
    if (ok) {
      est.certas++; est.ganho = ESCADA[i];
      if (P) est.palhetas.push(P.ganha("show-acerto", { silencio: true }));
      som(i === TOTAL - 1 ? "vitoria" : "acerto"); vibra(15); b.classList.add("kit-pulso");
      var fechaFase = (i + 1) % POR_FASE === 0;
      if (fechaFase && P) est.palhetas.push(P.ganha("show-fase", { faixa: FASES[Math.floor(i / POR_FASE)].faixa, silencio: true }));
      if (i === TOTAL - 1) { fala = FALAS.vitoria; seguir = "venceu"; rotulo = "Ver o resultado"; }
      else { fala = FALAS.acerto; seguir = "proxima"; rotulo = fechaFase ? "Ir para a " + FASES[Math.floor(i / POR_FASE) + 1].nome.toLowerCase() : "Próxima pergunta"; }
      if (fechaFase && i < TOTAL - 1) { som("fase"); if (K) K.confete(box, 40); }
      humor = "feliz";
    } else {
      est.ganho = marco(i);
      som("erro"); vibra([30, 40, 30]); if (b) b.classList.add("kit-treme");
      fala = b ? FALAS.erro : FALAS.tempo; humor = "triste"; seguir = b ? "errou" : "tempo"; rotulo = "Ver o resultado";
      paraTrilha();
    }
    var cena = box.querySelector(".sh-cena");
    var exp = document.createElement("div"); exp.className = "explica sh-explica";
    exp.innerHTML = '<p><strong>' + (ok ? "Certo." : b ? "Errado." : "Tempo esgotado.") + "</strong> " +
      (ok ? "Você tem <b>" + fmt(est.ganho) + "</b> pontos." : "A certa era <b>" + e_(q.alternativas[q.correta]) + "</b>.") + "</p>" +
      '<p class="sh-ensina"><b>Morto-Vivo:</b> ' + e_(q.explicacao) + "</p>" +
      '<p><button type="button" class="botao" id="sh-seg-btn">' + e_(rotulo) + "</button></p>";
    cena.appendChild(exp);
    var fl = box.querySelector(".sh-fala"); if (fl) fl.innerHTML = "<b>Morto-Vivo:</b> " + e_(fala);
    tocaVoz(ok ? "acerto" : b ? "erro" : "tempo");
    var ap = box.querySelector(".sh-apres"); if (ap) ap.className = "sh-apres " + humor;
    var tr = box.querySelector(".sh-trinca"); if (tr) tr.style.visibility = "hidden";
    var pr = document.getElementById("sh-parar"); if (pr) pr.style.display = "none";
    var sb = document.getElementById("sh-seg-btn");
    sb.onclick = function () { if (seguir === "proxima") { est.i++; pergunta(); } else fim(seguir); };
    sb.focus();
  }

  function parar() {
    if (est.modo !== "pergunta") return;
    est.ganho = est.i ? ESCADA[est.i - 1] : 0; paraRelogio();
    est.modo = "travou";
    palcoFala(FALAS.parar);
    setTimeout(function () { fim("parou"); }, reduz ? 200 : 700);
  }
  function palcoFala(t) {
    var fl = box.querySelector(".sh-fala"); if (fl) fl.innerHTML = "<b>Morto-Vivo:</b> " + e_(t);
    // a voz do "parar" toca na tela de fim, sem duplicar
  }

  // ---------- ajudas ----------
  function usaAjuda(k) {
    if (est.modo !== "pergunta" || est.ajudas[k] || !AJUDAS_DEF[k]) return;
    est.ajudas[k] = true; som("toque"); AJUDAS_DEF[k].usa();
  }
  function riscaDuas() {
    var q = est.q, erradas = embaralha([0, 1, 2, 3].filter(function (k) { return k !== +q.correta; })).slice(0, 2);
    est.riscadas = erradas;
    box.querySelectorAll(".sh-op").forEach(function (b) { if (erradas.indexOf(+b.dataset.k) >= 0) { b.disabled = true; b.classList.add("sh-riscada"); } });
    var a = box.querySelector('[data-ajuda="cartas"]'); if (a) { a.disabled = true; a.textContent += " (usada)"; }
  }
  function trocaPergunta() {
    var q = est.q, usadas = est.lista.map(function (x) { return x.id; });
    var outra = sorteia([+q.dificuldade], 1, usadas)[0];
    if (!outra) return;
    est.lista[est.i] = outra; paraRelogio(); pergunta(true);
  }

  // ---------- fim ----------
  function fim(como) {
    paraRelogio(); est.modo = "fim";
    if (como === "venceu") trilha("vinheta"); else paraTrilha();
    var pontos = est.ganho, rec = +(ler("recorde") || 0), novoRec = pontos > rec;
    if (novoRec) grava("recorde", String(pontos));
    if (P) { est.palhetas = est.palhetas.concat(P.partida(JOGO, { silencio: true })); P.resumo(est.palhetas); }
    var ate = como === "venceu" ? "Venceu o show" : como === "parou" ? "Parou na pergunta " + (est.i + 1) : (como === "tempo" ? "O tempo acabou na pergunta " : "Errou a pergunta ") + (est.i + 1);
    var fala = como === "venceu" ? FALAS.vitoria : como === "parou" ? FALAS.parar : como === "tempo" ? FALAS.tempo : FALAS.erro;
    palco(
      '<div class="resultado so-texto sh-fim"><p class="rotulo">Show do Morto-Vivo</p>' +
      '<h2 class="grande"><span id="sh-pts">' + fmt(pontos) + "</span> pontos</h2>" +
      '<p class="sh-resumo">' + est.certas + " de " + TOTAL + " certas · " + e_(ate) + "</p>" +
      (novoRec && rec > 0 ? '<p class="pq-recorde">Recorde seu! O anterior era ' + fmt(rec) + ".</p>" : "") +
      '<p class="botoes"><button type="button" class="botao" id="sh-de-novo">Jogar de novo</button> <button type="button" class="botao contorno" id="sh-cartao">Cartão pros Stories</button> ' +
      (!PREVIA && window.RoletaBonus && RoletaBonus.resta() ? '<button type="button" class="botao contorno" id="sh-roleta">Roleta bônus</button> ' : '') +
      '<a class="botao contorno" href="' + (PREVIA ? "/jogos/jukebox/previa/" : "/jogos/jukebox/") + '">Ouvir a trilha no Jukebox</a></p>' +
      '<div id="sh-ranking"></div></div>',
      fala, como === "venceu" || como === "parou" ? "feliz" : "triste",
      como === "venceu" ? "vitoria" : como === "parou" ? "parar" : como === "tempo" ? "tempo" : "erro");
    if (K) {
      if (como === "venceu" || (novoRec && rec > 0)) K.confete(box, 70);
      K.painelRanking(document.getElementById("sh-ranking"), { jogo: JOGO, edicao: K.semana(), titulo: "Ranking da semana", unidade: "pts", pontos: pontos, resultado: est.certas + "/" + TOTAL + (como === "venceu" ? " · campeão" : ""), enviar: !PREVIA });
    }
    var rb = document.getElementById("sh-roleta"); if (rb) rb.onclick = function () { RoletaBonus.abrir(); };
    var txt = "Fiz " + fmt(pontos) + " pontos (" + est.certas + " de " + TOTAL + ") no Show do Morto-Vivo, no Awhuuu!. Encara?";
    var dn = document.getElementById("sh-de-novo"); dn.onclick = abertura; dn.focus();
    document.getElementById("sh-cartao").onclick = function () {
      if (window.cartaoAwhuuu) cartaoAwhuuu({ img: RETRATO, rotulo: "SHOW DO MORTO-VIVO · " + est.certas + " DE " + TOTAL, titulo: fmt(pontos) + " PONTOS", linha: ate, arquivo: "awhuuu-show.png", texto: txt, url: location.origin + location.pathname });
    };
    if (window.jogoFim) jogoFim(document.getElementById("show-social"), { slug: JOGO, texto: txt, convite: window.SHOW_CONVITE || "" });
  }

  // ---------- teclado ----------
  document.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var t = ev.target && ev.target.tagName; if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT") return;
    var k = (ev.key || "").toLowerCase();
    if (est.modo === "pergunta") {
      var n = /^[1-4]$/.test(k) ? +k - 1 : "abcd".indexOf(k);
      if (n >= 0 && k.length === 1) { var bs = box.querySelectorAll(".sh-op"), b = bs[n]; if (b && !b.disabled) { ev.preventDefault(); escolhe(b); } }
      else if (k === "p") { ev.preventDefault(); parar(); }
    } else if (est.modo === "revela" && k === "enter") {
      var sg = document.getElementById("sh-seg-btn"); if (sg && document.activeElement !== sg) { ev.preventDefault(); sg.click(); }
    }
  });

  // gancho de teste
  window.__SHOW = { est: function () { return est; }, ESCADA: ESCADA, FASES: FASES, marco: marco, FALAS: FALAS, abertura: abertura, pergunta: pergunta, fim: fim, estoura: estoura };
  abertura();
})();
