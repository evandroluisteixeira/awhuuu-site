// Veste a Matilha v2 — monta o look peça por peça (24/12/2026 [Claude, papel do Yuri], pedido do Diretor de 20/12).
// O personagem começa de roupa de baixo (regata e samba-canção de bolinha) e a pessoa escolhe uma peça
// por camada: cabeça, tronco, pernas, pés e acessório. No fim, o cartão comum dos jogos (cartao.js).
// As imagens e as peças ficam em veste-pecas.js: trocar desenho é trocar caminho lá, sem mexer aqui.
// Palhetas: fechar um look com 3 peças ou mais paga "veste-acerto" (5, até 3 vezes por dia; o teto do
// servidor é o mesmo) e a partida "veste-a-matilha". Look completo (as 5 camadas) marca o selo Estilista.
(function () {
  "use strict";
  var D = window.VESTE_PECAS, palco = document.getElementById("vc-palco");
  if (!D || !palco) return;
  var $ = function (id) { return document.getElementById(id); };
  var fig = $("vc-figura"), abas = $("vc-abas"), opcoes = $("vc-opcoes"), msg = $("vc-msg"),
      fim = $("vc-fim"), fimTxt = $("vc-fim-txt"), btnFecha = $("vc-fecha");
  var pers = 0, aba = 0, escolha = {}, pagos = {};
  D.camadas.forEach(function (c) { escolha[c.id] = null; });

  function P() { return D.personagens[pers]; }
  function camada(id) { return D.camadas.filter(function (c) { return c.id === id; })[0]; }
  function peca(cid, pid) { var c = camada(cid); return c ? c.pecas.filter(function (p) { return p.id === pid; })[0] : null; }
  function imgDe(p) { return (p.img_por && p.img_por[P().id]) || p.img; }
  function conta() { return D.camadas.filter(function (c) { return escolha[c.id]; }).length; }
  function treme(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  // Palco: a base e uma imagem por camada, empilhadas no mesmo quadro.
  var tags = {};
  function montaFigura() {
    fig.innerHTML = "";
    var b = document.createElement("img"); b.className = "vc-camada"; b.alt = ""; b.id = "vc-base"; fig.appendChild(b);
    D.ordem.forEach(function (cid, i) {
      var im = document.createElement("img"); im.className = "vc-camada"; im.alt = ""; im.style.zIndex = i + 2;
      im.hidden = true; fig.appendChild(im); tags[cid] = im;
    });
  }
  function desenha() {
    var b = $("vc-base"); b.src = P().base;
    D.ordem.forEach(function (cid) {
      var p = escolha[cid] ? peca(cid, escolha[cid]) : null, im = tags[cid];
      if (p) { im.src = imgDe(p); im.hidden = false; } else { im.hidden = true; im.removeAttribute("src"); }
    });
    var pecas = lista();
    fig.setAttribute("aria-label", P().nome + (pecas.length ? " vestindo " + juntaNomes(pecas) : " de roupa de baixo"));
    comenta();
  }
  function lista() {
    return D.camadas.map(function (c) { return escolha[c.id] ? peca(c.id, escolha[c.id]).nome : null; }).filter(Boolean);
  }
  function juntaNomes(a) {
    if (a.length < 2) return a.join("").toLowerCase();
    return (a.slice(0, -1).join(", ") + " e " + a[a.length - 1]).toLowerCase();
  }
  function comenta() {
    var n = conta();
    msg.textContent = n === 0 ? "Só de samba-canção e meia listrada. Escolha as peças nas abas abaixo."
      : n < 3 ? "Tá começando a parecer gente... ou quase. Mais umas peças."
      : n < D.camadas.length ? "Já dá pra sair na rua. Fecha o look quando quiser."
      : "Da cabeça aos pés. O espelho pediu bis.";
  }

  // Miniatura: o recorte da camada, escalado para caber no botão.
  function mini(src, rec, tam) {
    var s = tam / Math.max(rec[2], rec[3]), d = document.createElement("span");
    d.className = "vc-mini-img";
    d.style.backgroundImage = "url('" + src + "')";
    d.style.backgroundSize = (D.quadro.w * s) + "px " + (D.quadro.h * s) + "px";
    d.style.backgroundPosition = (-(rec[0] * s) + (tam - rec[2] * s) / 2) + "px " + (-(rec[1] * s) + (tam - rec[3] * s) / 2) + "px";
    return d;
  }
  function montaAbas() {
    abas.innerHTML = "";
    D.camadas.forEach(function (c, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "vc-aba" + (i === aba ? " on" : "");
      b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === aba ? "true" : "false");
      b.textContent = c.nome + (escolha[c.id] ? " ✓" : "");
      b.onclick = function () { aba = i; montaAbas(); montaOpcoes(); };
      abas.appendChild(b);
    });
  }
  function montaOpcoes() {
    var c = D.camadas[aba]; opcoes.innerHTML = "";
    var itens = [{ id: null, nome: "Nada" }].concat(c.pecas);
    itens.forEach(function (p) {
      var b = document.createElement("button"); b.type = "button";
      var on = escolha[c.id] === p.id;
      b.className = "vc-opcao" + (on ? " on" : ""); b.setAttribute("aria-pressed", on ? "true" : "false");
      if (p.id) b.appendChild(mini(imgDe(p), p.recorte || c.recorte, 64)); else { var v = document.createElement("span"); v.className = "vc-mini-img vc-nada"; v.textContent = "✕"; b.appendChild(v); }
      var t = document.createElement("span"); t.className = "vc-opcao-nome"; t.textContent = p.nome; b.appendChild(t);
      b.onclick = function () { escolha[c.id] = p.id; treme(20); escondeFim(); montaAbas(); montaOpcoes(); desenha(); };
      opcoes.appendChild(b);
    });
  }
  function escondeFim() { fim.style.display = "none"; btnFecha.style.display = ""; }

  function sorteia() {
    D.camadas.forEach(function (c) { escolha[c.id] = c.pecas[Math.floor(Math.random() * c.pecas.length)].id; });
    treme([20, 30, 20]); escondeFim(); montaAbas(); montaOpcoes(); desenha();
  }
  function tiraTudo() { D.camadas.forEach(function (c) { escolha[c.id] = null; }); escondeFim(); montaAbas(); montaOpcoes(); desenha(); }

  function fecha() {
    var n = conta();
    if (n < 3) { treme(120); msg.textContent = "Põe pelo menos 3 peças: a Matilha não sai de samba-canção."; return; }
    var PL = window.Palhetas, ganhos = [], assin = P().id + "|" + D.camadas.map(function (c) { return escolha[c.id] || "-"; }).join(",");
    if (PL && !pagos[assin]) {
      pagos[assin] = 1;
      var g = PL.ganha("veste-acerto", { silencio: true, rotulo: "Look montado no Veste a Matilha" }); if (g) ganhos.push(g);
      var b = PL.partida("veste-a-matilha", { silencio: true }); if (b && b.length) ganhos = ganhos.concat(b);
      PL.resumo(ganhos);
    }
    var completo = n === D.camadas.length;
    if (completo) { try { localStorage.setItem("awhuuu-veste-rodada", "1"); } catch (e) {} }
    treme([40, 40, 80]);
    fimTxt.innerHTML = "<b>Look fechado!</b> " + nomeBonito() + " de " + juntaNomes(lista()) + "." +
      (completo ? " Da cabeça aos pés: o selo Estilista da Matilha está na sua Carteira." : " Vista as 5 camadas para ganhar o selo Estilista da Matilha.");
    fim.style.display = "block"; btnFecha.style.display = "none";
  }
  function nomeBonito() { var n = P().nome; return n.charAt(0) + n.slice(1).toLowerCase(); }

  // Cartão: junta as camadas num quadro só e entrega ao cartão comum dos jogos.
  function carrega(src) {
    return new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src; });
  }
  function cartao() {
    // a janela do cartão abre já no toque (o celular só deixa compartilhar logo depois dele)
    if (!window.cartaoAwhuuu) return;
    var srcs = [P().base].concat(D.ordem.map(function (cid) { var p = escolha[cid] ? peca(cid, escolha[cid]) : null; return p ? imgDe(p) : null; }).filter(Boolean));
    var nome = nomeBonito(), pecas = lista();
    var txt = "Montei um look pro " + nome + " na Veste a Matilha do Awhuuu!: " + juntaNomes(pecas) + ". Monta o teu:";
    var dados = { rotulo: "VESTE A MATILHA · LOOK MONTADO", titulo: P().nome, linha: pecas.join(" · "),
      arquivo: "veste-a-matilha-" + P().id + ".png", texto: txt, url: location.origin + "/jogos/veste-a-matilha/", inteira: true };
    dados.img = Promise.all(srcs.map(carrega)).then(function (ims) {
      var W = 1080, H = 1300, c = document.createElement("canvas"); c.width = W; c.height = H;
      var g = c.getContext("2d");
      var luz = g.createRadialGradient(W / 2, 560, 40, W / 2, 560, 620); luz.addColorStop(0, "#3a1418"); luz.addColorStop(1, "#0A0A0A");
      g.fillStyle = luz; g.fillRect(0, 0, W, H);
      var s = (H - 40) / D.quadro.h, w = D.quadro.w * s;
      ims.forEach(function (im) { if (im) g.drawImage(im, (W - w) / 2, 20, w, D.quadro.h * s); });
      try { return c.toDataURL("image/png"); } catch (e) { return null; }
    });
    window.cartaoAwhuuu(dados);
  }

  // Trilha aprovada pelo Evandro (15/12): groove funk-rock em loop, começa no primeiro toque.
  var trilha = new Audio("/audio/veste-trilha.mp3"); trilha.loop = true; trilha.volume = 0.42;
  var somBtn = $("vc-som");
  function ligaSom() { trilha.play().catch(function () {}); if (somBtn) somBtn.textContent = "🔊 Trilha on"; document.removeEventListener("pointerdown", ligaSom); }
  document.addEventListener("pointerdown", ligaSom);
  if (somBtn) somBtn.onclick = function (e) {
    e.stopPropagation();
    if (trilha.paused) { trilha.play().catch(function () {}); somBtn.textContent = "🔊 Trilha on"; }
    else { trilha.pause(); somBtn.textContent = "🔇 Trilha off"; }
  };

  // Personagens
  var bp = $("vc-pers"); bp.innerHTML = "";
  D.personagens.forEach(function (p, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "vm-mini vc-p" + (i === pers ? " on" : "");
    b.textContent = p.emoji + " " + nomeDe(p);
    b.onclick = function () { pers = i; bp.querySelectorAll(".vc-p").forEach(function (x, j) { x.classList.toggle("on", j === i); }); escondeFim(); montaOpcoes(); desenha(); };
    bp.appendChild(b);
  });
  function nomeDe(p) { return p.nome.charAt(0) + p.nome.slice(1).toLowerCase(); }

  $("vc-sorteia").onclick = sorteia;
  $("vc-tira").onclick = tiraTudo;
  btnFecha.onclick = fecha;
  $("vc-cartao").onclick = cartao;
  $("vc-muda").onclick = escondeFim;
  var br = $("vc-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };

  montaFigura(); montaAbas(); montaOpcoes(); desenha();
})();
