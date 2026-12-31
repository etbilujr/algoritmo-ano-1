import { input } from "@inquirer/prompts";

const nome = await input({ message: "Digite o nome do cliente:" });
const numeroPedido = await input({ message: "Digite o número do pedido:" });
const statusPedido = await input({ message: "Digite o status do pedido:" });

const mensagemSucesso = `Olá, ${nome}! O pedido #${numeroPedido} está ${statusPedido}.`;
console.log(mensagemSucesso);