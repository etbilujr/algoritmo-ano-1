import { lerInteiro, lerNumero } from "./entrada.js";
import { somarColuna, somarLinha } from "./matrizes.js";

const lojas = await lerInteiro("Digite a quantidade de lojas: ", 1, Infinity);
const meses = await lerInteiro("Digite a quantidade de meses: ", 1, Infinity);

const vendas: number[][] = [];

for (let l = 0; l < lojas; l++) {
    const linha: number[] = [];

    for (let m = 0; m < meses; m++) {
        linha.push(await lerNumero(`Loja ${l}, mês ${m + 1} - vendas: `, 0, Infinity));
    }

    vendas.push(linha);
}

try {
    const totaisLojas: number[] = [];
    const totaisMeses: number[] = [];

    for (let l = 0; l < lojas; l++) {
        totaisLojas.push(somarLinha(vendas, l));
    }

    for (let m = 0; m < meses; m++) {
        totaisMeses.push(somarColuna(vendas, m));
    }

    console.log("\n===== TOTAL POR LOJA =====");
    for (let l = 0; l < totaisLojas.length; l++) {
        console.log(`Loja ${l}: R$ ${totaisLojas[l].toFixed(2)}`);
    }

    console.log("\n===== TOTAL POR MÊS =====");
    for (let m = 0; m < totaisMeses.length; m++) {
        console.log(`Mês ${m + 1}: R$ ${totaisMeses[m].toFixed(2)}`);
    }

    let maior = totaisLojas[0];

    for (let l = 0; l < totaisLojas.length; l++) {
        if (totaisLojas[l] > maior) {
            maior = totaisLojas[l];
        }
    }

    const melhores: number[] = [];

    for (let l = 0; l < totaisLojas.length; l++) {
        if (totaisLojas[l] === maior) {
            melhores.push(l);
        }
    }

    console.log("\n===== RESUMO =====");
    console.log(`Loja(s) com maior total (R$ ${maior.toFixed(2)}): ${melhores.join(", ")}`);
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
