import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de tarefas: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const estados: boolean[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const resposta = await input({ message: `A tarefa ${i + 1} está concluída? (true/false): ` });

        if (resposta !== "true" && resposta !== "false") {
            console.log("Erro: digite apenas true ou false. Tente novamente.");
            continue;
        }
        estados.push(resposta === "true");
        break;
    }
}

let concluidas = 0;
const pendentes: number[] = [];

for (let i = 0; i < estados.length; i++) {
    if (estados[i]) {
        concluidas++;
    } else {
        pendentes.push(i);
    }
}

console.log("\n===== SITUAÇÃO INICIAL =====");

if (pendentes.length > 0) {
    console.log(`Posições das tarefas pendentes: ${pendentes.join(", ")}`);
} else {
    console.log("Nenhuma tarefa pendente.");
}

console.log(`Tarefas concluídas: ${concluidas}`);
console.log(`Percentual de conclusão: ${((concluidas / estados.length) * 100).toFixed(1)}%`);

let posicao = 0;

while (true) {
    posicao = Number(await input({ message: `Digite a posição da tarefa a alterar (0 a ${estados.length - 1}): ` }));

    if (isNaN(posicao) || posicao % 1 !== 0 || posicao < 0 || posicao >= estados.length) {
        console.log("Erro: posição inexistente. Tente novamente.");
        continue;
    }
    break;
}

estados[posicao] = !estados[posicao];

console.log("\n===== ESTADOS ATUALIZADOS =====");
for (let i = 0; i < estados.length; i++) {
    let situacao = "pendente";

    if (estados[i]) {
        situacao = "concluída";
    }

    console.log(`Posição ${i}: ${situacao}`);
}