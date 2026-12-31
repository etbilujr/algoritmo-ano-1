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

const nomes: string[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nome = (await input({ message: `Digite o nome do jogador ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        nomes.push(nome);
        break;
    }
}

while (true) {
    fases = Number(await input({ message: "Digite a quantidade de fases: " }));

    if (isNaN(fases) || fases < 1 || fases % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const totais: number[] = [];
const medias: number[] = [];

for (let j = 0; j < nomes.length; j++) {
    const pontuacoes: number[] = [];

    for (let f = 1; f <= fases; f++) {
        let pontos = Number(await input({ message: `${nomes[j]} - pontuação da fase ${f}: ` }));

        while (isNaN(pontos) || pontos < 0) {
            console.log("Erro: a pontuação não pode ser negativa. Tente novamente.");
            pontos = Number(await input({ message: `${nomes[j]} - pontuação da fase ${f}: ` }));
        }

        pontuacoes.push(pontos);
    }

    let total = 0;

    for (let f = 0; f < pontuacoes.length; f++) {
        total += pontuacoes[f];
    }

    totais.push(total);
    medias.push(total / fases);
}

for (let i = 0; i < nomes.length - 1; i++) {
    for (let j = 0; j < nomes.length - 1 - i; j++) {
        if (totais[j] < totais[j + 1]) {
            const tempNome = nomes[j];
            nomes[j] = nomes[j + 1];
            nomes[j + 1] = tempNome;

            const tempTotal = totais[j];
            totais[j] = totais[j + 1];
            totais[j + 1] = tempTotal;

            const tempMedia = medias[j];
            medias[j] = medias[j + 1];
            medias[j + 1] = tempMedia;
        }
    }
}

let maiorNome = 4;
let somaTotais = 0;

for (let i = 0; i < nomes.length; i++) {
    somaTotais += totais[i];

    if (nomes[i].length > maiorNome) {
        maiorNome = nomes[i].length;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔═════╦${bordaNome}╦════════════╦════════════╗`);
console.log(`║ ${"Pos".padEnd(3)} ║ ${"Nome".padEnd(maiorNome)} ║ ${"Total".padEnd(10)} ║ ${"Média".padEnd(10)} ║ Barra (▓ = 10 pontos)`);
console.log(`╠═════╬${bordaNome}╬════════════╬════════════╣`);

for (let i = 0; i < nomes.length; i++) {
    let barra = "";
    let blocos = 10;

    while (blocos <= totais[i]) {
        barra += "▓";
        blocos += 10;
    }

    console.log(`║ ${String(i + 1).padEnd(3)} ║ ${nomes[i].padEnd(maiorNome)} ║ ${totais[i].toFixed(1).padEnd(10)} ║ ${medias[i].toFixed(1).padEnd(10)} ║ ${barra}`);
}

console.log(`╚═════╩${bordaNome}╩════════════╩════════════╝`);

const vencedores: string[] = [];

for (let i = 0; i < nomes.length; i++) {
    if (totais[i] === totais[0]) {
        vencedores.push(nomes[i]);
    }
}

console.log("\n===== RESUMO =====");
console.log(`Maior total: ${totais[0].toFixed(1)} pontos`);
console.log(`Vencedor(es): ${vencedores.join(", ")}`);
console.log(`Média dos totais: ${(somaTotais / nomes.length).toFixed(1)} pontos`);