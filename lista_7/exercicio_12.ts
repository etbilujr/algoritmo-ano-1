import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de números: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const lista: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite o número inteiro ${i + 1}: ` }));

        if (isNaN(valor) || valor % 1 !== 0) {
            console.log("Erro: digite um número inteiro. Tente novamente.");
            continue;
        }
        lista.push([valor, i]);
        break;
    }
}

let remover = 0;

while (true) {
    remover = Number(await input({ message: "Digite o valor a ser removido: " }));

    if (isNaN(remover) || remover % 1 !== 0) {
        console.log("Erro: digite um número inteiro. Tente novamente.");
        continue;
    }
    break;
}

const resultado: number[][] = [];
let removidos = 0;

for (let i = 0; i < lista.length; i++) {
    if (lista[i][0] === remover) {
        removidos++;
    } else {
        resultado.push([lista[i][0], lista[i][1]]);
    }
}

console.log("\n===== MATRIZ ANTES DA REMOÇÃO [valor, sequência] =====");
for (let i = 0; i < lista.length; i++) {
    console.log(`[${lista[i][0]}, ${lista[i][1]}]`);
}

console.log("\n===== MATRIZ DEPOIS DA REMOÇÃO [valor, sequência] =====");

if (resultado.length > 0) {
    for (let i = 0; i < resultado.length; i++) {
        console.log(`[${resultado[i][0]}, ${resultado[i][1]}]`);
    }
} else {
    console.log("A matriz resultante ficou vazia.");
}

console.log("\n===== RESUMO =====");

if (removidos > 0) {
    console.log(`Quantidade removida: ${removidos}`);
} else {
    console.log(`O valor ${remover} não foi encontrado: nada foi removido.`);
}