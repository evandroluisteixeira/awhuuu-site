// Pinball do Lobo v2 — mesa maior (480×740), cenário Route 66 com o Lobo de moto desenhado na mesa,
// física em subpassos (a bola não atravessa mais nada), sinos de pinball de verdade e música de
// fundo sintetizada (começa no primeiro toque). 3 bolas; paga "pinball-partida" com 800+ pontos.
(function () {
  "use strict";
  var cv = document.getElementById("pb-tela"); if (!cv) return;
  var ctx = cv.getContext("2d");
  var W = 480, H = 740;
  var elPts = document.getElementById("pb-pontos"), elBolas = document.getElementById("pb-bolas"),
      elMsg = document.getElementById("pb-msg"), elFim = document.getElementById("pb-fim"),
      elFimTxt = document.getElementById("pb-fim-txt");
  var GRAV = 1500, REST = 0.42, VMAX = 1350;
  var SEGS = [
    [10, 150, 10, 668], [10, 668, 142, 724], [470, 150, 470, 740], [338, 724, 470, 668],
    [440, 232, 440, 668],
    [10, 560, 116, 630], [366, 630, 396, 560],
    [116, 630, 160, 664], [322, 664, 366, 630]
  ];
  (function () { var cx = 240, cy = 150, r = 230, i, a0, a1; for (i = 0; i < 16; i++) { a0 = Math.PI + (i / 16) * Math.PI; a1 = Math.PI + ((i + 1) / 16) * Math.PI; SEGS.push([cx + r * Math.cos(a0), cy + r * Math.sin(a0) * 0.60, cx + r * Math.cos(a1), cy + r * Math.sin(a1) * 0.60]); } })();
  var BUMP = [ { x: 140, y: 250, r: 30, f: 0 }, { x: 316, y: 232, r: 30, f: 0 }, { x: 228, y: 366, r: 30, f: 0 } ];
  var DISC = [ { x: 100, y: 428, r: 16, cd: 0 }, { x: 360, y: 420, r: 16, cd: 0 } ];
  var FL = [
    { px: 168, py: 686, len: 68, ang: 0.52, ativo: false },
    { px: 312, py: 686, len: 68, ang: Math.PI - 0.52, ativo: false }
  ];
  var bola, pontos, bolas, estado, potencia, carregando, recorde = +(localStorage.getItem("awhuuu-pinball-recorde") || 0);
  var AC = null, musicaOn = true, passoNota = 0, proxNota = 0, interagiu = false;
  var RIFF = [110, 0, 110, 110, 0, 131.85, 0, 110, 0, 98, 0, 110, 0, 164.81, 146.83, 131.85, 123.47];
  function ac() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; }
  function nota(fr, dur, tipo, vol, quando) { try { var a = ac(), t = a.currentTime + (quando || 0), o = a.createOscillator(), g = a.createGain(); o.type = tipo || "square"; o.frequency.value = fr; g.gain.setValueAtTime(vol || 0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur); } catch (e) {} }
  function sino() { nota(1318, 0.22, "sine", 0.12); nota(1760, 0.3, "sine", 0.08, 0.02); }       // sino de bumper
  function sininho() { nota(1568, 0.16, "sine", 0.09); nota(2093, 0.2, "sine", 0.05, 0.03); } // disco
  function clique() { nota(190, 0.045, "square", 0.05); }
  function ronco() { try { var a = ac(), o = a.createOscillator(), g = a.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(52, a.currentTime); o.frequency.exponentialRampToValueAtTime(260, a.currentTime + 0.55); g.gain.setValueAtTime(0.13, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.6); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.65); } catch (e) {} }
  function descida() { try { var a = ac(), o = a.createOscillator(), g = a.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(420, a.currentTime); o.frequency.exponentialRampToValueAtTime(70, a.currentTime + 0.5); g.gain.setValueAtTime(0.1, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.55); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.6); } catch (e) {} }
  function musica(t) {
    if (!musicaOn || !interagiu || !AC) return;
    if (t >= proxNota) { var n = RIFF[passoNota % RIFF.length]; if (n) nota(n, 0.15, "sawtooth", 0.045); if (passoNota % 4 === 0) nota(55, 0.22, "triangle", 0.1); if (passoNota % 8 === 4) nota(220, 0.1, "square", 0.02); passoNota++; proxNota = t + 60 / 132 / 2; }
  }
  function novaBola() { bola = { x: 455, y: 690, vx: 0, vy: 0, r: 11 }; estado = "lancador"; potencia = 0; carregando = false; elMsg.textContent = "Segure ↓ ou ESPAÇO pra carregar e solte pra lançar."; }
  function comeca() { pontos = 0; bolas = 3; elFim.style.display = "none"; novaBola(); atualiza(); }
  function atualiza() { elPts.textContent = pontos; elBolas.textContent = "●".repeat(Math.max(0, bolas)) + "○".repeat(Math.max(0, 3 - bolas)); }
  function fim() {
    estado = "fim";
    var novoRec = pontos > recorde; if (novoRec) { recorde = pontos; localStorage.setItem("awhuuu-pinball-recorde", String(recorde)); }
    if (window.Palhetas && pontos >= 800) Palhetas.ganha("pinball-partida", { pontos: pontos });
    elFimTxt.innerHTML = "Você fez <b>" + pontos + " pontos</b>." + (novoRec ? " Novo recorde da mesa!" : " Recorde: " + recorde + ".") + (pontos >= 800 ? " As palhetas da partida caíram na carteira." : " Com 800+ pontos, a partida paga palhetas.");
    elFim.style.display = "block";
  }
  function segCol(s) {
    var x1 = s[0], y1 = s[1], x2 = s[2], y2 = s[3], dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
    var t = Math.max(0, Math.min(1, ((bola.x - x1) * dx + (bola.y - y1) * dy) / L2));
    var px = x1 + t * dx, py = y1 + t * dy, ox = bola.x - px, oy = bola.y - py, d = Math.hypot(ox, oy);
    if (d < bola.r && d > 0.001) {
      var nx = ox / d, ny = oy / d;
      bola.x = px + nx * bola.r; bola.y = py + ny * bola.r;
      var vn = bola.vx * nx + bola.vy * ny;
      if (vn < 0) { bola.vx -= (1 + REST) * vn * nx; bola.vy -= (1 + REST) * vn * ny; if (Math.abs(vn) > 200) clique(); }
    }
  }
  function flipCol(f) {
    var tx = f.px + Math.cos(f.ang) * f.len, ty = f.py + Math.sin(f.ang) * f.len;
    segCol([f.px, f.py, tx, ty]);
    var dx = bola.x - f.px, dy = bola.y - f.py, d = Math.hypot(dx, dy);
    if (d < f.len + bola.r + 2 && f.ativo && bola.vy > -200) { bola.vy = -820; bola.vx += (bola.x < 240 ? 130 : -130); }
  }
  function fisica(dt) {
    bola.vy += GRAV * dt; bola.x += bola.vx * dt; bola.y += bola.vy * dt;
    var sp = Math.hypot(bola.vx, bola.vy); if (sp > VMAX) { bola.vx *= VMAX / sp; bola.vy *= VMAX / sp; }
    var i; for (i = 0; i < SEGS.length; i++) segCol(SEGS[i]);
    for (i = 0; i < BUMP.length; i++) { var b = BUMP[i], dx = bola.x - b.x, dy = bola.y - b.y, d = Math.hypot(dx, dy);
      if (d < b.r + bola.r && d > 0.01) { var nx = dx / d, ny = dy / d; bola.x = b.x + nx * (b.r + bola.r); bola.y = b.y + ny * (b.r + bola.r); bola.vx = nx * 600; bola.vy = ny * 600; if (b.f <= 0) { pontos += 100; sino(); atualiza(); } b.f = 1; } if (b.f > 0) b.f = Math.max(0, b.f - dt * 5); }
    for (i = 0; i < DISC.length; i++) { var q = DISC[i]; if (q.cd > 0) q.cd -= dt;
      if (q.cd <= 0 && Math.hypot(bola.x - q.x, bola.y - q.y) < q.r + bola.r) { pontos += 50; q.cd = 1.2; sininho(); atualiza(); } }
    for (i = 0; i < FL.length; i++) { var f = FL[i]; f.ang += ((f.ativo ? (i === 0 ? -0.55 : Math.PI + 0.55) : (i === 0 ? 0.52 : Math.PI - 0.52)) - f.ang) * Math.min(1, dt * 30); flipCol(f); }
  }
  function passo(dt) {
    if (estado === "lancador") { if (carregando) potencia = Math.min(100, potencia + dt * 90); bola.x = 455; bola.y = 690; return; }
    if (estado !== "jogando") return;
    var SUB = 5, sdt = dt / SUB, i; for (i = 0; i < SUB; i++) fisica(sdt);
    if (bola.y > H + 24) { bolas--; atualiza(); descida(); if (bolas > 0) { elMsg.textContent = "A bola foi embora pela estrada... Bola " + (4 - bolas) + " de 3."; novaBola(); } else fim(); }
  }
  function placa(x, y) { // escudo ROUTE 666
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = "#0A0A0A"; ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(34, -30); ctx.lineTo(34, 2); ctx.quadraticCurveTo(34, 30, 0, 40); ctx.quadraticCurveTo(-34, 30, -34, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("ROUTE", 0, -12);
    ctx.font = "700 26px 'Space Mono',monospace"; ctx.fillText("666", 0, 18); ctx.restore();
  }
  function loboMoto(x, y, s) { // silhueta do Lobo de moto, arte da mesa
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = "rgba(244,212,154,.5)"; ctx.fillStyle = "rgba(10,10,10,.55)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(-26, 22, 13, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(30, 22, 13, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-26, 22); ctx.lineTo(-4, -2); ctx.lineTo(18, 0); ctx.lineTo(30, 22); ctx.moveTo(-4, -2); ctx.lineTo(2, 22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2, -4); ctx.lineTo(6, -26); ctx.lineTo(20, -30); ctx.stroke(); // guidão
    ctx.beginPath(); ctx.arc(2, -34, 10, 0, 7); ctx.fill(); ctx.stroke(); // capacete/cabeça
    ctx.beginPath(); ctx.moveTo(-4, -42); ctx.lineTo(-1, -52); ctx.lineTo(4, -43); ctx.moveTo(8, -43); ctx.lineTo(12, -52); ctx.lineTo(14, -41); ctx.stroke(); // orelhas
    ctx.beginPath(); ctx.moveTo(-14, -18); ctx.quadraticCurveTo(-24, -30, -16, -40); ctx.stroke(); // rabo ao vento
    ctx.restore();
  }
  function cacto(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = "rgba(20,40,22,.8)"; ctx.fillStyle = "rgba(24,52,28,.75)"; ctx.fillRect(-4, -34, 8, 34); ctx.fillRect(-14, -24, 6, 14); ctx.fillRect(-14, -14, 10, 5); ctx.fillRect(8, -28, 6, 16); ctx.fillRect(4, -16, 10, 5); ctx.restore(); }
  function desenha() {
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#31190d"); g.addColorStop(0.5, "#6b3a1a"); g.addColorStop(1, "#180d05");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e8a34f"; ctx.beginPath(); ctx.arc(240, 152, 54, 0, 7); ctx.fill();
    ctx.fillStyle = "#8c2f16"; ctx.beginPath(); ctx.arc(240, 152, 54, 0, 7); ctx.fill(); ctx.fillStyle = "#e8a34f"; ctx.beginPath(); ctx.arc(240, 148, 50, 0, 7); ctx.fill();
    ctx.fillStyle = "#201105"; ctx.beginPath(); ctx.moveTo(0, 262); ctx.lineTo(110, 190); ctx.lineTo(210, 255); ctx.lineTo(320, 185); ctx.lineTo(480, 250); ctx.lineTo(480, 300); ctx.lineTo(0, 300); ctx.fill();
    placa(240, 84);
    loboMoto(118, 520, 1.15);
    cacto(392, 520, 1); cacto(52, 330, 0.8);
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 17px 'Space Mono',monospace"; ctx.fillText("ESTRADA 666", 18, 52);
    ctx.fillStyle = "#ff2a2a"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.fillText("BORN TO BE WILD", 18, 74);
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 12px 'Space Mono',monospace"; ctx.fillText("BAR · GAS · MOTEL", 330, 52);
    ctx.strokeStyle = "#D99E62"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath();
    SEGS.forEach(function (s) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }); ctx.stroke();
    ctx.fillStyle = "#0d0d0d"; ctx.fillRect(0, 716, W, 24); ctx.fillStyle = "#F4D49A"; for (var i = 0; i < 9; i++) ctx.fillRect(16 + i * 54, 726, 30, 4);
    BUMP.forEach(function (b) { ctx.fillStyle = b.f > 0 ? "#D5060C" : "#241a10"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "#F4D49A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("100", b.x, b.y + 5); ctx.textAlign = "left"; });
    DISC.forEach(function (q) { ctx.fillStyle = q.cd > 0 ? "#3a2c18" : "#F4D49A"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 11px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("50", q.x, q.y + 4); ctx.textAlign = "left"; });
    ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 13;
    FL.forEach(function (f) { ctx.beginPath(); ctx.moveTo(f.px, f.py); ctx.lineTo(f.px + Math.cos(f.ang) * f.len, f.py + Math.sin(f.ang) * f.len); ctx.stroke(); });
    if (estado === "lancador") { ctx.fillStyle = "#D5060C"; ctx.fillRect(449, 690 - potencia * 1.9, 13, potencia * 1.9); }
    var bg = ctx.createRadialGradient(bola.x - 4, bola.y - 4, 1, bola.x, bola.y, bola.r + 2);
    bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.6, "#c9c9c9"); bg.addColorStop(1, "#555");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bola.x, bola.y, bola.r, 0, 7); ctx.fill();
  }
  var ult = 0;
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; passo(dt); desenha(); if (AC) musica(AC.currentTime); requestAnimationFrame(loop); }
  function marca() { if (!interagiu) { interagiu = true; ac(); } }
  function lanca() { if (estado !== "lancador") return; bola.vy = -(880 + potencia * 7); bola.vx = 0; estado = "jogando"; ronco(); elMsg.textContent = "Palhetas: ←/→ ou Z/M. Que a estrada te leve."; }
  function tecla(down) { return function (e) { var k = e.key; marca();
      if (k === "ArrowLeft" || k === "z" || k === "Z") { FL[0].ativo = down; e.preventDefault(); }
      if (k === "ArrowRight" || k === "m" || k === "M") { FL[1].ativo = down; e.preventDefault(); }
      if (k === " " || k === "ArrowDown") { if (down) { if (estado === "lancador") carregando = true; } else if (carregando) { carregando = false; lanca(); } e.preventDefault(); } }; }
  document.addEventListener("keydown", tecla(true)); document.addEventListener("keyup", tecla(false));
  function toque(id, on, off) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); marca(); on(); }); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); }
  toque("pb-esq", function () { FL[0].ativo = true; }, function () { FL[0].ativo = false; });
  toque("pb-dir", function () { FL[1].ativo = true; }, function () { FL[1].ativo = false; });
  toque("pb-lanca", function () { if (estado === "lancador") carregando = true; }, function () { if (carregando) { carregando = false; lanca(); } });
  var bm = document.getElementById("pb-musica"); if (bm) { bm.textContent = "Som: ligado"; bm.onclick = function () { marca(); musicaOn = !musicaOn; bm.textContent = musicaOn ? "Som: ligado" : "Som: desligado"; }; }
  var bd = document.getElementById("pb-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("pb-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca(); requestAnimationFrame(loop);
})();
