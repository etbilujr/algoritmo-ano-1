import { input } from "@inquirer/prompts";

let linhas = 0;
let colunas = 0;

while (true) {
    linhas = Number(await input({ message: "Digite a quantidade de linhas: " }));

    if (isNaN(linhas) || linhas < 1 || linhas % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    colunas = Number(await input({ message: "Digite a quantidade de colunas: " }));

    if (isNaN(colunas) || colunas < 1 || colunas % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const matriz: number[][] = [];

for (let i = 0; i < linhas; i++) {
    const linha: number[] = [];

    for (let j = 0; j < colunas; j++) {
        while (true) {
            const valor = Number(await input({ message: `Digite o valor da linha ${i}, coluna ${j}: ` }));

            if (isNaN(valor) || valor % 1 !== 0) {
                console.log("Erro: digite um número inteiro. Tente novamente.");
                continue;
            }
            linha.push(valor);
            break;
        }
    }

    matriz.push(linha);
}

const separados: number[][] = [[], []];
let somaPares = 0;
let somaImpares = 0;

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] % 2 === 0) {
            separados[0].push(matriz[i][j]);
            somaPares += matriz[i][j];
        } else {
            separados[1].push(matriz[i][j]);
            somaImpares += matriz[i][j];
        }
    }
}

console.log("\n===== MATRIZ LIDA =====");
for (let i = 0; i < matriz.length; i++) {
    console.log(matriz[i].join(" "));
}

console.log("\n===== MATRIZ SEPARADA =====");

if (separados[0].length > 0) {
    console.log(`Linha 0 (pares): ${separados[0].join(", ")} | Soma: ${somaPares}`);
} else {
    console.log("Linha 0 (pares): vazia, não há números pares.");
}

if (separados[1].length > 0) {
    console.log(`Linha 1 (ímpares): ${separados[1].join(", ")} | Soma: ${somaImpares}`);
} else {
    console.log("Linha 1 (ímpares): vazia, não há números ímpares.");
}