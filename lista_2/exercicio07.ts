import { input } from "@inquirer/prompts";

let frase: string = await input ({message:'Insira a frase completa aqui: '});
let palavraOG: string = await input ({message:'Insira a palvra que será substituida: '});
let palavraNEW: string = await input ({message:'Insira a nova palavra: '});

console.log(`Frase original: ${frase}
Frase corrigida ${frase.replace(palavraOG,palavraNEW)}`)