import { input } from "@inquirer/prompts";

const frase: string = await input ({message:'Insira a frase: '})
let palavra: string = await input ({message:'Digita o alvo da busca: '})

let resultado = frase.indexOf(palavra,-1);



console.log (resultado);