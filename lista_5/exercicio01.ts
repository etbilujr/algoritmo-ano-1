import { input } from "@inquirer/prompts";

let qtd = 0;
let total = 0;
let maior = 0;

while (true) {
    const valor = Number(
        await input({ message: "Digite o valor da venda (0 para encerrar): " })
    );

    if (valor === 0) {
        break;
    }

    if (valor < 0) {
        console.log("Erro: valor negativo não é aceito. Tente novamente.");
        continue;
    }

    qtd++;
    total += valor;
    if (valor > maior) {
        maior = valor;
    }
}

if (qtd > 0) {
    console.log("\n===== RESUMO =====");
    console.log(`Quantidade de vendas válidas: ${qtd}`);
    console.log(`Total vendido: R$ ${total.toFixed(2)}`);
    console.log(`Valor médio: R$ ${(total / qtd).toFixed(2)}`);
    console.log(`Maior valor registrado: R$ ${maior.toFixed(2)}`);
} else {
    console.log("Nenhuma venda válida registrada — média e maior valor não se aplicam.");
}