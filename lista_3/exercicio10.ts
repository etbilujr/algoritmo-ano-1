import {input} from '@inquirer/prompts';

const total: number = Number(await input({message: 'Digite a quantidade de segundos:'}));

let horas: number = Math.floor(total / 3600);
let minutos: number = Math.floor((total % 3600) / 60);
let segundos: number = total % 60;

console.log(`São ${horas}H${minutos}m${segundos}s.`);