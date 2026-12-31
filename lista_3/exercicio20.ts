import { input } from "@inquirer/prompts";

let valorProduto: number = Number(await input({message:'Insira o valor do produto: '}));
let custoProduzir: number = Number(await input({message:'Insira o custo para produzir o produto: '}));
let quantVendas: number = Number(await input({message:'Insira o número de vendas do produto: '}));

let faturamento = valorProduto*quantVendas;
let custoTotal = custoProduzir*quantVendas;
let lucro = faturamento-custoTotal;

console.log(`
Faturamento = ${faturamento}
Custo Total = ${custoTotal}
Lucro       = ${lucro}
`);