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

const estudantes: (string | number)[][] = [];
let aprovados = 0;
let naoAprovados = 0;

for (let i = 0; i < quantidade; i++) {
    let nome = "";
    let media = 0;
    let frequencia = 0;

    do {
        nome = (await input({ message: `Digite o nome do estudante ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
        }
    } while (nome === "");

    do {
        media = Number(await input({ message: `Digite a média de ${nome} (0 a 10): ` }));

        if (isNaN(media) || media < 0 || media > 10) {
            console.log("Erro: a média deve estar entre 0 e 10. Tente novamente.");
        }
    } while (isNaN(media) || media < 0 || media > 10);

    do {
        frequencia = Number(await input({ message: `Digite a frequência de ${nome} (0 a 100): ` }));

        if (isNaN(frequencia) || frequencia < 0 || frequencia > 100) {
            console.log("Erro: a frequência deve estar entre 0 e 100. Tente novamente.");
        }
    } while (isNaN(frequencia) || frequencia < 0 || frequencia > 100);

    let situacao = "";

    if (media >= 7 && frequencia >= 75) {
        situacao = "Aprovado";
        aprovados++;
    } else {
        situacao = "Não aprovado";
        naoAprovados++;
    }

    estudantes.push([nome, media, frequencia, situacao]);
}

let maiorNome = 4;

for (let i = 0; i < estudantes.length; i++) {
    if (String(estudantes[i][0]).length > maiorNome) {
        maiorNome = String(estudantes[i][0]).length;
    }
}

let bordaNome = "";

for (let i = 0; i < maiorNome + 2; i++) {
    bordaNome += "═";
}

console.log(`\n╔${bordaNome}╦═════════╦════════════╦══════════════╗`);
console.log(`║ ${"Nome".padEnd(maiorNome)} ║ ${"Média".padEnd(7)} ║ ${"Frequência".padEnd(10)} ║ ${"Situação".padEnd(12)} ║`);
console.log(`╠${bordaNome}╬═════════╬════════════╬══════════════╣`);

for (let i = 0; i < estudantes.length; i++) {
    console.log(`║ ${String(estudantes[i][0]).padEnd(maiorNome)} ║ ${Number(estudantes[i][1]).toFixed(2).padEnd(7)} ║ ${(Number(estudantes[i][2]).toFixed(1) + "%").padEnd(10)} ║ ${String(estudantes[i][3]).padEnd(12)} ║`);
}

console.log(`╚${bordaNome}╩═════════╩════════════╩══════════════╝`);

let graficoAprovados = "";
let graficoNaoAprovados = "";

for (let i = 0; i < aprovados; i++) {
    graficoAprovados += "✩";
}

for (let i = 0; i < naoAprovados; i++) {
    graficoNaoAprovados += "✩";
}

console.log("\n===== GRÁFICO (✩ = 1 estudante) =====");
console.log(`${"Aprovado".padEnd(12)} | ${graficoAprovados} (${aprovados})`);
console.log(`${"Não aprovado".padEnd(12)} | ${graficoNaoAprovados} (${naoAprovados})`);