import { input } from "@inquirer/prompts";

let num: number = Number(await input({message:'Insira um número decimal: '}));

console.log(`
Usando Math.round para um valor aproximado : ${Math.round(num)}
Usando Math.floor para um valor mais baixo : ${Math.floor(num)}
Usando Math.ceil para um valor mais alto : ${Math.ceil(num)}
`);