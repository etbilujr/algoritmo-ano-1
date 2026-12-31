import { input } from "@inquirer/prompts";

let nota1: number = parseFloat(await input({message:'Nota 1: '}));
let nota2: number = parseFloat(await input({message:'Nota 2: '}));
let nota3: number = parseFloat(await input({message:'Nota 3: '}));

let media:number = (nota1+nota2+nota3)/3;

console.log(`A média é: ${media.toFixed(2)}`)