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

const habitos: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nome = (await input({ message: `Digite o nome do hábito ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        habitos.push([nome, 0, 0, ""]);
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

for (let h = 0; h < habitos.length; h++) {
    const estados: boolean[] = [];

    for (let d = 1; d <= dias; d++) {
        let resposta = "";

        do {
            resposta = await input({ message: `${habitos[h][0]} - dia ${d} cumprido? (true/false): ` });

            if (resposta !== "true" && resposta !== "false") {
                console.log("Erro: digite apenas true ou false. Tente novamente.");
            }
        } while (resposta !== "true" && resposta !== "false");

        estados.push(resposta === "true");
    }

    let cumpridos = 0;
    let barra = "";

    for (let d = 0; d < estados.length; d++) {
        if (estados[d]) {
            cumpridos++;
            barra += "✩";
        }
    }

    habitos[h][1] = cumpridos;
    habitos[h][2] = (cumpridos / dias) * 100;
    habitos[h][3] = barra;
}

let maiorNome = 6;
let melhor = Number(habitos[0][2]);

for (let h = 0; h < habitos.length; h++) {
    if (String(habitos[h][0]).length > maiorNome) {
        maiorNome = String(habitos[h][0]).length;
    }

    if (Number(habitos[h][2]) > melhor) {
        melhor = Number(habitos[h][2]);
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔${bordaNome}╦═════════╦════════════╗`);
console.log(`║ ${"Hábito".padEnd(maiorNome)} ║ ${"Total".padEnd(7)} ║ ${"Conclusão".padEnd(10)} ║ Barra (✩ = 1 dia)`);
console.log(`╠${bordaNome}╬═════════╬════════════╣`);

const melhores: string[] = [];
let totalCumpridos = 0;

for (let h = 0; h < habitos.length; h++) {
    let marca = "";

    if (Number(habitos[h][2]) === melhor) {
        melhores.push(String(habitos[h][0]));
        marca = "  <- melhor adesão";
    }

    totalCumpridos += Number(habitos[h][1]);

    console.log(`║ ${String(habitos[h][0]).padEnd(maiorNome)} ║ ${String(habitos[h][1]).padEnd(7)} ║ ${(Number(habitos[h][2]).toFixed(1) + "%").padEnd(10)} ║ ${habitos[h][3]}${marca}`);
}

console.log(`╚${bordaNome}╩═════════╩════════════╝`);

console.log("\n===== RESUMO =====");
console.log(`Melhor percentual de conclusão: ${melhor.toFixed(1)}%`);
console.log(`Hábito(s) com melhor adesão: ${melhores.join(", ")}`);
console.log(`Percentual geral de conclusão: ${((totalCumpridos / (habitos.length * dias)) * 100).toFixed(1)}%`);