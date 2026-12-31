import { input } from "@inquirer/prompts";

let tarefas: string = "";

async function menu(){
    console.log("1 - Criar tarefa");
    console.log("2 - Listar tarefas");
    console.log("3 - Concluir tarefa");
    console.log("0 - Sair");
    let opcao: number = Number(await input({message: "Digite a opção desejada: "}));

    switch(opcao){
        case 1:
            let novaTarefa = await input({message: "Digite a descrição da tarefa: "});
            if(tarefas === ""){
                tarefas = novaTarefa;
            }
            else{
                tarefas = tarefas + "*|*" + novaTarefa;
            }
            console.log("Tarefa criada com sucesso.");
            break;
        case 2:
            if(tarefas === ""){
                console.log("Nenhuma tarefa cadastrada.");
            }
            else{
                let lista = tarefas.split("*|*");
                lista.forEach((tarefa, i) => {
                    console.log(`${i + 1}. ${tarefa}`);
                });
            }
            break;
        case 3:
            let selecionada = await input({message: "Existe uma tarefa selecionada? (S/N): "});
            if(selecionada.toUpperCase() === "S"){
                console.log("Tarefa concluída com sucesso.");
            }
            else{
                console.log("Não foi possível concluir. Motivo: nenhuma tarefa selecionada.");
            }
            break;
        case 0:
            console.log("Saindo do aplicativo.");
            return;
        default:
            console.log("Opção inválida. Por favor, digite 0, 1, 2 ou 3.");
    }

    await menu();
};

await menu();