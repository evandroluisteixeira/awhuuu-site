"""Busca na loja Magalu do Awhuuu! e mostra o que achou — ferramenta para trocar ou somar ofertas à mão.

Roda pelo GitHub Actions (workflow "Buscar na loja Magalu", só manual), porque o Magalu não abre fora dele.
Não grava nada: cada anúncio vira um aviso (notice) da execução, com preço, vendedor, nota, vendas e link,
que o Claude ou o Muse leem pela API do GitHub. Critérios de confiança iguais aos do garimpo (scripts/garimpo.py).
Uso: python3 scripts/busca_magalu.py "termo 1" "termo 2" ...
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import garimpo as g  # noqa: E402


def confiavel(p):
    det = (p.get("seller") or {}).get("details") or {}
    return ((det.get("score") or 0) >= g.REGRAS["nota_vendedor_min"] and (det.get("totalSales") or 0) >= g.REGRAS["vendas_vendedor_min"]
            and ((det.get("deliveryRate") or {}).get("status") or "success") == "success" and p.get("available", True))


def main(termos):
    for termo in termos:
        try:
            ps = g.buscar_magalu(termo)
        except Exception as e:  # noqa: BLE001
            print(f"::warning::busca '{termo}' falhou: {e}")
            continue
        print(f"{termo}: {len(ps)} anúncios")
        # 24/12: vendedor dentro das regras do garimpo vem primeiro, para o anúncio bom não ficar fora da lista
        for p in sorted(ps, key=lambda p: not confiavel(p))[:8]:
            v = p.get("seller") or {}
            det = v.get("details") or {}
            preco = g.preco_num(p, "price") or g.preco_num(p, "fullPrice")
            url = g.LOJA + (p.get("path") or p.get("url") or "")
            print(f"::notice::[{termo}] {p.get('title','')[:90]} | {g.reais(preco)} | disponível={p.get('available', True)} | "
                  f"vendedor={v.get('description') or v.get('id')} nota={det.get('score')} vendas={det.get('totalSales')} "
                  f"desde={str(det.get('sellerSince') or '')[:10]} entrega={(det.get('deliveryRate') or {}).get('status')} | {url} | imagem={(p.get('image') or '').replace('{w}x{h}', '500x500')}")


if __name__ == "__main__":
    main([t for t in sys.argv[1:] if t.strip()])
