"""Vigia dos robôs semanais: o agendamento do GitHub pula rodadas (o Bonde e o garimpo de quinta,
10/12, nem começaram). O robô de publicação, que roda várias vezes por dia, chama este vigia:
se a hora de um robô semanal já passou nesta semana e ele não rodou desde então, o vigia o dispara.
Sem créditos do Claude. Só dispara robôs que já existem, com as entradas padrão.

Uso (no GitHub Actions, com GH_TOKEN): python scripts/vigia.py
"""
import datetime as dt
import json
import subprocess

REPO = "evandroluisteixeira/awhuuu-site"
# arquivo do robô: lista de (dia da semana, hora UTC) do agendamento; segunda = 0
SEMANAIS = {
    "agenda.yml": [(0, 10)],
    "garimpo.yml": [(0, 9), (3, 9)],
    "precos.yml": [(0, 10), (3, 10)],
    "reposicao.yml": [(0, 10), (3, 10)],  # 23 10 * * 1,4 (14/12): roda depois do precos, mesmo grupo
    "bilhete.yml": [(2, 13)],
    "bonde.yml": [(3, 13)],
    "shopee-precos.yml": [(0, 10), (3, 10)],
    "shopee.yml": [(0, 10)],
    "shows-do-mes.yml": [(0, 13)],  # 24/12: estava fora do vigia
}
# grupo de fila de cada robô (concurrency.group no workflow). Cada grupo guarda só uma rodada na espera,
# então o vigia dispara no máximo um robô por grupo a cada chamada.
GRUPO = {"garimpo.yml": "dados-do-site", "precos.yml": "dados-do-site", "reposicao.yml": "dados-do-site",
         "shopee-precos.yml": "shopee", "shopee.yml": "shopee"}
TOLERANCIA = dt.timedelta(minutes=50)  # dá tempo ao agendamento do próprio GitHub
VALIDADE = dt.timedelta(days=2)        # rodada atrasada demais perde o sentido: espera a da semana seguinte


def bilhete_pronto(agora):
    """O bilhete da próxima sexta já existe (feito à mão ou por rodada anterior): não refaz."""
    import os
    hoje = agora.date()
    sexta = hoje + dt.timedelta(days=(4 - hoje.weekday()) % 7 or 7)
    return os.path.exists(f"substack/bilhete-{sexta.isoformat()}.md")


JA_FEITO = {"bilhete.yml": bilhete_pronto}


def ultima_hora(agora, dia, hora):
    alvo = (agora - dt.timedelta(days=(agora.weekday() - dia) % 7)).replace(hour=hora, minute=0, second=0, microsecond=0)
    return alvo if alvo <= agora else alvo - dt.timedelta(days=7)


def gh(*args):
    return subprocess.run(["gh", *args], capture_output=True, text=True)


def main():
    agora = dt.datetime.now(dt.timezone.utc)
    grupos_usados = set()
    for wf, horas in SEMANAIS.items():
        grupo = GRUPO.get(wf, "dados-do-site")
        if grupo in grupos_usados:
            continue
        devida = max(ultima_hora(agora, d, h) for d, h in horas)
        if not (TOLERANCIA <= agora - devida <= VALIDADE):
            continue
        if wf in JA_FEITO and JA_FEITO[wf](agora):
            continue
        r = gh("api", f"repos/{REPO}/actions/workflows/{wf}/runs?per_page=5")
        if r.returncode:
            print(f"{wf}: não consegui ler as rodadas ({r.stderr.strip()[:120]})")
            continue
        rodadas = json.loads(r.stdout).get("workflow_runs", [])
        # rodada cancelada (fila do grupo dados-do-site) ou que falhou não conta: tenta de novo
        desde = [x for x in rodadas if dt.datetime.fromisoformat(x["created_at"].replace("Z", "+00:00")) >= devida
                 and (x.get("conclusion") in (None, "success", "skipped")
                      or (wf == "precos.yml" and x.get("conclusion") == "failure"))]  # X do precos = aviso de estoque
        if desde:
            continue
        r = gh("workflow", "run", wf, "--repo", REPO, "--ref", "main")
        print(f"{wf}: não rodou desde {devida:%d/%m %H:%M} UTC; disparado ({'ok' if r.returncode == 0 else r.stderr.strip()[:120]})")
        # um por grupo: cada grupo guarda só uma rodada na espera, e a mais nova cancela a anterior
        grupos_usados.add(grupo)


if __name__ == "__main__":
    main()
