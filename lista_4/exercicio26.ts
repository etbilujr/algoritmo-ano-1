import {input} from '@inquirer/prompts';

let descricao:string = await input({message: "Digite a descrição do produto: "});
let precoUnitario:number = Number(await input({message: "Digite o preço unitário do produto: "}));
let quantidadeSolicitada:number = Number(await input({message: "Digite a quantidade solicitada do produto: "}));
let quantidadeEstoque:number = Number(await input({message: "Digite a quantidade em estoque do produto: "}));

let descricaoValida:boolean = descricao.trim().length > 0;
let precoValido:boolean = precoUnitario > 0;
let quantidadeValida:boolean = quantidadeSolicitada > 0;
let estoqueValido:boolean = quantidadeSolicitada <= quantidadeEstoque && quantidadeEstoque > 0;

let podeVender:boolean = descricaoValida && precoValido && quantidadeValida && estoqueValido;

let largura = Math.max(descricao.length, 50);
let linhaSuperior ='╔' + '═'.repeat(largura) + '╗';
let linhaInferior ='╚' + '═'.repeat(largura) + '╝';

if(podeVender){
    console.log(linhaSuperior);
    console.log(`║ Descrição: ${descricao.padEnd(largura - 13)} ║`);
    console.log(`║ Preço Unitário: R$ ${precoUnitario.toFixed(2).padEnd(largura - 19)} ║`);
    console.log(`║ Quantidade Solicitada: ${quantidadeSolicitada.toString().padEnd(largura - 27)} ║`);
    console.log(`║ Quantidade em Estoque: ${quantidadeEstoque.toString().padEnd(largura - 27)} ║`);
    console.log(`║ Total da Venda: R$ ${(precoUnitario * quantidadeSolicitada).toFixed(2).padEnd(largura - 17)} ║`);
    console.log(linhaInferior);
    console.log("Venda realizada com sucesso!");
}
else if(!descricaoValida){
    console.log("Não é possível realizar a venda. Motivo: descrição inválida.");
}
else if(!precoValido){
    console.log("Não é possível realizar a venda. Motivo: preço unitário inválido.");
}
else if(!quantidadeValida){
    console.log("Não é possível realizar a venda. Motivo: quantidade solicitada inválida.");
}
else if(!estoqueValido){
    console.log("Não é possível realizar a venda. Motivo: quantidade em estoque insuficiente.");
};