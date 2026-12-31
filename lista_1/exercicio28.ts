//Leia o nome de uma pessoa, sua altura em metros e seu peso em quilogramas.
// Calcule o IMC e monte um quadro textual com bordas de caracteres, contendo nome, altura, peso e IMC.

import {input} from '@inquirer/prompts';

let nome = await input({ message: 'Digite seu nome: ' });
let altura = parseFloat(await input({ message: 'Digite sua altura em metros: ' }));
let peso = parseFloat(await input({ message: 'Digite seu peso em quilogramas: ' }));

let imc = peso / (altura * altura);

let alturam = altura + " m";
let pesokg = peso + " kg";

const quadro = `
╔═══════════════════════╗
║Nome  :           ${nome}║
║Altura:          ${alturam}║
║Peso  :           ${pesokg}║
║IMC   :           ${imc.toFixed(2)}║
╚═══════════════════════╝
`
console.log(quadro);