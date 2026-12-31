import {input} from "@inquirer/prompts";

let precovista: number = Number(await input({ message: 'Digite o preço à vista do produto: ' }));
let parcelas: number = Number(await input({ message: 'Digite o número de parcelas: ' }));

let precoparcela: number = precovista / parcelas;

let totalparcelado: number = precoparcela * parcelas;

console.log(`O preço das parcelas é R$${Math.round(Number (precoparcela.toFixed(2)))} e o preço total parcelado é R$${totalparcelado}`); 

//Leia o preço de um produto e o número de prestações. Exiba o valor de cada prestação sem juros e o valor total pago. posso usar parseFloat tambem.