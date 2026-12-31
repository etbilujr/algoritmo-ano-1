import { input } from "@inquirer/prompts";

let valor: number = Number(await input({message:'Insira o valor do seviço: '}));
let acrescimo: number = Number(await input({message:'Insira o percentual de acréscimo: '}));

let valorAcrescimo = valor*(acrescimo/100);
let total = valor + valorAcrescimo

console.log(`
Valor: R$ ${valor.toFixed(2)}
Acréscimo: R$ ${valorAcrescimo.toFixed(2)}
Total: R$ ${total.toFixed(2)}
`);