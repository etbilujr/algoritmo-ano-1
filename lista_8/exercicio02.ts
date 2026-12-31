import { lerInteiro, lerNumero } from "./entrada.js";

function celsiusParaFahrenheit(celsius: number): number {
    return celsius * 9 / 5 + 32;
}

function calcularMediaCelsius(medicoes: number[]): number {
    if (medicoes.length === 0) {
        throw new RangeError("Não há medições para calcular a média.");
    }

    let soma = 0;

    for (let i = 0; i < medicoes.length; i++) {
        soma += medicoes[i];
    }

    return soma / medicoes.length;
}

const quantidade = await lerInteiro("Digite a quantidade de medições: ", 1, Infinity);
const medicoes: number[] = [];

for (let i = 0; i < quantidade; i++) {
    medicoes.push(await lerNumero(`Digite a medição ${i + 1} (°C, de -30 a 60): `, -30, 60));
}

console.log("\n===== CONVERSÕES =====");
for (let i = 0; i < medicoes.length; i++) {
    console.log(`Medição ${i + 1}: ${medicoes[i].toFixed(1)} °C = ${celsiusParaFahrenheit(medicoes[i]).toFixed(1)} °F`);
}

try {
    const media = calcularMediaCelsius(medicoes);

    console.log("\n===== RESUMO =====");
    console.log(`Média em Celsius: ${media.toFixed(1)} °C`);
    console.log(`Média em Fahrenheit: ${celsiusParaFahrenheit(media).toFixed(1)} °F`);
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
