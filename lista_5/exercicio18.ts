import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de notas da turma: " }));

    if (quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

let soma = 0;
let validas = 0;
let ignoradas = 0;

console.log("\n===== PRIMEIRA PASSAGEM =====");
for (let i = 1; i <= quantidade; i++) {
    const nota = Number(await input({ message: `Digite a nota ${i}: ` }));

    if (nota < 0 || nota > 10) {
        ignoradas++;
        console.log("Aviso: nota fora do intervalo de 0 a 10 ignorada.");
        continue;
    }

    validas++;
    soma += nota;
}

if (validas === 0) {
    console.log("\n===== RESUMO =====");
    console.log(`Notas ignoradas: ${ignoradas}`);
    console.log("Nenhuma nota válida: média e comparação não se aplicam.");
} else {
    const media = soma / validas;
    let abaixo = 0;

    console.log("\n===== SEGUNDA PASSAGEM =====");
    console.log(`Digite novamente as ${validas} notas válidas.`);

    for (let i = 1; i <= validas; i++) {
        let nota = 0;

        while (true) {
            nota = Number(await input({ message: `Digite a nota válida ${i}: ` }));

            if (nota < 0 || nota > 10) {
                console.log("Erro: a nota deve estar entre 0 e 10. Tente novamente.");
                continue;
            }
            break;
        }

        if (nota < media) {
            abaixo++;
        }
    }

    console.log("\n===== RESUMO =====");
    console.log(`Notas válidas: ${validas}`);
    console.log(`Notas ignoradas: ${ignoradas}`);
    console.log(`Média da turma: ${media.toFixed(2)}`);
    console.log(`Notas abaixo da média: ${abaixo}`);
}