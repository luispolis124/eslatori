let dicionarioEslatori = [];

// =======================================================
// CONTROLE DAS ABAS
// =======================================================
const linksMenu = document.querySelectorAll(".menu a");
const abas = document.querySelectorAll(".aba");

linksMenu.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const alvo = link.getAttribute("data-aba");

        linksMenu.forEach(l => l.classList.remove("ativo"));
        abas.forEach(a => a.classList.remove("ativa"));

        link.classList.add("ativo");
        const secao = document.getElementById(alvo);
        if (secao) secao.classList.add("ativa");
    });
});

// =======================================================
// HELPERS DE SEGURANÇA (evita erro se campo faltar)
// =======================================================
function escaparHTML(texto = "") {
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function listaParaTexto(valor) {
    if (Array.isArray(valor)) return valor.join(", ");
    return valor ? String(valor) : "";
}

// =======================================================
// BUSCA E FILTRO DO DICIONÁRIO
// =======================================================
const campoBusca = document.getElementById("campoBusca");
const filtroClasse = document.getElementById("filtroClasse");
const corpoTabela = document.getElementById("corpoTabela");
const contadorPalavras = document.getElementById("contadorPalavras");

function renderizarDicionario() {
    const termo = (campoBusca?.value || "").toLowerCase().trim();
    const classeSelecionada = filtroClasse?.value || "todas";

    const filtradas = dicionarioEslatori.filter(item => {
        const classeItem = item.classe || "";
        const bateClasse = classeSelecionada === "todas" || classeItem === classeSelecionada;

        const textoBusca = [
            item.palavra,
            item.ipa,
            item.classe,
            item.traducao,
            item.raiz,
            item.exemplo,
            listaParaTexto(item.sinonimos),
            listaParaTexto(item.antonimos),
            listaParaTexto(item.tags),
            item.status,
            item.notas
        ]
            .join(" ")
            .toLowerCase();

        const bateTexto = !termo || textoBusca.includes(termo);
        return bateClasse && bateTexto;
    });

    corpoTabela.innerHTML = "";

    if (filtradas.length === 0) {
        corpoTabela.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center; color:#666;">
                    Nenhuma palavra encontrada para "${escaparHTML(campoBusca?.value || "")}".
                </td>
            </tr>
        `;
    } else {
        filtradas.forEach(item => {
            const ipaHtml = item.ipa
                ? `<div style="font-size:0.82rem; color:#4a5a6a;">${escaparHTML(item.ipa)}</div>`
                : "";

            const statusHtml = item.status
                ? `<div style="font-size:0.78rem; color:#556a80; margin-top:2px;">[${escaparHTML(item.status)}]</div>`
                : "";

            const detalhesExtra = [];
            if (item.raiz) detalhesExtra.push(`Raiz: ${escaparHTML(item.raiz)}`);
            if (Array.isArray(item.sinonimos) && item.sinonimos.length) {
                detalhesExtra.push(`Sin.: ${escaparHTML(item.sinonimos.join(", "))}`);
            }
            if (Array.isArray(item.antonimos) && item.antonimos.length) {
                detalhesExtra.push(`Ant.: ${escaparHTML(item.antonimos.join(", "))}`);
            }
            if (Array.isArray(item.tags) && item.tags.length) {
                detalhesExtra.push(`Tags: ${escaparHTML(item.tags.join(", "))}`);
            }
            if (item.notas) detalhesExtra.push(`Nota: ${escaparHTML(item.notas)}`);

            const extraHtml = detalhesExtra.length
                ? `<div style="font-size:0.8rem; color:#4a5a6a; margin-top:4px;">${detalhesExtra.join(" • ")}</div>`
                : "";

            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>
                    <strong>${escaparHTML(item.palavra || "")}</strong>
                    ${ipaHtml}
                </td>
                <td>
                    ${escaparHTML(item.classe || "")}
                    ${statusHtml}
                </td>
                <td>${escaparHTML(item.traducao || "")}</td>
                <td>
                    ${escaparHTML(item.exemplo || "—")}
                    ${extraHtml}
                </td>
            `;
            corpoTabela.appendChild(tr);
        });
    }

    if (contadorPalavras) {
        contadorPalavras.textContent = `Exibindo ${filtradas.length} de ${dicionarioEslatori.length} palavras registradas.`;
    }
}

