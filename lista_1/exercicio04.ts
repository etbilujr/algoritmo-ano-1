import { input } from '@inquirer/prompts';

let resposta04: number = Number(await input({ message: 'Qual a temperatura atual em Celsius? ' }));

console.log('A temperatura convertida para Fahrenheit é ' + (resposta04 * 9/5 + 32));