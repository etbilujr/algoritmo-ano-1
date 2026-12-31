import {input} from '@inquirer/prompts';

let resposta06_1 : number = Number(await input({ message: 'Digite um número: '}));
let resposta06_2 : number = Number(await input({ message: 'Digite outro número: '}));

let soma : number = (resposta06_1 + resposta06_2);
let diferenca : number = (resposta06_1 - resposta06_2);
let produto : number = (resposta06_1 * resposta06_2);
let quociente : number = (resposta06_1 / resposta06_2);

console.log('A soma é ' + soma + ', a diferença é ' + diferenca + ', o produto é ' + produto + ' e o quociente é ' + quociente + '.');