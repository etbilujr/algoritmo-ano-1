import { input } from "@inquirer/prompts";

let opcao: number = Number(await input({message:'Escolha uma opção:\n1 - Soma \n2 - Subtração \n3 - Multiplicação \n4 - Divisão'}));
let num1: number = Number(await input({message:'Digite o primeiro número:'}));
let num2: number = Number(await input({message:'Digite o segundo número:'}));

switch(opcao){
    case 1:
        console.log(`Resultado da soma: ${num1 + num2}`);
        break;
    case 2:
        console.log(`Resultado da subtração: ${num1 - num2}`);
        break;
    case 3:
        console.log(`Resultado da multiplicação: ${num1 * num2}`);
        break;
    case 4:
        if(num2 === 0){
            console.log("Erro: Divisão por zero não é permitida.");
        } else {
            console.log(`Resultado da divisão: ${num1 / num2}`);
        }
}