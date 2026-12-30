// Capítulos da HQ. Um capítulo só vira página (e link) quando a data "publica" chega:
// o deploy roda de hora em hora (.github/workflows/deploy.yml). MOSTRAR_FUTURO=1 mostra tudo.
const MOSTRAR_FUTURO = process.env.MOSTRAR_FUTURO === "1";
const capitulos = [
  {
    numero: 1,
    titulo: "Retalhos",
    url: "/hq/capitulo-1/",
    // Diretor, 30/12/2026: a HQ sai do calendário por enquanto (era 19/01/2027). Data longe de propósito; trocar quando ela voltar.
    publica: "2099-01-01T20:00:00-03:00",
    data_txt: "sem data",
    capa: "/img/hq/cap01/capa.webp",
    resumo: "Um enterro que não termina, um show para ninguém num cemitério, uma festa que vira delírio, um agente funerário diante de uma cova vazia, um lobisomem a um fio, uma pesquisadora diante de folhas que não fecham. E uma data.",
    quadros: 28,
    // Diretor, 27/12/2026: "O jantar" e "O funerário" (8 quadros) são só do clube.
    abertos: 20,
  },
];
export default () =>
  capitulos.map((c) => ({ ...c, publicado: MOSTRAR_FUTURO || new Date(c.publica) <= new Date() }));
