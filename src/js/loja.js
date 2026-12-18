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

  var PRECOS = { "titulo-perfil": 300, "cor-nome": 200, "papel-parede": 100, "voto-copa": 150, "jukebox-rara": 60 };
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
      '<p class="chamada-pag">O que as palhetas da <b>conta</b> abrem: assinatura no ranking, cor no nome e os prêmios da casa. Destrave é pra sempre; prêmio, o Evandro confirma o resgate.</p>' +
      (msgLoja ? '<p class="miudo lj-msg">' + esc(msgLoja) + "</p>" : "") +
      '<ul class="dtv-lista">' + cartaoTitulo() + cartaoCor() + cartaoPapel() +
      cartaoBreve("Voto especial da Copa", "voto-copa", "Um voto com peso na Copa do Rock, um por rodada. A regra do voto especial está sendo fechada no placar — entra na loja assim que valer de verdade.") +
      cartaoBreve("Faixa rara do Jukebox", "jukebox-rara", "A faixa escondida da máquina. O Jukebox está guardado no depósito; a faixa entra na loja quando ele voltar a tocar.") +
      "</ul>" +
      '<h3 class="rotulo">Prêmios</h3>' +
      (premios.length ? '<ul class="dtv-lista">' + premios.map(cartaoPremio).join("") + "</ul>"
        : '<p class="miudo">Os prêmios estão sendo pendurados na vitrine. Volta já.</p>') +
      '<p class="miudo">Limite dos prêmios: 1 resgate de cada por 30 dias. Saldo que manda é o da conta; sem conta, a loja é só vitrine.</p>';
  }

  function confirma(zona, item, ref, rotuloCompra) {
    zona.innerHTML = '<p class="dtv-confirma">Gastar ' + preco(item) + " palhetas em <b>" + esc(rotuloCompra) + "</b>? Fica seu para sempre.</p>" +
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
    if (a === "resgata") {
      var id = b.getAttribute("data-id"), p = premios.filter(function (x) { return x.id === id; })[0];
      var z = b.closest(".lj-zona");
      if (!p || !sb) return;
      if (P.saldo() < p.preco) { msgLoja = "Faltam " + (p.preco - P.saldo()) + " palhetas pro prêmio " + p.nome + "."; pinta(); return; }
      z.innerHTML = '<p class="miudo">Pedindo o resgate…</p>';
      sb.rpc("resgatar", { p_premio: id }).then(function (r) {
        if (r.error) { msgLoja = "O resgate não entrou: " + (r.error.message || "tenta de novo daqui a pouco."); }
        else {
          msgLoja = "Resgate pedido: " + p.nome + ". O Evandro confirma o resgate e te chama — as palhetas saem da conta na confirmação.";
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
      .then(function (r) { if (r.data) r.data.forEach(function (g) { if (PRECOS[g.item] != null) PRECOS[g.item] = g.preco; }); pinta(); });
  }

  P.ouve(function () { pinta(); });
  document.addEventListener("conta:reconciliada", function () { pinta(); });
  pinta();
  carregaPremios();
})();
