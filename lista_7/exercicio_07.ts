import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de atendimentos: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const tempos: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const tempo = Number(await input({ message: `Digite o tempo de espera do atendimento ${i + 1} (min): ` }));

        if (isNaN(tempo) || tempo < 0) {
            console.log("Erro: o tempo não pode ser negativo. Tente novamente.");
            continue;
        }
        tempos.push([tempo, i]);
        break;
    }
}

let limite = 0;

while (true) {
    limite = Number(await input({ message: "Digite o limite de espera (min): " }));

    if (isNaN(limite) || limite < 0) {
        console.log("Erro: o limite não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

const acimaLimite: number[][] = [];
let maior = tempos[0][0];

for (let i = 0; i < tempos.length; i++) {
    if (tempos[i][0] > limite) {
        acimaLimite.push([tempos[i][0], tempos[i][1]]);
    }

    if (tempos[i][0] > maior) {
        maior = tempos[i][0];
    }
}

console.log("\n===== RESUMO =====");

if (acimaLimite.length > 0) {
    console.log(`Tempos acima de ${limite} min:`);

    for (let i = 0; i < acimaLimite.length; i++) {
        console.log(`- Posição ${acimaLimite[i][1]}: ${acimaLimite[i][0]} min`);
    }
} else {
    console.log(`Nenhum atendimento passou de ${limite} min.`);
}

console.log(`Atendimentos dentro do limite: ${tempos.length - acimaLimite.length}`);
console.log(`Maior tempo de espera: ${maior} min`);