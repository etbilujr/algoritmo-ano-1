import { lerBooleano, lerInteiro, lerTexto } from "./entrada.js";
import { somarColuna } from "./matrizes.js";
import { calcularPercentual } from "./financeiro.js";
import { gerarBarra } from "./indicadores.js";

const quantidade = await lerInteiro("Digite a quantidade de modelos: ", 1, Infinity);
const nomes: string[] = [];
const resultados: number[][][] = [];
const revisoes: boolean[] = [];

for (let m = 0; m < quantidade; m++) {
    const nome = await lerTexto(`Digite o nome do modelo ${m + 1}: `);
    const testes = await lerInteiro(`Quantidade de testes de "${nome}": `, 1, Infinity);
    const matriz: number[][] = [];

    for (let t = 0; t < testes; t++) {
        const total = await lerInteiro(`Teste ${t + 1} - total de casos: `, 1, Infinity);
        const acertos = await lerInteiro(`Teste ${t + 1} - acertos (0 a ${total}): `, 0, total);
        matriz.push([acertos, total]);
    }

    nomes.push(nome);
    resultados.push(matriz);
    revisoes.push(await lerBooleano(`O modelo "${nome}" foi aprovado na revisão humana? (true/false): `));
}

try {
    const precisoes: number[] = [];
    const situacoes: string[] = [];
    let maiorNome = 6;

    for (let m = 0; m < nomes.length; m++) {
        const acertos = somarColuna(resultados[m], 0);
        const casos = somarColuna(resultados[m], 1);
        const precisao = calcularPercentual(acertos, casos);
        let situacao = "";

        if (!revisoes[m]) {
            situacao = "Bloqueado";
        } else if (precisao < 80) {
            situacao = "Revisar";
        } else {
            situacao = "Apto";
        }

        precisoes.push(precisao);
        situacoes.push(situacao);

        if (nomes[m].length > maiorNome) {
            maiorNome = nomes[m].length;
        }
    }

    console.log(`\n╔${gerarBarra(maiorNome + 2, "═")}╦════════════╦═════════════╗`);
    console.log(`║ ${"Modelo".padEnd(maiorNome)} ║ ${"Precisão".padEnd(10)} ║ ${"Situação".padEnd(11)} ║ Barra (▓ = 10 pontos)`);
    console.log(`╠${gerarBarra(maiorNome + 2, "═")}╬════════════╬═════════════╣`);

    for (let m = 0; m < nomes.length; m++) {
        let simbolos = Math.floor(precisoes[m] / 10);

        if (simbolos > 10) {
            simbolos = 10;
        }

        console.log(`║ ${nomes[m].padEnd(maiorNome)} ║ ${(precisoes[m].toFixed(1) + "%").padEnd(10)} ║ ${situacoes[m].padEnd(11)} ║ ${gerarBarra(simbolos, "▓")}`);
    }

    console.log(`╚${gerarBarra(maiorNome + 2, "═")}╩════════════╩═════════════╝`);

    let maiorApto = -1;

    for (let m = 0; m < nomes.length; m++) {
        if (situacoes[m] === "Apto" && precisoes[m] > maiorApto) {
            maiorApto = precisoes[m];
        }
    }

    console.log("\n===== RESUMO =====");

    if (maiorApto < 0) {
        console.log("Nenhum modelo está apto.");
    } else {
        const melhores: string[] = [];

        for (let m = 0; m < nomes.length; m++) {
            if (situacoes[m] === "Apto" && Math.abs(precisoes[m] - maiorApto) < 0.000001) {
                melhores.push(nomes[m]);
            }
        }

        console.log(`Modelo(s) apto(s) com maior precisão (${maiorApto.toFixed(1)}%): ${melhores.join(", ")}`);
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
