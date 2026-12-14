// Briga da Matilha — luta clássica da casa (Evandro, 14/12/2026): o Lobo encara o Morto-Vivo
// no beco atrás do bar. Soco, chute e defesa; vence por nocaute ou por pontos no fim do tempo.
// Vitória paga palhetas pela ação "briga-vitoria". Controles: A/D ou ←/→ andar, J soco, K chute, S/↓ defesa.
(function () {
  "use strict";
  var cv = document.getElementById("bg-tela"); if (!cv) return;
  var ctx = cv.getContext("2d");
  var W = 720, H = 400, CHAO = 330;
  var elMsg = document.getElementById("bg-msg"), elFim = document.getElementById("bg-fim"), elFimTxt = document.getElementById("bg-fim-txt"),
      elTempo = document.getElementById("bg-tempo");
  function lutador(x, nome, cores, cpu) { return { x: x, hp: 100, st: "idle", t: 0, dir: cpu ? -1 : 1, nome: nome, cores: cores, cpu: cpu, atkT: 0, jaBateu: false }; }
  var L, M, tempo, estado, teclas = {}, iaT = 0;
  var CORES_LOBO = { corpo: "#151312", pele: "#0A0A0A", detalhe: "#D5060C" };
  var CORES_MORTO = { corpo: "#23291f", pele: "#b9c4a5", detalhe: "#5d6b4c" };
  function comeca() {
    L = lutador(180, "LOBO", CORES_LOBO, false); M = lutador(520, "MORTO-VIVO", CORES_MORTO, true);
    tempo = 60; estado = "intro"; iaT = 0; elFim.style.display = "none";
    elMsg.textContent = "Preparar...";
    setTimeout(function () { if (estado === "intro") { estado = "lutando"; elMsg.textContent = "LUTEM! A/D anda, J soco, K chute, S defende."; } }, 900);
  }
  function golpe(at, df, tipo) {
    var alcance = tipo === "soco" ? 74 : 88, dano = tipo === "soco" ? 6 : 10;
    if (Math.abs(at.x - df.x) <= alcance && !at.jaBateu) {
      at.jaBateu = true;
      if (df.st === "defesa") { df.hp -= 1; df.x += at.dir * 6; tocar(160, 0.05); }
      else { df.hp -= dano; df.st = "dano"; df.t = 0.28; df.x += at.dir * 12; tocar(tipo === "soco" ? 220 : 150, 0.08); }
      if (df.hp <= 0) { df.hp = 0; df.st = "ko"; fim(at === L); }
    }
  }
  function tocar(fr, dur) { try { var a = tocar.ctx || (tocar.ctx = new (window.AudioContext || window.webkitAudioContext)()); var o = a.createOscillator(), g = a.createGain(); o.type = "square"; o.frequency.value = fr; g.gain.setValueAtTime(0.06, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + dur); } catch (e) {} }
  function ataca(f, tipo) { if (f.st === "idle" || f.st === "anda") { f.st = tipo; f.t = tipo === "soco" ? 0.32 : 0.46; f.jaBateu = false; } }
  function passo(dt) {
    [L, M].forEach(function (f) {
      if (f.t > 0) { f.t -= dt; if (f.t <= 0 && (f.st === "soco" || f.st === "chute" || f.st === "dano")) f.st = "idle"; }
      if ((f.st === "soco" || f.st === "chute") && !f.jaBateu && f.t < (f.st === "soco" ? 0.2 : 0.28)) golpe(f, f === L ? M : L, f.st);
    });
    if (estado !== "lutando") return;
    tempo -= dt; if (tempo <= 0) { tempo = 0; return fim(L.hp >= M.hp); }
    elTempo.textContent = Math.ceil(tempo);
    // jogador
    if (L.st === "idle" || L.st === "anda" || L.st === "defesa") {
      L.st = teclas.def ? "defesa" : (teclas.esq || teclas.dir ? "anda" : "idle");
      if (teclas.esq) L.x -= 190 * dt; if (teclas.dir) L.x += 190 * dt;
    }
    // IA do Morto-Vivo
    iaT -= dt;
    if (iaT <= 0) { iaT = 0.22 + Math.random() * 0.2;
      if (M.st === "idle" || M.st === "anda" || M.st === "defesa") {
        var dist = L.x - M.x, perto = Math.abs(dist) < 78;
        if ((L.st === "soco" || L.st === "chute") && perto && Math.random() < 0.45) M.st = "defesa";
        else if (perto) { M.st = "idle"; ataca(M, Math.random() < 0.6 ? "soco" : "chute"); }
        else M.st = "anda";
      } }
    if (M.st === "anda") M.x += (L.x > M.x ? 128 : -128) * dt;
    if (M.st === "defesa" && iaT < 0.05) M.st = "idle";
    L.x = Math.max(40, Math.min(W - 90, L.x)); M.x = Math.max(40, Math.min(W - 90, M.x));
    if (Math.abs(L.x - M.x) < 44) { var meio = (L.x + M.x) / 2; L.x = meio - 22; M.x = meio + 22; }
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
    var x = f.x, y = CHAO, c = f.cores, balanco = Math.sin(performance.now() / 280 + (f.cpu ? 2 : 0)) * 2;
    ctx.save(); ctx.translate(x, y); if (f.dir < 0) { ctx.scale(-1, 1); ctx.translate(-44, 0); }
    if (f.st === "ko") { ctx.rotate(-Math.PI / 2.2); ctx.translate(-46, 10); }
    ctx.fillStyle = c.corpo; ctx.fillRect(12, -78 + balanco, 22, 46);                    // tronco
    ctx.fillRect(13, -32, 8, 32); ctx.fillRect(27, -32, 8, 32);                          // pernas
    if (f.st === "chute") { ctx.fillRect(30, -34, 30, 8); }                             // perna do chute
    ctx.fillStyle = c.pele; ctx.fillRect(10, -104 + balanco, 26, 26);                   // cabeça
    if (!f.cpu) { ctx.beginPath(); ctx.moveTo(12, -102 + balanco); ctx.lineTo(15, -114 + balanco); ctx.lineTo(20, -103 + balanco); ctx.moveTo(27, -103 + balanco); ctx.lineTo(32, -114 + balanco); ctx.lineTo(35, -102 + balanco); ctx.fill(); } // orelhas do Lobo
    ctx.fillStyle = c.detalhe; ctx.fillRect(30, -92 + balanco, 9, 4);                   // focinho/boca
    ctx.fillStyle = "#F4D49A"; ctx.fillRect(26, -97 + balanco, 4, 4);                   // olho
    ctx.fillStyle = c.corpo;
    if (f.st === "soco") ctx.fillRect(32, -74 + balanco, 30, 8);                        // braço do soco
    else if (f.st === "defesa") ctx.fillRect(30, -84 + balanco, 8, 26);                 // guarda
    else ctx.fillRect(31, -72 + balanco, 8, 22);
    if (f.st === "dano") { ctx.fillStyle = "rgba(213,6,12,.35)"; ctx.fillRect(6, -108, 36, 112); }
    ctx.restore();
    // barra de vida
    ctx.fillStyle = "#0A0A0A"; ctx.fillRect(f.cpu ? W - 250 : 30, 18, 220, 14);
    ctx.fillStyle = f.hp > 30 ? "#7da05c" : "#D5060C"; ctx.fillRect(f.cpu ? W - 248 : 32, 20, 216 * Math.max(0, f.hp) / 100, 10);
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 12px 'Space Mono',monospace"; ctx.fillText(f.nome, f.cpu ? W - 250 : 30, 48);
  }
  function desenha() {
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#14100c"); g.addColorStop(1, "#33200f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#F4D49A"; ctx.beginPath(); ctx.arc(660, 46, 22, 0, 7); ctx.fill(); // lua
    ctx.fillStyle = "#0d0a06"; ctx.fillRect(0, CHAO, W, H - CHAO);
    ctx.fillStyle = "#D99E62"; ctx.fillRect(0, CHAO, W, 3);
    ctx.fillStyle = "#1e1509"; ctx.fillRect(60, CHAO - 92, 120, 92); ctx.fillRect(520, CHAO - 92, 150, 92); // caixotes/prédio
    ctx.fillStyle = "#F4D49A"; ctx.font = "700 13px 'Space Mono',monospace"; ctx.fillText("BECO DO BAR · BRIGA DA MATILHA", 250, 30);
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
