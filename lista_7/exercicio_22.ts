import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de dias: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const gastos: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite o gasto do dia ${i + 1}: ` }));

        if (isNaN(valor) || valor < 0) {
            console.log("Erro: o gasto não pode ser negativo. Tente novamente.");
            continue;
        }
        gastos.push([i + 1, valor, i]);
        break;
    }
}

let janela = 0;

while (true) {
    janela = Number(await input({ message: `Digite o tamanho da janela (1 a ${gastos.length}): ` }));

    if (isNaN(janela) || janela < 1 || janela > gastos.length || janela % 1 !== 0) {
        console.log("Erro: a janela deve ser um inteiro entre 1 e a quantidade de dias. Tente novamente.");
        continue;
    }
    break;
}

let maiorSoma = -1;

for (let inicio = 0; inicio <= gastos.length - janela; inicio++) {
    let soma = 0;

    for (let k = inicio; k < inicio + janela; k++) {
        soma += gastos[k][1];
    }

    if (soma > maiorSoma) {
        maiorSoma = soma;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Maior soma de gastos em ${janela} dia(s): R$ ${maiorSoma.toFixed(2)}`);
console.log("Janela(s) com a maior soma:");

for (let inicio = 0; inicio <= gastos.length - janela; inicio++) {
    let soma = 0;

    for (let k = inicio; k < inicio + janela; k++) {
        soma += gastos[k][1];
    }

    if (soma === maiorSoma) {
        console.log(`- Índice inicial ${gastos[inicio][2]} | índice final ${gastos[inicio + janela - 1][2]}`);
    }
}