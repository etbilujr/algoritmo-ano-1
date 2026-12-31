import { input } from '@inquirer/prompts';

let palavra = await input({ message: 'Digite uma palavra: ' });

console.log(`${palavra.length-43}`);