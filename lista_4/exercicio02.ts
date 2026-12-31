import { input } from "@inquirer/prompts";

let estoque: number = Number(await input({message:'Insira a quantidade em estoque: '}));
let venda: number = Number(await input({message:'Insira a quantidade solicitada: '}));

if(venda>estoque){
    console.log(`Estoque insuficiente.`)
}
else{console.log(`Quantidade disponível.`)
};