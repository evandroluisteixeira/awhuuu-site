// Trunfo da Matilha — supertrunfo de cartas dos personagens do Awhuuu! (v1, 18/12/2026;
// v2, 19/12/2026: retrato próprio pra cada versão + tela de Coleção com progresso).
// Jogador × máquina: baralho de 22 cartas (11 personagens × 2 versões), 11 pra cada lado.
// Quem escolhe o atributo é quem venceu a rodada anterior; empate manda as cartas pro pote.
// Elenco completo por decisão do Evandro (18/12): inclusive Profeta, Mapinguari, Meia-Noite
// e Soucouyant — a trava de leitura comunitária não se aplica a este jogo.
// Vitória paga "trunfo-vitoria"; vencer uma partida completa grava o selo Rei do Trunfo.
(function () {
  "use strict";
  var raiz = document.getElementById("tf-jogo"); if (!raiz) return;

  var ATRIBUTOS = [
    { id: "uivo", nome: "Uivo" },
    { id: "presenca", nome: "Presença" },
    { id: "assombro", nome: "Assombro" },
    { id: "estrada", nome: "Estrada" },
    { id: "misterio", nome: "Mistério" }
  ];
  // Retratos oficiais de src/img/personagens/. Desde a v2 (19/12/2026) cada versão tem
  // retrato próprio — nenhum personagem divide imagem entre as duas cartas.
  var P = "/img/personagens/";
  var BARALHO = [
    { nome: "Lobo", versao: "Palco", img: P + "lobo-guitarra-quarto.webp", a: { uivo: 96, presenca: 90, assombro: 62, estrada: 60, misterio: 45 } },
    { nome: "Lobo", versao: "Estrada", img: P + "lobo-vinil-lua.webp", a: { uivo: 88, presenca: 74, assombro: 58, estrada: 95, misterio: 52 } },
    { nome: "Vampira", versao: "Loja de Discos", img: P + "vampira-loja-de-discos.webp", a: { uivo: 38, presenca: 84, assombro: 70, estrada: 58, misterio: 92 } },
    { nome: "Vampira", versao: "Palco", img: P + "vampira-loja-de-discos-2.webp", a: { uivo: 55, presenca: 96, assombro: 66, estrada: 48, misterio: 78 } },
    { nome: "Criatura", versao: "Costura", img: P + "criatura-costurando.webp", a: { uivo: 62, presenca: 86, assombro: 78, estrada: 66, misterio: 60 } },
    { nome: "Criatura", versao: "Fitas", img: P + "criatura-fitas.webp", a: { uivo: 70, presenca: 72, assombro: 80, estrada: 54, misterio: 84 } },
    { nome: "Morto-Vivo", versao: "Palco", img: P + "morto-vivo.webp", a: { uivo: 58, presenca: 94, assombro: 72, estrada: 40, misterio: 88 } },
    { nome: "Morto-Vivo", versao: "Cemitério", img: P + "morto-vivo-cemiterio.webp", a: { uivo: 66, presenca: 70, assombro: 90, estrada: 35, misterio: 96 } },
    { nome: "Bruxa", versao: "Píer", img: P + "bruxa.webp", a: { uivo: 72, presenca: 66, assombro: 84, estrada: 58, misterio: 90 } },
    { nome: "Bruxa", versao: "Gargalhada", img: P + "bruxa-gargalhada.webp", a: { uivo: 84, presenca: 76, assombro: 70, estrada: 50, misterio: 74 } },
    { nome: "Curupira", versao: "Mata", img: P + "curupira.webp", a: { uivo: 64, presenca: 58, assombro: 88, estrada: 88, misterio: 70 } },
    { nome: "Curupira", versao: "Cidade", img: P + "curupira-cidade.webp", a: { uivo: 78, presenca: 82, assombro: 62, estrada: 72, misterio: 56 } },
    { nome: "Doutora", versao: "Laboratório", img: P + "doutora.webp", a: { uivo: 36, presenca: 86, assombro: 80, estrada: 50, misterio: 94 } },
    { nome: "Doutora", versao: "Máquina do Tempo", img: P + "doutora-maquina-do-tempo.webp", a: { uivo: 42, presenca: 72, assombro: 74, estrada: 58, misterio: 98 } },
    { nome: "Profeta", versao: "Glitter", img: P + "profeta.webp", a: { uivo: 66, presenca: 86, assombro: 80, estrada: 44, misterio: 88 } },
    { nome: "Profeta", versao: "Palco", img: P + "profeta-musical.webp", a: { uivo: 80, presenca: 92, assombro: 64, estrada: 52, misterio: 70 } },
    { nome: "Mapinguari", versao: "Mata", img: P + "mapinguari.webp", a: { uivo: 90, presenca: 62, assombro: 95, estrada: 60, misterio: 56 } },
    { nome: "Mapinguari", versao: "Fogo", img: P + "mapinguari-fogo.webp", a: { uivo: 84, presenca: 70, assombro: 88, estrada: 76, misterio: 50 } },
    { nome: "Meia-Noite", versao: "Encruzilhada", img: P + "meia-noite.webp", a: { uivo: 86, presenca: 74, assombro: 56, estrada: 72, misterio: 82 } },
    { nome: "Meia-Noite", versao: "Lamparina", img: P + "meia-noite-lamparina.webp", a: { uivo: 76, presenca: 82, assombro: 62, estrada: 60, misterio: 90 } },
    { nome: "Soucouyant", versao: "Fogo", img: P + "soucouyant.webp", a: { uivo: 54, presenca: 76, assombro: 94, estrada: 60, misterio: 82 } },
    { nome: "Soucouyant", versao: "Palco", img: P + "soucouyant-musical.webp", a: { uivo: 64, presenca: 90, assombro: 84, estrada: 56, misterio: 72 } }
  ];
  var LIMITE_RODADAS = 40;

  var meu = [], maq = [], pote = [], rodada = 0, escolhedor = "voce", estado = "inicio", escolhido = null, timerMaq = null;

  var elPlacar = document.getElementById("tf-placar"), elMsg = document.getElementById("tf-msg"),
      elMaq = document.getElementById("tf-maq"), elMinha = document.getElementById("tf-minha"),
      elPote = document.getElementById("tf-pote"),
      elFim = document.getElementById("tf-fim"), elFimTxt = document.getElementById("tf-fim-txt"),
      elAcao = document.getElementById("tf-acao");
  var elVisaoJogo = document.getElementById("tf-visao-jogo"), elVisaoCol = document.getElementById("tf-visao-colecao"),
      elColGrade = document.getElementById("tf-col-grade"), elColProg = document.getElementById("tf-col-progresso"),
      elColDetalhe = document.getElementById("tf-col-detalhe"),
      elAbaJogo = document.getElementById("tf-aba-jogo"), elAbaCol = document.getElementById("tf-aba-colecao");

  // ——— Coleção: cartas que já apareceram nas partidas do jogador ———
  // A chave é "Nome|Versão". Marca quando a carta é exibida virada pra cima na mesa:
  // a do jogador em qualquer rodada, a da máquina quando a rodada é revelada.
  var CHAVE_VISTAS = "awhuuu-trunfo-colecao";
  var vistas = {};
  try { (JSON.parse(localStorage.getItem(CHAVE_VISTAS) || "[]") || []).forEach(function (k) { vistas[k] = true; }); } catch (e) {}
  function chaveCarta(c) { return c.nome + "|" + c.versao; }
  function marcarVista(c) {
    if (!c) return;
    var k = chaveCarta(c);
    if (vistas[k]) return;
    vistas[k] = true;
    try { localStorage.setItem(CHAVE_VISTAS, JSON.stringify(Object.keys(vistas))); } catch (e) {}
  }

  function embaralha(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function som(nome) { if (window.AwKit) AwKit.som(nome); }
  function vibra(p) { if (window.AwKit) AwKit.vibra(p); }

  function cartaHTML(c, opts) {
    opts = opts || {};
    if (opts.verso) {
      return '<div class="tf-carta verso"><div class="tf-verso-moldura">' +
        '<span class="tf-verso-lua"></span><span class="tf-verso-lobo">🐺</span>' +
        '<span class="tf-verso-nome">TRUNFO<br>DA MATILHA</span><span class="tf-verso-sub">AWHUUU!</span>' +
        '</div></div>';
    }
    var linhas = ATRIBUTOS.map(function (at) {
      var v = c.a[at.id];
      var cls = "tf-at";
      if (opts.destaque === at.id && opts.rival) { var rv = opts.rival.a[at.id]; cls += v > rv ? " ganhou" : (v < rv ? " perdeu" : " empatou"); }
      var barra = '<span class="tf-barra"><i style="width:' + v + '%"></i></span>';
      var num = '<b class="tf-num">' + v + '</b>';
      if (opts.tocavel) return '<button type="button" class="' + cls + '" data-at="' + at.id + '"><span class="tf-at-nome">' + at.nome + '</span>' + barra + num + '</button>';
      return '<div class="' + cls + '"><span class="tf-at-nome">' + at.nome + '</span>' + barra + num + '</div>';
    }).join("");
    return '<div class="tf-carta">' +
      '<div class="tf-foto"><img src="' + c.img + '" alt="' + esc(c.nome) + '"><span class="tf-selo-versao">' + esc(c.versao) + '</span></div>' +
      '<div class="tf-faixa-nome"><span>' + esc(c.nome) + '</span></div>' +
      '<div class="tf-ats">' + linhas + '</div>' +
      '<p class="tf-rodape">AWHUUU! · TRUNFO DA MATILHA</p></div>';
  }
  function pilhaHTML(n, rotulo) {
    return '<div class="tf-pilha" aria-hidden="true"><span class="tf-pilha-cartas"><i></i><i></i><i></i></span><span class="tf-pilha-n">' + n + '</span><span class="tf-pilha-rot">' + rotulo + '</span></div>';
  }

  function pinta() {
    // Coleção: registra as cartas exibidas viradas pra cima nesta pintura da mesa.
    if (estado !== "inicio") {
      marcarVista(meu[0]);
      if (estado === "revelado") marcarVista(maq[0]);
    }
    elPlacar.innerHTML = '<span class="tf-pl-lado voce">VOCÊ <b>' + meu.length + '</b></span>' +
      '<span class="tf-pl-x">×</span>' +
      '<span class="tf-pl-lado maq"><b>' + maq.length + '</b> MÁQUINA</span>' +
      '<span class="tf-pl-rod">Rodada ' + Math.min(rodada + (estado === "revelado" ? 1 : 0), LIMITE_RODADAS) + ' de ' + LIMITE_RODADAS + '</span>';
    elPote.innerHTML = pote.length
      ? '<div class="tf-pote-caixa"><span class="tf-pote-cartas" aria-hidden="true"><i></i><i></i><i></i></span><span><b>POTE: ' + pote.length + ' cartas</b><br><small>quem vencer a rodada leva tudo</small></span></div>'
      : "";
    if (estado === "inicio" || !maq.length) { elMaq.innerHTML = ""; }
    else if (estado === "revelado") { elMaq.innerHTML = '<div class="tf-lado-linha"><p class="tf-lado">Carta da máquina</p>' + pilhaHTML(maq.length - 1, "no monte") + '</div>' + cartaHTML(maq[0], { destaque: escolhido, rival: meu[0] }); }
    else { elMaq.innerHTML = '<div class="tf-lado-linha"><p class="tf-lado">Carta da máquina</p>' + pilhaHTML(maq.length - 1, "no monte") + '</div>' + cartaHTML(maq[0], { verso: true }); }
    if (estado === "inicio" || !meu.length) { elMinha.innerHTML = ""; }
    else if (estado === "escolhendo" && escolhedor === "voce") { elMinha.innerHTML = '<div class="tf-lado-linha"><p class="tf-lado">Sua carta — toque num atributo</p>' + pilhaHTML(meu.length - 1, "no monte") + '</div>' + cartaHTML(meu[0], { tocavel: true }); }
    else if (estado === "revelado") { elMinha.innerHTML = '<div class="tf-lado-linha"><p class="tf-lado">Sua carta</p>' + pilhaHTML(meu.length - 1, "no monte") + '</div>' + cartaHTML(meu[0], { destaque: escolhido, rival: maq[0] }); }
    else { elMinha.innerHTML = '<div class="tf-lado-linha"><p class="tf-lado">Sua carta</p>' + pilhaHTML(meu.length - 1, "no monte") + '</div>' + cartaHTML(meu[0], {}); }
  }

  function novaPartida() {
    clearTimeout(timerMaq);
    var b = embaralha(BARALHO.slice());
    meu = b.slice(0, 11); maq = b.slice(11); pote = []; rodada = 0; escolhedor = "voce"; escolhido = null;
    estado = "escolhendo"; elFim.style.display = "none"; elAcao.innerHTML = "";
    elMsg.textContent = "Baralho dividido: 11 cartas pra cada. Você começa escolhendo o atributo.";
    pinta();
  }

  function melhorAtributo(c) {
    // A máquina conhece a própria carta, mas não é perfeita: erra a leitura de propósito
    // de vez em quando, pra partida ter virada (senão quem pega a iniciativa não larga mais).
    var ordenados = ATRIBUTOS.map(function (at) { return { id: at.id, v: c.a[at.id] }; }).sort(function (x, y) { return y.v - x.v; });
    var r = Math.random();
    if (r < 0.8) return ordenados[0].id;
    if (r < 0.95) return ordenados[1].id;
    return ordenados[Math.floor(Math.random() * ordenados.length)].id;
  }

  function vezDaMaquina() {
    elMsg.textContent = "A máquina está olhando a carta dela...";
    pinta();
    timerMaq = setTimeout(function () {
      if (estado !== "escolhendo") return;
      resolve(melhorAtributo(maq[0]), "maquina");
    }, 1100);
  }

  function resolve(atId, quem) {
    if (estado !== "escolhendo" || quem !== escolhedor || !meu.length || !maq.length) return;
    estado = "revelado"; escolhido = atId;
    var minhaCarta = meu[0], maqCarta = maq[0];
    var meuV = minhaCarta.a[atId], maqV = maqCarta.a[atId];
    var nomeAt = ATRIBUTOS.filter(function (a) { return a.id === atId; })[0].nome;
    som("escolha"); pinta();
    var resultado = meuV > maqV ? "voce" : (maqV > meuV ? "maquina" : "empate");
    setTimeout(function () {
      meu.shift(); maq.shift(); rodada++;
      if (resultado === "empate") {
        pote.push(minhaCarta, maqCarta);
        elMsg.innerHTML = "<b>Empate em " + nomeAt + " (" + meuV + " × " + maqV + ")!</b> As cartas vão pro pote (" + pote.length + "). Quem vencer a próxima leva tudo.";
        som("erro");
      } else {
        var monte = resultado === "voce" ? meu : maq;
        var ganhas = embaralha([minhaCarta, maqCarta].concat(pote));
        ganhas.forEach(function (c) { monte.push(c); });
        var eraPote = pote.length; pote = [];
        escolhedor = resultado;
        if (resultado === "voce") { elMsg.innerHTML = "<b>Você levou!</b> " + nomeAt + ": " + meuV + " × " + maqV + "." + (eraPote ? " E o pote de " + eraPote + " cartas é seu." : "") + " Escolha o próximo atributo."; som("acerto"); vibra(25); }
        else { elMsg.innerHTML = "<b>A máquina levou.</b> " + nomeAt + ": " + meuV + " × " + maqV + "." + (eraPote ? " E ela ficou com o pote de " + eraPote + "." : "") + " Agora é ela quem escolhe."; som("erro"); vibra(50); }
      }
      if (fimDeJogo()) return;
      estado = "escolhendo"; escolhido = null;
      elAcao.innerHTML = escolhedor === "voce" ? "" : '<button type="button" class="botao" id="tf-vai">Ver a escolha da máquina</button>';
      if (escolhedor === "maquina") {
        var bv = document.getElementById("tf-vai");
        if (bv) bv.onclick = function () { elAcao.innerHTML = ""; vezDaMaquina(); };
        elMsg.innerHTML += " Toque no botão pra seguir.";
      }
      pinta();
    }, 1250);
  }

  function fimDeJogo() {
    var acabou = !meu.length || !maq.length || rodada >= LIMITE_RODADAS;
    if (!acabou) return false;
    estado = "fim";
    var venci = meu.length > maq.length, empate = meu.length === maq.length;
    var P = window.Palhetas;
    var g = null, b = [];
    if (venci) {
      try { localStorage.setItem("awhuuu-trunfo-rei", "1"); } catch (e) {}
      g = P ? P.ganha("trunfo-vitoria", { silencio: true }) : null;
      som("vitoria");
    } else { som("erro"); }
    b = P ? P.partida("trunfo-matilha", { silencio: true }) : [];
    if (P) P.resumo([g].concat(b));
    elFimTxt.innerHTML = (venci
      ? "<b>🃏 Você é o Rei do Trunfo!</b> " + (maq.length === 0 ? "Ficou com todas as cartas da mesa." : "No limite de rodadas, você tinha mais cartas: " + meu.length + " × " + maq.length + ".") + " O selo Rei do Trunfo foi pra sua estante." + (g && g.pago > 0 ? " E " + g.pago + " palhetas da vitória caíram na carteira." : (g ? " As palhetas de vitória de hoje já foram; amanhã tem mais." : ""))
      : empate
      ? "<b>Empate de matilha!</b> " + meu.length + " × " + maq.length + " no fim das " + LIMITE_RODADAS + " rodadas. Ninguém uiva sozinho: revanche?"
      : "<b>A máquina levou o baralho.</b> " + meu.length + " × " + maq.length + ". As cartas se vingam: embaralha e vai de novo.") + (P && P.bonusTexto ? P.bonusTexto(b) : "");
    elFim.style.display = "block";
    // Rodada do Yuri 20/12 (infra:compartilhar-todos-jogos): cartão dos Stories e bloco de compartilhar, o mesmo código do Show e da Prova.
    var placar = meu.length + " × " + maq.length, url = location.origin + location.pathname;
    var txt = venci ? "Virei Rei do Trunfo da Matilha no Awhuuu! (" + placar + "). Encara a máquina?" : "Joguei o Trunfo da Matilha no Awhuuu!: " + placar + " contra a máquina. Encara?";
    var bc = document.getElementById("tf-cartao"); if (bc) bc.onclick = function () { if (window.cartaoAwhuuu) cartaoAwhuuu({ img: "/img/jogos/trunfo-da-matilha.webp", rotulo: "TRUNFO DA MATILHA · " + placar, titulo: venci ? "REI DO TRUNFO" : (empate ? "EMPATE" : "REVANCHE?"), linha: (venci ? "Fiquei com o baralho da matilha." : "A máquina ainda manda no baralho.") + " Encara em awhuuu.com.br/jogos", arquivo: "awhuuu-trunfo.png", texto: txt, url: url }); };
    if (window.jogoFim) jogoFim(document.getElementById("tf-social"), { slug: "trunfo-matilha", texto: txt, convite: "Gostou do baralho? O Bilhete do Lobo leva as histórias, os achados e os jogos da casa pro teu e-mail, de graça. Deixa teu e-mail e entra pra matilha." });
    elAcao.innerHTML = ""; pinta();
    elMsg.textContent = venci ? "Partida sua. A matilha reconhece o Rei do Trunfo." : (empate ? "Tudo igual no fim." : "A máquina ficou com o baralho desta vez.");
    return true;
  }

  // ——— Tela de Coleção ———
  function pintaColecao() {
    var n = BARALHO.filter(function (c) { return vistas[chaveCarta(c)]; }).length;
    elColProg.textContent = "Você já viu " + n + " de " + BARALHO.length + " cartas. Jogue partidas pra revelar os retratos que faltam.";
    elColGrade.innerHTML = BARALHO.map(function (c) {
      var vista = !!vistas[chaveCarta(c)];
      return '<button type="button" class="tf-col-item' + (vista ? "" : " oculta") + '" data-chave="' + esc(chaveCarta(c)) + '">' +
        '<span class="tf-col-foto"><img src="' + c.img + '" alt="' + (vista ? esc(c.nome) : "") + '" loading="lazy"></span>' +
        '<span class="tf-col-nome">' + esc(c.nome) + '</span>' +
        '<span class="tf-col-versao">' + esc(c.versao) + '</span></button>';
    }).join("");
  }
  function detalheColecao(chave) {
    var c = null;
    BARALHO.forEach(function (x) { if (chaveCarta(x) === chave) c = x; });
    if (!c) { elColDetalhe.innerHTML = ""; return; }
    if (vistas[chave]) {
      elColDetalhe.innerHTML = cartaHTML(c, {});
    } else {
      elColDetalhe.innerHTML = cartaHTML(c, { verso: true }) +
        '<p class="miudo tf-col-aviso"><b>' + esc(c.nome) + " · " + esc(c.versao) + '</b> ainda não apareceu nas suas partidas. Embaralhe e jogue pra revelar o retrato e os atributos.</p>';
    }
    elColDetalhe.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function mostrarColecao(abrir) {
    elVisaoJogo.hidden = abrir;
    elVisaoCol.hidden = !abrir;
    elAbaJogo.classList.toggle("ativa", !abrir);
    elAbaCol.classList.toggle("ativa", abrir);
    elAbaJogo.setAttribute("aria-selected", abrir ? "false" : "true");
    elAbaCol.setAttribute("aria-selected", abrir ? "true" : "false");
    if (abrir) pintaColecao();
  }
  if (elColGrade) elColGrade.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-chave]");
    if (b) detalheColecao(b.getAttribute("data-chave"));
  });
  if (elAbaJogo) elAbaJogo.onclick = function () { mostrarColecao(false); };
  if (elAbaCol) elAbaCol.onclick = function () { mostrarColecao(true); };

  raiz.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-at]");
    if (!btn) return;
    if (estado !== "escolhendo" || escolhedor !== "voce") return;
    resolve(btn.getAttribute("data-at"), "voce");
  });
  var bn = document.getElementById("tf-de-novo"); if (bn) bn.onclick = novaPartida;
  var br = document.getElementById("tf-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  var bc = document.getElementById("tf-comecar"); if (bc) bc.onclick = novaPartida;
  pinta();
})();
