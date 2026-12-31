import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de jogadores: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const jogadores: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = "";
    let pontuacao = 0;

    while (true) {
        nome = (await input({ message: `Digite o nome do jogador ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        pontuacao = Number(await input({ message: `Digite a pontuação de ${nome}: ` }));

        if (isNaN(pontuacao) || pontuacao < 0) {
            console.log("Erro: a pontuação não pode ser negativa. Tente novamente.");
            continue;
        }
        break;
    }

    jogadores.push([nome, pontuacao, i]);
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

for (let i = 0; i < jogadores.length; i++) {
    if (String(jogadores[i][0]).length > maiorNome) {
        maiorNome = String(jogadores[i][0]).length;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔═════╦${bordaNome}╦════════════╗`);
console.log(`║ ${"Pos".padEnd(3)} ║ ${"Nome".padEnd(maiorNome)} ║ ${"Pontos".padEnd(10)} ║`);
console.log(`╠═════╬${bordaNome}╬════════════╣`);

for (let i = 0; i < jogadores.length; i++) {
    console.log(`║ ${String(i + 1).padEnd(3)} ║ ${String(jogadores[i][0]).padEnd(maiorNome)} ║ ${Number(jogadores[i][1]).toFixed(2).padEnd(10)} ║`);
}

console.log(`╚═════╩${bordaNome}╩════════════╝`);

const vencedores: string[] = [];

for (let i = 0; i < jogadores.length; i++) {
    if (Number(jogadores[i][1]) === Number(jogadores[0][1])) {
        vencedores.push(String(jogadores[i][0]));
    }
}

console.log("\n===== RESUMO =====");
console.log(`Maior pontuação: ${Number(jogadores[0][1]).toFixed(2)}`);
console.log(`Jogador(es) com a maior pontuação: ${vencedores.join(", ")}`);