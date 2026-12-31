import { lerNumero, lerLinha } from "./entrada.js";
import { dividirLinhas, lerTexto } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { prefixarLinha, validarNumero } from "./validacao.js";

const caminho = await lerLinha("Digite o caminho do arquivo de vendas: ");
let conteudo = "";
let quantidade = 0;

while (true) {
    const valor = await lerNumero(`Digite o valor da venda ${quantidade + 1} (-1 para encerrar): `, -1, Infinity);

    if (valor === -1) {
        break;
    }

    if (valor < 0) {
        console.log("Erro: vendas não podem ser negativas (use -1 apenas para encerrar). Tente novamente.");
        continue;
    }

    conteudo += `${valor}\n`;
    quantidade++;
}

let operacao = "escrita";

try {
    const gravou = await gravarComConfirmacao(caminho, conteudo);

    if (gravou) {
        operacao = "leitura";
        const linhas = dividirLinhas(await lerTexto(caminho));
        let total = 0;

        for (let i = 0; i < linhas.length; i++) {
            try {
                total += validarNumero(linhas[i], 0, Infinity, "venda");
            } catch (erro) {
                prefixarLinha(erro, i + 1);
            }
        }

        console.log("\n===== RESUMO =====");
        console.log(`Quantidade de vendas: ${linhas.length}`);
        console.log(`Total: R$ ${total.toFixed(2)}`);

        if (linhas.length > 0) {
            console.log(`Média: R$ ${(total / linhas.length).toFixed(2)}`);
        } else {
            console.log("Não há vendas: a média não foi calculada.");
        }
    } else {
        console.log("Gravação cancelada: o arquivo não foi lido.");
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
