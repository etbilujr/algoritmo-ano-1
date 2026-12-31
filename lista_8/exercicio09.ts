import { lerInteiro, lerNumero } from "./entrada.js";

function somarDesde(valores: number[], indice: number): number {
    if (indice >= valores.length) {
        return 0;
    }

    return valores[indice] + somarDesde(valores, indice + 1);
}

const lojas = await lerInteiro("Digite a quantidade de lojas: ", 1, Infinity);
const dias = await lerInteiro("Digite a quantidade de dias: ", 1, Infinity);

const vendas: number[][] = [];

for (let l = 0; l < lojas; l++) {
    const linha: number[] = [];

    for (let d = 0; d < dias; d++) {
        linha.push(await lerNumero(`Loja ${l}, dia ${d + 1} - venda: `, 0, Infinity));
    }

    vendas.push(linha);
}

const totais: number[] = [];

for (let l = 0; l < vendas.length; l++) {
    totais.push(somarDesde(vendas[l], 0));
}

const totalGeral = somarDesde(totais, 0);
let maior = totais[0];

for (let l = 0; l < totais.length; l++) {
    if (totais[l] > maior) {
        maior = totais[l];
    }
}

const melhores: number[] = [];

for (let l = 0; l < totais.length; l++) {
    if (totais[l] === maior) {
        melhores.push(l);
    }
}

console.log("\n===== VENDA POR LOJA =====");
for (let l = 0; l < totais.length; l++) {
    console.log(`Loja ${l}: R$ ${totais[l].toFixed(2)}`);
}

console.log("\n===== RESUMO =====");
console.log(`Total geral: R$ ${totalGeral.toFixed(2)}`);
console.log(`Loja(s) com maior venda (R$ ${maior.toFixed(2)}): ${melhores.join(", ")}`);
