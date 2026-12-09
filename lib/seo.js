// Título, descrição e dados estruturados das páginas de produto (/p/<id>/) e de banda (/bandas/<slug>/),
// pensados para quem busca para comprar ("nevermind cd", "vinil abbey road preço").
// 9/12/2026: o Search Console tinha 12 páginas /p/ e de banda "rastreadas, mas não indexadas" e 14 "detectadas":
// títulos e descrições iguais de página para página ("X: onde comprar", "links oficiais, shows e lançamentos").
// Regra do Evandro (4/12): nada de preço gravado em texto que fica parado. Por isso a descrição não leva preço;
// o preço só vai no JSON-LD, que é gerado a cada publicação com os mesmos números da página.
import { numero } from "./precos.js";

const MUSICA = /\b(cd|vinil|lp|lps|compacto|dvd|blu-ray|caixa|k7|fita)\b/i;

// "CD e vinil", "CD, vinil e livro"...
export function formatos(ofertas) {
  const f = new Set();
  for (const o of ofertas || []) {
    const r = String(o.rotulo || "").toLowerCase();
    if (/\bcd/.test(r)) f.add("CD");
    if (/vinil|\blp|compacto/.test(r)) f.add("vinil");
    if (/dvd|blu-ray/.test(r)) f.add("DVD");
    if (/livro|e-book|capa dura/.test(r)) f.add("livro");
  }
  const l = [...f];
  return l.length <= 1 ? l[0] || "" : l.slice(0, -1).join(", ") + " e " + l[l.length - 1];
}

export function ehDisco(p) {
  return (p.ofertas || []).some((o) => MUSICA.test(String(o.rotulo || ""))) || /disco|estúdio|ao vivo|coletânea/i.test(p.secao || "");
}

const semAno = (nome) => String(nome || "").replace(/\s*\((\d{4})\)\s*$/, "").trim();
const anoDe = (nome) => (String(nome || "").match(/\((\d{4})\)\s*$/) || [])[1] || "";
const lojasDe = (ofertas) => [...new Set((ofertas || []).map((o) => o.loja).filter(Boolean))];
const corta = (t, n = 158) => (t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const junta = (l) => (l.length <= 1 ? l[0] || "" : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]);

export function tituloProduto(p) {
  const nome = semAno(p.nome);
  const banda = p.bandaNome && !nome.includes(p.bandaNome) ? ` – ${p.bandaNome}` : "";
  if (ehDisco(p)) {
    const f = formatos(p.ofertas);
    return `${nome}${banda}: ${f ? f + ", " : ""}preço e onde comprar`;
  }
  return `${nome}${banda}: preço e onde comprar`;
}

// "do Nirvana", "de Ozzy Osbourne": banda leva artigo, artista solo não.
let TIPOS = {};
export function registraBandas(bandas) {
  TIPOS = Object.fromEntries(((bandas && bandas.bandas) || []).map((b) => [b.slug, b.tipo]));
}
export const deBanda = (p) => (TIPOS[p.banda] === "artista" ? "de " : "do ") + p.bandaNome;

export function descProduto(p) {
  const nome = semAno(p.nome), ano = anoDe(p.nome);
  const lojas = lojasDe(p.ofertas);
  const f = ehDisco(p) ? formatos(p.ofertas) : "";
  const de = p.bandaNome && !nome.includes(p.bandaNome) ? `, ${deBanda(p)}` : "";
  let t = `${nome}${ano ? " (" + ano + ")" : ""}${de}${f ? ", em " + f : ""}: `;
  t += lojas.length > 1 ? `compare ${junta(lojas)} lado a lado e escolha a loja.` : lojas.length ? `link direto para ${lojas[0]}, conferido pelo lobo.` : "o lobo avisa quando voltar.";
  if (p.nota) t += " " + p.nota;
  return corta(t);
}

