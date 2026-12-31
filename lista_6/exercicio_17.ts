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

const nomes: string[] = [];
const pontos: number[] = [];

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

    nomes.push(nome);
    pontos.push(pontuacao);
}

for (let i = 0; i < nomes.length - 1; i++) {
    for (let j = 0; j < nomes.length - 1 - i; j++) {
        if (pontos[j] < pontos[j + 1]) {
            const tempPontos = pontos[j];
            pontos[j] = pontos[j + 1];
            pontos[j + 1] = tempPontos;

            const tempNome = nomes[j];
            nomes[j] = nomes[j + 1];
            nomes[j + 1] = tempNome;
        }
    }
}

let maiorNome = 4;

for (let i = 0; i < nomes.length; i++) {
    if (nomes[i].length > maiorNome) {
        maiorNome = nomes[i].length;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔═════╦${bordaNome}╦════════════╗`);
console.log(`║ ${"Pos".padEnd(3)} ║ ${"Nome".padEnd(maiorNome)} ║ ${"Pontos".padEnd(10)} ║`);
console.log(`╠═════╬${bordaNome}╬════════════╣`);

for (let i = 0; i < nomes.length; i++) {
    console.log(`║ ${String(i + 1).padEnd(3)} ║ ${nomes[i].padEnd(maiorNome)} ║ ${pontos[i].toFixed(2).padEnd(10)} ║`);
}

console.log(`╚═════╩${bordaNome}╩════════════╝`);

const vencedores: string[] = [];

for (let i = 0; i < nomes.length; i++) {
    if (pontos[i] === pontos[0]) {
        vencedores.push(nomes[i]);
    }
}

console.log("\n===== RESUMO =====");
console.log(`Maior pontuação: ${pontos[0].toFixed(2)}`);
console.log(`Jogador(es) com a maior pontuação: ${vencedores.join(", ")}`);