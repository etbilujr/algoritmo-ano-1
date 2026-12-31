import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de estudantes: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const nomes: string[] = [];
const medias: number[] = [];
const frequencias: number[] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = "";
    let media = 0;
    let frequencia = 0;

    while (true) {
        nome = (await input({ message: `Digite o nome do estudante ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        media = Number(await input({ message: `Digite a média de ${nome} (0 a 10): ` }));

        if (isNaN(media) || media < 0 || media > 10) {
            console.log("Erro: a média deve estar entre 0 e 10. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        frequencia = Number(await input({ message: `Digite a frequência de ${nome} (0 a 100): ` }));

        if (isNaN(frequencia) || frequencia < 0 || frequencia > 100) {
            console.log("Erro: a frequência deve estar entre 0 e 100. Tente novamente.");
            continue;
        }
        break;
    }

    nomes.push(nome);
    medias.push(media);
    frequencias.push(frequencia);
}

const aprovados: string[] = [];
let naoAprovados = 0;

console.log("\n===== ESTUDANTES COM PENDÊNCIAS =====");
for (let i = 0; i < nomes.length; i++) {
    if (medias[i] >= 7 && frequencias[i] >= 75) {
        aprovados.push(nomes[i]);
    } else {
        naoAprovados++;

        let pendencias = "";

        if (medias[i] < 7) {
            pendencias = `média abaixo de 7 (${medias[i].toFixed(1)})`;
        }

        if (frequencias[i] < 75) {
            if (pendencias !== "") {
                pendencias += " e ";
            }
            pendencias += `frequência abaixo de 75% (${frequencias[i].toFixed(1)}%)`;
        }

        console.log(`${nomes[i]}: ${pendencias}`);
    }
}

if (naoAprovados === 0) {
    console.log("Todos os estudantes foram aprovados.");
}

console.log("\n===== APROVADOS =====");

if (aprovados.length > 0) {
    console.log(aprovados.join(", "));
} else {
    console.log("Nenhum estudante foi aprovado.");
}