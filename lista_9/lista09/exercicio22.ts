import { lerInteiro, lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { prefixarLinha, validarNumero, validarTexto } from "./validacao.js";

function calcularJanelas(gastos: number[], tamanho: number): number[][] {
    if (!Number.isInteger(tamanho) || tamanho < 1 || tamanho > gastos.length) {
        throw new RangeError("O tamanho da janela deve ser um inteiro entre 1 e a quantidade de registros.");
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

const entrada = await lerLinha("Digite o caminho do CSV (dia;gasto): ");
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do CSV de relatório: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: o relatório não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), ["dia", "gasto"]);
    const dias: string[] = [];
    const gastos: number[] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            dias.push(validarTexto(registros[i][0], "dia"));
            gastos.push(validarNumero(registros[i][1], 0, Infinity, "gasto"));
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (gastos.length === 0) {
        console.log("O arquivo não possui registros.");
    } else {
        const tamanho = await lerInteiro(`Digite o tamanho da janela (1 a ${gastos.length}): `, 1, gastos.length);
        const janelas = calcularJanelas(gastos, tamanho);
        let maior = janelas[0][2];

        for (let i = 0; i < janelas.length; i++) {
            if (janelas[i][2] > maior) {
                maior = janelas[i][2];
            }
        }

        const melhores: string[][] = [];

        console.log(`\n===== JANELAS DE MAIOR SOMA (R$ ${maior.toFixed(2)}) =====`);
        for (let i = 0; i < janelas.length; i++) {
            if (Math.abs(janelas[i][2] - maior) < 0.000001) {
                melhores.push([String(janelas[i][0]), String(janelas[i][1]), janelas[i][2].toFixed(2)]);
                console.log(`Índice inicial ${janelas[i][0]} (${dias[janelas[i][0]]}) | índice final ${janelas[i][1]} (${dias[janelas[i][1]]})`);
            }
        }

        operacao = "escrita";
        await gravarComConfirmacao(saida, gerarCsv(["inicio", "fim", "soma"], melhores));
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
