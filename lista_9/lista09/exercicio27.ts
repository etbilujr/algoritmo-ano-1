import { lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { prefixarLinha, validarBooleano, validarNumero, validarTexto } from "./validacao.js";
import { gerarBarra } from "./painel.js";
import { montarTabela } from "./tabela.js";

function classificar(nota: number, frequencia: number, projeto: boolean): string {
    if (nota >= 7 && frequencia >= 75 && projeto) {
        return "Aprovado";
    }

    if (nota >= 4 && nota < 7 && frequencia >= 75 && projeto) {
        return "Recuperação";
    }

    return "Não aprovado";
}

const entrada = await lerLinha("Digite o caminho do CSV (estudante;nota;frequencia;projeto): ");
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do CSV de saída: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: a saída não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), ["estudante", "nota", "frequencia", "projeto"]);
    const linhas: string[][] = [];
    const resultado: string[][] = [];
    let aprovados = 0;
    let recuperacao = 0;
    let naoAprovados = 0;

    for (let i = 0; i < registros.length; i++) {
        try {
            const nome = validarTexto(registros[i][0], "estudante");
            const nota = validarNumero(registros[i][1], 0, 10, "nota");
            const frequencia = validarNumero(registros[i][2], 0, 100, "frequencia");
            const projeto = validarBooleano(registros[i][3], "projeto");
            const situacao = classificar(nota, frequencia, projeto);

            if (situacao === "Aprovado") {
                aprovados++;
            } else if (situacao === "Recuperação") {
                recuperacao++;
            } else {
                naoAprovados++;
            }

            linhas.push([nome, nota.toFixed(2), `${frequencia.toFixed(1)}%`, String(projeto), situacao]);
            resultado.push([nome, String(nota), String(frequencia), String(projeto), situacao]);
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (linhas.length === 0) {
        console.log("O arquivo não possui estudantes.");
    } else {
        const tabela = montarTabela(["Estudante", "Nota", "Frequência", "Projeto", "Situação"], linhas);

        for (let i = 0; i < tabela.length; i++) {
            console.log(tabela[i]);
        }

        console.log("\n===== GRÁFICO (✩ = 1 estudante) =====");
        console.log(`${"Aprovado".padEnd(12)} | ${gerarBarra(aprovados, "✩")} (${aprovados})`);
        console.log(`${"Recuperação".padEnd(12)} | ${gerarBarra(recuperacao, "✩")} (${recuperacao})`);
        console.log(`${"Não aprovado".padEnd(12)} | ${gerarBarra(naoAprovados, "✩")} (${naoAprovados})`);

        operacao = "escrita";
        await gravarComConfirmacao(saida, gerarCsv(["estudante", "nota", "frequencia", "projeto", "situacao"], resultado));
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
