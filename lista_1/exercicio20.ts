import {input} from '@inquirer/prompts';

let primeiro : boolean = Boolean(await input({ message: 'Digite 1 para True e 0 para False:' }));
let segundo : boolean = Boolean(await input({ message: 'Digite 1 para True e 0 para False:' }));
let terceiro : boolean = Boolean(await input({ message: 'Digite 1 para True e 0 para False:' }));

let AND : boolean = primeiro && segundo && terceiro;
let OR : boolean = primeiro || segundo || terceiro;
let NOT : boolean = !primeiro;

console.log(`O resultado do AND é: ${AND}`);
console.log(`O resultado do OR é: ${OR}`);
console.log(`O resultado do NOT é: ${NOT}`);

//Leia três valores booleanos e exiba o resultado das operações AND, OR e NOT aplicadas a eles.