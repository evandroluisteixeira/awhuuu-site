// Salto do Lobo — plataforma clássico da casa (Evandro, 14/12/2026): o Lobo cruza o deserto
// catando discos de ouro até a placa da Lua Cheia. Pula nos corvos pra despachar. 3 vidas.
// Paga palhetas pela ação "salto-partida" ao cruzar a placa. Controles: ←/→ ou A/D, pulo ↑/W/Espaço.
(function () {
  "use strict";
  var cv = document.getElementById("sl-tela"); if (!cv) return;
  var ctx = cv.getContext("2d");
  var W = 720, H = 400, CHAO = 348;
  var elPts = document.getElementById("sl-pontos"), elVidas = document.getElementById("sl-vidas"),
      elMsg = document.getElementById("sl-msg"), elFim = document.getElementById("sl-fim"), elFimTxt = document.getElementById("sl-fim-txt");
  var PLAT = [ // {x,y,w} — plataformas flutuantes (o chão é tratado à parte, com buracos)
    { x: 330, y: 268, w: 110 }, { x: 520, y: 200, w: 100 }, { x: 760, y: 262, w: 120 },
    { x: 1030, y: 205, w: 100 }, { x: 1240, y: 268, w: 120 }, { x: 1520, y: 200, w: 100 },
    { x: 1760, y: 262, w: 120 }, { x: 2050, y: 205, w: 100 }, { x: 2280, y: 268, w: 120 },
    { x: 2560, y: 200, w: 100 }, { x: 2800, y: 262, w: 120 }, { x: 3080, y: 205, w: 110 }
  ];
  var SOLO = [ [0, 640], [720, 1180], [1300, 1900], [2020, 2460], [2580, 3600] ]; // trechos de chão (buracos entre eles)
  var DISCOS = [360, 555, 800, 1060, 1280, 1550, 1800, 2080, 2320, 2590, 2840, 3110].map(function (x, i) { return { x: x, y: (PLAT[i] ? PLAT[i].y : 268) - 34, pego: false }; });
  var CORVOS = [ { x: 900, min: 760, max: 1120, dir: 1 }, { x: 1600, min: 1330, max: 1880, dir: -1 }, { x: 2350, min: 2060, max: 2440, dir: 1 }, { x: 2950, min: 2620, max: 3220, dir: -1 } ]
    .map(function (c) { return { x: c.x, y: CHAO - 26, min: c.min, max: c.max, dir: c.dir, vivo: true }; });
  var META = 3440;
  var j, vidas, discos, pontos, cam, estado, teclas = {};
  function comeca() {
    j = { x: 40, y: CHAO - 42, vx: 0, vy: 0, w: 30, h: 42, noChao: false, dir: 1 };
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
  function morre() { vidas--; atualiza(); if (vidas <= 0) return fim(false); j.x = Math.max(40, j.x - 260); j.y = 120; j.vx = 0; j.vy = 0; elMsg.textContent = "Ai! Vida a menos. De volta à estrada."; }
  function noSolo(x, y, w) { for (var i = 0; i < SOLO.length; i++) if (x + w > SOLO[i][0] && x < SOLO[i][1]) return true; return false; }
  function passo(dt) {
    if (estado !== "jogando") return;
    var acel = 1500, maxv = 265;
    if (teclas.esq) { j.vx = Math.max(-maxv, j.vx - acel * dt); j.dir = -1; }
    else if (teclas.dir) { j.vx = Math.min(maxv, j.vx + acel * dt); j.dir = 1; }
    else j.vx *= Math.pow(0.0001, dt);
    j.vy += 1650 * dt;
    j.x += j.vx * dt; j.y += j.vy * dt;
    if (j.x < 0) j.x = 0; if (j.x > 3560) j.x = 3560;
    j.noChao = false;
    // chão (só onde há solo)
    if (j.vy >= 0 && noSolo(j.x + 4, j.y, j.w - 8) && j.y + j.h >= CHAO && j.y + j.h - j.vy * dt <= CHAO + 24) { j.y = CHAO - j.h; j.vy = 0; j.noChao = true; }
    // plataformas (só por cima)
    for (var i = 0; i < PLAT.length; i++) { var p = PLAT[i];
      if (j.vy >= 0 && j.x + j.w > p.x && j.x < p.x + p.w && j.y + j.h >= p.y && j.y + j.h - j.vy * dt <= p.y + 16) { j.y = p.y - j.h; j.vy = 0; j.noChao = true; } }
    if (j.y > H + 80) return morre();
    // discos
    DISCOS.forEach(function (d) { if (!d.pego && Math.abs(j.x + 15 - d.x) < 30 && Math.abs(j.y + 21 - d.y) < 42) { d.pego = true; discos++; pontos += 50; atualiza(); } });
    // corvos
    CORVOS.forEach(function (c) { if (!c.vivo) return; c.x += c.dir * 62 * dt; if (c.x < c.min) c.dir = 1; if (c.x > c.max) c.dir = -1;
      if (Math.abs(j.x + 15 - c.x) < 30 && Math.abs(j.y + j.h - c.y - 13) < 30) {
        if (j.vy > 120 && j.y + j.h - c.y < 22) { c.vivo = false; j.vy = -560; pontos += 100; atualiza(); }
        else if (estado === "jogando") morre();
      } });
    if (j.x + j.w >= META) return fim(true);
    cam = Math.max(0, Math.min(3600 - W, j.x - 240));
  }
  function lobo(x, y) {
    ctx.save(); ctx.translate(x, y); if (j.dir < 0) { ctx.scale(-1, 1); ctx.translate(-30, 0); }
    ctx.fillStyle = "#151312"; ctx.fillRect(6, 16, 19, 20);            // jaqueta
    ctx.fillStyle = "#2c3e70"; ctx.fillRect(8, 34, 7, 8); ctx.fillRect(19, 34, 7, 8); // jeans/botas
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(4, 2, 22, 16);              // cabeça
    ctx.beginPath(); ctx.moveTo(6, 4); ctx.lineTo(9, -5); ctx.lineTo(13, 3); ctx.moveTo(18, 3); ctx.lineTo(22, -5); ctx.lineTo(25, 4); ctx.fill(); // orelhas
    ctx.fillStyle = "#F4D49A"; ctx.fillRect(19, 9, 3, 3);              // olho
    ctx.fillStyle = "#D5060C"; ctx.fillRect(24, 13, 6, 3);             // focinho/língua
    ctx.restore();
  }
  function desenha() {
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#3a1f0e"); g.addColorStop(0.7, "#8a5426"); g.addColorStop(1, "#c98a3f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(640 - cam * 0.1, 58, 30, 0, 7); ctx.fill(); // lua
    ctx.fillStyle = "#241305"; for (var i = 0; i < 7; i++) { var mx = i * 560 - (cam * 0.3) % 560; ctx.beginPath(); ctx.moveTo(mx, CHAO); ctx.lineTo(mx + 90, 250); ctx.lineTo(mx + 190, CHAO); ctx.fill(); } // montanhas
    ctx.save(); ctx.translate(-cam, 0);
    // chão
    SOLO.forEach(function (s) { ctx.fillStyle = "#191008"; ctx.fillRect(s[0], CHAO, s[1] - s[0], H - CHAO); ctx.fillStyle = "#D99E62"; ctx.fillRect(s[0], CHAO, s[1] - s[0], 4); });
    // plataformas (pranchas)
    ctx.fillStyle = "#4a2c14"; PLAT.forEach(function (p) { ctx.fillRect(p.x, p.y, p.w, 10); ctx.fillStyle = "#D99E62"; ctx.fillRect(p.x, p.y, p.w, 3); ctx.fillStyle = "#4a2c14"; });
    // discos de ouro
    DISCOS.forEach(function (d) { if (d.pego) return; ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(d.x, d.y, 11, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.beginPath(); ctx.arc(d.x, d.y, 4, 0, 7); ctx.fill(); });
    // corvos
    CORVOS.forEach(function (c) { if (!c.vivo) return; ctx.fillStyle = "#0A0A0A"; ctx.beginPath(); ctx.ellipse(c.x, c.y + 13, 17, 10, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(c.x + 14 * c.dir, c.y + 10); ctx.lineTo(c.x + 24 * c.dir, c.y + 13); ctx.lineTo(c.x + 14 * c.dir, c.y + 16); ctx.fill(); ctx.fillStyle = "#D5060C"; ctx.fillRect(c.x + 6 * c.dir, c.y + 6, 3, 3); });
    // placa da lua cheia (meta)
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(META, CHAO - 120, 8, 120);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(META + 26, CHAO - 108, 20, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 10px 'Space Mono',monospace"; ctx.fillText("LUA", META + 15, CHAO - 105);
    lobo(j.x, j.y);
    ctx.restore();
  }
  var ult = 0;
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; passo(dt); desenha(); requestAnimationFrame(loop); }
  function liga(codigo, nome) { document.addEventListener(codigo, function (e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { teclas.esq = (codigo === "keydown"); e.preventDefault(); }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { teclas.dir = (codigo === "keydown"); e.preventDefault(); }
    if ((e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") && codigo === "keydown") { if (j.noChao) { j.vy = -760; } e.preventDefault(); }
  }); }
  liga("keydown"); liga("keyup");
  function toque(id, prop) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); if (prop === "pulo") { if (j.noChao) j.vy = -760; } else teclas[prop] = true; }); ["pointerup", "pointerleave"].forEach(function (ev) { b.addEventListener(ev, function () { if (prop !== "pulo") teclas[prop] = false; }); }); }
  toque("sl-esq", "esq"); toque("sl-dir", "dir"); toque("sl-pulo", "pulo");
  var bd = document.getElementById("sl-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("sl-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca(); requestAnimationFrame(loop);
})();
