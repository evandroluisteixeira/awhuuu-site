// Cadastro único de produtos: junta as vitrines das bandas (vitrines.json) e os achados do lobo
// (achadosDoLobo.json). Cada produto vira a página fixa awhuuu.com.br/p/<id>/, com todas as ofertas.
// O id vem do campo "id" do item da vitrine; o achado que não está em vitrine usa o próprio id.
// Endereço fixo: se um link de loja mudar, troca só o url no JSON; o /p/<id>/ continua o mesmo.
import { readFileSync } from "node:fs";
import { arrumaOfertas } from "../../lib/precos.js";
const ler = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));


function loja(url) {
  if (/meli\.la|mercadoli[vb]re/.test(url)) return "Mercado Livre";
  if (/amazon\./.test(url)) return "Amazon";
  if (/shopee/.test(url)) return "Shopee";
  if (/magazinevoce|magalu|magazineluiza/.test(url)) return "Magalu";
  if (/umapenca/.test(url)) return "Uma Penca";
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return "Loja"; }
}

function imagem(src) {
  return src && !src.startsWith("http") ? src.replace(/^src/, "") : src;
}

export default function () {
  const vitrines = ler("./vitrines.json");
  const { achados } = ler("./achadosDoLobo.json");
  const nomeBanda = Object.fromEntries(ler("./bandas.json").bandas.map((b) => [b.slug, b.nome]));
  const lista = [];
  const porId = {};

  for (const [slug, v] of Object.entries(vitrines)) {
    if (slug.startsWith("_")) continue;
    for (const sec of v.secoes) {
      for (const it of sec.itens) {
        const p = {
          id: it.id,
          nome: it.nome,
          nota: it.nota || "",
          imagem: it.imagem,
          banda: slug,
          bandaNome: nomeBanda[slug] || slug,
          secao: sec.nome,
          precos_em: v.precos_em,
          ofertas: it.ofertas.map((o) => ({ ...o, loja: loja(o.url) })),
          achados: []
        };
        lista.push(p);
        porId[p.id] = p;
      }
    }
  }

  for (const a of achados) {
    const oferta = { rotulo: "Achado do lobo", preco: a.preco, url: a.url, loja: a.loja || loja(a.url), precos_em: a.preco_em };
    const alvo = a.produto && porId[a.produto];
    if (alvo) {
      alvo.achados.push(a.id);
      if (!alvo.ofertas.some((o) => o.url === a.url)) alvo.ofertas.unshift(oferta);
      continue;
    }
    const p = {
      id: a.produto || a.id, // o post do Facebook aponta para /p/<produto ou id>/
      nome: a.nome,
      nota: a.detalhe || "",
      imagem: imagem(a.foto),
      banda: a.banda || null,
      bandaNome: a.banda ? nomeBanda[a.banda] || a.banda : null,
      secao: null,
      precos_em: a.preco_em,
      ofertas: [oferta],
      achados: [a.id]
    };
    lista.push(p);
    porId[p.id] = p;
  }

  // produtos citados nas matérias (catalogo.json): novos, ou ofertas a mais para um produto que já existe
  for (const c of ler("./catalogo.json").produtos) {
    const ofertas = c.ofertas.map((o) => ({ ...o, loja: loja(o.url) }));
    const alvo = porId[c.id];
    if (alvo) {
      for (const o of ofertas) if (!alvo.ofertas.some((x) => x.url === o.url)) alvo.ofertas.push(o);
      if (!alvo.imagem && c.imagem) alvo.imagem = c.imagem;
      continue;
    }
    const p = {
      id: c.id,
      nome: c.nome,
      nota: c.nota || "",
      imagem: c.imagem || "",
      banda: c.banda || null,
      bandaNome: c.banda ? nomeBanda[c.banda] || c.banda : null,
      secao: null,
      precos_em: null,
      ofertas,
      achados: []
    };
    lista.push(p);
    porId[p.id] = p;
  }

  // garimpo automático (scripts/garimpo.py): disco que já existe ganha a oferta nova; disco novo vira produto
  let garimpo = { bandas: {} };
  try { garimpo = ler("./garimpo.json"); } catch (e) { /* sem garimpo ainda */ }
  // Vendedor internacional (Nocnoc, Montevidéu): fica, mas o comprador é avisado do prazo e de quem entrega
  // (decisão do Evandro, 9/12/2026; evidências em muse/entregas/2026-12-09-vendedores-garimpo.md).
  const INTERNACIONAL = /nocnoc/i;
  const comAviso = (o) => INTERNACIONAL.test(String(o.vendedor || ""))
    ? { ...o, rotulo: /importado/i.test(o.rotulo || "") ? o.rotulo : `${o.rotulo || ""} importado`.trim(),
        aviso: "Compra internacional: entrega da Nocnoc, vinda do Uruguai, com prazo maior; impostos podem ser cobrados à parte." }
    : { ...o };
  for (const [slug, itens] of Object.entries(garimpo.bandas || {})) {
    for (const g of itens) {
      const alvo = porId[g.id];
      if (alvo) {
        for (const o of g.ofertas) {
          if (!alvo.ofertas.some((x) => x.url === o.url || (x.loja === "Magalu" && x.rotulo === o.rotulo))) alvo.ofertas.push(comAviso(o));
        }
        if (!alvo.imagem && g.imagem) alvo.imagem = g.imagem;
        continue;
      }
      const p = {
        id: g.id,
        nome: g.nome,
        nota: "",
        imagem: g.imagem,
        banda: slug,
        bandaNome: nomeBanda[slug] || slug,
        secao: "Garimpo do lobo",
        garimpo: true,
        ofertas: g.ofertas.map(comAviso),
        achados: []
      };
      lista.push(p);
      porId[p.id] = p;
    }
  }

  // reposição automática (scripts/reposicao.py): oferta de Magalu ou Shopee que entra no lugar da que esgotou
  let reposicao = { produtos: {} };
  try { reposicao = ler("./reposicao.json"); } catch (e) { /* robô ainda não rodou */ }
  for (const [id, ofertas] of Object.entries(reposicao.produtos || {})) {
    const alvo = porId[id];
    if (!alvo) continue;
    for (const o of ofertas) if (!alvo.ofertas.some((x) => x.url === o.url)) alvo.ofertas.push(comAviso({ ...o, loja: loja(o.url) }));
  }

  // preço e estoque vivos (lib/precos.js): esgotadas saem, a mais barata vem primeiro
  for (const p of lista) {
    const { ativas, esgotadas } = arrumaOfertas(p.ofertas, p.precos_em);
    p.ofertas = ativas;
    p.esgotadas = esgotadas;
  }

  return { lista, porId };
}
