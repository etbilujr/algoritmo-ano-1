import { lerInteiro, lerNumero } from "./entrada.js";
import { aplicarDesconto, calcularSubtotal } from "./matematica.js";
import { calcularMedia, somar } from "./colecoes.js";

const quantidade = await lerInteiro("Digite a quantidade de pedidos: ", 1, Infinity);
const pedidos: number[][] = [];

for (let i = 0; i < quantidade; i++) {
    console.log(`\n--- Pedido ${i + 1} ---`);
    const preco = await lerNumero("Digite o preço unitário: ", 0, Infinity);
    const quantidadePedido = await lerInteiro("Digite a quantidade: ", 0, Infinity);
    const desconto = await lerNumero("Digite o desconto (0 a 100): ", 0, 100);

    try {
        const subtotal = calcularSubtotal(preco, quantidadePedido);
        pedidos.push([i + 1, aplicarDesconto(subtotal, desconto)]);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Pedido ${i + 1} ignorado: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}

console.log("\n===== RESUMO =====");

if (pedidos.length === 0) {
    console.log("Nenhum pedido válido registrado.");
} else {
    try {
        const valores = pedidos.map((pedido) => pedido[1]);
        const total = somar(valores);
        const media = calcularMedia(valores);
        const acima = pedidos.filter((pedido) => pedido[1] > media);

        console.log(`Total: R$ ${total.toFixed(2)}`);
        console.log(`Média: R$ ${media.toFixed(2)}`);

        if (acima.length > 0) {
            console.log("Pedidos acima da média:");

            for (let i = 0; i < acima.length; i++) {
                console.log(`- Pedido ${acima[i][0]}: R$ ${acima[i][1].toFixed(2)}`);
            }
        } else {
            console.log("Nenhum pedido ficou acima da média.");
        }
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Erro: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}
