import { input } from "@inquirer/prompts";

let num = await input({message:'insira um número decimal: '});
let numofc = parseFloat(num)

console.log(`
O número é: ${numofc}
Sua raiz quadrada é: ${Math.sqrt(numofc)}
`);