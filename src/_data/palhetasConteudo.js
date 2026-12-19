// Liga as palhetas do conteúdo (ler, ouvir, pergunta, trilha, Neste Dia, voto na pauta). Claude Duet, 19/12/2026.
// DESLIGADO no ar até o Evandro dizer sim E a migração 0010 estar aplicada no banco (sem ela, as chamadas falham).
// Prévia local: AW_PALHETAS_CONTEUDO=1 npx eleventy --serve, e abrir uma matéria com ?previa-palhetas=1
export default { ligado: process.env.AW_PALHETAS_CONTEUDO === "1" };