// Product com AggregateOffer (página que compara lojas, não vende). Só preços que a página mostra:
// sem Amazon (contrato), sem esgotado, sem "ver preço".
export function jsonldProduto(p, site) {
  const precos = (p.ofertas || [])
    .filter((o) => !o.amazon && !o.esgotado && o.preco_txt && /\d/.test(o.preco_txt))
    .map((o) => numero(o.preco_txt))
    .filter((n) => n && n > 0);
  const url = `${site.url}/p/${p.id}/`;
  const prod = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: semAno(p.nome) + (p.bandaNome && !p.nome.includes(p.bandaNome) ? ` – ${p.bandaNome}` : ""),
    url,
    description: descProduto(p)
  };
  if (p.imagem) prod.image = [p.imagem];
  if (precos.length) {
    prod.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "BRL",
      lowPrice: Math.min(...precos).toFixed(2),
      highPrice: Math.max(...precos).toFixed(2),
      offerCount: precos.length,
      availability: "https://schema.org/InStock"
    };
  }
  const trilha = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Awhuuu!", item: site.url + "/" },
      ...(p.bandaNome
        ? [{ "@type": "ListItem", position: 2, name: "Bandas", item: site.url + "/bandas/" },
           { "@type": "ListItem", position: 3, name: p.bandaNome, item: `${site.url}/bandas/${p.banda}/` }]
        : [{ "@type": "ListItem", position: 2, name: "Loja", item: site.url + "/loja/" }]),
      { "@type": "ListItem", position: p.bandaNome ? 4 : 3, name: semAno(p.nome) }
    ]
  };
  // precisa entrar seguro dentro de <script>
  return JSON.stringify(prod.offers || p.imagem ? [prod, trilha] : [trilha]).replace(/</g, "\\u003c");
}

// Outros produtos da mesma banda (links internos: ajudam o Google a achar e a valorizar as páginas /p/).
export function irmaos(p, lista, n = 8) {
  if (!p.banda) return [];
  return (lista || []).filter((x) => x.banda === p.banda && x.id !== p.id && (x.ofertas || []).length).slice(0, n);
}

// ---------- bandas ----------
const lista = (v) => (Array.isArray(v) ? v : []);

export function produtosDaBanda(banda, produtos) {
  return ((produtos && produtos.lista) || []).filter((p) => p.banda === banda.slug && (p.ofertas || []).length);
}

export function tituloBanda(banda, produtos) {
  const ps = produtosDaBanda(banda, produtos);
  const discos = ps.filter(ehDisco);
  if (discos.length) {
    const f = formatos(discos.flatMap((p) => p.ofertas)) || "CD e vinil";
    return `${banda.nome}: discos em ${f}, onde comprar e shows`;
  }
  return `${banda.nome}: discografia, links oficiais e shows`;
}

export function descBanda(banda, produtos) {
  if (banda.texto) return corta(banda.texto);
  const est = lista(banda.estilos)[0] || "";
  const ano = banda.tipo === "artista" ? "" : String(banda.inicio || "").slice(0, 4);
  const quem = [est, banda.pais, ano ? "desde " + ano : ""].filter(Boolean).join(", ");
  const ps = produtosDaBanda(banda, produtos);
  const discos = ps.filter(ehDisco);
  const nd = lista(banda.discografia).length;
  let t = `${banda.nome}${quem ? " (" + quem + ")" : ""}: `;
  const partes = [];
  if (discos.length) partes.push(`${discos.length} ${discos.length === 1 ? "disco" : "discos"} em ${formatos(discos.flatMap((p) => p.ofertas)) || "CD e vinil"} com as lojas lado a lado`);
  else if (ps.length) partes.push(`${ps.length} ${ps.length === 1 ? "produto" : "produtos"} com as lojas lado a lado`);
  if (nd) partes.push(`discografia com ${nd} ${nd === 1 ? "álbum" : "álbuns"}`);
  if (lista(banda.integrantes).length) partes.push("integrantes");
  partes.push("links oficiais", "próximos shows");
  t += junta(partes) + ".";
  return corta(t);
}
