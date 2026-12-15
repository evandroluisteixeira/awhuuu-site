// Salto do Lobo v2 — tela maior (960×540), mundo e personagens maiores, cenário de deserto com
// mesas, cactos, placa de rota e a poeira da estrada. O Lobo cruza o deserto catando discos de
// ouro até a placa da Lua Cheia. 3 vidas. Paga "salto-partida" ao cruzar a placa.
(function () {
  "use strict";
  var cv = document.getElementById("sl-tela"); if (!cv) return;
  var ctx = cv.getContext("2d");
  var W = 960, H = 540, CHAO = 464;
  var elPts = document.getElementById("sl-pontos"), elVidas = document.getElementById("sl-vidas"),
      elMsg = document.getElementById("sl-msg"), elFim = document.getElementById("sl-fim"), elFimTxt = document.getElementById("sl-fim-txt");
  var PLAT = [
    { x: 440, y: 357, w: 147 }, { x: 693, y: 267, w: 133 }, { x: 1013, y: 349, w: 160 },
    { x: 1373, y: 273, w: 133 }, { x: 1653, y: 357, w: 160 }, { x: 2027, y: 267, w: 133 },
    { x: 2347, y: 349, w: 160 }, { x: 2733, y: 273, w: 133 }, { x: 3040, y: 357, w: 160 },
    { x: 3413, y: 267, w: 133 }, { x: 3733, y: 349, w: 160 }, { x: 4107, y: 273, w: 147 }
  ];
  var SOLO = [ [0, 853], [960, 1573], [1733, 2533], [2693, 3280], [3440, 4800] ];
  var DISCOS = [480, 740, 1067, 1413, 1707, 2067, 2400, 2773, 3093, 3453, 3787, 4147].map(function (x, i) { return { x: x, y: (PLAT[i] ? PLAT[i].y : 357) - 46, pego: false }; });
  var CORVOS = [ { x: 1200, min: 1013, max: 1493, dir: 1 }, { x: 2133, min: 1773, max: 2507, dir: -1 }, { x: 3133, min: 2747, max: 3253, dir: 1 }, { x: 3933, min: 3493, max: 4293, dir: -1 } ]
    .map(function (c) { return { x: c.x, y: CHAO - 36, min: c.min, max: c.max, dir: c.dir, vivo: true }; });
  var META = 4587, MUNDO = 4800;
  var j, vidas, discos, pontos, cam, estado, teclas = {}, tempo = 0;
  // Refino 15/12 (Claude): pulo com tolerância (dá para pular até 0,1 s depois de sair da beirada e o
  // aperto vale 0,15 s antes de pousar), altura variável (soltar cedo faz pulo baixo), volta à última
  // beirada segura depois de perder vida e 1,5 s piscando sem levar dano.
  var COYOTE = 0.1, BUFFER = 0.15, PULO = -1010;
  var chaoT = 0, pedidoT = 0, seguroX = 50, invT = 0;
  function pula() { pedidoT = BUFFER; }
  function soltaPulo() { if (j && j.vy < -380) j.vy *= 0.6; }
  var FUNDO = new Image(); FUNDO.src = "/img/jogos/salto-fundo.webp";
  // Playtest 15/12 (Evandro: "roda muito mal no meu celular"): o fundo é 2736×912 e era redesenhado
  // ESCALADO a cada frame — o que sufocava o Safari. Agora ele é pré-renderizado UMA vez no tamanho
  // exato da tela (1620×540) e cada frame só copia o azulejo pronto, sem escalar.
  var fundoTile = null;
  FUNDO.onload = function () {
    var iw = Math.round(FUNDO.naturalWidth * (H / FUNDO.naturalHeight));
    fundoTile = document.createElement("canvas"); fundoTile.width = iw; fundoTile.height = H;
    fundoTile.getContext("2d").drawImage(FUNDO, 0, 0, iw, H);
  };
  var faiscas = [], flutuantes = [];
  function treme(pat) { try { if (navigator.vibrate) navigator.vibrate(pat); } catch (e) {} }
  function estoura(x, y, cor) { for (var i = 0; i < 12; i++) faiscas.push({ x: x, y: y, vx: (Math.random() - 0.5) * 380, vy: -Math.random() * 340, t: 0.5, cor: cor || "#F4D49A" }); }
  function comeca() {
    j = { x: 50, y: CHAO - 56, vx: 0, vy: 0, w: 40, h: 56, noChao: false, dir: 1 };
    vidas = 3; discos = 0; pontos = 0; cam = 0; estado = "jogando"; chaoT = 0; pedidoT = 0; seguroX = 50; invT = 0;
    DISCOS.forEach(function (d) { d.pego = false; }); CORVOS.forEach(function (c) { c.vivo = true; });
    faiscas = []; flutuantes = [];
    elFim.style.display = "none"; elMsg.textContent = "Discos de osso pra correr e pular — ou deslize pra cima na tela. Pise nos corvos!";
    ligaLoop();
    atualiza();
  }
  function atualiza() { elPts.textContent = pontos; elVidas.textContent = "♥".repeat(vidas) + "♡".repeat(Math.max(0, 3 - vidas)); }
  function fim(venceu) {
    estado = "fim"; treme(venceu ? [60, 60, 120] : 140);
    if (venceu) { try { localStorage.setItem("awhuuu-salto-cruzou", "1"); } catch (e) {} }
    var P = window.Palhetas;
    var g = venceu && P ? P.ganha("salto-partida", { discos: discos, silencio: true }) : null;
    var b = P ? P.partida("salto-lobo", { silencio: true }) : [];
    if (P) P.resumo([g].concat(b));
    elFimTxt.innerHTML = (venceu
      ? "Você cruzou o deserto com <b>" + discos + " discos de ouro</b> e <b>" + pontos + " pontos</b>." + (g && g.pago > 0 ? " " + g.pago + " palhetas da travessia caíram na carteira." : (g ? " As palhetas de travessia de hoje já foram; amanhã tem mais." : ""))
      : "A estrada venceu desta vez: <b>" + pontos + " pontos</b> e " + discos + " discos pelo caminho. O Lobo sempre tenta de novo.") + (P && P.bonusTexto ? P.bonusTexto(b) : "");
    elFim.style.display = "block";
  }
  function morre() {
    if (invT > 0) return;
    vidas--; atualiza(); treme(90); estoura(j.x + 20, j.y + 28, "#D5060C"); if (vidas <= 0) return fim(false);
    j.x = seguroX; j.y = CHAO - j.h; j.vx = 0; j.vy = 0; j.noChao = true; invT = 1.5; pedidoT = 0;
    elMsg.textContent = "Ai! Vida a menos. De volta à última beirada segura.";
  }
  // Ponto de volta: no chão firme, recuado até 120 px da beirada que vem à frente e longe de buraco atrás.
  function beirada(x) { for (var i = 0; i < SOLO.length; i++) if (x >= SOLO[i][0] - 20 && x <= SOLO[i][1]) return Math.max(SOLO[i][0] + 30, Math.min(x, SOLO[i][1] - 120)); return x; }
  function noSolo(x, w) { for (var i = 0; i < SOLO.length; i++) if (x + w > SOLO[i][0] && x < SOLO[i][1]) return true; return false; }
  function passo(dt) {
    if (estado !== "jogando") return;
    tempo += dt;
    var acel = 2000, maxv = 355;
    if (teclas.esq) { j.vx = Math.max(-maxv, j.vx - acel * dt); j.dir = -1; }
    else if (teclas.dir) { j.vx = Math.min(maxv, j.vx + acel * dt); j.dir = 1; }
    else j.vx *= Math.pow(0.0001, dt);
    if (invT > 0) invT -= dt;
    if (pedidoT > 0) pedidoT -= dt;
    if (pedidoT > 0 && chaoT > 0) { j.vy = PULO; j.noChao = false; chaoT = 0; pedidoT = 0; }
    j.vy += 2200 * dt;
    j.x += j.vx * dt; j.y += j.vy * dt;
    if (j.x < 0) j.x = 0; if (j.x > MUNDO - 60) j.x = MUNDO - 60;
    j.noChao = false;
    if (j.vy >= 0 && noSolo(j.x + 5, j.w - 10) && j.y + j.h >= CHAO && j.y + j.h - j.vy * dt <= CHAO + 30) { j.y = CHAO - j.h; j.vy = 0; j.noChao = true; }
    for (var i = 0; i < PLAT.length; i++) { var p = PLAT[i];
      if (j.vy >= 0 && j.x + j.w > p.x && j.x < p.x + p.w && j.y + j.h >= p.y && j.y + j.h - j.vy * dt <= p.y + 20) { j.y = p.y - j.h; j.vy = 0; j.noChao = true; } }
    if (j.noChao) { chaoT = COYOTE; if (j.y + j.h >= CHAO - 1 && noSolo(j.x - 10, j.w + 20)) seguroX = beirada(j.x); } else if (chaoT > 0) chaoT -= dt;
    if (j.y > H + 100) { invT = 0; return morre(); }
    DISCOS.forEach(function (d) { if (!d.pego && Math.abs(j.x + 20 - d.x) < 40 && Math.abs(j.y + 28 - d.y) < 56) { d.pego = true; discos++; pontos += 50; atualiza(); treme(15); estoura(d.x, d.y); flutuantes.push({ x: d.x, y: d.y - 26, txt: "+50", t: 0.8 }); } });
    CORVOS.forEach(function (c) { if (!c.vivo) return; c.x += c.dir * 84 * dt; if (c.x < c.min) c.dir = 1; if (c.x > c.max) c.dir = -1;
      if (Math.abs(j.x + 20 - c.x) < 40 && Math.abs(j.y + j.h - c.y - 18) < 40) {
        if (j.vy > 160 && j.y + j.h - c.y < 30) { c.vivo = false; j.vy = -740; pontos += 100; atualiza(); treme(30); estoura(c.x, c.y + 14, "#0A0A0A"); flutuantes.push({ x: c.x, y: c.y - 16, txt: "+100", t: 0.8 }); }
        else if (estado === "jogando" && invT <= 0) { morre(); if (estado === "jogando") { if (c.max - j.x > j.x - c.min) { c.x = Math.min(c.max, j.x + 260); c.dir = 1; } else { c.x = Math.max(c.min, j.x - 260); c.dir = -1; } } }
      } });
    if (j.x + j.w >= META) return fim(true);
    cam = Math.max(0, Math.min(MUNDO - W, j.x - 320));
  }
  function lobo(x, y) {
    if (invT > 0 && Math.floor(invT * 10) % 2 === 0) return; // pisca enquanto está protegido
    ctx.fillStyle = "rgba(0,0,0,.4)"; ctx.beginPath(); ctx.ellipse(x + 20, (j.noChao ? y + j.h : CHAO) + 2, 22, 5, 0, 0, 7); ctx.fill();
    ctx.save(); ctx.translate(x, y); if (j.dir < 0) { ctx.scale(-1, 1); ctx.translate(-40, 0); }
    ctx.fillStyle = "rgba(244,212,154,.9)"; ctx.fillRect(6, 19, 29, 31); ctx.fillRect(3, 1, 33, 25); // contorno em osso (shadowBlur pesava no Safari)
    ctx.fillStyle = "#151312"; ctx.fillRect(8, 21, 25, 27);
    ctx.fillStyle = "#2c3e70"; ctx.fillRect(11, 45, 9, 11); ctx.fillRect(25, 45, 9, 11);
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(5, 3, 29, 21);
    ctx.beginPath(); ctx.moveTo(8, 5); ctx.lineTo(12, -7); ctx.lineTo(17, 4); ctx.moveTo(24, 4); ctx.lineTo(29, -7); ctx.lineTo(33, 5); ctx.fill();
    ctx.fillStyle = "#F4D49A"; ctx.fillRect(25, 12, 4, 4);
    ctx.fillStyle = "#D5060C"; ctx.fillRect(32, 17, 8, 4);
    ctx.fillStyle = "#151312"; ctx.fillRect(-4, 26, 10, 5); // rabo
    ctx.restore();
  }
  function cacto(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = "#1d4023"; ctx.fillRect(-6, -52, 12, 52); ctx.fillRect(-22, -38, 9, 22); ctx.fillRect(-22, -24, 16, 7); ctx.fillRect(13, -44, 9, 26); ctx.fillRect(6, -25, 16, 7); ctx.restore(); }
  function desenha() {
    if (fundoTile) {
      var iw = fundoTile.width;
      var off = -(cam * 0.22) % iw; if (off > 0) off -= iw;
      for (var bx = off; bx < W; bx += iw) ctx.drawImage(fundoTile, bx, 0);
      ctx.fillStyle = "rgba(10,6,3,.16)"; ctx.fillRect(0, 0, W, H);
    } else if (FUNDO.complete && FUNDO.naturalWidth) {
      ctx.drawImage(FUNDO, 0, 0, W, H); ctx.fillStyle = "rgba(10,6,3,.16)"; ctx.fillRect(0, 0, W, H);
    } else { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2e1a0c"); g.addColorStop(1, "#bd8438"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    ctx.save(); ctx.translate(-cam, 0);
    SOLO.forEach(function (s) { ctx.fillStyle = "rgba(16,9,4,.92)"; ctx.fillRect(s[0], CHAO, s[1] - s[0], H - CHAO); ctx.fillStyle = "#D99E62"; ctx.fillRect(s[0], CHAO, s[1] - s[0], 5); });
    // Refino 15/12: buraco com fundo vermelho escuro e beiradas marcadas, para ser lido de longe.
    for (var bi = 0; bi < SOLO.length - 1; bi++) { var b0 = SOLO[bi][1], b1 = SOLO[bi + 1][0];
      if (!desenha.gb) { desenha.gb = ctx.createLinearGradient(0, CHAO, 0, H); desenha.gb.addColorStop(0, "rgba(90,8,8,.75)"); desenha.gb.addColorStop(1, "rgba(0,0,0,.95)"); }
      ctx.fillStyle = desenha.gb; ctx.fillRect(b0, CHAO + 6, b1 - b0, H - CHAO);
      ctx.fillStyle = "#F4D49A"; ctx.fillRect(b0 - 6, CHAO, 6, 22); ctx.fillRect(b1, CHAO, 6, 22);
      ctx.fillStyle = "#D5060C"; for (var pi = 0; pi < 3; pi++) { ctx.beginPath(); ctx.moveTo(b0 + 10 + pi * ((b1 - b0 - 20) / 2), H); ctx.lineTo(b0 + 18 + pi * ((b1 - b0 - 20) / 2), H - 18); ctx.lineTo(b0 + 26 + pi * ((b1 - b0 - 20) / 2), H); ctx.fill(); } }
    cacto(300, CHAO, 1); cacto(1500, CHAO, 1.3); cacto(2400, CHAO, 0.9); cacto(3300, CHAO, 1.2); cacto(4300, CHAO, 1);
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(120, CHAO - 120, 7, 120);
    ctx.fillStyle = "#F4D49A"; ctx.fillRect(84, CHAO - 128, 84, 52); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.fillText("ROUTE", 98, CHAO - 104); ctx.font = "700 22px 'Space Mono',monospace"; ctx.fillText("666", 108, CHAO - 82);
    var tx = ((tempo * 90) % (MUNDO + 400)) - 200;
    ctx.strokeStyle = "rgba(244,212,154,.6)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx, CHAO - 16, 15, tempo * 4, tempo * 4 + 4.4); ctx.stroke();
    ctx.fillStyle = "#4a2c14"; PLAT.forEach(function (p) { ctx.fillRect(p.x, p.y, p.w, 13); ctx.fillStyle = "#D99E62"; ctx.fillRect(p.x, p.y, p.w, 4); ctx.fillStyle = "#4a2c14"; });
    DISCOS.forEach(function (d) { if (d.pego) return; var pul = 1 + Math.sin(tempo * 5 + d.x) * 0.12; ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(d.x, d.y, 15 * pul, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.beginPath(); ctx.arc(d.x, d.y, 5, 0, 7); ctx.fill(); });
    CORVOS.forEach(function (c) { if (!c.vivo) return; ctx.fillStyle = "#0A0A0A"; ctx.beginPath(); ctx.ellipse(c.x, c.y + 18, 23, 13, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(c.x + 19 * c.dir, c.y + 14); ctx.lineTo(c.x + 32 * c.dir, c.y + 18); ctx.lineTo(c.x + 19 * c.dir, c.y + 22); ctx.fill(); ctx.fillStyle = "#D5060C"; ctx.fillRect(c.x + 8 * c.dir, c.y + 8, 4, 4); });
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(META, CHAO - 160, 10, 160);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(META + 36, CHAO - 144, 27, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.fillText("LUA", META + 22, CHAO - 140);
    lobo(j.x, j.y);
    faiscas = faiscas.filter(function (s) { return s.t > 0; });
    faiscas.forEach(function (s) { s.t -= ultDt; s.x += s.vx * ultDt; s.y += s.vy * ultDt; s.vy += 900 * ultDt; ctx.fillStyle = s.cor; ctx.fillRect(s.x, s.y, 4, 4); });
    flutuantes = flutuantes.filter(function (f) { return f.t > 0; });
    flutuantes.forEach(function (f) { f.t -= ultDt; f.y -= 46 * ultDt; ctx.globalAlpha = Math.max(0, Math.min(1, f.t * 1.6)); ctx.fillStyle = "#F4D49A"; ctx.font = "700 20px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText(f.txt, f.x, f.y); ctx.globalAlpha = 1; ctx.textAlign = "left"; });
    ctx.restore();
  }
  var ult = 0, ultDt = 0.016, rodando = false;
  function loop(ts) {
    if (document.hidden) { rodando = false; return; }
    var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; ultDt = dt; passo(dt); desenha();
    if (estado === "fim") { rodando = false; return; }
    requestAnimationFrame(loop);
  }
  function ligaLoop() { if (!rodando) { rodando = true; ult = performance.now(); requestAnimationFrame(loop); } }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && estado === "jogando") ligaLoop(); });
  function liga(codigo) { document.addEventListener(codigo, function (e) {
    if (e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) return;
    if (estado !== "jogando") { teclas.esq = teclas.dir = false; return; }
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { teclas.esq = (codigo === "keydown"); e.preventDefault(); }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { teclas.dir = (codigo === "keydown"); e.preventDefault(); }
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") { if (codigo === "keydown") { if (!e.repeat) pula(); } else soltaPulo(); e.preventDefault(); }
  }); }
  liga("keydown"); liga("keyup");
  function toque(id, prop) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); if (prop === "pulo") pula(); else teclas[prop] = true; }); ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, function () { if (prop === "pulo") soltaPulo(); else teclas[prop] = false; }); }); }
  toque("sl-esq", "esq"); toque("sl-dir", "dir"); toque("sl-pulo", "pulo");
  var toqueIni = null;
  cv.addEventListener("pointerdown", function (e) { toqueIni = { x: e.clientX, y: e.clientY }; });
  cv.addEventListener("pointerup", function (e) {
    if (!toqueIni) return;
    if (toqueIni.y - e.clientY > 36) { pula(); setTimeout(soltaPulo, 180); }
    toqueIni = null;
  });
  var bd = document.getElementById("sl-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("sl-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca();
})();
