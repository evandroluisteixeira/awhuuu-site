#!/usr/bin/env python3
"""Mostra o placar das votações da Pedrada (/pauta/votar/). Uso: python3 scripts/placar_votacao.py [id]
Leitura pública, sem senha: usa a chave pública que já está no site."""
import json, pathlib, sys, urllib.request
R = pathlib.Path(__file__).resolve().parent.parent
f = json.loads((R / "src/_data/clube.json").read_text())["formulario"]
def rpc(nome, args):
    q = urllib.request.Request(f["supabase_url"] + "/rest/v1/rpc/" + nome, json.dumps(args).encode(),
        {"apikey": f["chave_publica"], "Authorization": "Bearer " + f["chave_publica"], "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(q, timeout=20))
for v in json.loads((R / "src/_data/votacoes.json").read_text())["votacoes"]:
    if len(sys.argv) > 1 and v["id"] != sys.argv[1]: continue
    p = {x["opcao"]: x["votos"] for x in rpc("placar_pauta", {"p_votacao": v["id"]})}
    print(f'{v["id"]} (fecha {v["fecha_em"][:16]})', "" if p else "- ainda não está no banco")
    for o in v["opcoes"]:
        if p: print(f'  {p.get(o["id"], 0):4}  {o["titulo"]}')
