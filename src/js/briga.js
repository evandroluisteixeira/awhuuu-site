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
  var L, M, tempo, estado, teclas = {}, iaT = 0;
  var CORES_LOBO = { corpo: "#151312", pele: "#0A0A0A", detalhe: "#D5060C" };
  var CORES_MORTO = { corpo: "#23291f", pele: "#b9c4a5", detalhe: "#5d6b4c" };
  function comeca() {
    L = lutador(240, "LOBO", CORES_LOBO, false); M = lutador(690, "MORTO-VIVO", CORES_MORTO, true);
    tempo = 60; estado = "intro"; iaT = 0; elFim.style.display = "none";
    elMsg.textContent = "Preparar...";
    setTimeout(function () { if (estado === "intro") { estado = "lutando"; elMsg.textContent = "LUTEM! A/D anda, J soco, K chute, S defende."; } }, 900);
  }
  function tocar(fr, dur) { try { var a = tocar.ctx || (tocar.ctx = new (window.AudioContext || window.webkitAudioContext)()); var o = a.createOscillator(), g = a.createGain(); o.type = "square"; o.frequency.value = fr; g.gain.setValueAtTime(0.06, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + dur); } catch (e) {} }
  function golpe(at, df, tipo) {
    var alcance = tipo === "soco" ? 104 : 124, dano = tipo === "soco" ? 6 : 10;
    if (Math.abs(at.x - df.x) <= alcance && !at.jaBateu) {
      at.jaBateu = true;
      if (df.st === "defesa") { df.hp -= 1; df.x += at.dir * 8; tocar(160, 0.05); }
      else { df.hp -= dano; df.st = "dano"; df.t = 0.28; df.x += at.dir * 16; tocar(tipo === "soco" ? 220 : 150, 0.08); }
      if (df.hp <= 0) { df.hp = 0; df.st = "ko"; fim(at === L); }
    }
  }
  function ataca(f, tipo) { if (f.st === "idle" || f.st === "anda") { f.st = tipo; f.t = tipo === "soco" ? 0.32 : 0.46; f.jaBateu = false; } }
  function passo(dt) {
    [L, M].forEach(function (f) {
      if (f.t > 0) { f.t -= dt; if (f.t <= 0 && (f.st === "soco" || f.st === "chute" || f.st === "dano")) f.st = "idle"; }
      if ((f.st === "soco" || f.st === "chute") && !f.jaBateu && f.t < (f.st === "soco" ? 0.2 : 0.28)) golpe(f, f === L ? M : L, f.st);
    });
    if (estado !== "lutando") return;
    tempo -= dt; if (tempo <= 0) { tempo = 0; return fim(L.hp >= M.hp); }
    elTempo.textContent = Math.ceil(tempo);
    if (L.st === "idle" || L.st === "anda" || L.st === "defesa") {
      L.st = teclas.def ? "defesa" : (teclas.esq || teclas.dir ? "anda" : "idle");
      if (teclas.esq) L.x -= 252 * dt; if (teclas.dir) L.x += 252 * dt;
    }
    iaT -= dt;
    if (iaT <= 0) { iaT = 0.22 + Math.random() * 0.2;
      if (M.st === "idle" || M.st === "anda" || M.st === "defesa") {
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
    if (venceu && window.Palhetas) Palhetas.ganha("briga-vitoria", {});
    elFimTxt.innerHTML = venceu
      ? "O <b>Lobo venceu</b>! O Morto-Vivo voltou pra tumba descansar — e as palhetas da vitória caíram na sua carteira."
      : "O <b>Morto-Vivo levou essa</b>. Ele já morreu uma vez; perder uma briga não é nada pra ele. O Lobo pede revanche.";
    elFim.style.display = "block"; elMsg.textContent = "Fim da luta.";
  }
  function figura(f) {
    var S = 1.5, x = f.x, y = CHAO, c = f.cores, balanco = Math.sin(performance.now() / 280 + (f.cpu ? 2 : 0)) * 2;
    ctx.save(); ctx.translate(x, y); ctx.scale(S, S); if (f.dir < 0) { ctx.scale(-1, 1); ctx.translate(-44, 0); }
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
    if (f.st === "dano") { ctx.fillStyle = "rgba(213,6,12,.35)"; ctx.fillRect(6, -108, 36, 112); }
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
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#120d09"); g.addColorStop(1, "#38220f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(880, 58, 28, 0, 7); ctx.fill(); // lua
    // fachada do bar
    ctx.fillStyle = "#1c1108"; ctx.fillRect(90, 120, 400, CHAO - 120);
    ctx.fillStyle = "#0d0803"; ctx.fillRect(120, 210, 90, 130); ctx.fillRect(250, 210, 90, 130); ctx.fillRect(370, 210, 80, CHAO - 210);
    ctx.fillStyle = "rgba(232,163,79,.75)"; ctx.fillRect(126, 216, 78, 118); ctx.fillRect(256, 216, 78, 118);
    var pisca = (Math.sin(performance.now() / 900) > -0.85);
    ctx.fillStyle = pisca ? "#ff2a2a" : "#571114"; ctx.font = "700 44px 'Space Mono',monospace"; ctx.fillText("BAR", 205, 180);
    ctx.fillStyle = "#D99E62"; ctx.font = "700 14px 'Space Mono',monospace"; ctx.fillText("· ABERTO A NOITE TODA ·", 150, 204);
    // prédio da frente (lado do Morto)
    ctx.fillStyle = "#160f08"; ctx.fillRect(600, 150, 300, CHAO - 150);
    ctx.fillStyle = "rgba(232,163,79,.35)"; ctx.fillRect(640, 200, 50, 60); ctx.fillRect(730, 200, 50, 60); ctx.fillRect(640, 300, 50, 60);
    // cordão de luzes
    ctx.strokeStyle = "rgba(244,212,154,.35)"; ctx.beginPath(); ctx.moveTo(40, 96); ctx.quadraticCurveTo(480, 150, 920, 96); ctx.stroke();
    ctx.fillStyle = "#F4D49A"; for (var i = 0; i <= 10; i++) { var lx = 40 + i * 88, ly = 96 + Math.sin(i / 10 * Math.PI) * 26; ctx.beginPath(); ctx.arc(lx, ly + 6, 4, 0, 7); ctx.fill(); }
    moto(120, CHAO - 4);
    // latas e caixotes
    ctx.fillStyle = "#241708"; ctx.fillRect(520, CHAO - 44, 34, 44); ctx.fillRect(830, CHAO - 36, 44, 36); ctx.fillRect(790, CHAO - 62, 36, 26);
    // chão do beco
    ctx.fillStyle = "#0d0a06"; ctx.fillRect(0, CHAO, W, H - CHAO);
    ctx.fillStyle = "#D99E62"; ctx.fillRect(0, CHAO, W, 3);
    ctx.fillStyle = "rgba(244,212,154,.14)"; for (i = 0; i < 12; i++) ctx.fillRect(30 + i * 80, CHAO + 26 + (i % 3) * 22, 46, 6);
    // plateia na sombra
    ctx.fillStyle = "rgba(0,0,0,.8)"; for (i = 0; i < 9; i++) { var px = 30 + i * 108; ctx.beginPath(); ctx.arc(px, H - 26, 13, 0, 7); ctx.fill(); ctx.fillRect(px - 15, H - 14, 30, 16); }
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 15px 'Space Mono',monospace"; ctx.fillText("BECO DO BAR · BRIGA DA MATILHA", 330, 34);
    figura(L); figura(M);
  }
  var ult = 0;
  function loop(ts) { var dt = Math.min(0.033, (ts - ult) / 1000 || 0.016); ult = ts; passo(dt); desenha(); requestAnimationFrame(loop); }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esq = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.dir = true;
    if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") teclas.def = true;
    if ((e.key === "j" || e.key === "J") && estado === "lutando") ataca(L, "soco");
    if ((e.key === "k" || e.key === "K") && estado === "lutando") ataca(L, "chute");
    if (["ArrowLeft", "ArrowRight", "ArrowDown", " "].indexOf(e.key) >= 0) e.preventDefault();
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esq = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.dir = false;
    if (e.key === "s" || e.key === "S" || e.key === "ArrowDown") teclas.def = false;
  });
  function toque(id, fn) { var b = document.getElementById(id); if (!b) return; b.addEventListener("pointerdown", function (e) { e.preventDefault(); fn(true); }); ["pointerup", "pointerleave"].forEach(function (ev) { b.addEventListener(ev, function () { fn(false); }); }); }
  toque("bg-esq", function (v) { teclas.esq = v; }); toque("bg-dir", function (v) { teclas.dir = v; }); toque("bg-def", function (v) { teclas.def = v; });
  toque("bg-soco", function (v) { if (v && estado === "lutando") ataca(L, "soco"); }); toque("bg-chute", function (v) { if (v && estado === "lutando") ataca(L, "chute"); });
  var bd = document.getElementById("bg-de-novo"); if (bd) bd.onclick = comeca;
  var br = document.getElementById("bg-roleta"); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
  comeca(); requestAnimationFrame(loop);
})();
