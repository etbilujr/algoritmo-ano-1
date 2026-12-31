import { lerBooleano, lerInteiro, lerNumero } from "./entrada.js";

let limite = 0;

while (true) {
    limite = await lerNumero("Digite o limite de preço (positivo): ", 0, Infinity);

    if (limite === 0) {
        console.log("Erro: o limite deve ser positivo. Tente novamente.");
        continue;
    }
    break;
}

const quantidade = await lerInteiro("Digite a quantidade de produtos: ", 1, Infinity);
let soma = 0;
let ativos = 0;

for (let i = 0; i < quantidade; i++) {
    const preco = await lerNumero(`Digite o preço do produto ${i + 1} (0 a ${limite}): `, 0, limite);
    const ativo = await lerBooleano(`O produto ${i + 1} está ativo? (true/false): `);

    if (ativo) {
        soma += preco;
        ativos++;
    }
}

console.log("\n===== RESUMO =====");

if (ativos > 0) {
    console.log(`Produtos ativos: ${ativos}`);
    console.log(`Média dos preços ativos: R$ ${(soma / ativos).toFixed(2)}`);
} else {
    console.log("Não há produtos ativos.");
}
