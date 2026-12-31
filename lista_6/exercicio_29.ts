import { input } from "@inquirer/prompts";

let quantidade = 0;
let dias = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de hábitos: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const habitos: string[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nome = (await input({ message: `Digite o nome do hábito ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        habitos.push(nome);
        break;
    }
}

while (true) {
    dias = Number(await input({ message: "Digite a quantidade de dias monitorados: " }));

    if (isNaN(dias) || dias < 1 || dias % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const totais: number[] = [];

for (let h = 0; h < habitos.length; h++) {
    const estados: boolean[] = [];

    for (let d = 1; d <= dias; d++) {
        let resposta = "";

        do {
            resposta = await input({ message: `${habitos[h]} - dia ${d} cumprido? (true/false): ` });

            if (resposta !== "true" && resposta !== "false") {
                console.log("Erro: digite apenas true ou false. Tente novamente.");
            }
        } while (resposta !== "true" && resposta !== "false");

        estados.push(resposta === "true");
    }

    let cumpridos = 0;

    for (let d = 0; d < estados.length; d++) {
        if (estados[d]) {
            cumpridos++;
        }
    }

    totais.push(cumpridos);
}

let maiorNome = 6;
let melhor = totais[0];

for (let h = 0; h < habitos.length; h++) {
    if (habitos[h].length > maiorNome) {
        maiorNome = habitos[h].length;
    }

    if (totais[h] > melhor) {
        melhor = totais[h];
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔${bordaNome}╦═════════╦════════════╗`);
console.log(`║ ${"Hábito".padEnd(maiorNome)} ║ ${"Total".padEnd(7)} ║ ${"Conclusão".padEnd(10)} ║ Barra (✩ = 1 dia)`);
console.log(`╠${bordaNome}╬═════════╬════════════╣`);

for (let h = 0; h < habitos.length; h++) {
    let barra = "";

    for (let d = 0; d < totais[h]; d++) {
        barra += "✩";
    }

    const percentual = (totais[h] / dias) * 100;

    console.log(`║ ${habitos[h].padEnd(maiorNome)} ║ ${String(totais[h]).padEnd(7)} ║ ${(percentual.toFixed(1) + "%").padEnd(10)} ║ ${barra}`);
}

console.log(`╚${bordaNome}╩═════════╩════════════╝`);

const melhores: string[] = [];

for (let h = 0; h < habitos.length; h++) {
    if (totais[h] === melhor) {
        melhores.push(habitos[h]);
    }
}

console.log("\n===== RESUMO =====");
console.log(`Melhor percentual de conclusão: ${((melhor / dias) * 100).toFixed(1)}%`);
console.log(`Hábito(s) com melhor adesão: ${melhores.join(", ")}`);