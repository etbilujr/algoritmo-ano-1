import { input } from "@inquirer/prompts";

let segredo = 0;

while (true) {
    segredo = Number(await input({ message: "Digite o número secreto: " }));

    if (isNaN(segredo)) {
        console.log("Erro: digite um número válido. Tente novamente.");
        continue;
    }
    break;
}

let acertou = false;
let tentativas = 0;

for (let i = 1; i <= 7; i++) {
    let palpite = 0;

    while (true) {
        palpite = Number(await input({ message: `Tentativa ${i} de 7 - digite seu palpite: ` }));

        if (isNaN(palpite)) {
            console.log("Erro: digite um número válido. Tente novamente.");
            continue;
        }
        break;
    }

    tentativas++;

    if (palpite === segredo) {
        acertou = true;
        break;
    }

    if (palpite > segredo) {
        console.log("O palpite é maior que o segredo.");
    } else {
        console.log("O palpite é menor que o segredo.");
    }
}

console.log("\n===== RESULTADO =====");

if (acertou) {
    console.log(`Você acertou em ${tentativas} tentativa(s).`);
} else {
    console.log(`Você usou as ${tentativas} tentativas e não acertou. O número secreto era ${segredo}.`);
}