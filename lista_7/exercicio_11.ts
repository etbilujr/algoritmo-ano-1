import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de códigos: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const codigos: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const codigo = (await input({ message: `Digite o código do produto ${i + 1}: ` })).trim();

        if (codigo === "") {
            console.log("Erro: o código não pode ser vazio. Tente novamente.");
            continue;
        }

        let repetido = false;

        for (let j = 0; j < codigos.length; j++) {
            if (String(codigos[j][0]).toLowerCase() === codigo.toLowerCase()) {
                repetido = true;
            }
        }

        if (repetido) {
            console.log("Erro: código repetido. Tente novamente.");
            continue;
        }

        codigos.push([codigo, i]);
        break;
    }
}

let consulta = "";

while (true) {
    consulta = (await input({ message: "Digite o código para consulta: " })).trim();

    if (consulta === "") {
        console.log("Erro: o código não pode ser vazio. Tente novamente.");
        continue;
    }
    break;
}

let posicao = -1;

for (let i = 0; i < codigos.length; i++) {
    if (String(codigos[i][0]).toLowerCase() === consulta.toLowerCase()) {
        posicao = i;
    }
}

console.log("\n===== RESULTADO DA CONSULTA =====");

if (posicao >= 0) {
    console.log(`Código "${codigos[posicao][0]}" encontrado na posição ${codigos[posicao][1]}.`);
} else {
    console.log(`Código "${consulta}" não encontrado.`);
}