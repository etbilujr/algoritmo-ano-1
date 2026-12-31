import { input } from "@inquirer/prompts";

let frase:string = await input ({message:'Insira aqui a frase: '})
let ind1: number = Number (await input ({message:'Primeiro índice: '}));
let ind2: number = Number (await input ({message:'Segundo índice: '}));

let subString = frase.substring(ind1,ind2);
let slice = frase.slice(ind1,ind2);

console.log (`Resultado usando [substring] ${subString}`);
console.log (`Resultado usando [slice] ${slice}`);