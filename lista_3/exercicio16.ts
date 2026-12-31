import { input } from "@inquirer/prompts";

let capitalIncial: number = Number(await input({message:'Insira o capital inicial: '}));
let taxaJuros: number = Number(await input({message:'Insira a taxa de juros em %: '}));
let prazo: number = Number(await input({message:'Insira o prazo em meses: '}));

let jurosSimples: number = Number((capitalIncial*(taxaJuros/100))*prazo);
let montanteFinal = capitalIncial + jurosSimples;

console.log(montanteFinal);