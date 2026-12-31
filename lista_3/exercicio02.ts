import { input } from "@inquirer/prompts";

let num1: number = Number(await input({message:'Primeiro número decimal: '}));
let num2: number = Number(await input({message:'Segundo número decimal: '}));

console.log(`
Os resultados são:
Soma ⟶ ${num1+num2}
Diferença ⟶ ${num1-num2}
Produto ⟶ ${num1*num2}
Quociente ⟶ ${num1/num2}
`);