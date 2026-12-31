import { lerBooleano, lerInteiro, lerTexto } from "./entrada.js";

function descreverEstado(concluida: boolean): string {
    if (concluida) {
        return "Concluída";
    }

    return "Pendente";
}

const quantidade = await lerInteiro("Digite a quantidade de tarefas: ", 1, Infinity);
const tarefas: (string | boolean)[][] = [];

for (let i = 0; i < quantidade; i++) {
    const nome = await lerTexto(`Digite o nome da tarefa ${i + 1}: `);
    const concluida = await lerBooleano(`A tarefa "${nome}" está concluída? (true/false): `);
    tarefas.push([nome, concluida]);
}

const pendentes = tarefas.filter(function (tarefa) {
    return tarefa[1] === false;
});

const descricoes = pendentes.map((tarefa) => `${tarefa[0]} - ${descreverEstado(tarefa[1] === true)}`);
const concluidas = tarefas.length - pendentes.length;

console.log("\n===== TAREFAS PENDENTES =====");

if (descricoes.length > 0) {
    for (let i = 0; i < descricoes.length; i++) {
        console.log(descricoes[i]);
    }
} else {
    console.log("Nenhuma tarefa pendente.");
}

console.log("\n===== RESUMO =====");
console.log(`Tarefas concluídas: ${concluidas}`);
console.log(`Percentual de conclusão: ${((concluidas / tarefas.length) * 100).toFixed(1)}%`);
