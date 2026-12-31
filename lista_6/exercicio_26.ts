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

const nomes: string[] = [];
const valores: number[] = [];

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

    nomes.push(nome);
    valores.push(valor);
}

for (let i = 0; i < nomes.length - 1; i++) {
    for (let j = 0; j < nomes.length - 1 - i; j++) {
        if (valores[j] < valores[j + 1]) {
            const tempValor = valores[j];
            valores[j] = valores[j + 1];
            valores[j + 1] = tempValor;

            const tempNome = nomes[j];
            nomes[j] = nomes[j + 1];
            nomes[j + 1] = tempNome;
        }
    }
}

let total = 0;
let maiorNome = 4;

for (let i = 0; i < nomes.length; i++) {
    total += valores[i];

    if (nomes[i].length > maiorNome) {
        maiorNome = nomes[i].length;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔${bordaNome}╦══════════════╦════════════╗`);
console.log(`║ ${"Nome".padEnd(maiorNome)} ║ ${"Valor".padEnd(12)} ║ ${"% do total".padEnd(10)} ║`);
console.log(`╠${bordaNome}╬══════════════╬════════════╣`);

for (let i = 0; i < nomes.length; i++) {
    let percentual = "-";

    if (total > 0) {
        percentual = ((valores[i] / total) * 100).toFixed(1) + "%";
    }

    console.log(`║ ${nomes[i].padEnd(maiorNome)} ║ ${("R$ " + valores[i].toFixed(2)).padEnd(12)} ║ ${percentual.padEnd(10)} ║`);
}

console.log(`╚${bordaNome}╩══════════════╩════════════╝`);

console.log("\n===== GRÁFICO (# = R$ 10,00) =====");
for (let i = 0; i < nomes.length; i++) {
    let barra = "";
    let simbolos = 0;

    while (simbolos * 10 < valores[i]) {
        barra += "#";
        simbolos++;
    }

    console.log(`${nomes[i].padEnd(maiorNome)} | ${barra}`);
}

console.log("\n===== RESUMO =====");
console.log(`Total das despesas: R$ ${total.toFixed(2)}`);

if (total === 0) {
    console.log("O total é zero: os percentuais não podem ser calculados.");
}