// =======================================================
// MESCLAR NÚMEROS NO DICIONÁRIO SEM DUPLICAR
// =======================================================
function mesclarNumerosNoDicionario(dicionarioBase, numeros, versaoPadrao) {
    const base = Array.isArray(dicionarioBase) ? dicionarioBase : [];
    if (!numeros || typeof numeros !== "object") return base;

    const entradasExistentes = new Map();
    base.forEach((item, idx) => {
        const chave = `${(item.palavra || "").toLowerCase()}::${item.classe || ""}`;
        entradasExistentes.set(chave, idx);
    });

    const resultado = [...base];
    const status = versaoPadrao || "rascunho";

    const cardinais = Array.isArray(numeros.cardinais) ? numeros.cardinais : [];
    cardinais.forEach(n => {
        if (!n || !n.palavra) return;
        const chave = `${String(n.palavra).toLowerCase()}::Número`;
        if (!entradasExistentes.has(chave)) {
            entradasExistentes.set(chave, resultado.length);
            resultado.push({
                palavra: n.palavra,
                ipa: "",
                classe: "Número",
                traducao: `Cardinal ${n.valor}`,
                raiz: "",
                exemplo: `${n.palavra} — ${n.valor}`,
                sinonimos: [],
                antonimos: [],
                tags: ["numero", "cardinal"],
                status,
                notas: "Sincronizado de numeros.cardinais."
            });
        }
    });

    const ordinais = Array.isArray(numeros.ordinais) ? numeros.ordinais : [];
    ordinais.forEach(n => {
        if (!n || !n.palavra) return;
        const chave = `${String(n.palavra).toLowerCase()}::Número`;
        if (!entradasExistentes.has(chave)) {
            entradasExistentes.set(chave, resultado.length);
            resultado.push({
                palavra: n.palavra,
                ipa: "",
                classe: "Número",
                traducao: `Ordinal ${n.valor}°`,
                raiz: "",
                exemplo: `${n.palavra} — ${n.valor}°`,
                sinonimos: [],
                antonimos: [],
                tags: ["numero", "ordinal"],
                status,
                notas: "Sincronizado de numeros.ordinais."
            });
        }
    });

    return resultado;
}

// =======================================================
// RENDERIZAR FONOLOGIA
// =======================================================
function renderizarFonologia(fonologia) {
    if (!fonologia || typeof fonologia !== "object") return;

    const listaVogais = document.getElementById("listaVogais");
    const listaSons = document.getElementById("listaSons");

    if (listaVogais && Array.isArray(fonologia.vogais)) {
        listaVogais.innerHTML = fonologia.vogais
            .map(v => `
                <div class="card-vogal">
                    <strong>${escaparHTML(v.letra || "")}</strong>
                    <span>${escaparHTML(v.dica || "")}</span>
                </div>
            `)
            .join("");
    }

    if (listaSons && Array.isArray(fonologia.sons)) {
        listaSons.innerHTML = fonologia.sons
            .map(s => `
                <div class="card-som">
                    <div class="letra-badge">${escaparHTML(s.badge || "")}</div>
                    <strong>${escaparHTML(s.titulo || "")}</strong>
                    <p>${escaparHTML(s.descricao || "")}</p>
                </div>
            `)
            .join("");

        if (fonologia.tonicidade) {
            let tonicidadeEl = document.getElementById("tonicidadeEslatori");
            if (!tonicidadeEl) {
                tonicidadeEl = document.createElement("p");
                tonicidadeEl.id = "tonicidadeEslatori";
                tonicidadeEl.className = "contador";
                listaSons.insertAdjacentElement("afterend", tonicidadeEl);
            }
            tonicidadeEl.textContent = `Tonicidade: ${fonologia.tonicidade}`;
        }
    }
}

// =======================================================
// RENDERIZAR GRAMÁTICA (CLASSES, AFIXOS E REGRAS)
// =======================================================
function renderizarGramatica(gramatica) {
    if (!gramatica || typeof gramatica !== "object") return;

    const listaClasses = document.getElementById("listaClasses");
    if (listaClasses && Array.isArray(gramatica.classes) && gramatica.classes.length) {
        listaClasses.innerHTML = gramatica.classes
            .map(c => `
                <div class="card-som">
                    <div class="letra-badge">${escaparHTML(c.badge || "")}</div>
                    <strong>${escaparHTML(c.titulo || "")}</strong>
                    <p>${escaparHTML(c.descricao || "")}</p>
                </div>
            `)
            .join("");
    }

    const listaAfixos = document.getElementById("listaAfixos");
    if (listaAfixos && Array.isArray(gramatica.afixos)) {
        listaAfixos.innerHTML = gramatica.afixos
            .map(a => {
                const formaTexto = a.forma ? escaparHTML(a.forma) : "(a definir)";
                return `
                    <div class="card-som">
                        <div class="letra-badge">${escaparHTML(a.tipo || "afixo")}</div>
                        <strong>${formaTexto}</strong>
                        <p>${escaparHTML(a.significado || "")}</p>
                    </div>
                `;
            })
            .join("");
    }

    if (Array.isArray(gramatica.regras) && gramatica.regras.length) {
        const secaoGramatica = document.getElementById("gramatica");
        const cartoesRegras = secaoGramatica?.querySelectorAll(".destaques .cartao");
        if (cartoesRegras && cartoesRegras.length) {
            gramatica.regras.forEach((regra, idx) => {
                const cartao = cartoesRegras[idx];
                if (!cartao) return;
                const h3 = cartao.querySelector("h3");
                const p = cartao.querySelector("p");
                if (h3 && regra.titulo) h3.textContent = regra.titulo;
                if (p && regra.descricao) p.textContent = regra.descricao;
            });
        }
    }
}

