import { lerInteiro, lerNumero } from "./entrada.js";

function calcularJanelas(gastos: number[], tamanho: number): number[][] {
    if (!Number.isInteger(tamanho) || tamanho < 1 || tamanho > gastos.length) {
        throw new RangeError("O tamanho da janela deve ser um inteiro entre 1 e a quantidade de dias.");
    }

    const janelas: number[][] = [];

    for (let inicio = 0; inicio <= gastos.length - tamanho; inicio++) {
        let soma = 0;

        for (let k = inicio; k < inicio + tamanho; k++) {
            soma += gastos[k];
        }

        janelas.push([inicio, inicio + tamanho - 1, soma]);
    }

    return janelas;
}

const dias = await lerInteiro("Digite a quantidade de dias: ", 1, Infinity);
const gastos: number[] = [];

for (let i = 0; i < dias; i++) {
    gastos.push(await lerNumero(`Digite o gasto do dia ${i + 1}: `, 0, Infinity));
}

const tamanho = await lerInteiro(`Digite o tamanho da janela (1 a ${gastos.length}): `, 1, gastos.length);

try {
    const janelas = calcularJanelas(gastos, tamanho);
    let maiorSoma = janelas[0][2];

    for (let i = 0; i < janelas.length; i++) {
        if (janelas[i][2] > maiorSoma) {
            maiorSoma = janelas[i][2];
        }
    }

    console.log("\n===== RESUMO =====");
    console.log(`Maior soma em ${tamanho} dia(s): R$ ${maiorSoma.toFixed(2)}`);
    console.log("Janela(s) com a maior soma:");

    for (let i = 0; i < janelas.length; i++) {
        if (Math.abs(janelas[i][2] - maiorSoma) < 0.000001) {
            console.log(`- Índice inicial ${janelas[i][0]} | índice final ${janelas[i][1]}`);
        }
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
