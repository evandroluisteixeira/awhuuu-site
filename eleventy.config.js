import { readFileSync } from "node:fs";
// Configuração do site Awhuuu! (Eleventy 3)
import markdownIt from "markdown-it";
import cadastroProdutos from "./src/_data/produtos.js";
import { vivo, rotuloPreco, numero } from "./lib/precos.js";
import * as seo from "./lib/seo.js";
const mdBox = markdownIt({ html: true, typographer: true });
// Matérias com data futura só aparecem no dia: o site é reconstruído todo dia
// (veja .github/workflows/deploy.yml). Para ver tudo localmente: MOSTRAR_FUTURO=1 npm run dev

const MOSTRAR_FUTURO = process.env.MOSTRAR_FUTURO === "1";

// Produto pelo endereço fixo: nas matérias o link é "p:<id>" e a loja vem do cadastro (src/_data/produtos.js).
// Devolve a oferta principal, a foto e todas as ofertas; o resto do item fica como está.
const PRODUTOS = cadastroProdutos().porId;
// Link de loja -> id do produto (/p/<id>/): a Loja e os kits mandam para a página do produto, onde o cliente compara as lojas.
const chaveLink = (url) => {
  const u = String(url || "");
  const asin = (u.match(/amazon\.com\.br\/(?:[^?]*\/)?dp\/([A-Z0-9]{10})/) || [])[1];
  return asin ? "amz:" + asin : u.split("?")[0].split("#")[0].replace(/\/$/, "");
};
const PRODUTO_DO_LINK = new Map();
for (const p of Object.values(PRODUTOS)) {
  for (const o of [...(p.ofertas || []), ...(p.esgotadas || [])]) if (o && o.url && !PRODUTO_DO_LINK.has(chaveLink(o.url))) PRODUTO_DO_LINK.set(chaveLink(o.url), p.id);
}
const produtoDoLink = (url) => {
  const u = String(url || "");
  if (u.startsWith("p:")) return PRODUTOS[u.slice(2)] ? u.slice(2) : "";
  return PRODUTO_DO_LINK.get(chaveLink(u)) || "";
};

function comProduto(a) {
  if (!a || !String(a.url || "").startsWith("p:")) return a;
  const id = a.url.slice(2);
  const p = PRODUTOS[id];
  if (!p) throw new Error(`Produto "${id}" não existe no cadastro (vitrines.json, achadosDoLobo.json ou catalogo.json).`);
  // todas as lojas esgotadas (precos.json): o link vai para a página do produto, que avisa e aponta a banda
  if (!p.ofertas.length) return { ...a, produto: id, url: `/p/${id}/`, imagem: a.imagem || p.imagem || "", ofertas: [], esgotado: true };
  // loja e rotulo (opcionais) escolhem a oferta: "CD" acha "CD" e "CD duplo", nunca "Vinil".
  // Se o item pede uma oferta que saiu do cadastro, o link vai para a página do produto, e não para outra oferta qualquer.
  const pedido = a.loja || a.rotulo;
  const escolhida = pedido
    ? p.ofertas.find((o) => (!a.loja || o.loja === a.loja) && (!a.rotulo || String(o.rotulo || "").toLowerCase().startsWith(a.rotulo.toLowerCase())))
    : p.ofertas[0];
  if (!escolhida) console.warn(`[produto] ${id}: nenhuma oferta ${[a.rotulo, a.loja].filter(Boolean).join(" no ")}; o link vai para /p/${id}/`);
  return { ...a, produto: id, url: escolhida ? escolhida.url : `/p/${id}/`, imagem: a.imagem || p.imagem || "", ofertas: p.ofertas };
}

function publicada(item) {
  if (item.data.rascunho) return false;
  if (MOSTRAR_FUTURO) return true;
  return item.date <= new Date();
}

