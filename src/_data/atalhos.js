// Endereços curtos dos achados (awhuuu.com.br/<curto>/), que aparecem na tela dos vídeos (Bia, 24/12/2026).
// O campo "curto" é preenchido por scripts/atalho.py. Um endereço pode servir a mais de um achado ao longo
// do tempo (ex.: /ozzy/ em dezembro e em fevereiro): a página leva ao último que já foi ao ar.
import { readFileSync } from "node:fs";

export default function () {
  const { achados } = JSON.parse(readFileSync(new URL("./achadosDoLobo.json", import.meta.url), "utf8"));
  const por = {};
  for (const a of achados) {
    if (!a.curto) continue;
    const destino = `/p/${a.produto || a.id}/?utm_source=video&utm_medium=atalho&utm_campaign=${a.curto}`;
    (por[a.curto] = por[a.curto] || []).push({ data: a.data, destino, nome: a.nome });
  }
  return Object.entries(por).map(([curto, itens]) => ({ curto, itens: itens.sort((x, y) => x.data.localeCompare(y.data)) }));
}
