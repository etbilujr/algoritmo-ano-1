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

const passos: number[][] = [];

for (let dia = 0; dia < 7; dia++) {
    passos.push([0, meta]);
}

for (let i = 0; i < passos.length; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite os passos do dia ${i + 1}: ` }));

        if (isNaN(valor) || valor < 0) {
            console.log("Erro: os passos não podem ser negativos. Tente novamente.");
            continue;
        }
        passos[i][0] = valor;
        break;
    }
}

let total = 0;
let atual = 0;
let melhor = 0;
const diasMeta: number[] = [];

for (let i = 0; i < passos.length; i++) {
    total += passos[i][0];

    if (passos[i][0] >= passos[i][1]) {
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
        if (passos[i][0] >= passos[i][1]) {
            atual++;
        } else {
            atual = 0;
        }

        if (atual === melhor && (i === passos.length - 1 || passos[i + 1][0] < passos[i + 1][1])) {
            console.log(`- Sequência do dia ${i - melhor + 2} ao dia ${i + 1}`);
        }
    }
}