// =======================================================
// RENDERIZAR FRASES PRONTAS
// =======================================================
function renderizarFrasesProntas(frases) {
    const container = document.getElementById("listaFrasesProntas");
    if (!container || !Array.isArray(frases)) return;

    container.innerHTML = frases
        .map(f => `
            <div class="cartao">
                <div class="letra-badge">${escaparHTML(f.contexto || "Frase")}</div>
                <h3>${escaparHTML(f.eslatori || "")}</h3>
                <p>${escaparHTML(f.portugues || "")}</p>
            </div>
        `)
        .join("");
}

// =======================================================
// RENDERIZAR NÚMEROS (CARDINAIS E ORDINAIS)
// =======================================================
function renderizarNumeros(numeros) {
    if (!numeros || typeof numeros !== "object") return;

    const regraEl = document.getElementById("regraOrdinal");
    const listaCardinais = document.getElementById("listaCardinais");
    const listaOrdinais = document.getElementById("listaOrdinais");

    if (regraEl && numeros.regra_ordinal) {
        regraEl.textContent = numeros.regra_ordinal;
    }

    const cardinais = Array.isArray(numeros.cardinais)
        ? numeros.cardinais
        : (Array.isArray(numeros) ? numeros : []);

    if (listaCardinais) {
        listaCardinais.innerHTML = cardinais
            .map(n => `
                <div class="card-som">
                    <div class="letra-badge">${escaparHTML(String(n.valor ?? ""))}</div>
                    <strong>${escaparHTML(n.palavra || "—")}</strong>
                    <p>Cardinal</p>
                </div>
            `)
            .join("");
    }

    if (listaOrdinais && Array.isArray(numeros.ordinais)) {
        listaOrdinais.innerHTML = numeros.ordinais
            .map(n => `
                <div class="card-som">
                    <div class="letra-badge">${escaparHTML(String(n.valor ?? ""))}°</div>
                    <strong>${escaparHTML(n.palavra || "—")}</strong>
                    <p>Ordinal</p>
                </div>
            `)
            .join("");
    }
}

// =======================================================
// ATUALIZAR REFERÊNCIA DO PDF
// =======================================================
function atualizarReferenciaPDF(pdfArquivo) {
    if (!pdfArquivo) return;
    const arquivoSeguro = escaparHTML(pdfArquivo);
    const linksPdf = document.querySelectorAll('#pdf a[href$=".pdf"]');
    linksPdf.forEach(a => a.setAttribute("href", arquivoSeguro));

    const iframePdf = document.querySelector('#pdf iframe');
    if (iframePdf) iframePdf.setAttribute("src", arquivoSeguro);
}

// =======================================================
// CARREGAR DADOS DO JSON
// =======================================================
async function carregarDados() {
    try {
        const resposta = await fetch("dados.json", { cache: "no-store" });
        if (!resposta.ok) throw new Error("Erro ao carregar dados.json");
        const dados = await resposta.json();

        dicionarioEslatori = mesclarNumerosNoDicionario(
            dados.dicionario,
            dados.numeros,
            dados.meta?.versao
        );
        renderizarDicionario();

        if (dados.fonologia) {
            renderizarFonologia(dados.fonologia);
        }

        if (dados.gramatica) {
            renderizarGramatica(dados.gramatica);
        }

        if (dados.numeros) {
            renderizarNumeros(dados.numeros);
        }

        if (dados.frases_prontas) {
            renderizarFrasesProntas(dados.frases_prontas);
        }

        atualizarReferenciaPDF(dados.meta?.pdf_arquivo);
    } catch (erro) {
        if (contadorPalavras) {
            contadorPalavras.textContent = "Não foi possível carregar dados.json.";
        }
        console.error(erro);
    }
}

campoBusca?.addEventListener("input", renderizarDicionario);
filtroClasse?.addEventListener("change", renderizarDicionario);

carregarDados();
