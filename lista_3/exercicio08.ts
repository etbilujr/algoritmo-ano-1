import { input } from "@inquirer/prompts";

let valor: number = Number(await input({message:'Insira o valor do produto: '}));

console.log(`O valor do produto é: ${valor.toFixed(2)}`);