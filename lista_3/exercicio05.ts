import { input } from "@inquirer/prompts";

let inteiro: number = Number(await input({message:'Insira um número inteiro: '}));

let resto: number = Number(inteiro%2);
 
let par: boolean = (resto===0);
let impar: boolean = (resto!=0);

console.log(`
O número é par? ${par}
O número é ímpar? ${impar} 
`);