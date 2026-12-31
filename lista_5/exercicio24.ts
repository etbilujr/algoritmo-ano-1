import { input } from "@inquirer/prompts";

let dias = 0;
let medicoes = 0;
let limiteAlerta = 0;

while (true) {
    dias = Number(await input({ message: "Digite a quantidade de dias: " }));

    if (dias < 1 || dias % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    medicoes = Number(await input({ message: "Digite a quantidade de medições por dia: " }));

    if (medicoes < 1 || medicoes % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    limiteAlerta = Number(await input({ message: "Digite o limite de alerta (°C): " }));

    if (isNaN(limiteAlerta)) {
        console.log("Erro: digite um número válido. Tente novamente.");
        continue;
    }
    break;
}

let somaTotal = 0;
let diasAlerta = 0;

for (let dia = 1; dia <= dias; dia++) {
    let somaDia = 0;
    let maiorDia = 0;
    let alerta = false;

    for (let m = 1; m <= medicoes; m++) {
        let temperatura = 0;

        while (true) {
            temperatura = Number(await input({ message: `Dia ${dia}, medição ${m} (°C): ` }));

            if (temperatura < -30 || temperatura > 60) {
                console.log("Erro: a temperatura deve estar entre -30 e 60 °C. Tente novamente.");
                continue;
            }
            break;
        }

        somaDia += temperatura;

        if (m === 1 || temperatura > maiorDia) {
            maiorDia = temperatura;
        }

        if (temperatura > limiteAlerta) {
            alerta = true;
        }
    }

    console.log(`Dia ${dia}: média ${(somaDia / medicoes).toFixed(2)} °C | maior ${maiorDia.toFixed(2)} °C`);

    somaTotal += somaDia;

    if (alerta) {
        diasAlerta++;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Dias com ao menos uma medição acima de ${limiteAlerta} °C: ${diasAlerta}`);
console.log(`Média de todas as medições válidas: ${(somaTotal / (dias * medicoes)).toFixed(2)} °C`);