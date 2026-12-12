// Preço e estoque "vivos" de cada oferta de loja.
//
// Fonte automática: src/_data/precos.json, gravado pelo GitHub Actions (scripts/precos_estoque.py,
// .github/workflows/precos.yml), sem créditos do Claude. Ele lê Mercado Livre e Magalu.
// Regras (Evandro, 4/12/2026: o cliente escolhe a loja; nada de anúncio com preço vencido):
//  - Amazon: o site NÃO mostra preço. O contrato de Associados só permite preço vindo da API oficial
//    (Creators API / PA API), que só libera depois das primeiras vendas. O botão diz "ver preço · Amazon".
//  - Oferta que o robô achou fora do ar (esgotada, anúncio pausado) some do site; o produto cai para a
//    próxima loja. Se nenhuma sobrar, a página do produto diz que está esgotado e aponta a banda.
//  - Preço lido pelo robô vale até a próxima leitura (2 vezes por semana).
//  - Shopee: preço lido pela API de afiliados (src/_data/precos_shopee.json, scripts/shopee_precos.py), vale 10 dias.
//  - Preço digitado à mão (Shopee sem leitura, ou loja que o robô não leu) só aparece por VALIDADE_DIAS.
//    Depois disso o botão mostra "ver preço": melhor sem número do que com número vencido.
import { readFileSync, existsSync } from "node:fs";

export const VALIDADE_DIAS = 10;
const ARQ = new URL("../src/_data/precos.json", import.meta.url);
const BASE = existsSync(ARQ) ? JSON.parse(readFileSync(ARQ, "utf8")) : { ofertas: {} };
// Shopee (12/12/2026): preço lido pela API de afiliados (scripts/shopee_precos.py) em src/_data/precos_shopee.json.
// Vale VALIDADE_DIAS a partir da leitura (lido_em), como o preço manual: robô parado não deixa preço velho no ar.
const ARQ_SHOPEE = new URL("../src/_data/precos_shopee.json", import.meta.url);
const SHOPEE = existsSync(ARQ_SHOPEE) ? JSON.parse(readFileSync(ARQ_SHOPEE, "utf8")).ofertas || {} : {};
const LIDAS = { ...(BASE.ofertas || {}) };
for (const [u, o] of Object.entries(SHOPEE)) {
  const dias = o.lido_em ? (Date.now() - new Date(o.lido_em + "T12:00:00-03:00")) / 86400e3 : Infinity;
  if (o.preco && dias <= VALIDADE_DIAS && !LIDAS[u]) LIDAS[u] = o;
}

export function lojaDe(url) {
  const u = String(url || "");
  if (/meli\.la|mercadoli[vb]re/.test(u)) return "Mercado Livre";
  if (/amazon\.|amzn\./.test(u)) return "Amazon";
  if (/shopee|collshp/.test(u)) return "Shopee";
  if (/magazinevoce|magalu|magazineluiza/.test(u)) return "Magalu";
  if (/umapenca/.test(u)) return "Uma Penca";
  try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return "Loja"; }
}

// "2/12", "28/11/2026", "2026-12-03" ou "2026-12-03T12:00" -> Date (sem ano = o mais recente que não passa de hoje + 1 dia)
export function dataDe(s, hoje = new Date()) {
  const t = String(s || "").trim();
  let m = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  m = t.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/);
  if (!m) return null;
  let ano = m[3] ? +m[3] : hoje.getFullYear();
  if (ano < 100) ano += 2000;
  let d = new Date(ano, +m[2] - 1, +m[1]);
  if (!m[3] && d - hoje > 86400e3) d = new Date(ano - 1, +m[2] - 1, +m[1]);
  return d;
}

const ddmm = (d) => `${d.getDate()}/${d.getMonth() + 1}`;

export function numero(preco) {
  const m = String(preco || "").replace(/\s/g, "").match(/(\d{1,3}(?:\.\d{3})*|\d+)(?:,(\d{1,2}))?/);
  return m ? parseFloat(m[1].replace(/\./g, "") + "." + (m[2] || "0")) : null;
}

// Situação de uma oferta: { preco, em, esgotado, amazon, auto }
export function vivo(url, preco, em, hoje = new Date()) {
  const u = String(url || "");
  if (/amazon\.|amzn\./.test(u)) return { preco: "", em: "", esgotado: false, amazon: true, auto: false };
  const r = LIDAS[u];
  if (r && r.disponivel === false) return { preco: "", em: r.visto || "", esgotado: true, amazon: false, auto: true };
  if (r && r.preco) return { preco: r.preco, em: r.visto || "", esgotado: false, amazon: false, auto: true };
  const d = dataDe(em, hoje);
  if (preco && d && (hoje - d) / 86400e3 <= VALIDADE_DIAS) return { preco, em: ddmm(d), esgotado: false, amazon: false, auto: false };
  return { preco: "", em: "", esgotado: false, amazon: false, auto: false };
}

// Texto do preço para botões e cartões
export function rotuloPreco(v) {
  if (v.esgotado) return "esgotado";
  return v.preco || "ver preço";
}

// Ofertas de um produto, prontas para mostrar: tira as esgotadas, põe preço vivo, ordena do menor
// para o maior (sem preço vai para o fim) e marca a mais barata quando a comparação é permitida
// (sem Amazon na lista: o contrato proíbe comparar sem mostrar o preço dela).
export function arrumaOfertas(ofertas, emPadrao) {
  const todas = (ofertas || []).map((o) => {
    const v = vivo(o.url, o.preco, o.precos_em || emPadrao);
    return { ...o, loja: o.loja || lojaDe(o.url), preco: v.preco, preco_txt: rotuloPreco(v), precos_em: v.em, esgotado: v.esgotado, amazon: v.amazon, preco_manual: o.preco || "" };
  });
  const ativas = todas.filter((o) => !o.esgotado);
  ativas.sort((a, b) => {
    const x = numero(a.preco), y = numero(b.preco);
    if (x == null && y == null) return 0;
    if (x == null) return 1;
    if (y == null) return -1;
    return x - y;
  });
  // "menor preço" só entre o mesmo formato (CD com CD, vinil com vinil) e lojas diferentes
  if (!ativas.some((o) => o.amazon)) {
    const formato = (o) => String(o.rotulo || "").toLowerCase().split(/[\s:]/)[0] || "-";
    const grupos = {};
    for (const o of ativas) if (numero(o.preco) != null) (grupos[formato(o)] ||= []).push(o);
    for (const g of Object.values(grupos)) if (new Set(g.map((o) => o.loja)).size > 1) g[0].menor = true;
  }
  return { ativas, esgotadas: todas.filter((o) => o.esgotado) };
}

export const precosAtualizados = BASE.atualizado || "";
