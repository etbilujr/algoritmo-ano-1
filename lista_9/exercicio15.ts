import { lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { lerCsv } from "./csv.js";
import { prefixarLinha, validarInteiro, validarTexto } from "./validacao.js";
import { somarColuna, somarLinha } from "./matrizes.js";

const caminho = await lerLinha("Digite o caminho do CSV (produto;p1;p2;p3): ");

try {
    const registros = lerCsv(await lerTexto(caminho), ["produto", "p1", "p2", "p3"]);
    const produtos: string[] = [];
    const matriz: number[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            produtos.push(validarTexto(registros[i][0], "produto"));
            matriz.push([
                validarInteiro(registros[i][1], 0, Infinity, "p1"),
                validarInteiro(registros[i][2], 0, Infinity, "p2"),
                validarInteiro(registros[i][3], 0, Infinity, "p3")
            ]);
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    if (matriz.length === 0) {
        console.log("O arquivo não possui produtos.");
    } else {
        console.log("\n===== TOTAL POR PRODUTO =====");
        for (let i = 0; i < produtos.length; i++) {
            console.log(`${produtos[i]}: ${somarLinha(matriz, i)}`);
        }

        console.log("\n===== TOTAL POR PERÍODO =====");
        for (let j = 0; j < 3; j++) {
            console.log(`p${j + 1}: ${somarColuna(matriz, j)}`);
        }
    }
} catch (erro) {
    tratarErro(erro, "leitura");
}
