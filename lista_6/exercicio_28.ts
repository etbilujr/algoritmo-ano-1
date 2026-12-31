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

const nomes: string[] = [];
const precos: number[] = [];
const estoques: number[] = [];
const ativos: boolean[] = [];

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

    nomes.push(nome);
    precos.push(preco);
    estoques.push(estoque);
    ativos.push(resposta === "true");
}

for (let i = 0; i < nomes.length - 1; i++) {
    for (let j = 0; j < nomes.length - 1 - i; j++) {
        if (precos[j] * estoques[j] < precos[j + 1] * estoques[j + 1]) {
            const tempNome = nomes[j];
            nomes[j] = nomes[j + 1];
            nomes[j + 1] = tempNome;

            const tempPreco = precos[j];
            precos[j] = precos[j + 1];
            precos[j + 1] = tempPreco;

            const tempEstoque = estoques[j];
            estoques[j] = estoques[j + 1];
            estoques[j + 1] = tempEstoque;

            const tempAtivo = ativos[j];
            ativos[j] = ativos[j + 1];
            ativos[j + 1] = tempAtivo;
        }
    }
}

let maiorNome = 4;
let totalAtivos = 0;
let qtdAtivos = 0;

for (let i = 0; i < nomes.length; i++) {
    if (ativos[i]) {
        qtdAtivos++;
        totalAtivos += precos[i] * estoques[i];

        if (nomes[i].length > maiorNome) {
            maiorNome = nomes[i].length;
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

    for (let i = 0; i < nomes.length; i++) {
        if (ativos[i]) {
            let barra = "";

            for (let u = 0; u < estoques[i]; u++) {
                barra += "▓";
            }

            console.log(`║ ${nomes[i].padEnd(maiorNome)} ║ ${String(estoques[i]).padEnd(8)} ║ ${("R$ " + precos[i].toFixed(2)).padEnd(12)} ║ ${("R$ " + (precos[i] * estoques[i]).toFixed(2)).padEnd(14)} ║ ${barra}`);
        }
    }

    console.log(`╚${bordaNome}╩══════════╩══════════════╩════════════════╝`);
}

console.log("\n===== RESUMO =====");
console.log(`Valor total dos produtos ativos: R$ ${totalAtivos.toFixed(2)}`);