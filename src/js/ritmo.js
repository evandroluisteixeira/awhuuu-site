// Ritmo da Matilha (14/12/2026, Muse) — jogo de ritmo/ação: as notas descem no
// compasso da trilha da casa (112 BPM) e o jogador toca junto. Combo multiplica,
// precisão paga palhetas. Teclas D F J K ou toque nas pistas.
(function () {
  'use strict';
  var BPM = 112, BEAT = 60 / BPM, TRAVEL = 1.5;
  var audio = new Audio('/audio/ritmo-trilha.mp3');
  audio.preload = 'auto';
  // ---- a partitura: determinística, cresce em densidade ----
  function rng(seed) { return function () { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }; }
  var rand = rng(666);
  var notas = [];
  for (var b = 8; b < 116; b++) {
    var bar = Math.floor(b / 4);
    var forte = b % 2 === 0;
    var dens = bar < 10 ? (forte ? 0.85 : 0.25) : bar < 20 ? (forte ? 0.95 : 0.5) : (forte ? 1 : 0.65);
    if (rand() < dens) notas.push({ t: b * BEAT, lane: Math.floor(rand() * 4), hit: 0 });
    if (bar >= 14 && b % 2 === 0 && rand() < 0.4) notas.push({ t: b * BEAT + BEAT / 2, lane: Math.floor(rand() * 4), hit: 0 });
    if (bar >= 24 && rand() < 0.22) { var l = Math.floor(rand() * 4); notas.push({ t: b * BEAT, lane: l, hit: 0 }); notas.push({ t: b * BEAT, lane: (l + 2) % 4, hit: 0 }); }
  }
  notas.sort(function (a, b2) { return a.t - b2.t; });

  var palco = document.getElementById('rt-palco');
  if (!palco) return;
  var lanesEl = palco.querySelectorAll('.rt-lane');
  var notasEl = document.getElementById('rt-notas');
  var hud = { pts: document.getElementById('rt-pts'), combo: document.getElementById('rt-combo'), juiz: document.getElementById('rt-juiz') };
  var E = { on: false, pts: 0, combo: 0, maxCombo: 0, perf: 0, bom: 0, erro: 0, pago: false };

  function desenha() {
    var now = audio.currentTime;
    var h = '';
    for (var i = 0; i < notas.length; i++) {
      var nt = notas[i];
      if (nt.hit) continue;
      var dt = nt.t - now;
      if (dt < -0.25) { nt.hit = -1; E.erro++; E.combo = 0; continue; }
      if (dt > TRAVEL) continue;
      var y = (1 - dt / TRAVEL) * 100;
      h += '<span class="rt-nota l' + nt.lane + '" style="bottom:' + y.toFixed(1) + '%"></span>';
    }
    notasEl.innerHTML = h;
    hud.pts.textContent = E.pts;
    hud.combo.textContent = E.combo > 2 ? 'combo ×' + Math.min(4, 1 + Math.floor(E.combo / 10)) + ' · ' + E.combo : '';
    if (E.on && !audio.paused && audio.ended) fim();
    if (E.on) requestAnimationFrame(desenha);
  }
  function juiz(txt, cls) { hud.juiz.textContent = txt; hud.juiz.className = 'rt-juiz ' + cls; }
  function aperta(lane) {
    if (!E.on || audio.paused) return;
    lanesEl[lane].classList.add('ativa'); setTimeout(function () { lanesEl[lane].classList.remove('ativa'); }, 110);
    var now = audio.currentTime, melhor = null, mdt = 9;
    for (var i = 0; i < notas.length; i++) {
      var nt = notas[i]; if (nt.hit || nt.lane !== lane) continue;
      var dt = Math.abs(nt.t - now); if (dt < mdt) { mdt = dt; melhor = nt; }
    }
    if (!melhor || mdt > 0.18) { juiz('…', 'fora'); return; }
    melhor.hit = 1; E.combo++; E.maxCombo = Math.max(E.maxCombo, E.combo);
    var mult = Math.min(4, 1 + Math.floor(E.combo / 10));
    if (mdt <= 0.09) { E.perf++; E.pts += 300 * mult; juiz('PERFEITO!', 'perf'); }
    else { E.bom++; E.pts += 100 * mult; juiz('bom', 'bom'); }
  }
  function fim() {
    E.on = false;
    var total = notas.length, acertos = E.perf + E.bom;
    var prec = total ? Math.round(100 * acertos / total) : 0;
    var msg = prec >= 90 ? 'A matilha uivou em uníssono. Você É o ritmo.' : prec >= 70 ? 'A banda te quer no palco.' : prec >= 50 ? 'Dá pra tocar na garagem, por enquanto.' : 'O Morto-Vivo fingiu que não ouviu.';
    var pagou = '';
    if (prec >= 60 && !E.pago && window.Palhetas) { E.pago = true; window.Palhetas.ganha('ritmo-partida', {}); pagou = ' Precisão acima de 60%: palhetas na carteira.'; }
    document.getElementById('rt-fim').innerHTML = '<h3>Fim da faixa</h3><p>' + E.pts + ' pontos · precisão de ' + prec + '% · combo máximo ' + E.maxCombo + '.</p><p>' + msg + pagou + '</p><button type="button" class="rt-btn" id="rt-denovo">Tocar de novo</button>';
    document.getElementById('rt-fim').hidden = false;
    document.getElementById('rt-denovo').onclick = comeca;
  }
  function comeca() {
    notas.forEach(function (n) { n.hit = 0; });
    E = { on: true, pts: 0, combo: 0, maxCombo: 0, perf: 0, bom: 0, erro: 0, pago: E.pago };
    document.getElementById('rt-fim').hidden = true;
    document.getElementById('rt-comeca').hidden = true;
    audio.currentTime = 0; audio.play().catch(function () {});
    requestAnimationFrame(desenha);
  }
  document.getElementById('rt-vai').onclick = comeca;
  var TECLAS = { d: 0, f: 1, j: 2, k: 3 };
  document.addEventListener('keydown', function (ev) { var l = TECLAS[(ev.key || '').toLowerCase()]; if (l !== undefined) aperta(l); });
  lanesEl.forEach(function (el, i) { el.addEventListener('pointerdown', function (ev) { ev.preventDefault(); aperta(i); }); });
  audio.addEventListener('ended', function () { if (E.on) fim(); });
})();
