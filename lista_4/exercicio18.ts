import { input } from "@inquirer/prompts";

let turno = await input({message:'Digite o turno que você estuda (M - Matutino, V - Vespertino, N - Noturno):'});

switch(turno.toUpperCase()){
    case 'M':
        console.log("Matutino");
        break;
    case 'V':
        console.log("Vespertino");
        break;
    case 'N':
        console.log("Noturno");
        break;
    default:
        console.log("Turno inválido. Por favor, digite M, V ou N.");
}