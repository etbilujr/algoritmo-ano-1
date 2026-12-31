import { input } from "@inquirer/prompts";

let nome: string = await input ({message:'Digite seu nome completo: '});

let nomeseparado = nome.split(" ")

console.log (nomeseparado.join("-"))