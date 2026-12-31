import { lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarBooleano, validarInteiro, validarTexto } from "./validacao.js";
import { gerarBarra } from "./painel.js";
import { montarTabela } from "./tabela.js";

const entrada = await lerLinha("Digite o caminho do CSV (modelo;acertos;casos;revisado): ");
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
    const registros = lerCsv(await lerTexto(entrada), ["modelo", "acertos", "casos", "revisado"]);
    const modelos: string[] = [];
    const precisoes: number[] = [];
    const situacoes: string[] = [];
    const linhas: string[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            const modelo = validarTexto(registros[i][0], "modelo");
            const casos = validarInteiro(registros[i][2], 1, Infinity, "casos");
            const acertos = validarInteiro(registros[i][1], 0, casos, "acertos");
            const revisado = validarBooleano(registros[i][3], "revisado");
            const precisao = acertos / casos * 100;
            let situacao = "";

            if (!revisado) {
                situacao = "Bloqueado";
            } else if (precisao < 80) {
                situacao = "Revisar";
            } else {
                situacao = "Apto";
            }

            let simbolos = Math.floor(precisao / 10);

            if (simbolos > 10) {
                simbolos = 10;
            }

            modelos.push(modelo);
            precisoes.push(precisao);
            situacoes.push(situacao);
            linhas.push([modelo, `${precisao.toFixed(1)}%`, situacao, gerarBarra(simbolos, "▓")]);
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (modelos.length === 0) {
        console.log("O arquivo não possui modelos.");
    } else {
        const tabela = montarTabela(["Modelo", "Precisão", "Situação", "Barra (▓ = 10 pontos)"], linhas);

        for (let i = 0; i < tabela.length; i++) {
            console.log(tabela[i]);
        }

        let maiorApto = -1;

        for (let i = 0; i < modelos.length; i++) {
            if (situacoes[i] === "Apto" && precisoes[i] > maiorApto) {
                maiorApto = precisoes[i];
            }
        }

        let relatorio = "Relatório de modelos\n";

        for (let i = 0; i < modelos.length; i++) {
            relatorio += `${modelos[i]}: ${precisoes[i].toFixed(1)}% - ${situacoes[i]}\n`;
        }

        console.log("\n===== RESUMO =====");

        if (maiorApto < 0) {
            relatorio += "Nenhum modelo está apto.\n";
            console.log("Nenhum modelo está apto.");
        } else {
            const aptos: string[] = [];

            for (let i = 0; i < modelos.length; i++) {
                if (situacoes[i] === "Apto" && Math.abs(precisoes[i] - maiorApto) < 0.000001) {
                    aptos.push(modelos[i]);
                }
            }

            relatorio += `Modelo(s) apto(s) com maior precisão (${maiorApto.toFixed(1)}%): ${aptos.join(", ")}\n`;
            console.log(`Modelo(s) apto(s) com maior precisão (${maiorApto.toFixed(1)}%): ${aptos.join(", ")}`);
        }

        operacao = "escrita";
        await gravarComConfirmacao(saida, relatorio);
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
