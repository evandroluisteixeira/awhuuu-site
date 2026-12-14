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
// Remontagem visual (14/12/2026, pacote p/ aprovação): mesa de evidências, falas do narrador
// em balões curtos (frase a frase, texto original intacto) e fichas de suspeito. Lógica,
// estado, recompensas, regras e dados dos casos NÃO mudam — só a apresentação.
(function () {
  if (window.__DET_V2_ATIVO) return;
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
  // fala em balões curtos: quebra o texto ORIGINAL em frases, sem reescrever nada
  function frases(txt) {
    var partes = String(txt || "").match(/[^.!?…]+[.!?…]+["'”)]?\s*|[^.!?…]+$/g);
    var limpas = (partes && partes.length ? partes : [String(txt || "")]).map(function (f) { return f.trim(); }).filter(Boolean);
    // fala citada seguida de vírgula ("'Eu não disse?', ela sorri") fica no mesmo balão
    return limpas.reduce(function (acc, f) {
      if (acc.length && /^[,;:]/.test(f)) acc[acc.length - 1] += f; else acc.push(f);
      return acc;
    }, []);
  }
  function baloes(txt) {
    return frases(txt).map(function (f, i) {
      return '<p class="dt-fala" style="--i:' + i + '">' + e_(f) + "</p>";
    }).join("");
  }
  function narraMini(txt) {
    return (retrato ? '<img class="dt-mini" src="' + e_(retrato) + '" alt="" width="400" height="800">' : "") +
      '<div class="dt-balao mini"><p class="dt-quem">' + e_(narrador) + "</p>" + baloes(txt) + "</div>";
  }
  function narra(txt, extra) {
    return '<div class="dt-narra">' + (retrato ? '<figure class="dt-retrato"><img src="' + e_(retrato) + '" alt="' + e_(narrador) + ', quem conta o caso" width="400" height="800"><figcaption>' + e_(narrador) + " · conta o caso</figcaption></figure>" : "") +
      '<div class="dt-baloes"><p class="dt-quem">' + e_(narrador) + "</p>" + baloes(txt) + (extra || "") + "</div></div>";
  }
  function chips(itens) {
    return '<ul class="dt-chips">' + itens.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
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
      return '<li class="dt-susp ' + m + '" data-id="' + e_(s.id) + '" data-estado="' + e_(m) + '">' +
        '<div class="dt-capa">' + capa(s) + '<span class="dt-num" aria-hidden="true">' + (n + 1) + '</span><span class="dt-carimbo" aria-hidden="true"></span></div>' +
        '<div class="dt-ficha"><p class="dt-susp-rot">Suspeito ' + (n + 1) + '</p><p class="dt-disco">' + e_(s.disco) + '</p><p class="dt-art">' + e_(s.artista) + " · " + e_(s.ano) + "</p>" +
        '<p class="dt-est">' + (s.estilos || []).map(e_).join(" · ") + '</p><p class="dt-nota">' + e_(s.ficha || "") + "</p>" +
        '<p class="dt-marcas"><button type="button" data-marca="tachado" aria-pressed="' + (m === "tachado") + '"><span aria-hidden="true">✕</span> Tachar</button>' +
        '<button type="button" data-marca="forte" aria-pressed="' + (m === "forte") + '"><span aria-hidden="true">◎</span> Desconfio</button></p></div></li>';
    }).join("") + "</ul>";
  }

  // ---------- telas ----------
  function telaAbertura() {
    est.ve = "abertura"; salva();
    var r = resolvidos()[CHAVE];
    var cenaImg = (ARTE.cenas || {})[String(caso.numero)];
    box.innerHTML = '<div class="dt-cena dt-dossie">' +
      '<div class="dt-dossie-topo"><p class="rotulo">' + (RAPIDO ? "Caso do Dia · " : "Temporada " + e_(caso.temporada) + " · ") + "Caso nº " + e_(caso.numero) + '</p><span class="dt-selo-caso" aria-hidden="true">Arquivo da Coleção</span></div>' +
      '<h2 class="dt-tit">' + e_(caso.titulo) + "</h2>" +
      (cenaImg ? '<figure class="dt-foto-cena"><img class="dt-cena-img" src="' + e_(cenaImg) + '" alt="" loading="lazy"><figcaption>Foto da cena · caso nº ' + e_(caso.numero) + "</figcaption></figure>" : "") + narra(abertura) +
      chips([suspeitos.length + " suspeitos", pistas.length + " pistas", interrog ? "1 interrogatório" : "sem interrogatório", CAFES + " cafés para errar"]) +
      (r ? '<p class="dt-ja">Você já resolveu este caso' + (r.distincao ? " com distinção" : "") + ". Pode jogar de novo; as palhetas do caso só pagam uma vez.</p>" : "") +
      '<p class="botoes dt-cta"><button type="button" class="botao" id="dt-abre">' + (est.pistas ? "Voltar à mesa de evidências" : "Abrir a mesa de evidências") + "</button>" +
      (est.pistas ? ' <button type="button" class="botao contorno" id="dt-zera">Recomeçar o caso</button>' : "") + "</p></div>";
    var b = document.getElementById("dt-abre"); b.onclick = function () { som("escolha"); ligaTrilha(); if (!est.pistas) est.pistas = 1; caderno(); }; b.focus();
    var z = document.getElementById("dt-zera"); if (z) z.onclick = function () { est = novo(); salva(); telaAbertura(); };
  }

  function caderno(foco) {
    est.ve = "caderno"; salva();
    var pistaImg = (ARTE.pistasImg || {})[String(caso.numero)];
    var lista = pistas.slice(0, est.pistas).map(function (p, n) {
      var nova = n === est.pistas - 1;
      return '<li class="dt-pista' + (nova ? " nova" : "") + '"><span class="dt-pista-num" aria-hidden="true">' + (n + 1) + "</span>" +
        '<div class="dt-pista-corpo"><p class="dt-pista-tit">Evidência ' + (n + 1) + (p.titulo ? " · " + e_(p.titulo) : "") + (nova ? ' <span class="dt-nova">nova</span>' : "") + "</p>" + baloes(p.texto) +
        (n === 0 && pistaImg ? '<figure class="dt-foto-pista"><img class="dt-pista-img" src="' + e_(pistaImg) + '" alt="" loading="lazy"><figcaption>Pista-chave do caso</figcaption></figure>' : "") + "</div></li>";
    }).join("");
    var podeInterrog = interrog && est.pistas >= quandoInterrog;
    var inter = podeInterrog ? '<div class="dt-inter"><p class="dt-pista-tit">Interrogatório</p>' +
      '<div class="dt-inter-quem">' + (retrato ? '<img class="dt-mini" src="' + e_(retrato) + '" alt="" width="400" height="800">' : "") + "<p><b>" + e_(interrog.personagem) + '</b><span>testemunha do caso</span></p></div>' +
      interrog.perguntas.map(function (q) {
        var feita = est.perguntas.indexOf(q.id) >= 0;
        return feita ? '<div class="dt-qa"><p class="dt-q">' + e_(q.pergunta) + '</p><div class="dt-balao mini"><p class="dt-quem">' + e_(interrog.personagem) + "</p>" + baloes(q.resposta) + "</div></div>"
          : '<p class="dt-perg-linha"><button type="button" class="dt-perg" data-q="' + e_(q.id) + '">' + e_(q.pergunta) + "</button></p>";
      }).join("") + "</div>" : "";
    var restam = pistas.length - est.pistas;
    // frase da dica (caso.dica_texto, do Muse): aparece uma vez, logo depois de pedir a dica
    var fala = "";
    if (est.dicaSus) {
      var sd = suspeitos.filter(function (s) { return s.id === est.dicaSus; })[0];
      fala = '<div class="dt-dica-fala" role="status">' + narraMini((caso.dica_texto || "Esse aí não foi. Pode riscar.") + (sd ? " (" + sd.disco + ", " + sd.artista + ")" : "")) + "</div>";
      est.dicaSus = null; salva();
    }
    var nTach = suspeitos.filter(function (x) { return est.grade[x.id] === "tachado"; }).length;
    var nForte = suspeitos.filter(function (x) { return est.grade[x.id] === "forte"; }).length;
    var progresso = '<div class="dt-progresso" role="img" aria-label="' + est.pistas + " de " + pistas.length + ' pistas reveladas">' +
      pistas.map(function (_, i) { return '<span class="' + (i < est.pistas ? "on" : "") + '"></span>'; }).join("") + "</div>";
    box.innerHTML = fala + '<div class="dt-mesa-cab"><div><p class="rotulo">Mesa de evidências · caso nº ' + e_(caso.numero) + "</p>" +
        '<p class="dt-mesa-sub">' + e_(caso.titulo) + "</p></div>" + cafesHTML() + "</div>" +
      '<div class="dt-mesa">' +
      '<section class="dt-col-grade" aria-label="Suspeitos"><div class="dt-col-cab"><h3>Suspeitos</h3>' +
        chips([nTach + " tachado" + (nTach === 1 ? "" : "s"), nForte + " sob desconfiança"]) + "</div>" +
        '<p class="miudo dt-instr">Marque você mesmo: <b>✕</b> tacha quem a evidência descarta, <b>◎</b> guarda quem você desconfia.</p>' + grade() + "</section>" +
      '<section class="dt-col-pistas" aria-label="Evidências"><div class="dt-col-cab"><h3>Evidências</h3><p class="dt-conta">' + est.pistas + "/" + pistas.length + "</p></div>" + progresso +
        '<ol class="dt-pistas">' + lista + "</ol>" + inter +
        '<div class="dt-acoes">' +
        (restam > 0 ? '<button type="button" class="botao contorno" id="dt-mais">Revelar próxima evidência (' + restam + ")</button>" : '<p class="miudo dt-todas">Todas as evidências na mesa.</p>') +
        '<button type="button" class="botao" id="dt-deduz">Fazer a dedução</button></div></section></div>';
    box.querySelectorAll(".dt-susp [data-marca]").forEach(function (b) {
      b.onclick = function () {
        var id = b.closest(".dt-susp").dataset.id, m = b.dataset.marca;
        est.grade[id] = est.grade[id] === m ? "" : m; salva(); som("toque");
        var li = b.closest(".dt-susp"); li.className = "dt-susp " + (est.grade[id] || ""); li.dataset.estado = est.grade[id] || "";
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
    box.innerHTML = '<div class="dt-cena dt-ded">' + '<div class="dt-mesa-cab"><div><p class="rotulo">A dedução</p><p class="dt-mesa-sub">Confira as evidências antes de apontar.</p></div>' + cafesHTML() + "</div>" +
      (msg ? narra(msg) : "") +
      '<fieldset class="dt-escolha"><legend>Qual é o álbum perdido?</legend><div class="dt-opts">' +
        suspeitos.map(function (s, n) {
          var cap = (ARTE.capas || {})[s.id] || s.capa;
          return '<label class="dt-opt cartao' + (est.grade[s.id] === "tachado" ? " tachado" : "") + (est.grade[s.id] === "forte" ? " forte" : "") + '">' +
            '<input type="radio" name="dt-album" value="' + e_(s.id) + '">' +
            (cap ? '<img src="' + e_(cap) + '" alt="" loading="lazy">' : '<span class="dt-opt-vinil" aria-hidden="true"></span>') +
            '<span class="dt-opt-txt"><small>Suspeito ' + (n + 1) + "</small><b>" + e_(s.disco) + "</b><i>" + e_(s.artista) + " · " + e_(s.ano) + "</i></span></label>";
        }).join("") + "</div></fieldset>" +
      (esconderijos.length ? '<fieldset class="dt-escolha"><legend>Onde ele está escondido?</legend><div class="dt-opts lugares">' +
        esconderijos.map(function (o, n) { return '<label class="dt-opt lugar"><input type="radio" name="dt-esc" value="' + e_(o.id) + '"> <span class="dt-opt-txt"><small>Esconderijo ' + (n + 1) + "</small><b>" + e_(o.texto) + "</b></span></label>"; }).join("") + "</div></fieldset>" : "") +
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
    box.innerHTML = '<div class="dt-cena dt-dossie"><div class="dt-mesa-cab"><p class="rotulo">Sem café</p>' + cafesHTML() + "</div>" + narra(caso.desfechos.erro.texto, '<p class="dt-fala forte">Acabou o café.</p>') +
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
    box.innerHTML = '<div class="dt-cena dt-desfecho dt-dossie">' +
      '<div class="dt-dossie-topo"><p class="rotulo">Caso encerrado' + (distincao ? " · com distinção" : "") + '</p><span class="dt-selo-caso resolvido" aria-hidden="true">Resolvido</span></div>' +
      '<h2 class="dt-tit">' + e_(caso.titulo) + "</h2>" +
      narra(ac.texto_cena) +
      (esconderijos.length && !distincaoEsc ? '<p class="dt-ja">Você achou o álbum. O esconderijo era outro: ' + e_(escTxt || "") + (sol.justificativa_esconderijo ? " " + e_(sol.justificativa_esconderijo) : "") + "</p>" : "") +
      (RAPIDO && escTxt ? '<p class="dt-ja">Estava ' + e_(escTxt.charAt(0).toLowerCase() + escTxt.slice(1)) + ".</p>" : "") +
      '<div class="dt-real"><p class="dt-pista-tit">Recorte · a história de verdade</p>' + baloes(ac.historia_real) + "</div>" + dest +
      (selo && !RAPIDO ? '<p class="dt-selo"><span>🏅</span> Selo <b>' + e_(selo.nome) + "</b> no seu mural.</p>" : "") +
      chips([est.tentativas + " palpite" + (est.tentativas > 1 ? "s" : ""), (CAFES - est.cafes) + " café" + (CAFES - est.cafes === 1 ? "" : "s") + " gasto" + (CAFES - est.cafes === 1 ? "" : "s")].concat(est.dicas ? [est.dicas + " dica"] : [])) +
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
