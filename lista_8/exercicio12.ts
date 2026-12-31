import { lerInteiro, lerNumero } from "./entrada.js";
import { aplicarDesconto, calcularSubtotal } from "./matematica.js";

const pedidos = await lerInteiro("Digite a quantidade de pedidos: ", 1, Infinity);

for (let i = 0; i < pedidos; i++) {
    console.log(`\n--- Pedido ${i + 1} ---`);
    const preco = await lerNumero("Digite o preço unitário: ", 0, Infinity);
    const quantidade = await lerInteiro("Digite a quantidade: ", 0, Infinity);
    const percentual = await lerNumero("Digite o percentual de desconto (0 a 100): ", 0, 100);

    try {
        const subtotal = calcularSubtotal(preco, quantidade);
        const total = aplicarDesconto(subtotal, percentual);

        console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
        console.log(`Desconto: R$ ${(subtotal - total).toFixed(2)}`);
        console.log(`Total: R$ ${total.toFixed(2)}`);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Pedido ${i + 1}: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}
