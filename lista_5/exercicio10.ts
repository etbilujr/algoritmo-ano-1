import { input } from "@inquirer/prompts";

let quantidade = 0;
let limite = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de atendimentos: " }));

    if (quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    limite = Number(await input({ message: "Digite o limite de espera (minutos): " }));

    if (limite < 0) {
        console.log("Erro: o limite não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

let soma = 0;
let maior = 0;
let acima = 0;
let ate = 0;

for (let i = 1; i <= quantidade; i++) {
    let tempo = 0;

    while (true) {
        tempo = Number(await input({ message: `Digite o tempo de espera do atendimento ${i} (min): ` }));

        if (tempo < 0) {
            console.log("Erro: o tempo não pode ser negativo. Tente novamente.");
            continue;
        }
        break;
    }

    soma += tempo;

    if (tempo > maior) {
        maior = tempo;
    }

    if (tempo > limite) {
        acima++;
    } else {
        ate++;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Tempo médio de espera: ${(soma / quantidade).toFixed(2)} min`);
console.log(`Maior tempo de espera: ${maior.toFixed(2)} min`);
console.log(`Atendimentos acima de ${limite} min: ${acima}`);
console.log(`Atendimentos em até ${limite} min: ${ate}`);