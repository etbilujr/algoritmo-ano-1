import { lerInteiro } from "./entrada.js";

function ehPrimo(numero: number): boolean {
    if (numero < 2) {
        return false;
    }

    for (let divisor = 2; divisor * divisor <= numero; divisor++) {
        if (numero % divisor === 0) {
            return false;
        }
    }

    return true;
}

function proximosPrimos(numero: number, quantidade: number): number[] {
    const primos: number[] = [];
    let candidato = numero + 1;

    while (primos.length < quantidade) {
        if (ehPrimo(candidato)) {
            primos.push(candidato);
        }
        candidato++;
    }

    return primos;
}

const numero = await lerInteiro("Digite um inteiro entre 0 e 10000: ", 0, 10000);
const quantidade = await lerInteiro("Digite a quantidade de primos desejada (1 a 20): ", 1, 20);

const primos = proximosPrimos(numero, quantidade);
let soma = 0;

for (let i = 0; i < primos.length; i++) {
    soma += primos[i];
}

console.log("\n===== RESUMO =====");

if (ehPrimo(numero)) {
    console.log(`${numero} é primo.`);
} else {
    console.log(`${numero} não é primo.`);
}

console.log(`Próximos ${quantidade} primos: ${primos.join(", ")}`);
console.log(`Soma dos primos: ${soma}`);
