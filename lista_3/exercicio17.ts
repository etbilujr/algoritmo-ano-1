import { input } from "@inquirer/prompts";

let capitalIncial:number = Number(await input({message:'Insira o capital inicial: '}));
let taxaJuros:number = Number(await input({message:'Insira a taxa de juros mensal em %: '}));
let prazo:number = Number(await input({message:'Insira o prazo em meses: '}));

let montanteFinal = capitalIncial * Math.pow(1 + (taxaJuros/100),prazo)

 console.log(`${montanteFinal.toFixed(2)}`);