import { lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { ErroDados, prefixarLinha, validarInteiro, validarNumero, validarTexto } from "./validacao.js";
import { calcularPercentual, calcularSubtotal } from "./vendas.js";
import { montarTabela } from "./tabela.js";

const caminho = await lerLinha("Digite o caminho do CSV (produto;preco;quantidade;meta): ");

try {
    const registros = lerCsv(await lerTexto(caminho), ["produto", "preco", "quantidade", "meta"]);
    const linhas: string[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            const produto = validarTexto(registros[i][0], "produto");
            const preco = validarNumero(registros[i][1], 0, Infinity, "preco");
            const quantidade = validarInteiro(registros[i][2], 0, Infinity, "quantidade");
            const meta = validarNumero(registros[i][3], 0, Infinity, "meta");

            if (meta <= 0) {
                throw new ErroDados(`meta: ${meta} deve ser positiva.`);
            }

            linhas.push([
                produto,
                `R$ ${calcularSubtotal(preco, quantidade).toFixed(2)}`,
                `${calcularPercentual(quantidade, meta).toFixed(1)}%`
            ]);
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (linhas.length === 0) {
        console.log("O arquivo não possui produtos.");
    } else {
        const tabela = montarTabela(["Produto", "Subtotal", "% da meta"], linhas);

        for (let i = 0; i < tabela.length; i++) {
            console.log(tabela[i]);
        }
    }
} catch (erro) {
    tratarErro(erro, "leitura");
}
