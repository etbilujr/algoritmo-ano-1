import { input } from "@inquirer/prompts";

let palavra1: string = await input ({message:'Insira a primeira palavra: '});
let palavra2: string = await input ({message:'Insira a segunda palavra: '});
let palavra3: string = await input ({message:'Insira a terceira palavra: '});

let frase = [palavra1, palavra2, palavra3];

console.log (frase.join(" "));