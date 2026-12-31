import { lerLinha, lerNumero } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { prefixarLinha, validarInteiro, validarNumero, validarTexto } from "./validacao.js";
import { calcularSubtotal } from "./vendas.js";

const entrada = await lerLinha("Digite o caminho do CSV de entrada (produto;preco;quantidade): ");
const desconto = await lerNumero("Digite o percentual de desconto (0 a 100): ", 0, 100);
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do novo CSV de saída: ");

    if (mesmoCaminho(entrada, saida)) {
        console.log("Erro: o arquivo de saída não pode ser o arquivo de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(entrada), ["produto", "preco", "quantidade"]);
    const resultado: string[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            const produto = validarTexto(registros[i][0], "produto");
            const preco = validarNumero(registros[i][1], 0, Infinity, "preco");
            const quantidade = validarInteiro(registros[i][2], 0, Infinity, "quantidade");
            const subtotal = calcularSubtotal(preco, quantidade);
            const comDesconto = subtotal - subtotal * (desconto / 100);

            resultado.push([produto, String(preco), String(quantidade), subtotal.toFixed(2), comDesconto.toFixed(2)]);
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    console.log("\n===== RESULTADOS =====");
    for (let i = 0; i < resultado.length; i++) {
        console.log(`${resultado[i][0]}: subtotal R$ ${resultado[i][3]} | com desconto R$ ${resultado[i][4]}`);
    }

    if (resultado.length === 0) {
        console.log("O arquivo não possui produtos.");
    }

    operacao = "escrita";
    await gravarComConfirmacao(saida, gerarCsv(["produto", "preco", "quantidade", "subtotal", "valor_com_desconto"], resultado));
} catch (erro) {
    tratarErro(erro, operacao);
}
