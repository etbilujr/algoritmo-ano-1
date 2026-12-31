import { input } from "@inquirer/prompts";

let nome = await input({ message: "Digite o nome da pessoa:" });
let cidade = await input({ message: "Digite a cidade da pessoa:" });
let profissao = await input({ message: "Digite a profissão da pessoa:" });

let largura = Math.max(nome.length, cidade.length, profissao.length) + 20;
let bordaSuperior = "+" + "-".repeat(largura) + "+";
let bordaInferior = bordaSuperior;
let sombra = "|" + "░".repeat(largura) + "|";

let nomeCentralizado = "|░ Nome da pessoa: " + nome.padEnd(largura - 19) + "░|";
let cidadeCentralizada = "|░ Cidade        : " + cidade.padEnd(largura - 19) + "░|";
let profissaoCentralizada = "|░ Profissão     : " + profissao.padEnd(largura - 19) + "░|";

console.log(bordaSuperior);
console.log(sombra);
console.log(nomeCentralizado);
console.log(cidadeCentralizada);
console.log(profissaoCentralizada);
console.log(sombra);
console.log(bordaInferior);