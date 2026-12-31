import {input} from "@inquirer/prompts";

let bruto : number = Number(await input({ message: 'Digite o valor bruto do salário:' }));
let imposto : number = Number(await input({ message: 'Digite a porcentagem do imposto:' }));
let inss : number = Number(await input({ message: 'Digite a porcentagem do INSS:' }));

let valorimposto : number = (bruto * imposto) / 100;
let valorinss : number = (bruto * inss) / 100;

let liquido : number = bruto - valorimposto - valorinss;

console.log(`O salário líquido é: R$${liquido.toFixed(2)}`);