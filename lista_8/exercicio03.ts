import { lerInteiro, lerNumero } from "./entrada.js";

function calcularSubtotal(preco: number, quantidade: number): number {
    return preco * quantidade;
}

function calcularDescontoEmReais(subtotal: number, percentual: number): number {
    return subtotal * (percentual / 100);
}

function calcularTotal(subtotal: number, desconto: number): number {
    return subtotal - desconto;
}

const preco = await lerNumero("Digite o preço unitário: ", 0, Infinity);
const quantidade = await lerInteiro("Digite a quantidade: ", 1, Infinity);
const percentual = await lerNumero("Digite o percentual de desconto (0 a 100): ", 0, 100);
const orcamento = await lerNumero("Digite o orçamento disponível: ", 0, Infinity);

const subtotal = calcularSubtotal(preco, quantidade);
const desconto = calcularDescontoEmReais(subtotal, percentual);
const total = calcularTotal(subtotal, desconto);

console.log("\n===== RESUMO =====");
console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
console.log(`Desconto: R$ ${desconto.toFixed(2)}`);
console.log(`Total: R$ ${total.toFixed(2)}`);

if (orcamento >= total) {
    console.log(`O orçamento cobre a compra e sobram R$ ${(orcamento - total).toFixed(2)}.`);
} else {
    console.log(`O orçamento não cobre a compra e faltam R$ ${(total - orcamento).toFixed(2)}.`);
}
