import { lerLinha } from "./entrada.js";
import { dividirLinhas, lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { prefixarLinha } from "./validacao.js";
import { normalizarNome, nomesUnicos } from "./nomes.js";

const caminho = await lerLinha("Digite o caminho do arquivo de nomes de produtos: ");

try {
    const linhas = dividirLinhas(await lerTexto(caminho));
    const normalizados: string[] = [];

    for (let i = 0; i < linhas.length; i++) {
        try {
            normalizados.push(normalizarNome(linhas[i]));
        } catch (erro) {
            prefixarLinha(erro, i + 1);
        }
    }

    console.log("\n===== NOMES NORMALIZADOS =====");

    if (normalizados.length === 0) {
        console.log("O arquivo não possui nomes.");
    } else {
        for (let i = 0; i < normalizados.length; i++) {
            console.log(`${i + 1}. ${normalizados[i]}`);
        }
    }

    console.log("\n===== DUPLICATAS =====");

    if (nomesUnicos(normalizados)) {
        console.log("Não existem nomes duplicados.");
    } else {
        console.log("Existem nomes duplicados:");
        const mostrados: string[] = [];

        for (let i = 0; i < normalizados.length; i++) {
            let repetido = false;

            for (let j = 0; j < normalizados.length; j++) {
                if (j !== i && normalizados[j] === normalizados[i]) {
                    repetido = true;
                }
            }

            if (repetido && !mostrados.includes(normalizados[i])) {
                mostrados.push(normalizados[i]);
                console.log(`- ${normalizados[i]}`);
            }
        }
    }
} catch (erro) {
    tratarErro(erro, "leitura");
}
