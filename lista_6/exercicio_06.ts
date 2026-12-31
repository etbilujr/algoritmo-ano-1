import { input } from "@inquirer/prompts";

const celsius: number[] = [];
const fahrenheit: number[] = [];

for (let dia = 1; dia <= 7; dia++) {
    while (true) {
        const temperatura = Number(await input({ message: `Digite a temperatura do dia ${dia} (°C): ` }));

        if (isNaN(temperatura) || temperatura < -30 || temperatura > 60) {
            console.log("Erro: a temperatura deve estar entre -30 e 60 °C. Tente novamente.");
            continue;
        }
        celsius.push(temperatura);
        fahrenheit.push(temperatura * 9 / 5 + 32);
        break;
    }
}

let soma = 0;

for (let i = 0; i < celsius.length; i++) {
    soma += celsius[i];
}

const media = soma / celsius.length;
const diasAcima: number[] = [];

console.log("\n===== TEMPERATURAS =====");
for (let i = 0; i < celsius.length; i++) {
    let marca = "";

    if (celsius[i] > media) {
        diasAcima.push(i + 1);
        marca = "  <- acima da média";
    }

    console.log(`Dia ${i + 1}: ${celsius[i].toFixed(1)} °C | ${fahrenheit[i].toFixed(1)} °F${marca}`);
}

console.log("\n===== RESUMO =====");
console.log(`Média semanal: ${media.toFixed(1)} °C`);

if (diasAcima.length > 0) {
    console.log(`Dias acima da média: ${diasAcima.join(", ")}`);
} else {
    console.log("Nenhum dia ficou acima da média.");
}