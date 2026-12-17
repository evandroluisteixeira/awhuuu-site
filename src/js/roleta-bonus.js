// Roleta Bônus do Awhuuu! — mecanismo de bonificação ao fim de um jogo (decisão do Evandro, 14/12/2026):
// NÃO é um jogo e NÃO tem aposta. Ao fim de uma partida, o jogador gira a roda VISÍVEL e pode ganhar
// palhetas extras. Limite: 3 giros por dia (todos os jogos somados). Paga pela ação "roleta-premio"
// do sistema de Palhetas (que já respeita o teto global do dia).
// Uso: RoletaBonus.abrir() — qualquer jogo chama no seu fim de partida.
(function () {
  "use strict";
  if (window.RoletaBonus) return;
  var CHAVE = "awhuuu-roleta-bonus";
  var MAX_DIA = 3;
  var SEG = [
    { v: 5,  rot: "+5",  cor: "#1a1a1a", txt: "#F4D49A", peso: 3 },
    { v: 10, rot: "+10", cor: "#F4D49A", txt: "#1a1a1a", peso: 2 },
    { v: 5,  rot: "+5",  cor: "#D99E62", txt: "#1a1a1a", peso: 3 },
    { v: 15, rot: "+15", cor: "#1a1a1a", txt: "#F4D49A", peso: 1.4 },
    { v: 10, rot: "+10", cor: "#F4D49A", txt: "#1a1a1a", peso: 2 },
    { v: 25, rot: "+25", cor: "#D5060C", txt: "#F4D49A", peso: 0.7 },
    { v: 5,  rot: "+5",  cor: "#D99E62", txt: "#1a1a1a", peso: 3 },
    { v: 0,  rot: "ops", cor: "#1a1a1a", txt: "#D99E62", peso: 1 }
  ];
  function hoje() { return new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }); }
  function estado() {
    try { var e = JSON.parse(localStorage.getItem(CHAVE) || "null"); if (e && e.dia === hoje()) return e; } catch (x) {}
    return { dia: hoje(), giros: 0 };
  }
  function resta() { return Math.max(0, MAX_DIA - estado().giros); }
  function marcaGiro() { var e = estado(); e.giros++; try { localStorage.setItem(CHAVE, JSON.stringify(e)); } catch (x) {} }
  function sorteia() {
    var tot = 0, i; for (i = 0; i < SEG.length; i++) tot += SEG[i].peso;
    var r = Math.random() * tot;
    for (i = 0; i < SEG.length; i++) { r -= SEG[i].peso; if (r <= 0) return i; }
    return 0;
  }
  var css = ".rb-fundo{position:fixed;inset:0;background:rgba(5,5,5,.82);z-index:9998;display:flex;align-items:center;justify-content:center;padding:16px}" +
    ".rb-caixa{background:#101010;border:1px solid #D99E62;border-radius:14px;max-width:340px;width:100%;padding:20px 18px;text-align:center;color:#F4D49A;font-family:inherit;box-shadow:0 18px 50px rgba(0,0,0,.6)}" +
    ".rb-caixa h3{margin:0 0 2px;font-size:22px;letter-spacing:.04em}.rb-caixa .rb-sub{margin:0 0 12px;color:#D99E62;font-size:13px}" +
    ".rb-roda-wrap{position:relative;width:250px;height:250px;margin:0 auto 12px}" +
    ".rb-seta{position:absolute;top:-8px;left:50%;transform:translateX(-50%);z-index:2;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:18px solid #D5060C}" +
    ".rb-roda{width:250px;height:250px;display:block}" +
    ".rb-girar{background:#D5060C;color:#F4D49A;border:0;border-radius:10px;padding:12px 26px;font-size:17px;font-weight:700;cursor:pointer;letter-spacing:.03em}" +
    ".rb-girar:disabled{opacity:.45;cursor:default}.rb-fechar{background:none;border:0;color:#D99E62;cursor:pointer;font-size:14px;margin-top:10px;text-decoration:underline}" +
    ".rb-resultado{min-height:24px;font-size:17px;font-weight:700;margin:8px 0 2px}.rb-restam{font-size:12px;color:#D99E62;margin:2px 0 0}";
  function svgRoda() {
    var p = "", N = SEG.length, passo = 360 / N, i, a0, a1, x0, y0, x1, y1, mx, my;
    function pt(ang, r) { var a = (ang - 90) * Math.PI / 180; return [125 + r * Math.cos(a), 125 + r * Math.sin(a)]; }
    for (i = 0; i < N; i++) {
      a0 = i * passo; a1 = a0 + passo;
      var p0 = pt(a0, 122), p1 = pt(a1, 122);
      p += '<path d="M125 125 L' + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A122 122 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + ' Z" fill="' + SEG[i].cor + '" stroke="#0A0A0A" stroke-width="2"/>';
      var pm = pt(a0 + passo / 2, 84);
      p += '<text x="' + pm[0].toFixed(1) + '" y="' + pm[1].toFixed(1) + '" fill="' + SEG[i].txt + '" font-size="19" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(' + (a0 + passo / 2) + " " + pm[0].toFixed(1) + " " + pm[1].toFixed(1) + ')">' + SEG[i].rot + "</text>";
    }
    p += '<circle cx="125" cy="125" r="30" fill="#0A0A0A" stroke="#D99E62" stroke-width="2"/><text x="125" y="125" fill="#F4D49A" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="middle">A!</text>';
    return '<svg class="rb-roda" id="rb-roda" viewBox="0 0 250 250" aria-hidden="true">' + p + "</svg>";
  }
  function abrir() {
    if (document.getElementById("rb-fundo")) return;
    if (!document.getElementById("rb-css")) { var st = document.createElement("style"); st.id = "rb-css"; st.textContent = css; document.head.appendChild(st); }
    var fundo = document.createElement("div"); fundo.className = "rb-fundo"; fundo.id = "rb-fundo";
    var restam = resta();
    fundo.innerHTML = '<div class="rb-caixa" role="dialog" aria-label="Roleta bônus">' +
      "<h3>ROLETA BÔNUS</h3><p class=\"rb-sub\">Fim de jogo tem prêmio: gira a roda, sem aposta.</p>" +
      '<div class="rb-roda-wrap"><div class="rb-seta"></div>' + svgRoda() + "</div>" +
      '<p class="rb-resultado" id="rb-resultado"></p>' +
      '<button type="button" class="rb-girar" id="rb-girar"' + (restam ? "" : " disabled") + ">" + (restam ? "GIRAR" : "Por hoje, acabou") + "</button>" +
      '<p class="rb-restam">' + (restam ? ("Você tem " + restam + " giro" + (restam > 1 ? "s" : "") + " hoje") : "A roleta volta amanhã") + "</p>" +
      '<br><button type="button" class="rb-fechar" id="rb-fechar">Fechar</button></div>';
    document.body.appendChild(fundo);
    function fecha() { fundo.remove(); }
    fundo.addEventListener("click", function (e) { if (e.target === fundo) fecha(); });
    document.getElementById("rb-fechar").onclick = fecha;
    var btn = document.getElementById("rb-girar");
    if (restam) btn.onclick = function () {
      btn.disabled = true; marcaGiro();
      var idx = sorteia(), N = SEG.length, passo = 360 / N;
      var centro = idx * passo + passo / 2;
      var alvo = 360 * 6 + (360 - centro);
      var roda = document.getElementById("rb-roda");
      roda.style.transition = "transform 5.2s cubic-bezier(.1,.7,.08,1)";
      requestAnimationFrame(function () { roda.style.transform = "rotate(" + alvo + "deg)"; });
      setTimeout(function () {
        var s = SEG[idx], res = document.getElementById("rb-resultado");
        if (s.v > 0) {
          if (window.Palhetas) Palhetas.ganha("roleta-premio", { valor: s.v, bonus: true });
          res.textContent = "+" + s.v + " palhetas na carteira!";
        } else {
          res.textContent = "A roda girou em falso... desta vez, nada.";
        }
        btn.textContent = "FECHAR"; btn.disabled = false; btn.onclick = fecha;
      }, 5450);
    };
  }
  window.RoletaBonus = { abrir: abrir, resta: resta };
})();
