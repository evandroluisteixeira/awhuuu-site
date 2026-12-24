// Veste a Matilha v2 (camadas) — o guarda-roupa. 24/12/2026 [Claude, papel do Yuri], pedido do Diretor de 20/12.
// AQUI É O ÚNICO LUGAR PARA TROCAR AS IMAGENS. Quando a Kauane entregar os desenhos:
//   1. cada imagem vai para src/img/veste/camadas/ (PNG ou WebP transparente, 800 x 1200, todas no mesmo quadro);
//   2. troque o caminho "img" da peça abaixo (ou acrescente uma peça nova copiando uma linha);
//   3. "img_por" troca a imagem só para um personagem (ex.: o calçado do Curupira, de pés virados).
// Ordem de desenho (de baixo para cima): base, pés, pernas, tronco, cabeça, acessório.
// "recorte" é o pedaço do quadro 800 x 1200 que aparece na miniatura do botão: [x, y, largura, altura].
// A camada tem um recorte; a peça pode ter o seu (peça pequena, como os óculos).
(function () {
  "use strict";
  var P = "/img/veste/camadas/provisorio/";
  window.VESTE_PECAS = {
    quadro: { w: 800, h: 1200 },
    personagens: [
      { id: "lobo", nome: "LOBO", emoji: "🐺", base: P + "base-lobo.svg" },
      { id: "vampira", nome: "VAMPIRA", emoji: "🦇", base: P + "base-vampira.svg" },
      { id: "criatura", nome: "CRIATURA", emoji: "🧟", base: P + "base-criatura.svg" },
      { id: "morto-vivo", nome: "MORTO-VIVO", emoji: "🎩", base: P + "base-morto-vivo.svg" },
      { id: "bruxa", nome: "BRUXA", emoji: "🧙", base: P + "base-bruxa.svg" },
      { id: "curupira", nome: "CURUPIRA", emoji: "🔥", base: P + "base-curupira.svg" }
    ],
    camadas: [
      { id: "cabeca", nome: "Cabeça", recorte: [260, 0, 300, 300], pecas: [
        { id: "cartola", nome: "Cartola", img: P + "cabeca-cartola.svg" },
        { id: "bone", nome: "Boné pra trás", img: P + "cabeca-bone.svg" },
        { id: "bandana", nome: "Bandana", img: P + "cabeca-bandana.svg" },
        { id: "coroa", nome: "Coroa de papelão", img: P + "cabeca-coroa.svg" } ] },
      { id: "tronco", nome: "Tronco", recorte: [180, 340, 440, 400], pecas: [
        { id: "jaqueta", nome: "Jaqueta de couro", img: P + "tronco-jaqueta.svg" },
        { id: "camiseta", nome: "Camiseta de banda", img: P + "tronco-camiseta.svg" },
        { id: "havaiana", nome: "Camisa florida", img: P + "tronco-havaiana.svg" },
        { id: "colete", nome: "Colete de patches", img: P + "tronco-colete.svg" } ] },
      { id: "pernas", nome: "Pernas", recorte: [230, 670, 340, 420], pecas: [
        { id: "jeans", nome: "Jeans rasgado", img: P + "pernas-jeans.svg" },
        { id: "bermuda", nome: "Bermuda xadrez", img: P + "pernas-bermuda.svg" },
        { id: "couro", nome: "Calça de couro", img: P + "pernas-couro.svg" },
        { id: "kilt", nome: "Saia escocesa", img: P + "pernas-kilt.svg" } ] },
      { id: "pes", nome: "Pés", recorte: [230, 960, 340, 190], pecas: [
        { id: "coturno", nome: "Coturno", img: P + "pes-coturno.svg" },
        { id: "tenis", nome: "Tênis de cano alto", img: P + "pes-tenis.svg" },
        { id: "chinelo", nome: "Chinelo", img: P + "pes-chinelo.svg" },
        { id: "pantufa", nome: "Pantufa de lobo", img: P + "pes-pantufa.svg" } ] },
      { id: "acessorio", nome: "Acessório", recorte: [200, 180, 460, 700], pecas: [
        { id: "guitarra", nome: "Guitarra", img: P + "acessorio-guitarra.svg", recorte: [280, 260, 360, 600] },
        { id: "oculos", nome: "Óculos escuros", img: P + "acessorio-oculos.svg", recorte: [290, 170, 220, 110] },
        { id: "corrente", nome: "Corrente de carteira", img: P + "acessorio-corrente.svg", recorte: [300, 690, 220, 150] },
        { id: "microfone", nome: "Microfone", img: P + "acessorio-microfone.svg", recorte: [490, 480, 150, 240] } ] }
    ],
    // Ordem em que as camadas são desenhadas, de baixo para cima (o tronco cobre a cintura da calça).
    ordem: ["pes", "pernas", "tronco", "cabeca", "acessorio"]
  };
})();
