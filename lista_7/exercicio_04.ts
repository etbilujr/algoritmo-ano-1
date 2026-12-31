import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de produtos: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const produtos: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nome = (await input({ message: `Digite o nome do produto ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        produtos.push([nome, i]);
        break;
    }
}

let busca = "";

while (true) {
    busca = (await input({ message: "Digite o nome do produto a buscar: " })).trim();

    if (busca === "") {
        console.log("Erro: o nome da busca não pode ser vazio. Tente novamente.");
        continue;
    }
    break;
}

const posicoes: number[] = [];

for (let i = 0; i < produtos.length; i++) {
    if (String(produtos[i][0]).toLowerCase() === busca.toLowerCase()) {
        posicoes.push(Number(produtos[i][1]));
    }
}

console.log("\n===== RESULTADO DA BUSCA =====");

if (posicoes.length > 0) {
    console.log(`"${busca}" aparece na(s) posição(ões): ${posicoes.join(", ")}`);
} else {
    console.log(`Nenhum produto encontrado com o nome "${busca}".`);
}