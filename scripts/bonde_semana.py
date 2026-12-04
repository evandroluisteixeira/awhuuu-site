#!/usr/bin/env python3
"""Último Bonde automático: toda quinta monta o carrossel dos shows de sexta a domingo e põe na fila de publicação.

Roda no GitHub Actions (.github/workflows/bonde.yml), sem Claude. Usa scripts/bonde_carrossel.py (agenda em
src/_data/agenda.json, 7 shows no máximo, Santa Catarina primeiro), grava as imagens em img/posts/bonde/<sexta>/
e acrescenta em src/_data/posts_avulsos.json três posts: Instagram e Facebook na sexta às 12h, TikTok às 12h30.
O robô de publicação (scripts/fila_buffer.py) leva para o Buffer. Sem show no fim de semana, não publica nada.

Uso: python3 scripts/bonde_semana.py [AAAA-MM-DD da sexta]
"""
import datetime as dt
import json
import os
import subprocess
import unicodedata
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AVULSOS = os.path.join(RAIZ, "src", "_data", "posts_avulsos.json")
DIAS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"]


def main():
    if len(sys.argv) > 1:
        sexta = dt.date.fromisoformat(sys.argv[1])
    else:
        hoje = dt.date.today()
        sexta = hoje + dt.timedelta(days=(4 - hoje.weekday()) % 7)
    domingo = sexta + dt.timedelta(days=2)
    pasta = f"bonde/{sexta.isoformat()}"
    av = json.load(open(AVULSOS, encoding="utf-8"))
    chave = f"bonde:{sexta.isoformat()}"
    if any(p.get("id", "").startswith(chave) for p in av["posts"]):
        print("Já está na fila:", chave)
        return 0
    subprocess.run([sys.executable, os.path.join(RAIZ, "scripts", "bonde_carrossel.py"), RAIZ, sexta.isoformat(), domingo.isoformat(),
                    "img/posts/" + pasta], check=True)
    shows = json.load(open(os.path.join(RAIZ, "img", "posts", pasta, "shows.json"), encoding="utf-8"))
    if not shows:
        print("Sem shows no fim de semana: nada a publicar.")
        return 0
    def norm(t):
        return unicodedata.normalize("NFKD", (t or "").lower()).encode("ascii", "ignore").decode().strip()
    perfis_arq = os.path.join(RAIZ, "src", "_data", "perfis.json")
    perfis = {norm(k): v.lstrip("@") for k, v in json.load(open(perfis_arq, encoding="utf-8"))["perfis"].items()} if os.path.exists(perfis_arq) else {}
    linhas, linhas_ig, marcados = [], [], []
    cidades = []
    for s in shows:
        d = dt.date.fromisoformat(s["data"])
        hora = f", {s['hora']}" if s.get("hora") else ""
        local = f", no {s['local']}" if s.get("local") and not s["local"].lower().startswith(("rua", "r.", "av", "alameda", "rodovia")) else ""
        linhas.append(f"{DIAS[d.weekday()]} {d.day} · {s['banda']}{local}, {s['cidade']}{hora}")
        arrobas = []
        for alvo in (norm(s.get("banda")), norm(s.get("local"))):
            if not alvo:
                continue
            if alvo in perfis:
                arrobas.append(perfis[alvo])
            else:  # nome parecido: "The Bunker 663" x "Bunker 663"
                parecido = [v for k, v in perfis.items() if len(k) >= 6 and (k in alvo or alvo in k)]
                arrobas += parecido[:1]
        arrobas = [a for i, a in enumerate(arrobas) if a not in arrobas[:i]]
        marcados += [a for a in arrobas if a not in marcados]
        linhas_ig.append(linhas[-1] + "".join(f" @{a}" for a in arrobas))
        sem_acento = unicodedata.normalize("NFKD", s["cidade"].lower()).encode("ascii", "ignore").decode()
        tag = "#" + "".join(ch for ch in sem_acento if ch.isalnum())
        if tag not in cidades:
            cidades.append(tag)
    periodo = f"de {sexta.day} a {domingo.day}/{domingo.month}"
    corpo = f"O bonde passa uma vez só. Rock ao vivo neste fim de semana, {periodo}:\n\n" + "\n".join(linhas)
    tags = "#rockaovivo #agendarock #showderock " + " ".join(cidades[:4]) + " #awhuuu"
    corpo_ig = f"O bonde passa uma vez só. Rock ao vivo neste fim de semana, {periodo}:\n\n" + "\n".join(linhas_ig)
    ig = corpo_ig + "\n\nIngressos e a agenda completa, com filtro por cidade: link na bio.\nTem show de rock na sua cidade? Manda pra gente. 🐺\n\n" + tags
    fb = corpo + "\n\nIngressos e a agenda completa, com filtro por cidade: https://awhuuu.com.br/agenda/\nTem show de rock na sua cidade? Manda pra gente. 🐺\n\n" + tags
    tt = f"Último Bonde: rock ao vivo {periodo} 🐺 Agenda completa no link da bio. {tags}"
    q = f"{sexta.isoformat()}T12:00"
    av["posts"] += [
        {"id": f"{chave}:instagram", "quando": q, "rede": "instagram", "tipo": "post", "texto": ig, "pasta": pasta},
        {"id": f"{chave}:facebook", "quando": q, "rede": "facebook", "tipo": "post", "texto": fb, "pasta": pasta},
        {"id": f"{chave}:tiktok", "quando": f"{sexta.isoformat()}T12:30", "rede": "tiktok", "tipo": "post", "texto": tt, "pasta": pasta,
         "titulo": f"Último Bonde {periodo}"},
    ]
    av["posts"].sort(key=lambda x: (x["quando"], x["rede"]))
    # texto pronto para os grupos do Facebook (quem posta é o Evandro; aparece em /bastidor/postar/)
    ufs = {s.get("estado") for s in shows}
    grupos_txt = (f"Agenda de rock ao vivo deste fim de semana, {periodo}, do Último Bonde do Awhuuu!:\n\n" + "\n".join(linhas)
                  + "\n\nA agenda completa, com filtro por cidade e link dos ingressos: https://awhuuu.com.br/agenda/\n"
                  + "Sabe de show que não está aí? Comenta que a gente coloca.")
    extras = (["SP da Garoa - Rock Alternativo"] if "SP" in ufs else []) + (["Viva a Música Feita no RS"] if "RS" in ufs else [])
    json.dump({"sexta": sexta.isoformat(), "periodo": periodo, "texto": grupos_txt, "grupos_extra": extras},
              open(os.path.join(RAIZ, "src", "_data", "grupos_semana.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(av, open(AVULSOS, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"Último Bonde {periodo}: {len(shows)} shows, 3 posts na fila. Marcados no Instagram: {', '.join('@' + a for a in marcados) or 'nenhum'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
