import {input} from '@inquirer/prompts';

let num1: number = Number(await input({ message: 'Digite o primeiro número:' }));
let num2: number = Number(await input({ message: 'Digite o segundo número:' }));

const maior: boolean = num1 > num2;
const menor: boolean = num1 < num2;
const igual: boolean = num1 === num2;

console.log(`O primeiro número é maior que o segundo? ${maior}`);
console.log(`O primeiro número é menor que o segundo? ${menor}`);
console.log(`O primeiro número é igual ao segundo? ${igual}`);

//Leia dois números e produza valores booleanos indicando se o primeiro é maior, menor ou igual ao segundo