import {input} from "@inquirer/prompts";

let segundos : number = Number(await input({ message: 'Digite o valor em segundos:' }));
let horas : number = Math.floor(segundos / 3600);

let minutos : number = Math.floor((segundos % 3600) / 60);

let segundossobra : number = segundos % 60;





console.log('Resultado: ' + horas + ' horas, ' + minutos + ' minutos e ' + segundossobra + ' segundos');