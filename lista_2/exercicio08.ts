import { input } from "@inquirer/prompts";

let frase: string = await input ({message:'Insira a frase aqui: '});
let palavra: string = await input ({message:'Digita o alvo da busca: '})

let resultado = frase.indexOf(palavra) + 1;

console.log (Boolean(resultado));