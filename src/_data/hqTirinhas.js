// Tirinhas Bastidor da HQ (uma por matéria, D+2; docs/ESTRUTURAS-DE-CONTEUDO.md 4.2 no cérebro).
// Como os capítulos: a página só existe a partir de "publica" (deploy de hora em hora); MOSTRAR_FUTURO=1 mostra tudo.
const MOSTRAR_FUTURO = process.env.MOSTRAR_FUTURO === "1";
const tirinhas = [
  {
    numero: 1,
    titulo: "O tesouro do Draugr",
    url: "/hq/tirinhas/o-tesouro-do-draugr/",
    publica: "2026-12-29T18:00:00-03:00",
    capa: "/img/hq/tirinhas/draugr/q02.webp",
    capa_alt: "O Draugr, cadáver azulado de cota de malha e jaqueta de couro, num caixote de discos, erguendo um LP contra a lâmpada",
    resumo: "Um caixote com runas numa calçada do Centro, um disco que dorme há trinta anos e uma dica sussurrada por cima do ombro.",
    materia: { titulo: "O tesouro do Draugr: um roteiro das lojas de discos do Centro de Floripa", url: "/rota-666/lojas-de-discos-do-centro/" },
  },
];
export default () =>
  tirinhas.map((t) => ({ ...t, publicado: MOSTRAR_FUTURO || new Date(t.publica) <= new Date() }));
