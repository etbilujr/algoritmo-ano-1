import { lerInteiro, lerNumero, lerTexto } from "./entrada.js";
import { calcularPercentual } from "./financeiro.js";
import { classificarDesempenho, gerarBarra } from "./indicadores.js";

const quantidade = await lerInteiro("Digite a quantidade de itens: ", 1, Infinity);
const resultados: string[][] = [];
let maiorNome = 4;

for (let i = 0; i < quantidade; i++) {
    const nome = await lerTexto(`Digite o nome do item ${i + 1}: `);
    const realizado = await lerNumero(`Digite o valor realizado de "${nome}": `, 0, Infinity);
    let meta = 0;

    while (true) {
        meta = await lerNumero(`Digite a meta de "${nome}" (positiva): `, 0, Infinity);

        if (meta === 0) {
            console.log("Erro: a meta deve ser positiva. Tente novamente.");
            continue;
        }
        break;
    }

    try {
        const percentual = calcularPercentual(realizado, meta);
        const classificacao = classificarDesempenho(percentual);
        let simbolos = Math.floor(percentual / 10);

        if (simbolos > 20) {
            simbolos = 20;
        }

        resultados.push([nome, `${percentual.toFixed(1)}%`, classificacao, gerarBarra(simbolos, "✩")]);

        if (nome.length > maiorNome) {
            maiorNome = nome.length;
        }
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Item "${nome}" ignorado: ${erro.message}`);
        } else {
            throw erro;
        }
    }
}

console.log("\n===== DESEMPENHO =====");

if (resultados.length === 0) {
    console.log("Nenhum item válido para exibir.");
} else {
    console.log(`╔${gerarBarra(maiorNome + 2, "═")}╦${gerarBarra(12, "═")}╦${gerarBarra(15, "═")}╗`);
    console.log(`║ ${"Nome".padEnd(maiorNome)} ║ ${"Realizado".padEnd(10)} ║ ${"Classificação".padEnd(13)} ║ Barra (✩ = 10 pontos)`);
    console.log(`╠${gerarBarra(maiorNome + 2, "═")}╬${gerarBarra(12, "═")}╬${gerarBarra(15, "═")}╣`);

    for (let i = 0; i < resultados.length; i++) {
        console.log(`║ ${resultados[i][0].padEnd(maiorNome)} ║ ${resultados[i][1].padEnd(10)} ║ ${resultados[i][2].padEnd(13)} ║ ${resultados[i][3]}`);
    }

    console.log(`╚${gerarBarra(maiorNome + 2, "═")}╩${gerarBarra(12, "═")}╩${gerarBarra(15, "═")}╝`);
}
