# Gramática do Eslatori (Especificação Base — Rumo à 1.0)

* **Status:** Rascunho de transição (`0.1-rascunho` → `1.0`)
* **Ordem padrão:** SVO (Sujeito + Verbo + Objeto)
* **Licença:** CC BY 4.0 (ver `LICENSE-DOCS.md`)

## 1. Convenções de escrita e capitalização

* Alfabeto latino padrão sem diacríticos extras.
* No `dados.json`, a chave `"palavra"` usa inicial maiúscula por convenção de entrada (ex.: `Solal`, `Moonlal`, `Akua`, `Nura`, `Necessa`).
* Em traduções e exemplos em português, substantivos comuns ficam em minúscula (`sol`, `lua`, `água`).

## 2. Classes gramaticais

* **Substantivo:** nomes de seres, objetos e fenômenos (ex.: `Solal`, `Moonlal`, `Akua`).
* **Adjetivo:** qualidades e estados (ex.: `Necessa`). Definir na revisão `1.0` a posição fixa em relação ao substantivo e o uso como substantivo (`la necessa` vs. `necessa`).
* **Verbo:** ações e processos. Consolidar na `1.0` as marcas de tempo e a padronização de raízes (ex.: revisar ocorrências de `komprenas`/`konprenes`).
* **Pronome:** referência pessoal e demonstrativa. Padronizar formas de tratamento (`Tu`/`Vi` e `La`).
* **Advérbio:** modificadores de modo, restrição e circunstância (ex.: `Nura`).
* **Expressão / Partículas:** saudações, respostas (`Yej`, `Nej`), negação e conectivos.
* **Número:** cardinais e ordinais sincronizados com `numeros` no `dados.json`.

## 3. Sintaxe e estrutura

* **Afirmativa SVO:** Sujeito + Verbo + Objeto.
* **Negação:** partícula `Nej` posicionada antes do verbo (ex.: `Nej, me nej konprenes.`).
* **Derivação e afixos:** registrar prefixos e sufixos definitivos em `dados.json` (`gramatica.afixos`) antes do congelamento `1.0`.

## 4. Pendências antes de travar a 1.0

* [ ] Resolver duplicidades e variantes de grafia no `dados.json`.
* [ ] Definir regra final de artigos/determinantes.
* [ ] Sincronizar `eslatori-dicionario.pdf` com a versão congelada.
