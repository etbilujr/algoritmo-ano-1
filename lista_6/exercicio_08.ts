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

const nomes: string[] = [];
const padronizados: string[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const nome = await input({ message: `Digite o nome do cliente ${i + 1}: ` });

        if (nome.trim() === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        nomes.push(nome);
        padronizados.push(nome.trim().toUpperCase());
        break;
    }
}

let diferentes = 0;

console.log("\n===== NOMES =====");
for (let i = 0; i < nomes.length; i++) {
    console.log(`"${nomes[i]}" -> "${padronizados[i]}"`);

    let repetido = false;

    for (let j = 0; j < i; j++) {
        if (padronizados[j] === padronizados[i]) {
            repetido = true;
        }
    }

    if (!repetido) {
        diferentes++;
    }
}

console.log("\n===== RESUMO =====");
console.log(`Nomes diferentes após a padronização: ${diferentes}`);