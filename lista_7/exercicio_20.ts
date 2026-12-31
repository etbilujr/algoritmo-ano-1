import { input } from "@inquirer/prompts";

let vagas = 0;

while (true) {
    vagas = Number(await input({ message: "Digite o número de vagas: " }));

    if (isNaN(vagas) || vagas < 1 || vagas % 1 !== 0) {
        console.log("Erro: o número de vagas deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const estacionamento: (number | boolean)[][] = [];

for (let i = 0; i < vagas; i++) {
    estacionamento.push([i, false, -1]);
}

while (true) {
    const indice = Number(await input({ message: `Digite o índice da vaga a reservar (0 a ${vagas - 1}, -1 para encerrar): ` }));

    if (indice === -1) {
        break;
    }

    if (isNaN(indice) || indice % 1 !== 0 || indice < 0 || indice >= estacionamento.length) {
        console.log("Erro: vaga inexistente. Tente novamente.");
        continue;
    }

    if (estacionamento[indice][1] === true) {
        console.log("Erro: a vaga já está ocupada. Tente novamente.");
        continue;
    }

    let hora = 0;

    while (true) {
        hora = Number(await input({ message: "Digite a hora de entrada (0 a 23): " }));

        if (isNaN(hora) || hora < 0 || hora > 23 || hora % 1 !== 0) {
            console.log("Erro: a hora deve ser um inteiro de 0 a 23. Tente novamente.");
            continue;
        }
        break;
    }

    estacionamento[indice][1] = true;
    estacionamento[indice][2] = hora;
    console.log(`Vaga ${indice} reservada com entrada às ${hora}h.`);
}

let ocupadas = 0;
const livres: number[] = [];

for (let i = 0; i < estacionamento.length; i++) {
    if (estacionamento[i][1] === true) {
        ocupadas++;
    } else {
        livres.push(Number(estacionamento[i][0]));
    }
}

console.log("\n===== RESUMO =====");

if (livres.length > 0) {
    console.log(`Vagas livres: ${livres.join(", ")}`);
} else {
    console.log("Não há vagas livres.");
}

if (ocupadas > 0) {
    console.log("Vagas ocupadas (vaga: hora de entrada):");

    for (let i = 0; i < estacionamento.length; i++) {
        if (estacionamento[i][1] === true) {
            console.log(`- Vaga ${estacionamento[i][0]}: ${estacionamento[i][2]}h`);
        }
    }
} else {
    console.log("Nenhuma vaga foi reservada.");
}

console.log(`Taxa de ocupação: ${((ocupadas / estacionamento.length) * 100).toFixed(1)}%`);