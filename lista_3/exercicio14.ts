import { input } from "@inquirer/prompts";

let valor:number = Number(await input({message:'Digite o valor da compra: '}));
let desconto: number = Number(await input({message:'Digite o percentual de desconto: '}));

let total = valor-(valor*(desconto/100));
let valorDesconto = valor*(desconto/100)

console.log(`
Total: ${valor.toLocaleString('pt-br',{style:'currency',currency:'BRL'})}
Desconto: ${valorDesconto.toLocaleString('pt-br',{style:'currency',currency:'BRL'})}
Total final: ${total.toLocaleString('pt-br',{style:'currency',currency:'BRL'})}
`)