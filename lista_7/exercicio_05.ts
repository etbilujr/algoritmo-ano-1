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

const tarefas: (boolean | number)[][] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const resposta = await input({ message: `A tarefa ${i} está concluída? (true/false): ` });

        if (resposta !== "true" && resposta !== "false") {
            console.log("Erro: digite apenas true ou false. Tente novamente.");
            continue;
        }
        tarefas.push([resposta === "true", i]);
        break;
    }
}

let concluidas = 0;
const pendentes: number[] = [];

for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i][0] === true) {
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
console.log(`Percentual de conclusão: ${((concluidas / tarefas.length) * 100).toFixed(1)}%`);

let posicao = 0;

while (true) {
    posicao = Number(await input({ message: `Digite a posição da tarefa a alterar (0 a ${tarefas.length - 1}): ` }));

    if (isNaN(posicao) || posicao % 1 !== 0 || posicao < 0 || posicao >= tarefas.length) {
        console.log("Erro: posição inexistente. Tente novamente.");
        continue;
    }
    break;
}

tarefas[posicao][0] = !tarefas[posicao][0];

console.log("\n===== ESTADOS ATUALIZADOS =====");
for (let i = 0; i < tarefas.length; i++) {
    let situacao = "pendente";

    if (tarefas[i][0] === true) {
        situacao = "concluída";
    }

    console.log(`Posição ${tarefas[i][1]}: ${situacao}`);
}