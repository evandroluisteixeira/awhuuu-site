// Loja da Matilha — destraves e prêmios da CONTA (pedido: muse/pedidos/2026-12-17-loja-palhetas-premios.md).
// Mora na página da Carteira (/jogos/palhetas/), depois de palhetas.js, conta-sync.js e conta.js.
// Destraves (titulo-perfil, cor-nome, papel-parede) compram pelo Palhetas.gasta — que desconta
// do saldo e enfileira o gastar(p_item, p_ref, p_evento) pro servidor via conta-sync.
// Prêmios leem da tabela `premios` (leitura pública) e resgatam por rpc resgatar(p_premio);
// quem confirma e entrega é o Evandro. Preços conferidos contra `regras_gasto` na abertura.
// Sem login, a loja é vitrine: título, cor e papel de parede moram na conta.
(function () {
  "use strict";
  var box = document.getElementById("loja-matilha");
  if (!box || !window.Palhetas) return;
  var P = window.Palhetas, CS = window.ContaSync;
  var sb = (CS && CS._sb && CS._sb()) || (window.supabase && window.AW_SUPABASE ? window.supabase.createClient(window.AW_SUPABASE.url, window.AW_SUPABASE.chave) : null);

  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function slug(t) {
    return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  }
  function meusDestraves() { return P.estado().destraves; } // chaves "item:ref"
  function meuRef(item) {
    var ks = meusDestraves().filter(function (k) { return k.indexOf(item + ":") === 0; });
    return ks.length ? ks[ks.length - 1].slice(item.length + 1) : null;
  }
  function logado() { return !!(CS && CS.logado()); }

  var PRECOS = { "titulo-perfil": 300, "cor-nome": 200, "papel-parede": 100, "voto-copa": 150, "jukebox-rara": 60, "moldura-lua": 80, "carteirinha": 100 };
  // Moldura e carteirinha (21/12/2026, infra:premios-codigo) só aparecem quando o banco as tem ativas em regras_gasto.
  var ATIVOS = {};
  function hojeBR() { return new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); }
  function mais30(d) { var t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + 30); return t.toISOString().slice(0, 10); }
  function ddmm(d) { return d.slice(8, 10) + "/" + d.slice(5, 7); }
  var CORES = [
    { nome: "Sangue", hex: "#D5060C" }, { nome: "Osso", hex: "#F4D49A" }, { nome: "Sépia", hex: "#D99E62" },
    { nome: "Uva", hex: "#8A5FBF" }, { nome: "Musgo", hex: "#6E8B5E" }, { nome: "Meia-noite", hex: "#4A6FA5" }
  ];
  var TITULOS = ["Lenda da Estrada", "Voz da Meia-Noite", "Uivo Antigo", "Guardião do Vinil", "Dente Afiado", "Primeiro da Matilha"];
  var premios = [], msgLoja = "", escolha = { titulo: "", cor: "" };

  function preco(item) { return PRECOS[item] != null ? PRECOS[item] : P.preco(item); }
  function botaoComprar(item, rotuloBotao) {
    if (!logado()) return '<p class="miudo">Isto mora na conta: entra na Minha Matilha, aqui em cima, pra comprar.</p>';
    var pr = preco(item);
    if (P.saldo() < pr) return '<p class="dtv-acao"><button type="button" class="botao" disabled>' + esc(rotuloBotao) + " por " + pr + '</button></p><p class="miudo">Faltam ' + (pr - P.saldo()) + " palhetas. Jogando você junta.</p>";
    return '<p class="dtv-acao"><button type="button" class="botao" data-lj="pede" data-item="' + item + '">' + esc(rotuloBotao) + " por " + pr + "</button></p>";
  }

  function cartaoTitulo() {
    var atual = meuRef("titulo-perfil");
    var corpo = atual ? '<p class="miudo">Seu título hoje: <b>' + esc(atual.replace(/-/g, " ")) + "</b>. Comprar outro troca o título (vale o mais recente).</p>" : '<p class="miudo">Um título pra assinar seu nome na Matilha e no ranking: "Fulano, Lenda da Estrada". Escreva o seu ou pegue uma sugestão.</p>';
    corpo += '<p class="lj-linha"><input type="text" id="lj-titulo" class="lj-input" maxlength="40" placeholder="Seu título" value="' + esc(escolha.titulo) + '"></p>' +
      '<p class="lj-chips">' + TITULOS.map(function (t) { return '<button type="button" class="lj-chip" data-lj="sugere" data-v="' + esc(t) + '">' + esc(t) + "</button>"; }).join(" ") + "</p>" +
      '<div class="lj-zona" data-zona="titulo-perfil">' + botaoComprar("titulo-perfil", atual ? "Trocar título" : "Comprar título") + "</div>";
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">Título no perfil <span class="miudo">' + preco("titulo-perfil") + ' palhetas</span></p>' + corpo + "</div></li>";
  }
  function cartaoCor() {
    var atual = meuRef("cor-nome");
    var corpo = atual ? '<p class="miudo">Sua cor hoje: <b style="color:' + esc(atual) + '">' + esc(atual) + "</b>. Comprar outra troca a cor (vale a mais recente).</p>" : '<p class="miudo">Seu nome ganha cor na Matilha e no ranking. Escolha uma da casa ou monte a sua em #rrggbb.</p>';
    corpo += '<p class="lj-chips">' + CORES.map(function (c) { return '<button type="button" class="lj-chip lj-cor" data-lj="cor" data-v="' + c.hex + '"><i style="background:' + c.hex + '"></i>' + c.nome + " " + c.hex + "</button>"; }).join(" ") + "</p>" +
      '<p class="lj-linha"><input type="text" id="lj-cor" class="lj-input" maxlength="7" placeholder="#rrggbb" value="' + esc(escolha.cor) + '"></p>' +
      '<div class="lj-zona" data-zona="cor-nome">' + botaoComprar("cor-nome", atual ? "Trocar cor" : "Comprar cor") + "</div>";
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">Cor do nome <span class="miudo">' + preco("cor-nome") + ' palhetas</span></p>' + corpo + "</div></li>";
  }
  function cartaoPapel() {
    var tem = !!meuRef("papel-parede") || P.tem("papel-parede", "matilha");
    var corpo = '<p class="miudo">Os três papéis de parede da casa, em tamanho de celular, pra baixar e usar.</p>';
    if (tem && window.AW_DESTRAVES && AW_DESTRAVES.tipos["arte-casa"]) {
      corpo += '<p class="dtv-acao">' + AW_DESTRAVES.tipos["arte-casa"].itens.map(function (i) {
        return '<a class="botao contorno" href="' + esc(i.conteudo) + '" download="' + esc(i.arquivo || "") + '">' + esc(i.titulo.replace("Wallpaper — ", "")) + "</a>";
      }).join(" ") + "</p>";
    } else {
      corpo += '<div class="lj-zona" data-zona="papel-parede">' + botaoComprar("papel-parede", "Destravar papéis de parede") + "</div>";
    }
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">Papel de parede <span class="miudo">' + preco("papel-parede") + ' palhetas</span></p>' + corpo + "</div></li>";
  }
  function molduraAte() {
    var r = meuRef("moldura-lua");
    if (!r || !/^\d{4}-\d{2}-\d{2}$/.test(r)) return null;
    var ate = mais30(r);
    return ate > hojeBR() ? ate : null;
  }
  function cartaoMoldura() {
    if (!ATIVOS["moldura-lua"]) return "";
    var ate = molduraAte();
    var corpo = '<p class="miudo">Seu nome na Matilha ganha a moldura de lua cheia por 30 dias. Depois ela some sozinha, e você pode pôr de novo.</p>' +
      '<p class="miudo">Fica assim: <span class="nome-moldura-lua">Seu nome</span></p>';
    corpo += ate ? '<p class="dtv-acao"><span class="dtv-sua">Sua moldura vale até ' + ddmm(ate) + "</span></p>"
      : '<div class="lj-zona" data-zona="moldura-lua">' + botaoComprar("moldura-lua", "Pôr a moldura") + "</div>";
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">Moldura de lua cheia <span class="miudo">' + preco("moldura-lua") + ' palhetas · 30 dias</span></p>' + corpo + "</div></li>";
  }
  function cartaoCarteirinha() {
    if (!ATIVOS["carteirinha"]) return "";
    var tem = !!meuRef("carteirinha") || P.tem("carteirinha", "matilha");
    var corpo = '<p class="miudo">Seu cartão da Matilha com o seu nome, o seu número de entrada e a data, pra baixar e postar.</p>';
    corpo += tem ? '<div class="lj-zona" data-zona="carteirinha"><p class="dtv-acao"><button type="button" class="botao" data-lj="carteirinha">Baixar minha carteirinha</button></p></div>'
      : '<div class="lj-zona" data-zona="carteirinha">' + botaoComprar("carteirinha", "Tirar a carteirinha") + "</div>";
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">Carteirinha da Matilha <span class="miudo">' + preco("carteirinha") + ' palhetas</span></p>' + corpo + "</div></li>";
  }

  // Desenha a carteirinha num canvas (1080x1350) e baixa como PNG. Dados vêm do rpc minha_carteirinha.
  function desenhaCarteirinha(d) {
    var css = getComputedStyle(document.documentElement);
    var fTit = (css.getPropertyValue("--titulo") || "Anton, sans-serif").trim();
    var fSt = (css.getPropertyValue("--stencil") || "sans-serif").trim();
    var fMono = (css.getPropertyValue("--mono") || "monospace").trim();
    var W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var g = cv.getContext("2d");
    return Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(function (ok) {
      var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = "/img/awhuuu-emblema.webp";
    })]).then(function (r) {
      var emb = r[1];
      g.fillStyle = "#0b0b0b"; g.fillRect(0, 0, W, H);
      var gr = g.createRadialGradient(W / 2, 360, 40, W / 2, 360, 620); gr.addColorStop(0, "rgba(213,6,12,.35)"); gr.addColorStop(1, "rgba(213,6,12,0)");
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.beginPath(); g.arc(W / 2, 360, 230, 0, Math.PI * 2); g.fillStyle = "rgba(244,212,154,.14)"; g.fill();
      g.lineWidth = 6; g.strokeStyle = "#F4D49A"; g.strokeRect(40, 40, W - 80, H - 80);
      g.lineWidth = 2; g.strokeStyle = "rgba(244,212,154,.45)"; g.strokeRect(62, 62, W - 124, H - 124);
      if (emb) { var ew = 420, eh = emb.height * ew / emb.width; g.drawImage(emb, (W - ew) / 2, 360 - eh / 2, ew, eh); }
      g.textAlign = "center"; g.fillStyle = "#D5060C"; g.font = "44px " + fSt;
      g.fillText("CARTEIRINHA DA MATILHA", W / 2, 690);
      var nome = String(d.nome || "Lobo da Matilha"), tam = 120;
      g.fillStyle = "#F4D49A";
      do { g.font = tam + "px " + fTit; tam -= 4; } while (g.measureText(nome).width > W - 200 && tam > 40);
      g.fillText(nome, W / 2, 840);
      g.font = "150px " + fSt; g.fillStyle = "#F4D49A";
      g.fillText("Nº " + String(d.numero || 0).padStart(4, "0"), W / 2, 1030);
      var meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
      var ds = String(d.desde || ""), desde = ds.length >= 10 ? (+ds.slice(8, 10)) + " de " + meses[+ds.slice(5, 7) - 1] + " de " + ds.slice(0, 4) : "";
      g.font = "38px " + fMono; g.fillStyle = "#D99E62";
      if (desde) g.fillText("Na matilha desde " + desde, W / 2, 1120);
      g.font = "34px " + fMono; g.fillStyle = "rgba(244,212,154,.7)";
      g.fillText("awhuuu.com.br", W / 2, 1230);
      return new Promise(function (ok) { cv.toBlob(function (b) { ok(b); }, "image/png"); });
    }).then(function (blob) {
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "carteirinha-da-matilha.png";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    });
  }
  window.AwCarteirinha = { desenha: desenhaCarteirinha }; // usado no teste da página

  function cartaoBreve(titulo, precoItem, texto) {
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">' + esc(titulo) + ' <span class="miudo">' + preco(precoItem) + ' palhetas</span></p><p class="miudo">' + esc(texto) + '</p><p class="dtv-acao"><span class="dtv-sua">Em breve</span></p></div></li>';
  }
  function cartaoPremio(p) {
    var zona;
    if (!logado()) zona = '<p class="miudo">Resgate é da conta: entra na Minha Matilha, aqui em cima.</p>';
    else if (p.estoque != null && p.estoque <= 0) zona = '<p class="dtv-acao"><span class="dtv-sua">Esgotado por agora</span></p>';
    else zona = '<div class="lj-zona" data-zona="premio:' + esc(p.id) + '"><p class="dtv-acao"><button type="button" class="botao" data-lj="resgata" data-id="' + esc(p.id) + '">Resgatar por ' + p.preco + '</button></p></div>';
    return '<li class="dtv-item"><div class="dtv-texto"><p class="dtv-tit">' + esc(p.nome) + ' <span class="miudo">' + p.preco + " palhetas" + (p.estoque != null ? " · restam " + p.estoque : "") + '</span></p><p class="miudo">' + esc(p.descricao || "") + '</p>' + zona + "</div></li>";
  }

  function pinta() {
    var tituloEl = document.getElementById("lj-titulo"), corEl = document.getElementById("lj-cor");
    if (tituloEl) escolha.titulo = tituloEl.value;
    if (corEl) escolha.cor = corEl.value;
    box.innerHTML =
      '<h2 class="rotulo">Loja da Matilha</h2>' +
      '<p class="chamada-pag">O que as palhetas da <b>conta</b> abrem: assinatura no ranking, cor no nome e os prêmios da casa. Destrave é na hora; prêmio, a equipe confirma o resgate.</p>' +
      (msgLoja ? '<p class="miudo lj-msg">' + esc(msgLoja) + "</p>" : "") +
      '<ul class="dtv-lista">' + cartaoTitulo() + cartaoCor() + cartaoMoldura() + cartaoCarteirinha() + cartaoPapel() +
      cartaoBreve("Voto especial da Copa", "voto-copa", "Um voto com peso na Copa do Rock, um por rodada. A regra do voto especial está sendo fechada no placar — entra na loja assim que valer de verdade.") +
      cartaoBreve("Faixa rara do Jukebox", "jukebox-rara", "A faixa escondida da máquina. O Jukebox está guardado no depósito; a faixa entra na loja quando ele voltar a tocar.") +
      "</ul>" +
      '<h3 class="rotulo">Prêmios</h3>' +
      (premios.length ? '<ul class="dtv-lista">' + premios.map(cartaoPremio).join("") + "</ul>"
        : '<p class="miudo">Os prêmios estão sendo pendurados na vitrine. Volta já.</p>') +
      '<p class="miudo">Limite dos prêmios: 1 resgate de cada por 30 dias. Saldo que manda é o da conta; sem conta, a loja é só vitrine.</p>';
  }

  function confirma(zona, item, ref, rotuloCompra) {
    zona.innerHTML = '<p class="dtv-confirma">Gastar ' + preco(item) + " palhetas em <b>" + esc(rotuloCompra) + "</b>? " + (item === "moldura-lua" ? "Vale 30 dias." : "Fica seu para sempre.") + "</p>" +
      '<p class="dtv-acao"><button type="button" class="botao" data-lj="sim" data-item="' + item + '" data-ref="' + esc(ref) + '" data-rotulo="' + esc(rotuloCompra) + '">Sim, comprar</button> <button type="button" class="botao contorno" data-lj="nao">Agora não</button></p>';
  }

  box.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-lj]");
    if (!b) return;
    var a = b.getAttribute("data-lj");
    if (a === "sugere") { var i = document.getElementById("lj-titulo"); if (i) { i.value = b.getAttribute("data-v"); escolha.titulo = i.value; } return; }
    if (a === "cor") { var c = document.getElementById("lj-cor"); if (c) { c.value = b.getAttribute("data-v"); escolha.cor = c.value; } return; }
    if (a === "nao") { pinta(); return; }
    if (a === "pede") {
      var item = b.getAttribute("data-item"), zona = b.closest(".lj-zona"), ref = "", rotulo = "";
      if (item === "titulo-perfil") {
        var t = (document.getElementById("lj-titulo") || {}).value || "";
        ref = slug(t); rotulo = "Título: " + t.trim();
        if (ref.length < 3) { msgLoja = "Escreve um título com pelo menos 3 letras (ou toca numa sugestão) antes de comprar."; pinta(); return; }
      } else if (item === "cor-nome") {
        var cv = ((document.getElementById("lj-cor") || {}).value || "").trim();
        if (!/^#[0-9a-fA-F]{6}$/.test(cv)) { msgLoja = "Escolhe uma cor da casa ou escreve uma no formato #rrggbb (ex.: #D5060C)."; pinta(); return; }
        ref = cv.toLowerCase(); rotulo = "Cor do nome: " + cv;
      } else if (item === "papel-parede") { ref = "matilha"; rotulo = "Papéis de parede da Matilha"; }
      else if (item === "moldura-lua") { ref = hojeBR(); rotulo = "Moldura de lua cheia (30 dias)"; }
      else if (item === "carteirinha") { ref = "matilha"; rotulo = "Carteirinha da Matilha"; }
      msgLoja = ""; confirma(zona, item, ref, rotulo);
      return;
    }
    if (a === "sim") {
      var it = b.getAttribute("data-item"), rf = b.getAttribute("data-ref"), rt = b.getAttribute("data-rotulo");
      if (P.gasta(it, rf, rt)) { msgLoja = "Comprado: " + rt + ". Já é seu — e sobe pra conta na próxima sincronia."; if (window.AwKit) AwKit.som("vitoria"); }
      else msgLoja = "Não deu: confere o saldo da conta e tenta de novo.";
      pinta();
      return;
    }
    if (a === "carteirinha") {
      var zc = b.closest(".lj-zona");
      if (!sb) return;
      zc.innerHTML = '<p class="miudo">Fazendo a sua carteirinha…</p>';
      (CS && CS.sincroniza ? CS.sincroniza() : Promise.resolve()).then(function () { return sb.rpc("minha_carteirinha"); }).then(function (r) {
        var d = r && r.data;
        if (!d || !d.ok) { msgLoja = d && d.motivo === "nao-destravada" ? "A carteirinha ainda está subindo pra conta. Tenta de novo em um minuto." : "Não deu pra fazer a carteirinha agora. Tenta de novo daqui a pouco."; pinta(); return; }
        return desenhaCarteirinha(d).then(function () { msgLoja = "Carteirinha baixada. Posta e marca @awhuuu.rock!"; pinta(); });
      }).catch(function () { msgLoja = "Não deu pra fazer a carteirinha agora. Tenta de novo daqui a pouco."; pinta(); });
      return;
    }
    if (a === "resgata") {
      var id = b.getAttribute("data-id"), p = premios.filter(function (x) { return x.id === id; })[0];
      var z = b.closest(".lj-zona");
      if (!p || !sb) return;
      if (P.saldo() < p.preco) { msgLoja = "Faltam " + (p.preco - P.saldo()) + " palhetas pro prêmio " + p.nome + "."; pinta(); return; }
      z.innerHTML = '<p class="miudo">Pedindo o resgate…</p>';
      sb.rpc("resgatar", { p_premio: id }).then(function (r) {
        if (r.error) { msgLoja = "O resgate não entrou: " + (r.error.message || "tenta de novo daqui a pouco."); }
        else {
          msgLoja = id === "dedicatoria-bilhete"
            ? "Pedido feito: o Bilhete do Lobo de uma das próximas sextas vai dedicado a você, na ordem dos pedidos."
            : "Resgate pedido: " + p.nome + ". A equipe confirma o resgate e te chama.";
          if (CS && CS.sincroniza) CS.sincroniza();
          carregaPremios();
        }
        pinta();
      });
      return;
    }
  });

  function carregaPremios() {
    if (!sb) { pinta(); return; }
    sb.from("premios").select("id, nome, descricao, preco, estoque, ativo").eq("ativo", true).order("preco")
      .then(function (r) { if (r.data) premios = r.data; pinta(); });
    sb.from("regras_gasto").select("item, preco").eq("ativo", true)
      .then(function (r) { if (r.data) r.data.forEach(function (g) { ATIVOS[g.item] = true; if (PRECOS[g.item] != null) PRECOS[g.item] = g.preco; }); pinta(); });
  }

  P.ouve(function () { pinta(); });
  document.addEventListener("conta:reconciliada", function () { pinta(); });
  pinta();
  carregaPremios();
})();
