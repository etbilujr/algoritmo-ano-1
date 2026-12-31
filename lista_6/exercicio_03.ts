import { input } from "@inquirer/prompts";

let meta = 0;

while (true) {
    meta = Number(await input({ message: "Digite a meta diária de passos: " }));

    if (isNaN(meta) || meta < 0) {
        console.log("Erro: a meta não pode ser negativa. Tente novamente.");
        continue;
    }
    break;
}

const passos: number[] = [];

for (let dia = 1; dia <= 7; dia++) {
    while (true) {
        const valor = Number(await input({ message: `Digite os passos do dia ${dia}: ` }));

        if (isNaN(valor) || valor < 0) {
            console.log("Erro: os passos não podem ser negativos. Tente novamente.");
            continue;
        }
        passos.push(valor);
        break;
    }
}

let total = 0;
let atual = 0;
let melhor = 0;
const diasMeta: number[] = [];

for (let i = 0; i < passos.length; i++) {
    total += passos[i];

    if (passos[i] >= meta) {
        diasMeta.push(i + 1);
        atual++;

        if (atual > melhor) {
            melhor = atual;
        }
    } else {
        atual = 0;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Total semanal: ${total} passos`);

if (diasMeta.length === 0) {
    console.log("Nenhum dia atingiu a meta.");
} else {
    console.log(`Dias que atingiram a meta: ${diasMeta.join(", ")}`);
    console.log(`Maior sequência de dias consecutivos com a meta: ${melhor}`);

    atual = 0;

    for (let i = 0; i < passos.length; i++) {
        if (passos[i] >= meta) {
            atual++;
        } else {
            atual = 0;
        }

        if (atual === melhor && (i === passos.length - 1 || passos[i + 1] < meta)) {
            console.log(`- Sequência do dia ${i - melhor + 2} ao dia ${i + 1}`);
        }
    }
}