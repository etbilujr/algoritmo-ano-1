import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de palavras: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const palavras: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const palavra = (await input({ message: `Digite a palavra ${i + 1}: ` })).trim();

        if (palavra === "") {
            console.log("Erro: a palavra não pode ser vazia. Tente novamente.");
            continue;
        }
        palavras.push([palavra, i]);
        break;
    }
}

let busca = "";

while (true) {
    busca = (await input({ message: "Digite a palavra a procurar: " })).trim();

    if (busca === "") {
        console.log("Erro: a palavra não pode ser vazia. Tente novamente.");
        continue;
    }
    break;
}

let ocorrencias = 0;
let primeira = -1;
let ultima = -1;

for (let i = 0; i < palavras.length; i++) {
    if (String(palavras[i][0]).toLowerCase() === busca.toLowerCase()) {
        ocorrencias++;

        if (primeira === -1) {
            primeira = Number(palavras[i][1]);
        }

        ultima = Number(palavras[i][1]);
    }
}

console.log("\n===== RESULTADO =====");

if (ocorrencias === 0) {
    console.log(`A palavra "${busca}" não aparece na sequência.`);
} else {
    console.log(`Ocorrências de "${busca}": ${ocorrencias}`);
    console.log(`Primeira posição: ${primeira} | Última posição: ${ultima}`);
    console.log(`Distância entre a primeira e a última ocorrência: ${ultima - primeira}`);
}