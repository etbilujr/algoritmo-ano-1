import { input } from "@inquirer/prompts";

let jogadores = 0;
let fases = 0;
let limiteMedio = 0;
let limiteAlto = 0;
let faixa = 0;

while (true) {
    jogadores = Number(await input({ message: "Digite a quantidade de jogadores: " }));

    if (jogadores < 1 || jogadores % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    fases = Number(await input({ message: "Digite a quantidade de fases: " }));

    if (fases < 1 || fases % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    limiteMedio = Number(await input({ message: "Digite a média mínima para a classe MÉDIO: " }));

    if (limiteMedio < 0) {
        console.log("Erro: o limite não pode ser negativo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    limiteAlto = Number(await input({ message: "Digite a média mínima para a classe ALTO: " }));

    if (limiteAlto <= limiteMedio) {
        console.log(`Erro: o limite deve ser maior que ${limiteMedio}. Tente novamente.`);
        continue;
    }
    break;
}

while (true) {
    faixa = Number(await input({ message: "Digite quantos pontos cada caractere da barra representa: " }));

    if (faixa <= 0) {
        console.log("Erro: a faixa deve ser maior que zero. Tente novamente.");
        continue;
    }
    break;
}

let tabela = "";
let somaTotais = 0;
let maiorTotal = 0;
let melhorJogador = "";

for (let j = 1; j <= jogadores; j++) {
    const nome = await input({ message: `Digite o nome do jogador ${j}: ` });
    let total = 0;

    for (let f = 1; f <= fases; f++) {
        let pontos = Number(await input({ message: `${nome} - pontuação da fase ${f}: ` }));

        while (isNaN(pontos) || pontos < 0) {
            console.log("Erro: a pontuação não pode ser negativa. Tente novamente.");
            pontos = Number(await input({ message: `${nome} - pontuação da fase ${f}: ` }));
        }

        total += pontos;
    }

    const media = total / fases;
    let classe = "";
    let simbolo = "";

    if (media >= limiteAlto) {
        classe = "ALTO";
        simbolo = "▓";
    } else if (media >= limiteMedio) {
        classe = "MÉDIO";
        simbolo = "▒";
    } else {
        classe = "BAIXO";
        simbolo = "░";
    }

    let barra = "";
    let blocos = 0;

    while (blocos * faixa < total) {
        barra += simbolo;
        blocos++;
    }

    somaTotais += total;

    if (j === 1 || total > maiorTotal) {
        maiorTotal = total;
        melhorJogador = nome;
    }

    tabela += `║ ${nome.substring(0, 14).padEnd(14)} ║ ${total.toFixed(1).padEnd(10)} ║ ${media.toFixed(1).padEnd(10)} ║ ${classe.padEnd(7)} ║ ${barra}\n`;
}

console.log("\n╔════════════════╦════════════╦════════════╦═════════╗");
console.log(`║ ${"Jogador".padEnd(14)} ║ ${"Total".padEnd(10)} ║ ${"Média/fase".padEnd(10)} ║ ${"Classe".padEnd(7)} ║ Barra`);
console.log("╠════════════════╬════════════╬════════════╬═════════╣");
console.log(tabela + "╚════════════════╩════════════╩════════════╩═════════╝");

console.log("\n===== RESUMO =====");
console.log(`Maior resultado: ${melhorJogador} com ${maiorTotal.toFixed(1)} pontos`);
console.log(`Média geral dos jogadores: ${(somaTotais / jogadores).toFixed(1)} pontos`);