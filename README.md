# Eslatori

![Bandeira do Eslatori](assets/bandeira-eslatori.png)

Eslatori — Língua Auxiliar Internacional (IAL) SVO, dicionário em JSON, portal web e corpus bilíngue.

* **Autor:** Luis Felipe
* **Status atual:** `0.1-rascunho` (rumo à versão `1.0`)
* **Ordem padrão:** SVO (Sujeito + Verbo + Objeto)
* **Escrita:** Alfabeto latino padrão (5 vogais puras: A, E, I, O, U)

## Sobre o projeto

O **Eslatori** é uma língua planejada (*conlang* / *IAL*) criada com foco em simplicidade, regularidade e facilidade de leitura por pessoas e ferramentas. O repositório reúne:

* **Portal web estático** (`index.html`, `style.css`, `script.js`) com abas para apresentação, dicionário pesquisável, gramática/sons e visualizador de PDF.
* **Base lexical estruturada** em `dados.json`, incluindo entradas de rascunho, fonologia, gramática, afixos, números cardinais/ordinais e frases prontas.
* **Identidade visual** em `assets/bandeira-eslatori.png` (usada no cabeçalho, na aba *Sobre* e como *favicon*).

## Estrutura do repositório

```text
eslatori/
├── index.html
├── style.css
├── script.js
├── dados.json
├── eslatori-dicionario.pdf
├── .gitattributes
├── assets/
│   └── bandeira-eslatori.png
├── spec/
│   ├── gramatica-1.0.md
│   └── fonologia-1.0.md
├── corpus/
│   ├── udhr-pt-esl.jsonl
│   ├── udhr-pt-esl.tsv
│   └── fabulas-dominio-publico-pt-esl.jsonl
└── scripts/
    └── validar_corpus.py

# Corpus Bilíngue — Eslatori

Esta pasta concentra pares alinhados (ex.: `pt-BR` ↔ `esl`) em `.jsonl` e `.tsv`.

* **Traduções e anotações em Eslatori:** autoria de Luis Felipe (CC BY 4.0, salvo indicação em contrário na linha do corpus).
* **Textos-fonte de terceiros:** mantêm a licença ou o status de domínio público de origem (ex.: UDHR institucional ou fábulas em domínio público). Não misture obras protegidas sob `LICENSE` (MIT).

## Como rodar o portal localmente

Como o `script.js` carrega `dados.json` via `fetch`, abra o projeto por um servidor HTTP local (em vez de abrir o `index.html` direto pelo sistema de arquivos):

```bash
python -m http.server 8000

Depois acesse http://localhost:8000.
Roadmap (0.1-rascunho → 1.0)
 * [ ] Fechar padronizações de ortografia e capitalização no dados.json (ex.: komprenas/konprenes, Moonlal, pronomes e regras de negação).
 * [ ] Expandir o dicionário base e consolidar a documentação em spec/.
 * [ ] Iniciar o corpus bilíngue em corpus/ (priorizando UDHR e textos em domínio público, mantendo separação de direitos autorais).
 * [ ] Adicionar validação automatizada em scripts/validar_corpus.py.
 * [ ] Publicar o portal no GitHub Pages (Settings → Pages → main / /).
Licenças
 * Código e ferramentas (portal web, scripts e validadores): MIT (LICENSE).
 * Documentação, especificações e identidade visual (spec/, PDF do idioma, assets/bandeira-eslatori.png): ver LICENSE-DOCS.md (CC BY 4.0).
 * Corpus bilíngue (corpus/): ver corpus/README.md para separar traduções autorais do Eslatori de textos-fonte de terceiros e suas respectivas licenças.
