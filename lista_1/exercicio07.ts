import {input} from '@inquirer/prompts';

const nota1 : number = Number(await input({ message: 'Digite a primeira nota: '}));
const nota2 : number = Number(await input({ message: 'Digite a segunda nota: '}));
const nota3 : number = Number(await input({ message: 'Digite a terceira nota: '}));

console.log ('A média das três notas é: ' + ((nota1 + nota2 + nota3) /3));