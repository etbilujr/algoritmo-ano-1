import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade inicial de tarefas: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const tarefas: string[] = [];
const concluidas: boolean[] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = "";

    while (true) {
        nome = (await input({ message: `Digite o nome da tarefa ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        const resposta = await input({ message: `A tarefa "${nome}" está concluída? (true/false): ` });

        if (resposta !== "true" && resposta !== "false") {
            console.log("Erro: digite apenas true ou false. Tente novamente.");
            continue;
        }
        tarefas.push(nome);
        concluidas.push(resposta === "true");
        break;
    }
}

let sair = false;

while (!sair) {
    console.log("\n1 - Listar tarefas");
    console.log("2 - Concluir tarefa");
    console.log("3 - Remover tarefa");
    console.log("0 - Sair");
    const opcao = Number(await input({ message: "Digite a opção desejada: " }));

    switch (opcao) {
        case 1: {
            if (tarefas.length === 0) {
                console.log("Não há tarefas para listar.");
            } else {
                for (let i = 0; i < tarefas.length; i++) {
                    let situacao = "pendente";

                    if (concluidas[i]) {
                        situacao = "concluída";
                    }

                    console.log(`[${i}] ${tarefas[i]} - ${situacao}`);
                }
            }
            break;
        }
        case 2: {
            if (tarefas.length === 0) {
                console.log("Não há tarefas para concluir.");
                break;
            }

            let indice = 0;

            while (true) {
                indice = Number(await input({ message: `Digite o índice da tarefa (0 a ${tarefas.length - 1}): ` }));

                if (isNaN(indice) || indice % 1 !== 0 || indice < 0 || indice >= tarefas.length) {
                    console.log("Erro: índice inexistente. Tente novamente.");
                    continue;
                }
                break;
            }

            if (concluidas[indice]) {
                console.log("Essa tarefa já estava concluída.");
            } else {
                concluidas[indice] = true;
                console.log("Tarefa concluída com sucesso.");
            }
            break;
        }
        case 3: {
            if (tarefas.length === 0) {
                console.log("Não há tarefas para remover.");
                break;
            }

            let indice = 0;

            while (true) {
                indice = Number(await input({ message: `Digite o índice da tarefa (0 a ${tarefas.length - 1}): ` }));

                if (isNaN(indice) || indice % 1 !== 0 || indice < 0 || indice >= tarefas.length) {
                    console.log("Erro: índice inexistente. Tente novamente.");
                    continue;
                }
                break;
            }

            tarefas.splice(indice, 1);
            concluidas.splice(indice, 1);
            console.log("Tarefa removida com sucesso.");
            break;
        }
        case 0: {
            console.log("Saindo do aplicativo.");
            sair = true;
            break;
        }
        default: {
            console.log("Opção inválida. Por favor, digite 0, 1, 2 ou 3.");
        }
    }
}