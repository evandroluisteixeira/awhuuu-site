// Roleta da Matilha (14/12/2026, Muse) — ideia do Evandro: movimentar as palhetas.
// Roda de 12 casas: os 5 do núcleo (2x cada), a Lua Cheia (prêmio grande) e a Caveira (a casa ri).
// Aposta sai pela TABELA_GASTO (roleta-5/10/20, consumo) e o prêmio entra por ganha('roleta-premio'),
// ou seja: o prêmio respeita o teto de ganhos do dia, como em todos os jogos. A roda é um ralo
// gentil: os pagamentos ficam abaixo da probabilidade justa — a casa cobra o pedágio.
(function () {
  "use strict";
  var box = document.getElementById("rol");
  if (!box) return;
  var P = window.Palhetas;
  function mudo() { try { return localStorage.getItem("awhuuu-som") === "0"; } catch (e) { return false; } }

  var SEG = [
    { k: "lobo", nome: "Lobo", cor: "osso", img: "/img/personagens/lobo-vinil-lua.webp" },
    { k: "vampira", nome: "Vampira", cor: "vermelho", img: "/img/personagens/vampira-loja-de-discos.webp" },
    { k: "criatura", nome: "Criatura", cor: "osso", img: "/img/personagens/criatura-fitas.webp" },
    { k: "bruxa", nome: "Bruxa", cor: "vermelho", img: "/img/personagens/bruxa.webp" },
    { k: "morto", nome: "Morto-Vivo", cor: "osso", img: "/img/personagens/morto-vivo.webp" },
    { k: "lua", nome: "Lua Cheia", cor: "lua", img: "" },
    { k: "criatura", nome: "Criatura", cor: "osso", img: "/img/personagens/criatura-fitas.webp" },
    { k: "bruxa", nome: "Bruxa", cor: "vermelho", img: "/img/personagens/bruxa.webp" },
    { k: "lobo", nome: "Lobo", cor: "osso", img: "/img/personagens/lobo-vinil-lua.webp" },
    { k: "vampira", nome: "Vampira", cor: "vermelho", img: "/img/personagens/vampira-loja-de-discos.webp" },
    { k: "morto", nome: "Morto-Vivo", cor: "osso", img: "/img/personagens/morto-vivo.webp" },
    { k: "caveira", nome: "Caveira", cor: "caveira", img: "" }
  ];
  var CORES = { osso: "#F4D49A", vermelho: "#D5060C", lua: "#D99E62", caveira: "#17130E" };
  var ALVOS = [
    { k: "lobo", nome: "Lobo", paga: "4×", img: "/img/personagens/lobo-vinil-lua.webp" },
    { k: "vampira", nome: "Vampira", paga: "4×", img: "/img/personagens/vampira-loja-de-discos.webp" },
    { k: "criatura", nome: "Criatura", paga: "4×", img: "/img/personagens/criatura-fitas.webp" },
    { k: "bruxa", nome: "Bruxa", paga: "4×", img: "/img/personagens/bruxa.webp" },
    { k: "morto", nome: "Morto-Vivo", paga: "4×", img: "/img/personagens/morto-vivo.webp" },
    { k: "osso", nome: "Osso (6 casas)", paga: "1,5×", img: "" },
    { k: "vermelho", nome: "Vermelho (4 casas)", paga: "2×", img: "" },
    { k: "lua", nome: "Lua Cheia (1 casa)", paga: "10×", img: "" }
  ];
  var est = { ficha: 10, alvo: null, girando: false, rot: 0 };

  // ---------- som inventado (WebAudio): cliques da roda e fanfarras curtas ----------
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === "suspended") AC.resume(); return AC; }
  function clique() {
    if (mudo()) return; var c = ac(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain(); o.type = "square"; o.frequency.value = 1900;
    g.gain.setValueAtTime(0.05, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.03);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.035);
  }
  function fanfarra(notas, tipo, vol) {
    if (mudo()) return; var c = ac(); if (!c) return;
    notas.forEach(function (f, i) {
      var o = c.createOscillator(), g = c.createGain(); o.type = tipo || "triangle"; o.frequency.value = f;
      var t = c.currentTime + i * 0.11;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.32);
    });
  }

  // ---------- a roda em SVG ----------
  function fatia(i) {
    var a0 = (i * 30 - 90) * Math.PI / 180, a1 = ((i + 1) * 30 - 90) * Math.PI / 180, R = 250, cx = 260, cy = 260;
    var x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
    return "M" + cx + "," + cy + " L" + x0.toFixed(1) + "," + y0.toFixed(1) + " A" + R + "," + R + " 0 0 1 " + x1.toFixed(1) + "," + y1.toFixed(1) + " Z";
  }
  function rodaSVG() {
    var s = '<svg id="rol-roda" viewBox="0 0 520 520" role="img" aria-label="Roda da Roleta da Matilha">';
    SEG.forEach(function (g, i) {
      s += '<path d="' + fatia(i) + '" fill="' + CORES[g.cor] + '" stroke="#0A0A0A" stroke-width="3"/>';
    });
    SEG.forEach(function (g, i) {
      var am = (i * 30 + 15 - 90) * Math.PI / 180, cx = 260, cy = 260, r = 178;
      var x = cx + r * Math.cos(am), y = cy + r * Math.sin(am);
      if (g.img) {
        s += '<clipPath id="rc' + i + '"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="30"/></clipPath>' +
          '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="32" fill="#0A0A0A"/>' +
          '<image href="' + g.img + '" x="' + (x - 30).toFixed(1) + '" y="' + (y - 30).toFixed(1) + '" width="60" height="60" clip-path="url(#rc' + i + ')" preserveAspectRatio="xMidYMid slice"/>';
      } else {
        s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="32" fill="#0A0A0A"/>' +
          '<text x="' + x.toFixed(1) + '" y="' + (y + 6).toFixed(1) + '" text-anchor="middle" font-family="Space Mono, monospace" font-size="15" font-weight="bold" fill="' + (g.k === "lua" ? "#D99E62" : "#F4D49A") + '">' + (g.k === "lua" ? "LUA" : "☠") + '</text>';
      }
    });
    s += '<circle cx="260" cy="260" r="62" fill="#0A0A0A" stroke="#D99E62" stroke-width="3"/>' +
      '<image href="/img/palheta.svg" x="228" y="228" width="64" height="64"/></svg>';
    return s;
  }

  // --- missões do dia (v2, 14/12/2026): propósito e recompensa além do prêmio ---
  function leLS(k, pad) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? pad : v; } catch (e) { return pad; } }
  function guardaLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var MISSOES = [
    { k: "personagem", nome: "Acertar um personagem", valor: 10 },
    { k: "giros", nome: "Girar 5 vezes hoje", valor: 15, meta: 5 },
    { k: "lua", nome: "Parar na Lua Cheia", valor: 25 }
  ];
  function diaBR() { return new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); }
  function missoes() {
    var m = leLS("awhuuu-roleta-missoes", null);
    if (!m || m.dia !== diaBR()) m = { dia: diaBR(), giros: 0, personagem: false, lua: false, pagas: {} };
    return m;
  }
  function missoesHTML() {
    var m = missoes();
    return '<div class="rol-missoes" id="rol-missoes"><p class="rol-rotulo">Missões de hoje (pagam em palhetas)</p>' +
      MISSOES.map(function (ms) {
        var feita = !!m.pagas[ms.k];
        var prog = ms.k === "giros" ? Math.min(m.giros, ms.meta) + "/" + ms.meta : (ms.k === "personagem" ? (m.personagem ? "1/1" : "0/1") : (m.lua ? "1/1" : "0/1"));
        return '<p class="rol-missao' + (feita ? " feita" : "") + '"><span>' + (feita ? "✓ " : "") + ms.nome + '</span><span class="rol-missao-prog">' + prog + '</span><b>+' + ms.valor + '</b></p>';
      }).join("") + '</div>';
  }
  function pintaMissoes() { var el = document.getElementById("rol-missoes"); if (el) el.outerHTML = missoesHTML(); }
  function registraMissoes(seg, premio) {
    var m = missoes(); m.giros++;
    if (seg.k === "lua") m.lua = true;
    if (premio > 0 && seg.k === est.alvo) m.personagem = true;
    var novas = [];
    MISSOES.forEach(function (ms) {
      if (m.pagas[ms.k]) return;
      var ok = ms.k === "giros" ? m.giros >= ms.meta : ms.k === "personagem" ? m.personagem : m.lua;
      if (ok) { m.pagas[ms.k] = 1; novas.push(ms); }
    });
    guardaLS("awhuuu-roleta-missoes", m);
    return novas;
  }
  // --- música de bar: começa no primeiro toque, abaixa durante o giro ---
  var musica = null;
  function comecaMusica() {
    if (musica || mudo()) return;
    try { musica = new Audio("/audio/roleta-bar.mp3"); musica.loop = true; musica.volume = 0.22; var pr = musica.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  document.addEventListener("pointerdown", comecaMusica);

  function monta() {
    box.innerHTML =
      '<div class="rol-palco"><div class="rol-marcador" aria-hidden="true"></div><div id="rol-gira">' + rodaSVG() + '</div></div>' +
      '<p class="rol-resultado" id="rol-resultado" aria-live="polite">① Escolhe a ficha ② escolhe onde apostar ③ gira. Aqui palheta vira mais palheta: é o caixa pra juntar o que a Vitrine pede.</p>' +
      '<div class="rol-painel">' +
        '<p class="rol-rotulo">Ficha</p><p class="rol-fichas">' +
          [5, 10, 20].map(function (v) { return '<button type="button" class="rol-ficha" data-v="' + v + '"' + (est.ficha === v ? " aria-pressed=\"true\"" : "") + '>' + v + '</button>'; }).join("") + '</p>' +
        '<p class="rol-rotulo">Aposta (o número é o que volta se acertar)</p><div class="rol-alvos">' +
          ALVOS.map(function (a) {
            return '<button type="button" class="rol-alvo" data-k="' + a.k + '">' + (a.img ? '<img src="' + a.img + '" alt="" width="34" height="34">' : '<span class="rol-alvo-ic ' + a.k + '"></span>') + '<span>' + a.nome + '</span><b>' + a.paga + '</b></button>';
          }).join("") + '</div>' +
        '<p class="rol-acoes"><button type="button" class="botao rol-girar" id="rol-girar">Girar a roda</button> <button type="button" class="botao contorno" id="rol-girar3">Girar ×3</button> <button type="button" class="botao contorno" id="rol-dobra">Dobrar a ficha</button></p>' +
        '<p class="rol-presets"><span class="rol-rotulo">Aposta rápida:</span> <button type="button" class="rol-pre" data-pre="lobo">Tudo no Lobo</button> <button type="button" class="rol-pre" data-pre="lua">Na Lua (10×)</button> <button type="button" class="rol-pre" data-pre="vermelho">No vermelho (2×)</button></p>' +
        '<div class="rol-meta" id="rol-meta"></div>' +
        '<div class="rol-possib" id="rol-possib"></div>' +
        '<p class="rol-hist" id="rol-hist"></p>' +
        '<p class="miudo" id="rol-aviso"></p>' +
      '</div>' +
      missoesHTML() +
      '<details class="rol-regras"><summary>Como funciona</summary><ul>' +
      '<li>A roda tem 12 casas: os cinco da matilha aparecem duas vezes cada, a <b>Lua Cheia</b> uma, a <b>Caveira</b> uma.</li>' +
      '<li>Apostar num personagem paga <b>4×</b> a ficha; no <b>osso</b> (6 casas), <b>1,5×</b>; no <b>vermelho</b> (4 casas), <b>2×</b>; na <b>Lua Cheia</b>, <b>10×</b>.</li>' +
      '<li>Os pagamentos ficam um pouco abaixo da chance justa: é o pedágio da casa, que faz as palhetas circularem sem inflacionar.</li>' +
      '<li>Prêmio entra como ganho de jogo: vale o <b>teto de 60 palhetas de ganho por dia</b> do site. Palheta não se compra — só se ganha jogando.</li>' +
      '<li><b>Pra que serve:</b> é o único lugar onde palheta vira mais palheta — o atalho (com risco) pra juntar o que a Vitrine pede: gibi (45), ficha completa (30) e arte da casa (20). As <b>missões do dia</b> pagam bônus por jogar.</li>' +
      '</ul></details>';
    box.querySelectorAll(".rol-ficha").forEach(function (b) { b.onclick = function () { est.ficha = +b.dataset.v; monta(); }; });
    box.querySelectorAll(".rol-alvo").forEach(function (b) { b.onclick = function () { est.alvo = b.dataset.k; box.querySelectorAll(".rol-alvo").forEach(function (x) { x.classList.toggle("sel", x === b); }); atualiza(); }; });
    document.getElementById("rol-girar").onclick = function () { girar(); };
    document.getElementById("rol-girar3").onclick = function () { girarSerie(3); };
    document.getElementById("rol-dobra").onclick = function () { est.ficha = est.ficha === 5 ? 10 : est.ficha === 10 ? 20 : 5; monta(); };
    box.querySelectorAll(".rol-pre").forEach(function (b) { b.onclick = function () { est.alvo = b.dataset.pre; if (!P.pode("roleta-" + est.ficha)) est.ficha = 5; monta(); }; });
    atualiza();
  }
  var historico = [], maiorPremio = 0;
  function atualiza() {
    var btn = document.getElementById("rol-girar"), av = document.getElementById("rol-aviso");
    if (!btn) return;
    var item = "roleta-" + est.ficha;
    var saldoOk = P && P.pode(item);
    btn.disabled = est.girando || !est.alvo || !saldoOk;
    var b3 = document.getElementById("rol-girar3"); if (b3) b3.disabled = btn.disabled;
    av.textContent = !P ? "" : !saldoOk ? "Palhetas insuficientes pra essa ficha — baixa a ficha ou enche a carteira nos outros jogos." : !est.alvo ? "Falta escolher onde apostar." : "";
    var meta = document.getElementById("rol-meta");
    if (meta && P) {
      var saldo = P.saldo(), precoGibi = P.preco("quadrinho-cap") || 45;
      meta.innerHTML = saldo >= precoGibi
        ? "<b>Sua meta:</b> o capítulo do gibi (" + precoGibi + ") já tá pago com suas " + saldo + " palhetas. A roleta agora é só pela emoção."
        : "<b>Sua meta:</b> juntar " + precoGibi + " palhetas pro capítulo do gibi. Você tem " + saldo + " — faltam " + (precoGibi - saldo) + ". Cada giro pode te deixar mais perto (ou mais longe).";
    }
    var pos = document.getElementById("rol-possib");
    if (pos) {
      if (!est.alvo) pos.innerHTML = "<b>O que pode acontecer:</b> a Lua Cheia paga <b>10×</b> a ficha; um personagem, <b>4×</b>; o vermelho, <b>2×</b>; o osso, <b>1,5×</b>. E a Caveira leva a ficha.";
      else {
        var melhor = premioDe(est.alvo, { k: "lua", cor: "lua" }, est.ficha);
        var seu = null;
        SEG.forEach(function (s) { var v = premioDe(est.alvo, s, est.ficha); if (v > 0 && (seu === null || v < seu)) seu = v; });
        pos.innerHTML = "<b>Com essa aposta:</b> acertando, volta <b>" + (seu || 0) + " palhetas</b>" + (melhor > (seu || 0) ? " — e se a sorte for grande, até <b>" + melhor + "</b>" : "") + ". Errando, a ficha fica na casa.";
      }
    }
    var hist = document.getElementById("rol-hist");
    if (hist) hist.textContent = historico.length ? "Últimos giros: " + historico.slice(-6).join(" · ") + (maiorPremio > 0 ? " — maior prêmio da sessão: +" + maiorPremio : "") : "";
  }
  function premioDe(alvo, seg, ficha) {
    if (alvo === "lua") return seg.k === "lua" ? ficha * 10 : 0;
    if (alvo === "osso") return seg.cor === "osso" ? Math.floor(ficha * 1.5) : 0;
    if (alvo === "vermelho") return seg.cor === "vermelho" ? ficha * 2 : 0;
    return seg.k === alvo ? ficha * 4 : 0;
  }
  function girarSerie(n) { est.serie = Math.max(0, n - 1); girar(); }
  function girar() {
    if (est.girando || !est.alvo || !P) return;
    var item = "roleta-" + est.ficha;
    var res = document.getElementById("rol-resultado");
    var CS = window.ContaSync;
    if (CS && CS.logado()) {
      // Com conta, quem sorteia e paga é o servidor (girar_roleta, 0006). A roda só anima até a casa sorteada.
      if (!P.pode(item)) { atualiza(); return; }
      est.girando = true; atualiza(); if (musica) musica.volume = 0.07;
      res.textContent = "A roda gira…";
      CS.girar(est.ficha, est.alvo).then(function (d) {
        if (!d || !d.ok) {
          est.girando = false; est.serie = 0; if (musica) musica.volume = 0.22;
          res.textContent = d && d.motivo === "teto-do-dia" ? "O teto de ganhos de hoje já fechou: a roda descansa até amanhã, e sua ficha ficou com você."
            : "A roda emperrou e nenhuma palheta saiu. Tenta de novo em um instante.";
          atualiza(); return;
        }
        anima(d.casa, { premio: d.premio, pago: d.pago });
      }, function () {
        est.girando = false; est.serie = 0; if (musica) musica.volume = 0.22;
        res.textContent = "Sem conexão com a sua conta agora: nenhuma palheta saiu. Tenta de novo em um instante.";
        atualiza();
      });
      return;
    }
    if (!P.gasta(item)) { atualiza(); return; }
    est.girando = true; atualiza(); if (musica) musica.volume = 0.07;
    res.textContent = "A roda gira…";
    anima(Math.floor(Math.random() * 12), null);
  }
  // servidor: { premio, pago } quando a conta sorteou; null quando o sorteio foi no aparelho.
  function anima(idx, servidor) {
    var seg = SEG[idx];
    var centro = idx * 30 + 15;
    var alvoRot = Math.ceil((est.rot + 1) / 360) * 360 + 360 * 5 + (360 - centro);
    var ini = est.rot, delta = alvoRot - ini, t0 = null, DUR = 5200, ultimoSeg = -1;
    var giraEl = document.getElementById("rol-gira");
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / DUR), e = 1 - Math.pow(1 - p, 5);
      var rot = ini + delta * e; est.rot = rot;
      giraEl.style.transform = "rotate(" + rot + "deg)";
      var s = Math.floor(((rot % 360) + 360) % 360 / 30);
      if (s !== ultimoSeg) {
        ultimoSeg = s; clique();
        var segAtual = SEG[(12 - s) % 12];
        giraEl.classList.toggle("rol-brilha", !!(segAtual && premioDe(est.alvo, segAtual, est.ficha) > 0));
        if (p > 0.86) giraEl.classList.add("rol-quase");
      }
      if (p < 1) requestAnimationFrame(passo); else fim(idx, seg, servidor);
    }
    requestAnimationFrame(passo);
  }
  function fim(idx, seg, servidor) {
    est.girando = false;
    var res = document.getElementById("rol-resultado");
    var premio = premioDe(est.alvo, seg, est.ficha), pago = 0, teto = false;
    if (servidor) {
      premio = servidor.premio; pago = servidor.pago; teto = pago < premio;
      if (pago > 0) P.aviso("+" + pago, "Prêmio da Roleta da Matilha", teto);
    } else if (premio > 0) {
      var r = P.ganha("roleta-premio", { valor: premio, rotulo: "Prêmio da Roleta da Matilha" });
      pago = r && r.pago ? r.pago : 0; teto = pago < premio;
    }
    if (seg.k === "lua") { try { localStorage.setItem("awhuuu-roleta-lua", "1"); } catch (e) {} fanfarra([523, 659, 784, 1046], "triangle", 0.14); }
    else if (pago > 0) fanfarra([659, 831, 988], "triangle", 0.12);
    else fanfarra([220, 165], "sawtooth", 0.05);
    var txt;
    if (seg.k === "caveira") txt = "Caveira. A casa ri por último — dessa vez. As " + est.ficha + " palhetas ficaram no cemitério.";
    else if (pago > 0) txt = "Parou em " + seg.nome + "! +" + pago + " palhetas pra sua carteira." + (teto ? " (O teto de ganhos do dia aparou o prêmio.)" : "");
    else if (premio > 0) txt = "Parou em " + seg.nome + " e você acertou — mas o teto de ganhos do dia já fechou, então o prêmio não entrou. Volta amanhã.";
    else txt = "Parou em " + seg.nome + ". Não foi dessa vez — a roda continua girando pra quem tiver ficha.";
    var novas = registraMissoes(seg, premio);
    if (novas.length) {
      var bonus = 0;
      novas.forEach(function (ms) { var r = P.ganha("roleta-missao", { valor: ms.valor, rotulo: "Missão da Roleta: " + ms.nome }); if (r && r.pago) bonus += r.pago; });
      txt += " Missão cumprida: " + novas.map(function (ms) { return ms.nome; }).join(" · ") + (bonus > 0 ? " (+" + bonus + " palhetas de bônus)." : " (bônus aparado pelo teto do dia).");
      fanfarra([784, 988, 1175], "triangle", 0.12);
    }
    historico.push(seg.nome + (pago > 0 ? " (+" + pago + ")" : ""));
    if (pago > maiorPremio) maiorPremio = pago;
    var palcoEl = document.querySelector(".rol-palco");
    if (pago > 0 && palcoEl) {
      palcoEl.classList.remove("rol-flash"); void palcoEl.offsetWidth; palcoEl.classList.add("rol-flash");
      for (var i = 0; i < 12; i++) {
        var sp = document.createElement("span"); sp.className = "rol-particula"; sp.textContent = "♪";
        sp.style.setProperty("--dx", (Math.random() * 220 - 110) + "px");
        sp.style.setProperty("--dy", (Math.random() * -160 - 30) + "px");
        sp.style.left = "50%"; sp.style.top = "46%";
        palcoEl.appendChild(sp); (function (el) { setTimeout(function () { el.remove(); }, 1300); })(sp);
      }
    }
    if (seg.k === "caveira" && palcoEl) { palcoEl.classList.remove("rol-treme"); void palcoEl.offsetWidth; palcoEl.classList.add("rol-treme"); }
    var giraEl2 = document.getElementById("rol-gira"); if (giraEl2) giraEl2.classList.remove("rol-brilha", "rol-quase");
    if (seg.k !== "lua" && (SEG[(idx + 1) % 12].k === "lua" || SEG[(idx + 11) % 12].k === "lua") && est.alvo === "lua") txt += " POR UM TRIZ: a Lua passou raspando!";
    pintaMissoes();
    if (musica) musica.volume = 0.22;
    if (est.serie > 0) { est.serie--; if (P.pode("roleta-" + est.ficha)) setTimeout(girar, 1100); else est.serie = 0; }
    res.textContent = txt;
    if (P && P.partida) P.partida("roleta-matilha", {});
    atualiza();
  }
  monta();
})();
