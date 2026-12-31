import { input } from "@inquirer/prompts";

let faturamento = 0;
let maiorVenda = 0;
let mesMaior = 0;
let anterior = 0;
let quedas = "";

console.log("\n===== PRIMEIRA PASSAGEM =====");
for (let mes = 1; mes <= 12; mes++) {
    let venda = 0;

    while (true) {
        venda = Number(await input({ message: `Digite as vendas do mês ${mes}: ` }));

        if (venda < 0) {
            console.log("Erro: valor negativo não é aceito. Tente novamente.");
            continue;
        }
        break;
    }

    faturamento += venda;

    if (mes === 1 || venda > maiorVenda) {
        maiorVenda = venda;
        mesMaior = mes;
    }

    if (mes > 1 && venda < anterior) {
        if (quedas === "") {
            quedas = `${mes}`;
        } else {
            quedas += `, ${mes}`;
        }
    }

    anterior = venda;
}

const media = faturamento / 12;
let acimaMedia = 0;

console.log("\n===== SEGUNDA PASSAGEM =====");
console.log("Digite novamente as vendas dos 12 meses.");
for (let mes = 1; mes <= 12; mes++) {
    let venda = 0;

    while (true) {
        venda = Number(await input({ message: `Digite novamente as vendas do mês ${mes}: ` }));

        if (venda < 0) {
            console.log("Erro: valor negativo não é aceito. Tente novamente.");
            continue;
        }
        break;
    }

    if (venda > media) {
        acimaMedia++;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Faturamento anual: R$ ${faturamento.toFixed(2)}`);
console.log(`Mês de maior faturamento: ${mesMaior} (R$ ${maiorVenda.toFixed(2)})`);
console.log(`Meses acima da média (R$ ${media.toFixed(2)}): ${acimaMedia}`);

if (quedas === "") {
    console.log("Nenhum mês teve queda em relação ao mês anterior.");
} else {
    console.log(`Meses com queda em relação ao mês anterior: ${quedas}`);
}