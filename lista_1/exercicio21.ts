import { input } from '@inquirer/prompts';

let num1: number = Number(await input({ message: 'Digite o número:' }));

let resposta : boolean = num1 >= 10 && num1 <= 50;

console.log(`O número está entre 10 e 50? ${resposta}`);