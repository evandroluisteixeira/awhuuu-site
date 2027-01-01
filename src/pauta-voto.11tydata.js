// Só existe quando há votação em src/_data/votacoes.json (encerrada em 01/01/2027).
export default { permalink: (data) => (data.palhetasConteudo && data.palhetasConteudo.ligado && data.votacoes && data.votacoes.votacoes.length ? "/pauta/votar/" : false), eleventyExcludeFromCollections: true };
