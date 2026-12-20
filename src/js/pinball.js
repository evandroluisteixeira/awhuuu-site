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
  var GRAV = 1500, REST = 0.42, VMAX = 1700;
  var FUNDO = new Image(); FUNDO.src = "/img/jogos/pinball-fundo.webp";
  var flutuantes = [], anuncio = null, flash = 0, flashCor = "213,6,12";
  var vigia = { x: 0, y: 0, t: 0 }; // destrave: bola rebatendo no mesmo canto (quase-tilt do playtest)
  function treme(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function diz(txt, cor) { anuncio = { txt: txt, cor: cor || "#F4D49A", t: 1.25 }; }
  function flutua(x, y, txt, cor) { flutuantes.push({ x: x, y: y, txt: txt, cor: cor || "#F4D49A", t: 0.9 }); }
  var SEGS = [
    [10, 150, 10, 600], [10, 600, 140, 676], [470, 150, 470, 740], [440, 232, 440, 726],
    [440, 600, 340, 676], [440, 726, 470, 726],
    [96, 520, 150, 592], [354, 520, 300, 592],
    [150, 592, 190, 650], [260, 650, 300, 592],
    // Refino 15/12: emenda da guia de baixo até o eixo de cada palheta. Sem ela a bola parava no vão
    // entre a guia e o eixo e ficava presa até alguém apertar a palheta.
    [140, 676, 157, 684], [340, 676, 323, 684]
  ];
  (function () { var cx = 240, cy = 150, r = 230, i, a0, a1; for (i = 0; i < 16; i++) { a0 = Math.PI + (i / 16) * Math.PI; a1 = Math.PI + ((i + 1) / 16) * Math.PI; SEGS.push([cx + r * Math.cos(a0), cy + r * Math.sin(a0) * 0.60, cx + r * Math.cos(a1), cy + r * Math.sin(a1) * 0.60]); } })();
  // Playtest 15/12: mais sinos (5) pra bola correr mais pela mesa.
  var BUMP = [ { x: 140, y: 250, r: 30, f: 0 }, { x: 316, y: 232, r: 30, f: 0 }, { x: 228, y: 366, r: 30, f: 0 },
               { x: 82, y: 348, r: 20, f: 0 }, { x: 372, y: 340, r: 20, f: 0 } ];
  var DISC = [ { x: 100, y: 428, r: 16, cd: 0 }, { x: 360, y: 420, r: 16, cd: 0 } ];
  var FL = [
    { px: 157, py: 684, len: 82, ang: 0.55, prev: 0.55, cd: 0, ativo: false },
    { px: 323, py: 684, len: 82, ang: Math.PI - 0.55, prev: Math.PI - 0.55, cd: 0, ativo: false }
  ];
  var bola, pontos, bolas, estado, potencia, carregando, recorde = +(localStorage.getItem("awhuuu-pinball-recorde") || 0);
  var salvaT = 0, salvou = false; // Refino 15/12: bola salva nos primeiros 6 s de cada bola (uma vez por bola)
  var AC = null, musicaOn = true, passoNota = 0, proxNota = 0, interagiu = false;
  var trilhaPb = new Audio("/audio/pinball-trilha.mp3"); trilhaPb.loop = true; trilhaPb.volume = 0.34;
  var RIFF = [110, 0, 110, 110, 0, 131.85, 0, 110, 0, 98, 0, 110, 0, 164.81, 146.83, 131.85, 123.47];
  function ac() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; }
  function nota(fr, dur, tipo, vol, quando) { try { var a = ac(), t = a.currentTime + (quando || 0), o = a.createOscillator(), g = a.createGain(); o.type = tipo || "square"; o.frequency.value = fr; g.gain.setValueAtTime(vol || 0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur); } catch (e) {} }
  function sino() { nota(1318, 0.22, "sine", 0.12); nota(1760, 0.3, "sine", 0.08, 0.02); }       // sino de bumper
  function sininho() { nota(1568, 0.16, "sine", 0.09); nota(2093, 0.2, "sine", 0.05, 0.03); } // disco
  function clique() { nota(190, 0.045, "square", 0.05); }
  function ronco() { try { var a = ac(), o = a.createOscillator(), g = a.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(52, a.currentTime); o.frequency.exponentialRampToValueAtTime(260, a.currentTime + 0.55); g.gain.setValueAtTime(0.13, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.6); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.65); } catch (e) {} }
  function descida() { try { var a = ac(), o = a.createOscillator(), g = a.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(420, a.currentTime); o.frequency.exponentialRampToValueAtTime(70, a.currentTime + 0.5); g.gain.setValueAtTime(0.1, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.55); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + 0.6); } catch (e) {} }
  function musica(t) {
    // Trilha aprovada pelo Evandro (15/12): mp3 em loop no lugar do riff sintetizado antigo.
    var quer = musicaOn && interagiu && estado !== "fim";
    if (quer && trilhaPb.paused) trilhaPb.play().catch(function () {});
    if (!quer && !trilhaPb.paused) trilhaPb.pause();
  }
  function novaBola(nova) { if (nova) { salvou = false; salvaT = 0; } bola = { x: 455, y: 715, vx: 0, vy: 0, r: 11 }; estado = "lancador"; potencia = 0; carregando = false; elMsg.textContent = "Segure ↓ ou ESPAÇO pra carregar e solte pra lançar."; }
  function comeca() { pontos = 0; bolas = 3; elFim.style.display = "none"; novaBola(true); atualiza(); }
  function atualiza() { elPts.textContent = pontos; elBolas.textContent = "●".repeat(Math.max(0, bolas)) + "○".repeat(Math.max(0, 3 - bolas)); }
  function fim() {
    estado = "fim"; FL[0].ativo = FL[1].ativo = false;
    var novoRec = pontos > recorde; if (novoRec) { recorde = pontos; localStorage.setItem("awhuuu-pinball-recorde", String(recorde)); }
    var P = window.Palhetas;
    var g = P && pontos >= 800 ? P.ganha("pinball-partida", { pontos: pontos, silencio: true }) : null;
    var b = P && pontos >= 200 ? P.partida("pinball-lobo", { silencio: true }) : []; // 200+ pontos: a bola rodou de verdade
    if (P) P.resumo([g].concat(b));
    elFimTxt.innerHTML = "Você fez <b>" + pontos + " pontos</b>." + (novoRec ? " Novo recorde da mesa!" : " Recorde: " + recorde + ".") + (pontos >= 800 ? (g && g.pago > 0 ? " " + g.pago + " palhetas da partida caíram na carteira." : (g ? " As palhetas de pinball de hoje já foram; amanhã tem mais." : "")) : " Com 800+ pontos, a partida paga palhetas.") + (P && P.bonusTexto ? P.bonusTexto(b) : "");
    elFim.style.display = "block";
    // Rodada do Yuri 20/12 (infra:compartilhar-todos-jogos): cartão dos Stories e bloco de compartilhar, o mesmo código do Show e da Prova.
    var txt = "Fiz " + pontos + " pontos no Pinball do Lobo, no Awhuuu!. Bate essa?", url = location.origin + location.pathname;
    var bc = document.getElementById("pb-cartao"); if (bc) bc.onclick = function () { if (window.cartaoAwhuuu) cartaoAwhuuu({ img: "/img/jogos/pinball-fundo.webp", rotulo: "PINBALL DO LOBO · RECORDE " + recorde, titulo: pontos + " PONTOS", linha: "Três bolas na Route 666. Bate essa em awhuuu.com.br/jogos", arquivo: "awhuuu-pinball.png", texto: txt, url: url }); };
    if (window.jogoFim) jogoFim(document.getElementById("pb-social"), { slug: "pinball-do-lobo", texto: txt, convite: "Gostou da mesa? O Bilhete do Lobo leva as histórias, os achados e os jogos da casa pro teu e-mail, de graça. Deixa teu e-mail e entra pra matilha." });
    try { elFim.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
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
  // Refino 15/12 (Claude): palheta de verdade. Antes, qualquer bola num círculo em volta do pivô saía a
  // -960 em linha reta, mesmo sem encostar na palheta. Agora só bate se a bola tocar a barra enquanto ela
  // sobe (a folga entre as pontas continua deixando a bola passar pelo meio), sai na direção em que a barra aponta naquele instante e mais
  // forte perto da ponta. Dá para mirar pelo tempo do toque e segurar a bola com a palheta levantada.
  function flipCol(f, i, sdt) {
    var tx = f.px + Math.cos(f.ang) * f.len, ty = f.py + Math.sin(f.ang) * f.len;
    var dx = tx - f.px, dy = ty - f.py, L2 = dx * dx + dy * dy;
    var t = Math.max(0, Math.min(1, ((bola.x - f.px) * dx + (bola.y - f.py) * dy) / L2));
    var px = f.px + t * dx, py = f.py + t * dy, ox = bola.x - px, oy = bola.y - py, d = Math.hypot(ox, oy), R = bola.r + 1.5;
    if (d >= R || d < 0.001) return;
    var nx = ox / d, ny = oy / d;
    bola.x = px + nx * R; bola.y = py + ny * R;
    var w = (f.ang - f.prev) / sdt, subindo = i === 0 ? w < -4 : w > 4; // rad/s
    var vn = bola.vx * nx + bola.vy * ny;
    if (subindo && ny < 0 && f.cd <= 0) {
      var forca = Math.min(1, Math.abs(w) / 18), v = 820 + 760 * t * forca + 180 * forca;
      bola.vx = nx * v + (bola.vx - vn * nx) * 0.25; bola.vy = ny * v + (bola.vy - vn * ny) * 0.25;
      f.cd = 0.12; clique();
    } else if (vn < 0) { bola.vx -= (1 + REST) * vn * nx; bola.vy -= (1 + REST) * vn * ny; }
  }
  function fisica(dt) {
    bola.vy += GRAV * dt; bola.x += bola.vx * dt; bola.y += bola.vy * dt;
    var sp = Math.hypot(bola.vx, bola.vy); if (sp > VMAX) { bola.vx *= VMAX / sp; bola.vy *= VMAX / sp; }
    var i; for (i = 0; i < SEGS.length; i++) segCol(SEGS[i]);
    for (i = 0; i < BUMP.length; i++) { var b = BUMP[i], dx = bola.x - b.x, dy = bola.y - b.y, d = Math.hypot(dx, dy);
      if (d < b.r + bola.r && d > 0.01) { var nx = dx / d, ny = dy / d; bola.x = b.x + nx * (b.r + bola.r); bola.y = b.y + ny * (b.r + bola.r); bola.vx = nx * 600; bola.vy = ny * 600; if (b.f <= 0) { pontos += 100; sino(); treme(18); flutua(b.x, b.y - 40, "+100"); atualiza(); } b.f = 1; } if (b.f > 0) b.f = Math.max(0, b.f - dt * 5); }
    for (i = 0; i < DISC.length; i++) { var q = DISC[i]; if (q.cd > 0) q.cd -= dt;
      if (q.cd <= 0 && Math.hypot(bola.x - q.x, bola.y - q.y) < q.r + bola.r) { pontos += 50; q.cd = 1.2; sininho(); flutua(q.x, q.y - 24, "+50", "#D99E62"); atualiza(); } }
    for (i = 0; i < FL.length; i++) { var f = FL[i]; if (f.cd > 0) f.cd -= dt; f.prev = f.ang; f.ang += ((f.ativo ? (i === 0 ? -0.5 : Math.PI + 0.5) : (i === 0 ? 0.55 : Math.PI - 0.55)) - f.ang) * Math.min(1, dt * 30); flipCol(f, i, dt); }
  }
  function passo(dt) {
    if (estado === "lancador") { if (carregando) potencia = Math.min(100, potencia + dt * 90); bola.x = 455; bola.y = 715; return; }
    if (estado !== "jogando") return;
    var SUB = 5, sdt = dt / SUB, i; for (i = 0; i < SUB; i++) fisica(sdt);
    if (salvaT > 0) salvaT -= dt;
    vigia.t += dt;
    if (vigia.t >= 2.6) { if (Math.hypot(bola.x - vigia.x, bola.y - vigia.y) < 70 && bola.y < 640) {
        bola.vx += (bola.x < 240 ? 1 : -1) * 340; bola.vy = -520; diz("DESTRAVE!", "#D99E62"); treme([30, 40, 30]); }
      vigia.x = bola.x; vigia.y = bola.y; vigia.t = 0; }
    if (bola.x > 442 && bola.y > 640 && Math.abs(bola.vy) < 130 && Math.abs(bola.vx) < 60) { estado = "lancador"; potencia = 0; carregando = false; elMsg.textContent = "A bola voltou pro lançador. Lança de novo!"; return; }
    if (bola.y > H + 24 && salvaT > 0 && !salvou) { salvou = true; diz("BOLA SALVA!", "#7da05c"); flash = 0.3; novaBola(); elMsg.textContent = "Bola salva: a estrada devolveu essa. Carrega e lança de novo."; return; }
    if (bola.y > H + 24) { bolas--; atualiza(); descida(); flash = 0.5; treme(90); if (bolas > 0) { diz(bolas === 1 ? "ÚLTIMA BOLA!" : "BOLA PERDIDA", "#ff5147"); elMsg.textContent = "A bola foi embora pela estrada... Bola " + (4 - bolas) + " de 3."; novaBola(true); } else { diz("FIM DA VIAGEM", "#ff5147"); fim(); } }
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
    if (FUNDO.complete && FUNDO.naturalWidth) { var esc = Math.max(W / FUNDO.naturalWidth, H / FUNDO.naturalHeight), iw = FUNDO.naturalWidth * esc, ih = FUNDO.naturalHeight * esc; ctx.drawImage(FUNDO, (W - iw) / 2, (H - ih) / 2, iw, ih); ctx.fillStyle = "rgba(8,6,4,.22)"; ctx.fillRect(0, 0, W, H); }
    else { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#31190d"); g.addColorStop(1, "#180d05"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    ctx.strokeStyle = "rgba(217,158,98,.9)"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath();
    SEGS.forEach(function (s) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }); ctx.stroke();
    ctx.fillStyle = "rgba(10,10,10,.55)"; ctx.fillRect(0, 716, W, 24); ctx.fillStyle = "#F4D49A"; for (var i = 0; i < 9; i++) ctx.fillRect(16 + i * 54, 726, 30, 4);
    BUMP.forEach(function (b) { ctx.fillStyle = b.f > 0 ? "#D5060C" : "rgba(30,20,12,.88)"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill(); ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "#F4D49A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("100", b.x, b.y + 5); ctx.textAlign = "left"; });
    DISC.forEach(function (q) { ctx.fillStyle = q.cd > 0 ? "rgba(58,44,24,.85)" : "#F4D49A"; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 7); ctx.fill(); ctx.fillStyle = "#0A0A0A"; ctx.font = "700 11px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("50", q.x, q.y + 4); ctx.textAlign = "left"; });
    ctx.strokeStyle = "#F4D49A"; ctx.lineWidth = 13;
    FL.forEach(function (f) { ctx.beginPath(); ctx.moveTo(f.px, f.py); ctx.lineTo(f.px + Math.cos(f.ang) * f.len, f.py + Math.sin(f.ang) * f.len); ctx.stroke(); });
    if (salvaT > 0 && !salvou && estado === "jogando") { ctx.fillStyle = "rgba(125,160,92," + (0.55 + 0.45 * Math.sin(performance.now() / 120)) + ")"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("BOLA SALVA ACESA", 240, 708); ctx.textAlign = "left"; }
    if (estado === "lancador") { ctx.fillStyle = "#D5060C"; ctx.fillRect(449, 715 - potencia * 1.9, 13, potencia * 1.9); ctx.fillStyle = "#F4D49A"; ctx.fillRect(446, 717, 19, 10); }
    var bg = ctx.createRadialGradient(bola.x - 4, bola.y - 4, 1, bola.x, bola.y, bola.r + 2);
    bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.6, "#c9c9c9"); bg.addColorStop(1, "#555");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bola.x, bola.y, bola.r, 0, 7); ctx.fill();
    // textos flutuantes de ponto
    flutuantes = flutuantes.filter(function (f) { return f.t > 0; });
    flutuantes.forEach(function (f) { f.t -= ultDt; f.y -= 42 * ultDt; ctx.globalAlpha = Math.max(0, Math.min(1, f.t)); ctx.fillStyle = f.cor; ctx.font = "700 21px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText(f.txt, f.x, f.y); ctx.globalAlpha = 1; ctx.textAlign = "left"; });
    // anúncio central (perdeu bola, última bola, fim)
    if (anuncio) { anuncio.t -= ultDt; if (anuncio.t <= 0) anuncio = null; else { ctx.globalAlpha = Math.min(1, anuncio.t); ctx.fillStyle = "rgba(5,5,5,.45)"; ctx.fillRect(0, H / 2 - 44, W, 74); ctx.fillStyle = anuncio.cor; var escA = 1 + Math.max(0, anuncio.t - 0.95) * 1.6; ctx.font = "700 " + Math.round(34 * escA) + "px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText(anuncio.txt, W / 2, H / 2 + 8); ctx.globalAlpha = 1; ctx.textAlign = "left"; } }
    if (flash > 0) { flash -= ultDt; ctx.fillStyle = "rgba(" + flashCor + "," + Math.max(0, flash * 0.5) + ")"; ctx.fillRect(0, 0, W, H); }
  }
  var ult = 0, ultDt = 0.016;
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; ultDt = dt; passo(dt); desenha(); if (AC) musica(AC.currentTime); requestAnimationFrame(loop); }
  // Rodada do Yuri 20/12: a mesa começa abaixo da dobra (no computador e no celular) e as teclas do jogo não rolam a
  // página; no celular a área do jogo também não rola com o dedo. Ao jogar, a mesa vem para a tela; no fim, o placar.
  var palco = document.querySelector(".cls-jogo") || cv;
  function mostraMesa() { try { var barra = document.querySelector(".barra"), hb = barra ? barra.getBoundingClientRect().height : 0, c = cv.getBoundingClientRect();
    if (c.top < hb || c.bottom > window.innerHeight) window.scrollTo({ top: window.scrollY + palco.getBoundingClientRect().top - hb - 6, behavior: "smooth" }); } catch (e) {} }
  function marca() { if (!interagiu) { interagiu = true; ac(); mostraMesa(); } }
  // Rodada do Yuri 20/12: com o lançamento antigo (880 + 7×potência) a bola só chegava ao topo com 65%+ de carga;
  // um toque no LANÇAR (ou ESPAÇO solto rápido) devolvia a bola ao lançador quase sempre. Agora o mínimo já passa
  // pela curva do topo e a carga só muda a força (1400 a 1680, abaixo do VMAX).
  function lanca() { if (estado !== "lancador") return; mostraMesa(); bola.vy = -(1400 + potencia * 2.8); bola.vx = 0; estado = "jogando"; if (!salvou && salvaT <= 0) salvaT = 6; ronco(); elMsg.textContent = "Palhetas: ←/→ ou Z/M. Que a estrada te leve."; }
  function tecla(down) { return function (e) { var k = e.key;
      if (e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) return;
      if (estado === "fim") { FL[0].ativo = FL[1].ativo = false; return; }
      marca();
      if (k === "ArrowLeft" || k === "z" || k === "Z") { FL[0].ativo = down; e.preventDefault(); }
      if (k === "ArrowRight" || k === "m" || k === "M") { FL[1].ativo = down; e.preventDefault(); }
      if (k === " " || k === "ArrowDown") { if (down) { if (estado === "lancador") carregando = true; } else if (carregando) { carregando = false; lanca(); } e.preventDefault(); } }; }
  document.addEventListener("keydown", tecla(true)); document.addEventListener("keyup", tecla(false));
  function toque(id, on, off) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); marca(); on(); }); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off); }
  toque("pb-esq", function () { FL[0].ativo = true; }, function () { FL[0].ativo = false; });
  toque("pb-dir", function () { FL[1].ativo = true; }, function () { FL[1].ativo = false; });
  toque("pb-lanca", function () { if (estado === "lancador") carregando = true; }, function () { if (carregando) { carregando = false; lanca(); } });
  var bm = document.getElementById("pb-musica"); if (bm) { bm.textContent = "Som: ligado"; bm.onclick = function () { marca(); musicaOn = !musicaOn; bm.textContent = musicaOn ? "Som: ligado" : "Som: desligado"; }; }
  var bd = document.getElementById("pb-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("pb-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca(); requestAnimationFrame(loop);
})();

