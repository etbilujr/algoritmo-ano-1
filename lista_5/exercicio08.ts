//Leia uma meta de passos. Para cada dia, leia os
//passos realizados, rejeitando valores negativos sem avançar para o próximo dia. Exiba o total, a
//média diária, quantos dias atingiram a meta e o maior número de passos.

import { input } from "@inquirer/prompts";

let meta = 0;
let dias = 0;
let totalPassos = 0;
let quantidadeDias = 0;
let maiorPassos = 0;

while (true) {
    meta = Number(await input({ message: "Digite a meta de passos: " }));
    if (meta <= 0) {
        console.log("Erro: a meta deve ser um número positivo. Tente novamente.");
        continue;
    }

    break;
}

while (meta > totalPassos) {
    dias++;
    let passos = Number(await input({ message: `Digite os passos do dia ${dias}: ` }));
    if (passos < 0) {
        console.log("Erro: o número de passos deve ser um número positivo. Tente novamente.");
        dias--;
        continue;
    }
    totalPassos += passos;
    quantidadeDias++;
    if (passos > maiorPassos) {
        maiorPassos = passos;
    }
}

console.log(`===== RESUMO =====`);
console.log(`Total de passos: ${totalPassos}`);
console.log(`Média diária de passos: ${(totalPassos / quantidadeDias).toFixed(2)}`);
console.log(`Quantidade de dias que atingiram a meta: ${quantidadeDias}`);
console.log(`Maior número de passos em um dia: ${maiorPassos}`);