export default function (eleventyConfig) {
  // Títulos, descrições e JSON-LD de /p/ e /bandas/ para busca de compra (lib/seo.js, 9/12).
  eleventyConfig.addGlobalData("seo", () => ({ ...seo }));
  seo.registraBandas(JSON.parse(readFileSync(new URL("./src/_data/bandas.json", import.meta.url), "utf8")));
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/audio": "audio" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" });
  eleventyConfig.addPassthroughCopy({ "src/verificacao": "/" });
  eleventyConfig.ignores.add("src/verificacao/**");
  eleventyConfig.addPassthroughCopy({ "node_modules/leaflet/dist/leaflet.js": "vendor/leaflet/leaflet.js" });
  eleventyConfig.addPassthroughCopy({ "node_modules/leaflet/dist/leaflet.css": "vendor/leaflet/leaflet.css" });

  // todas as matérias publicadas, da mais nova para a mais antiga
  eleventyConfig.addCollection("materias", (api) =>
    api.getFilteredByGlob("src/materias/*.md").filter(publicada).sort((a, b) => b.date - a.date)
  );

  // matérias com data futura não geram página (até o dia chegar)
  eleventyConfig.addGlobalData("eleventyComputed", {
    permalink: (data) => {
      const p = data.page && data.page.inputPath;
      // páginas com "publica" (capítulos da HQ) só existem a partir da data
      if (data.publica && !MOSTRAR_FUTURO && new Date(data.publica) > new Date()) return false;
      if (!p || !p.includes("/materias/") || !p.endsWith(".md")) return data.permalink;
      if (data.rascunho) return false;
      if (!MOSTRAR_FUTURO && data.page.date > new Date()) return false;
      return data.permalink;
    },
  });

  // lugares marcados nas matérias publicadas, para o mapa
  // Logo oficial da loja parceira (src/_data/loja.json, campo logo); vazio = mostra o nome na cor da loja.
  eleventyConfig.addFilter("logoDaLoja", (nome, parceiras) => ((parceiras || []).find((p) => p.nome === nome) || {}).logo || "");
  eleventyConfig.addFilter("lugaresDe", (materias, editorias) => {
    const lista = [];
    for (const m of materias || []) {
      for (const l of m.data.lugares || []) {
        // mapa: false = lugar da cena local, fica na matéria mas fora do Mapa do Rock (Evandro, 14/12: o mapa é de grandes feitos e lugares icônicos)
        if (l.mapa === false) continue;
        const lat = Number(l.lat), lng = Number(l.lng);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
        const ed = (editorias || []).find((e) => e.slug === m.data.editoria) || {};
        lista.push({
          nome: l.nome || m.data.title, endereco: l.endereco || "", nota: l.nota || "",
          aproximado: !!l.aproximado, lat, lng,
          titulo: m.data.title, url: m.url, editoria: ed.nome || "",
          foto: l.foto || "", foto_credito: l.foto_credito || "", foto_fonte: l.foto_fonte || "",
        });
      }
    }
    return lista;
  });

  // achados do lobo já no ar (até 12 h à frente, para não depender da hora exata do build), mais novos primeiro
  eleventyConfig.addFilter("achadosNoAr", (dados, max = 6) => {
    const limite = Date.now() + 12 * 3600e3;
    return ((dados && dados.achados) || [])
      .filter((a) => MOSTRAR_FUTURO || new Date(a.data).getTime() <= limite)
      .sort((x, y) => (x.data < y.data ? 1 : -1))
      .slice(0, max)
      .map((a) => {
        const img = a.foto.startsWith("http") ? a.foto.replace("._SL1000_.", "._SL300_.") : a.foto.replace(/^src/, "");
        const v = vivo(a.url, a.preco, a.preco_em);
        const pid = a.produto || a.id;
        const prod = PRODUTOS[pid];
        // loja do achado esgotou: o link vai para a página do produto, que mostra as outras lojas
        if (v.esgotado) {
          const outra = prod && prod.ofertas[0];
          return { ...a, img, url: `/p/${pid}/`, preco: outra ? outra.preco_txt : "esgotado", loja: outra ? outra.loja : a.loja, esgotado: true };
        }
        return { ...a, img, preco: rotuloPreco(v), preco_em: v.em };
      });
  });
  // preço vivo de uma oferta solta (ir.njk, kits): {{ url | precoVivo(preco, data) }}
  eleventyConfig.addFilter("precoVivo", (url, preco, em) => {
    const v = vivo(url, preco, em);
    return { ...v, txt: rotuloPreco(v) };
  });
  eleventyConfig.addFilter("numeroPreco", numero);
  eleventyConfig.addFilter("precoBR", (n) => Number(n).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."));
  // página do produto (/p/<id>/) de um link de loja, ou "" se o link não está no cadastro
  eleventyConfig.addFilter("paginaDoLink", (url) => { const id = produtoDoLink(url); return id ? `/p/${id}/` : ""; });
  // Painel da publicação automática (/bastidor/postar/): a fila montada por scripts/fila_buffer.py
  // (src/_data/fila.json) com a situação de cada item (src/_data/fila_estado.json).
  eleventyConfig.addFilter("postagens", (fila, estado) => {
    const itens = (estado && estado.itens) || {};
    const NOME = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" };
    return ((fila && fila.posts) || []).map((p) => ({
      ...p,
      quando: p.quando.slice(0, 16),
      redes: NOME[p.rede] || p.rede,
      legenda: p.texto,
      situacao: (itens[p.id] || {}).situacao || "na_fila"
    }));
  });
  // total do kit com preços vivos; vazio se algum item está sem preço (Amazon, vencido, esgotado)
  eleventyConfig.addFilter("totalKit", (itens, em) => {
    let soma = 0;
    for (const i of (itens || []).map(comProduto)) {
      const v = vivo(i.url, i.preco != null ? "R$ " + i.preco : "", i.precos_em || em); // item pode ter data própria (11/12)
      const n = numero(v.preco);
      if (i.esgotado || n == null) return "";
      soma += n;
    }
    return "R$ " + soma.toFixed(2).replace(".", ",").replace(",00", "");
  });

  // shows de hoje em diante (horário de Brasília), destaques primeiro
  eleventyConfig.addFilter("futuros", (shows) => {
    const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    return (shows || [])
      .filter((s) => s.data && String(s.data).slice(0, 10) >= hoje)
      .sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || String(a.data).localeCompare(String(b.data)));
  });
  // casas de rock: liga o "local" de cada show à casa cadastrada (sem acento, sem caixa)
  const norm = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const casaBate = (casa, local) => {
    const l = norm(local);
    if (!l) return false;
    return [casa.nome, ...(casa.nomes_na_agenda || [])].some((n) => norm(n) && l.includes(norm(n)));
  };
  eleventyConfig.addFilter("casaDoLocal", (local, casas) =>
    ((casas && casas.casas) || []).find((c) => c.ativa !== false && casaBate(c, local)) || null
  );
  eleventyConfig.addFilter("showsDaCasa", (shows, casa) => (shows || []).filter((s) => casaBate(casa, s.local)));
  eleventyConfig.addFilter("mapsLink", (casa) =>
    "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent([casa.nome, String(casa.endereco || "").replace(/ · /g, ", ")].filter(Boolean).join(", "))
  );
  // bandas: liga shows da agenda e matérias a cada banda cadastrada (palavra inteira, sem acento)
  const bandaBate = (banda, texto) => {
    const t = " " + norm(texto) + " ";
    return [banda.nome, ...(banda.nomes_na_agenda || [])].some((n) => norm(n) && t.includes(" " + norm(n) + " "));
  };
  eleventyConfig.addFilter("bandasAtivas", (b) => ((b && b.bandas) || []).filter((x) => x.ativa !== false && x.slug));
  // show de tributo/cover ("Led Zeppelin por Hermettica") não é show da banda original
  const tributo = (nome) => /\b(por|tributo|tribute|cover|covers)\b/.test(norm(nome));
  eleventyConfig.addFilter("showsDaBanda", (shows, banda) => (shows || []).filter((s) => !tributo(s.banda) && bandaBate(banda, s.banda)));
  eleventyConfig.addFilter("bandaDoShow", (nome, bandas) =>
    tributo(nome) ? null : ((bandas && bandas.bandas) || []).find((b) => b.ativa !== false && b.slug && bandaBate(b, nome)) || null
  );
  eleventyConfig.addFilter("materiasDaBanda", (materias, banda) =>
    (materias || []).filter((m) => [].concat(m.data.bandas_relacionadas || []).includes(banda.slug) || bandaBate(banda, m.data.title + " " + (m.data.resumo || "")))
  );
  // Bandas citadas numa matéria (inverso de materiasDaBanda): bandas_relacionadas, nome no título/resumo
  // e, para as bandas que já têm vitrine, nome no corpo do texto. Vira a caixa com link para /bandas/<slug>/.
  eleventyConfig.addFilter("bandasDaMateria", (bandas, d, corpo, vitrines) => {
    const lista = ((bandas && bandas.bandas) || []).filter((b) => b.ativa !== false && b.slug);
    const rel = [].concat((d && d.bandas_relacionadas) || []);
    const cab = ((d && d.title) || "") + " " + ((d && d.resumo) || "");
    const texto = String(corpo || "").replace(/<[^>]+>/g, " ");
    return lista.filter((b) => rel.includes(b.slug) || bandaBate(b, cab) || ((vitrines || {})[b.slug] && bandaBate(b, texto)));
  });
  // Nunjucks ignora o 2º e o 3º argumento de selectattr ("id", "equalto", x): filtra só por "tem o campo".
  // Use comAttr(lista, "campo", valor) para filtrar por igualdade.
  // Presentes por faixa de preço: o menor preço vivo de cada produto (sem Amazon, sem esgotado), do cadastro inteiro.
  eleventyConfig.addFilter("faixasDePresente", (lista, faixas) => {
    const tipo = (p) => {
      const r = String((p.ofertas[0] || {}).rotulo || "").toLowerCase();
      const sec = String(p.secao || "").toLowerCase();
      if (/^(cd|vinil|lp|compacto|caixa|box)/.test(r)) return "Discos";
      if (/^(livro|e-book)/.test(r) || sec === "pra ler") return "Livros";
      if (/^(guitarra|amplificador|toca-discos|caixas|vitrola|pedal|correia)/.test(r) || sec === "o equipamento") return "Pra tocar e ouvir";
      if (/^(coturno|jaqueta|cal|saia|cinto|bracelete|corrente|pulseira|camiseta|choker)/.test(r) || sec === "o visual") return "Visual";
      return "Outros";
    };
    const itens = [];
    for (const p of lista || []) {
      const precos = (p.ofertas || []).filter((o) => !o.amazon && !o.esgotado).map((o) => numero(o.preco_txt || o.preco)).filter((n) => n != null && n > 0);
      if (!precos.length || !p.imagem) continue;
      itens.push({ id: p.id, nome: p.nome, banda: p.bandaNome || "", imagem: p.imagem, tipo: tipo(p), menor: Math.min(...precos), lojas: p.ofertas.length });
    }
    return (faixas || []).map((f) => ({
      ...f,
      itens: itens.filter((i) => i.menor > (f.de || 0) && i.menor <= (f.ate || Infinity)).sort((a, b) => a.menor - b.menor),
    }));
  });
  // Presentes: discos escolhidos à mão para o topo (kits.json > discos_topo), na ordem da lista (Bia, 20/12/2026).
  // Preço = menor oferta em CD fora da Amazon; só Amazon (ou só vinil na Amazon) = "ver preço".
  eleventyConfig.addFilter("discosDoTopo", (lista, ids) => {
    const porId = Object.fromEntries((lista || []).map((p) => [p.id, p]));
    const saida = [];
    for (const id of ids || []) {
      const p = porId[id];
      if (!p || !p.imagem || !(p.ofertas || []).length) continue;
      const cds = p.ofertas.filter((o) => /^cd/i.test(String(o.rotulo || "")));
      const base = cds.length ? cds : p.ofertas;
      const precos = base.filter((o) => !o.amazon && !o.esgotado).map((o) => numero(o.preco_txt || o.preco)).filter((n) => n != null && n > 0);
      // achado sem rótulo de formato: o formato vem da nota ("CD · ..."); "Artista — Disco" perde o artista, que já vai no rótulo
      const rot = String((p.ofertas[0] || {}).rotulo || "");
      const formato = cds.length || /^cd\b/i.test(p.nota || "") ? "CD" : /^achado/i.test(rot) || !rot ? "Disco" : rot;
      const banda = p.bandaNome || "";
      const nome = banda && p.nome.startsWith(banda + " — ") ? p.nome.slice(banda.length + 3) : p.nome;
      saida.push({ id, nome, banda, imagem: p.imagem, formato, menor: precos.length ? Math.min(...precos) : null });
    }
    return saida;
  });
  // Loja: bandas com produto à venda, com a contagem (para o índice "Por banda")
  eleventyConfig.addFilter("bandasComProduto", (lista) => {
    const m = new Map();
    for (const p of lista || []) if (p.banda && p.ofertas && p.ofertas.length) m.set(p.banda, { slug: p.banda, nome: p.bandaNome || p.banda, n: ((m.get(p.banda) || {}).n || 0) + 1 });
    return [...m.values()].sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  });
  eleventyConfig.addFilter("contaPorBanda", (lista) => {
    const m = {};
    for (const p of lista || []) if (p.banda && p.ofertas && p.ofertas.length) m[p.banda] = (m[p.banda] || 0) + 1;
    return m;
  });
  eleventyConfig.addFilter("foraDe", (lista, ids) => (lista || []).filter((i) => !(ids || []).includes(i.id)));
  eleventyConfig.addFilter("comAttr", (lista, campo, valor) => (lista || []).filter((i) => i && i[campo] === valor));
  // Modelo v2 da página de banda (piloto: The Doors). Bandeira pelo código ISO do país.
  eleventyConfig.addFilter("bandeira", (iso) =>
    /^[A-Za-z]{2}$/.test(iso || "") ? String.fromCodePoint(...iso.toUpperCase().split("").map((c) => 0x1f1a5 + c.charCodeAt(0))) : "");
  // Discografia que vende: cada disco de estúdio com a página do produto, quando ele existe no cadastro
  eleventyConfig.addFilter("discosQueVendem", (banda, lista) => {
    const norm = (t) => String(t || "").replace("★", "Blackstar").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\(\d{4}\)/g, " ").replace(/\b(cd|vinil|lp|duplo|remaster(izado)?)\b|[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
    const daBanda = (lista || []).filter((p) => p.banda === banda.slug);
    return (banda.discografia || []).map((d) => {
      const alvo = norm(d.titulo);
      const p = daBanda.find((x) => norm(x.nome) === alvo);
      return { ...d, produto: p ? p.id : "", imagem: p ? p.imagem : "" };
    });
  });
  eleventyConfig.addFilter("lancamentosDe", (itens, slug) => (itens || []).filter((i) => i.slug === slug));
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  eleventyConfig.addFilter("dataParcial", (d) => {
    const [a, m, dia] = String(d || "").split("-");
    if (!a) return "";
    if (!m) return a;
    if (!dia) return `${MESES[+m - 1]} de ${a}`;
    return `${+dia} de ${MESES[+m - 1]} de ${a}`;
  });
  // Neste dia no rock: junta a base (Wikidata/MusicBrainz) com os fatos das matérias do Awhuuu!
  // Chamada curta da Carta do Lobo no meio da matéria (17/12, sugestão do Venice aprovada pelo Evandro):
  // entra antes do 3º intertítulo; matéria com menos de 3 intertítulos fica só com o bloco do fim.
  eleventyConfig.addFilter("cartaNoMeio", (html, news) => {
    if (!html || !news || !news.url) return html;
    let n = 0;
    return String(html).replace(/<h2[\s>]/g, (m) => {
      n += 1;
      if (n !== 3) return m;
      return `<aside class="carta-meio" aria-label="${news.nome}"><p><strong>${news.titulo}.</strong> ${news.chamada}</p><a class="botao" href="${news.url}/subscribe?utm_source=awhuuu&utm_medium=materia&utm_campaign=carta-meio" target="_blank" rel="noopener">Quero receber</a></aside>\n` + m;
    });
  });
  // Dias do ano para as páginas fixas do Neste Dia (/neste-dia/MM-DD/), uma por dia, indexáveis.
  eleventyConfig.addGlobalData("diasDoAno", () => {
    const dias = [];
    const d = new Date(Date.UTC(2024, 0, 1));
    while (d.getUTCFullYear() === 2024) {
      dias.push(String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0"));
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return dias;
  });
  // Contagem regressiva do clube (Bia, 20/12/2026): noites que faltam até uma data, no horário de Brasília,
  // na hora do build (o site é refeito de hora em hora). 0 = hoje; negativo = já passou.
  eleventyConfig.addFilter("noitesAte", (iso) => {
    const brt = new Date(Date.now() - 3 * 3600 * 1000);
    const hoje = Date.UTC(brt.getUTCFullYear(), brt.getUTCMonth(), brt.getUTCDate());
    const [a, m, d] = String(iso).split("-").map(Number);
    return Math.round((Date.UTC(a, m - 1, d) - hoje) / 86400000);
  });
  eleventyConfig.addFilter("diaPorExtenso", (md) => {
    const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    const [m, d] = String(md).split("-").map(Number);
    return `${d} de ${meses[m - 1]}`;
  });
  eleventyConfig.addFilter("nesteDiaCompleto", (base, extra, materias, bandas) => {
    const porSlug = Object.fromEntries((materias || []).map((m) => [m.fileSlug, m]));
    const fichas = Object.fromEntries(((bandas && bandas.bandas) || []).filter((b) => b.ativa !== false).flatMap((b) => [[b.musicbrainz, b.slug], [b.wikidata, b.slug]]).filter(([k]) => k));
    const out = {};
    for (const [dia, lista] of Object.entries(base || {})) {
      out[dia] = lista.map((e) => ({ ...e, ...(fichas[e.mb] || fichas[e.wd] ? { ficha: "/bandas/" + (fichas[e.mb] || fichas[e.wd]) + "/" } : {}) }));
    }
    for (const e of (extra && extra.itens) || []) {
      if (!e.data || !e.texto) continue;
      const m = porSlug[e.materia];
      (out[e.data] = out[e.data] || []).push({ tipo: "fato", ano: e.ano, texto: e.texto, ...(m ? { url: m.url, titulo: m.data.title } : {}), ...(e.link ? { url: e.link } : {}) });
    }
    for (const d in out) out[d].sort((a, b) => (a.tipo === "fato" ? -1 : 0) - (b.tipo === "fato" ? -1 : 0) || a.ano - b.ano);
    return out;
  });
  // Foto de um achado de matéria: o campo imagem; senão, a foto guardada em imagensProdutos (pelo ASIN da Amazon ou pelo link).
  // Se o mesmo produto aparece em outra loja na lista ("Tagima TG-530 (Amazon)" / "(Magalu)"), usa a foto dele.
  const fotoSimples = (a, fotos) => {
    if (a && a.imagem) return a.imagem;
    const url = String((a && a.url) || "");
    const asin = (url.match(/amazon\.com\.br\/(?:[^?]*\/)?dp\/([A-Z0-9]{10})/) || [])[1];
    if (asin && fotos && fotos.amazon && fotos.amazon[asin]) return `https://m.media-amazon.com/images/I/${fotos.amazon[asin]}._SL500_.jpg`;
    const links = (fotos && fotos.links) || {};
    return links[url] || links[url.split("?")[0]] || "";
  };
  const baseNome = (n) => String(n || "").replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+—\s+[^—]+$/, "").trim().toLowerCase();
  eleventyConfig.addFilter("comProdutos", (lista) => (lista || []).map(comProduto));
  eleventyConfig.addFilter("fotoAchado", (a, fotos, todos) => {
    const f = fotoSimples(a, fotos);
    if (f) return f;
    for (const b of todos || []) if (b !== a && baseNome(b.nome) === baseNome(a.nome)) { const g = fotoSimples(b, fotos); if (g) return g; }
    return "";
  });
  // Loja do lobo: junta os destaques escolhidos à mão com os "achados" das matérias publicadas.
  // O mesmo produto em várias lojas ("Tagima TG-530 (Amazon)", "(Magalu)"...) vira um cartão só, com um botão por loja.
  eleventyConfig.addFilter("lojaItens", (materias, destaques, fotos) => {
    // código Amazon (ASIN) do link, para achar a foto e juntar o achado ao destaque do mesmo produto
    const asin = (url) => (String(url || "").match(/amazon\.com\.br\/(?:[^?]*\/)?dp\/([A-Z0-9]{10})/) || [])[1] || "";
    const fotoDe = (url) => {
      const a = asin(url);
      if (a && fotos && fotos.amazon && fotos.amazon[a]) return `https://m.media-amazon.com/images/I/${fotos.amazon[a]}._SL500_.jpg`;
      const links = (fotos && fotos.links) || {};
      return links[String(url)] || links[String(url).split("?")[0]] || "";
    };
    const nomeLoja = (url) => {
      const u = String(url || "");
      if (/amazon\.|amzn\./.test(u)) return "Amazon";
      if (/mercadoli|meli\.la/.test(u)) return "Mercado Livre";
      if (/magazinevoce|magalu|magazineluiza/.test(u)) return "Magalu";
      if (/shopee/.test(u)) return "Shopee";
      try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "Loja"; }
    };
    const categoriaDe = (nome, editoria) => {
      const n = nome.toLowerCase();
      if (/^vinil|^lp\b|^box/.test(n)) return "Vinil";
      if (/^cd\b/.test(n)) return "CD";
      if (/^livro|^e-book|^hq\b|^gibi/.test(n)) return "Livro";
      if (/^dvd|^blu-ray|^filme/.test(n)) return "Vídeo";
      if (editoria === "garagem") return "Instrumento e equipamento";
      if (editoria === "trapos-e-bugigangas") return "Roupa e acessório";
      return "Outros";
    };
    const limpa = (nome) =>
      String(nome)
        .replace(/\s*\((amazon|mercado livre|magalu|shopee)\)\s*$/i, "")
        .replace(/\s+—\s+(amazon|mercado livre|magalu|shopee)\s*$/i, "")
        .replace(/^(vinil duplo|vinil|cd|livro|e-book|dvd|blu-ray|box|lp)\s*:\s*/i, "")
        .trim();
    const itens = [];
    for (const d of destaques || []) {
      if (d.ativo === false || !d.nome) continue;
      itens.push({
        nome: d.nome, categoria: d.categoria || "Outros", texto: d.texto || "", imagem: d.imagem || "",
        lojas: (d.lojas || []).filter((l) => l.url).flatMap((l) => {
          const r = comProduto(l);
          return r.ofertas ? r.ofertas.map((o) => ({ loja: nomeLoja(o.url), url: o.url })) : [{ loja: l.loja || nomeLoja(l.url), url: l.url }];
        }),
        de_onde: d.de_onde || "", de_onde_link: d.de_onde_link || "", destaque: true,
        pagina: (() => { const id = (d.lojas || []).map((l) => produtoDoLink(l.url)).find(Boolean); return id ? `/p/${id}/` : ""; })(),
      });
      const ult = itens[itens.length - 1];
      if (!ult.imagem) ult.imagem = ult.lojas.map((l) => fotoDe(l.url)).find(Boolean) || "";
    }
    const porAsin = new Map();
    for (const it of itens) for (const l of it.lojas) if (asin(l.url)) porAsin.set(asin(l.url), it);
    const porChave = new Map();
    for (const m of materias || []) {
      for (const bruto of m.data.achados || []) {
        const a = comProduto(bruto);
        if (!a || !a.url || !a.nome) continue;
        const igual = porAsin.get(asin(a.url));
        if (igual) {
          if (!igual.imagem) igual.imagem = a.imagem || fotoDe(a.url);
          continue;
        }
        const nome = limpa(a.nome);
        const categoria = a.categoria || categoriaDe(a.nome, m.data.editoria);
        const idProd = a.produto || produtoDoLink(a.url);
        const chave = idProd ? "p:" + idProd : categoria + "|" + nome.toLowerCase();
        let it = porChave.get(chave) || (idProd && itens.find((x) => x.pagina === `/p/${idProd}/`));
        if (it && !porChave.has(chave)) porChave.set(chave, it);
        if (!it) {
          it = { nome, categoria, texto: "", imagem: "", lojas: [], de_onde: m.data.title, de_onde_link: m.url, data: m.date };
          porChave.set(chave, it);
          itens.push(it);
        }
        if (!it.imagem) it.imagem = a.imagem || fotoDe(a.url);
        for (const o of a.ofertas || [{ url: a.url }]) if (!it.lojas.some((l) => l.url === o.url)) it.lojas.push({ loja: nomeLoja(o.url), url: o.url });
        if (idProd) it.pagina = "/p/" + idProd + "/";
      }
    }
    // Loja própria (Uma Penca) só aparece no bloco "Coisas do Awhuuu!"; um cartão por produto.
    const vistos = new Set();
    return itens.filter((i) => {
      i.lojas = i.lojas.filter((l) => !/umapenca\.com/.test(l.url));
      if (!i.lojas.length) return false;
      const k = i.pagina || i.categoria + "|" + i.nome.toLowerCase();
      if (vistos.has(k)) return false;
      vistos.add(k);
      return true;
    });
  });

  eleventyConfig.addFilter("mapaMaterias", (materias) => Object.fromEntries((materias || []).map((m) => [m.fileSlug, { url: m.url, titulo: m.data.title, capa: m.data.capa || "" }])));
  // família visual do patch da banda, pelo estilo (só muda a cor do patch; não aparece escrita)
  // cartão sem foto nem logo: um tom próprio por nome (estável), em vez do mesmo cabeçalho para todos
  eleventyConfig.addFilter("tom", (nome) => {
    let h = 0;
    for (const ch of String(nome || "")) h = (h * 31 + ch.codePointAt(0)) >>> 0;
    return h % 6;
  });
  eleventyConfig.addFilter("familiaEstilo", (estilos) => {
    const t = (estilos || []).join(" ").toLowerCase();
    if (/metal|thrash|grind|doom/.test(t)) return "metal";
    if (/punk|hardcore|riot|ska|oi!/.test(t)) return "punk";
    if (/blues|gospel|rock and roll|rockabilly|r&b|soul|merseybeat/.test(t)) return "raiz";
    if (/grunge|alternative|indie|post-punk|gothic|new wave|shoegaze|noise/.test(t)) return "alt";
    return "rock";
  });
  // linha do tempo da banda: barras dos integrantes e discos num mesmo eixo de anos
  eleventyConfig.addFilter("linhaDoTempo", (b) => {
    const ano = (v) => parseInt(String(v || "").slice(0, 4), 10) || null;
    const hoje = new Date().getFullYear();
    const mem = (b.integrantes || []).filter((i) => ano(i.desde));
    const discos = (b.discografia || []).filter((d) => ano(d.ano));
    const ini = Math.min(...[ano(b.inicio), ...mem.map((i) => ano(i.desde)), ...discos.map((d) => ano(d.ano))].filter(Boolean));
    if (!isFinite(ini)) return null;
    const fim = Math.max(ano(b.fim) || hoje, ...mem.map((i) => ano(i.ate) || 0), ...discos.map((d) => ano(d.ano)));
    const total = fim - ini + 1;
    const pos = (a) => ((a - ini) / total) * 100;
    const marcas = [];
    const passo = total > 45 ? 10 : total > 20 ? 5 : total > 8 ? 2 : 1;
    for (let a = Math.ceil(ini / passo) * passo; a <= fim; a += passo) marcas.push({ ano: a, pos: pos(a) });
    return {
      ini, fim,
      marcas,
      membros: mem.map((i) => {
        const d = ano(i.desde), a = ano(i.ate) || (ano(b.fim) || hoje);
        return { nome: i.nome, funcao: i.funcao, esq: pos(d), larg: Math.max(((a - d + 1) / total) * 100, 1.2), periodo: d + (i.ate ? (ano(i.ate) === d ? "" : "–" + ano(i.ate)) : (b.fim ? "–" + ano(b.fim) : " até hoje")), atual: !i.ate && !b.fim };
      }),
      semData: (b.integrantes || []).filter((i) => !ano(i.desde)),
      discos: discos.map((d) => ({ titulo: d.titulo, ano: ano(d.ano), pos: pos(ano(d.ano)) + 50 / total }))
    };
  });
  // Desafios da Copa com estreia marcada (campo "desde", ISO com fuso): só entram na prateleira a partir dela.
  // Um desafio novo por semana (redacao:desafio-semanal, 22/12/2026); MOSTRAR_FUTURO=1 mostra todos.
  eleventyConfig.addFilter("desafiosNoAr", (lista) =>
    (lista || []).filter((d) => MOSTRAR_FUTURO || !d.desde || new Date(d.desde) <= new Date()));
  // copa em destaque: a que está rolando; senão a próxima; senão a última que acabou
  eleventyConfig.addFilter("copaAtual", (copas) => {
    const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    const l = (copas || []).filter((c) => c.rodadas && c.rodadas.length);
    const ini = (c) => c.rodadas[0].inicio, fim = (c) => c.rodadas[c.rodadas.length - 1].fim;
    return l.find((c) => ini(c) <= hoje && hoje <= fim(c)) || l.filter((c) => ini(c) > hoje).sort((a, b) => ini(a).localeCompare(ini(b)))[0] || l.sort((a, b) => fim(b).localeCompare(fim(a)))[0];
  });
  eleventyConfig.addFilter("situacaoCopa", (c) => {
    const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    const ini = c.rodadas[0].inicio, fim = c.rodadas[c.rodadas.length - 1].fim;
    return hoje < ini ? "em breve" : hoje > fim ? "encerrada" : "valendo";
  });
  // vídeo do YouTube no meio do texto da matéria: {% video "link ou código", "legenda", "canal" %}
  eleventyConfig.addShortcode("video", (link, legenda = "", canal = "") => {
    const id = (String(link).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1] || (/^[\w-]{11}$/.test(link) ? link : "");
    if (!id) return "";
    const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    return `<figure class="video-materia"><div class="embed video"><button type="button" class="yt-lite" data-id="${id}" aria-label="Tocar o vídeo${legenda ? ": " + esc(legenda) : ""}" style="background-image:url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)"><span aria-hidden="true">▶</span></button></div>${legenda || canal ? `<figcaption>${esc(legenda)}${canal ? ` <span>Vídeo: ${esc(canal)}, no YouTube.</span>` : ""}</figcaption>` : ""}</figure>`;
  });
  // foto no meio do texto, com crédito: {% figura "url", "legenda", "crédito", "link da fonte" %}
  eleventyConfig.addShortcode("figura", (src, legenda = "", credito = "", fonte = "") => {
    const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const cred = credito ? (fonte ? `<a href="${esc(fonte)}" target="_blank" rel="noopener">${esc(credito)}</a>` : esc(credito)) : "";
    return `<figure class="figura-materia"><img src="${esc(src)}" alt="${esc(legenda)}" loading="lazy" referrerpolicy="no-referrer">${legenda || cred ? `<figcaption>${esc(legenda)}${cred ? ` <span>Foto: ${cred}.</span>` : ""}</figcaption>` : ""}</figure>`;
  });
  // capa original do disco, inteira: {% capadisco "led-zeppelin-i.webp", "Led Zeppelin (1969)", "Legenda", "arte de Fulano" %}
  // Os arquivos moram em src/img/discos/. Toda matéria sobre um disco leva uma (Evandro, 28/12/2026).
  eleventyConfig.addShortcode("capadisco", (arquivo, disco, legenda = "", arte = "") => {
    const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    return `<figure class="figura-materia capa-disco"><img src="/img/discos/${esc(arquivo)}" alt="Capa original do disco ${esc(disco)}" width="1000" height="1000" loading="lazy">${legenda || arte ? `<figcaption>${esc(legenda)}<span>Capa original de ${esc(disco)}${arte ? `. Arte: ${esc(arte)}` : ""}.</span></figcaption>` : ""}</figure>`;
  });
  // citação em destaque, com quem disse e onde: {% citacao "frase", "quem", "onde e quando", "link" %}
  eleventyConfig.addShortcode("citacao", (texto, quem = "", onde = "", link = "") => {
    const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const local = onde ? (link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(onde)}</a>` : esc(onde)) : "";
    return `<figure class="citacao"><blockquote><p>${esc(texto)}</p></blockquote>${quem || local ? `<figcaption>${esc(quem)}${local ? `<span>${local}</span>` : ""}</figcaption>` : ""}</figure>`;
  });
  // produto no meio do texto: {% produto "Vinil: Nome", "link de afiliado", "imagem", "por que ele está aqui" %}
  // O mesmo produto vai também no campo Achados, para entrar na Loja.
  eleventyConfig.addShortcode("produto", (nome, url, imagem = "", motivo = "") => {
    const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    if (!url) return "";
    let maisLojas = "";
    if (String(url).startsWith("p:")) {
      const r = comProduto({ url, imagem });
      url = r.url; imagem = r.imagem;
      if (r.ofertas.length > 1) maisLojas = `<a class="produto-mais" href="/p/${esc(r.produto)}/">Comparar ${r.ofertas.length} lojas</a>`;
    }
    const loja = /amazon\.|amzn\./.test(url) ? "na Amazon" : /mercadoli|mercadolivre/.test(url) ? "no Mercado Livre" : /magazineluiza|magalu/.test(url) ? "na Magalu" : /shopee/.test(url) ? "na Shopee" : /umapenca/.test(url) ? "na loja do Awhuuu!" : "na loja";
    const proprio = /umapenca/.test(url);
    return `<aside class="produto-materia" aria-label="Produto"><a href="${esc(url)}" target="_blank" rel="${proprio ? "noopener" : "sponsored noopener"}">${imagem ? `<img src="${esc(imagem)}" alt="" width="120" height="120" loading="lazy" referrerpolicy="no-referrer">` : ""}<span class="produto-texto"><strong>${esc(nome)}</strong>${motivo ? `<span>${esc(motivo)}</span>` : ""}<em>Ver ${loja}</em></span></a>${maisLojas}${proprio ? "" : `<small>Link de afiliado: o Awhuuu! ganha uma comissão se você comprar, sem custo a mais para você.</small>`}</aside>`;
  });
  // faixa, disco ou playlist do Spotify no meio do texto: {% spotify "link do Spotify" %}
  eleventyConfig.addShortcode("spotify", (link, titulo = "") => {
    const m = String(link || "").match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
    if (!m) return "";
    const alto = m[1] === "track" || m[1] === "episode" ? 152 : 352;
    return `<div class="spotify-materia"><iframe src="https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0" height="${alto}" title="${String(titulo || "Ouvir no Spotify").replace(/"/g, "&quot;")}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>`;
  });
  // boxe ao lado do texto (linha do tempo, "enquanto isso no Brasil", ficha de disco):
  // {% box "Título do boxe" %} texto em markdown, pode ter lista {% endbox %}
  eleventyConfig.addPairedShortcode("box", (conteudo, titulo = "") => {
    const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    return `<aside class="box-materia">${titulo ? `<h3>${esc(titulo)}</h3>` : ""}${mdBox.render(String(conteudo || "").trim())}</aside>`;
  });
  eleventyConfig.addFilter("hojeISO", () => new Date().toISOString().slice(0, 10));
  eleventyConfig.addFilter("casasAtivas", (casas) => ((casas && casas.casas) || []).filter((c) => c.ativa !== false));

  // vídeo a partir do link colado no CMS
  eleventyConfig.addFilter("videoDe", (url) => {
    const u = String(url || "").trim();
    let m;
    if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{6,})/)))
      return { tipo: "youtube", id: m[1], vertical: /\/shorts\//.test(u), url: u };
    if ((m = u.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/))) return { tipo: "tiktok", id: m[1], url: u.split("?")[0] };
    if (/instagram\.com\/(?:reel|p|tv)\//.test(u)) return { tipo: "instagram", url: u.split("?")[0] };
    return { tipo: "", url: u };
  });

  eleventyConfig.addFilter("diaShow", (d) => {
    const dt = new Date(String(d).slice(0, 10) + "T12:00:00Z");
    return dt.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short", timeZone: "UTC" });
  });

  eleventyConfig.addFilter("daEditoria", (materias, slug) =>
    (materias || []).filter((m) => m.data.editoria === slug)
  );
  eleventyConfig.addFilter("editoriaPor", (lista, slug) =>
    (lista || []).find((e) => e.slug === slug) || {}
  );
  // data só (meia-noite UTC) fica em UTC; data com hora (ex.: Hora do Lobo, 23h58 de Brasília) usa o fuso de Brasília
  eleventyConfig.addFilter("dataBR", (d) => {
    const x = new Date(d);
    const soData = x.getUTCHours() === 0 && x.getUTCMinutes() === 0 && x.getUTCSeconds() === 0;
    return x.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: soData ? "UTC" : "America/Sao_Paulo" });
  });
  eleventyConfig.addFilter("dataISO", (d) => new Date(d).toISOString());
  eleventyConfig.addFilter("limite", (arr, n) => (arr || []).slice(0, n));

  // playlists do canal na ordem da home: as das matérias já no ar (mais nova primeiro),
  // depois as avulsas (cartas, especiais), depois as das matérias que ainda vão sair
  eleventyConfig.addFilter("playlistsDaHome", (playlists, materias) => {
    const noAr = new Map((materias || []).filter((m) => m.data.youtube_playlist).map((m) => [m.data.youtube_playlist, m]));
    const lista = (playlists || []).map((p, i) => {
      const m = noAr.get(p.id);
      if (m) return { ...p, url_materia: m.url, grupo: 0, ordem: -m.date.getTime() };
      if (p.data_materia && new Date(p.data_materia) > new Date()) return { ...p, em_breve: true, grupo: 2, ordem: new Date(p.data_materia).getTime() };
      return { ...p, grupo: 1, ordem: i };
    });
    return lista.sort((a, b) => a.grupo - b.grupo || a.ordem - b.ordem);
  });
  eleventyConfig.addFilter("diaMes", (d) =>
    new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "America/Sao_Paulo" })
  );
  eleventyConfig.addFilter("absoluta", (url, base) => new URL(url, base).href);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
