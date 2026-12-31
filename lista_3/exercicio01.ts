import { input } from "@inquirer/prompts";

let x: number = Number(await input({message:'Insira o número: '}));

console.log(`
O valor informado foi: ${x}
o seu dobro é: ${x*2}
o seu triplo é: ${x*3}
e sua metade é: ${x/2}    
`);