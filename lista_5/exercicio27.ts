import { input } from "@inquirer/prompts";

let estudantes = 0;
let avaliacoes = 0;

while (true) {
    estudantes = Number(await input({ message: "Digite a quantidade de estudantes: " }));

    if (estudantes < 1 || estudantes % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    avaliacoes = Number(await input({ message: "Digite a quantidade de avaliações por estudante: " }));

    if (avaliacoes < 1 || avaliacoes % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let tabela = "";
let aprovados = 0;
let recuperacao = 0;
let reprovados = 0;

for (let e = 1; e <= estudantes; e++) {
    const nome = await input({ message: `Digite o nome do estudante ${e}: ` });
    let soma = 0;

    for (let a = 1; a <= avaliacoes; a++) {
        let nota = Number(await input({ message: `Digite a nota ${a} de ${nome}: ` }));

        while (nota < 0 || nota > 10) {
            console.log("Erro: a nota deve estar entre 0 e 10. Tente novamente.");
            nota = Number(await input({ message: `Digite a nota ${a} de ${nome}: ` }));
        }

        soma += nota;
    }

    const media = soma / avaliacoes;
    let situacao = "";

    if (media >= 7) {
        situacao = "Aprovado";
        aprovados++;
    } else if (media >= 4) {
        situacao = "Recuperação";
        recuperacao++;
    } else {
        situacao = "Reprovado";
        reprovados++;
    }

    tabela += `║ ${nome.substring(0, 20).padEnd(20)} ║ ${media.toFixed(2).padEnd(7)} ║ ${situacao.padEnd(11)} ║\n`;
}

console.log("\n╔══════════════════════╦═════════╦═════════════╗");
console.log(`║ ${"Nome".padEnd(20)} ║ ${"Média".padEnd(7)} ║ ${"Situação".padEnd(11)} ║`);
console.log("╠══════════════════════╬═════════╬═════════════╣");
console.log(tabela + "╚══════════════════════╩═════════╩═════════════╝");

console.log("\n===== RESUMO =====");
console.log(`Aprovados: ${aprovados}`);
console.log(`Em recuperação: ${recuperacao}`);
console.log(`Reprovados: ${reprovados}`);