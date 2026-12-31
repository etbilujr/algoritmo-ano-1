import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de vendas: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const vendas: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite o valor da venda ${i + 1}: ` }));

        if (isNaN(valor) || valor < 0) {
            console.log("Erro: o valor não pode ser negativo. Tente novamente.");
            continue;
        }
        vendas.push([valor, i]);
        break;
    }
}

let total = 0;
let maior = vendas[0][0];

for (let i = 0; i < vendas.length; i++) {
    total += vendas[i][0];

    if (vendas[i][0] > maior) {
        maior = vendas[i][0];
    }
}

const posicoesMaior: number[] = [];

for (let i = 0; i < vendas.length; i++) {
    if (vendas[i][0] === maior) {
        posicoesMaior.push(vendas[i][1]);
    }
}

console.log("\n===== VENDAS NA ORDEM INVERSA =====");
for (let i = vendas.length - 1; i >= 0; i--) {
    console.log(`Posição ${vendas[i][1]}: R$ ${vendas[i][0].toFixed(2)}`);
}

console.log("\n===== RESUMO =====");
console.log(`Total vendido: R$ ${total.toFixed(2)}`);
console.log(`Média: R$ ${(total / vendas.length).toFixed(2)}`);
console.log(`Maior venda: R$ ${maior.toFixed(2)}`);
console.log(`Posição(ões) da maior venda: ${posicoesMaior.join(", ")}`);