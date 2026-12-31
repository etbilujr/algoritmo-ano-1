import { input } from "@inquirer/prompts";

const frase = await input({ message: "Digite uma frase:" });
const primeiraLetraMaiuscula = frase.slice(0, 1).toUpperCase();
const restanteMinusculo = frase.slice(1).toLowerCase();
const fraseFormatada = primeiraLetraMaiuscula + restanteMinusculo;
console.log(fraseFormatada);