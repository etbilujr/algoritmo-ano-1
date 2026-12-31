import { input } from "@inquirer/prompts";

let produto = await input ({message:'Descrição do produto: '});
let quantidade: number = Number (await input ({message:'Quantidade: '}));
let valoruni: number = Number (await input ({message:'Preço unitário: '}));
let desconto: number = Number (await input ({message:'Percentual de desconto: '}));

const subtotal = quantidade * valoruni;
const valordesconto = subtotal * (desconto/100);
const total = subtotal - valordesconto;
const linha = "-----------------------------------------------"; //47

const maxlen = 40;
const padString = " ";

console.log(`${linha}
            *RECIBO DE VENDA*
${linha}
PRODUTO: ${produto.padStart(37,padString).slice(0,maxlen)}
QUANTIDADE: ${String(quantidade).padStart(34,padString).slice(0,maxlen)}
VALOR UNITÁRIO: ${String(valoruni).padStart(30,padString).slice(0,maxlen)}
${linha}
SUBTOTAL: ${String(subtotal).padStart(36,padString).slice(0,maxlen)}
DESCONTO: ${String(valordesconto).padStart(36,padString).slice(0,maxlen)}
TOTAL FINAL: ${String(total).padStart(33,padString).slice(0,maxlen)}
${linha}
            *VOLTE SEMPRE*
    `);