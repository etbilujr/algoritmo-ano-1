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

const numeros: number[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite o número inteiro ${i + 1}: ` }));

        if (isNaN(valor) || valor % 1 !== 0) {
            console.log("Erro: digite um número inteiro. Tente novamente.");
            continue;
        }
        numeros.push(valor);
        break;
    }
}

const pares: number[] = [];
const impares: number[] = [];
let somaPares = 0;
let somaImpares = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        pares.push(numeros[i]);
        somaPares += numeros[i];
    } else {
        impares.push(numeros[i]);
        somaImpares += numeros[i];
    }
}

console.log("\n===== RESUMO =====");

if (pares.length > 0) {
    console.log(`Pares: ${pares.join(", ")} | Soma: ${somaPares}`);
} else {
    console.log("Não há números pares.");
}

if (impares.length > 0) {
    console.log(`Ímpares: ${impares.join(", ")} | Soma: ${somaImpares}`);
} else {
    console.log("Não há números ímpares.");
}