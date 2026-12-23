// /dados/palhetas.json: a lista que o banco lê sozinho a cada 15 minutos (sincronizar_conteudo, migração 0013).
// Só entra o que já está no ar. Nada secreto aqui: as perguntas, com a resposta certa, ficam só no banco.
// Trilha: a matéria que tem episódio (podcast.json, campo "materia") ou tirinha (front matter "materia") vira pauta com selo.
// Tempo mínimo de leitura: 40% do tempo a 230 palavras por minuto, entre 45 s e 4 min. Episódio: 80% da duração.
const NOVENTA_DIAS = 90 * 864e5;
const minLeitura = (md) => {
  const n = (String(md || "").replace(/\{%[\s\S]*?%\}/g, " ").match(/[\p{L}\p{N}_]+/gu) || []).length;
  return Math.max(45, Math.min(240, Math.round((n / 230) * 60 * 0.4)));
};
export default class {
  data() { return { permalink: "/dados/palhetas.json", eleventyExcludeFromCollections: true, layout: null }; }
  render({ collections, podcast, votacoes }) {
    const agora = Date.now();
    const materias = collections.materias || [];
    const eps = (podcast.episodios || []).filter((e) => e.data && new Date(e.data) <= agora);
    const tiras = (collections.all || []).filter((p) => p.url && p.data.tirinha && p.data.publica && new Date(p.data.publica) <= agora);
    const pautas = {}, conteudos = [];
    const pautaDe = (url) => {
      const m = materias.find((x) => x.url === url);
      if (!m) return null;
      const id = m.fileSlug.slice(0, 40).replace(/-+$/, "");
      const rotulo = String(m.data.title).split(":")[0].slice(0, 60);
      pautas[id] = { id, titulo: String(m.data.title).slice(0, 120), semana: m.date.toISOString().slice(0, 10), selo_rotulo: rotulo };
      return id;
    };
    const comPar = new Set([...eps.map((e) => e.materia), ...tiras.map((t) => t.data.materia)]);
    for (const m of materias) {
      conteudos.push({ ref: "materia:" + m.url, tipo: "materia", titulo: String(m.data.title).slice(0, 160),
        pauta: comPar.has(m.url) ? pautaDe(m.url) : null, min_s: minLeitura(m.rawInput), publicado_em: m.date.toISOString() });
    }
    for (const e of eps) {
      conteudos.push({ ref: "episodio:" + e.numero, tipo: "episodio", titulo: `Ep. ${e.numero}: ${e.titulo}`.slice(0, 160),
        pauta: pautaDe(e.materia), min_s: Math.round((e.duracao_segundos || 300) * 0.8), publicado_em: new Date(e.data).toISOString() });
    }
    for (const t of tiras) {
      conteudos.push({ ref: "tirinha:" + t.data.tirinha, tipo: "tirinha", titulo: String(t.data.title).slice(0, 160),
        pauta: pautaDe(t.data.materia), min_s: 5, publicado_em: new Date(t.data.publica).toISOString() });
    }
    const vs = (votacoes.votacoes || []).filter((v) => new Date(v.fecha_em).getTime() > agora - NOVENTA_DIAS);
    return JSON.stringify({ pautas: Object.values(pautas), conteudos, votacoes: vs });
  }
}
