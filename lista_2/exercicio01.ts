import {input} from '@inquirer/prompts';

let nome1: string = await input({message: 'Digite seu primeiro nome: '});
let nome2: string = await input({message: 'Digite seu segundo nome: '});

const nomecompleto = (`${nome1} ${nome2}`);

console.log (`${nomecompleto}`);