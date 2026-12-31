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

const original: number[] = [];
const ordenado: number[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite o número inteiro ${i + 1}: ` }));

        if (isNaN(valor) || valor % 1 !== 0) {
            console.log("Erro: digite um número inteiro. Tente novamente.");
            continue;
        }
        original.push(valor);
        ordenado.push(valor);
        break;
    }
}

for (let i = 0; i < ordenado.length - 1; i++) {
    for (let j = 0; j < ordenado.length - 1 - i; j++) {
        if (ordenado[j] > ordenado[j + 1]) {
            const temp = ordenado[j];
            ordenado[j] = ordenado[j + 1];
            ordenado[j + 1] = temp;
        }
    }
}

let mediana = 0;

if (ordenado.length % 2 === 1) {
    mediana = ordenado[(ordenado.length - 1) / 2];
} else {
    mediana = (ordenado[ordenado.length / 2 - 1] + ordenado[ordenado.length / 2]) / 2;
}

const repetidos: string[] = [];
let inicio = 0;

while (inicio < ordenado.length) {
    let fim = inicio;

    while (fim < ordenado.length && ordenado[fim] === ordenado[inicio]) {
        fim++;
    }

    if (fim - inicio > 1) {
        repetidos.push(`${ordenado[inicio]} (${fim - inicio} vezes)`);
    }

    inicio = fim;
}

console.log("\n===== RESUMO =====");
console.log(`Original: ${original.join(", ")}`);
console.log(`Ordenado: ${ordenado.join(", ")}`);
console.log(`Mediana: ${mediana}`);

if (repetidos.length > 0) {
    console.log(`Valores repetidos: ${repetidos.join(", ")}`);
} else {
    console.log("Nenhum valor aparece mais de uma vez.");
}