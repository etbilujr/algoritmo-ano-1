import { input } from "@inquirer/prompts";

let produtos = 0;
let meses = 0;

while (true) {
    produtos = Number(await input({ message: "Digite a quantidade de produtos: " }));

    if (produtos < 1 || produtos % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    meses = Number(await input({ message: "Digite a quantidade de meses analisados: " }));

    if (meses < 1 || meses % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let faturamentoGeral = 0;
let maiorReceita = 0;
let produtoMaior = 0;
let tabelaProdutos = "";

console.log("\n===== PRIMEIRA PASSAGEM (totais por produto) =====");
for (let p = 1; p <= produtos; p++) {
    let totalProduto = 0;

    for (let m = 1; m <= meses; m++) {
        let quantidade = Number(await input({ message: `Produto ${p}, mês ${m} - quantidade vendida: ` }));

        while (quantidade < 0) {
            console.log("Erro: a quantidade não pode ser negativa. Tente novamente.");
            quantidade = Number(await input({ message: `Produto ${p}, mês ${m} - quantidade vendida: ` }));
        }

        let preco = Number(await input({ message: `Produto ${p}, mês ${m} - preço unitário: ` }));

        while (preco < 0) {
            console.log("Erro: o preço não pode ser negativo. Tente novamente.");
            preco = Number(await input({ message: `Produto ${p}, mês ${m} - preço unitário: ` }));
        }

        totalProduto += quantidade * preco;
    }

    faturamentoGeral += totalProduto;

    if (p === 1 || totalProduto > maiorReceita) {
        maiorReceita = totalProduto;
        produtoMaior = p;
    }

    tabelaProdutos += `║ ${("Produto " + p).padEnd(10)} ║ ${("R$ " + totalProduto.toFixed(2)).padEnd(16)} ║\n`;
}

let tabelaMeses = "";

console.log("\n===== SEGUNDA PASSAGEM (faturamento por mês) =====");
console.log("Digite novamente as vendas, agora organizadas por mês.");
for (let m = 1; m <= meses; m++) {
    let totalMes = 0;

    for (let p = 1; p <= produtos; p++) {
        let quantidade = Number(await input({ message: `Mês ${m}, produto ${p} - quantidade vendida: ` }));

        while (quantidade < 0) {
            console.log("Erro: a quantidade não pode ser negativa. Tente novamente.");
            quantidade = Number(await input({ message: `Mês ${m}, produto ${p} - quantidade vendida: ` }));
        }

        let preco = Number(await input({ message: `Mês ${m}, produto ${p} - preço unitário: ` }));

        while (preco < 0) {
            console.log("Erro: o preço não pode ser negativo. Tente novamente.");
            preco = Number(await input({ message: `Mês ${m}, produto ${p} - preço unitário: ` }));
        }

        totalMes += quantidade * preco;
    }

    tabelaMeses += `║ ${("Mês " + m).padEnd(10)} ║ ${("R$ " + totalMes.toFixed(2)).padEnd(16)} ║\n`;
}

console.log("\n╔════════════╦══════════════════╗");
console.log(`║ ${"Produto".padEnd(10)} ║ ${"Total".padEnd(16)} ║`);
console.log("╠════════════╬══════════════════╣");
console.log(tabelaProdutos + "╚════════════╩══════════════════╝");

console.log("\n╔════════════╦══════════════════╗");
console.log(`║ ${"Mês".padEnd(10)} ║ ${"Faturamento".padEnd(16)} ║`);
console.log("╠════════════╬══════════════════╣");
console.log(tabelaMeses + "╚════════════╩══════════════════╝");

console.log("\n===== RESUMO =====");
console.log(`Faturamento geral: R$ ${faturamentoGeral.toFixed(2)}`);
console.log(`Produto de maior receita: Produto ${produtoMaior} (R$ ${maiorReceita.toFixed(2)})`);