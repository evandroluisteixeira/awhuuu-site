// Cartão vertical (1080x1920) para compartilhar resultado dos jogos nos Stories.
// v2 (23/12/2026, Claude): o cartão demora a montar (fontes + imagem de 100 KB a 1,4 MB + PNG grande).
// No celular, o navigator.share só funciona logo depois do toque (Safari ~1 s, Chrome ~5 s);
// passado esse tempo ele recusa (NotAllowedError) e a v1 engolia o erro: nada acontecia na tela.
// Agora o toque abre na hora uma janela com "Montando o cartão…"; se o toque ainda vale, compartilha direto;
// se não, mostra o cartão pronto com os botões Compartilhar (toque novo, que sempre vale), Baixar e Copiar texto.
(function () {
  "use strict";
  var ESTILO_ID = "cartao-aw-estilo";

  function estilo() {
    if (document.getElementById(ESTILO_ID)) return;
    var s = document.createElement("style"); s.id = ESTILO_ID;
    s.textContent =
      ".cartao-aw{position:fixed;inset:0;z-index:9999;background:rgba(10,10,10,.92);display:flex;align-items:center;justify-content:center;padding:16px}" +
      ".cartao-aw-caixa{background:#141414;border:1px solid #3a352c;max-width:420px;width:100%;max-height:100%;overflow:auto;padding:16px;text-align:center;color:#F4D49A;font-family:'Space Mono',monospace}" +
      ".cartao-aw-caixa img{display:block;width:100%;max-width:260px;margin:0 auto 12px;border:1px solid #3a352c}" +
      ".cartao-aw-msg{margin:8px 0 12px;font-size:14px;color:#D99E62}" +
      ".cartao-aw-botoes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}" +
      ".cartao-aw-botoes button{font:inherit;font-size:14px;padding:10px 14px;border:1px solid #D5060C;background:#D5060C;color:#F4D49A;cursor:pointer}" +
      ".cartao-aw-botoes button.contorno{background:transparent}" +
      ".cartao-aw-botoes button[hidden]{display:none}";
    document.head.appendChild(s);
  }

  function janela() {
    estilo();
    var ant = document.querySelector(".cartao-aw"); if (ant) ant.parentNode.removeChild(ant);
    var w = document.createElement("div"); w.className = "cartao-aw";
    w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", "Cartão para compartilhar");
    w.innerHTML =
      '<div class="cartao-aw-caixa">' +
        '<p class="cartao-aw-msg" aria-live="polite">Montando o cartão…</p>' +
        '<div class="cartao-aw-botoes">' +
          '<button type="button" class="cartao-aw-comp" hidden>Compartilhar</button>' +
          '<button type="button" class="cartao-aw-baixa contorno" hidden>Baixar imagem</button>' +
          '<button type="button" class="cartao-aw-copia contorno" hidden>Copiar texto</button>' +
          '<button type="button" class="cartao-aw-fecha contorno">Fechar</button>' +
        "</div></div>";
    document.body.appendChild(w);
    function esc(e) { if (e.key === "Escape") fecha(); }
    function fecha() { if (w.parentNode) w.parentNode.removeChild(w); document.removeEventListener("keydown", esc); }
    document.addEventListener("keydown", esc);
    w.addEventListener("click", function (e) { if (e.target === w) fecha(); });
    w.querySelector(".cartao-aw-fecha").onclick = fecha;
    return {
      el: w, fecha: fecha,
      msg: function (t) { w.querySelector(".cartao-aw-msg").textContent = t; },
      btn: function (c) { return w.querySelector(".cartao-aw-" + c); }
    };
  }

  function copia(txt, ok, falha) {
    function velho() {
      var ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var feito = false; try { feito = document.execCommand("copy"); } catch (e) { feito = false; }
      document.body.removeChild(ta);
      if (feito) ok(); else falha();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, velho);
    else velho();
  }

  window.cartaoAwhuuu = function (o) {
    o = o || {};
    var t0 = Date.now();
    var J = janela();
    var W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d");
    var comImagem = false;
    var texto = ((o.texto || "") + " " + (o.url || "")).trim();

    function mostraCopia() {
      var bc = J.btn("copia"); bc.hidden = false;
      bc.onclick = function () {
        copia(texto, function () { J.msg("Texto copiado. É só colar 🐺"); }, function () { J.msg("Não consegui copiar daqui."); });
      };
    }
    function semCartao() { J.msg("Não deu pra montar o cartão neste navegador. Copie o texto e compartilhe."); mostraCopia(); }
    function fim() {
      // Imagem de outro site sem permissão (CORS) "suja" o canvas e o toBlob falha: refaz o cartão sem a imagem.
      try { c.toBlob(entrega, "image/png"); }
      catch (e) { if (comImagem) desenha(null); else semCartao(); }
    }
    function entrega(blob) {
      if (!blob) { semCartao(); return; }
      var nome = o.arquivo || "awhuuu.png";
      var arq = null; try { arq = new File([blob], nome, { type: "image/png" }); } catch (e) { arq = null; }
      var link = URL.createObjectURL(blob);
      var img = document.createElement("img"); img.src = link; img.alt = "Seu cartão do Awhuuu!";
      J.el.querySelector(".cartao-aw-caixa").insertBefore(img, J.el.querySelector(".cartao-aw-msg"));

      var podeArquivo = false;
      try { podeArquivo = !!(arq && navigator.share && navigator.canShare && navigator.canShare({ files: [arq] })); } catch (e) { podeArquivo = false; }
      var bComp = J.btn("comp"), bBaixa = J.btn("baixa");
      function baixa() {
        var a = document.createElement("a"); a.href = link; a.download = nome;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        J.msg("Imagem salva. Poste nos Stories e cole o texto na legenda.");
      }
      function compartilha() {
        return navigator.share({ files: [arq], text: texto }).then(function () { J.fecha(); }, function (e) {
          if (e && e.name === "AbortError") { J.msg("Cartão pronto. Toque em Compartilhar quando quiser."); return; }
          J.msg("O celular não abriu o compartilhar. Toque de novo ou baixe a imagem.");
        });
      }
      bBaixa.hidden = false; bBaixa.onclick = baixa;
      mostraCopia();
      if (podeArquivo) {
        bComp.hidden = false; bComp.onclick = compartilha;
        J.msg("Cartão pronto.");
        // O toque que abriu a janela ainda vale? Então já abre o compartilhar sem pedir outro toque.
        var ativo = navigator.userActivation ? navigator.userActivation.isActive : (Date.now() - t0 < 800);
        if (ativo) compartilha();
      } else {
        J.msg("Cartão pronto. Baixe a imagem e copie o texto pra postar.");
      }
    }
    function desenha(img) {
      comImagem = !!img;
      g.fillStyle = "#0A0A0A"; g.fillRect(0, 0, W, H);
      if (img && o.inteira) {
        // o.inteira (Veste a Matilha v2, 24/12): a imagem cabe inteira no alto, sem o degradê por cima.
        var si = Math.min(W / img.width, 1380 / img.height); g.drawImage(img, (W - img.width * si) / 2, 0, img.width * si, img.height * si);
      } else {
        if (img) { var s = Math.max(W / img.width, 1250 / img.height); g.drawImage(img, (W - img.width * s) / 2, 0, img.width * s, img.height * s); }
        var grad = g.createLinearGradient(0, 700, 0, 1400); grad.addColorStop(0, "rgba(10,10,10,0)"); grad.addColorStop(1, "rgba(10,10,10,1)");
        g.fillStyle = grad; g.fillRect(0, 700, W, 1220);
      }
      g.fillStyle = "#0A0A0A"; g.fillRect(0, 1400, W, 520);
      g.textAlign = "left";
      g.fillStyle = "#D5060C"; g.font = '700 40px "Space Mono", monospace'; g.fillText(o.rotulo || "", 80, 1330);
      g.fillStyle = "#F4D49A"; var t = String(o.titulo || "").toUpperCase(), tam = 190;
      do { g.font = tam + "px Anton, Impact, sans-serif"; tam -= 6; } while (g.measureText(t).width > W - 160 && tam > 60);
      g.fillText(t, 80, 1530);
      g.fillStyle = "#D99E62"; g.font = '36px "Space Mono", monospace';
      var palavras = String(o.linha || "").split(" "), linha = "", y = 1620;
      palavras.forEach(function (p) { var tt = linha ? linha + " " + p : p; if (g.measureText(tt).width > W - 160) { g.fillText(linha, 80, y); y += 50; linha = p; } else linha = tt; });
      if (linha) g.fillText(linha, 80, y);
      g.fillStyle = "#F4D49A"; g.font = '44px "Saira Stencil One", sans-serif'; g.fillText("AWHUUU!", 80, 1840);
      g.textAlign = "right"; g.fillStyle = "#8A8475"; g.font = '30px "Space Mono", monospace'; g.fillText("awhuuu.com.br", W - 80, 1840);
      fim();
    }
    var pronto = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    // Não espera as fontes para sempre (em alguns celulares o ready demora): no máximo 1,5 s.
    var limite = new Promise(function (r) { setTimeout(r, 1500); });
    // o.img pode ser um endereço ou uma promessa de endereço (a Veste a Matilha monta a imagem na hora).
    Promise.race([pronto, limite]).then(function () { return o.img; }).then(function (src) {
      if (!src) return desenha(null);
      var im = new Image();
      if (/^https?:\/\//.test(src) && src.indexOf(location.origin) !== 0) im.crossOrigin = "anonymous";
      im.onload = function () { desenha(im); }; im.onerror = function () { desenha(null); }; im.src = src;
    }, function () { desenha(null); });
  };
})();
