import { input } from "@inquirer/prompts";

let valor: number = Number(await input({message:'Insira um valor numérico: '}));
let notacaoCientifica: string = valor.toExponential();

console.log(`Notação científica: ${notacaoCientifica}`);