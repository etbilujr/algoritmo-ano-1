import { lerInteiro, lerNumero } from "./entrada.js";
import { calcularPercentual, calcularVariacao } from "./financeiro.js";

const quantidade = await lerInteiro("Digite a quantidade de meses: ", 1, Infinity);
const vendas: number[] = [];
let total = 0;

for (let i = 0; i < quantidade; i++) {
    const valor = await lerNumero(`Digite as vendas do mês ${i + 1}: `, 0, Infinity);
    vendas.push(valor);
    total += valor;
}

console.log("\n===== VARIAÇÕES ENTRE MESES =====");

if (vendas.length < 2) {
    console.log("São necessários pelo menos dois meses para calcular variações.");
}

for (let i = 1; i < vendas.length; i++) {
    try {
        const variacao = calcularVariacao(vendas[i - 1], vendas[i]);
        console.log(`Mês ${i} para mês ${i + 1}: ${variacao.toFixed(2)}%`);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Mês ${i} para mês ${i + 1}: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}

console.log("\n===== PARTICIPAÇÃO NO TOTAL =====");
for (let i = 0; i < vendas.length; i++) {
    try {
        const participacao = calcularPercentual(vendas[i], total);
        console.log(`Mês ${i + 1}: ${participacao.toFixed(2)}%`);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Mês ${i + 1}: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}
