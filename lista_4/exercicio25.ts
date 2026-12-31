import { input } from "@inquirer/prompts";

let nivel: number = Number(await input({message:'Digite o nível do personagem: '}));
let energia: number = Number(await input({message:'Digite os pontos de energia do personagem: '}));
let possuiPocao: string = await input({message:'O personagem possui uma poção? (S/N): '});

if((nivel >= 5 && energia >= 50) || possuiPocao.toUpperCase() === 'S'){
    console.log('O personagem pode iniciar a missão.');
} else {
    if(nivel < 5){
        console.log('Nível abaixo do mínimo requerido.');
    }
    if(energia < 50){
        console.log('Pontos de energia abaixo do mínimo requerido.');
    }
    if(possuiPocao.toUpperCase() !== 'S'){
        console.log('O personagem não possui uma poção.');
    }
}