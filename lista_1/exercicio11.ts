import {input} from '@inquirer/prompts'

let numero11_1 : number = Number(await input({ message: 'Digite o primeiro número:' }));
let numero11_2 : number = Number(await input({ message: 'Digite o segundo número:' }));
let troca1 : number = numero11_2;
let troca2 : number = numero11_1;

console.log('O primeiro número é ' + numero11_1 + ' e o segundo número é ' + numero11_2 + '...');
console.log('Eita!!! derrubei e baguncei tudo! agora o primeiro número é ' + troca1 + ' e o segundo número é ' + troca2);