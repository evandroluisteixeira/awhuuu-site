// Veste a Matilha — o guarda-roupa da Matilha. Missões de ocasião: escolha o look certo
// pro compromisso do personagem. Acertos pagam "veste-acerto"; rodada perfeita marca o
// selo Estilista da Matilha. O cartão do look (canvas) é material pra HQ e pras redes.
(function () {
  "use strict";
  if (!document.getElementById("vm-palco")) return;
  var PERSONAGENS = [
    { id: "lobo", nome: "LOBO", looks: [
      { id: "palco", nome: "Palco", img: "/img/veste/lobo-palco.webp", desc: "Jaqueta de couro com tachas, jeans e coturno." },
      { id: "rua", nome: "Rua", img: "/img/veste/lobo-rua.webp", desc: "Jaqueta jeans, camiseta de caveira, corrente e tênis gasto." },
      { id: "entrevista", nome: "Entrevista", img: "/img/veste/lobo-entrevista.webp", desc: "Blazer preto, camisa de osso aberta e óculos na testa." },
      { id: "verao", nome: "Verão", img: "/img/veste/lobo-verao.webp", desc: "Camisa florida de hibisco, bermuda, chinelo e óculos escuros." } ],
      missoes: [
        { texto: "Show de sábado no bar: ele sobe ao palco e a casa lota.", look: "palco" },
        { texto: "Rolê pela cidade pra garimpar discos nas lojas da Cena.", look: "rua" },
        { texto: "Entrevista pra revista de rock: foto e conversa séria.", look: "entrevista" },
        { texto: "Churrasco de domingo na laje, com a Matilha inteira.", look: "verao" } ] },
    { id: "vampira", nome: "VAMPIRA", looks: [
      { id: "palco", nome: "Palco", img: "/img/veste/vampira-palco.webp", desc: "Jaqueta de couro sobre renda, arrastão e coturno." },
      { id: "rua", nome: "Rua", img: "/img/veste/vampira-rua.webp", desc: "Jaquetão jeans, camiseta de filme de terror, minissaia e tênis." },
      { id: "entrevista", nome: "Entrevista", img: "/img/veste/vampira-entrevista.webp", desc: "Blazer de veludo, blusa de osso, saia longa e bota de salto." },
      { id: "verao", nome: "Verão", img: "/img/veste/vampira-verao.webp", desc: "Vestido de renda, chapéu de aba larga e guarda-sol preto." } ],
      missoes: [
        { texto: "Show da banda dela num clube gótico: ela canta e apresenta.", look: "palco" },
        { texto: "Feira de vinil e brechó no centro, com a Matilha.", look: "rua" },
        { texto: "Capa de revista: ensaio de fotos e entrevista.", look: "entrevista" },
        { texto: "Tarde de sol no parque — ela odeia, mas a Matilha chamou.", look: "verao" } ] }
,
    { id: "criatura", nome: "CRIATURA", looks: [
      { id: "palco", nome: "Palco", img: "/img/veste/criatura-palco.webp", desc: "Colete de patches, costuras à mostra e coturno." },
      { id: "rua", nome: "Rua", img: "/img/veste/criatura-rua.webp", desc: "Jaqueta remendada, calça rasgada e tênis surrado." },
      { id: "entrevista", nome: "Entrevista", img: "/img/veste/criatura-entrevista.webp", desc: "Blazer preto e camisa de osso — costuras inclusas." },
      { id: "verao", nome: "Verão", img: "/img/veste/criatura-verao.webp", desc: "Regata de patches, bermuda e chinelo remendado." } ],
      missoes: [
        { texto: "Show punk no galpão: ela segura a base da banda.", look: "palco" },
        { texto: "Mutirão pra montar o palco do festival da Cena.", look: "rua" },
        { texto: "Entrevista sobre o som da banda pra um zine.", look: "entrevista" },
        { texto: "Domingo de calor: churrasco e piscina de caixa d'água.", look: "verao" } ] },
    { id: "morto-vivo", nome: "MORTO-VIVO", looks: [
      { id: "palco", nome: "Palco", img: "/img/veste/morto-vivo-palco.webp", desc: "Fraque, cartola e gravata-borboleta vermelha." },
      { id: "rua", nome: "Rua", img: "/img/veste/morto-vivo-rua.webp", desc: "Sobretudo surrado e cartola amassada de todo dia." },
      { id: "entrevista", nome: "Entrevista", img: "/img/veste/morto-vivo-entrevista.webp", desc: "Fraque alinhado, colete de osso e microfone vintage." },
      { id: "verao", nome: "Verão", img: "/img/veste/morto-vivo-verao.webp", desc: "Camisa leve, bermuda social e a cartola de sempre." } ],
      missoes: [
        { texto: "Noite de gravação do podcast: ele apresenta a Matilha.", look: "palco" },
        { texto: "Compras no centro: discos e um caixão novo.", look: "rua" },
        { texto: "Entrevista de TV sobre o podcast do cemitério.", look: "entrevista" },
        { texto: "Piquenique da Matilha no parque, em pleno sol.", look: "verao" } ] },
    { id: "bruxa", nome: "BRUXA", looks: [
      { id: "palco", nome: "Palco", img: "/img/veste/bruxa-palco.webp", desc: "Xale de rendas, saia rodada e ervas no bolso." },
      { id: "rua", nome: "Rua", img: "/img/veste/bruxa-rua.webp", desc: "Vestido florido gasto, chinelo e sacola de feira." },
      { id: "entrevista", nome: "Entrevista", img: "/img/veste/bruxa-entrevista.webp", desc: "Conjuntinho arrumado e o colar de alho de gala." },
      { id: "verao", nome: "Verão", img: "/img/veste/bruxa-verao.webp", desc: "Saída de praia sobre o vestido, chapéu de palha torto." } ],
      missoes: [
        { texto: "Roda de histórias na festa da tainha: ela é a atração.", look: "palco" },
        { texto: "Feira de manhã cedo: peixe, ervas e fofoca da ilha.", look: "rua" },
        { texto: "Entrevista pra TV sobre as lendas de Florianópolis.", look: "entrevista" },
        { texto: "Praia com as netas da vizinha — e a Matilha junto.", look: "verao" } ] },
    { id: "curupira", nome: "CURUPIRA", looks: [
      { id: "palco", nome: "Palco", img: "/img/veste/curupira-palco.webp", desc: "Pintura de urucum, colares de sementes e os pés virados." },
      { id: "rua", nome: "Rua", img: "/img/veste/curupira-rua.webp", desc: "Camiseta de banda, bermuda e fones no pescoço." },
      { id: "entrevista", nome: "Entrevista", img: "/img/veste/curupira-entrevista.webp", desc: "Camisa de linho e o cabelo de fogo bem penteado." },
      { id: "verao", nome: "Verão", img: "/img/veste/curupira-verao.webp", desc: "Bermuda de banho e nada mais — a mata é o guarda-roupa." } ],
      missoes: [
        { texto: "Festa na clareira: ele guarda a entrada da mata.", look: "palco" },
        { texto: "Visita à cidade pra um show da Cena na praça.", look: "rua" },
        { texto: "Entrevista sobre a defesa das matas da ilha.", look: "entrevista" },
        { texto: "Banho de cachoeira com a Matilha no calorão.", look: "verao" } ] }
  ];
  var img = document.getElementById("vm-img"), nomeLook = document.getElementById("vm-look-nome"),
      descLook = document.getElementById("vm-look-desc"), missaoEl = document.getElementById("vm-missao"),
      msg = document.getElementById("vm-msg"), fim = document.getElementById("vm-fim"), fimTxt = document.getElementById("vm-fim-txt"),
      btnConf = document.getElementById("vm-confirma"), minis = document.getElementById("vm-minis"), livre = false;
  var pers = 0, atual = 0, rodada = [], mi = 0, tent = 0, acertos = 0, ganhos = [];
  function P() { return PERSONAGENS[pers]; }
  function treme(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function montaMinis() {
    minis.innerHTML = "";
    P().looks.forEach(function (l, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "vm-mini" + (i === atual ? " on" : ""); b.textContent = l.nome;
      b.onclick = function () { atual = i; mostra(); };
      minis.appendChild(b);
    });
  }
  function mostra() {
    var l = P().looks[atual];
    img.src = l.img; img.alt = P().nome + " com o look " + l.nome;
    nomeLook.textContent = l.nome; descLook.textContent = l.desc;
    minis.querySelectorAll(".vm-mini").forEach(function (b, i) { b.classList.toggle("on", i === atual); });
  }
  function embaralha(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function novaRodada() { rodada = embaralha(P().missoes.slice()).slice(0, 3); mi = 0; acertos = 0; ganhos = []; fim.style.display = "none"; btnConf.style.display = ""; missao(); }
  function missao() {
    tent = 0;
    missaoEl.innerHTML = livre ? "Modo livre: monte o look que quiser e salve o cartão." : "<b>Missão " + (mi + 1) + " de 3:</b> " + rodada[mi].texto;
    msg.textContent = "Passe os looks com as setas ou as miniaturas e confirme.";
  }
  function confirma() {
    if (livre) return;
    var m = rodada[mi], PL = window.Palhetas;
    if (P().looks[atual].id === m.look) {
      acertos++; treme([40, 40, 80]);
      if (PL) { var g = PL.ganha("veste-acerto", { silencio: true }); if (g) ganhos.push(g); }
      msg.textContent = "É esse! " + P().nome + " aprovou no espelho.";
      mi++; if (mi >= rodada.length) fecha(); else setTimeout(missao, 900);
    } else {
      tent++; treme(120);
      if (tent >= 2) { msg.textContent = "Não era esse... o certo era o look " + P().looks.filter(function (l) { return l.id === m.look; })[0].nome + ". Próxima missão."; mi++; if (mi >= rodada.length) fecha(); else setTimeout(missao, 1400); }
      else msg.textContent = "Hmm, esse look não combina com o compromisso. Tenta outro.";
    }
  }
  function fecha() {
    var PL = window.Palhetas;
    if (PL) { var b = PL.partida("veste-a-matilha", { silencio: true }); if (b && b.length) ganhos = ganhos.concat(b); PL.resumo(ganhos); }
    if (acertos === 3) { try { localStorage.setItem("awhuuu-veste-rodada", "1"); } catch (e) {} }
    fimTxt.innerHTML = "<b>Rodada completa: " + acertos + " de 3 looks certos.</b> " + (acertos === 3 ? "Estilista da Matilha! O guarda-roupa rendeu selo na Carteira." : "Salve o cartão do seu look favorito e tente a rodada perfeita de novo.");
    fim.style.display = "block"; btnConf.style.display = "none";
    missaoEl.innerHTML = "Fim da rodada — o espelho descansa.";
  }
  document.querySelectorAll(".vm-pers").forEach(function (b) {
    b.onclick = function () {
      pers = +b.getAttribute("data-pers"); atual = 0; livre = false;
      document.querySelectorAll(".vm-pers").forEach(function (x) { x.classList.toggle("on", x === b); });
      // Trilha aprovada pelo Evandro (15/12): groove funk-rock em loop, começa no 1º toque.
  var trilha = new Audio("/audio/veste-trilha.mp3");
  trilha.loop = true; trilha.volume = 0.42;
  var somBtn = document.getElementById("vm-som");
  function ligaSom() { trilha.play().catch(function () {}); if (somBtn) somBtn.textContent = "🔊 Trilha on"; document.removeEventListener("pointerdown", ligaSom); }
  document.addEventListener("pointerdown", ligaSom);
  if (somBtn) somBtn.onclick = function () { if (trilha.paused) { trilha.play().catch(function () {}); somBtn.textContent = "🔊 Trilha on"; } else { trilha.pause(); somBtn.textContent = "🔇 Trilha off"; } };
  montaMinis(); mostra(); novaRodada();
    };
  });
  document.getElementById("vm-ant").onclick = function () { atual = (atual + P().looks.length - 1) % P().looks.length; mostra(); };
  document.getElementById("vm-prox").onclick = function () { atual = (atual + 1) % P().looks.length; mostra(); };
  btnConf.onclick = confirma;
  document.getElementById("vm-de-novo").onclick = function () { livre = false; novaRodada(); };
  document.getElementById("vm-livre").onclick = function () { livre = true; fim.style.display = "none"; btnConf.style.display = "none"; missao(); };
  var br = document.getElementById("vm-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  // 23/12/2026 [Yuri]: o cartão do look usa o mesmo cartão dos outros jogos (cartao.js: Stories 1080x1920,
  // Compartilhar, Baixar e Copiar texto). Sem o cartao.js, fica o cartão antigo, só para baixar.
  document.getElementById("vm-cartao").onclick = function () {
    var l = P().looks[atual];
    if (window.cartaoAwhuuu) {
      var res = (fim.style.display === "block" && !livre) ? " Rodada: " + acertos + " de 3 looks certos." : "";
      cartaoAwhuuu({ img: l.img, rotulo: "VESTE A MATILHA · LOOK " + l.nome.toUpperCase(), titulo: P().nome,
        linha: l.desc + res, arquivo: "veste-a-matilha-" + P().id + "-" + l.id + ".png",
        texto: "Montei o look " + l.nome + " de " + P().nome.charAt(0) + P().nome.slice(1).toLowerCase() + " na Veste a Matilha do Awhuuu!." + res + " Monta o teu:",
        url: location.origin + location.pathname });
      return;
    }
    var im = new Image();
    im.onload = function () {
      var c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
      var x = c.getContext("2d");
      x.fillStyle = "#0A0A0A"; x.fillRect(0, 0, 1080, 1350);
      var esc = Math.max(1080 / im.width, 1170 / im.height), w = im.width * esc, h = im.height * esc;
      x.drawImage(im, (1080 - w) / 2, 0, w, h);
      x.fillStyle = "rgba(10,10,10,.88)"; x.fillRect(0, 1170, 1080, 180);
      x.fillStyle = "#D5060C"; x.fillRect(0, 1170, 1080, 6);
      x.textAlign = "center"; x.fillStyle = "#F4D49A";
      x.font = "700 54px 'Space Mono', monospace"; x.fillText(P().nome + " · LOOK " + l.nome.toUpperCase(), 540, 1252);
      x.fillStyle = "#D99E62"; x.font = "700 34px 'Space Mono', monospace";
      x.fillText("VESTE A MATILHA · awhuuu.com.br", 540, 1312);
      var a = document.createElement("a");
      a.download = "veste-a-matilha-" + P().id + "-" + l.id + ".png"; a.href = c.toDataURL("image/png"); a.click();
      msg.textContent = "Cartão salvo! Esse figurino pode aparecer na HQ da Matilha. 🧥";
    };
    im.src = l.img;
  };
  montaMinis(); mostra(); novaRodada();
})();
