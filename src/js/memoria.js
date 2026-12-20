// Memória da Matilha — jogo da memória com capas reais de discos (Evandro, 14/12/2026).
// Curadoria, textos de descoberta e verso da carta: Muse. Par = 1 palheta; partida completa = 5 (teto do sistema).
(function () {
  "use strict";
  var box = document.getElementById("mem");
  if (!box || !window.MEM_DISCOS) return;
  var P = window.Palhetas;
  var JOGO = "memoria-matilha";
  var DISCOS = window.MEM_DISCOS;
  var estado = null, timer = null;

  function embaralha(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }

  function inicio() {
    var soc = document.getElementById("mem-social"); if (soc) soc.innerHTML = "";
    box.innerHTML = '<div class="mem-intro"><p class="rotulo">Jogo da memória</p>' +
      "<p>Vire as cartas e ache os pares de capas. Cada par aberto conta a história do disco — a partida é também uma aula de repertório.</p>" +
      '<p class="botoes"><button type="button" class="botao" id="mem-8">8 pares · aquecimento</button> ' +
      '<button type="button" class="botao contorno" id="mem-12">12 pares · matilha inteira</button></p>' +
      '<p class="miudo">1 palheta por par · 5 pela partida completa · recorde fica neste aparelho.</p></div>';
    document.getElementById("mem-8").onclick = function () { partida(8); };
    document.getElementById("mem-12").onclick = function () { partida(12); };
  }

  function partida(n) {
    var sel = embaralha(DISCOS.slice()).slice(0, n);
    var cartas = embaralha(sel.concat(sel).map(function (d, i) { return { d: d, k: i }; }));
    estado = { n: n, abertas: [], pares: 0, jogadas: 0, seg: 0, trava: false, fim: false, comecou: false };
    clearInterval(timer); // Refino 15/12: o relógio só anda a partir da primeira carta virada (antes contava desde a distribuição)
    box.innerHTML = '<div class="mem-topo"><p class="rotulo">Memória da Matilha · ' + n + ' pares</p>' +
      '<p class="mem-stats"><span id="mem-pares">0/' + n + ' pares</span> · <span id="mem-jog">0 viradas</span> · <span id="mem-tempo">0:00</span></p></div>' +
      '<div class="mem-grade n' + n + '">' + cartas.map(function (c, i) {
        return '<button type="button" class="mem-carta" data-i="' + i + '" data-slug="' + c.d.slug + '" aria-label="Carta ' + (i + 1) + ', virada para baixo">' +
          '<span class="mem-face mem-verso"></span>' +
          '<span class="mem-face mem-frente"><img src="/img/jogos/memoria/' + c.d.slug + '.jpg" alt="" aria-hidden="true"></span></button>'; // sem alt: o nome do disco não pode vazar antes de virar
      }).join("") + "</div>" +
      '<div class="mem-desc" role="status"></div><div class="mem-aviso" aria-hidden="true"></div>' +
      '<p><button type="button" class="botao contorno" id="mem-re">Recomeçar</button></p>';
    document.getElementById("mem-re").onclick = inicio;
    box.querySelectorAll(".mem-carta").forEach(function (b) { b.onclick = function () { vira(b); }; });
    estado.cartas = cartas;
  }

  function nome(b) { var d = DISCOS.filter(function (x) { return x.slug === b.dataset.slug; })[0]; return d ? d.disco + " — " + d.banda : ""; }
  function fecha(x) { x.classList.remove("aberta"); x.setAttribute("aria-label", "Carta " + (+x.dataset.i + 1) + ", virada para baixo"); }
  var avisoT = null;
  function aviso(html) { var el = document.querySelector(".mem-aviso"); if (!el) return; el.innerHTML = html; el.classList.add("on"); clearTimeout(avisoT); avisoT = setTimeout(function () { el.classList.remove("on"); }, 2600); }
  function vira(b) {
    if (!estado || estado.fim) return;
    if (b.classList.contains("aberta") || b.classList.contains("par")) return;
    // Refino 15/12: tocar numa terceira carta durante a pausa do erro fecha as duas na hora e segue o jogo
    if (estado.trava) { clearTimeout(estado.travaT); estado.erradas.forEach(fecha); estado.trava = false; }
    if (!estado.comecou) { estado.comecou = true; timer = setInterval(function () { estado.seg++; var t = document.getElementById("mem-tempo"); if (t) t.textContent = fmt(estado.seg); }, 1000); }
    b.classList.add("aberta"); b.setAttribute("aria-label", nome(b));
    estado.abertas.push(b);
    if (estado.abertas.length < 2) return;
    estado.jogadas++;
    document.getElementById("mem-jog").textContent = estado.jogadas + " viradas";
    var a = estado.abertas[0], c = estado.abertas[1];
    estado.abertas = [];
    if (a.dataset.slug === c.dataset.slug) {
      a.classList.add("par"); c.classList.add("par");
      estado.pares++;
      document.getElementById("mem-pares").textContent = estado.pares + "/" + estado.n + " pares";
      var d = DISCOS.filter(function (x) { return x.slug === a.dataset.slug; })[0];
      document.querySelector(".mem-desc").innerHTML = "<strong>" + d.banda + " — " + d.disco + " (" + d.ano + ")</strong><br>" + d.linha;
      aviso("<strong>Par!</strong> " + d.disco + " — " + d.banda + " (" + d.ano + ")");
      if (P) P.ganha("memoria-par", { silencio: true });
      if (estado.pares === estado.n) fim();
    } else {
      estado.trava = true; estado.erradas = [a, c];
      estado.travaT = setTimeout(function () { fecha(a); fecha(c); estado.trava = false; }, 850);
    }
  }

  function fim() {
    estado.fim = true; clearInterval(timer);
    var chave = "awhuuu-memoria-recorde-" + estado.n, ant = +(localStorage.getItem(chave) || 0);
    var recorde = !ant || estado.seg < ant;
    if (recorde) try { localStorage.setItem(chave, String(estado.seg)); } catch (e) {}
    if (estado.n === 12) try { localStorage.setItem("awhuuu-memoria-dificil", "1"); } catch (e) {}
    var lista = [];
    if (P) { lista.push(P.ganha("memoria-partida", { silencio: true })); lista = lista.concat(P.partida(JOGO, { silencio: true })); P.resumo(lista); }
    document.querySelector(".mem-desc").innerHTML = "<strong>Partida completa!</strong> " + estado.n + " pares em " + fmt(estado.seg) + ", com " + estado.jogadas + " viradas." + (recorde ? " Novo recorde neste aparelho!" : "") +
      '<p class="botoes"><button type="button" class="botao" id="mem-de-novo">Jogar de novo</button> <button type="button" class="botao contorno" id="mem-cartao">Cartão pros Stories</button></p>';
    // Rodada do Yuri 20/12 (infra:compartilhar-todos-jogos): cartão dos Stories e bloco de compartilhar, o mesmo código do Show e da Prova.
    var n = estado.n, seg = estado.seg, jog = estado.jogadas, url = location.origin + location.pathname;
    var txt = "Achei os " + n + " pares de capas em " + fmt(seg) + " na Memória da Matilha, no Awhuuu!. Faz melhor?";
    document.getElementById("mem-de-novo").onclick = inicio;
    document.getElementById("mem-cartao").onclick = function () { if (window.cartaoAwhuuu) cartaoAwhuuu({ img: "/img/jogos/memoria-verso.webp", rotulo: "MEMÓRIA DA MATILHA · " + n + " PARES", titulo: fmt(seg), linha: jog + " viradas para achar todas as capas. Faz melhor em awhuuu.com.br/jogos", arquivo: "awhuuu-memoria.png", texto: txt, url: url }); };
    var soc = document.getElementById("mem-social"); if (!soc) { soc = document.createElement("div"); soc.id = "mem-social"; box.parentNode.insertBefore(soc, box.nextSibling); }
    if (window.jogoFim) jogoFim(soc, { slug: "memoria-matilha", texto: txt, convite: "Gostou das capas? O Bilhete do Lobo leva as histórias, os achados e os jogos da casa pro teu e-mail, de graça. Deixa teu e-mail e entra pra matilha." });
    setTimeout(function () { try { document.getElementById("mem-de-novo").scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} }, 700); // o fim fica embaixo da grade
  }

  inicio();
})();
