import { input } from "@inquirer/prompts";

let inteiro: number = Number(await input({message:'Insira um número inteiro: '}));

let positivo: boolean = (inteiro>0);
let negativo: boolean = (inteiro<0);
let igual: boolean = (inteiro===0);

console.log(`
O número é positivo? ${positivo}
O número é negativo? ${negativo}
O número é zero? ${igual}
`);