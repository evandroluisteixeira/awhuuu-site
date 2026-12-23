#!/usr/bin/env python3
"""Shows do mês por estado, prontos para colar na carta do Clube da Lua Cheia (promessa de /clube/).

Pega a próxima lua cheia (scripts/lua_cheia.py) e lista os shows da agenda desse dia até a véspera da lua seguinte:
SC primeiro, depois os outros estados. Grava substack/shows-AAAA-MM-DD.md (o dia é o da carta).
Roda toda segunda, depois da agenda (.github/workflows/shows-do-mes.yml), sem créditos do Claude.
Uso: python3 scripts/shows_do_mes.py [AAAA-MM-DD da lua cheia]
"""
import contextlib
import datetime as dt
import io
import json
import pathlib
import re
import sys

R = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R / "scripts"))
with contextlib.redirect_stdout(io.StringIO()):
    from lua_cheia import LUAS_CHEIAS, hoje
from carta_mensal import DIAS, linha, norm

luas = sorted(LUAS_CHEIAS)
lua = sys.argv[1] if len(sys.argv) > 1 else next((x for x in luas if x >= hoje.isoformat()), None)
if not lua:
    print("::warning::A tabela de luas cheias acabou: atualizar scripts/lua_cheia.py.")
    sys.exit(0)
seguinte = next((x for x in luas if x > lua), None)
fim = dt.date.fromisoformat(seguinte) - dt.timedelta(days=1) if seguinte else dt.date.fromisoformat(lua) + dt.timedelta(days=28)
d = lambda x: f"{x.day}/{x.month}"

vistos, por_uf = set(), {}
for s in sorted(json.loads((R / "src/_data/agenda.json").read_text(encoding="utf-8"))["shows"], key=lambda s: s.get("data", "")):
    chave = (s.get("data"), norm(s.get("banda"))[:40])
    if s.get("publicidade") or not lua <= str(s.get("data", "")) <= fim.isoformat() or chave in vistos:
        continue
    vistos.add(chave)
    dia = dt.date.fromisoformat(s["data"])
    onde = ", ".join(dict.fromkeys(x for x in (s.get("local", ""), s.get("cidade", "")) if x and not re.match(r"(rua|r\.|av)", x, re.I)))
    link = s.get("link_ingresso") or s.get("link_evento")
    nome = f"[{s['banda']}]({link})" if link else s["banda"]
    por_uf.setdefault(s.get("estado") or s.get("pais") or "Outros lugares", []).append(
        f"- **{DIAS[dia.weekday()]} {d(dia)}** · {nome} · {onde} · _{linha(s)}_")

L = [f"## Os shows da lua: de {d(dt.date.fromisoformat(lua))} a {d(fim)}", ""]
for uf in sorted(por_uf, key=lambda u: (u != "SC", -len(por_uf[u]), u)):
    L += [f"### {'Santa Catarina' if uf == 'SC' else uf}", "", *por_uf[uf], ""]
if not por_uf:
    L += ["_Nenhum show na agenda para esses dias ainda._", ""]
L += ["Show muda de data: confira com a casa antes de sair. A agenda inteira, com filtro por cidade: https://awhuuu.com.br/agenda/", ""]
saida = R / "substack" / f"shows-{lua}.md"
saida.write_text("\n".join(L), encoding="utf-8")
print(f"{saida.name}: {len(vistos)} shows em {len(por_uf)} estados")
