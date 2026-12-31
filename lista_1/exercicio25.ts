import {input} from '@inquirer/prompts';

let primeironome = await input({ message: 'Digite seu primeiro nome:' });
let sobrenome = await input({ message: 'Digite seu sobrenome:' });
let nascimento = await input({ message: 'Digite o ano de nascimento:' });

console.log(`${primeironome.toLowerCase()}.${sobrenome.toLowerCase()}.${nascimento}`);