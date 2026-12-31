import {input} from '@inquirer/prompts';

const pi = 3.14159;
let raio : number = Number(await input({ message: 'Digite o valor do raio:' }));
let area = pi * raio * raio;
let circunferencia = 2 * pi * raio;
console.log('a area é: ' + area);
console.log('a circunferência é: ' + circunferencia);