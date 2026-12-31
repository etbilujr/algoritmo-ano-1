import { input } from "@inquirer/prompts";

let quantidade1 = 0;
let quantidade2 = 0;

while (true) {
    quantidade1 = Number(await input({ message: "Digite a quantidade de códigos da primeira lista: " }));

    if (isNaN(quantidade1) || quantidade1 < 1 || quantidade1 % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const lista1: string[] = [];

for (let i = 0; i < quantidade1; i++) {
    while (true) {
        const codigo = (await input({ message: `Primeira lista - código ${i + 1}: ` })).trim();

        if (codigo === "") {
            console.log("Erro: o código não pode ser vazio. Tente novamente.");
            continue;
        }
        lista1.push(codigo);
        break;
    }
}

while (true) {
    quantidade2 = Number(await input({ message: "Digite a quantidade de códigos da segunda lista: " }));

    if (isNaN(quantidade2) || quantidade2 < 1 || quantidade2 % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const lista2: string[] = [];

for (let i = 0; i < quantidade2; i++) {
    while (true) {
        const codigo = (await input({ message: `Segunda lista - código ${i + 1}: ` })).trim();

        if (codigo === "") {
            console.log("Erro: o código não pode ser vazio. Tente novamente.");
            continue;
        }
        lista2.push(codigo);
        break;
    }
}

const comuns: string[] = [];

for (let i = 0; i < lista1.length; i++) {
    let naSegunda = false;

    for (let j = 0; j < lista2.length; j++) {
        if (lista2[j].toLowerCase() === lista1[i].toLowerCase()) {
            naSegunda = true;
        }
    }

    let jaIncluido = false;

    for (let k = 0; k < comuns.length; k++) {
        if (comuns[k].toLowerCase() === lista1[i].toLowerCase()) {
            jaIncluido = true;
        }
    }

    if (naSegunda && !jaIncluido) {
        comuns.push(lista1[i]);
    }
}

console.log("\n===== CÓDIGOS PRESENTES NAS DUAS LISTAS =====");

if (comuns.length > 0) {
    console.log(comuns.join(", "));
} else {
    console.log("Nenhum código aparece nas duas listas.");
}