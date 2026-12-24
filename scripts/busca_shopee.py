"""Busca na Shopee pela API de afiliados e mostra o que achou, com o link curto de afiliado já pronto.

Irmão do scripts/busca_magalu.py (24/12/2026, pedido do Evandro: resolver as ofertas que faltavam). Roda pelo GitHub
Actions (workflow "Buscar na Shopee", só manual), porque os segredos moram lá. Não grava nada no site.
Uso: python3 scripts/busca_shopee.py "termo 1" "termo 2" ...
"""
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shopee_vitrine as sv  # noqa: E402


def main(termos):
    if not sv.APP_ID or not sv.SECRET:
        print("Sem SHOPEE_APP_ID/SHOPEE_SECRET: nada a fazer.")
        return
    for termo in termos:
        try:
            ns = [n for n in sv.buscar(termo) if not sv.vetado(n)]
        except Exception as e:  # noqa: BLE001
            print(f"::warning::busca '{termo}' falhou: {e}")
            continue
        print(f"{termo}: {len(ns)} anúncios")
        palavras = [p for p in sv._norm(termo).split() if len(p) > 1]
        serve = lambda n: all(p in sv._norm(n.get("productName")) for p in palavras)  # noqa: E731
        ns = sorted((n for n in ns if serve(n)), key=lambda n: (sv.num(n.get("ratingStar")) >= 4.6, sv.num(n.get("sales"))), reverse=True)
        for n in ns[:6]:
            try:
                url = sv.link_curto(n.get("productLink") or n["offerLink"], "busca")
            except Exception as e:  # noqa: BLE001
                url = f"sem link ({str(e)[:60]})"
            print(f"::notice::[{termo}] {n.get('productName', '')[:110]} | {sv.preco_br(n.get('priceMin') or n.get('price'))} | loja={n.get('shopName')} "
                  f"nota={n.get('ratingStar')} vendas={n.get('sales')} comissão={n.get('commissionRate')} id={n.get('itemId')} | {url} | imagem={n.get('imageUrl')}")
        time.sleep(1)


if __name__ == "__main__":
    main([t.strip() for t in sys.argv[1:] if t.strip()])
