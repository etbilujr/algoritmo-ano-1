import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de produtos: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const precos: number[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const preco = Number(await input({ message: `Digite o preço do produto ${i + 1}: ` }));

        if (isNaN(preco) || preco < 0) {
            console.log("Erro: o preço não pode ser negativo. Tente novamente.");
            continue;
        }
        precos.push(preco);
        break;
    }
}

let percentual = 0;

while (true) {
    percentual = Number(await input({ message: "Digite o percentual de reajuste (0 a 100): " }));

    if (isNaN(percentual) || percentual < 0 || percentual > 100) {
        console.log("Erro: o percentual deve estar entre 0 e 100. Tente novamente.");
        continue;
    }
    break;
}

const reajustados: number[] = [];

for (let i = 0; i < precos.length; i++) {
    reajustados.push(precos[i] * (1 + percentual / 100));
}

let limite = 0;

while (true) {
    limite = Number(await input({ message: "Digite o limite de preço: " }));

    if (isNaN(limite) || limite < 0) {
        console.log("Erro: o limite não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

let acima = 0;

console.log("\n===== PRODUTOS ACIMA DO LIMITE APÓS O REAJUSTE =====");
for (let i = 0; i < reajustados.length; i++) {
    if (reajustados[i] > limite) {
        acima++;
        console.log(`Posição ${i}: original R$ ${precos[i].toFixed(2)} | reajustado R$ ${reajustados[i].toFixed(2)}`);
    }
}

if (acima === 0) {
    console.log(`Nenhum produto ultrapassou R$ ${limite.toFixed(2)} após o reajuste.`);
}