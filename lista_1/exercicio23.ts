import { input } from '@inquirer/prompts';

const palavra1 = await input({ message: 'Digite a primeira palavra:' });
const palavra2 = await input({ message: 'Digite a segunda palavra:' });


console.log(`A a primeira palavra tem ${palavra1.length} caracteres e a segunda tem ${palavra2.length} caracteres.`);
console.log(`As palavras são iguais? ${palavra1.toLowerCase() === palavra2.toLowerCase()}`);
console.log(`Elas são exatamente iguais? ${palavra1 === palavra2}`);