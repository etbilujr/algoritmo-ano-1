import { input } from "@inquirer/prompts";

let categoria = await input({message:'Digite a categoria do produto (A, B ou C):'});
let preco: number = Number(await input({message:'Digite o preço do produto:'}));

switch(categoria.toUpperCase()){
    case 'A':
        preco = preco - (preco * 0.05);
        console.log(`Preço final com 5% de desconto: R$ ${preco.toFixed(2)}`);
        break;
    case 'B':
        preco = preco - (preco * 0.10);
        console.log(`Preço final com 10% de desconto: R$ ${preco.toFixed(2)}`);
        break;
    case 'C':
        preco = preco - (preco * 0.15);
        console.log(`Preço final com 15% de desconto: R$ ${preco.toFixed(2)}`);
        break;
    default:
        console.log("Categoria inválida. Por favor, digite A, B ou C.");
}