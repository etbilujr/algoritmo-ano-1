import { input } from "@inquirer/prompts";

let dias = 0;

while (true) {
    dias = Number(await input({ message: "Digite a quantidade de dias da escala: " }));

    if (dias < 1 || dias % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let total = 0;
let trabalhados = 0;
let acima8 = 0;

for (let dia = 1; dia <= dias; dia++) {
    let horas = 0;
    let folga = "";

    while (true) {
        horas = Number(await input({ message: `Digite as horas trabalhadas no dia ${dia}: ` }));

        if (horas < 0 || horas > 24) {
            console.log("Erro: as horas devem estar entre 0 e 24. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        folga = (await input({ message: `O dia ${dia} foi folga? (true/false): ` })).toUpperCase();

        if (folga !== "TRUE" && folga !== "FALSE") {
            console.log("Erro: digite true ou false. Tente novamente.");
            continue;
        }
        break;
    }

    if (folga === "TRUE") {
        console.log("Dia de folga: não contabilizado.");
        continue;
    }

    total += horas;
    trabalhados++;

    if (horas > 8) {
        acima8++;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Total de horas trabalhadas: ${total.toFixed(2)}`);

if (trabalhados > 0) {
    console.log(`Média por dia trabalhado: ${(total / trabalhados).toFixed(2)} h`);
} else {
    console.log("Nenhum dia foi trabalhado: não há média a calcular.");
}

console.log(`Dias com mais de 8 horas: ${acima8}`);