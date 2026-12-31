import {input} from "@inquirer/prompts";

let x : number = Number(await input({ message: 'Digite um número inteiro de 3 dígitos:' }));

let primeiro = Math.floor(x / 100);
let segundo = Math.floor((x % 100) / 10);
let terceiro = x % 10;

console.log(`${terceiro}${segundo}${primeiro}`);