import { input } from "@inquirer/prompts";

let palavra: string = await input ({message:'Insira a palavra: '});
let ind1: number = Number (await input ({message:'Primeiro índice: '}));
let ind2: number = Number (await input ({message:'Segundo índice: '}));

console.log (`${palavra.slice(ind1,ind2)}`);