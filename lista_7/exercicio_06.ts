import { input } from "@inquirer/prompts";

const temperaturas: number[][] = [];

for (let dia = 1; dia <= 7; dia++) {
    temperaturas.push([dia, 0, 0]);
}

for (let i = 0; i < temperaturas.length; i++) {
    while (true) {
        const celsius = Number(await input({ message: `Digite a temperatura do dia ${temperaturas[i][0]} (°C): ` }));

        if (isNaN(celsius) || celsius < -30 || celsius > 60) {
            console.log("Erro: a temperatura deve estar entre -30 e 60 °C. Tente novamente.");
            continue;
        }
        temperaturas[i][1] = celsius;
        temperaturas[i][2] = celsius * 9 / 5 + 32;
        break;
    }
}

let soma = 0;

for (let i = 0; i < temperaturas.length; i++) {
    soma += temperaturas[i][1];
}

const media = soma / temperaturas.length;
const diasAcima: number[] = [];

console.log("\n===== TEMPERATURAS =====");
for (let i = 0; i < temperaturas.length; i++) {
    let marca = "";

    if (temperaturas[i][1] > media) {
        diasAcima.push(temperaturas[i][0]);
        marca = "  <- acima da média";
    }

    console.log(`Dia ${temperaturas[i][0]}: ${temperaturas[i][1].toFixed(1)} °C | ${temperaturas[i][2].toFixed(1)} °F${marca}`);
}

console.log("\n===== RESUMO =====");
console.log(`Média semanal: ${media.toFixed(1)} °C`);

if (diasAcima.length > 0) {
    console.log(`Dias acima da média: ${diasAcima.join(", ")}`);
} else {
    console.log("Nenhum dia ficou acima da média.");
}