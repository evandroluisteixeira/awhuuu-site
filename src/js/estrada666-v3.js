// Estrada 666 v3, pacote de jogabilidade (Claude, 14/12/2026), a partir do retorno do Evandro (muse/entregas/2026-12-13-feedback-jogos-evandro.md
// e ideias-repensar): a estrada vem em padrões com respiro (trilha de discos, slalom, carro, caminhão, prêmio), começa mais devagar,
// eventos a cada ~500 m (chuva de discos, comboio), FEITIÇO (velocidade em dobro e indestrutível por 6 s), trombar carros
// (+2 discos e um tranco; caminhão só cai com Feitiço ou Uivo), sequência de discos, pista mais perto, e a tela de batida
// com passagem e continuar (spec do Muse, game-over-passagem-login): carona da matilha (e-mail do Bilhete) ou 15 palhetas, 1 por corrida.
// Estrada 666 v3 (Claude, 13/12/2026): a v2 + ranking da semana no Supabase (jogo "estrada-666",
// edição = semana; a melhor corrida de cada pessoa), recorde da matilha em cima da tela e apelido opcional. Usa jogo-kit.js.
// Estrada 666 v2 (Claude, 13/12/2026): trechos da Cena com cenário próprio, curvas, poder Uivo,
// moto e lobo redesenhados, ronco de motor (opcional), fim animado e vídeo de 6 s para compartilhar.
// Canvas puro, sem bibliotecas. Mesma conta de pontos da v1 (metros + discos x 10): o recorde continua valendo.
(function () {
  var cv = document.getElementById('e6'); if (!cv) return;
  var TELA = cv.getContext('2d'), g = TELA;
  var W = 540, H = 960, HZ = H * 0.36, CX = W / 2, CAM = 9, FAR = 120, LANE = 150, OBJ = 1.12; // 14/12: câmera mais perto e pista maior
  cv.width = W; cv.height = H;
  var COR = { noite: '#0A0A0A', osso: '#F4D49A', sepia: '#D99E62', sangue: '#D5060C' };
  var PREVIA = !!window.E6_PREVIA;
  var K = PREVIA ? 'awhuuu-previa-e6-' : 'awhuuu-e6-';
  var CFG = window.E6_CFG || {};
  var META_UIVO = +CFG.uivo_meta || 10; // discos para encher o Uivo
  var POUCO_MOV = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  // ---------- som ----------
  var AC = null, mudo = ls('awhuuu-e6-mudo') === '1', trilha = null, motor = null;
  function ac() { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; }
  function bip(f, t, tipo, vol) {
    if (mudo) return;
    try {
      ac(); var o = AC.createOscillator(), v = AC.createGain();
      o.type = tipo || 'square'; o.frequency.setValueAtTime(f, AC.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(40, f * (tipo === 'sawtooth' ? 0.3 : 1.6)), AC.currentTime + t);
      v.gain.setValueAtTime(vol || 0.08, AC.currentTime); v.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + t);
      o.connect(v); v.connect(AC.destination); o.start(); o.stop(AC.currentTime + t);
    } catch (e) {}
  }
  // uivo sintetizado: sobe, segura com vibrato e cai
  function somUivo() {
    if (mudo) return;
    try {
      ac(); var t = AC.currentTime, o = AC.createOscillator(), v = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(240, t); o.frequency.linearRampToValueAtTime(560, t + 0.35);
      o.frequency.linearRampToValueAtTime(520, t + 1.0); o.frequency.linearRampToValueAtTime(290, t + 1.55);
      lfo.frequency.value = 6; lg.gain.value = 14; lfo.connect(lg); lg.connect(o.frequency);
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.13, t + 0.15);
      v.gain.setValueAtTime(0.13, t + 1.05); v.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(v); v.connect(AC.destination); o.start(t); lfo.start(t); o.stop(t + 1.65); lfo.stop(t + 1.65);
    } catch (e) {}
  }
  // ronco do motor: só se jogos.json → estrada.motor for true (som novo, passa pelo Evandro)
  function motorLiga() {
    if (mudo || !CFG.motor || motor) return;
    try {
      ac(); var o = AC.createOscillator(), o2 = AC.createOscillator(), f = AC.createBiquadFilter(), v = AC.createGain();
      o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = 45; o2.frequency.value = 22.5;
      f.type = 'lowpass'; f.frequency.value = 360; v.gain.value = 0.0001;
      v.gain.setTargetAtTime(0.04, AC.currentTime, 0.2);
      o.connect(f); o2.connect(f); f.connect(v); v.connect(AC.destination); o.start(); o2.start();
      motor = { o: o, o2: o2, v: v };
    } catch (e) {}
  }
  function motorDesliga() {
    if (!motor) return; var m = motor; motor = null;
    try { m.v.gain.setTargetAtTime(0.0001, AC.currentTime, 0.12); setTimeout(function () { try { m.o.stop(); m.o2.stop(); } catch (e) {} }, 600); } catch (e) {}
  }
  function motorRonco() {
    if (!motor) return;
    var f = 36 + est.vel * 0.85 + (est.uivoT > 0 ? 18 : 0) + Math.sin(est.t * 9) * 1.5;
    try { motor.o.frequency.setTargetAtTime(f, AC.currentTime, 0.08); motor.o2.frequency.setTargetAtTime(f / 2, AC.currentTime, 0.08); } catch (e) {}
  }
  // Arte e som do carro, do caminhão e do Feitiço são do Muse (muse/pedidos/2026-12-14-estrada-pacote-arte-som.md).
  // window.E6_ARTE = { carro, caminhao, feitico } (PNG de trás, fundo transparente) e window.E6_SONS = { feitico, trombada, esmaga, sequencia }.
  // Enquanto não chegam, ficam formas simples e os bipes que o jogo já usa, só para a prévia poder ser testada.
  var ARTE = {}, SONS_E = {};
  (function () {
    var a = window.E6_ARTE || {}, so = window.E6_SONS || {};
    Object.keys(a).forEach(function (k) { var im = new Image(); im.src = a[k]; ARTE[k] = im; });
    Object.keys(so).forEach(function (k) { try { var au = new Audio(so[k]); au.preload = 'auto'; SONS_E[k] = au; } catch (e) {} });
  })();
  function somE(k, f, t, tipo, vol) {
    if (mudo) return;
    var a = SONS_E[k];
    if (a) { try { var c = a.cloneNode(); c.volume = 0.8; var pr = c.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} return; }
    bip(f, t, tipo, vol);
  }
  function vibra(p) { if (navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} }
  if (window.E6_TRILHA) { trilha = new Audio(window.E6_TRILHA); trilha.loop = true; trilha.volume = 0.5; }

  // ---------- trechos da Cena ----------
  // m = metro em que o trecho começa. Cada um tem céu, chão, horizonte e beira de estrada próprios.
  var TRECHOS = [
    { m: 0, nome: 'RODOVIA 666', ceu: ['#050505', '#2a0a06'], lua: '#c2280f', chao: ['#2b1608', '#24120a'], horiz: 'mesas', borda: 'poste' },
    { m: 400, nome: 'PONTE HERCÍLIO LUZ', ceu: ['#03050d', '#1a1030'], lua: '#e6cf9e', chao: ['#0f1624', '#0b111c'], horiz: 'ponte', borda: 'grade' },
    { m: 1000, nome: 'CÉLULA SHOWCASE', ceu: ['#06030a', '#2c0619'], lua: '#c2280f', chao: ['#1c0d16', '#150a11'], horiz: 'cidade', borda: 'neon' },
    { m: 1800, nome: 'BEIRA-MAR DE SÃO JOSÉ', ceu: ['#02060f', '#0f1e33'], lua: '#f0dcb0', chao: ['#111a22', '#0d151b'], horiz: 'mar', borda: 'palmeira' },
    { m: 2800, nome: 'LA MADRE · GUARDA DO EMBAÚ', ceu: ['#04060a', '#221b10'], lua: '#e8c890', chao: ['#211c11', '#1a160d'], horiz: 'morros', borda: 'restinga' },
    { m: 4200, nome: 'PEDRAS DE ITAGUAÇU', ceu: ['#020308', '#16102a'], lua: '#d5060c', chao: ['#14141c', '#0f0f16'], horiz: 'pedras', borda: 'pedra' }
  ];
  function hx(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(a, b, t) { var A = hx(a), B = hx(b); return 'rgb(' + A.map(function (v, i) { return Math.round(v + (B[i] - v) * t); }).join(',') + ')'; }
  function cor(campo, i) { return mix(TRECHOS[est.trAnt][campo][i === undefined ? 0 : i] || TRECHOS[est.trAnt][campo], TRECHOS[est.tr][campo][i === undefined ? 0 : i] || TRECHOS[est.tr][campo], est.fade); }

  // ---------- estado ----------
  var est, recorde = +ls(K + 'recorde') || 0;
  function novo() {
    est = {
      modo: 'inicio', t: 0, vel: 30, dist: 0, discos: 0, vidas: 3, lane: 0, x: 0, objs: [], prox: 2, inv: 0, tremor: 0,
      faiscas: [], fumaca: [], tr: 0, trAnt: 0, fade: 1, placa: 0,
      curva: 0, curvaAlvo: 0, proxCurva: 120, ceuX: 0,
      uivo: 0, uivoT: 0, onda: 0, uivos: 0, flash: 0, tf: 0, final: null, uivouFim: false,
      feitico: 0, feiticos: 0, proxFeitico: 28, tranco: 0, trombadas: 0, seq: 0, textos: [],
      evento: null, eventoT: 0, proxEvento: 300, aviso: null, ultPadrao: '', continuou: false, bt: 0
    };
  }
  novo();

  function proj(d) { var s = CAM / (CAM + Math.max(d, -CAM + 0.5)); return { s: s, y: HZ + (H - HZ) * s }; }
  // deslocamento lateral da curva: zero perto da câmera, máximo no horizonte
  function off(s) { return est.curva * 300 * (1 - s) * (1 - s); }

  var TIPOS = [
    { n: 'disco', p: 0.46, bom: true }, { n: 'lua', p: 0.03, bom: true }, { n: 'palheta', p: 0.06, bom: true },
    { n: 'lapide', p: 0.17 }, { n: 'barreira', p: 0.15 }, { n: 'barril', p: 0.13 }
  ];
  var BONS = { disco: 1, lua: 1, palheta: 1, feitico: 1 };
  var VEICULO = { carro: 0.3, caminhao: 0.2 }; // quanto eles andam (fração da velocidade do lobo): chegam mais devagar
  function sorteia() { var r = Math.random(), a = 0; for (var i = 0; i < TIPOS.length; i++) { a += TIPOS[i].p; if (r < a) return TIPOS[i]; } return TIPOS[0]; }
  function obst() { var r = Math.random(); return r < 0.4 ? 'lapide' : r < 0.72 ? 'barreira' : 'barril'; }
  // pistas com veículo ainda longe ficam por último, para nada nascer em cima dele
  function ocupadas() { var o = {}; est.objs.forEach(function (x) { if (x.mov && x.voa == null && x.d > 25) o[x.lane] = 1; }); return o; }
  function lanes() {
    var oc = ocupadas();
    return [-1, 0, 1].sort(function () { return Math.random() - 0.5; }).sort(function (a, b) { return (oc[a] || 0) - (oc[b] || 0); });
  }
  function poe(tipo, lane, extra) {
    var o = { tipo: tipo, bom: !!BONS[tipo], lane: lane, lx: lane, d: FAR + (extra || 0), giro: Math.random() * 6 };
    if (VEICULO[tipo]) { o.mov = VEICULO[tipo]; o.troca = tipo === 'carro' && Math.random() < 0.45 ? 1.2 + Math.random() * 1.8 : 0; }
    est.objs.push(o); return o;
  }
  // ---------- ritmo (14/12): a estrada vem em frases curtas, com respiro entre elas ----------
  // Cada padrão põe objetos além do horizonte e devolve o comprimento dele, para o próximo esperar.
  var PADROES = {
    solto: function () {
      var L = lanes(), n = Math.random() < 0.2 + Math.min(0.3, est.dist / 7000) ? 2 : 1, ant = null;
      for (var i = 0; i < n; i++) { var tp = sorteia(); if (ant && !ant.bom && !tp.bom) tp = TIPOS[0]; ant = poe(tp.n, L[i], 0); }
      return 0;
    },
    // fileira de 6 discos que troca de pista no meio
    trilha: function () {
      var l = lanes()[0], l2 = l === 0 ? (Math.random() < 0.5 ? -1 : 1) : 0, n = 6;
      for (var i = 0; i < n; i++) poe('disco', i < 3 ? l : l2, i * 5);
      return (n - 1) * 5;
    },
    // duas fileiras de obstáculos; a brecha (com disco) muda de lado. O espaço cresce com a velocidade.
    slalom: function () {
      var f1 = lanes()[0], f2 = f1 === 0 ? (Math.random() < 0.5 ? -1 : 1) : 0, gap = Math.max(16, est.vel * 0.6);
      [-1, 0, 1].forEach(function (l) { poe(l === f1 ? 'disco' : obst(), l, 0); });
      [-1, 0, 1].forEach(function (l) { poe(l === f2 ? 'disco' : obst(), l, gap); });
      return gap;
    },
    carro: function () { var L = lanes(); poe('carro', L[0], 0); if (Math.random() < 0.5) poe('disco', L[1], 6); return 10; },
    caminhao: function () { var L = lanes(); poe('caminhao', L[0], 0); poe('disco', L[1], 0); poe('disco', L[1], 6); return 12; },
    // respiro com prêmio: o Feitiço chega assim, sozinho na estrada
    respiro: function () {
      var l = lanes()[0];
      if (est.proxFeitico <= 0 && est.feitico <= 0) { poe('feitico', l, 0); est.proxFeitico = 38 + Math.random() * 22; }
      else poe(est.vidas < 3 && Math.random() < 0.4 ? 'lua' : 'palheta', l, 0);
      return 6;
    }
  };
  function escolhe() {
    if (est.proxFeitico <= 0 && est.feitico <= 0) return 'respiro';
    var m = metros(), oc = ocupadas(), cheio = Object.keys(oc).length > 0, p;
    if (est.evento === 'chuva') p = { trilha: 6, solto: 1 };
    else if (est.evento === 'comboio') p = { carro: cheio ? 2 : 5, caminhao: cheio ? 0 : 2, trilha: 1 };
    else p = { solto: 4, trilha: 2.5, slalom: m > 150 && !cheio ? 2 : 0, carro: m > 60 ? 2 : 0.6, caminhao: m > 250 && !cheio ? 1.3 : 0, respiro: 0.6 };
    var tot = 0, k; for (k in p) tot += p[k];
    var r = Math.random() * tot; for (k in p) { r -= p[k]; if (r < 0) return k; }
    return 'solto';
  }
  function gera() {
    var nome = escolhe();
    // nada de repetir o mesmo padrão em seguida (só os leves podem)
    if (nome === est.ultPadrao && nome !== 'solto' && nome !== 'respiro') nome = 'solto';
    est.ultPadrao = nome;
    var comp = PADROES[nome]();
    var base = Math.max(0.55, 1.45 - est.dist / 6000);
    est.prox = base * (0.75 + Math.random() * 0.5) + comp / Math.max(20, est.vel * (est.feitico > 0 ? 2 : 1));
  }

  // ---------- desenho: utilidades ----------
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill(); }
  function quad(x1, y1, x2, y2, x3, y3, x4, y4, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.lineTo(x4, y4); g.closePath(); g.fill(); }
  function circ(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  // escreve centralizado, diminuindo a letra até caber na largura (corrige o texto que vazava)
  function cabe(txt, x, y, maxW, tam, fonte) {
    var t = tam; g.font = t + 'px ' + fonte;
    while (t > 10 && g.measureText(txt).width > maxW) { t -= 1; g.font = t + 'px ' + fonte; }
    g.fillText(txt, x, y); return t;
  }
  var F_ANTON = 'Anton, Impact, sans-serif', F_MONO = '"Space Mono", monospace', F_STENCIL = '"Saira Stencil One", Impact, sans-serif';

  // ---------- céu e horizonte ----------
  function ceu() {
    var gr = g.createLinearGradient(0, 0, 0, HZ);
    gr.addColorStop(0, cor('ceu', 0)); gr.addColorStop(1, cor('ceu', 1));
    g.fillStyle = gr; g.fillRect(0, 0, W, HZ + 2);
    for (var i = 0; i < 70; i++) {
      var sx = ((i * 97.3 - est.ceuX * 0.05) % W + W) % W, sy = (i * 53.1) % (HZ * 0.8);
      g.fillStyle = 'rgba(244,212,154,' + (0.15 + (i % 5) / 10 + (POUCO_MOV ? 0 : Math.sin(est.t * 2 + i) * 0.08)) + ')'; g.fillRect(sx, sy, 2, 2);
    }
    var mx = CX - est.curva * 90 + Math.sin(est.t * 0.05) * 6, my = HZ * 0.42, mr = 92, lc = cor('lua');
    var gl = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 2.4);
    gl.addColorStop(0, 'rgba(213,6,12,' + (0.4 + est.flash * 0.4) + ')'); gl.addColorStop(1, 'rgba(213,6,12,0)');
    g.fillStyle = gl; g.fillRect(0, 0, W, HZ);
    g.fillStyle = lc; circ(mx, my, mr);
    g.fillStyle = 'rgba(40,10,5,0.25)';
    [[-30, -20, 18], [25, 15, 24], [-10, 35, 12], [40, -35, 10]].forEach(function (c) { circ(mx + c[0], my + c[1], c[2]); });
    if (est.fade < 1) { g.globalAlpha = 1 - est.fade; horizonte(TRECHOS[est.trAnt].horiz); g.globalAlpha = 1; }
    g.globalAlpha = est.fade; horizonte(TRECHOS[est.tr].horiz); g.globalAlpha = 1;
  }
  // número "aleatório" fixo por posição, para os prédios e pedras não piscarem
  function fixo(n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
  function horizonte(tipo) {
    var base = est.dist * 0.02 + est.ceuX, offx = ((base % W) + W) % W;
    for (var k = -1; k < 2; k++) {
      var bx = k * W - offx;
      if (tipo === 'mesas') {
        g.fillStyle = '#140504'; g.beginPath(); g.moveTo(bx, HZ);
        g.lineTo(bx + 40, HZ - 50); g.lineTo(bx + 150, HZ - 50); g.lineTo(bx + 175, HZ - 18); g.lineTo(bx + 260, HZ - 18);
        g.lineTo(bx + 290, HZ - 70); g.lineTo(bx + 380, HZ - 70); g.lineTo(bx + 420, HZ); g.lineTo(bx + W, HZ); g.closePath(); g.fill();
      } else if (tipo === 'ponte') {
        g.fillStyle = '#0a1426'; g.fillRect(bx, HZ - 14, W, 14);
        g.fillStyle = 'rgba(230,207,158,.25)'; for (var r = 0; r < 12; r++) g.fillRect(bx + r * 45 + 8, HZ - 8 + (r % 2) * 3, 22, 1);
        var t1 = bx + 130, t2 = bx + 410, top = HZ - 120, deck = HZ - 30;
        g.strokeStyle = 'rgba(232,212,170,.9)'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(bx, deck); g.lineTo(bx + W, deck); g.stroke();
        g.fillStyle = 'rgba(232,212,170,.95)'; g.fillRect(t1 - 7, top, 14, deck - top + 12); g.fillRect(t2 - 7, top, 14, deck - top + 12);
        g.lineWidth = 2; g.beginPath();
        g.moveTo(bx - 10, deck - 4); g.quadraticCurveTo(bx + 60, deck - 8, t1, top + 4);
        g.moveTo(t1, top + 4); g.quadraticCurveTo(CXm(t1, t2), deck + 40, t2, top + 4);
        g.moveTo(t2, top + 4); g.quadraticCurveTo(bx + W - 60, deck - 8, bx + W + 10, deck - 4); g.stroke();
        g.lineWidth = 1; g.strokeStyle = 'rgba(232,212,170,.45)'; g.beginPath();
        for (var h = t1 + 20; h < t2; h += 20) { var u = (h - t1) / (t2 - t1), cy = (1 - u) * (1 - u) * (top + 4) + 2 * u * (1 - u) * (deck + 40) + u * u * (top + 4); g.moveTo(h, cy); g.lineTo(h, deck); }
        g.stroke();
        g.fillStyle = '#ffd98a'; for (var l = 0; l < 14; l++) circ(bx + l * 40 + 10, deck - 3, 2);
      } else if (tipo === 'cidade') {
        for (var p = 0; p < 9; p++) {
          var pw = 40 + fixo(p + 3) * 30, ph = 40 + fixo(p + 11) * 90, px = bx + p * 60;
          g.fillStyle = '#0d0710'; g.fillRect(px, HZ - ph, pw, ph);
          g.fillStyle = 'rgba(255,200,120,.55)';
          for (var jy = HZ - ph + 8; jy < HZ - 8; jy += 12) for (var jx = px + 6; jx < px + pw - 6; jx += 10) if (fixo(jx * 3 + jy) > 0.62) g.fillRect(jx, jy, 4, 5);
        }
        var pisca = POUCO_MOV ? 1 : (Math.sin(est.t * 7) > -0.7 ? 1 : 0.35);
        g.save(); g.shadowColor = COR.sangue; g.shadowBlur = 18 * pisca;
        g.strokeStyle = 'rgba(213,6,12,' + pisca + ')'; g.lineWidth = 3; g.strokeRect(bx + 300, HZ - 150, 116, 34);
        g.fillStyle = 'rgba(244,212,154,' + pisca + ')'; g.font = '22px ' + F_STENCIL; g.textAlign = 'center'; g.fillText('AO VIVO', bx + 358, HZ - 125);
        g.restore();
      } else if (tipo === 'mar') {
        g.fillStyle = '#081426'; g.fillRect(bx, HZ - 24, W, 24);
        g.fillStyle = '#0c0f18'; g.beginPath(); g.moveTo(bx, HZ - 24); g.quadraticCurveTo(bx + 120, HZ - 60, bx + 240, HZ - 30); g.quadraticCurveTo(bx + 360, HZ - 44, bx + W, HZ - 24); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,210,140,.8)'; for (var c = 0; c < 26; c++) circ(bx + c * 21 + 4, HZ - 26 + fixo(c) * 3, 1.5);
        g.fillStyle = 'rgba(240,220,176,.35)'; for (var rf = 0; rf < 6; rf++) g.fillRect(CX - est.curva * 90 - 30 + rf * 4 - (bx - k * W - bx), HZ - 20 + rf * 3, 60 - rf * 8, 2);
      } else if (tipo === 'morros') {
        g.fillStyle = '#0b130c'; g.beginPath(); g.moveTo(bx, HZ);
        g.quadraticCurveTo(bx + 80, HZ - 110, bx + 170, HZ - 40); g.quadraticCurveTo(bx + 230, HZ - 90, bx + 320, HZ - 30);
        g.quadraticCurveTo(bx + 430, HZ - 120, bx + W, HZ); g.closePath(); g.fill();
        g.fillStyle = '#3a2e1a'; g.beginPath(); g.moveTo(bx, HZ); g.quadraticCurveTo(bx + 140, HZ - 26, bx + 270, HZ - 6); g.quadraticCurveTo(bx + 400, HZ - 22, bx + W, HZ); g.closePath(); g.fill();
        g.fillStyle = 'rgba(232,200,144,.35)'; g.fillRect(bx + 60, HZ - 5, 180, 2);
      } else if (tipo === 'pedras') {
        g.fillStyle = '#0a0f1c'; g.fillRect(bx, HZ - 16, W, 16);
        [[70, 44, 30], [110, 30, 22], [260, 60, 44], [320, 38, 26], [450, 50, 34]].forEach(function (pd, i) {
          g.fillStyle = i % 2 ? '#2a2a30' : '#34343b'; g.beginPath(); g.ellipse(bx + pd[0], HZ - pd[2] * 0.6, pd[1], pd[2], 0, Math.PI, 0); g.fill();
          g.fillStyle = 'rgba(244,212,154,.12)'; g.beginPath(); g.ellipse(bx + pd[0] - pd[1] * 0.3, HZ - pd[2] * 1.1, pd[1] * 0.4, pd[2] * 0.25, -0.3, 0, 7); g.fill();
        });
        g.fillStyle = 'rgba(255,255,255,.18)'; for (var e = 0; e < 8; e++) g.fillRect(bx + e * 70 + 12, HZ - 4, 26, 1);
      }
    }
  }
  function CXm(a, b) { return (a + b) / 2; }

  // ---------- estrada com curva ----------
  function estrada() {
    var passo = 2, fase = (est.dist * 0.3) % (passo * 2);
    g.fillStyle = cor('chao', 1); g.fillRect(0, HZ, W, H - HZ);
    var c0 = cor('chao', 0), c1 = cor('chao', 1);
    for (var d = FAR; d > -CAM + 1; d -= passo) {
      var a = proj(d), b = proj(d - passo), oa = off(a.s), ob = off(b.s);
      var faixa = Math.floor((d + fase) / passo) % 2 === 0;
      g.fillStyle = faixa ? c0 : c1; g.fillRect(0, a.y, W, b.y - a.y + 1);
      var ra = 330 * a.s, rb = 330 * b.s, ba = 360 * a.s, bb = 360 * b.s;
      quad(CX + oa - ba, a.y, CX + oa + ba, a.y, CX + ob + bb, b.y, CX + ob - bb, b.y, faixa ? COR.sangue : COR.osso);
      quad(CX + oa - ra, a.y, CX + oa + ra, a.y, CX + ob + rb, b.y, CX + ob - rb, b.y, faixa ? '#1a1a1a' : '#151515');
      if (faixa) {
        [-0.5, 0.5].forEach(function (l) {
          var xa = CX + oa + l * LANE * a.s, xb = CX + ob + l * LANE * b.s, wa = 6 * a.s, wb = 6 * b.s;
          quad(xa - wa, a.y, xa + wa, a.y, xb + wb, b.y, xb - wb, b.y, 'rgba(244,212,154,0.75)');
        });
      }
    }
  }
  // objetos da beira da estrada, um par a cada 14 unidades
  function bordas() {
    var P = 14, fase = (est.dist * 0.3) % P, tipo = TRECHOS[est.tr].borda;
    for (var d = FAR - fase; d > -CAM + 1.5; d -= P) {
      var p = proj(d), s = p.s, o = off(s);
      [-1, 1].forEach(function (lado) { borda(tipo, CX + o + lado * 440 * s, p.y, s, lado, d); });
    }
  }
  function borda(tipo, x, y, s, lado, d) {
    g.save(); g.translate(x, y); g.scale(s, s);
    if (tipo === 'poste') {
      g.fillStyle = '#2b2622'; g.fillRect(-5, -260, 10, 260); g.fillRect(-5 * lado - (lado < 0 ? 60 : 0), -260, 60, 8);
      g.fillStyle = 'rgba(255,214,140,.9)'; circ(lado * -55, -248, 9);
      var gl = g.createRadialGradient(lado * -55, -248, 4, lado * -55, -248, 70); gl.addColorStop(0, 'rgba(255,214,140,.35)'); gl.addColorStop(1, 'rgba(255,214,140,0)');
      g.fillStyle = gl; circ(lado * -55, -248, 70);
    } else if (tipo === 'grade') {
      g.fillStyle = '#c9b68e'; g.fillRect(-6, -90, 12, 90); g.fillRect(-60, -90, 120, 8); g.fillRect(-60, -50, 120, 5);
      g.strokeStyle = 'rgba(232,212,170,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -90); g.lineTo(lado * -40, -420); g.stroke();
    } else if (tipo === 'neon') {
      var c = Math.floor(d / 14) % 2 ? '#D5060C' : '#9a2cff';
      g.fillStyle = '#1b1b1b'; g.fillRect(-5, -220, 10, 220);
      g.save(); g.shadowColor = c; g.shadowBlur = 24; g.fillStyle = c; rr(-8, -230, 16, 120, 8); g.restore();
    } else if (tipo === 'palmeira') {
      g.strokeStyle = '#3a2a1c'; g.lineWidth = 16; g.lineCap = 'round';
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(lado * 30, -150, lado * 10, -280); g.stroke();
      g.fillStyle = '#163222';
      for (var f = 0; f < 6; f++) {
        var a = -Math.PI / 2 + (f - 2.5) * 0.55 + (POUCO_MOV ? 0 : Math.sin(est.t * 2 + d) * 0.05);
        g.save(); g.translate(lado * 10, -280); g.rotate(a);
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(60, -24, 120, 18); g.quadraticCurveTo(60, -4, 0, 0); g.fill(); g.restore();
      }
    } else if (tipo === 'restinga') {
      g.fillStyle = '#1d2c16'; circ(-30, -30, 34); circ(14, -44, 40); circ(50, -24, 28);
      g.fillStyle = '#c9a46a'; g.fillRect(-80, -4, 170, 6);
    } else if (tipo === 'pedra') {
      g.fillStyle = '#3a3a42'; g.beginPath(); g.ellipse(0, -40, 80, 50, 0, Math.PI, 0); g.fill();
      g.fillStyle = 'rgba(244,212,154,.1)'; g.beginPath(); g.ellipse(-24, -70, 30, 12, -0.3, 0, 7); g.fill();
    }
    g.restore();
  }

  // Carro, caminhão e Feitiço: usa a arte do Muse quando existir (window.E6_ARTE); senão, forma provisória simples.
  function veiculo(o) {
    var im = ARTE[o.tipo];
    if (o.tipo === 'feitico') {
      var pul = POUCO_MOV ? 1 : 1 + Math.sin(est.t * 8) * 0.08;
      g.translate(0, -80); g.scale(pul, pul);
      var gf = g.createRadialGradient(0, 0, 10, 0, 0, 100); gf.addColorStop(0, 'rgba(154,44,255,.65)'); gf.addColorStop(1, 'rgba(154,44,255,0)');
      g.fillStyle = gf; circ(0, 0, 100);
      if (im && im.complete && im.naturalWidth) { g.drawImage(im, -55, -55, 110, 110); }
      else {
        g.fillStyle = '#9a2cff'; circ(0, 0, 40);
        g.strokeStyle = COR.osso; g.lineWidth = 4; g.beginPath();
        for (var k = 0; k < 5; k++) { var a = -Math.PI / 2 + k * 4 * Math.PI / 5 + o.giro * 0.3; g[k ? 'lineTo' : 'moveTo'](Math.cos(a) * 28, Math.sin(a) * 28); }
        g.closePath(); g.stroke();
      }
      g.fillStyle = COR.osso; g.font = '20px ' + F_STENCIL; g.textAlign = 'center'; g.fillText('FEITIÇO', 0, 78);
      return;
    }
    var cam = o.tipo === 'caminhao', w = cam ? 230 : 190;
    g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(0, 0, w * 0.55, 14, 0, 0, 7); g.fill();
    if (im && im.complete && im.naturalWidth) { var h = w * im.naturalHeight / im.naturalWidth; g.drawImage(im, -w / 2, -h, w, h); }
    else if (cam) {
      g.fillStyle = '#0c0c0c'; rr(-100, -26, 40, 26, 6); rr(60, -26, 40, 26, 6);
      g.fillStyle = '#4a4440'; rr(-115, -230, 230, 206, 8);
      g.strokeStyle = '#2e2a27'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -226); g.lineTo(0, -28); g.stroke();
      g.fillStyle = '#ff2a2f'; rr(-108, -52, 22, 14, 3); rr(86, -52, 22, 14, 3);
      g.fillStyle = COR.sepia; g.fillRect(-60, -46, 120, 8);
    } else {
      g.fillStyle = '#0c0c0c'; rr(-88, -30, 34, 30, 6); rr(54, -30, 34, 30, 6);
      g.fillStyle = '#5c1d16'; rr(-95, -96, 190, 72, 14);
      g.fillStyle = '#3f1410'; rr(-70, -136, 140, 48, 16);
      g.fillStyle = 'rgba(160,190,210,.35)'; rr(-58, -128, 116, 32, 10);
      g.fillStyle = '#ff2a2f'; rr(-90, -76, 30, 14, 4); rr(60, -76, 30, 14, 4);
      g.fillStyle = COR.osso; rr(-24, -52, 48, 16, 3);
    }
    // seta piscando antes de trocar de pista
    if (o.alvo != null && o.troca > 0 && Math.floor(est.t * 6) % 2 === 0) {
      var lx = o.alvo > o.lane ? 1 : -1; g.fillStyle = '#ffa31a'; circ(lx * (cam ? 98 : 76), cam ? -45 : -70, 12);
    }
  }
  function objeto(o) {
    var p = proj(o.d), s = p.s, ln = o.lx != null ? o.lx : o.lane, x = CX + off(s) + ln * LANE * s, y = p.y;
    g.save(); g.translate(x, y); g.scale(s * OBJ, s * OBJ);
    // veículo trombado sai girando para fora da pista
    if (o.voa != null) { g.translate(0, -Math.sin(Math.min(1, o.voa) * Math.PI) * 90); g.rotate(o.lado * o.voa * 3.2); g.globalAlpha = Math.max(0, 1 - o.voa * 0.9); }
    if (o.mov || o.tipo === 'feitico') { veiculo(o); g.restore(); return; }
    if (o.tipo === 'disco') {
      g.translate(0, -70); g.scale(Math.abs(Math.cos(o.giro)) * 0.9 + 0.1, 1);
      g.fillStyle = '#050505'; circ(0, 0, 55);
      g.strokeStyle = '#333'; g.lineWidth = 2; for (var r = 22; r < 54; r += 7) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
      g.fillStyle = COR.sangue; circ(0, 0, 18); g.fillStyle = COR.osso; circ(0, 0, 4);
    } else if (o.tipo === 'lua') {
      g.translate(0, -80);
      var gl2 = g.createRadialGradient(0, 0, 20, 0, 0, 95);
      gl2.addColorStop(0, 'rgba(213,6,12,0.55)'); gl2.addColorStop(1, 'rgba(213,6,12,0)');
      g.fillStyle = gl2; circ(0, 0, 95);
      g.fillStyle = '#c2280f'; circ(0, 0, 52);
      g.fillStyle = 'rgba(80,10,5,0.35)'; [[-16, -12, 10], [14, 10, 13], [-6, 20, 7]].forEach(function (c) { circ(c[0], c[1], c[2]); });
      g.fillStyle = COR.osso; g.font = '20px ' + F_STENCIL; g.textAlign = 'center'; g.fillText('LUA CHEIA', 0, 84);
    } else if (o.tipo === 'palheta') {
      g.translate(0, -70); g.rotate(o.giro);
      g.fillStyle = COR.osso; g.beginPath(); g.moveTo(0, 45); g.quadraticCurveTo(-48, -10, -30, -38); g.quadraticCurveTo(0, -55, 30, -38); g.quadraticCurveTo(48, -10, 0, 45); g.fill();
      g.fillStyle = COR.sangue; g.font = '30px ' + F_ANTON; g.textAlign = 'center'; g.fillText('666', 0, 6);
    } else if (o.tipo === 'lapide') {
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(0, 0, 64, 12, 0, 0, 7); g.fill();
      g.fillStyle = '#6d665a'; g.beginPath(); g.moveTo(-50, 0); g.lineTo(-50, -100); g.arc(0, -100, 50, Math.PI, 0); g.lineTo(50, 0); g.closePath(); g.fill();
      g.fillStyle = '#857d6f'; g.fillRect(-50, -100, 12, 100);
      g.fillStyle = '#4b463d'; g.fillRect(-8, -120, 16, 70); g.fillRect(-28, -100, 56, 14);
    } else if (o.tipo === 'barreira') {
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(0, 0, 95, 11, 0, 0, 7); g.fill();
      var imb = ARTE.barreira;
      if (imb && imb.complete && imb.naturalWidth) { var wb = 190, hb = wb * imb.naturalHeight / imb.naturalWidth; g.drawImage(imb, -wb / 2, -hb, wb, hb); }
      else {
        g.fillStyle = COR.osso; rr(-85, -105, 170, 34, 6);
        g.fillStyle = COR.sangue; for (var bx = -85; bx < 70; bx += 34) { g.beginPath(); g.moveTo(bx, -71); g.lineTo(bx + 17, -105); g.lineTo(bx + 34, -105); g.lineTo(bx + 17, -71); g.closePath(); g.fill(); }
        g.fillStyle = '#2b2622'; g.fillRect(-78, -71, 12, 71); g.fillRect(66, -71, 12, 71);
      }
    } else if (o.tipo === 'barril') {
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(0, 0, 56, 10, 0, 0, 7); g.fill();
      g.fillStyle = COR.sangue; rr(-45, -110, 90, 110, 10);
      g.fillStyle = '#7a0306'; g.fillRect(-45, -82, 90, 10); g.fillRect(-45, -36, 90, 10);
      g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(-36, -104, 10, 98);
      g.fillStyle = COR.osso; g.font = '34px ' + F_ANTON; g.textAlign = 'center'; g.fillText('☠', 0, -46);
    }
    g.restore();
  }

  // ---------- moto e lobo (vistos de trás) ----------
  function farol(x) {
    var fx = off(proj(40).s);
    var gr = g.createLinearGradient(0, H - 170, 0, HZ + 120);
    gr.addColorStop(0, 'rgba(255,228,170,.18)'); gr.addColorStop(1, 'rgba(255,228,170,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(x - 24, H - 170); g.lineTo(x + 24, H - 170);
    g.lineTo(x + 150 + fx, HZ + 120); g.lineTo(x - 150 + fx, HZ + 120); g.closePath(); g.fill();
  }
  // pose: uivo de 0 (normal) a 1 (focinho para cima)
  function lobo(x, y, inc, uivo, t, escala) {
    g.save(); g.translate(x, y); if (escala) g.scale(escala, escala); g.rotate(inc);
    g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.ellipse(0, 20, 78, 15, 0, 0, 7); g.fill();
    // pneu traseiro com sulcos que correm
    g.fillStyle = '#0c0c0c'; rr(-24, -46, 48, 68, 16);
    g.fillStyle = '#262626'; for (var i = 0; i < 6; i++) { var ty = -42 + ((i * 11 + t * 380) % 62); g.fillRect(-20, ty, 40, 3); }
    // escapamentos cromados com saída acesa
    [-1, 1].forEach(function (l) {
      var gr = g.createLinearGradient(l * 44, 0, l * 66, 0); gr.addColorStop(0, '#4d4d4d'); gr.addColorStop(0.5, '#d8d8d8'); gr.addColorStop(1, '#4d4d4d');
      g.fillStyle = gr; rr(l > 0 ? 42 : -66, -44, 24, 46, 9);
      g.fillStyle = '#111'; circ(l * 54, -6, 8);
      g.fillStyle = 'rgba(255,' + (90 + Math.floor(Math.random() * 80)) + ',20,' + (0.5 + Math.random() * 0.4) + ')'; circ(l * 54, -6, 4 + Math.random() * 3);
    });
    // alforjes com rebites
    g.fillStyle = '#2a1d15'; rr(-78, -100, 40, 50, 10); rr(38, -100, 40, 50, 10);
    g.fillStyle = COR.sepia; [-70, -58, -46, 46, 58, 70].forEach(function (sx) { circ(sx, -92, 2.5); });
    // paralama, placa e lanterna
    g.fillStyle = '#1b1b1b'; rr(-30, -76, 60, 28, 12);
    g.fillStyle = COR.osso; rr(-22, -68, 44, 17, 3);
    g.fillStyle = COR.noite; g.font = '14px ' + F_ANTON; g.textAlign = 'center'; g.fillText('666', 0, -54);
    var lg = g.createRadialGradient(0, -84, 2, 0, -84, 46); lg.addColorStop(0, 'rgba(213,6,12,.7)'); lg.addColorStop(1, 'rgba(213,6,12,0)');
    g.fillStyle = lg; circ(0, -84, 46);
    g.fillStyle = '#ff2a2f'; rr(-16, -88, 32, 9, 4);
    // banco
    g.fillStyle = '#141414'; rr(-44, -108, 88, 26, 12);
    // rabo do lobo balançando
    var bal = POUCO_MOV ? 0 : Math.sin(t * 7) * 10;
    g.fillStyle = '#4e443a'; g.beginPath(); g.moveTo(26, -108);
    g.quadraticCurveTo(80 + bal, -118, 96 + bal, -70); g.quadraticCurveTo(70 + bal * 0.6, -86, 30, -96); g.closePath(); g.fill();
    g.fillStyle = '#d9cbb4'; g.beginPath(); g.moveTo(96 + bal, -70); g.quadraticCurveTo(90 + bal, -88, 80 + bal, -92); g.quadraticCurveTo(88 + bal, -80, 96 + bal, -70); g.fill();
    // jaqueta de couro com patch nas costas
    var jg = g.createLinearGradient(-56, 0, 56, 0); jg.addColorStop(0, '#0c0c0c'); jg.addColorStop(0.5, '#262626'); jg.addColorStop(1, '#0c0c0c');
    g.fillStyle = jg; g.beginPath(); g.moveTo(-48, -100); g.quadraticCurveTo(-60, -160, -8, -170); g.lineTo(8, -170); g.quadraticCurveTo(60, -160, 48, -100); g.closePath(); g.fill();
    g.strokeStyle = '#333'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -164); g.lineTo(0, -104); g.stroke();
    g.fillStyle = '#1c0606'; circ(0, -130, 21); g.strokeStyle = COR.sangue; g.lineWidth = 3; g.beginPath(); g.arc(0, -130, 21, 0, 7); g.stroke();
    g.fillStyle = '#c2280f'; circ(0, -132, 9);
    g.fillStyle = COR.osso; g.font = '13px ' + F_STENCIL; g.fillText('AWHUUU', 0, -153);
    // braços até o guidão, luvas e espelhos
    g.strokeStyle = '#151515'; g.lineWidth = 16; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-42, -150); g.lineTo(-80, -112); g.moveTo(42, -150); g.lineTo(80, -112); g.stroke();
    g.fillStyle = '#a8a8a8'; g.fillRect(-98, -116, 196, 7);
    g.fillStyle = '#0a0a0a'; circ(-84, -112, 10); circ(84, -112, 10);
    g.strokeStyle = '#777'; g.lineWidth = 3; g.beginPath(); g.moveTo(-96, -116); g.lineTo(-104, -140); g.moveTo(96, -116); g.lineTo(104, -140); g.stroke();
    g.fillStyle = '#3a3a3a'; g.beginPath(); g.ellipse(-106, -146, 9, 6, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(106, -146, 9, 6, 0, 0, 7); g.fill();
    // gola de pelo em dois tons
    g.fillStyle = '#3e362e'; g.beginPath(); g.moveTo(-44, -156);
    for (var k = 0; k <= 8; k++) { var ax = -44 + k * 11; g.lineTo(ax + 5.5, -182 - (k % 2 ? 4 : 15)); g.lineTo(ax + 11, -156); }
    g.closePath(); g.fill();
    g.fillStyle = '#5a5046'; g.beginPath(); g.moveTo(-34, -158);
    for (var k2 = 0; k2 <= 6; k2++) { var bx2 = -34 + k2 * 11; g.lineTo(bx2 + 5.5, -176 - (k2 % 2 ? 2 : 9)); g.lineTo(bx2 + 11, -158); }
    g.closePath(); g.fill();
    // cabeça: no uivo sobe, as orelhas deitam e o focinho aparece apontado para a lua
    var hy = -192 - uivo * 14, orelha = 54 - uivo * 22;
    var hg = g.createRadialGradient(-8, hy - 8, 4, 0, hy, 36); hg.addColorStop(0, '#71665a'); hg.addColorStop(1, '#423a32');
    g.fillStyle = hg; g.beginPath(); g.ellipse(0, hy, 32, 30, 0, 0, 7); g.fill();
    g.fillStyle = '#5b5248';
    g.beginPath(); g.moveTo(-30, hy - 6); g.lineTo(-40 - uivo * 10, hy - 6 - orelha); g.lineTo(-8, hy - 20); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(30, hy - 6); g.lineTo(40 + uivo * 10, hy - 6 - orelha); g.lineTo(8, hy - 20); g.closePath(); g.fill();
    g.fillStyle = '#2a241f';
    g.beginPath(); g.moveTo(-24, hy - 14); g.lineTo(-33 - uivo * 8, hy - 2 - orelha * 0.8); g.lineTo(-13, hy - 20); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(24, hy - 14); g.lineTo(33 + uivo * 8, hy - 2 - orelha * 0.8); g.lineTo(13, hy - 20); g.closePath(); g.fill();
    g.fillStyle = '#5b5248';
    g.beginPath(); g.moveTo(-30, hy - 4); g.lineTo(-48, hy + 14); g.lineTo(-30, hy + 16); g.lineTo(-44, hy + 30); g.lineTo(-20, hy + 26); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(30, hy - 4); g.lineTo(48, hy + 14); g.lineTo(30, hy + 16); g.lineTo(44, hy + 30); g.lineTo(20, hy + 26); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(30,26,22,.7)'; g.lineWidth = 2; g.beginPath();
    [[-14, -6], [-4, -12], [8, -8], [16, 2], [-18, 6]].forEach(function (f) { g.moveTo(f[0], hy + f[1]); g.lineTo(f[0] + 4, hy + f[1] + 9); }); g.stroke();
    if (uivo > 0.05) {
      g.fillStyle = '#6a5f53'; g.beginPath(); g.moveTo(-14, hy - 22); g.lineTo(0, hy - 22 - 36 * uivo); g.lineTo(14, hy - 22); g.closePath(); g.fill();
      g.fillStyle = '#141414'; circ(0, hy - 22 - 36 * uivo, 5);
    }
    // vento na juba
    if (!POUCO_MOV) {
      g.strokeStyle = 'rgba(120,108,94,.6)'; g.lineWidth = 2; g.beginPath();
      for (var v = 0; v < 4; v++) { var vy = hy + 10 + v * 8, vx = 34 + ((t * 120 + v * 17) % 30); g.moveTo(vx, vy); g.lineTo(vx + 14, vy + 2); g.moveTo(-vx, vy); g.lineTo(-vx - 14, vy + 2); }
      g.stroke();
    }
    g.restore();
  }
  function motoJogador() {
    if (est.inv > 0 && est.feitico <= 0 && est.modo === 'jogo' && Math.floor(est.t * 12) % 2 === 0) return;
    var x = CX + est.x * LANE, inc = (est.lane - est.x) * 0.18 + est.curva * 0.1;
    var uivo = est.uivoT > 0 ? Math.min(1, (3.2 - est.uivoT) * 5, est.uivoT * 3) : 0;
    if (est.modo === 'fim') uivo = Math.max(0, Math.min(1, (est.tf - 0.5) * 4, (2.4 - est.tf) * 3));
    farol(x);
    if (est.feitico > 0) {
      var fim2 = est.feitico < 1.5 && Math.floor(est.t * 8) % 2 === 0, ga = g.createRadialGradient(x, H - 170, 20, x, H - 170, 190);
      ga.addColorStop(0, 'rgba(154,44,255,' + (fim2 ? 0.15 : 0.45) + ')'); ga.addColorStop(1, 'rgba(154,44,255,0)');
      g.fillStyle = ga; circ(x, H - 170, 190);
    }
    lobo(x + (est.tremor ? (Math.random() - 0.5) * 10 : 0), H - 70, inc, uivo, est.t);
  }
  // textos que sobem do lugar do prêmio (+2, TROMBADA!, SEQUÊNCIA!)
  function flutua(txt, x, y, c) { est.textos.push({ t: txt, x: x, y: y, v: 1, c: c || COR.osso }); if (est.textos.length > 8) est.textos.shift(); }
  function textos() {
    g.textAlign = 'center';
    est.textos.forEach(function (tx) {
      g.globalAlpha = Math.max(0, Math.min(1, tx.v * 1.6)); g.fillStyle = COR.noite; g.font = '34px ' + F_ANTON;
      g.fillText(tx.t, Math.max(90, Math.min(W - 90, tx.x)) + 2, tx.y + 2); g.fillStyle = tx.c; g.fillText(tx.t, Math.max(90, Math.min(W - 90, tx.x)), tx.y);
    });
    g.globalAlpha = 1;
  }
  function fumaca() {
    est.fumaca.forEach(function (f) { g.fillStyle = 'rgba(120,110,100,' + (f.v * 0.25) + ')'; circ(f.x, f.y, f.r); });
  }
  function faiscas() {
    est.faiscas.forEach(function (f) { g.fillStyle = f.c; g.globalAlpha = Math.max(0, f.v); g.fillRect(f.x, f.y, 5, 5); g.globalAlpha = 1; });
  }
  function linhasVel() {
    if (POUCO_MOV || (est.vel < 55 && est.feitico <= 0) || est.modo !== 'jogo') return;
    g.strokeStyle = est.feitico > 0 ? 'rgba(190,120,255,.4)' : 'rgba(244,212,154,' + Math.min(0.3, (est.vel - 55) / 120) + ')'; g.lineWidth = 2; g.beginPath();
    for (var i = 0; i < 8; i++) {
      var lado = i % 2 ? 1 : -1, y = HZ + 60 + ((i * 137 + est.t * 900) % (H - HZ - 60)), x = CX + lado * (W * 0.42 + (i % 3) * 10);
      g.moveTo(x, y); g.lineTo(x + lado * 18, y + 60);
    }
    g.stroke();
  }
  function efeitoUivo() {
    if (est.uivoT <= 0) return;
    var p = 3.2 - est.uivoT, x = CX + est.x * LANE;
    for (var i = 0; i < 3; i++) {
      var r = (p * 520 + i * 140) % 900;
      g.strokeStyle = 'rgba(213,6,12,' + Math.max(0, 0.6 - r / 1100) + ')'; g.lineWidth = 6;
      g.beginPath(); g.ellipse(x, H - 260, r, r * 0.45, 0, Math.PI, 0); g.stroke();
    }
    if (p < 1.4) {
      var sc = Math.min(1, p * 5), al = Math.min(1, (1.4 - p) * 2);
      g.save(); g.globalAlpha = al; g.translate(CX, H * 0.3); g.scale(sc, sc); g.textAlign = 'center';
      g.fillStyle = COR.sangue; g.font = '86px ' + F_ANTON; g.fillText('AWHUUU!', 4, 4);
      g.fillStyle = COR.osso; g.fillText('AWHUUU!', 0, 0); g.restore();
    }
  }

  // ---------- painel ----------
  function hud() {
    g.fillStyle = 'rgba(10,10,10,.62)'; g.fillRect(0, 0, W, 64);
    g.fillStyle = COR.osso; g.font = '34px ' + F_ANTON; g.textAlign = 'left';
    g.fillText(metros() + ' m', 20, 46);
    g.textAlign = 'center'; g.fillStyle = COR.sepia; g.font = '26px ' + F_ANTON;
    g.fillText('● ' + est.discos + (est.discos === 1 ? ' disco' : ' discos'), CX, 44);
    g.textAlign = 'right'; g.fillStyle = COR.sangue; g.font = '30px sans-serif';
    g.fillText('♥'.repeat(Math.max(0, est.vidas)), W - 20, 44);
    if (est.placa <= 0) { g.textAlign = 'center'; g.fillStyle = 'rgba(217,158,98,.85)'; cabe(TRECHOS[est.tr].nome, CX, 90, W - 60, 16, F_MONO); }
    if (est.feitico > 0) {
      var fw = 220, fxx = CX - fw / 2;
      g.fillStyle = 'rgba(10,10,10,.7)'; rr(fxx - 8, 104, fw + 16, 34, 8);
      g.fillStyle = '#2a2a2a'; g.fillRect(fxx, 126, fw, 7); g.fillStyle = '#b05cff'; g.fillRect(fxx, 126, fw * Math.min(1, est.feitico / 6), 7);
      g.fillStyle = COR.osso; g.textAlign = 'center'; g.font = '16px ' + F_STENCIL; g.fillText('FEITIÇO · NADA TE PARA', CX, 121);
    }
    if (est.aviso && est.aviso.v > 0) {
      var av = Math.min(1, est.aviso.v * 2, (2.4 - est.aviso.v) * 4);
      g.save(); g.globalAlpha = Math.max(0, av); g.textAlign = 'center';
      g.fillStyle = COR.sangue; cabe(est.aviso.t, CX + 3, H * 0.25 + 3, W - 60, 58, F_ANTON);
      g.fillStyle = COR.osso; cabe(est.aviso.t, CX, H * 0.25, W - 60, 58, F_ANTON);
      g.fillStyle = COR.sepia; cabe(est.aviso.sub, CX, H * 0.25 + 36, W - 60, 20, F_MONO); g.restore();
    }
    if (est.modo !== 'jogo') return;
    // medidor do Uivo
    var bw = 240, bx = CX - bw / 2, by = H - 30, cheio = est.uivo >= 1;
    g.fillStyle = 'rgba(10,10,10,.7)'; rr(bx - 70, by - 16, bw + 84, 30, 8);
    g.fillStyle = cheio ? COR.osso : COR.sepia; g.font = '18px ' + F_ANTON; g.textAlign = 'left'; g.fillText('UIVO', bx - 60, by + 6);
    g.fillStyle = '#2a2a2a'; g.fillRect(bx, by - 6, bw, 12);
    g.fillStyle = cheio ? (POUCO_MOV || Math.floor(est.t * 4) % 2 ? COR.sangue : '#ff4a4f') : COR.sangue; g.fillRect(bx, by - 6, bw * Math.min(1, est.uivo), 12);
    if (cheio && est.uivoT <= 0) { g.textAlign = 'center'; g.fillStyle = COR.osso; cabe('UIVO PRONTO · ↑ OU TOQUE NO LOBO', CX, by - 26, W - 60, 20, F_STENCIL); }
  }
  function placa() {
    var nm = TRECHOS[est.tr].nome, al = Math.min(1, est.placa * 2, (2.8 - est.placa) * 4);
    g.save(); g.globalAlpha = Math.max(0, al);
    g.fillStyle = 'rgba(10,10,10,.8)'; g.fillRect(W * 0.07, H * 0.14, W * 0.86, 112);
    g.strokeStyle = COR.sangue; g.lineWidth = 3; g.strokeRect(W * 0.07, H * 0.14, W * 0.86, 112);
    g.textAlign = 'center'; g.fillStyle = COR.sepia; g.font = '20px ' + F_MONO;
    g.fillText('TRECHO ' + est.tr + ' · VOCÊ CHEGOU À CENA', CX, H * 0.14 + 36);
    g.fillStyle = COR.osso; cabe(nm, CX, H * 0.14 + 84, W * 0.78, 36, F_ANTON);
    g.restore();
  }
  function telaInicio() {
    g.fillStyle = 'rgba(10,10,10,.74)'; g.fillRect(0, 0, W, H);
    g.textAlign = 'center';
    g.fillStyle = COR.sangue; cabe('ESTRADA 666', CX + 4, H * 0.2 + 4, W - 60, 84, F_ANTON);
    g.fillStyle = COR.osso; cabe('ESTRADA 666', CX, H * 0.2, W - 60, 84, F_ANTON);
    g.fillStyle = COR.sepia; cabe('Da Rodovia 666 às Pedras de Itaguaçu', CX, H * 0.2 + 44, W - 60, 20, F_MONO);
    var linhas = [
      ['disco', 'Disco: 10 pontos e enche o Uivo'],
      ['feitico', 'Feitiço: dobra a velocidade e nada te para'],
      ['carro', 'Carro: tromba e joga pra fora (+2)'],
      ['caminhao', 'Caminhão e lápide: desvie, ou Feitiço'],
      ['lua', 'Lua cheia: 3 discos e 1 vida'],
      ['uivo', 'Uivo cheio: ↑ ou toque no lobo'],
      ['seta', '← → ou toque nos lados da tela']
    ];
    var y0 = H * 0.3;
    linhas.forEach(function (l, i) {
      var y = y0 + i * 52;
      g.save(); g.translate(78, y + 10);
      if (l[0] === 'uivo') { g.fillStyle = COR.sangue; g.font = '30px ' + F_ANTON; g.textAlign = 'center'; g.fillText('AW', 0, 8); }
      else if (l[0] === 'seta') { g.fillStyle = COR.osso; g.font = '28px ' + F_ANTON; g.textAlign = 'center'; g.fillText('← →', 0, 8); }
      else { g.translate(0, 26); g.scale(l[0] === 'caminhao' ? 0.2 : l[0] === 'carro' ? 0.26 : 0.36, l[0] === 'caminhao' ? 0.2 : l[0] === 'carro' ? 0.26 : 0.36); objetoIcone(l[0]); }
      g.restore();
      g.fillStyle = COR.osso; g.textAlign = 'left'; g.font = '21px ' + F_MONO;
      var t = 21; while (t > 12 && g.measureText(l[1]).width > W - 150) { t--; g.font = t + 'px ' + F_MONO; }
      g.fillText(l[1], 124, y + 16);
    });
    g.textAlign = 'center'; g.fillStyle = COR.sepia; g.font = '22px ' + F_MONO; g.fillText('Recorde: ' + recorde, CX, H * 0.72);
    var pul = POUCO_MOV ? 1 : 0.75 + Math.sin(est.t * 5) * 0.25;
    g.fillStyle = 'rgba(213,6,12,' + pul + ')'; cabe('TOQUE PARA ACELERAR', CX, H * 0.77, W - 60, 32, F_STENCIL);
  }
  function objetoIcone(tipo) { var o = { tipo: tipo, lane: 0, d: 0, giro: 0.4, mov: VEICULO[tipo] }; g.save(); objetoLocal(o); g.restore(); }
  // desenha um objeto já na origem (para os ícones da tela inicial)
  function objetoLocal(o) {
    var sv = proj; proj = function () { return { s: 1, y: 0 }; };
    var cs = est.curva; est.curva = 0; var cxs = CX, ob = OBJ; CX = 0; OBJ = 1;
    objeto(o); proj = sv; est.curva = cs; CX = cxs; OBJ = ob;
  }
  function telaPausa() {
    g.fillStyle = 'rgba(10,10,10,.72)'; g.fillRect(0, 0, W, H);
    g.textAlign = 'center'; g.fillStyle = COR.osso; cabe('PAUSA', CX, H * 0.42, W - 60, 78, F_ANTON);
    g.fillStyle = COR.sepia; cabe('Toque para voltar', CX, H * 0.42 + 60, W - 60, 24, F_MONO);
  }
  function telaBatida() {
    var a = Math.min(1, est.bt * 3);
    g.fillStyle = 'rgba(10,10,10,' + (0.7 * a) + ')'; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center';
    g.fillStyle = COR.sangue; cabe('BATEU!', CX + 4, H * 0.13 + 4, W - 60, 80, F_ANTON);
    g.fillStyle = COR.osso; cabe('BATEU!', CX, H * 0.13, W - 60, 80, F_ANTON);
    g.fillStyle = COR.sangue; cabe(pontos().toLocaleString('pt-BR') + ' PONTOS', CX, H * 0.22, W - 60, 54, F_ANTON);
    g.fillStyle = COR.osso; cabe(metros() + ' m · ' + est.discos + (est.discos === 1 ? ' disco' : ' discos') + (est.trombadas ? ' · ' + est.trombadas + (est.trombadas === 1 ? ' trombada' : ' trombadas') : ''), CX, H * 0.27, W - 60, 24, F_MONO);
    g.fillStyle = COR.sepia; cabe(pontos() > recorde ? 'Se parar aqui, é recorde novo' : 'Recorde: ' + recorde, CX, H * 0.31, W - 60, 22, F_MONO);
    g.restore();
  }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
  function telaFim() {
    var F = est.final, t = est.tf; if (!F || t < 0.9) return;
    var a = Math.min(1, (t - 0.9) * 2.5);
    g.fillStyle = 'rgba(10,10,10,' + (0.78 * a) + ')'; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center';
    var sobe = (1 - suave((t - 0.9) * 2)) * 40;
    g.fillStyle = COR.osso; cabe('FIM DA ESTRADA', CX, H * 0.2 + sobe, W - 60, 64, F_ANTON);
    var mostrado = Math.round(F.pontos * suave((t - 1.1) / 1.2));
    g.fillStyle = COR.sangue; cabe(mostrado.toLocaleString('pt-BR'), CX, H * 0.36 + sobe, W - 60, 130, F_ANTON);
    g.fillStyle = COR.sepia; g.font = '26px ' + F_STENCIL; g.fillText('PONTOS', CX, H * 0.36 + 42 + sobe);
    g.fillStyle = COR.osso; cabe(F.metros + ' m · ' + F.discos + ' discos · ' + F.uivos + (F.uivos === 1 ? ' uivo' : ' uivos'), CX, H * 0.47 + sobe, W - 60, 24, F_MONO);
    g.fillStyle = COR.sepia; cabe('Chegou até: ' + TRECHOS[F.tr].nome, CX, H * 0.51 + sobe, W - 60, 22, F_MONO);
    if (t > 2.3) {
      if (F.novo) {
        var s = POUCO_MOV ? 1 : 1 + Math.sin(t * 6) * 0.05;
        g.save(); g.translate(CX, H * 0.59); g.scale(s, s); g.fillStyle = COR.sangue; rr(-150, -30, 300, 48, 6);
        g.fillStyle = COR.osso; g.font = '30px ' + F_ANTON; g.fillText('NOVO RECORDE!', 0, 6); g.restore();
      } else { g.fillStyle = COR.sepia; g.font = '22px ' + F_MONO; g.fillText('Recorde: ' + recorde, CX, H * 0.59); }
    }
    if (t > 1.6) {
      var pul = POUCO_MOV ? 1 : 0.75 + Math.sin(t * 5) * 0.25;
      g.fillStyle = 'rgba(213,6,12,' + pul + ')'; cabe('TOQUE PARA UIVAR E TENTAR DE NOVO', CX, H * 0.68, W - 60, 30, F_STENCIL);
    }
    g.restore();
  }
  function metros() { return Math.floor(est.dist / 10); }
  function pontos() { return metros() + est.discos * 10; }

  function explode(x, y, c, n) { for (var i = 0; i < n; i++) est.faiscas.push({ x: x, y: y, vx: (Math.random() - 0.5) * 500, vy: -Math.random() * 500, v: 1, c: c }); }

  // ---------- lógica ----------
  function passo(dt) {
    est.t += dt;
    est.faiscas.forEach(function (f) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 900 * dt; f.v -= dt * 1.6; });
    est.faiscas = est.faiscas.filter(function (f) { return f.v > 0; });
    est.fumaca.forEach(function (f) { f.y += f.vy * dt; f.x += f.vx * dt; f.r += dt * 26; f.v -= dt * 1.2; });
    est.fumaca = est.fumaca.filter(function (f) { return f.v > 0; });
    est.flash = Math.max(0, est.flash - dt * 1.5);
    est.fade = Math.min(1, est.fade + dt * 0.6);
    if (est.modo === 'inicio') { est.dist += dt * 120; est.x = Math.sin(est.t * 0.8) * 0.3; est.curva = Math.sin(est.t * 0.4) * 0.5; return; }
    if (est.modo === 'pausa') return;
    est.textos.forEach(function (tx) { tx.y -= 80 * dt; tx.v -= dt * 0.9; });
    est.textos = est.textos.filter(function (tx) { return tx.v > 0; });
    if (est.aviso) est.aviso.v -= dt;
    if (est.modo === 'fim' || est.modo === 'batida') {
      if (est.modo === 'batida') est.bt += dt; else est.tf += dt;
      est.vel = Math.max(0, est.vel * (1 - dt * 1.6));
      var df = est.vel * dt; est.dist += df * 10 / 3; est.objs.forEach(function (o) { o.d -= df * (1 - (o.mov || 0)); });
      est.objs = est.objs.filter(function (o) { return o.d > -CAM + 1; });
      est.tremor = Math.max(0, est.tremor - dt);
      if (est.modo === 'fim' && !est.uivouFim && est.tf > 0.5) { est.uivouFim = true; somUivo(); }
      return;
    }
    // jogo: começa mais devagar e chega a 82 (antes 95); o Feitiço dobra, a trombada freia
    est.vel = Math.min(82, 28 + est.dist / 150);
    var dd = est.vel * (est.feitico > 0 ? 2 : 1) * (est.tranco > 0 ? 0.6 : 1) * dt; est.dist += dd * 10 / 3;
    est.tranco = Math.max(0, est.tranco - dt);
    if (est.feitico > 0) {
      est.feitico -= dt;
      if (est.feitico <= 0) { est.feitico = 0; est.inv = Math.max(est.inv, 1.2); flutua('O FEITIÇO PASSOU', CX, H * 0.42, '#c99cff'); }
    } else est.proxFeitico -= dt;
    var m = metros();
    if (est.tr + 1 < TRECHOS.length && m >= TRECHOS[est.tr + 1].m) { est.trAnt = est.tr; est.tr++; est.fade = 0; est.placa = 2.8; bip(440, 0.3, 'triangle', 0.1); }
    est.placa = Math.max(0, est.placa - dt);
    // eventos: a cada ~500 m, uma surpresa de 8 s que muda a estrada (fora da placa de trecho)
    if (est.evento) { est.eventoT -= dt; if (est.eventoT <= 0) est.evento = null; }
    else if (m >= est.proxEvento && est.placa <= 0) {
      est.evento = Math.random() < 0.5 ? 'chuva' : 'comboio'; est.eventoT = 8; est.proxEvento = m + 420 + Math.random() * 200;
      est.aviso = est.evento === 'chuva' ? { t: 'CHUVA DE DISCOS!', sub: 'Pega tudo que der', v: 2.4 } : { t: 'COMBOIO!', sub: 'Tromba os carros, foge dos caminhões', v: 2.4 };
      bip(523, 0.25, 'triangle', 0.1);
    }
    // curvas: muda o alvo de tempos em tempos, a pista acompanha devagar
    est.proxCurva -= dd * 10 / 30;
    if (est.proxCurva <= 0) { est.curvaAlvo = Math.random() < 0.35 ? 0 : (Math.random() * 2 - 1) * Math.min(1, 0.5 + m / 2000); est.proxCurva = 150 + Math.random() * 220; }
    est.curva += (est.curvaAlvo - est.curva) * Math.min(1, dt * 0.8);
    est.ceuX += est.curva * est.vel * dt * 1.4;
    est.x += (est.lane - est.x) * Math.min(1, dt * 14);
    est.inv = Math.max(0, est.inv - dt); est.tremor = Math.max(0, est.tremor - dt);
    if (Math.random() < dt * 18) { var mx = CX + est.x * LANE; [-1, 1].forEach(function (l) { est.fumaca.push({ x: mx + l * 54, y: H - 76, vx: l * 10 + (Math.random() - 0.5) * 20, vy: 60 + Math.random() * 40, r: 6, v: 1 }); }); }
    // Uivo: a onda varre a estrada e transforma o que bloqueia em faísca (+1 disco cada; veículo +3)
    if (est.uivoT > 0) { est.uivoT = Math.max(0, est.uivoT - dt); est.onda += dt * 90; }
    est.prox -= dt; if (est.prox <= 0) gera();
    est.objs.forEach(function (o) {
      o.d0 = o.d; o.d -= dd * (1 - (o.mov || 0)); o.giro += dt * 4;
      if (o.voa != null) { o.voa += dt; o.lx += o.lado * dt * 2.4; return; }
      if (o.mov) {
        // carro que troca de pista: pisca antes, escolhe uma pista ao lado sem nada perto
        if (o.troca > 0 && o.d < 75) {
          if (o.alvo == null) {
            var op = [o.lane - 1, o.lane + 1].filter(function (l) { return l >= -1 && l <= 1 && !est.objs.some(function (x) { return x !== o && x.lane === l && Math.abs(x.d - o.d) < 10; }); });
            o.alvo = op.length ? op[Math.floor(Math.random() * op.length)] : null; if (o.alvo == null) o.troca = 0;
          }
          o.troca -= dt; if (o.troca <= 0 && o.alvo != null) { o.lane = o.alvo; o.alvo = null; o.troca = 0; }
        }
        o.lx += (o.lane - o.lx) * Math.min(1, dt * 2.6);
      }
    });
    est.objs = est.objs.filter(function (o) {
      if (o.voa != null) return o.voa < 1.1;
      if (est.uivoT > 0 && !o.bom && !o.pego && o.d < est.onda && o.d > -1) { o.pego = true; bip(300 + Math.random() * 200, 0.1, 'triangle', 0.05); return esmaga(o, o.mov ? 3 : 1); }
      if (o.d < (o.mov ? 2.8 : 2.2) && (o.d0 != null ? o.d0 : o.d) > -1.2 && Math.abs(o.lx - est.x) < (o.mov ? 0.55 : 0.45) && !o.pego) {
        o.pego = true;
        var px = CX + est.x * LANE, py = H - 150;
        if (o.bom) { pega(o, px, py); return false; }
        if (est.feitico > 0 || est.uivoT > 0) {
          est.tremor = 0.2; somE('esmaga', 200, 0.25, 'sawtooth', 0.12); vibra(40);
          return esmaga(o, o.tipo === 'caminhao' ? 5 : o.tipo === 'carro' ? 3 : 1);
        }
        if (o.tipo === 'carro') { trombada(o, px, py); return true; }
        if (est.inv <= 0) {
          est.vidas--; est.inv = 1.6; est.tremor = 0.4; est.seq = 0; bip(140, 0.5, 'sawtooth', 0.15); explode(px, py, COR.sangue, 24); vibra(120);
          if (est.vidas <= 0) batida();
        }
      }
      if (o.d <= -CAM + 1) { if (o.tipo === 'disco' && !o.pego) est.seq = 0; return false; }
      return true;
    });
    motorRonco();
  }
  function pega(o, px, py) {
    if (o.tipo === 'disco') {
      est.discos++; enche(1 / META_UIVO); bip(660 + Math.min(8, est.seq) * 30, 0.12); explode(px, py, COR.osso, 10);
      est.seq++;
      if (est.seq % 8 === 0) { est.discos += 3; enche(0.2); flutua('SEQUÊNCIA! +3', px, py - 110, COR.osso); somE('sequencia', 990, 0.3, 'triangle', 0.1); }
    } else if (o.tipo === 'lua') { est.discos += 3; est.vidas++; enche(0.5); bip(520, 0.4, 'triangle', 0.12); explode(px, py, '#c2280f', 26); flutua('+1 VIDA', px, py - 110, '#ff6a6f'); }
    else if (o.tipo === 'feitico') {
      est.feitico = 6; est.feiticos++; est.flash = 1; est.tremor = 0.25; explode(px, py, '#b05cff', 30);
      flutua('FEITIÇO!', CX, H * 0.42, '#c99cff'); somE('feitico', 330, 0.6, 'triangle', 0.13); vibra([40, 30, 80]);
    }
    else { est.discos += 5; est.dist += 300; enche(0.3); bip(880, 0.25, 'triangle'); explode(px, py, COR.sangue, 18); flutua('+5', px, py - 110, COR.osso); }
  }
  // posição na tela do objeto
  function ondeEsta(o) { var pp = proj(o.d); return { x: CX + off(pp.s) + o.lx * LANE * pp.s, y: pp.y - 70 * pp.s }; }
  function arremessa(o) { o.voa = 0; o.lado = o.lx > est.x + 0.1 ? 1 : o.lx < est.x - 0.1 ? -1 : (Math.random() < 0.5 ? -1 : 1); }
  // destrói (Feitiço ou Uivo). Devolve se o objeto fica na lista (veículo sai voando)
  function esmaga(o, ganho) {
    var q = ondeEsta(o); explode(q.x, q.y, o.mov ? '#ff8a2a' : COR.sangue, o.mov ? 22 : 14);
    est.discos += ganho; flutua('+' + ganho, q.x, q.y - 40, o.mov ? '#ffb36a' : COR.osso);
    if (o.mov) { arremessa(o); return true; }
    return false;
  }
  // bater num carro sem proteção: ele sai da pista, você ganha 2 discos e perde velocidade por um instante
  function trombada(o, px, py) {
    arremessa(o); est.discos += 2; est.tranco = 0.9; est.tremor = 0.35; est.trombadas++; enche(0.15);
    explode(px, py - 40, '#ff8a2a', 16); flutua('TROMBADA! +2', px, py - 110, '#ffb36a');
    somE('trombada', 120, 0.3, 'sawtooth', 0.14); vibra(80);
  }
  function enche(q) { var antes = est.uivo; est.uivo = Math.min(1, est.uivo + q); if (antes < 1 && est.uivo >= 1) bip(990, 0.35, 'triangle', 0.08); }
  function uiva() {
    if (est.modo !== 'jogo' || est.uivo < 1 || est.uivoT > 0) return false;
    est.uivo = 0; est.uivoT = 3.2; est.onda = 0; est.uivos++; est.flash = 1; somUivo();
    if (navigator.vibrate) try { navigator.vibrate([60, 40, 60]); } catch (e) {}
    return true;
  }
  // ---------- batida: resultado, passagem e continuar (spec do Muse, 13/12) ----------
  // Passagens da Estrada (banco do Muse, muse/entregas/2026-12-13-game-over-passagem-login.md). Gira sem repetir a última.
  var PASSAGENS = window.E6_PASSAGENS || [
    'A estrada não termina quando você bate. Ela só muda de música.',
    'Todo lobo já beijou o asfalto. O que importa é o uivo depois.',
    'A lua viu. Ela não conta pra ninguém, mas anota tudo no Bilhete.',
    'Disco que se quebra na estrada vira lenda na beira do caminho.',
    '666 quilômetros de ida. A volta é por sua conta.',
    'Quem corre com a matilha não anda sozinho nem no acostamento.'
  ];
  var SUBSTACK = 'https://awhuuu.substack.com/subscribe?utm_source=awhuuu-jogos&utm_medium=jogo&utm_campaign=estrada-666-carona';
  var PRECO_CONT = 15;
  function passagem() {
    var ult = +ls(K + 'passagem'), i;
    if (PASSAGENS.length < 2) i = 0; else do { i = Math.floor(Math.random() * PASSAGENS.length); } while (i === ult);
    ls(K + 'passagem', String(i)); return PASSAGENS[i];
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var GO = document.getElementById('e6-go');
  function batida() {
    est.modo = 'batida'; est.bt = 0; est.uivoT = 0; est.feitico = 0; est.placa = 0; est.aviso = null;
    motorDesliga(); if (trilha) trilha.pause();
    if (!GO) { fim(); return; }
    painelBatida();
  }
  function painelBatida() {
    var temCarona = ls(K + 'carona') === '1', PL = window.Palhetas, saldo = PL ? PL.estado().saldo : 0;
    var h = '<p class="e6-go-passagem">“' + esc(passagem()) + '”</p><div class="e6-go-botoes">' +
      '<button type="button" class="botao" data-go="denovo">Uivar e tentar de novo</button>';
    if (!est.continuou) {
      h += '<button type="button" class="botao contorno" data-go="carona">' + (temCarona ? 'Continuar com a carona da matilha' : 'Pedir carona à matilha') + '</button>';
      if (PL) h += '<button type="button" class="botao contorno" data-go="palhetas"' + (saldo < PRECO_CONT ? ' disabled' : '') + '>Continuar por ' + PRECO_CONT + ' palhetas' + (saldo < PRECO_CONT ? ' (faltam ' + (PRECO_CONT - saldo) + ')' : '') + '</button>';
    }
    h += '</div>';
    if (!est.continuou && !temCarona) h += '<form class="e6-go-carona" hidden novalidate>' +
      '<p class="miudo">Quem assina o Bilhete do Lobo (grátis, toda sexta) ganha uma carona por corrida: volta de onde bateu, com os discos, e 3 s sem poder se machucar.</p>' +
      '<label for="e6-go-email">Teu e-mail</label><input id="e6-go-email" type="email" autocomplete="email" inputmode="email" placeholder="voce@exemplo.com">' +
      '<p class="e6-go-erro" aria-live="polite"></p>' +
      '<div class="e6-go-botoes"><button type="submit" class="botao" data-go="assina">Assinar o Bilhete e continuar</button><button type="button" class="botao contorno" data-go="ja">Já assino, continuar</button></div>' +
      '<p class="miudo">“Assinar” abre o Substack numa aba nova para confirmar. Aqui no jogo o e-mail não fica guardado.</p></form>';
    h += '<p class="e6-go-rodape"><button type="button" class="e6-go-link" data-go="fim">Ver o resultado e o ranking</button></p>';
    GO.innerHTML = h; GO.hidden = false;
    var b = GO.querySelector('[data-go="denovo"]'); if (b) try { b.focus({ preventScroll: true }); } catch (e) {}
  }
  function fechaPainel() { if (GO) { GO.hidden = true; GO.innerHTML = ''; } }
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim()); }
  function continua(porta) {
    if (est.modo !== 'batida' || est.continuou) return false;
    if (porta === 'palhetas') { if (!window.Palhetas || !window.Palhetas.gasta('estrada-continuar', null, 'Continuar na Estrada 666')) return false; }
    est.continuou = porta; est.modo = 'jogo'; est.vidas = 1; est.inv = 3; est.tremor = 0; est.seq = 0;
    // abre a estrada à frente para a volta não ser injusta
    est.objs = est.objs.filter(function (o) { return o.d > 40; }); est.prox = Math.max(est.prox, 0.8);
    fechaPainel(); flutua('DE VOLTA À ESTRADA!', CX, H * 0.42, COR.osso);
    motorLiga(); if (trilha && !mudo) trilha.play().catch(function () {}); bip(330, 0.2, 'triangle');
    return true;
  }
  function tentaDeNovo() { if (est.modo !== 'batida') return; fechaPainel(); fim(true); comeca(); }
  if (GO) {
    GO.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-go]') : null; if (!b || b.disabled) return;
      var q = b.getAttribute('data-go'), f = GO.querySelector('.e6-go-carona');
      if (q === 'denovo') tentaDeNovo();
      else if (q === 'fim') { fechaPainel(); fim(); }
      else if (q === 'palhetas') continua('palhetas');
      else if (q === 'carona') {
        if (ls(K + 'carona') === '1') continua('carona');
        else if (f) { f.hidden = false; var inp = f.querySelector('input'); if (inp) inp.focus(); }
      } else if (q === 'ja' || q === 'assina') {
        e.preventDefault();
        var v = (GO.querySelector('#e6-go-email') || {}).value, er = GO.querySelector('.e6-go-erro');
        if (!emailOk(v)) { if (er) er.textContent = 'Confere o e-mail: falta alguma coisa.'; return; }
        if (q === 'assina') { try { window.open(SUBSTACK + '&email=' + encodeURIComponent(v.trim()), '_blank', 'noopener'); } catch (x) {} }
        ls(K + 'carona', '1'); continua('carona');
      }
    });
    GO.addEventListener('submit', function (e) { e.preventDefault(); var b = GO.querySelector('[data-go="assina"]'); if (b) b.click(); });
  }
  // fim da corrida. silencioso: tentar de novo direto (grava recorde, palhetas e ranking, sem abrir o resultado)
  function fim(silencioso) {
    est.modo = 'fim'; est.tf = 0; est.uivoT = 0; est.placa = 0; est.feitico = 0; est.aviso = null;
    fechaPainel(); motorDesliga(); if (trilha) trilha.pause();
    var p = pontos(), recAntes = recorde, novoRec = p > recorde;
    if (novoRec) { recorde = p; ls(K + "recorde", p); }
    // Palhetas (14/12): corrida que passou de pelo menos um trecho e durou 20 s ou mais paga 5 + 1 por disco (até +5);
    // recorde de verdade paga 10 (a primeira corrida da vida não conta como recorde: ela já ganha a "primeira partida").
    if (window.Palhetas) {
      var PL = window.Palhetas, ganhos = PL.partida('estrada-666', { silencio: true });
      if (est.tr >= 1 && est.t >= 20) ganhos.push(PL.ganha('estrada-corrida', { discos: est.discos, silencio: true }));
      if (novoRec && recAntes > 0) ganhos.push(PL.ganha('estrada-recorde', { silencio: true }));
      PL.resumo(ganhos);
    }
    est.final = { pontos: p, metros: metros(), discos: est.discos, uivos: est.uivos, tr: est.tr, novo: novoRec && p > 0 };
    if (silencioso) {
      if (window.AwKit && p > 0) window.AwKit.ranking.envia({ jogo: 'estrada-666', edicao: window.AwKit.semana(), pontos: p, resultado: TRECHOS[est.tr].nome }).then(recordeMatilha, function () {});
      return;
    }
    document.getElementById('e6-comp').hidden = false;
    var bv = document.getElementById('e6-video'); if (bv && podeGravar()) { bv.hidden = false; bv.disabled = false; bv.textContent = 'Gerar vídeo de 6 s'; bv.onclick = function () { gravaVideo(bv); }; }
    var box = document.getElementById('e6-fim');
    if (box && window.jogoFim) {
      box.innerHTML = '<p class="botoes"><button type="button" class="botao" id="e6-roleta">🎡 Girar a Roleta bônus</button></p><p class="botoes e6-ponte"><a class="botao" href="/jogos/">Ver os outros jogos</a> <a class="botao contorno" href="/cena/grande-florianopolis/">Conhecer os lugares de verdade, na Cena</a> <a class="botao contorno" href="' + (window.JOGO_PREVIA ? '/jogos/jukebox/previa/' : '/jogos/jukebox/') + '">Ouvir a trilha no Jukebox</a></p><div id="e6-social"></div>';
      if (window.AwKit && p > 0) {
        var rk = document.createElement('div'); box.insertBefore(rk, box.firstChild);
        window.AwKit.painelRanking(rk, { jogo: 'estrada-666', edicao: window.AwKit.semana(), titulo: 'Ranking da semana', unidade: 'pts', pontos: p, resultado: TRECHOS[est.tr].nome }).then(recordeMatilha);
      }
      var br = document.getElementById('e6-roleta'); if (br) br.onclick = function () { if (window.RoletaBonus) RoletaBonus.abrir(); };
      jogoFim(document.getElementById('e6-social'), { slug: 'estrada-666', texto: 'Fiz ' + p + ' pontos na Estrada 666 do Awhuuu!. Bate?', convite: 'Bateu o recorde? O cartão você baixa aqui mesmo. E toda sexta tem o Bilhete do Lobo, grátis, no teu e-mail, com o que saiu no site, os shows do fim de semana e os achados da semana.' });
    }
  }
  function comeca() {
    var cs = est.ceuX; novo(); est.ceuX = cs; est.modo = 'jogo'; fechaPainel();
    document.getElementById('e6-comp').hidden = true;
    var bv = document.getElementById('e6-video'); if (bv) bv.hidden = true;
    var sv = document.getElementById('e6-video-saida'); if (sv) { sv.hidden = true; sv.innerHTML = ''; }
    var boxF = document.getElementById('e6-fim'); if (boxF) boxF.innerHTML = '';
    if (trilha && !mudo) { trilha.currentTime = 0; trilha.play().catch(function () {}); }
    motorLiga(); bip(330, 0.2, 'triangle');
  }
  function cena() {
    ceu(); estrada(); bordas();
    est.objs.filter(function (o) { return o.d <= FAR; }).sort(function (a, b) { return b.d - a.d; }).forEach(objeto);
    fumaca(); motoJogador(); faiscas(); linhasVel(); efeitoUivo(); textos();
    if (est.flash > 0) { g.fillStyle = est.feitico > 0 ? 'rgba(154,44,255,' + (est.flash * 0.3) + ')' : 'rgba(213,6,12,' + (est.flash * 0.25) + ')'; g.fillRect(0, 0, W, H); }
  }
  function desenha() {
    cena();
    if (est.modo === 'jogo' && est.placa > 0) placa();
    if (est.modo === 'jogo' || est.modo === 'pausa') hud();
    if (est.modo === 'inicio') telaInicio();
    if (est.modo === 'pausa') telaPausa();
    if (est.modo === 'batida') telaBatida();
    if (est.modo === 'fim') telaFim();
  }
  var ult = performance.now();
  function laco(agora) {
    var dt = Math.min(0.05, Math.max(0, (agora - ult) / 1000)); ult = agora;
    passo(dt); desenha(); requestAnimationFrame(laco);
  }
  requestAnimationFrame(laco);

  // ---------- vídeo de 6 s (9:16) para compartilhar ----------
  var DUR = 6;
  function podeGravar() { return !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream); }
  function gravaVideo(btn) {
    var vc = document.createElement('canvas'); vc.width = W; vc.height = H;
    var vg = vc.getContext('2d'), mime = '';
    ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].some(function (m) { try { if (MediaRecorder.isTypeSupported(m)) { mime = m; return true; } } catch (e) {} return false; });
    var rec;
    try { rec = new MediaRecorder(vc.captureStream(30), mime ? { mimeType: mime, videoBitsPerSecond: 3000000 } : {}); }
    catch (e) { btn.textContent = 'Este navegador não grava vídeo'; btn.disabled = true; return; }
    var partes = [], F = est.final;
    rec.ondataavailable = function (e) { if (e.data && e.data.size) partes.push(e.data); };
    rec.onstop = function () {
      var tipo = (rec.mimeType || mime || 'video/webm').split(';')[0], ext = /mp4/.test(tipo) ? 'mp4' : 'webm';
      entregaVideo(new Blob(partes, { type: tipo }), ext, btn);
    };
    btn.disabled = true; btn.textContent = 'Gravando o vídeo…';
    var ve = { modo: 'video', t: 0, vel: 70, dist: TRECHOS[F.tr].m * 10 + 50, discos: F.discos, vidas: 0, lane: 0, x: 0, objs: [], inv: 0, tremor: 0, faiscas: [], fumaca: [], tr: F.tr, trAnt: F.tr, fade: 1, placa: 0, curva: 0, ceuX: 0, uivo: 0, uivoT: 0, flash: 0, tf: 0 };
    var t0 = performance.now();
    rec.start(250);
    (function quadro() {
      var t = (performance.now() - t0) / 1000;
      quadroVideo(vg, Math.min(t, DUR), F, ve);
      if (t < DUR) requestAnimationFrame(quadro); else setTimeout(function () { rec.stop(); }, 120);
    })();
  }
  function quadroVideo(vg, t, F, ve) {
    var sg = g, se = est; g = vg; est = ve;
    ve.t = t; ve.dist = TRECHOS[F.tr].m * 10 + 50 + t * 260; ve.curva = Math.sin(t * 0.9) * 0.7; ve.ceuX = -Math.cos(t * 0.9) * 60;
    ve.x = Math.sin(t * 1.6) * 0.7; ve.lane = ve.x + Math.cos(t * 1.6) * 0.3;
    ve.uivoT = t > 3.4 && t < 4.9 ? 3.2 - (t - 3.4) * 2 : 0;
    ceu(); estrada(); bordas();
    var ob = [];
    for (var k = 0; k < 6; k++) ob.push({ tipo: k % 4 === 3 ? 'palheta' : 'disco', lane: [-1, 0, 1][k % 3], d: FAR - ((t * 60 + k * 21) % (FAR + 6)), giro: t * 4 + k });
    ob.sort(function (a, b) { return b.d - a.d; }).forEach(objeto);
    motoJogador(); efeitoUivo();
    g.textAlign = 'center';
    // 0–1,6 s: nome do jogo; 1,2–4,5 s: pontos subindo; 4,3–6 s: desafio e endereço
    var a1 = Math.min(1, t * 3) * Math.min(1, (1.8 - t) * 4);
    if (a1 > 0) { g.save(); g.globalAlpha = a1; g.fillStyle = 'rgba(10,10,10,.6)'; g.fillRect(0, H * 0.12, W, 130); g.fillStyle = COR.osso; cabe('ESTRADA 666', CX, H * 0.12 + 92, W - 60, 90, F_ANTON); g.restore(); }
    var a2 = Math.min(1, (t - 1.2) * 4) * Math.min(1, (4.6 - t) * 4);
    if (a2 > 0) {
      g.save(); g.globalAlpha = a2; g.fillStyle = 'rgba(10,10,10,.72)'; g.fillRect(0, H * 0.1, W, 250);
      g.fillStyle = COR.sangue; cabe(Math.round(F.pontos * suave((t - 1.2) / 1.6)).toLocaleString('pt-BR'), CX, H * 0.1 + 140, W - 60, 140, F_ANTON);
      g.fillStyle = COR.osso; g.font = '28px ' + F_STENCIL; g.fillText(F.novo ? 'PONTOS · NOVO RECORDE' : 'PONTOS', CX, H * 0.1 + 186);
      g.fillStyle = COR.sepia; cabe(F.metros + ' m até ' + TRECHOS[F.tr].nome, CX, H * 0.1 + 226, W - 60, 22, F_MONO);
      g.restore();
    }
    var a3 = Math.min(1, (t - 4.4) * 4);
    if (a3 > 0) {
      g.save(); g.globalAlpha = a3; g.fillStyle = 'rgba(10,10,10,.8)'; g.fillRect(0, 0, W, H);
      g.fillStyle = COR.osso; cabe('BATE?', CX, H * 0.36, W - 60, 120, F_ANTON);
      g.fillStyle = COR.sangue; cabe(F.pontos.toLocaleString('pt-BR') + ' PONTOS NA ESTRADA 666', CX, H * 0.36 + 60, W - 60, 30, F_STENCIL);
      g.fillStyle = COR.sepia; cabe('awhuuu.com.br/jogos', CX, H * 0.36 + 120, W - 60, 30, F_MONO);
      g.fillStyle = COR.osso; cabe('AWHUUU!', CX, H * 0.82, W - 60, 56, F_ANTON);
      g.restore();
    }
    g = sg; est = se;
  }
  function entregaVideo(blob, ext, btn) {
    var nome = 'awhuuu-estrada-666.' + ext, url = URL.createObjectURL(blob);
    var saida = document.getElementById('e6-video-saida');
    if (saida) {
      saida.hidden = false;
      saida.innerHTML = '<video src="' + url + '" autoplay muted loop playsinline></video><p class="botoes"><a class="botao" href="' + url + '" download="' + nome + '">Baixar o vídeo (.' + ext + ')</a></p>' +
        (ext === 'webm' ? '<p class="miudo">Este navegador grava em .webm. TikTok e Instagram costumam aceitar; se não aceitarem, grave de novo pelo celular.</p>' : '');
    }
    var arq = null; try { arq = new File([blob], nome, { type: blob.type }); } catch (e) {}
    if (arq && navigator.canShare && navigator.canShare({ files: [arq] })) {
      btn.disabled = false; btn.textContent = 'Compartilhar o vídeo';
      btn.onclick = function () { navigator.share({ files: [arq], text: 'Fiz ' + est.final.pontos + ' pontos na Estrada 666 do Awhuuu!. Bate? ' + location.origin + '/jogos/estrada-666/' }).catch(function () {}); };
    } else { btn.disabled = false; btn.textContent = 'Gerar de novo'; btn.onclick = function () { gravaVideo(btn); }; }
  }

  // ---------- controles ----------
  function muda(l) { if (est.modo !== 'jogo') return; est.lane = Math.max(-1, Math.min(1, est.lane + l)); }
  function acao() {
    if (est.modo === 'inicio') comeca();
    else if (est.modo === 'fim') { if (est.tf > 1.2) comeca(); }
    else if (est.modo === 'batida') { if (est.bt > 0.8) tentaDeNovo(); }
    else if (est.modo === 'pausa') { est.modo = 'jogo'; motorLiga(); if (trilha && !mudo) trilha.play().catch(function () {}); }
  }
  document.addEventListener('keydown', function (e) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' ', 'a', 'd', 'w', 'A', 'D', 'W'].indexOf(e.key) < 0) return;
    var ae = document.activeElement; if (ae && (/INPUT|TEXTAREA|SELECT/.test(ae.tagName) || (est.modo === 'batida' && ae.tagName === 'BUTTON'))) return;
    e.preventDefault();
    if (est.modo !== 'jogo') { acao(); return; }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') muda(-1);
    else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') muda(1);
    else uiva();
  });
  cv.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    if (est.modo === 'batida') return;
    if (est.modo !== 'jogo') { acao(); return; }
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
    // com o Uivo cheio, tocar no lobo (meio de baixo da tela) solta o uivo
    if (est.uivo >= 1 && y > H * 0.6 && Math.abs(x - (CX + est.x * LANE)) < 110 && uiva()) return;
    muda(x < W / 2 ? -1 : 1);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && est.modo === 'jogo') { est.modo = 'pausa'; motorDesliga(); if (trilha) trilha.pause(); } });
  var bm = document.getElementById('e6-som');
  function rotuloSom() { if (bm) bm.textContent = mudo ? 'Som: desligado' : 'Som: ligado'; }
  rotuloSom();
  if (bm) bm.onclick = function () {
    mudo = !mudo; rotuloSom(); ls('awhuuu-e6-mudo', mudo ? '1' : '0');
    if (mudo) { motorDesliga(); if (trilha) trilha.pause(); }
    else if (est.modo === 'jogo') { motorLiga(); if (trilha) trilha.play().catch(function () {}); }
  };
  document.getElementById('e6-comp').onclick = function () {
    var F = est.final || { pontos: pontos(), metros: metros(), discos: est.discos, tr: est.tr };
    cartaoAwhuuu({ img: '/img/capas/rota-666.webp', rotulo: 'ESTRADA 666', titulo: F.pontos + ' PONTOS', linha: F.metros + ' metros e ' + F.discos + ' discos, até ' + TRECHOS[F.tr].nome.toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); }) + '.', arquivo: 'awhuuu-estrada-666.png', texto: 'Fiz ' + F.pontos + ' pontos na Estrada 666 do Awhuuu!. Bate?', url: location.origin + '/jogos/estrada-666/' });
  };
  // recorde da matilha na semana, em cima da tela
  function recordeMatilha() {
    var el = document.getElementById('e6-matilha'); if (!el || !window.AwKit) return;
    window.AwKit.ranking.top('estrada-666', window.AwKit.semana(), 1).then(function (r) {
      var x = r && r[0];
      el.textContent = x ? 'Recorde da matilha nesta semana: ' + Number(x.pontos).toLocaleString('pt-BR') + ' pontos, de ' + (x.apelido || 'Lobo anônimo') + '.' : 'Ninguém correu esta semana ainda. O recorde da matilha pode ser seu.';
    }).catch(function () { el.textContent = ''; });
  }
  recordeMatilha();
  // para testes
  window.__E6 = { est: function () { return est; }, passo: passo, desenha: desenha, uiva: uiva, fim: fim, comeca: comeca, batida: batida, continua: continua, tentaDeNovo: tentaDeNovo, gera: gera, PADROES: PADROES, PASSAGENS: PASSAGENS, TRECHOS: TRECHOS, quadroVideo: quadroVideo };
})();
