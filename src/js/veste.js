// Veste a Matilha — o guarda-roupa da Matilha. Missões de ocasião: escolha o look certo
// pro compromisso do personagem. Acertos pagam "veste-acerto"; completar a rodada marca
// o selo Estilista da Matilha. O cartão do look (canvas) é o material que alimenta a HQ
// e as redes: figurino desenhado aqui é figurino da história.
(function () {
  "use strict";
  var palco = document.getElementById("vm-palco"); if (!palco) return;
  var LOOKS = [
    { id: "palco", nome: "Palco", img: "/img/veste/lobo-palco.webp", desc: "Jaqueta de couro com tachas, jeans e coturno." },
    { id: "rua", nome: "Rua", img: "/img/veste/lobo-rua.webp", desc: "Jaqueta jeans, camiseta de caveira, corrente e tênis gasto." },
    { id: "entrevista", nome: "Entrevista", img: "/img/veste/lobo-entrevista.webp", desc: "Blazer preto, camisa de osso aberta e óculos na testa." },
    { id: "verao", nome: "Verão", img: "/img/veste/lobo-verao.webp", desc: "Camisa florida de hibisco, bermuda, chinelo e óculos escuros." }
  ];
  var MISSOES = [
    { texto: "Show de sábado no bar: o Lobo sobe ao palco e a casa lota.", look: "palco" },
    { texto: "Rolê pela cidade pra garimpar discos nas lojas da Cena.", look: "rua" },
    { texto: "Entrevista pra revista de rock: foto e conversa séria.", look: "entrevista" },
    { texto: "Churrasco de domingo na laje, com a Matilha inteira.", look: "verao" }
  ];
  var img = document.getElementById("vm-img"), nomeLook = document.getElementById("vm-look-nome"),
      descLook = document.getElementById("vm-look-desc"), missaoEl = document.getElementById("vm-missao"),
      msg = document.getElementById("vm-msg"), fim = document.getElementById("vm-fim"), fimTxt = document.getElementById("vm-fim-txt"),
      btnConf = document.getElementById("vm-confirma"), livre = false;
  var atual = 0, rodada = [], mi = 0, tent = 0, acertos = 0, ganhos = [];
  function treme(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function mostra() {
    var l = LOOKS[atual];
    img.src = l.img; img.alt = "Lobo com o look " + l.nome;
    nomeLook.textContent = l.nome; descLook.textContent = l.desc;
    document.querySelectorAll(".vm-mini").forEach(function (b, i) { b.classList.toggle("on", i === atual); });
  }
  function embaralha(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function novaRodada() {
    rodada = embaralha(MISSOES.slice()).slice(0, 3); mi = 0; acertos = 0; ganhos = [];
    fim.style.display = "none"; btnConf.style.display = ""; missao();
  }
  function missao() {
    tent = 0;
    missaoEl.innerHTML = livre ? "Modo livre: monte o look que quiser e salve o cartão." :
      "<b>Missão " + (mi + 1) + " de 3:</b> " + rodada[mi].texto;
    msg.textContent = "Passe os looks com as setas ou as miniaturas e confirme.";
  }
  function confirma() {
    if (livre) return;
    var m = rodada[mi], P = window.Palhetas;
    if (LOOKS[atual].id === m.look) {
      acertos++; treme([40, 40, 80]);
      if (P) { var g = P.ganha("veste-acerto", { silencio: true }); if (g) ganhos.push(g); }
      msg.textContent = "É esse! O Lobo aprovou no espelho. 🐺";
      mi++; if (mi >= rodada.length) fecha(); else setTimeout(missao, 900);
    } else {
      tent++; treme(120);
      if (tent >= 2) { msg.textContent = "Não era esse... o certo era o look " + LOOKS.filter(function (l) { return l.id === m.look; })[0].nome + ". Próxima missão."; mi++; if (mi >= rodada.length) fecha(); else setTimeout(missao, 1400); }
      else msg.textContent = "Hmm, esse look não combina com o compromisso. Tenta outro.";
    }
  }
  function fecha() {
    var P = window.Palhetas;
    if (P) { var b = P.partida("veste-a-matilha", { silencio: true }); if (b && b.length) ganhos = ganhos.concat(b); P.resumo(ganhos); }
    if (acertos === 3) { try { localStorage.setItem("awhuuu-veste-rodada", "1"); } catch (e) {} }
    fimTxt.innerHTML = "<b>Rodada completa: " + acertos + " de 3 looks certos.</b> " +
      (acertos === 3 ? "Estilista da Matilha! O guarda-roupa inteiro rendeu selo novo na Carteira." : "Salve o cartão do seu look favorito e tente a rodada perfeita de novo.");
    fim.style.display = "block"; btnConf.style.display = "none";
    missaoEl.innerHTML = "Fim da rodada — o espelho descansa.";
  }
  document.getElementById("vm-ant").onclick = function () { atual = (atual + LOOKS.length - 1) % LOOKS.length; mostra(); };
  document.getElementById("vm-prox").onclick = function () { atual = (atual + 1) % LOOKS.length; mostra(); };
  document.querySelectorAll(".vm-mini").forEach(function (b, i) { b.onclick = function () { atual = i; mostra(); }; });
  btnConf.onclick = confirma;
  document.getElementById("vm-de-novo").onclick = function () { livre = false; novaRodada(); };
  document.getElementById("vm-livre").onclick = function () { livre = true; fim.style.display = "none"; btnConf.style.display = "none"; missao(); };
  var br = document.getElementById("vm-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  // Cartão do look: canvas 1080×1350 com o look, o nome e a marca — material pra HQ e pras redes.
  document.getElementById("vm-cartao").onclick = function () {
    var l = LOOKS[atual], im = new Image();
    im.onload = function () {
      var c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
      var x = c.getContext("2d");
      x.fillStyle = "#0A0A0A"; x.fillRect(0, 0, 1080, 1350);
      var esc = Math.max(1080 / im.width, 1170 / im.height), w = im.width * esc, h = im.height * esc;
      x.drawImage(im, (1080 - w) / 2, 0, w, h);
      x.fillStyle = "rgba(10,10,10,.88)"; x.fillRect(0, 1170, 1080, 180);
      x.fillStyle = "#D5060C"; x.fillRect(0, 1170, 1080, 6);
      x.textAlign = "center"; x.fillStyle = "#F4D49A";
      x.font = "700 54px 'Space Mono', monospace"; x.fillText("LOBO · LOOK " + l.nome.toUpperCase(), 540, 1252);
      x.fillStyle = "#D99E62"; x.font = "700 34px 'Space Mono', monospace";
      x.fillText("VESTE A MATILHA · awhuuu.com.br", 540, 1312);
      var a = document.createElement("a");
      a.download = "veste-a-matilha-lobo-" + l.id + ".png"; a.href = c.toDataURL("image/png"); a.click();
      msg.textContent = "Cartão salvo! Esse figurino pode aparecer na HQ da Matilha. 🧥";
    };
    im.src = l.img;
  };
  mostra(); novaRodada();
})();
