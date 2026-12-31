import { input } from "@inquirer/prompts";

let linhas = 0;
let colunas = 0;

while (true) {
    linhas = Number(await input({ message: "Digite a quantidade de linhas (1 a 10): " }));

    if (linhas < 1 || linhas > 10 || linhas % 1 !== 0) {
        console.log("Erro: as linhas devem ser um inteiro de 1 a 10. Tente novamente.");
        continue;
    }
    break;
}

while (true) {  
    colunas = Number(await input({ message: "Digite a quantidade de colunas (1 a 10): " }));

    if (colunas < 1 || colunas > 10 || colunas % 1 !== 0) {
        console.log("Erro: as colunas devem ser um inteiro de 1 a 10. Tente novamente.");
        continue;
    }
    break;
}

let somaGeral = 0;
let maior = 0;

for (let i = 1; i <= linhas; i++) {
    let somaLinha = 0;

    for (let j = 1; j <= colunas; j++) {
        let valor = 0;

        while (true) {
            valor = Number(await input({ message: `Digite o valor da linha ${i}, coluna ${j}: ` }));

            if (isNaN(valor)) {
                console.log("Erro: digite um número válido. Tente novamente.");
                continue;
            }
            break;
        }

        somaLinha += valor;
        somaGeral += valor;

        if ((i === 1 && j === 1) || valor > maior) {
            maior = valor;
        }
    }

    console.log(`Soma da linha ${i}: ${somaLinha.toFixed(2)}`);
}

console.log("\n===== RESUMO =====");
console.log(`Soma geral: ${somaGeral.toFixed(2)}`);
console.log(`Média dos valores: ${(somaGeral / (linhas * colunas)).toFixed(2)}`);
console.log(`Maior valor informado: ${maior.toFixed(2)}`);