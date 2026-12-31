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

const original: number[][] = [];
const ordenado: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite o número inteiro ${i + 1}: ` }));

        if (isNaN(valor) || valor % 1 !== 0) {
            console.log("Erro: digite um número inteiro. Tente novamente.");
            continue;
        }
        original.push([valor, i]);
        ordenado.push([valor, i]);
        break;
    }
}

for (let i = 0; i < ordenado.length - 1; i++) {
    for (let j = 0; j < ordenado.length - 1 - i; j++) {
        if (ordenado[j][0] > ordenado[j + 1][0]) {
            const temp = ordenado[j];
            ordenado[j] = ordenado[j + 1];
            ordenado[j + 1] = temp;
        }
    }
}

let mediana = 0;

if (ordenado.length % 2 === 1) {
    mediana = ordenado[(ordenado.length - 1) / 2][0];
} else {
    mediana = (ordenado[ordenado.length / 2 - 1][0] + ordenado[ordenado.length / 2][0]) / 2;
}

const repetidos: string[] = [];
let inicio = 0;

while (inicio < ordenado.length) {
    let fim = inicio;

    while (fim < ordenado.length && ordenado[fim][0] === ordenado[inicio][0]) {
        fim++;
    }

    if (fim - inicio > 1) {
        repetidos.push(`${ordenado[inicio][0]} (${fim - inicio} vezes)`);
    }

    inicio = fim;
}

console.log("\n===== MATRIZ ORIGINAL [valor, índice original] =====");
for (let i = 0; i < original.length; i++) {
    console.log(`[${original[i][0]}, ${original[i][1]}]`);
}

console.log("\n===== MATRIZ ORDENADA [valor, índice original] =====");
for (let i = 0; i < ordenado.length; i++) {
    console.log(`[${ordenado[i][0]}, ${ordenado[i][1]}]`);
}

console.log("\n===== RESUMO =====");
console.log(`Mediana: ${mediana}`);

if (repetidos.length > 0) {
    console.log(`Valores repetidos: ${repetidos.join(", ")}`);
} else {
    console.log("Nenhum valor aparece mais de uma vez.");
}