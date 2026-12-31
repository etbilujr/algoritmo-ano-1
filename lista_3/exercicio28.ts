import { input } from "@inquirer/prompts";

let hora1: number = Number(await input({message:'Insira a primeira hora (0-23): '}));
let minuto1: number = Number(await input({message:'Insira o primeiro minuto (0-59): '}));
let segundo1: number = Number(await input({message:'Insira o primeiro segundo (0-59): '}));

let hora2: number = Number(await input({message:'Insira a segunda hora (0-23): '}));
let minuto2: number = Number(await input({message:'Insira o segundo minuto (0-59): '}));
let segundo2: number = Number(await input({message:'Insira o segundo segundo (0-59): '}));

let totalSegundos1: number = hora1 * 3600 + minuto1 * 60 + segundo1;
let totalSegundos2: number = hora2 * 3600 + minuto2 * 60 + segundo2;
let diferenca: number = Math.abs(totalSegundos2 - totalSegundos1);

let horas: number = Math.floor(diferenca / 3600);
let minutos: number = Math.floor((diferenca % 3600) / 60);
let segundos: number = diferenca % 60;

console.log(`
    Diferença entre os horários:
Horas: ${horas}
Minutos: ${minutos}
Segundos: ${segundos}`);