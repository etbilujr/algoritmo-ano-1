import { input } from "@inquirer/prompts";

let mensagemErro = await input({ message: "Digite a mensagem de erro:" });

let largura = mensagemErro.length + 4;
let bordaSuperior = "+" + "-".repeat(largura) + "+";
let bordaInferior = bordaSuperior;
let mensagemCentralizada = "| " + mensagemErro.padStart((largura - 2 + mensagemErro.length) / 2).padEnd(largura - 2) + " |";
let tituloCentralizado = "| " + "ERRO".padStart((largura - 2 + "ERRO".length) / 2).padEnd(largura - 2) + " |";

console.log(bordaSuperior);
console.log(tituloCentralizado);
console.log(mensagemCentralizada);
console.log(bordaInferior);