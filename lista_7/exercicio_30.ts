import { input } from "@inquirer/prompts";

let quantidade = 0;
let fases = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de jogadores: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    fases = Number(await input({ message: "Digite a quantidade de fases: " }));

    if (isNaN(fases) || fases < 1 || fases % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const jogadores: (string | number)[][] = [];

for (let j = 0; j < quantidade; j++) {
    let nome = "";

    while (true) {
        nome = (await input({ message: `Digite o nome do jogador ${j + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    let total = 0;

    for (let f = 1; f <= fases; f++) {
        let pontos = Number(await input({ message: `${nome} - pontuação da fase ${f}: ` }));

        while (isNaN(pontos) || pontos < 0) {
            console.log("Erro: a pontuação não pode ser negativa. Tente novamente.");
            pontos = Number(await input({ message: `${nome} - pontuação da fase ${f}: ` }));
        }

        total += pontos;
    }

    jogadores.push([nome, total, total / fases, "", 0]);
}

for (let i = 0; i < jogadores.length - 1; i++) {
    for (let j = 0; j < jogadores.length - 1 - i; j++) {
        if (Number(jogadores[j][1]) < Number(jogadores[j + 1][1])) {
            const temp = jogadores[j];
            jogadores[j] = jogadores[j + 1];
            jogadores[j + 1] = temp;
        }
    }
}

let maiorNome = 4;
let somaTotais = 0;

for (let i = 0; i < jogadores.length; i++) {
    let barra = "";
    let blocos = 10;

    while (blocos <= Number(jogadores[i][1])) {
        barra += "▓";
        blocos += 10;
    }

    jogadores[i][3] = barra;
    jogadores[i][4] = i + 1;
    somaTotais += Number(jogadores[i][1]);

    if (String(jogadores[i][0]).length > maiorNome) {
        maiorNome = String(jogadores[i][0]).length;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔═════╦${bordaNome}╦════════════╦════════════╗`);
console.log(`║ ${"Pos".padEnd(3)} ║ ${"Nome".padEnd(maiorNome)} ║ ${"Total".padEnd(10)} ║ ${"Média".padEnd(10)} ║ Barra (▓ = 10 pontos)`);
console.log(`╠═════╬${bordaNome}╬════════════╬════════════╣`);

for (let i = 0; i < jogadores.length; i++) {
    console.log(`║ ${String(jogadores[i][4]).padEnd(3)} ║ ${String(jogadores[i][0]).padEnd(maiorNome)} ║ ${Number(jogadores[i][1]).toFixed(1).padEnd(10)} ║ ${Number(jogadores[i][2]).toFixed(1).padEnd(10)} ║ ${jogadores[i][3]}`);
}

console.log(`╚═════╩${bordaNome}╩════════════╩════════════╝`);

const vencedores: string[] = [];

for (let i = 0; i < jogadores.length; i++) {
    if (Number(jogadores[i][1]) === Number(jogadores[0][1])) {
        vencedores.push(String(jogadores[i][0]));
    }
}

console.log("\n===== RESUMO =====");
console.log(`Maior total: ${Number(jogadores[0][1]).toFixed(1)} pontos`);
console.log(`Vencedor(es): ${vencedores.join(", ")}`);
console.log(`Média dos totais: ${(somaTotais / jogadores.length).toFixed(1)} pontos`);