import { lerInteiro, lerTexto } from "./entrada.js";
import { atualizarEstoque, precisaReposicao } from "./estoque.js";

const quantidade = await lerInteiro("Digite a quantidade de produtos: ", 1, Infinity);
const nomes: string[] = [];
const estoques: number[] = [];
const minimos: number[] = [];

for (let i = 0; i < quantidade; i++) {
    const nome = await lerTexto(`Digite o nome do produto ${i + 1}: `);
    const estoque = await lerInteiro(`Digite o estoque de "${nome}": `, 0, Infinity);
    const minimo = await lerInteiro(`Digite o estoque mínimo de "${nome}": `, 0, Infinity);

    nomes.push(nome);
    estoques.push(estoque);
    minimos.push(minimo);
}

console.log("\n===== MOVIMENTAÇÕES =====");
while (true) {
    const indice = await lerInteiro(`Digite o índice do produto (0 a ${nomes.length - 1}, -1 para encerrar): `, -1, nomes.length - 1);

    if (indice === -1) {
        break;
    }

    const tipo = (await lerTexto("Digite o tipo (E para entrada, S para saída): ")).toUpperCase();
    const movimento = Number(await lerTexto("Digite a quantidade: "));

    try {
        estoques[indice] = atualizarEstoque(estoques[indice], tipo, movimento);
        console.log(`Movimentação registrada. Novo estoque de ${nomes[indice]}: ${estoques[indice]}`);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Movimentação rejeitada: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}

console.log("\n===== PRODUTOS QUE PRECISAM DE REPOSIÇÃO =====");
let repor = 0;

for (let i = 0; i < nomes.length; i++) {
    try {
        if (precisaReposicao(estoques[i], minimos[i])) {
            repor++;
            console.log(`${nomes[i]}: estoque ${estoques[i]} | mínimo ${minimos[i]}`);
        }
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`${nomes[i]}: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}

if (repor === 0) {
    console.log("Nenhum produto precisa de reposição.");
}
