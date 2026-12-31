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
    let estoque = 0;
    let minimo = 0;

    while (true) {
        nome = (await input({ message: `Digite o nome do produto ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        estoque = Number(await input({ message: `Digite o estoque de "${nome}": ` }));

        if (isNaN(estoque) || estoque < 0 || estoque % 1 !== 0) {
            console.log("Erro: o estoque deve ser um inteiro não negativo. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        minimo = Number(await input({ message: `Digite o estoque mínimo de "${nome}": ` }));

        if (isNaN(minimo) || minimo < 0 || minimo % 1 !== 0) {
            console.log("Erro: o estoque mínimo deve ser um inteiro não negativo. Tente novamente.");
            continue;
        }
        break;
    }

    produtos.push([nome, estoque, minimo]);
}

console.log("\n===== PRODUTOS CADASTRADOS =====");
for (let i = 0; i < produtos.length; i++) {
    console.log(`[${i}] ${produtos[i][0]} - estoque ${produtos[i][1]} (mínimo ${produtos[i][2]})`);
}

console.log("\n===== MOVIMENTAÇÕES =====");
while (true) {
    const indice = Number(await input({ message: `Digite o índice do produto (0 a ${produtos.length - 1}, -1 para encerrar): ` }));

    if (indice === -1) {
        break;
    }

    if (isNaN(indice) || indice % 1 !== 0 || indice < 0 || indice >= produtos.length) {
        console.log("Erro: índice inexistente. Movimentação rejeitada.");
        continue;
    }

    let tipo = "";

    while (true) {
        tipo = (await input({ message: "Digite o tipo (E para entrada, S para saída): " })).toUpperCase();

        if (tipo !== "E" && tipo !== "S") {
            console.log("Erro: o tipo deve ser E ou S. Tente novamente.");
            continue;
        }
        break;
    }

    let movimento = 0;

    while (true) {
        movimento = Number(await input({ message: "Digite a quantidade: " }));

        if (isNaN(movimento) || movimento < 1 || movimento % 1 !== 0) {
            console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
            continue;
        }
        break;
    }

    if (tipo === "S" && movimento > Number(produtos[indice][1])) {
        console.log(`Erro: saída maior que o estoque (${produtos[indice][1]}). Movimentação rejeitada.`);
        continue;
    }

    if (tipo === "E") {
        produtos[indice][1] = Number(produtos[indice][1]) + movimento;
    } else {
        produtos[indice][1] = Number(produtos[indice][1]) - movimento;
    }

    console.log(`Movimentação registrada. Novo estoque de ${produtos[indice][0]}: ${produtos[indice][1]}`);
}

console.log("\n===== ESTOQUES FINAIS =====");
for (let i = 0; i < produtos.length; i++) {
    console.log(`[${i}] ${produtos[i][0]}: ${produtos[i][1]} (mínimo ${produtos[i][2]})`);
}

console.log("\n===== PRODUTOS ABAIXO DO MÍNIMO =====");
let abaixo = 0;

for (let i = 0; i < produtos.length; i++) {
    if (Number(produtos[i][1]) < Number(produtos[i][2])) {
        abaixo++;
        console.log(`${produtos[i][0]}: estoque ${produtos[i][1]} | mínimo ${produtos[i][2]}`);
    }
}

if (abaixo === 0) {
    console.log("Nenhum produto está abaixo do estoque mínimo.");
}