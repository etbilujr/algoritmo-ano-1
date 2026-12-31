import {input} from '@inquirer/prompts';

let mediaFinal: number = Number(await input({ message: 'Digite a média final do aluno:' }));
let porcentagemPresenca: number = Number(await input({ message: 'Digite a porcentagem de presença do aluno:' }));

let aprovado: boolean = mediaFinal >= 7 && porcentagemPresenca >= 75;

console.log(`O aluno está aprovado? ${aprovado}`);