// Pinball do Lobo — mesa de pinball da casa (Evandro, 14/12/2026): estrada e deserto, estética
// Born to Be Wild, riff sintetizado em WebAudio. 3 bolas por partida; bumpers e discos pagam pontos;
// a partida paga palhetas pela ação "pinball-partida". Controles: ←/Z e →/M (palhetas), segurar
// ↓/Espaço pra carregar o lançador e soltar pra lançar; no celular, botões na tela.
(function () {
  "use strict";
  var cv = document.getElementById("pb-tela"); if (!cv) return;
  var ctx = cv.getContext("2d");
  var W = 400, H = 620;
  var elPts = document.getElementById("pb-pontos"), elBolas = document.getElementById("pb-bolas"),
      elMsg = document.getElementById("pb-msg"), elFim = document.getElementById("pb-fim"),
      elFimTxt = document.getElementById("pb-fim-txt");
  var GRAV = 1500, REST = 0.42;
  var SEGS = [
    [8, 120, 8, 560], [8, 560, 118, 606], [392, 120, 392, 620], [282, 606, 392, 560],
    [368, 190, 368, 560],           // parede da pista do lançador
    [8, 470, 96, 528], [304, 528, 330, 470], // rampas laterais (a da direita é curta por causa da pista)
    [96, 528, 132, 556], [268, 556, 304, 528] // funis pros flippers
  ];
  // arco do topo: segmentos aproximando a curva
  (function () { var cx = 200, cy = 120, r = 192, i, a0, a1; for (i = 0; i < 14; i++) { a0 = Math.PI + (i / 14) * Math.PI; a1 = Math.PI + ((i + 1) / 14) * Math.PI; SEGS.push([cx + r * Math.cos(a0), cy + r * Math.sin(a0) * 0.62, cx + r * Math.cos(a1), cy + r * Math.sin(a1) * 0.62]); } })();
  var BUMP = [ { x: 118, y: 205, r: 25, f: 0 }, { x: 262, y: 190, r: 25, f: 0 }, { x: 190, y: 300, r: 25, f: 0 } ];
  var DISC = [ { x: 84, y: 356, r: 13, cd: 0 }, { x: 300, y: 350, r: 13, cd: 0 } ];
  var FL = [
    { px: 140, py: 572, len: 56, ang: 0.52, alvo: 0.52, ativo: false },
    { px: 260, py: 572, len: 56, ang: Math.PI - 0.52, alvo: Math.PI - 0.52, ativo: false }
  ];
  var bola, pontos, bolas, estado, potencia, carregando, recorde = +(localStorage.getItem("awhuuu-pinball-recorde") || 0);
  var audioCtx = null, musicaOn = false, passoNota = 0, proxNota = 0;
  var RIFF = [110, 0, 110, 0, 131.85, 0, 110, 0, 98, 0, 110, 0, 164.81, 146.83, 131.85, 0]; // Lá menor de estrada
  function ac() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); return audioCtx; }
  function blip(fr, dur, tipo, vol) { try { var a = ac(), o = a.createOscillator(), g = a.createGain(); o.type = tipo || "square"; o.frequency.value = fr; g.gain.setValueAtTime(vol || 0.08, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + dur); } catch (e) {} }
  function ronco() { try { var a = ac(), o = a.createOscillator(), g = a.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(55, a.currentTime); o.frequency.exponentialRampToValueAtTime(240, a.currentTime + 0.5); g.gain.setValueAtTime(0.12, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.55); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.6); } catch (e) {} }
  function musica(t) {
    if (!musicaOn) return;
    if (t >= proxNota) { var n = RIFF[passoNota % RIFF.length]; if (n) blip(n, 0.16, "sawtooth", 0.05); if (passoNota % 4 === 0) blip(55, 0.2, "triangle", 0.09); passoNota++; proxNota = t + 60 / 132 / 2; }
  }
  function novaBola() { bola = { x: 380, y: 580, vx: 0, vy: 0, r: 9 }; estado = "lancador"; potencia = 0; carregando = false; elMsg.textContent = "Segure ↓ ou ESPAÇO pra carregar e solte pra lançar."; }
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
      if (vn < 0) { bola.vx -= (1 + REST) * vn * nx; bola.vy -= (1 + REST) * vn * ny; if (Math.abs(vn) > 160) blip(180 + Math.random() * 60, 0.05, "square", 0.03); }
    }
  }
  function flipCol(f) {
    var tx = f.px + Math.cos(f.ang) * f.len, ty = f.py + Math.sin(f.ang) * f.len;
    segCol([f.px, f.py, tx, ty]);
    // empurrão do movimento do flipper
    var dx = bola.x - f.px, dy = bola.y - f.py, d = Math.hypot(dx, dy);
    if (d < f.len + bola.r && f.ativo) { bola.vy = Math.min(bola.vy, -760); bola.vx += (bola.x < 200 ? 120 : -120); }
  }
  function passo(dt) {
    if (estado === "lancador") {
      if (carregando) potencia = Math.min(100, potencia + dt * 90);
      bola.x = 380; bola.y = 580; return;
    }
    if (estado !== "jogando") return;
    bola.vy += GRAV * dt; bola.x += bola.vx * dt; bola.y += bola.vy * dt;
    var i; for (i = 0; i < SEGS.length; i++) segCol(SEGS[i]);
    for (i = 0; i < BUMP.length; i++) { var b = BUMP[i], dx = bola.x - b.x, dy = bola.y - b.y, d = Math.hypot(dx, dy);
      if (d < b.r + bola.r && d > 0.01) { var nx = dx / d, ny = dy / d, sp = 560; bola.x = b.x + nx * (b.r + bola.r); bola.y = b.y + ny * (b.r + bola.r); bola.vx = nx * sp; bola.vy = ny * sp; b.f = 1; pontos += 100; blip(660, 0.09, "square", 0.07); atualiza(); } if (b.f > 0) b.f = Math.max(0, b.f - dt * 5); }
    for (i = 0; i < DISC.length; i++) { var q = DISC[i]; if (q.cd > 0) q.cd -= dt; var ddx = bola.x - q.x, ddy = bola.y - q.y;
      if (q.cd <= 0 && Math.hypot(ddx, ddy) < q.r + bola.r) { pontos += 50; q.cd = 1.2; blip(880, 0.07, "sine", 0.06); atualiza(); } }
    for (i = 0; i < FL.length; i++) { var f = FL[i]; f.ang += ((f.ativo ? (i === 0 ? -0.55 : Math.PI + 0.55) : (i === 0 ? 0.52 : Math.PI - 0.52)) - f.ang) * Math.min(1, dt * 26); flipCol(f); }
    if (bola.y > H + 20) { bolas--; atualiza(); if (bolas > 0) { elMsg.textContent = "A bola foi embora pela estrada... Bola " + (4 - bolas) + " de 3."; novaBola(); } else fim(); }
  }
  function desenha() {
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2b1a12"); g.addColorStop(0.55, "#59331d"); g.addColorStop(1, "#120b06");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // sol de fim de tarde e montanhas
    ctx.fillStyle = "#D99E62"; ctx.beginPath(); ctx.arc(200, 128, 46, 0, 7); ctx.fill();
    ctx.fillStyle = "#1c110a"; ctx.beginPath(); ctx.moveTo(0, 210); ctx.lineTo(90, 150); ctx.lineTo(180, 205); ctx.lineTo(260, 148); ctx.lineTo(400, 205); ctx.lineTo(400, 240); ctx.lineTo(0, 240); ctx.fill();
    // faixa da estrada no rodapé da mesa
    ctx.fillStyle = "#0d0d0d"; ctx.fillRect(0, 596, W, 24);
    ctx.fillStyle = "#F4D49A"; for (var i = 0; i < 8; i++) ctx.fillRect(14 + i * 50, 606, 26, 4);
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.fillText("ESTRADA 666", 16, 44);
    ctx.fillStyle = "#D5060C"; ctx.font = "700 12px 'Space Mono',monospace"; ctx.fillText("BORN TO BE WILD", 16, 62);
    // paredes
    ctx.strokeStyle = "#D99E62"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath();
    SEGS.forEach(function (s) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }); ctx.stroke();
    // bumpers (pneus acesos)
    BUMP.forEach(function (b) { ctx.fillStyle = b.f > 0 ? "#D5060C" : "#241a10"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "#F4D49A"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("100", b.x, b.y + 4); ctx.textAlign = "left"; });
    DISC.forEach(function (q) { ctx.fillStyle = q.cd > 0 ? "#3a2c18" : "#F4D49A"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 10px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("50", q.x, q.y + 3); ctx.textAlign = "left"; });
    // flippers
    ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 11;
    FL.forEach(function (f) { ctx.beginPath(); ctx.moveTo(f.px, f.py); ctx.lineTo(f.px + Math.cos(f.ang) * f.len, f.py + Math.sin(f.ang) * f.len); ctx.stroke(); });
    // lançador: barra de potência
    if (estado === "lancador") { ctx.fillStyle = "#D5060C"; ctx.fillRect(374, 580 - potencia * 1.6, 12, potencia * 1.6); }
    // bola (cromada)
    var bg = ctx.createRadialGradient(bola.x - 3, bola.y - 3, 1, bola.x, bola.y, bola.r + 2);
    bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.6, "#c9c9c9"); bg.addColorStop(1, "#555");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bola.x, bola.y, bola.r, 0, 7); ctx.fill();
  }
  var ult = 0;
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; passo(dt); desenha(); musica(ac2t()); requestAnimationFrame(loop); }
  function ac2t() { return audioCtx ? audioCtx.currentTime : 0; }
  function lanca() { if (estado !== "lancador") return; bola.vy = -(820 + potencia * 6.4); bola.vx = 0; estado = "jogando"; ronco(); elMsg.textContent = "Palhetas: ←/→ ou Z/M. Que a estrada te leve."; }
  function tecla(down) {
    return function (e) {
      var k = e.key;
      if (k === "ArrowLeft" || k === "z" || k === "Z") { FL[0].ativo = down; if (down && estado === "jogando") blip(140, 0.04, "square", 0.03); e.preventDefault(); }
      if (k === "ArrowRight" || k === "m" || k === "M") { FL[1].ativo = down; if (down && estado === "jogando") blip(140, 0.04, "square", 0.03); e.preventDefault(); }
      if (k === " " || k === "ArrowDown") { if (down) { if (estado === "lancador") carregando = true; } else { if (carregando) { carregando = false; lanca(); } } e.preventDefault(); }
    };
  }
  document.addEventListener("keydown", tecla(true)); document.addEventListener("keyup", tecla(false));
  function toque(id, on, off) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); on(); }); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); }
  toque("pb-esq", function () { FL[0].ativo = true; }, function () { FL[0].ativo = false; });
  toque("pb-dir", function () { FL[1].ativo = true; }, function () { FL[1].ativo = false; });
  toque("pb-lanca", function () { if (estado === "lancador") carregando = true; }, function () { if (carregando) { carregando = false; lanca(); } });
  var bm = document.getElementById("pb-musica"); if (bm) bm.onclick = function () { ac(); musicaOn = !musicaOn; bm.textContent = musicaOn ? "Som: ligado" : "Som: desligado"; };
  var bd = document.getElementById("pb-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("pb-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca(); requestAnimationFrame(loop);
})();
