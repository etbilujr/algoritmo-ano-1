import { input } from "@inquirer/prompts";

let dias: number = Number(await input({message:'Insira a quantidade de dias: '}));
let semanas: number = Math.floor(dias / 7);
let diasRestantes: number = dias % 7;

console.log(`
Semanas: ${semanas}
Dias restantes: ${diasRestantes}`);