import { lerLinha } from "./entrada.js";
import { ehArquivoInexistente, lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { ErroDados, validarInteiro, validarTexto } from "./validacao.js";

const entrada = await lerLinha("Digite o caminho do CSV (modelo;acertos;casos): ");
let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), ["modelo", "acertos", "casos"]);
    const modelos: string[] = [];
    const acertos: number[] = [];
    const casos: number[] = [];
    const precisoes: number[] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            const modelo = validarTexto(registros[i][0], "modelo");
            const total = validarInteiro(registros[i][2], 1, Infinity, "casos");
            const certos = validarInteiro(registros[i][1], 0, total, "acertos");

            modelos.push(modelo);
            acertos.push(certos);
            casos.push(total);
            precisoes.push(certos / total * 100);
        } catch (erro) {
            if (erro instanceof ErroDados) {
                throw new ErroDados(`Linha ${i + 2}: ${erro.message}`);
            }
            throw erro;
        }
    }

    for (let i = 0; i < modelos.length - 1; i++) {
        for (let j = 0; j < modelos.length - 1 - i; j++) {
            if (precisoes[j] < precisoes[j + 1]) {
                const tempModelo = modelos[j];
                modelos[j] = modelos[j + 1];
                modelos[j + 1] = tempModelo;

                const tempAcertos = acertos[j];
                acertos[j] = acertos[j + 1];
                acertos[j + 1] = tempAcertos;

                const tempCasos = casos[j];
                casos[j] = casos[j + 1];
                casos[j + 1] = tempCasos;

                const tempPrecisao = precisoes[j];
                precisoes[j] = precisoes[j + 1];
                precisoes[j + 1] = tempPrecisao;
            }
        }
    }

    if (modelos.length === 0) {
        console.log("O arquivo não possui modelos.");
    } else {
        let relatorio = "Ranking de precisão\n";

        for (let i = 0; i < modelos.length; i++) {
            relatorio += `${i + 1}. ${modelos[i]} - ${precisoes[i].toFixed(1)}% (${acertos[i]}/${casos[i]})\n`;
        }

        console.log("\n===== RELATÓRIO =====");
        console.log(relatorio.trimEnd());

        let saida = "";

        while (true) {
            saida = await lerLinha("Digite o nome do arquivo de saída: ");

            if (mesmoCaminho(entrada, saida)) {
                console.log("Erro: a saída não pode ser o arquivo de entrada. Tente novamente.");
                continue;
            }
            break;
        }

        operacao = "escrita";
        await gravarComConfirmacao(saida, relatorio);
    }
} catch (erro) {
    if (ehArquivoInexistente(erro) && operacao === "leitura") {
        console.log(`Erro: o arquivo de entrada "${entrada}" não existe.`);
    } else {
        tratarErro(erro, operacao);
    }
}
