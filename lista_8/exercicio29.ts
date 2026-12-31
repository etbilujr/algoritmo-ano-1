import { lerBooleano, lerInteiro, lerTexto } from "./entrada.js";
import { somarLinha } from "./matrizes.js";
import { gerarBarra } from "./indicadores.js";

function contarDiasNaMeta(tarefas: number[], meta: number): number {
    let dias = 0;

    for (let d = 0; d < tarefas.length; d++) {
        if (tarefas[d] >= meta) {
            dias++;
        }
    }

    return dias;
}

const quantidade = await lerInteiro("Digite a quantidade de projetos: ", 1, Infinity);
const dias = await lerInteiro("Digite a quantidade de dias: ", 1, Infinity);

const nomes: string[] = [];
const metas: number[] = [];
const concluidas: number[][] = [];
const ativos: boolean[] = [];

for (let p = 0; p < quantidade; p++) {
    const nome = await lerTexto(`Digite o nome do projeto ${p + 1}: `);
    const meta = await lerInteiro(`Meta diária de "${nome}" (positiva): `, 1, Infinity);
    const linha: number[] = [];

    for (let d = 0; d < dias; d++) {
        linha.push(await lerInteiro(`${nome} - tarefas concluídas no dia ${d + 1}: `, 0, Infinity));
    }

    nomes.push(nome);
    metas.push(meta);
    concluidas.push(linha);
    ativos.push(await lerBooleano(`O projeto "${nome}" está ativo? (true/false): `));
}

try {
    const totais: number[] = [];
    const diasNaMeta: number[] = [];
    const situacoes: string[] = [];
    let maiorNome = 7;

    for (let p = 0; p < nomes.length; p++) {
        const total = somarLinha(concluidas, p);
        const naMeta = contarDiasNaMeta(concluidas[p], metas[p]);
        let situacao = "";

        if (!ativos[p]) {
            situacao = "Inativo";
        } else if (naMeta * 2 >= dias) {
            situacao = "Em dia";
        } else {
            situacao = "Atenção";
        }

        totais.push(total);
        diasNaMeta.push(naMeta);
        situacoes.push(situacao);

        if (nomes[p].length > maiorNome) {
            maiorNome = nomes[p].length;
        }
    }

    console.log(`\n╔${gerarBarra(maiorNome + 2, "═")}╦═════════╦══════════════╦═══════════╗`);
    console.log(`║ ${"Projeto".padEnd(maiorNome)} ║ ${"Total".padEnd(7)} ║ ${"Dias na meta".padEnd(12)} ║ ${"Situação".padEnd(9)} ║ Barra (▆ = 1 dia na meta)`);
    console.log(`╠${gerarBarra(maiorNome + 2, "═")}╬═════════╬══════════════╬═══════════╣`);

    for (let p = 0; p < nomes.length; p++) {
        const barra = diasNaMeta[p] > 0 ? gerarBarra(diasNaMeta[p], "▆") : "";
        console.log(`║ ${nomes[p].padEnd(maiorNome)} ║ ${String(totais[p]).padEnd(7)} ║ ${String(diasNaMeta[p]).padEnd(12)} ║ ${situacoes[p].padEnd(9)} ║ ${barra}`);
    }

    console.log(`╚${gerarBarra(maiorNome + 2, "═")}╩═════════╩══════════════╩═══════════╝`);

    let maiorTotal = -1;

    for (let p = 0; p < nomes.length; p++) {
        if (ativos[p] && totais[p] > maiorTotal) {
            maiorTotal = totais[p];
        }
    }

    console.log("\n===== RESUMO =====");

    if (maiorTotal < 0) {
        console.log("Não há projetos ativos.");
    } else {
        const melhores: string[] = [];

        for (let p = 0; p < nomes.length; p++) {
            if (ativos[p] && totais[p] === maiorTotal) {
                melhores.push(nomes[p]);
            }
        }

        console.log(`Projeto(s) ativo(s) com maior total (${maiorTotal}): ${melhores.join(", ")}`);
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
