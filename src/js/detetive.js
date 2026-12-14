// Detetive Musical — motor dos casos (Claude, 14/12/2026).
// Desenho: muse/entregas/2026-12-13-detetive-musical-desenho.md (com o ajuste do Evandro: sem detetive fixo,
// quem investiga é o jogador e quem conta é um personagem) + pacote do caso: 2026-12-13-detetive-caso-1.json.
// O motor lê qualquer caso no formato desse JSON (window.DET_CASOS.casos). Caso novo = mais um item na lista.
// Fluxo: abertura (narrador) -> caderno com a grade de suspeitos que o jogador marca -> pistas uma a uma ->
// interrogatório (abre no ponto que o caso diz) -> dedução (álbum + esconderijo) -> desfecho com a história real.
// Errar o álbum custa 1 café (3 por caso). Sem café: dica por 8 palhetas (devolve 1 café e tacha um suspeito errado)
// ou recomeçar o caso. Palhetas: detetive-caso 25 (1x por caso) + detetive-perfeito 10 (sem dica paga).
// Modo rápido ("Caso do Dia", ?modo=rapido): o recorte do próprio caso (modo_rapido.reducao), só o álbum; sem ?caso, roda um caso por dia; paga detetive-caso-do-dia 10, 1x por dia (sim do Evandro 14/12)
// Espaços sem código: window.DET_ARTE { narradores: { Bruxa: url }, capas: { id: url } }.
(function () {
  "use strict";
  var box = document.getElementById("det"), CASOS = (window.DET_CASOS || {}).casos;
  if (!box || !CASOS || !CASOS.length) return;
  var K = window.AwKit, P = window.Palhetas, PREVIA = !!window.JOGO_PREVIA;
  var PFX = PREVIA ? "awhuuu-previa-detetive-" : "awhuuu-detetive-";
  var JOGO = "detetive-musical";
  var ARTE = window.DET_ARTE || {};
  var RETRATOS = { "Bruxa": "/img/personagens/bruxa.webp", "Lobo": "/img/personagens/lobo-vinil-lua.webp", "Doutora": "/img/personagens/doutora.webp", "Curupira": "/img/personagens/curupira.webp", "Morto-Vivo": "/img/personagens/morto-vivo.webp", "Vampira": "/img/personagens/vampira-loja-de-discos.webp", "Monstro da Lagoa": "/img/personagens/monstro-da-lagoa.webp", "Criatura": "/img/personagens/criatura-costurando.webp" };
  Object.keys(ARTE.narradores || {}).forEach(function (k) { RETRATOS[k] = ARTE.narradores[k]; });
  var e_ = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var lerJ = function (k, pad) { try { var v = JSON.parse(localStorage.getItem(PFX + k)); return v == null ? pad : v; } catch (e) { return pad; } };
  var gravaJ = function (k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) {} };
  var som = function (n) { if (K) K.som(n); }, vibra = function (p) { if (K) K.vibra(p); };
  var trilha = null;
  function ligaTrilha() {
    if (!ARTE.trilha || trilha) return;
    try { trilha = new Audio(ARTE.trilha); trilha.loop = true; trilha.volume = 0.32; var pr = trilha.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }

  var qs = new URLSearchParams(location.search);
  var RAPIDO = qs.get("modo") === "rapido";
  var HOJE = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // dia de Brasília
  var caso = CASOS.filter(function (c) { return String(c.numero) === qs.get("caso"); })[0];
  if (!caso && RAPIDO) { // Caso do Dia: um caso por dia, em rodízio entre os que têm modo rápido
    var doDia = CASOS.filter(function (c) { return c.modo_rapido; });
    if (doDia.length) caso = doDia[Math.floor(Date.parse(HOJE) / 864e5) % doDia.length];
  }
  caso = caso || CASOS[0];
  var MEC = caso.mecanica || {};
  var CAFES = +MEC.cafes_por_caso || 3, PRECO_DICA = +MEC.custo_dica_palhetas || 8;
  var narrador = (caso.narradora && caso.narradora.personagem) || (caso.interrogatorio && caso.interrogatorio.personagem) || "Bruxa";
  var retrato = RETRATOS[narrador] || "";

  // recorte do modo rápido
  var suspeitos = caso.suspeitos, pistas = caso.pistas.slice().sort(function (a, b) { return a.ordem - b.ordem; });
  var TODOS_ESC = (caso.deducao && caso.deducao.esconderijo && caso.deducao.esconderijo.opcoes) || [];
  var interrog = caso.interrogatorio, esconderijos = (caso.deducao && caso.deducao.esconderijo && caso.deducao.esconderijo.opcoes) || [];
  var abertura = caso.abertura.texto;
  if (RAPIDO && caso.modo_rapido) {
    var r = caso.modo_rapido.reducao || {};
    if (r.suspeitos && r.suspeitos.mantidos) suspeitos = suspeitos.filter(function (s) { return r.suspeitos.mantidos.indexOf(s.id) >= 0; });
    if (r.pistas && r.pistas.mantidas) pistas = pistas.filter(function (p) { return r.pistas.mantidas.indexOf(p.id) >= 0; });
    interrog = null; esconderijos = [];
    abertura = caso.modo_rapido.abertura || abertura.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
  }
  var CHAVE = caso.id + (RAPIDO ? "-rapido-" + HOJE : ""); // o Caso do Dia recomeça a cada dia
  var quandoInterrog = 2; // padrão: depois da pista 2
  if (interrog && interrog.quando) { var m = /pista (\d+)/.exec(interrog.quando); if (m) quandoInterrog = +m[1]; }

  // ---------- estado (fica no aparelho: dá para sair e voltar) ----------
  var est;
  function novo() { return { grade: {}, pistas: 0, perguntas: [], cafes: CAFES, dicas: 0, tentativas: 0, fim: null, ve: "abertura" }; }
  function carrega() { est = lerJ("caso-" + CHAVE, null); if (!est || typeof est !== "object") est = novo(); }
  function salva() { gravaJ("caso-" + CHAVE, est); }
  function resolvidos() { return lerJ("resolvidos", {}); }

  // ---------- peças ----------
  function narraMini(txt) { return '<p class="dt-quem">' + e_(narrador) + "</p><p>" + e_(txt) + "</p>"; }
  function narra(txt, extra) {
    return '<div class="dt-narra">' + (retrato ? '<img src="' + e_(retrato) + '" alt="' + e_(narrador) + ', quem conta o caso" width="400" height="800">' : "") +
      '<div class="dt-balao"><p class="dt-quem">' + e_(narrador) + "</p><p>" + e_(txt) + "</p>" + (extra || "") + "</div></div>";
  }
  function cafesHTML() {
    var h = ""; for (var i = 0; i < CAFES; i++) h += '<span class="dt-cafe' + (i < est.cafes ? "" : " gasto") + '" aria-hidden="true">☕</span>';
    return '<p class="dt-cafes" aria-label="' + est.cafes + " de " + CAFES + ' cafés">' + h + "</p>";
  }
  function capa(s) {
    var c = (ARTE.capas || {})[s.id] || s.capa;
    return c ? '<img class="dt-capa-img" src="' + e_(c) + '" alt="" loading="lazy">' : '<span class="dt-capa-vinil" aria-hidden="true"><i></i></span>';
  }
  function grade() {
    return '<ul class="dt-grade">' + suspeitos.map(function (s, n) {
      var m = est.grade[s.id] || "";
      return '<li class="dt-susp ' + m + '" data-id="' + e_(s.id) + '">' +
        '<div class="dt-capa">' + capa(s) + '<span class="dt-num">' + (n + 1) + "</span></div>" +
        '<div class="dt-ficha"><p class="dt-disco">' + e_(s.disco) + '</p><p class="dt-art">' + e_(s.artista) + " · " + e_(s.ano) + "</p>" +
        '<p class="dt-est">' + (s.estilos || []).map(e_).join(" · ") + '</p><p class="dt-nota">' + e_(s.ficha || "") + "</p>" +
        '<p class="dt-marcas"><button type="button" data-marca="tachado" aria-pressed="' + (m === "tachado") + '">Tachar</button>' +
        '<button type="button" data-marca="forte" aria-pressed="' + (m === "forte") + '">Desconfio</button></p></div></li>';
    }).join("") + "</ul>";
  }

  // ---------- telas ----------
  function telaAbertura() {
    est.ve = "abertura"; salva();
    var r = resolvidos()[CHAVE];
    var cenaImg = (ARTE.cenas || {})[String(caso.numero)];
    box.innerHTML = '<div class="dt-cena">' +
      '<p class="rotulo">' + (RAPIDO ? "Caso do Dia · " : "Temporada " + e_(caso.temporada) + " · ") + "Caso nº " + e_(caso.numero) + "</p>" +
      '<h2 class="dt-tit">' + e_(caso.titulo) + "</h2>" +
      (cenaImg ? '<img class="dt-cena-img" src="' + e_(cenaImg) + '" alt="" loading="lazy">' : "") + narra(abertura) +
      (r ? '<p class="dt-ja">Você já resolveu este caso' + (r.distincao ? " com distinção" : "") + ". Pode jogar de novo; as palhetas do caso só pagam uma vez.</p>" : "") +
      '<p class="botoes"><button type="button" class="botao" id="dt-abre">' + (est.pistas ? "Voltar ao caderno" : "Abrir o caderno") + "</button>" +
      (est.pistas ? ' <button type="button" class="botao contorno" id="dt-zera">Recomeçar o caso</button>' : "") + "</p>" +
      '<p class="miudo">' + suspeitos.length + " suspeitos · " + pistas.length + " pistas" + (interrog ? " · 1 interrogatório" : "") + " · " + CAFES + " cafés para errar.</p></div>";
    var b = document.getElementById("dt-abre"); b.onclick = function () { som("escolha"); ligaTrilha(); if (!est.pistas) est.pistas = 1; caderno(); }; b.focus();
    var z = document.getElementById("dt-zera"); if (z) z.onclick = function () { est = novo(); salva(); telaAbertura(); };
  }

  function caderno(foco) {
    est.ve = "caderno"; salva();
    var pistaImg = (ARTE.pistasImg || {})[String(caso.numero)];
    var lista = pistas.slice(0, est.pistas).map(function (p, n) {
      return '<li class="dt-pista' + (n === est.pistas - 1 ? " nova" : "") + '"><p class="dt-pista-tit">Pista ' + (n + 1) + " · " + e_(p.titulo) + "</p><p>" + e_(p.texto) + "</p>" +
        (n === 0 && pistaImg ? '<img class="dt-pista-img" src="' + e_(pistaImg) + '" alt="" loading="lazy">' : "") + "</li>";
    }).join("");
    var podeInterrog = interrog && est.pistas >= quandoInterrog;
    var inter = podeInterrog ? '<div class="dt-inter"><p class="dt-pista-tit">Interrogatório · ' + e_(interrog.personagem) + "</p>" +
      interrog.perguntas.map(function (q) {
        var feita = est.perguntas.indexOf(q.id) >= 0;
        return feita ? '<div class="dt-qa"><p class="dt-q">' + e_(q.pergunta) + '</p><p class="dt-a"><b>' + e_(interrog.personagem) + ":</b> " + e_(q.resposta) + "</p></div>"
          : '<p><button type="button" class="dt-perg" data-q="' + e_(q.id) + '">' + e_(q.pergunta) + "</button></p>";
      }).join("") + "</div>" : "";
    var restam = pistas.length - est.pistas;
    // frase da dica (caso.dica_texto, do Muse): aparece uma vez, logo depois de pedir a dica
    var fala = "";
    if (est.dicaSus) {
      var sd = suspeitos.filter(function (s) { return s.id === est.dicaSus; })[0];
      fala = '<div class="dt-dica-fala" role="status">' + narraMini((caso.dica_texto || "Esse aí não foi. Pode riscar.") + (sd ? " (" + sd.disco + ", " + sd.artista + ")" : "")) + "</div>";
      est.dicaSus = null; salva();
    }
    box.innerHTML = fala + '<div class="dt-mesa">' +
      '<section class="dt-col-grade" aria-label="Caderno do caso: suspeitos"><div class="dt-topo"><p class="rotulo">Caderno · caso nº ' + e_(caso.numero) + "</p>" + cafesHTML() + "</div>" +
        '<p class="miudo">Marque você mesmo: tache quem as pistas descartam.</p>' + grade() + "</section>" +
      '<section class="dt-col-pistas" aria-label="Pistas"><ol class="dt-pistas">' + lista + "</ol>" +
        (restam > 0 ? '<p><button type="button" class="botao contorno" id="dt-mais">Próxima pista (' + restam + " restante" + (restam > 1 ? "s" : "") + ")</button></p>" : '<p class="miudo">Todas as pistas na mesa.</p>') +
        inter +
        '<p><button type="button" class="botao" id="dt-deduz">Fazer a dedução</button></p></section></div>';
    box.querySelectorAll(".dt-susp [data-marca]").forEach(function (b) {
      b.onclick = function () {
        var id = b.closest(".dt-susp").dataset.id, m = b.dataset.marca;
        est.grade[id] = est.grade[id] === m ? "" : m; salva(); som("toque");
        var li = b.closest(".dt-susp"); li.className = "dt-susp " + (est.grade[id] || "");
        li.querySelectorAll("[data-marca]").forEach(function (x) { x.setAttribute("aria-pressed", String(est.grade[id] === x.dataset.marca)); });
      };
    });
    var mais = document.getElementById("dt-mais");
    if (mais) mais.onclick = function () { est.pistas++; som("escolha"); caderno("pista"); };
    box.querySelectorAll(".dt-perg").forEach(function (b) { b.onclick = function () { est.perguntas.push(b.dataset.q); som("toque"); caderno("inter"); }; });
    document.getElementById("dt-deduz").onclick = function () { som("escolha"); deducao(); };
    if (foco === "pista") { var n = box.querySelector(".dt-pista.nova"); if (n) { n.setAttribute("tabindex", "-1"); n.focus(); if (n.scrollIntoView) n.scrollIntoView({ block: "nearest" }); } }
    else if (foco === "inter") { var q = box.querySelector(".dt-perg") || box.querySelector("#dt-deduz"); if (q) q.focus(); }
  }

  function deducao(msg) {
    est.ve = "deducao"; salva();
    box.innerHTML = '<div class="dt-cena dt-ded">' + '<div class="dt-topo"><p class="rotulo">A dedução</p>' + cafesHTML() + "</div>" +
      (msg ? narra(msg) : "") +
      '<fieldset class="dt-escolha"><legend>Qual é o álbum perdido?</legend>' +
        suspeitos.map(function (s) {
          return '<label class="dt-opt' + (est.grade[s.id] === "tachado" ? " tachado" : "") + '"><input type="radio" name="dt-album" value="' + e_(s.id) + '"> <span><b>' + e_(s.disco) + "</b> · " + e_(s.artista) + ", " + e_(s.ano) + "</span></label>";
        }).join("") + "</fieldset>" +
      (esconderijos.length ? '<fieldset class="dt-escolha"><legend>Onde ele está escondido?</legend>' +
        esconderijos.map(function (o) { return '<label class="dt-opt"><input type="radio" name="dt-esc" value="' + e_(o.id) + '"> <span>' + e_(o.texto) + "</span></label>"; }).join("") + "</fieldset>" : "") +
      '<p class="kit-aviso" id="dt-aviso" aria-live="polite"></p>' +
      '<p class="botoes"><button type="button" class="botao" id="dt-aponta">Apontar</button> <button type="button" class="botao contorno" id="dt-volta">Voltar ao caderno</button></p></div>';
    document.getElementById("dt-volta").onclick = function () { caderno(); };
    document.getElementById("dt-aponta").onclick = aponta;
    var r1 = box.querySelector('input[name="dt-album"]'); if (r1) r1.focus();
  }

  function aponta() {
    var a = box.querySelector('input[name="dt-album"]:checked'), es = box.querySelector('input[name="dt-esc"]:checked');
    var av = document.getElementById("dt-aviso");
    if (!a || (esconderijos.length && !es)) { av.textContent = esconderijos.length ? "Aponte o álbum e o esconderijo." : "Aponte o álbum."; som("erro"); return; }
    est.tentativas++;
    var sol = caso.solucao || {};
    if (a.value !== sol.album_id) {
      est.cafes = Math.max(0, est.cafes - ((caso.desfechos.erro && caso.desfechos.erro.custo_cafes) || 1));
      som("erro"); vibra([30, 40, 30]);
      if (est.grade[a.value] !== "tachado") est.grade[a.value] = "tachado";
      salva();
      if (est.cafes <= 0) return semCafe();
      return deducao(caso.desfechos.erro.texto);
    }
    var esc = !esconderijos.length || (es && es.value === sol.esconderijo_id);
    resolve(esc);
  }

  function semCafe() {
    est.ve = "semcafe"; salva();
    var pode = P ? P.pode("detetive-dica") : false, saldo = P ? P.saldo() : 0;
    box.innerHTML = '<div class="dt-cena">' + cafesHTML() + narra(caso.desfechos.erro.texto, "<p>Acabou o café.</p>") +
      '<p class="botoes"><button type="button" class="botao" id="dt-dica"' + (pode ? "" : " disabled") + ">Pedir uma dica por " + PRECO_DICA + " palhetas" + (pode ? "" : " (faltam " + (PRECO_DICA - saldo) + ")") + "</button> " +
      '<button type="button" class="botao contorno" id="dt-recomeca">Recomeçar o caso</button></p>' +
      '<p class="miudo">A dica devolve um café e tacha na sua grade um suspeito que não é. Recomeçar não tira nada que você já ganhou.</p></div>';
    document.getElementById("dt-dica").onclick = dica;
    document.getElementById("dt-recomeca").onclick = function () { est = novo(); est.pistas = 1; salva(); caderno(); };
  }
  function dica() {
    if (!P) return;
    var r = P.gasta("detetive-dica", caso.id, "Dica no caso nº " + caso.numero);
    if (!r || r.ok === false) return semCafe();
    est.dicas++; est.cafes = 1;
    var sol = (caso.solucao || {}).album_id, livres = suspeitos.filter(function (s) { return s.id !== sol && est.grade[s.id] !== "tachado"; });
    if (livres.length) { est.grade[livres[0].id] = "tachado"; est.dicaSus = livres[0].id; }
    salva(); som("toque");
    caderno();
  }

  function resolve(distincaoEsc) {
    var distincao = distincaoEsc && est.cafes === CAFES && !est.dicas;
    est.fim = { ok: true, esconderijo: distincaoEsc, distincao: distincao }; est.ve = "desfecho"; salva();
    var lista = [];
    if (P && !RAPIDO) {
      lista.push(P.ganha("detetive-caso", { chave: caso.id, silencio: true }));
      if (!est.dicas) lista.push(P.ganha("detetive-perfeito", { chave: caso.id, silencio: true }));
    }
    if (P && RAPIDO) lista.push(P.ganha("detetive-caso-do-dia", { silencio: true })); // 10, uma vez por dia
    if (P) { lista = lista.concat(P.partida(JOGO, { silencio: true })); P.resumo(lista); }
    var res = resolvidos(), ant = res[CHAVE];
    res[CHAVE] = { quando: new Date().toISOString().slice(0, 10), distincao: distincao || !!(ant && ant.distincao), tentativas: est.tentativas };
    gravaJ("resolvidos", res);
    var selo = caso.recompensas && caso.recompensas.selo;
    if (selo && !RAPIDO) { var ss = lerJ("selos", []); if (ss.indexOf(selo.id) < 0) { ss.push(selo.id); gravaJ("selos", ss); } }
    som(distincao ? "uivo" : "vitoria"); vibra(20);
    var ac = caso.desfechos.acerto, sol = caso.solucao || {}, escTxt = (TODOS_ESC.filter(function (o) { return o.id === sol.esconderijo_id; })[0] || {}).texto;
    var dest = ac.destino_site && ac.destino_site.url ? '<p><a class="botao contorno" href="' + e_(ac.destino_site.url) + '">Conhecer o disco no Awhuuu!</a></p>' : "";
    box.innerHTML = '<div class="dt-cena dt-desfecho">' +
      '<p class="rotulo">Caso encerrado' + (distincao ? " · com distinção" : "") + "</p>" +
      narra(ac.texto_cena) +
      (esconderijos.length && !distincaoEsc ? '<p class="dt-ja">Você achou o álbum. O esconderijo era outro: ' + e_(escTxt || "") + (sol.justificativa_esconderijo ? " " + e_(sol.justificativa_esconderijo) : "") + "</p>" : "") +
      (RAPIDO && escTxt ? '<p class="dt-ja">Estava ' + e_(escTxt.charAt(0).toLowerCase() + escTxt.slice(1)) + ".</p>" : "") +
      '<div class="dt-real"><p class="dt-pista-tit">A história de verdade</p><p>' + e_(ac.historia_real) + "</p></div>" + dest +
      (selo && !RAPIDO ? '<p class="dt-selo"><span>🏅</span> Selo <b>' + e_(selo.nome) + "</b> no seu mural.</p>" : "") +
      '<p class="miudo">' + est.tentativas + " palpite" + (est.tentativas > 1 ? "s" : "") + " · " + (CAFES - est.cafes) + " café" + (CAFES - est.cafes === 1 ? "" : "s") + " gasto" + (CAFES - est.cafes === 1 ? "" : "s") + (est.dicas ? " · " + est.dicas + " dica" : "") + "</p>" +
      '<p class="botoes"><button type="button" class="botao" id="dt-cartao">Cartão pros Stories</button> <button type="button" class="botao contorno" id="dt-denovo">Jogar o caso de novo</button></p></div>';
    if (K && distincao) K.confete(box, 60);
    var txt = "Resolvi o caso \"" + caso.titulo + "\" no Detetive Musical do Awhuuu!" + (distincao ? " Com distinção." : "") + " Encara?";
    document.getElementById("dt-denovo").onclick = function () { est = novo(); salva(); telaAbertura(); };
    document.getElementById("dt-cartao").onclick = function () {
      if (window.cartaoAwhuuu) cartaoAwhuuu({ img: retrato || "/img/og-awhuuu.jpg", rotulo: "DETETIVE MUSICAL · CASO Nº " + caso.numero, titulo: distincao ? "COM DISTINÇÃO" : "CASO RESOLVIDO", linha: caso.titulo, arquivo: "awhuuu-detetive.png", texto: txt, url: location.origin + location.pathname });
    };
    if (window.jogoFim) jogoFim(document.getElementById("det-social"), { slug: JOGO, texto: txt, convite: window.DET_CONVITE || "O próximo caso chega primeiro pra quem é da matilha." });
    document.getElementById("dt-cartao").focus();
  }

  window.__DET = { est: function () { return est; }, caso: caso, suspeitos: suspeitos, pistas: pistas, RAPIDO: RAPIDO };
  carrega();
  if (est.ve === "caderno" || est.ve === "deducao") caderno();
  else if (est.ve === "semcafe") semCafe();
  else { if (est.ve === "desfecho") est = novo(); telaAbertura(); }
})();
