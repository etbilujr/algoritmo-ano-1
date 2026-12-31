import { input } from "@inquirer/prompts";

let limite = 0;

while (true) {
    limite = Number(await input({ message: "Digite o limite de alerta (R$): " }));

    if (limite < 0) {
        console.log("Erro: o limite não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

let total = 0;
let maiorGasto = 0;
let diaMaior = 0;
let tabela = "";

for (let dia = 1; dia <= 7; dia++) {
    let gasto = 0;

    while (true) {
        gasto = Number(await input({ message: `Digite o gasto do dia ${dia}: ` }));

        if (gasto < 0) {
            console.log("Erro: o gasto não pode ser negativo. Tente novamente.");
            continue;
        }
        break;
    }

    total += gasto;

    if (dia === 1 || gasto > maiorGasto) {
        maiorGasto = gasto;
        diaMaior = dia;
    }

    let situacao = "OK";

    if (gasto > limite) {
        situacao = "ACIMA DO LIMITE";
    }

    let barra = "";
    let simbolos = 0;

    while (simbolos * 10 < gasto) {
        barra += "#";
        simbolos++;
    }

    tabela += `║ ${("Dia " + dia).padEnd(5)} ║ ${("R$ " + gasto.toFixed(2)).padEnd(12)} ║ ${situacao.padEnd(15)} ║ ${barra}\n`;
}

console.log("\n╔═══════╦══════════════╦═════════════════╗");
console.log(`║ ${"Dia".padEnd(5)} ║ ${"Gasto".padEnd(12)} ║ ${"Situação".padEnd(15)} ║ Gráfico (# = R$ 10,00)`);
console.log("╠═══════╬══════════════╬═════════════════╣");
console.log(tabela + "╚═══════╩══════════════╩═════════════════╝");

console.log("\n===== RESUMO =====");
console.log(`Total gasto: R$ ${total.toFixed(2)}`);
console.log(`Média diária: R$ ${(total / 7).toFixed(2)}`);
console.log(`Dia de maior gasto: ${diaMaior} (R$ ${maiorGasto.toFixed(2)})`);