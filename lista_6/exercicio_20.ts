import { input } from "@inquirer/prompts";

let vagas = 0;

while (true) {
    vagas = Number(await input({ message: "Digite o número de vagas: " }));

    if (isNaN(vagas) || vagas < 1 || vagas % 1 !== 0) {
        console.log("Erro: o número de vagas deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const ocupadas: boolean[] = [];

for (let i = 0; i < vagas; i++) {
    while (true) {
        const resposta = await input({ message: `A vaga ${i} está ocupada? (true/false): ` });

        if (resposta !== "true" && resposta !== "false") {
            console.log("Erro: digite apenas true ou false. Tente novamente.");
            continue;
        }
        ocupadas.push(resposta === "true");
        break;
    }
}

while (true) {
    const indice = Number(await input({ message: `Digite o índice da vaga a reservar (0 a ${vagas - 1}, -1 para encerrar): ` }));

    if (indice === -1) {
        break;
    }

    if (isNaN(indice) || indice % 1 !== 0 || indice < 0 || indice >= ocupadas.length) {
        console.log("Erro: vaga inexistente. Tente novamente.");
        continue;
    }

    if (ocupadas[indice]) {
        console.log("Erro: a vaga já está ocupada. Tente novamente.");
        continue;
    }

    ocupadas[indice] = true;
    console.log(`Vaga ${indice} reservada com sucesso.`);
}

const livres: number[] = [];

for (let i = 0; i < ocupadas.length; i++) {
    if (!ocupadas[i]) {
        livres.push(i);
    }
}

const ocupadasTotal = ocupadas.length - livres.length;

console.log("\n===== RESUMO =====");

if (livres.length > 0) {
    console.log(`Vagas livres: ${livres.join(", ")}`);
} else {
    console.log("Não há vagas livres.");
}

console.log(`Taxa de ocupação: ${((ocupadasTotal / ocupadas.length) * 100).toFixed(1)}%`);