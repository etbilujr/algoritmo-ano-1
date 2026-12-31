import { input } from "@inquirer/prompts";

const vendas: number[][] = [];

for (let mes = 1; mes <= 12; mes++) {
    while (true) {
        const valor = Number(await input({ message: `Digite as vendas do mês ${mes}: ` }));

        if (isNaN(valor) || valor < 0) {
            console.log("Erro: o valor não pode ser negativo. Tente novamente.");
            continue;
        }
        vendas.push([mes, valor]);
        break;
    }
}

let soma = 0;

for (let i = 0; i < vendas.length; i++) {
    soma += vendas[i][1];
}

const media = soma / vendas.length;
const acima: number[][] = [];

for (let i = 0; i < vendas.length; i++) {
    if (vendas[i][1] > media) {
        acima.push([vendas[i][0], vendas[i][1]]);
    }
}

console.log("\n===== RESUMO =====");
console.log(`Média anual: R$ ${media.toFixed(2)}`);

if (acima.length > 0) {
    console.log("Meses acima da média:");

    for (let i = 0; i < acima.length; i++) {
        console.log(`- Mês ${acima[i][0]}: R$ ${acima[i][1].toFixed(2)}`);
    }
} else {
    console.log("Nenhum mês ficou acima da média.");
}

let quedas = 0;

console.log("\n===== QUEDAS EM RELAÇÃO AO MÊS ANTERIOR =====");
for (let i = 1; i < vendas.length; i++) {
    if (vendas[i][1] < vendas[i - 1][1]) {
        quedas++;

        if (vendas[i - 1][1] > 0) {
            const variacao = ((vendas[i][1] - vendas[i - 1][1]) / vendas[i - 1][1]) * 100;
            console.log(`Mês ${vendas[i][0]}: queda de ${(-variacao).toFixed(2)}%`);
        } else {
            console.log(`Mês ${vendas[i][0]}: queda, mas a variação percentual não pode ser calculada.`);
        }
    }
}

if (quedas === 0) {
    console.log("Nenhum mês teve queda em relação ao mês anterior.");
}