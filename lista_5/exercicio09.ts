import { input } from "@inquirer/prompts";

let capital = 0;
let taxa = 0;
let prazo = 0;
let aporte = 0;

while (true) {
    capital = Number(await input({ message: "Digite o capital inicial: " }));

    if (capital <= 0) {
        console.log("Erro: o capital inicial deve ser positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    taxa = Number(await input({ message: "Digite a taxa mensal (%): " }));

    if (taxa < 0 || taxa > 100) {
        console.log("Erro: a taxa deve estar entre 0 e 100. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    prazo = Number(await input({ message: "Digite o prazo em meses (1 a 60): " }));

    if (prazo < 1 || prazo > 60 || prazo % 1 !== 0) {
        console.log("Erro: o prazo deve ser um inteiro de 1 a 60. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    aporte = Number(await input({ message: "Digite o aporte mensal: " }));

    if (aporte < 0) {
        console.log("Erro: o aporte não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

let saldo = capital;
let totalAportado = 0;

console.log("\n===== SALDO AO FIM DE CADA MÊS =====");
for (let mes = 1; mes <= prazo; mes++) {
    saldo += saldo * (taxa / 100);
    saldo += aporte;
    totalAportado += aporte;
    console.log(`Mês ${mes}: R$ ${saldo.toFixed(2)}`);
}

const rendimento = saldo - capital - totalAportado;

console.log("\n===== RESUMO =====");
console.log(`Saldo final: R$ ${saldo.toFixed(2)}`);
console.log(`Total aportado: R$ ${totalAportado.toFixed(2)}`);
console.log(`Rendimento além do capital e dos aportes: R$ ${rendimento.toFixed(2)}`);