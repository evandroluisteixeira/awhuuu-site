// Briga da Matilha v2 — tela maior (960×540), lutadores maiores e o beco com fachada de bar,
// letreiro de neon piscando, luzes de cordão, plateia na sombra e a moto do Lobo estacionada.
// Lobo × Morto-Vivo: soco, chute e defesa; nocaute ou decisão no tempo. Vitória paga "briga-vitoria".
(function () {
  "use strict";
  var cv = document.getElementById("bg-tela"); if (!cv) return;
  var ctx = cv.getContext("2d");
  var W = 960, H = 540, CHAO = 448;
  var elMsg = document.getElementById("bg-msg"), elFim = document.getElementById("bg-fim"), elFimTxt = document.getElementById("bg-fim-txt"),
      elTempo = document.getElementById("bg-tempo");
  function lutador(x, nome, cores, cpu) { return { x: x, hp: 100, st: "idle", t: 0, dir: cpu ? -1 : 1, nome: nome, cores: cores, cpu: cpu, jaBateu: false }; }
  var L, M, tempo, estado, teclas = {}, iaT = 0, pausaT = 0, tremor = 0, buffer = null, bufferT = 0, danos = [], lutaT = 0;
  var FUNDO = new Image(); FUNDO.src = "/img/jogos/briga-fundo.webp";
  var CORES_LOBO = { corpo: "#151312", pele: "#0A0A0A", detalhe: "#D5060C" };
  var CORES_MORTO = { corpo: "#23291f", pele: "#b9c4a5", detalhe: "#5d6b4c" };
  // Refino 15/12 (Claude): a luta não começa sozinha ao abrir a página. Fica em "pronto" até o
  // jogador apertar J, K, espaço, Enter ou tocar na tela; aí a tela rola até o beco e conta 3, 2, 1.
  function prepara() {
    L = lutador(240, "LOBO", CORES_LOBO, false); M = lutador(690, "MORTO-VIVO", CORES_MORTO, true);
    tempo = 60; iaT = 0; lutaT = 0; danos = []; buffer = null; elFim.style.display = "none"; elTempo.textContent = "60";
  }
  function pronto() { prepara(); estado = "pronto"; elMsg.textContent = "Toque na tela ou aperte J para começar a briga."; }
  function comeca() {
    prepara(); estado = "intro";
    try { var r = cv.getBoundingClientRect(); if (r.top < 0 || r.bottom > window.innerHeight) cv.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
    elMsg.textContent = "Preparar...";
    setTimeout(function () { if (estado === "intro") { estado = "lutando"; elMsg.textContent = "LUTEM! A/D anda, J soco, K chute, S defende."; } }, 1300);
  }
  function tocar(fr, dur) { try { var a = tocar.ctx || (tocar.ctx = new (window.AudioContext || window.webkitAudioContext)()); var o = a.createOscillator(), g = a.createGain(); o.type = "square"; o.frequency.value = fr; g.gain.setValueAtTime(0.06, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + dur); } catch (e) {} }
  function golpe(at, df, tipo) {
    var alcance = tipo === "soco" ? 104 : 124, dano = tipo === "soco" ? 6 : 10;
    if (Math.abs(at.x - df.x) <= alcance && !at.jaBateu) {
      at.jaBateu = true;
      if (df.st === "defesa") { df.hp -= 1; df.x += at.dir * 8; tocar(160, 0.05); }
      else { df.hp -= dano; df.st = "dano"; df.t = 0.28; df.x += at.dir * 16; df.flashT = 0.09; pausaT = 0.055; if (tipo === "chute") tremor = 0.09; danos.push({ x: df.x + 22, y: CHAO - 190, txt: "-" + dano, t: 0.7 }); tocar(tipo === "soco" ? 220 : 150, 0.08); }
      if (df.hp <= 0) { df.hp = 0; df.st = "ko"; fim(at === L); }
    }
  }
  function ataca(f, tipo) { if (f.st === "idle" || f.st === "anda" || f.st === "defesa") { f.st = tipo; f.t = tipo === "soco" ? 0.30 : 0.44; f.jaBateu = false; f.x += f.dir * 14; } else if (f === L) { buffer = tipo; bufferT = 0.28; } }
  function passo(dt) {
    if (pausaT > 0) { pausaT -= dt; return; }
    if (bufferT > 0) { bufferT -= dt; if (buffer && (L.st === "idle" || L.st === "anda")) { var b = buffer; buffer = null; ataca(L, b); } }
    if (tremor > 0) tremor -= dt;
    [L, M].forEach(function (f) { if (f.flashT > 0) f.flashT -= dt;
      if (f.t > 0) { f.t -= dt; if (f.t <= 0 && (f.st === "soco" || f.st === "chute" || f.st === "dano")) f.st = "idle"; }
      if ((f.st === "soco" || f.st === "chute") && !f.jaBateu && f.t < (f.st === "soco" ? 0.22 : 0.32)) golpe(f, f === L ? M : L, f.st);
    });
    if (estado !== "lutando") return;
    tempo -= dt; if (tempo <= 0) { tempo = 0; return fim(L.hp >= M.hp); }
    elTempo.textContent = Math.ceil(tempo);
    if (L.st === "idle" || L.st === "anda" || L.st === "defesa") {
      L.st = teclas.def ? "defesa" : (teclas.esq || teclas.dir ? "anda" : "idle");
      if (teclas.esq) L.x -= 252 * dt; if (teclas.dir) L.x += 252 * dt;
    }
    lutaT += dt;
    iaT -= dt;
    // Refino 15/12: o Morto-Vivo só chega perto nos primeiros 4 s e pensa um pouco mais devagar até os 8 s,
    // para o jogador ter tempo de entender os botões antes de apanhar.
    if (iaT <= 0) { iaT = (lutaT < 8 ? 0.34 : 0.24) + Math.random() * 0.2;
      var livre = M.st === "idle" || M.st === "anda" || M.st === "defesa";
      if (livre && lutaT < 4) M.st = Math.abs(L.x - M.x) < 120 ? "idle" : "anda";
      else if (livre) {
        var dist = L.x - M.x, perto = Math.abs(dist) < 108;
        if ((L.st === "soco" || L.st === "chute") && perto && Math.random() < 0.45) M.st = "defesa";
        else if (perto) { M.st = "idle"; ataca(M, Math.random() < 0.6 ? "soco" : "chute"); }
        else M.st = "anda";
      } }
    if (M.st === "anda") M.x += (L.x > M.x ? 170 : -170) * dt;
    if (M.st === "defesa" && iaT < 0.05) M.st = "idle";
    L.x = Math.max(50, Math.min(W - 110, L.x)); M.x = Math.max(50, Math.min(W - 110, M.x));
    if (Math.abs(L.x - M.x) < 60) { var meio = (L.x + M.x) / 2; L.x = meio - 30; M.x = meio + 30; }
    L.dir = M.x >= L.x ? 1 : -1; M.dir = -L.dir;
  }
  function fim(venceu) {
    if (estado === "fim") return; estado = "fim"; elTempo.textContent = Math.ceil(tempo);
    if (venceu) { try { localStorage.setItem("awhuuu-briga-venceu", "1"); } catch (e) {} }
    var P = window.Palhetas;
    var g = venceu && P ? P.ganha("briga-vitoria", { silencio: true }) : null;
    var b = P ? P.partida("briga-matilha", { silencio: true }) : [];
    if (P) P.resumo([g].concat(b));
    elFimTxt.innerHTML = (venceu
      ? "O <b>Lobo venceu</b>! O Morto-Vivo voltou pra tumba descansar" + (g && g.pago > 0 ? " — e " + g.pago + " palhetas da vitória caíram na sua carteira." : (g ? ". As palhetas de vitória de hoje já foram todas; amanhã tem mais." : "."))
      : "O <b>Morto-Vivo levou essa</b>. Ele já morreu uma vez; perder uma briga não é nada pra ele. O Lobo pede revanche.") + (P && P.bonusTexto ? P.bonusTexto(b) : "");
    elFim.style.display = "block"; elMsg.textContent = "Fim da luta.";
  }
  function figura(f) {
    ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.beginPath(); ctx.ellipse(f.x + 33, CHAO + 4, 40, 8, 0, 0, 7); ctx.fill();
    var S = 1.5, x = f.x, y = CHAO, c = f.cores, balanco = Math.sin(performance.now() / 280 + (f.cpu ? 2 : 0)) * 2;
    ctx.save(); ctx.translate(x, y); ctx.scale(S, S); if (f.dir < 0) { ctx.scale(-1, 1); ctx.translate(-44, 0); }
    // Refino 15/12: luz de contorno para o Lobo (preto) e o Morto-Vivo não sumirem no beco escuro.
    ctx.shadowColor = f.cpu ? "rgba(185,196,165,.55)" : "rgba(244,212,154,.8)"; ctx.shadowBlur = 9;
    if (f.st === "ko") { ctx.rotate(-Math.PI / 2.2); ctx.translate(-46, 10); }
    ctx.fillStyle = c.corpo; ctx.fillRect(12, -78 + balanco, 22, 46);
    ctx.fillRect(13, -32, 8, 32); ctx.fillRect(27, -32, 8, 32);
    if (f.st === "chute") ctx.fillRect(30, -34, 34, 8);
    ctx.fillStyle = c.pele; ctx.fillRect(10, -104 + balanco, 26, 26);
    if (!f.cpu) { ctx.beginPath(); ctx.moveTo(12, -102 + balanco); ctx.lineTo(15, -114 + balanco); ctx.lineTo(20, -103 + balanco); ctx.moveTo(27, -103 + balanco); ctx.lineTo(32, -114 + balanco); ctx.lineTo(35, -102 + balanco); ctx.fill(); }
    if (f.cpu) { ctx.fillStyle = "#0A0A0A"; ctx.fillRect(8, -112 + balanco, 30, 8); ctx.fillRect(14, -104 + balanco, 18, 4); } // cartola do apresentador
    ctx.fillStyle = c.detalhe; ctx.fillRect(30, -92 + balanco, 9, 4);
    ctx.fillStyle = "#F4D49A"; ctx.fillRect(26, -97 + balanco, 4, 4);
    ctx.fillStyle = c.corpo;
    if (f.st === "soco") ctx.fillRect(32, -74 + balanco, 34, 8);
    else if (f.st === "defesa") ctx.fillRect(30, -84 + balanco, 8, 26);
    else ctx.fillRect(31, -72 + balanco, 8, 22);
    ctx.shadowBlur = 0;
    if (f.st === "dano") { ctx.fillStyle = "rgba(213,6,12,.35)"; ctx.fillRect(6, -108, 36, 112); }
    if (f.flashT > 0) { ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(4, -116, 40, 120); }
    ctx.restore();
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(f.cpu ? W - 330 : 40, 24, 290, 18);
    ctx.fillStyle = f.hp > 30 ? "#7da05c" : "#D5060C"; ctx.fillRect(f.cpu ? W - 327 : 43, 27, 284 * Math.max(0, f.hp) / 100, 12);
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.fillText(f.nome, f.cpu ? W - 330 : 40, 62);
  }
  function moto(x, y) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = "rgba(0,0,0,.85)"; ctx.fillStyle = "rgba(0,0,0,.85)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(-30, 0, 16, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(38, 0, 16, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-6, -26); ctx.lineTo(22, -24); ctx.lineTo(38, 0); ctx.moveTo(-6, -26); ctx.lineTo(0, 0); ctx.stroke();
    ctx.fillRect(-24, -34, 26, 7); ctx.restore(); }
  function desenha() {
    ctx.save();
    if (tremor > 0) ctx.translate((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4);
    if (FUNDO.complete && FUNDO.naturalWidth) {
      var esc = Math.max(W / FUNDO.naturalWidth, H / FUNDO.naturalHeight), iw = FUNDO.naturalWidth * esc, ih = FUNDO.naturalHeight * esc;
      ctx.drawImage(FUNDO, -(iw - W) * 0.32, -(ih - H), iw, ih);
      ctx.fillStyle = "rgba(8,5,3,.18)"; ctx.fillRect(-6, -6, W + 12, H + 12);
    } else { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#120d09"); g.addColorStop(1, "#38220f"); ctx.fillStyle = g; ctx.fillRect(-6, -6, W + 12, H + 12); }
    ctx.fillStyle = "rgba(0,0,0,.8)"; for (var i = 0; i < 9; i++) { var px = 30 + i * 108; ctx.beginPath(); ctx.arc(px, H - 26, 13, 0, 7); ctx.fill(); ctx.fillRect(px - 15, H - 14, 30, 16); }
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.textAlign = "center"; ctx.fillText("BECO DO BAR · BRIGA DA MATILHA", W / 2, 88); ctx.textAlign = "left";
    figura(L); figura(M);
    danos = danos.filter(function (d) { return d.t > 0; });
    danos.forEach(function (d) { d.t -= ultDt; d.y -= 54 * ultDt; ctx.globalAlpha = Math.max(0, Math.min(1, d.t * 1.6)); ctx.fillStyle = "#ff5147"; ctx.font = "700 22px 'Space Mono',monospace"; ctx.fillText(d.txt, d.x, d.y); ctx.globalAlpha = 1; });
    ctx.restore();
  }
  var ult = 0, ultDt = 0.016;
  function tela() { // aviso de início desenhado por cima do beco
    if (estado !== "pronto" && estado !== "intro") return;
    ctx.fillStyle = "rgba(5,5,5,.55)"; ctx.fillRect(0, H / 2 - 60, W, 104);
    ctx.fillStyle = "#F4D49A"; ctx.textAlign = "center"; ctx.font = "700 34px 'Space Mono',monospace";
    ctx.fillText(estado === "pronto" ? "TOQUE PRA BRIGAR" : "PREPARAR...", W / 2, H / 2 - 6);
    ctx.font = "700 16px 'Space Mono',monospace"; ctx.fillStyle = "#D99E62";
    ctx.fillText(estado === "pronto" ? "Teclado: A/D anda · J soco · K chute · S defende" : "Defenda com S (ou DEFESA) quando ele armar o golpe", W / 2, H / 2 + 26);
    ctx.textAlign = "left";
  }
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; ultDt = dt; passo(dt); desenha(); tela(); requestAnimationFrame(loop); }
  function digitando(e) { var t = e.target; return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); }
  document.addEventListener("keydown", function (e) {
    if (digitando(e)) return;
    if (estado === "pronto" && ["j", "J", "k", "K", " ", "Enter"].indexOf(e.key) >= 0) { e.preventDefault(); return comeca(); }
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esq = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.dir = true;
    if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") teclas.def = true;
    if ((e.key === "j" || e.key === "J") && estado === "lutando") ataca(L, "soco");
    if ((e.key === "k" || e.key === "K") && estado === "lutando") ataca(L, "chute");
    if ((estado === "lutando" || estado === "intro") && ["ArrowLeft", "ArrowRight", "ArrowDown", " "].indexOf(e.key) >= 0) e.preventDefault();
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esq = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.dir = false;
    if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") teclas.def = false;
  });
  function toque(id, fn) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); if (estado === "pronto") return comeca(); fn(true); }); ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { b.addEventListener(ev, function () { fn(false); }); }); }
  toque("bg-esq", function (v) { teclas.esq = v; }); toque("bg-dir", function (v) { teclas.dir = v; }); toque("bg-def", function (v) { teclas.def = v; });
  toque("bg-soco", function (v) { if (v && estado === "lutando") ataca(L, "soco"); }); toque("bg-chute", function (v) { if (v && estado === "lutando") ataca(L, "chute"); });
  cv.addEventListener("pointerdown", function () { if (estado === "pronto") comeca(); });
  var bd = document.getElementById("bg-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("bg-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  pronto(); requestAnimationFrame(loop);
})();
