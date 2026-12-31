//Solicite uma quantidade de itens entre 1 e 500 e repita a leitura enquanto o valor não for inteiro
//ou estiver fora do intervalo. Depois de obter um valor válido, leia o preço unitário e calcule o
//subtotal, o desconto progressivo (5% para 10 a 49 itens; 12% para 50 ou mais) e o total do pedido.

import { input } from "@inquirer/prompts";

let quantidade = 0;
let valido = false;
let precoUnitario = 0;
let subtotal = 0;
let total = 0;
let desconto = 0;

while (!valido) {
    quantidade = Number(await input({ message: "Digite a quantidade de itens (1-500): " }));
    if (Number.isInteger(quantidade) && quantidade >= 1 && quantidade <= 500) {
        valido = true;
    } else {
        console.log("Erro: a quantidade deve ser um número inteiro entre 1 e 500.");
    }
}

while (true) {
    precoUnitario = Number(await input({ message: "Digite o preço unitário do item: " }));
    if (precoUnitario > 0) {
        break;
    } else {
        console.log("Erro: o preço unitário deve ser um número positivo.");
    }
}

subtotal = quantidade * precoUnitario;

if (quantidade >= 10 && quantidade <= 49) {
    desconto = 0.05;
} else if (quantidade >= 50) {
    desconto = 0.12;
}

total = subtotal - (subtotal * desconto);
console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
console.log(`Desconto: R$ ${ (subtotal * desconto).toFixed(2) }`);
console.log(`Total: R$ ${total.toFixed(2)}`);