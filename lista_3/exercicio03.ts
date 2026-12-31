import { input } from "@inquirer/prompts";

let negativo: number = Number(await input({message:'Insira um número negativo: '}))

console.log(`${Math.abs(negativo)}`);