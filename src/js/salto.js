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
  function comeca() {
    j = { x: 50, y: CHAO - 56, vx: 0, vy: 0, w: 40, h: 56, noChao: false, dir: 1 };
    vidas = 3; discos = 0; pontos = 0; cam = 0; estado = "jogando";
    DISCOS.forEach(function (d) { d.pego = false; }); CORVOS.forEach(function (c) { c.vivo = true; });
    elFim.style.display = "none"; elMsg.textContent = "Setas pra correr, ↑ ou Espaço pra pular. Pise nos corvos!";
    atualiza();
  }
  function atualiza() { elPts.textContent = pontos; elVidas.textContent = "♥".repeat(vidas) + "♡".repeat(Math.max(0, 3 - vidas)); }
  function fim(venceu) {
    estado = "fim";
    if (venceu && window.Palhetas) Palhetas.ganha("salto-partida", { discos: discos });
    elFimTxt.innerHTML = venceu
      ? "Você cruzou o deserto com <b>" + discos + " discos de ouro</b> e <b>" + pontos + " pontos</b>. As palhetas da travessia caíram na carteira."
      : "A estrada venceu desta vez: <b>" + pontos + " pontos</b> e " + discos + " discos pelo caminho. O Lobo sempre tenta de novo.";
    elFim.style.display = "block";
  }
  function morre() { vidas--; atualiza(); if (vidas <= 0) return fim(false); j.x = Math.max(50, j.x - 340); j.y = 160; j.vx = 0; j.vy = 0; elMsg.textContent = "Ai! Vida a menos. De volta à estrada."; }
  function noSolo(x, w) { for (var i = 0; i < SOLO.length; i++) if (x + w > SOLO[i][0] && x < SOLO[i][1]) return true; return false; }
  function passo(dt) {
    if (estado !== "jogando") return;
    tempo += dt;
    var acel = 2000, maxv = 355;
    if (teclas.esq) { j.vx = Math.max(-maxv, j.vx - acel * dt); j.dir = -1; }
    else if (teclas.dir) { j.vx = Math.min(maxv, j.vx + acel * dt); j.dir = 1; }
    else j.vx *= Math.pow(0.0001, dt);
    j.vy += 2200 * dt;
    j.x += j.vx * dt; j.y += j.vy * dt;
    if (j.x < 0) j.x = 0; if (j.x > MUNDO - 60) j.x = MUNDO - 60;
    j.noChao = false;
    if (j.vy >= 0 && noSolo(j.x + 5, j.w - 10) && j.y + j.h >= CHAO && j.y + j.h - j.vy * dt <= CHAO + 30) { j.y = CHAO - j.h; j.vy = 0; j.noChao = true; }
    for (var i = 0; i < PLAT.length; i++) { var p = PLAT[i];
      if (j.vy >= 0 && j.x + j.w > p.x && j.x < p.x + p.w && j.y + j.h >= p.y && j.y + j.h - j.vy * dt <= p.y + 20) { j.y = p.y - j.h; j.vy = 0; j.noChao = true; } }
    if (j.y > H + 100) return morre();
    DISCOS.forEach(function (d) { if (!d.pego && Math.abs(j.x + 20 - d.x) < 40 && Math.abs(j.y + 28 - d.y) < 56) { d.pego = true; discos++; pontos += 50; atualiza(); } });
    CORVOS.forEach(function (c) { if (!c.vivo) return; c.x += c.dir * 84 * dt; if (c.x < c.min) c.dir = 1; if (c.x > c.max) c.dir = -1;
      if (Math.abs(j.x + 20 - c.x) < 40 && Math.abs(j.y + j.h - c.y - 18) < 40) {
        if (j.vy > 160 && j.y + j.h - c.y < 30) { c.vivo = false; j.vy = -740; pontos += 100; atualiza(); }
        else if (estado === "jogando") morre();
      } });
    if (j.x + j.w >= META) return fim(true);
    cam = Math.max(0, Math.min(MUNDO - W, j.x - 320));
  }
  function lobo(x, y) {
    ctx.save(); ctx.translate(x, y); if (j.dir < 0) { ctx.scale(-1, 1); ctx.translate(-40, 0); }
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
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2e1a0c"); g.addColorStop(0.62, "#7a4a20"); g.addColorStop(1, "#bd8438");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(850 - cam * 0.08, 74, 40, 0, 7); ctx.fill(); // lua
    // mesas ao fundo (parallax)
    ctx.fillStyle = "#4a2a10";
    for (var i = 0; i < 6; i++) { var mx = i * 620 - (cam * 0.35) % 620; ctx.fillRect(mx, 300, 300, 164); ctx.fillRect(mx + 30, 272, 240, 28); }
    ctx.fillStyle = "#5d3514"; for (i = 0; i < 8; i++) { var hx = i * 480 - (cam * 0.6) % 480; ctx.fillRect(hx, 380, 200, 84); }
    ctx.save(); ctx.translate(-cam, 0);
    SOLO.forEach(function (s) { ctx.fillStyle = "#191008"; ctx.fillRect(s[0], CHAO, s[1] - s[0], H - CHAO); ctx.fillStyle = "#D99E62"; ctx.fillRect(s[0], CHAO, s[1] - s[0], 5); });
    cacto(300, CHAO, 1); cacto(1500, CHAO, 1.3); cacto(2400, CHAO, 0.9); cacto(3300, CHAO, 1.2); cacto(4300, CHAO, 1);
    // placa ROUTE 666 no início
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(120, CHAO - 120, 7, 120);
    ctx.fillStyle = "#F4D49A"; ctx.fillRect(84, CHAO - 128, 84, 52); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.fillText("ROUTE", 98, CHAO - 104); ctx.font = "700 22px 'Space Mono',monospace"; ctx.fillText("666", 108, CHAO - 82);
    // poeira rolante
    var tx = ((tempo * 90) % (MUNDO + 400)) - 200;
    ctx.strokeStyle = "rgba(244,212,154,.6)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tx, CHAO - 16, 15, tempo * 4, tempo * 4 + 4.4); ctx.stroke();
    ctx.fillStyle = "#4a2c14"; PLAT.forEach(function (p) { ctx.fillRect(p.x, p.y, p.w, 13); ctx.fillStyle = "#D99E62"; ctx.fillRect(p.x, p.y, p.w, 4); ctx.fillStyle = "#4a2c14"; });
    DISCOS.forEach(function (d) { if (d.pego) return; ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(d.x, d.y, 15, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.beginPath(); ctx.arc(d.x, d.y, 5, 0, 7); ctx.fill(); });
    CORVOS.forEach(function (c) { if (!c.vivo) return; ctx.fillStyle = "#0A0A0A"; ctx.beginPath(); ctx.ellipse(c.x, c.y + 18, 23, 13, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(c.x + 19 * c.dir, c.y + 14); ctx.lineTo(c.x + 32 * c.dir, c.y + 18); ctx.lineTo(c.x + 19 * c.dir, c.y + 22); ctx.fill(); ctx.fillStyle = "#D5060C"; ctx.fillRect(c.x + 8 * c.dir, c.y + 8, 4, 4); });
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(META, CHAO - 160, 10, 160);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(META + 36, CHAO - 144, 27, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.fillText("LUA", META + 22, CHAO - 140);
    lobo(j.x, j.y);
    ctx.restore();
  }
  var ult = 0;
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; passo(dt); desenha(); requestAnimationFrame(loop); }
  function liga(codigo) { document.addEventListener(codigo, function (e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { teclas.esq = (codigo === "keydown"); e.preventDefault(); }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { teclas.dir = (codigo === "keydown"); e.preventDefault(); }
    if ((e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") && codigo === "keydown") { if (j.noChao) j.vy = -1010; e.preventDefault(); }
  }); }
  liga("keydown"); liga("keyup");
  function toque(id, prop) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); if (prop === "pulo") { if (j.noChao) j.vy = -1010; } else teclas[prop] = true; }); ["pointerup", "pointerleave"].forEach(function (ev) { b.addEventListener(ev, function () { if (prop !== "pulo") teclas[prop] = false; }); }); }
  toque("sl-esq", "esq"); toque("sl-dir", "dir"); toque("sl-pulo", "pulo");
  var bd = document.getElementById("sl-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("sl-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca(); requestAnimationFrame(loop);
})();
