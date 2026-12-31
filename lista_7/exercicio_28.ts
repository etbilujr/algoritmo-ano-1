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

const produtos: (string | number | boolean)[][] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = (await input({ message: `Digite o nome do produto ${i + 1}: ` })).trim();

    while (nome === "") {
        console.log("Erro: o nome não pode ser vazio. Tente novamente.");
        nome = (await input({ message: `Digite o nome do produto ${i + 1}: ` })).trim();
    }

    let preco = Number(await input({ message: `Digite o preço de "${nome}": ` }));

    while (isNaN(preco) || preco < 0) {
        console.log("Erro: o preço não pode ser negativo. Tente novamente.");
        preco = Number(await input({ message: `Digite o preço de "${nome}": ` }));
    }

    let estoque = Number(await input({ message: `Digite a quantidade em estoque de "${nome}": ` }));

    while (isNaN(estoque) || estoque < 0 || estoque % 1 !== 0) {
        console.log("Erro: o estoque deve ser um inteiro não negativo. Tente novamente.");
        estoque = Number(await input({ message: `Digite a quantidade em estoque de "${nome}": ` }));
    }

    let resposta = await input({ message: `"${nome}" está ativo? (true/false): ` });

    while (resposta !== "true" && resposta !== "false") {
        console.log("Erro: digite apenas true ou false. Tente novamente.");
        resposta = await input({ message: `"${nome}" está ativo? (true/false): ` });
    }

    produtos.push([nome, preco, estoque, resposta === "true", preco * estoque]);
}

for (let i = 0; i < produtos.length - 1; i++) {
    for (let j = 0; j < produtos.length - 1 - i; j++) {
        if (Number(produtos[j][2]) < Number(produtos[j + 1][2])) {
            const temp = produtos[j];
            produtos[j] = produtos[j + 1];
            produtos[j + 1] = temp;
        }
    }
}

let maiorNome = 4;
let totalAtivos = 0;
let qtdAtivos = 0;

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i][3] === true) {
        qtdAtivos++;
        totalAtivos += Number(produtos[i][4]);

        if (String(produtos[i][0]).length > maiorNome) {
            maiorNome = String(produtos[i][0]).length;
        }
    }
}

console.log("\n===== PRODUTOS ATIVOS =====");

if (qtdAtivos === 0) {
    console.log("Nenhum produto ativo cadastrado.");
} else {
    let bordaNome = "";

    for (let i = 0; i < maiorNome + 2; i++) {
        bordaNome += "═";
    }

    console.log(`╔${bordaNome}╦══════════╦══════════════╦════════════════╗`);
    console.log(`║ ${"Nome".padEnd(maiorNome)} ║ ${"Qtd".padEnd(8)} ║ ${"Preço".padEnd(12)} ║ ${"Valor estoque".padEnd(14)} ║ Barra (▓ = 1 unidade)`);
    console.log(`╠${bordaNome}╬══════════╬══════════════╬════════════════╣`);

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i][3] === true) {
            let barra = "";

            for (let u = 0; u < Number(produtos[i][2]); u++) {
                barra += "▓";
            }

            console.log(`║ ${String(produtos[i][0]).padEnd(maiorNome)} ║ ${String(produtos[i][2]).padEnd(8)} ║ ${("R$ " + Number(produtos[i][1]).toFixed(2)).padEnd(12)} ║ ${("R$ " + Number(produtos[i][4]).toFixed(2)).padEnd(14)} ║ ${barra}`);
        }
    }

    console.log(`╚${bordaNome}╩══════════╩══════════════╩════════════════╝`);
}

console.log("\n===== RESUMO =====");
console.log(`Valor total dos produtos ativos: R$ ${totalAtivos.toFixed(2)}`);