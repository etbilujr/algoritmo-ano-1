import { input } from "@inquirer/prompts";

let inicio = 0;
let fim = 0;

while (true) {
    inicio = Number(await input({ message: "Digite o limite inicial (1 a 20): " }));

    if (inicio < 1 || inicio > 20 || inicio % 1 !== 0) {
        console.log("Erro: o limite inicial deve ser um inteiro de 1 a 20. Tente novamente.");
        continue;
    }
    break;
}

while (true) {
    fim = Number(await input({ message: "Digite o limite final (1 a 20): " }));

    if (fim < 1 || fim > 20 || fim % 1 !== 0) {
        console.log("Erro: o limite final deve ser um inteiro de 1 a 20. Tente novamente.");
        continue;
    }

    if (inicio > fim) {
        console.log(`Erro: o limite final não pode ser menor que o inicial (${inicio}). Tente novamente.`);
        continue;
    }
    break;
}

let topo = "╔═════╦";
let meio = "╠═════╬";
let base = "╚═════╩";
let cabecalho = "║ ×   ║";

for (let n = inicio; n <= fim; n++) {
    cabecalho += ` ${String(n).padEnd(4)}║`;

    if (n < fim) {
        topo += "═════╦";
        meio += "═════╬";
        base += "═════╩";
    } else {
        topo += "═════╗";
        meio += "═════╣";
        base += "═════╝";
    }
}

console.log(`\nTabuada de ${inicio} a ${fim} (linhas: multiplicadores de 1 a 10)`);
console.log(topo);
console.log(cabecalho);
console.log(meio);

for (let m = 1; m <= 10; m++) {
    let linha = `║ ${String(m).padEnd(3)} ║`;

    for (let n = inicio; n <= fim; n++) {
        linha += ` ${String(n * m).padEnd(4)}║`;
    }

    console.log(linha);
}

console.log(base);