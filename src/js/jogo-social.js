// jogo-social.js — bloco de fim de partida dos jogos do Awhuuu!
// Compartilhar (WhatsApp/X/copiar) + captura do Bilhete do Lobo (embed oficial
// do Substack + link com UTM por jogo) + CTAs sociais. Sem preço, sem loja:
// o jogo vende o Bilhete; a matéria vende o disco.
(function () {
  "use strict";

  var SUBSTACK_EMBED = "https://awhuuu.substack.com/embed";
  var SUBSTACK_SUBSCRIBE = "https://awhuuu.substack.com/subscribe";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // jogoFim(el, { slug, texto, convite, url })
  //  slug:    banda-do-dia | prova-do-lobo | qual-monstro | copa-do-rock | estrada-666
  //  texto:   texto de compartilhamento na voz da casa (sem URL; ela entra aqui)
  //  convite: texto-convite do Lobo para o Bilhete (recompensa do próprio jogo)
  //  url:     opcional; padrão = página atual sem query
  window.jogoFim = function (el, opts) {
    if (!el || !opts || !opts.slug) return;
    var url = opts.url || (location.origin + location.pathname);
    var texto = (opts.texto || "Joguei no Awhuuu! 🐺") + "\n" + url;
    var utm = SUBSTACK_SUBSCRIBE +
      "?utm_source=awhuuu-jogos&utm_medium=jogo&utm_campaign=" + encodeURIComponent(opts.slug);
    var wa = "https://wa.me/?text=" + encodeURIComponent(texto);
    var x = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(texto);

    el.innerHTML =
      '<section class="jogo-fim" aria-label="Compartilhar e receber o Bilhete do Lobo">' +
        '<div class="jogo-fim-compartilhar">' +
          '<p class="jogo-fim-titulo">Chama a matilha</p>' +
          '<div class="jogo-fim-botoes">' +
            '<a class="jogo-fim-btn" href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' +
            '<a class="jogo-fim-btn" href="' + esc(x) + '" target="_blank" rel="noopener">X</a>' +
            '<button type="button" class="jogo-fim-btn jogo-fim-copiar">Copiar link</button>' +
          "</div>" +
        "</div>" +
        '<div class="jogo-fim-captura">' +
          '<p class="jogo-fim-convite">' + esc(opts.convite || "") + "</p>" +
          '<iframe class="jogo-fim-embed" src="' + SUBSTACK_EMBED + '" title="Assinar o Bilhete do Lobo" ' +
            'width="100%" height="150" frameborder="0" scrolling="no" loading="lazy"></iframe>' +
          '<p class="jogo-fim-nota">Grátis, toda sexta, e você ganha o Mapa do Draugr em PDF. Ao assinar, você recebe o Bilhete do Lobo e os avisos do Awhuuu! — ' +
            '<a href="' + esc(utm) + '" target="_blank" rel="noopener">ou assine direto no Substack</a>.</p>' +
        "</div>" +
        '<p class="jogo-fim-sociais">Segue a matilha: ' +
          '<a href="https://www.instagram.com/awhuuu.rock" target="_blank" rel="noopener">Instagram @awhuuu.rock</a> · ' +
          '<a href="https://www.tiktok.com/@awhuuu.rock" target="_blank" rel="noopener">TikTok @awhuuu.rock</a></p>' +
      "</section>";

    var btn = el.querySelector(".jogo-fim-copiar");
    if (btn) {
      btn.addEventListener("click", function () {
        function feito() {
          btn.textContent = "Copiado! 🐺";
          setTimeout(function () { btn.textContent = "Copiar link"; }, 2500);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(texto).then(feito, function () { fallback(); });
        } else { fallback(); }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = texto;
          ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); feito(); } catch (e) { /* sem drama */ }
          document.body.removeChild(ta);
        }
      });
    }
  };
})();
