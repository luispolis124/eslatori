import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CORPUS_DIR = RAIZ / "corpus"

JSONL_OBRIGATORIOS = {"id", "fonte", "alvo", "texto_fonte", "texto_alvo", "status"}
TSV_COLUNAS = ["id", "fonte", "alvo", "texto_fonte", "texto_alvo", "status"]


def validar_dados_json() -> list[str]:
    erros = []
    caminho = RAIZ / "dados.json"
    if not caminho.exists():
        return ["dados.json nao encontrado."]
    try:
        dados = json.loads(caminho.read_text(encoding="utf-8"))
        if not isinstance(dados, dict) or not isinstance(dados.get("dicionario"), list):
            erros.append("dados.json deve conter um objeto com a lista 'dicionario'.")
    except Exception as exc:
        erros.append(f"dados.json invalido: {exc}")
    return erros


def validar_jsonl(caminho: Path) -> list[str]:
    erros = []
    ids_vistos = set()
    for num_linha, linha in enumerate(caminho.read_text(encoding="utf-8").splitlines(), start=1):
        if not linha.strip():
            continue
        try:
            obj = json.loads(linha)
        except Exception as exc:
            erros.append(f"{caminho.name}:{num_linha} JSONL invalido: {exc}")
            continue

        faltando = JSONL_OBRIGATORIOS - set(obj.keys())
        if faltando:
            erros.append(f"{caminho.name}:{num_linha} campos ausentes: {sorted(faltando)}")
        entry_id = str(obj.get("id", "")).strip()
        if not entry_id:
            erros.append(f"{caminho.name}:{num_linha} 'id' vazio.")
        elif entry_id in ids_vistos:
            erros.append(f"{caminho.name}:{num_linha} 'id' duplicado: {entry_id}")
        else:
            ids_vistos.add(entry_id)
    return erros


def validar_tsv(caminho: Path) -> list[str]:
    erros = []
    linhas = caminho.read_text(encoding="utf-8").splitlines()
    if not linhas:
        return [f"{caminho.name} esta vazio."]
    cabecalho = linhas[0].split("\t")
    if cabecalho != TSV_COLUNAS:
        erros.append(f"{caminho.name}:1 cabecalho esperado {TSV_COLUNAS}, obtido {cabecalho}")
    for num_linha, linha in enumerate(linhas[1:], start=2):
        if not linha.strip():
            continue
        colunas = linha.split("\t")
        if len(colunas) != len(TSV_COLUNAS):
            erros.append(f"{caminho.name}:{num_linha} esperado {len(TSV_COLUNAS)} colunas, obtido {len(colunas)}")
    return erros


def main() -> int:
    erros = validar_dados_json()

    for arquivo in sorted(CORPUS_DIR.glob("*.jsonl")):
        erros.extend(validar_jsonl(arquivo))

    for arquivo in sorted(CORPUS_DIR.glob("*.tsv")):
        erros.extend(validar_tsv(arquivo))

    if erros:
        print("Falhas de validacao:")
        for erro in erros:
            print(f"  - {erro}")
        return 1

    print("Validacao concluida sem erros.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
