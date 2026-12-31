import {input} from '@inquirer/prompts';

let diasTrabalhados: number = Number(await input({message:'Insira a quantidade de dias trabalhados: '}));
let valorDiaria: number = Number(await input({message:'Insira o valor da diária: '}));
let horasExtras: number = Number(await input({message:'Insira o percentual de horas extras (0-100): '}));

let salarioBase: number = diasTrabalhados * valorDiaria;
let valorHorasExtras: number = salarioBase * (horasExtras / 100);
let salarioTotal: number = salarioBase + valorHorasExtras;

console.log(`Salário base: R$ ${salarioBase.toFixed(2)}
Valor das horas extras: R$ ${valorHorasExtras.toFixed(2)}
Salário total: R$ ${salarioTotal.toFixed(2)}`);