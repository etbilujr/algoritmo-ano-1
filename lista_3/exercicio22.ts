import { input } from "@inquirer/prompts";

let valor: number = Number(await input({message:'Insira um valor numérico: '}));
let porcentagem: number = (valor / 100) * 100;

console.log(`Porcentagem: ${porcentagem.toFixed(2)}%`);