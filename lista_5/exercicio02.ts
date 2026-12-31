import { input } from "@inquirer/prompts";

let divida = 0;
let taxa = 0;
let pagamento = 0;

while (true) {
    divida = Number(await input({ message: "Digite o valor da dívida: " }));

    if (divida < 0) {
        console.log("Erro: a dívida não pode ser negativa. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    taxa = Number(await input({ message: "Digite a taxa de juros mensal (%): " }));

    if (taxa < 0) {
        console.log("Erro: a taxa não pode ser negativa. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    pagamento = Number(await input({ message: "Digite o valor pago por mês: " }));

    const jurosPrimeiroMes = divida * (taxa / 100);

    if (pagamento <= jurosPrimeiroMes) {
        console.log(`Erro: o pagamento deve ser maior que os juros do primeiro mês (R$ ${jurosPrimeiroMes.toFixed(2)}). Tente novamente.`);
        continue;
    }
    break;
}

let saldo = divida;
let totalPago = 0;
let meses = 0;

while (true) {
    if (saldo <= 0) {
        break;
    }

    saldo += saldo * (taxa / 100);

    let valorPago = pagamento;
    if (valorPago > saldo) {
        valorPago = saldo;
    }

    saldo -= valorPago;
    totalPago += valorPago;
    meses++;
}

if (meses > 0) {
    console.log("===== RESUMO =====");
    console.log(`Meses necessários: ${meses}`);
    console.log(`Total pago: R$ ${totalPago.toFixed(2)}`);
    console.log(`Total de juros: R$ ${(totalPago - divida).toFixed(2)}`);
} else {
    console.log("Dívida igual a zero — nenhum pagamento foi necessário.");
}