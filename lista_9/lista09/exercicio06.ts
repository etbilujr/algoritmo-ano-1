import { lerBooleano, lerInteiro, lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv, validarCampoCsv } from "./csv.js";
import { ErroDados, prefixarLinha, validarBooleano, validarTexto } from "./validacao.js";

const quantidade = await lerInteiro("Digite a quantidade de tarefas: ", 1, Infinity);
const tarefas: string[][] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = "";

    while (true) {
        nome = await lerLinha(`Digite o nome da tarefa ${i + 1}: `);

        try {
            validarCampoCsv(nome, "Nome");
        } catch (erro) {
            if (erro instanceof ErroDados) {
                console.log(`Erro: ${erro.message} Tente novamente.`);
                continue;
            }
            throw erro;
        }
        break;
    }

    const concluida = await lerBooleano(`A tarefa "${nome}" está concluída? (true/false): `);
    tarefas.push([nome, String(concluida)]);
}

const caminho = await lerLinha("Digite o caminho do arquivo CSV: ");
const cabecalho = ["tarefa", "concluida"];
let operacao = "escrita";

try {
    const gravou = await gravarComConfirmacao(caminho, gerarCsv(cabecalho, tarefas));

    if (gravou) {
        operacao = "leitura";
        const registros = lerCsv(await lerTexto(caminho), cabecalho);
        const lidas: string[][] = [];

        for (let i = 0; i < registros.length; i++) {
            try {
                lidas.push([validarTexto(registros[i][0], "tarefa"), String(validarBooleano(registros[i][1], "concluida"))]);
            } catch (erro) {
                prefixarLinha(erro, i + 2);
            }
        }

        console.log("\n===== TAREFAS LIDAS =====");
        for (let i = 0; i < lidas.length; i++) {
            console.log(`[${i}] ${lidas[i][0]} - concluída: ${lidas[i][1]}`);
        }

        const indice = await lerInteiro(`Digite o índice da tarefa a alterar (0 a ${lidas.length - 1}): `, 0, lidas.length - 1);

        if (lidas[indice][1] === "true") {
            lidas[indice][1] = "false";
        } else {
            lidas[indice][1] = "true";
        }

        console.log("\n===== DADOS ATUALIZADOS =====");
        for (let i = 0; i < lidas.length; i++) {
            console.log(`[${i}] ${lidas[i][0]} - concluída: ${lidas[i][1]}`);
        }

        operacao = "escrita";
        await gravarComConfirmacao(caminho, gerarCsv(cabecalho, lidas));
    } else {
        console.log("Gravação cancelada: nenhuma alteração foi feita.");
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
