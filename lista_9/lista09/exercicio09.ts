import { lerInteiro, lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarInteiro, validarTexto } from "./validacao.js";

const entrada = await lerLinha("Digite o caminho do CSV (dia;passos): ");
const meta = await lerInteiro("Digite a meta diária de passos: ", 0, Infinity);
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do relatório de texto: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: o relatório não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), ["dia", "passos"]);
    const dias: string[] = [];
    const passos: number[] = [];
    let total = 0;

    for (let i = 0; i < registros.length; i++) {
        try {
            dias.push(validarTexto(registros[i][0], "dia"));
            const valor = validarInteiro(registros[i][1], 0, Infinity, "passos");
            passos.push(valor);
            total += valor;
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    let relatorio = "";

    if (passos.length === 0) {
        relatorio = "Não há registros no arquivo.\n";
    } else {
        let maior = 0;
        let atual = 0;

        for (let i = 0; i < passos.length; i++) {
            if (passos[i] >= meta) {
                atual++;

                if (atual > maior) {
                    maior = atual;
                }
            } else {
                atual = 0;
            }
        }

        relatorio += `Meta diária: ${meta}\n`;
        relatorio += `Total de passos: ${total}\n`;
        relatorio += `Média por dia: ${(total / passos.length).toFixed(2)}\n`;

        if (maior === 0) {
            relatorio += "Nenhum dia atingiu a meta.\n";
        } else {
            relatorio += `Maior sequência de dias na meta: ${maior}\n`;
            atual = 0;

            for (let i = 0; i < passos.length; i++) {
                if (passos[i] >= meta) {
                    atual++;
                } else {
                    atual = 0;
                }

                if (atual === maior && (i === passos.length - 1 || passos[i + 1] < meta)) {
                    relatorio += `- de ${dias[i - maior + 1]} até ${dias[i]}\n`;
                }
            }
        }
    }

    console.log("\n===== RELATÓRIO =====");
    console.log(relatorio.trimEnd());

    operacao = "escrita";
    await gravarComConfirmacao(saida, relatorio);
} catch (erro) {
    tratarErro(erro, operacao);
}
