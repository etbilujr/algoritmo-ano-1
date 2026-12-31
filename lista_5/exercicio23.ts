import { input } from "@inquirer/prompts";

let salas = 0;
let horarios = 0;

while (true) {
    salas = Number(await input({ message: "Digite a quantidade de salas: " }));

    if (salas < 1 || salas % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    horarios = Number(await input({ message: "Digite a quantidade de horários por sala: " }));

    if (horarios < 1 || horarios % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let totalOcupados = 0;
let totalLivres = 0;
let maiorOcupacao = 0;
let salaMaior = 0;

for (let sala = 1; sala <= salas; sala++) {
    let ocupados = 0;
    let livres = 0;

    for (let h = 1; h <= horarios; h++) {
        let resposta = "";

        while (true) {
            resposta = (await input({ message: `Sala ${sala}, horário ${h} ocupado? (true/false): ` })).toUpperCase();

            if (resposta !== "TRUE" && resposta !== "FALSE") {
                console.log("Erro: digite true ou false. Tente novamente.");
                continue;
            }
            break;
        }

        if (resposta === "TRUE") {
            ocupados++;
        } else {
            livres++;
        }
    }

    console.log(`Sala ${sala}: ${ocupados} horário(s) ocupado(s) e ${livres} livre(s).`);

    totalOcupados += ocupados;
    totalLivres += livres;

    if (sala === 1 || ocupados > maiorOcupacao) {
        maiorOcupacao = ocupados;
        salaMaior = sala;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Total de horários ocupados: ${totalOcupados}`);
console.log(`Total de horários livres: ${totalLivres}`);
console.log(`Sala com maior ocupação: ${salaMaior} (${maiorOcupacao} horário(s) ocupado(s))`);