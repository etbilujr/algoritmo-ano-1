import {input} from "@inquirer/prompts";

let x : number = Number(await input({ message: 'Digite um número inteiro de 3 dígitos:' }));

let centena = Math.floor(x / 100);
let dezena = Math.floor((x % 100) / 10);
let unidade = x % 10;

console.log(`O número ${x} possui: ${centena} centenas, ${dezena} dezenas e ${unidade} unidades.`);