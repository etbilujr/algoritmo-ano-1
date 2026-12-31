import {input} from "@inquirer/prompts";

let dia:number = Number(await input({message:'Insira o dia do seu nascimento: '}));
let mes:number = Number(await input({message:'Insira o mês do seu nascimento: '}));
let ano:number = Number(await input({message:'Insira o ano do seu nascimento: '}));
let anoAtual:number = Number(await input({message:'Insira o ano atual: '}));

let idade:number = anoAtual - ano;
let maiorIdade:boolean = idade >= 18;

console.log(`Você tem mais ou menos ${idade} anos.
É maior de idade? ${maiorIdade}`);