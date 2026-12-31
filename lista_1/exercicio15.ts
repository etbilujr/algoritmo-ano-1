// 15. Leia a distância percorrida, o consumo médio do veículo em quilômetros por litro e o preço do 
// litro. Calcule a quantidade de litros consumida e o custo da viagem.//

import { input } from "@inquirer/prompts";

let distancia: number = Number(await input({ message: 'Digite a distância percorrida em km:'}));
let consumomedio: number = Number(await input({ message: 'Quantos quilômetros o veículo faz por litro? '}));
let precolitro: number = Number(await input({ message: 'Quanto custa o litro do combustível? '}));

let litrosgastos: number = distancia / consumomedio;
let custodaviagem: number = litrosgastos * precolitro;

console.log(`O custo da viagem é: R$${custodaviagem.toFixed(2)} e foram gastos ${litrosgastos.toFixed(2)} litros de combustível`);