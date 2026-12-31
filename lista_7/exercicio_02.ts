import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de notas da turma: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const notas: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nota = Number(await input({ message: `Digite a nota ${i + 1}: ` }));

        if (isNaN(nota) || nota < 0 || nota > 10) {
            console.log("Erro: a nota deve estar entre 0 e 10. Tente novamente.");
            continue;
        }
        notas.push([nota, i]);
        break;
    }
}

let soma = 0;
let maioresOuIguais7 = 0;

for (let i = 0; i < notas.length; i++) {
    soma += notas[i][0];

    if (notas[i][0] >= 7) {
        maioresOuIguais7++;
    }
}

const media = soma / notas.length;
const abaixo: number[] = [];

for (let i = 0; i < notas.length; i++) {
    if (notas[i][0] < media) {
        abaixo.push(notas[i][0]);
    }
}

console.log("\n===== RESUMO =====");
console.log(`Média da turma: ${media.toFixed(2)}`);

if (abaixo.length > 0) {
    console.log(`Notas abaixo da média: ${abaixo.join(", ")}`);
} else {
    console.log("Nenhuma nota ficou abaixo da média.");
}

console.log(`Notas maiores ou iguais a 7: ${maioresOuIguais7}`);