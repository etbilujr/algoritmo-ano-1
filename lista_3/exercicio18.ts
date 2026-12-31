import {input} from "@inquirer/prompts";

let saldo: number = Number(await input({message:'Insira o saldo da conta: '}));
let saque: number = Number(await input({message:'Insira o valor do saque: '}));

let saldoFinal: number = saldo - saque;
let saquePermitido: boolean = saldoFinal >= 0;

console.log(`Saldo final: ${saldoFinal.toFixed(2)}`);
console.log(`Saque permitido: ${saquePermitido}`);