import { input } from "@inquirer/prompts";

let habitos = 0;
let dias = 0;

while (true) {
    habitos = Number(await input({ message: "Digite a quantidade de hábitos: " }));

    if (habitos < 1 || habitos % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    dias = Number(await input({ message: "Digite a quantidade de dias monitorados: " }));

    if (dias < 1 || dias % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let tabela = "";
let barras = "";
let totalCumpridos = 0;
let melhorPercentual = 0;
let melhorHabito = "";

for (let h = 1; h <= habitos; h++) {
    const nome = await input({ message: `Digite o nome do hábito ${h}: ` });
    let cumpridos = 0;
    let barra = "";

    for (let d = 1; d <= dias; d++) {
        let resposta = (await input({ message: `${nome} - dia ${d} cumprido? (true/false): ` })).toUpperCase();

        while (resposta !== "TRUE" && resposta !== "FALSE") {
            console.log("Erro: digite true ou false. Tente novamente.");
            resposta = (await input({ message: `${nome} - dia ${d} cumprido? (true/false): ` })).toUpperCase();
        }

        if (resposta === "TRUE") {
            cumpridos++;
            barra += "✩";
        }
    }

    const percentual = (cumpridos / dias) * 100;
    totalCumpridos += cumpridos;

    if (h === 1 || percentual > melhorPercentual) {
        melhorPercentual = percentual;
        melhorHabito = nome;
    }

    tabela += `║ ${nome.substring(0, 20).padEnd(20)} ║ ${String(cumpridos).padEnd(7)} ║ ${(percentual.toFixed(1) + "%").padEnd(10)} ║\n`;
    barras += `${nome.substring(0, 20).padEnd(20)} ${barra}\n`;
}

console.log("\n╔══════════════════════╦═════════╦════════════╗");
console.log(`║ ${"Hábito".padEnd(20)} ║ ${"Dias".padEnd(7)} ║ ${"Conclusão".padEnd(10)} ║`);
console.log("╠══════════════════════╬═════════╬════════════╣");
console.log(tabela + "╚══════════════════════╩═════════╩════════════╝");

console.log("\n===== BARRAS (✩ = dia cumprido) =====");
console.log(barras);

console.log("===== RESUMO =====");
console.log(`Melhor adesão: ${melhorHabito} (${melhorPercentual.toFixed(1)}%)`);
console.log(`Percentual geral de conclusão: ${((totalCumpridos / (habitos * dias)) * 100).toFixed(1)}%`);