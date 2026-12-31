import { input } from "@inquirer/prompts";

let quantidade: number = Number(await input({message:'Insira a quantidade de produtos: '}));
let precoUnitario: number = Number(await input({message:'Insira o preço unitário do produto: '}));
let percentualDesconto: number = Number(await input({message:'Insira o percentual de desconto (em %): '}));
let taxaEntrega: number = Number(await input({message:'Insira a taxa de entrega: '}));
let valorPago: number = Number(await input({message:'Insira o valor pago pelo cliente: '}));

let subtotal = quantidade * precoUnitario;
let desconto = subtotal * (percentualDesconto / 100);
let totalCompra = subtotal - desconto + taxaEntrega;
let troco = valorPago - totalCompra;

let barraSuperior = 40;
let barraInferior = barraSuperior;
let linhaSuperior = '+' + '-'.repeat(barraSuperior) + '+';
let linhaInferior = '+' + '-'.repeat(barraInferior) + '+';

let resumo = `${linhaSuperior}
| Quantidade            : ${quantidade.toString().padStart(barraSuperior - 26)} |
| Preço unitário        : ${precoUnitario.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).padStart(barraSuperior - 26)} |
| Percentual de desconto: ${percentualDesconto.toFixed(2).padStart(barraSuperior - 28)} % |
| Taxa de entrega       : ${taxaEntrega.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).padStart(barraSuperior - 26)} |
| Subtotal              : ${subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).padStart(barraSuperior - 26)} |
| Desconto              : ${desconto.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).padStart(barraSuperior - 26)} |
| Total da compra       : ${totalCompra.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).padStart(barraSuperior - 26)} |
| Troco                 : ${troco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }).padStart(barraSuperior - 26)} |
${linhaInferior}`;

console.log(resumo);