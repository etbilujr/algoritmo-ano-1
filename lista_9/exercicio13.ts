import { lerInteiro, lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarInteiro, validarTexto } from "./validacao.js";
import { atualizarEstoque, precisaReposicao } from "./estoque.js";

const caminho = await lerLinha("Digite o caminho do CSV (nome;estoque;minimo): ");

try {
    const registros = lerCsv(await lerTexto(caminho), ["nome", "estoque", "minimo"]);
    const nomes: string[] = [];
    const estoques: number[] = [];
    const minimos: number[] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            nomes.push(validarTexto(registros[i][0], "nome"));
            estoques.push(validarInteiro(registros[i][1], 0, Infinity, "estoque"));
            minimos.push(validarInteiro(registros[i][2], 0, Infinity, "minimo"));
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (nomes.length === 0) {
        console.log("O arquivo não possui produtos.");
    } else {
        console.log("\n===== PRODUTOS =====");
        for (let i = 0; i < nomes.length; i++) {
            console.log(`[${i}] ${nomes[i]} - estoque ${estoques[i]} (mínimo ${minimos[i]})`);
        }

        const indice = await lerInteiro(`Digite o índice do produto (0 a ${nomes.length - 1}): `, 0, nomes.length - 1);
        const saida = await lerInteiro("Digite a quantidade de saída: ", 0, Infinity);
        const novo = atualizarEstoque(estoques[indice], saida);

        console.log("\n===== RESULTADO =====");
        console.log(`${nomes[indice]}: estoque atualizado de ${estoques[indice]} para ${novo}.`);

        if (precisaReposicao(novo, minimos[indice])) {
            console.log(`ALERTA: reposição necessária (estoque ${novo} abaixo do mínimo ${minimos[indice]}).`);
        } else {
            console.log("Estoque adequado: sem necessidade de reposição.");
        }
    }
} catch (erro) {
    tratarErro(erro, "leitura");
}
