import {input} from '@inquirer/prompts';

let resposta05_1 : number = Number(await input({ message: 'Digite o primeiro número: '}));
let resposta05_2 : number = Number(await input({ message: 'Digite o segundo número: '}));

console.log('A soma dos dois números é: ' + (resposta05_1 + resposta05_2));