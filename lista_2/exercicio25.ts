import { input } from "@inquirer/prompts";

const codigoProduto:number = Number(await input({ message: "Digite o código do produto:" }));
const valorProduto:number = Number(await input({ message: "Digite o valor do produto:" }));

console.log(`
    ERRO
Código de produto N.º ${codigoProduto.toFixed(2)} não encontrado
`);