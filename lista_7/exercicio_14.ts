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
    let nome = "";
    let preco = 0;
    let disponivel = 0;

    while (true) {
        nome = (await input({ message: `Digite o nome do produto ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        preco = Number(await input({ message: `Digite o preço de "${nome}": ` }));

        if (isNaN(preco) || preco < 0) {
            console.log("Erro: o preço não pode ser negativo. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        disponivel = Number(await input({ message: `Digite a quantidade disponível de "${nome}": ` }));

        if (isNaN(disponivel) || disponivel < 0 || disponivel % 1 !== 0) {
            console.log("Erro: a quantidade deve ser um inteiro não negativo. Tente novamente.");
            continue;
        }
        break;
    }

    produtos.push([nome, preco, disponivel, i]);
}

let busca = "";
let solicitada = 0;

while (true) {
    busca = (await input({ message: "Digite o nome do produto a buscar: " })).trim();

    if (busca === "") {
        console.log("Erro: o nome da busca não pode ser vazio. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    solicitada = Number(await input({ message: "Digite a quantidade solicitada: " }));

    if (isNaN(solicitada) || solicitada < 1 || solicitada % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let encontrados = 0;

console.log("\n===== RESULTADO DA BUSCA =====");
for (let i = 0; i < produtos.length; i++) {
    if (String(produtos[i][0]).toLowerCase() === busca.toLowerCase()) {
        encontrados++;

        if (Number(produtos[i][2]) >= solicitada) {
            console.log(`Posição ${produtos[i][3]} - ${produtos[i][0]}: estoque suficiente. Subtotal: R$ ${(Number(produtos[i][1]) * solicitada).toFixed(2)}`);
        } else {
            console.log(`Posição ${produtos[i][3]} - ${produtos[i][0]}: estoque insuficiente (disponível: ${produtos[i][2]}).`);
        }
    }
}

if (encontrados === 0) {
    console.log(`Nenhum produto encontrado com o nome "${busca}".`);
}