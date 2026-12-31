//Leia os dados de um pedido: nome do cliente, nome de dois produtos, quantidade e preço de cada produto, taxa de entrega e percentual de desconto. 
// Calcule subtotal, desconto, entrega e total e apresente tudo em um painel textual com título, separadores, alinhamento e valores formatados em reais.

import {input} from '@inquirer/prompts';

let nomeCliente = await input({ message: 'Digite o nome do cliente: ' });
let produto1 = await input({ message: 'Digite o nome do primeiro produto: ' });
let quantidade1 = parseInt(await input({ message: 'Digite a quantidade do primeiro produto: ' }));
let preco1 = parseFloat(await input({ message: 'Digite o preço do primeiro produto: ' }));

let produto2 = await input({ message: 'Digite o nome do segundo produto: ' });
let quantidade2 = parseInt(await input({ message: 'Digite a quantidade do segundo produto: ' }));
let preco2 = parseFloat(await input({ message: 'Digite o preço do segundo produto: ' }));

let taxaEntrega = parseFloat(await input({ message: 'Digite a taxa de entrega (em reais): ' }));
let percentualDesconto = parseFloat(await input({ message: 'Digite o percentual de desconto (em %): ' }));

let subtotal = (quantidade1 * preco1) + (quantidade2 * preco2);
let desconto = subtotal * (percentualDesconto / 100);
let total = subtotal - desconto + taxaEntrega;

const painel = `
╔══════════════════════════════════════════════════╗
║                 [PEDIDO DE COMPRA]               ║
╠══════════════════════════════════════════════════╣
║Cliente: ${nomeCliente}║
╠══════════════════════════════════════════════════╣
║ Produto         Quantidade     Preço Unitário    ║
║${produto1}           ${quantidade1}               ${preco1}║ 
╠══════════════════════════════════════════════════╣
║${produto2}               ${quantidade2}             ${preco2}║
╠══════════════════════════════════════════════════╣
║Subtotal:                        ${subtotal.toFixed(2)}║
║Desconto (${percentualDesconto}%):                                  ${desconto.toFixed(2)}║
║Taxa de Entrega:                                           ${taxaEntrega.toFixed(2)}║
╠══════════════════════════════════════════════════╣
║Total:                                      ${total.toFixed(2)}║
╚══════════════════════════════════════════════════╝
`;

console.log(painel);