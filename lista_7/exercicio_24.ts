import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de partidas: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const pontos: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const valor = Number(await input({ message: `Digite os pontos da partida ${i + 1}: ` }));

        if (isNaN(valor) || valor < 0 || valor % 1 !== 0) {
            console.log("Erro: os pontos devem ser um inteiro não negativo. Tente novamente.");
            continue;
        }
        pontos.push([valor, i]);
        break;
    }
}

console.log("\n===== PICOS =====");

if (pontos.length === 1) {
    console.log("Há apenas uma partida: não há vizinhos para comparação.");
} else {
    const picos: number[] = [];

    for (let i = 0; i < pontos.length; i++) {
        let pico = true;

        if (i > 0 && pontos[i][0] <= pontos[i - 1][0]) {
            pico = false;
        }

        if (i < pontos.length - 1 && pontos[i][0] <= pontos[i + 1][0]) {
            pico = false;
        }

        if (pico) {
            picos.push(pontos[i][1]);
        }
    }

    if (picos.length > 0) {
        console.log(`Posições que são picos: ${picos.join(", ")}`);
    } else {
        console.log("Nenhuma posição é um pico.");
    }
}