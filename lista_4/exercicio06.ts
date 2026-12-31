import { input } from "@inquirer/prompts";

let total: number = Number(await input({message:'Insira o total da compra: '}));
let pago: number = Number(await input({message:'Insira o total pago: '}));

if(total <= pago){
    console.log(`Troco: R$ ${pago-total}`)
}
else{
    console.log(`Quantia faltante: R$ ${total-pago}`)
}