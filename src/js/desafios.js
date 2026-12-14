// Desafios da Copa (14/12/2026, Muse) — a Copa sem calendário, como o Evandro pediu:
// prateleira de desafios temáticos, cada um jogável a qualquer hora, numa sentada só.
// A chave inteira (16 discos) se joga duelo a duelo até sobrar O SEU favorito, com a
// Vampira apresentando, música de tensão, sons de voto e cartão compartilhável no fim.
// Estado no aparelho: awhuuu-desafio-<slug>; os votos por duelo vão pra awhuuu-copa-d-<slug>
// (é o que alimenta o selo Eleitor, como na Copa antiga).
(function () {
  "use strict";
  var D = window.DESAFIOS, CAPAS = window.CAPAS || {}, VOZ = window.COPA_VOZ || {};
  if (!D || !D.length) return;
  function mudo() { try { return localStorage.getItem("awhuuu-som") === "0"; } catch (e) { return false; } }
  function le(k, pad) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? pad : v; } catch (e) { return pad; } }
  function guarda(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function e_(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function capa(d, tam) { var u = d && d.spotify && CAPAS[d.spotify]; return u ? '<img src="' + u + '" alt="Capa de ' + e_(d.disco) + '" width="' + tam + '" height="' + tam + '" loading="lazy">' : ""; }
  function nomeFase(n) { return n === 2 ? "A grande final" : n === 4 ? "Semifinal" : n === 8 ? "Quartas de final" : n === 16 ? "Oitavas de final" : "Duelo"; }

  // ---------- sons ----------
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === "suspended") AC.resume(); return AC; }
  function nota(f, t0, d, g, tipo) { var c = ac(); if (!c) return; var o = c.createOscillator(), gn = c.createGain(); o.type = tipo || "triangle"; o.frequency.value = f; var t = c.currentTime + t0; gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(gn); gn.connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
  function somVoto() { if (mudo()) return; nota(180, 0, 0.12, 0.20, "square"); nota(660, 0.05, 0.18, 0.10); nota(880, 0.12, 0.22, 0.08); }
  function somFanfarra() { if (mudo()) return; [523, 659, 784, 1046, 784, 1046].forEach(function (f, i) { nota(f, i * 0.13, 0.34, 0.12); }); nota(262, 0, 0.8, 0.06, "sawtooth"); }
  var tensao = null, vozAtual = null;
  function comecaTensao() { if (tensao || mudo()) return; try { tensao = new Audio("/audio/copa-tensao.mp3"); tensao.loop = true; tensao.volume = 0.30; var p = tensao.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function falaVoz(chave) { var u = VOZ[chave]; if (!u || mudo()) return; try { if (vozAtual) vozAtual.pause(); vozAtual = new Audio(u); vozAtual.volume = 1.0; if (tensao) tensao.volume = 0.10; vozAtual.onended = function () { if (tensao) tensao.volume = 0.30; }; var p = vozAtual.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }

  // ---------- elementos ----------
  var prateleira = document.getElementById("df-prateleira");
  var palco = document.getElementById("df-palco");
  if (!prateleira || !palco) return;
  var LINHAS = [
    "Dois discos no palco. Um voto só. Qual fica?",
    "Ouve os dois e decide com o ouvido. Sem pressa e sem dó.",
    "Um avança, o outro volta pra prateleira. Você manda.",
    "Duelo dos bons. Qual desses fica na sua coleção?"
  ];
  var idxLinha = 0, ativo = null, porId = {};

  function estado(slug) { return le("awhuuu-desafio-" + slug, null); }
  function pintaPrateleira() {
    prateleira.innerHTML = D.map(function (d) {
      var st = estado(d.slug);
      var sit = !st ? "Não jogado ainda" : st.campeao ? "Seu favorito: " + (porIdDe(d, st.campeao) || {}).disco : "Em andamento";
      return '<li><button type="button" class="df-card" data-slug="' + d.slug + '"><strong>' + e_(d.titulo) + '</strong><span>' + e_(d.tema) + '</span><small>' + e_(sit) + ' · 16 discos</small></button></li>';
    }).join("");
    prateleira.querySelectorAll(".df-card").forEach(function (b) { b.onclick = function () { abre(b.dataset.slug); }; });
  }
  function porIdDe(desafio, id) { for (var i = 0; i < desafio.discos.length; i++) if (desafio.discos[i].id === id) return desafio.discos[i]; return null; }

  function abre(slug) {
    ativo = D.filter(function (d) { return d.slug === slug; })[0]; if (!ativo) return;
    porId = {}; ativo.discos.forEach(function (d) { porId[d.id] = d; });
    var st = estado(slug);
    if (!st) { st = { fase: ativo.discos.map(function (d) { return d.id; }), prox: [], par: 0, campeao: null }; guarda("awhuuu-desafio-" + slug, st); }
    comecaTensao();
    palco.hidden = false;
    palco.scrollIntoView({ behavior: "smooth", block: "start" });
    pintaPalco(true);
  }

  function pintaPalco(novo) {
    var st = estado(ativo.slug);
    var cabeca = '<div class="clima-anfitria"><img src="/img/personagens/vampira-loja-de-discos.webp" alt="Vampira, balconista da loja de discos" width="76" height="76">' +
      '<div class="clima-balao"><p class="clima-nome">Vampira apresenta · ' + e_(ativo.titulo) + '</p><p class="clima-fala" id="df-fala" aria-live="polite"></p></div></div>';
    if (st.campeao) {
      var d = porId[st.campeao];
      palco.innerHTML = cabeca +
        '<div class="clima-campeao">' + capa(d, 300) + '<div><p class="rotulo">Seu disco favorito neste desafio</p><h3 class="clima-campeao-nome">' + e_(d.disco) + '</h3>' +
        '<p>' + e_(d.banda) + ', ' + d.ano + ' — venceu todos os duelos na sua mão.</p>' +
        '<p class="botoes"><button type="button" class="botao" id="df-cartao">Compartilhar meu favorito</button> <button type="button" class="botao contorno" id="df-de-novo">Jogar de novo</button> <a class="botao contorno" href="#df-prateleira-tit">Outros desafios</a></p></div></div>';
      document.getElementById("df-fala").textContent = "Temos um campeão — pelo menos no seu cemitério particular: " + d.disco + ".";
      document.getElementById("df-cartao").onclick = function () {
        if (!window.cartaoAwhuuu) return;
        window.cartaoAwhuuu({ img: d.spotify && CAPAS[d.spotify], arquivo: "meu-favorito-" + d.id + ".png", url: "https://awhuuu.com.br/jogos/copa-do-rock/", rotulo: "MEU FAVORITO · " + ativo.titulo.toUpperCase(), titulo: d.disco, linha: d.banda + ", " + d.ano + ". Venceu todos os duelos na minha mão.", texto: "Meu disco favorito no desafio " + ativo.titulo + " do Awhuuu!: " + d.disco + " (" + d.banda + "). Joga e me mostra o seu." });
      };
      document.getElementById("df-de-novo").onclick = function () { try { localStorage.removeItem("awhuuu-desafio-" + ativo.slug); localStorage.removeItem("awhuuu-copa-d-" + ativo.slug); } catch (e) {} abre(ativo.slug); };
      pintaPrateleira();
      return;
    }
    var a = st.fase[st.par * 2], b = st.fase[st.par * 2 + 1];
    if (!a || !b) { palco.innerHTML = cabeca + '<p class="miudo">Algo se perdeu neste desafio. <button type="button" class="botao contorno" id="df-reset">Recomeçar</button></p>'; var r = document.getElementById("df-reset"); if (r) r.onclick = function () { try { localStorage.removeItem("awhuuu-desafio-" + ativo.slug); } catch (e) {} abre(ativo.slug); }; return; }
    var da = porId[a], db = porId[b];
    var total = 15;
    var feitosTotal = (16 - st.fase.length) + st.par;
    palco.innerHTML = cabeca +
      '<p class="rotulo">' + nomeFase(st.fase.length) + ' · duelo ' + (feitosTotal + 1) + ' de ' + total + '</p>' +
      '<div class="clima-duelo df-duelo">' + [da, db].map(function (d) {
        return '<div class="df-lado">' + capa(d, 260) + '<strong>' + e_(d.disco) + '</strong><span>' + e_(d.banda) + ', ' + d.ano + '</span>' +
          '<span class="botoes"><a class="botao contorno" href="https://open.spotify.com/album/' + d.spotify + '" target="_blank" rel="noopener">Ouvir</a> <button type="button" class="botao votar df-votar" data-id="' + d.id + '">Votar neste</button></span></div>';
      }).join("") + '<span class="x" aria-hidden="true">×</span></div>';
    document.getElementById("df-fala").textContent = novo && st.fase.length === 16 && st.par === 0 ? "Dezesseis discos entraram. Um sai como o seu favorito — e quem decide é você, duelo a duelo." : LINHAS[idxLinha++ % LINHAS.length];
    if (novo) falaVoz("abertura");
    palco.querySelectorAll(".df-votar").forEach(function (btn) {
      btn.onclick = function () { vota(btn.dataset.id); };
    });
  }

  function vota(id) {
    somVoto();
    var slug = ativo.slug, st = estado(slug); if (!st || st.campeao) return;
    var mapa = le("awhuuu-copa-d-" + slug, {});
    var rodadaIdx = { 16: 0, 8: 1, 4: 2, 2: 3 }[st.fase.length];
    mapa["r" + rodadaIdx + "-" + st.par] = id; guarda("awhuuu-copa-d-" + slug, mapa);
    st.prox.push(id); st.par++;
    if (st.par * 2 >= st.fase.length) {
      if (st.prox.length === 1) {
        st.campeao = st.prox[0]; guarda("awhuuu-desafio-" + slug, st);
        somFanfarra(); setTimeout(function () { falaVoz("campeao"); }, 300);
      } else { st.fase = st.prox; st.prox = []; st.par = 0; guarda("awhuuu-desafio-" + slug, st); }
    } else guarda("awhuuu-desafio-" + slug, st);
    pintaPalco(false);
  }

  document.addEventListener("pointerdown", function () { if (ativo) comecaTensao(); });
  pintaPrateleira();
  // abre direto se vier com ?desafio=<slug>
  var q = new URLSearchParams(location.search).get("desafio");
  if (q && D.some(function (d) { return d.slug === q; })) abre(q);
})();
