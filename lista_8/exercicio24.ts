import { lerInteiro, lerTexto } from "./entrada.js";

function procurarCodigo(codigos: string[], consulta: string, indice: number): number {
    if (indice >= codigos.length) {
        return -1;
    }

    if (codigos[indice].toLowerCase() === consulta.toLowerCase()) {
        return indice;
    }

    return procurarCodigo(codigos, consulta, indice + 1);
}

const quantidade = await lerInteiro("Digite a quantidade de produtos: ", 1, Infinity);
const codigos: string[] = [];

for (let i = 0; i < quantidade; i++) {
    while (true) {
        const codigo = await lerTexto(`Digite o código do produto ${i + 1}: `);
        let repetido = false;

        for (let j = 0; j < codigos.length; j++) {
            if (codigos[j].toLowerCase() === codigo.toLowerCase()) {
                repetido = true;
            }
        }

        if (repetido) {
            console.log("Erro: código repetido. Tente novamente.");
            continue;
        }

        codigos.push(codigo);
        break;
    }
}

const consulta = await lerTexto("Digite o código para consulta: ");
const posicao = procurarCodigo(codigos, consulta, 0);
let comparacoes = posicao + 1;

if (posicao === -1) {
    comparacoes = codigos.length;
}

console.log("\n===== RESULTADO =====");

if (posicao >= 0) {
    console.log(`Código "${codigos[posicao]}" encontrado na posição ${posicao}.`);
} else {
    console.log(`Código "${consulta}" não encontrado.`);
}

console.log(`Comparações realizadas: ${comparacoes}`);
