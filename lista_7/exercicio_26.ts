import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de despesas: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const despesas: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = (await input({ message: `Digite o nome da despesa ${i + 1}: ` })).trim();

    while (nome === "") {
        console.log("Erro: o nome não pode ser vazio. Tente novamente.");
        nome = (await input({ message: `Digite o nome da despesa ${i + 1}: ` })).trim();
    }

    let valor = Number(await input({ message: `Digite o valor de "${nome}": ` }));

    while (isNaN(valor) || valor < 0) {
        console.log("Erro: o valor não pode ser negativo. Tente novamente.");
        valor = Number(await input({ message: `Digite o valor de "${nome}": ` }));
    }

    despesas.push([nome, valor, 0]);
}

for (let i = 0; i < despesas.length - 1; i++) {
    for (let j = 0; j < despesas.length - 1 - i; j++) {
        if (Number(despesas[j][1]) < Number(despesas[j + 1][1])) {
            const temp = despesas[j];
            despesas[j] = despesas[j + 1];
            despesas[j + 1] = temp;
        }
    }
}

let total = 0;
let maiorNome = 4;

for (let i = 0; i < despesas.length; i++) {
    total += Number(despesas[i][1]);

    if (String(despesas[i][0]).length > maiorNome) {
        maiorNome = String(despesas[i][0]).length;
    }
}

if (total > 0) {
    for (let i = 0; i < despesas.length; i++) {
        despesas[i][2] = (Number(despesas[i][1]) / total) * 100;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔${bordaNome}╦══════════════╦════════════╗`);
console.log(`║ ${"Nome".padEnd(maiorNome)} ║ ${"Valor".padEnd(12)} ║ ${"% do total".padEnd(10)} ║`);
console.log(`╠${bordaNome}╬══════════════╬════════════╣`);

for (let i = 0; i < despesas.length; i++) {
    let percentual = "-";

    if (total > 0) {
        percentual = Number(despesas[i][2]).toFixed(1) + "%";
    }

    console.log(`║ ${String(despesas[i][0]).padEnd(maiorNome)} ║ ${("R$ " + Number(despesas[i][1]).toFixed(2)).padEnd(12)} ║ ${percentual.padEnd(10)} ║`);
}

console.log(`╚${bordaNome}╩══════════════╩════════════╝`);

console.log("\n===== GRÁFICO (# = R$ 10,00) =====");
for (let i = 0; i < despesas.length; i++) {
    let barra = "";
    let simbolos = 0;

    while (simbolos * 10 < Number(despesas[i][1])) {
        barra += "#";
        simbolos++;
    }

    console.log(`${String(despesas[i][0]).padEnd(maiorNome)} | ${barra}`);
}

console.log("\n===== RESUMO =====");
console.log(`Total das despesas: R$ ${total.toFixed(2)}`);

if (total === 0) {
    console.log("O total é zero: os percentuais não podem ser calculados.");
}