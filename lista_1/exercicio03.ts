import { input } from '@inquirer/prompts';

const resposta03 = await input({ message: 'Digite um número: ' });
console.log('O número digitado foi: ' + resposta03);