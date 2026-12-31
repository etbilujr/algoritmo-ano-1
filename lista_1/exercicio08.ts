import {input} from '@inquirer/prompts';

let metros : number = Number(await input({ message: 'Digite a quantidade de metros: '}));
let centimetros : number = metros * 100;
let milimetros : number = metros * 1000;
let quilometros : number = metros / 1000;

console.log('O resultade da conversão em centímetros é: ' + centimetros + ', em milímetros é: ' + milimetros + ' e em quilômetros é: ' + quilometros);