import {input} from '@inquirer/prompts';

let mediaFinal: number = Number(await input({message:'Digite a média final do aluno: '}));
let frequencia: number = Number(await input({message:'Digite a frequência do aluno: '}));
let entregaTrabalho: string = await input({message:'O aluno entregou o trabalho? (S/N): '});

if(mediaFinal >= 7 && frequencia >= 75 && entregaTrabalho.toUpperCase() === 'S'){
    console.log('O aluno foi aprovado.');
} else {
    if(mediaFinal < 7){
        console.log('Média final abaixo do mínimo requerido.');
    }
    if(frequencia < 75){
        console.log('Frequência abaixo do mínimo requerido.');
    }
    if(entregaTrabalho.toUpperCase() !== 'S'){
        console.log('Trabalho não entregue.');
    }
};