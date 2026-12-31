import { lerLinha, lerNumero } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarInteiro, validarNumero, validarTexto } from "./validacao.js";
import { calcularSubtotal } from "./vendas.js";
import { montarTabela } from "./tabela.js";

const entrada = await lerLinha("Digite o caminho do CSV (produto;preco;quantidade;estoque): ");
const orcamento = await lerNumero("Digite o orçamento: ", 0, Infinity);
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
    const registros = lerCsv(await lerTexto(entrada), ["produto", "preco", "quantidade", "estoque"]);
    const produtos: string[] = [];
    const precos: number[] = [];
    const quantidades: number[] = [];
    const estoques: number[] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            produtos.push(validarTexto(registros[i][0], "produto"));
            precos.push(validarNumero(registros[i][1], 0, Infinity, "preco"));
            quantidades.push(validarInteiro(registros[i][2], 0, Infinity, "quantidade"));
            estoques.push(validarInteiro(registros[i][3], 0, Infinity, "estoque"));
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (produtos.length === 0) {
        console.log("O arquivo não possui pedidos.");
    } else {
        let restante = orcamento;
        let totalAprovado = 0;
        const linhas: string[][] = [];

        for (let i = 0; i < produtos.length; i++) {
            const subtotal = calcularSubtotal(precos[i], quantidades[i]);
            let situacao = "";

            if (quantidades[i] > estoques[i]) {
                situacao = "Sem estoque";
            } else {
                if (subtotal > restante) {
                    situacao = "Acima do orçamento";
                } else {
                    situacao = "Aprovado";
                    restante -= subtotal;
                    totalAprovado += subtotal;
                }
            }

            linhas.push([produtos[i], `R$ ${subtotal.toFixed(2)}`, situacao]);
        }

        const tabela = montarTabela(["Produto", "Subtotal", "Situação"], linhas);

        for (let i = 0; i < tabela.length; i++) {
            console.log(tabela[i]);
        }

        const relatorio = `Total aprovado: R$ ${totalAprovado.toFixed(2)}\nOrçamento restante: R$ ${restante.toFixed(2)}\n`;

        console.log("\n===== RESUMO =====");
        console.log(relatorio.trimEnd());

        operacao = "escrita";
        await gravarComConfirmacao(saida, relatorio);
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
