import { input } from "@inquirer/prompts";

let num: number = Number(await input({message:'Insira um número: '}));
let limite1: number = Number(await input({message:'Insira o primeiro limite: '}));
let limite2: number = Number(await input({message:'Insira o segundo limite: '}));

let dentro1: boolean = (num>limite1)
let dentro2: boolean = (num<limite2)

let resultado: boolean =(dentro1 && dentro2);

console.log(`
O número pertence ao intervalo? ${resultado}
`);