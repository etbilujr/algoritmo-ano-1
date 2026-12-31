// dolar 5,17

import { input } from "@inquirer/prompts";

let reais: number = Number(await input({ message: 'Digite o valor em reais:' }));
const dolar = 5.17;

let valorEmDolar: number = reais / dolar;

console.log(`R$${reais} reais equivalem a U$${valorEmDolar.toFixed(2)} dólares`);