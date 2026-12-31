import {input} from '@inquirer/prompts';

let email: string = await input({message: 'Digite seu e-mail: '});

let arrobaIndex: number = email.indexOf('@');
let pontoIndex: number = email.indexOf('.');

let arrobaExiste: number = arrobaIndex +1;
let depois: boolean = Boolean(arrobaIndex<pontoIndex);

console.log(`
o email tem um @? ${Boolean(arrobaExiste)}
Tem um ponto depois do @? ${depois}
`);