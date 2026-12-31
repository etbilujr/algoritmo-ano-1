import { input } from "@inquirer/prompts";

let preco: number = Number(await input({message:'Insira o preço do produto: '}));
let desconto: number = Number(await input({message:'Insira o percentual de desconto: '}));

let percentual = desconto>=0 && desconto<=100;

let valorFinal = preco-(preco*(desconto/100));

if(preco>0 && percentual){
    console.log(`Valor final: ${valorFinal}`)
}
else{
    console.log(`Dados inválidos.`)
};