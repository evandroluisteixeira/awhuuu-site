#!/usr/bin/env python3
"""Guarda da Carta da Lua Cheia: diz se hoje (America/Sao_Paulo) é dia de lua cheia.

Tabela de luas cheias no horário de Brasília, conferida em 15/12/2026
(23/12/2026 + as 12 de 2027). Quando a tabela acabar, o guarda avisa no log
e a carta não sai — é só acrescentar as datas do ano seguinte.
Uso no GitHub Actions: escreve hoje=true/false no $GITHUB_OUTPUT.
"""
import datetime as dt
import os

LUAS_CHEIAS = {
    "2026-12-23",
    "2027-01-22", "2027-02-20", "2027-03-22", "2027-04-20", "2027-05-20",
    "2027-06-18", "2027-07-18", "2027-08-17", "2027-09-15", "2027-10-15",
    "2027-11-14", "2027-12-13",
}

try:
    from zoneinfo import ZoneInfo
    hoje = dt.datetime.now(ZoneInfo("America/Sao_Paulo")).date()
except Exception:
    hoje = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=3)).date()

eh_cheia = hoje.isoformat() in LUAS_CHEIAS
print(f"Hoje em Brasília: {hoje.isoformat()} — lua cheia: {'sim' if eh_cheia else 'não'}")
if hoje.isoformat() > max(LUAS_CHEIAS):
    print("::warning::A tabela de luas cheias acabou — atualizar scripts/lua_cheia.py.")

saida = os.environ.get("GITHUB_OUTPUT")
if saida:
    with open(saida, "a") as f:
        f.write(f"hoje={'true' if eh_cheia else 'false'}\n")
