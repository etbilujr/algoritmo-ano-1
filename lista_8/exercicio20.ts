import { input } from "@inquirer/prompts";
import { calcularMedia, somar } from "./colecoes.js";

function converterLinha(linha: string): number[] {
    const trechos = linha.split(";");
    const valores: number[] = [];

    for (let i = 0; i < trechos.length; i++) {
        const trecho = trechos[i].trim();

        if (trecho === "") {
            continue;
        }

        const valor = Number(trecho);

        if (!Number.isFinite(valor)) {
            throw new RangeError(`Trecho inválido na posição ${i + 1}: "${trecho}".`);
        }

        valores.push(valor);
    }

    return valores;
}

let valores: number[] = [];

while (true) {
    const linha = await input({ message: "Digite os valores separados por ponto e vírgula: " });

    try {
        valores = converterLinha(linha);
    } catch (erro) {
        if (erro instanceof RangeError) {
            console.log(`Erro: ${erro.message} Tente novamente.`);
            continue;
        }
        throw erro;
    }

    if (valores.length === 0) {
        console.log("Erro: nenhum valor informado. Tente novamente.");
        continue;
    }
    break;
}

try {
    console.log("\n===== RESUMO =====");
    console.log(`Valores lidos: ${valores.join(", ")}`);
    console.log(`Soma: ${somar(valores)}`);
    console.log(`Média: ${calcularMedia(valores).toFixed(2)}`);
} catch (erro) {
    if (erro instanceof RangeError) {
        console.log(`Erro: ${erro.message}`);
    } else {
        throw erro;
    }
}
