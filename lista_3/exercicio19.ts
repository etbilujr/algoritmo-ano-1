import { input } from "@inquirer/prompts";

let salario: number = Number(await input({message:'Insira o salário do funcionário: '}));
let percentualReajuste: number = Number(await input({message:'Insira o percentual de reajuste em %: '}));
let percentualDesconto: number = Number(await input({message:'Insira o percentual de desconto em %: '}));

let novoSalarioBruto: number = salario + (salario * (percentualReajuste / 100));
let desconto: number = novoSalarioBruto * (percentualDesconto / 100);
let salarioLiquido: number = novoSalarioBruto - desconto;

console.log(`Novo salário bruto: ${novoSalarioBruto.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);
console.log(`Desconto: ${desconto.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);
console.log(`Salário líquido: ${salarioLiquido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`);