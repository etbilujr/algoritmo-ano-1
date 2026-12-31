import {input} from '@inquirer/prompts';

let nivel:number = Number(await input({message: "Digite o nível do personagem: "}));
let energia:number = Number(await input({message: "Digite os pontos de energia do personagem: "}));
let possuiPocao = await input({message: "O personagem possui uma poção? (S/N): "});

if(nivel >= 5){
    if(energia >= 50){
        console.log("O personagem pode iniciar a missão.");
    }
    else if(possuiPocao.toUpperCase() === "S"){
        console.log("O personagem pode iniciar a missão.");
    }
    else{
        console.log("O personagem não pode iniciar a missão. Motivo: energia insuficiente e sem poção.");
    }
}
else if(possuiPocao.toUpperCase() === "S"){
    console.log("O personagem pode iniciar a missão.");
}
else{
    console.log("O personagem não pode iniciar a missão. Motivo: nível insuficiente e sem poção.");
};