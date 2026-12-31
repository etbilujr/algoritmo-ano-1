import { input } from "@inquirer/prompts";

let produto: string = await input ({message:'Nome do produto: '});
let valor: number = Number (await input ({message:'Valor do produto: '}));

console.log (`Produto: ${produto} ― R$ ${valor}`);