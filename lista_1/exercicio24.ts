import {input} from '@inquirer/prompts';

let frase = await input({ message: 'Digite uma frase:' });

console.log (`A frase digitada tem ${frase.length} caracteres.`);
console.log (`A frase digitada em maiúsculas é: ${frase.toUpperCase()}`);
console.log (`A frase digitada em minúsculas é: ${frase.toLowerCase()}`);
console.log (`A frase sem espaços na extremidade é: ${frase.trim()}`);