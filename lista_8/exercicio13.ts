import { lerInteiro, lerNumero } from "./entrada.js";
import { calcularMedia, somar } from "./colecoes.js";

const dias = await lerInteiro("Digite a quantidade de dias: ", 1, Infinity);
const gastos: number[] = [];

for (let i = 0; i < dias; i++) {
    gastos.push(await lerNumero(`Digite o gasto do dia ${i + 1}: `, 0, Infinity));
}

try {
    const total = somar(gastos);
    const media = calcularMedia(gastos);
    const acima = gastos.filter((gasto) => gasto > media);

    console.log("\n===== RESUMO =====");
    console.log(`Total: R$ ${total.toFixed(2)}`);
    console.log(`Média: R$ ${media.toFixed(2)}`);

    if (acima.length > 0) {
        console.log(`Gastos acima da média: ${acima.join(", ")}`);
    } else {
        console.log("Nenhum gasto ficou acima da média.");
    }
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
