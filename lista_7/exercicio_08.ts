import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de clientes: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const clientes: (string | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nome = await input({ message: `Digite o nome do cliente ${i + 1}: ` });

        if (nome.trim() === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        clientes.push([nome, nome.trim().toUpperCase(), i]);
        break;
    }
}

let diferentes = 0;

console.log("\n===== NOMES =====");
for (let i = 0; i < clientes.length; i++) {
    console.log(`[${clientes[i][2]}] "${clientes[i][0]}" -> "${clientes[i][1]}"`);

    let repetido = false;

    for (let j = 0; j < i; j++) {
        if (clientes[j][1] === clientes[i][1]) {
            repetido = true;
        }
    }

    if (!repetido) {
        diferentes++;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Nomes diferentes após a padronização: ${diferentes}`);