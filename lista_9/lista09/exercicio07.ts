import { open, type FileHandle } from "node:fs/promises";
import { lerLinha, lerNumero } from "./entrada.js";
import { dividirLinhas } from "./arquivos.js";
import { tratarErro } from "./erros.js";
import { prefixarLinha, validarNumero } from "./validacao.js";

const caminho = await lerLinha("Digite o caminho do arquivo de temperaturas: ");
const limite = await lerNumero("Digite o limite de alerta (-30 a 60): ", -30, 60);

let arquivo: FileHandle | undefined;

try {
    arquivo = await open(caminho, "r");
    const linhas = dividirLinhas(await arquivo.readFile("utf-8"));
    const temperaturas: number[] = [];
    let soma = 0;

    for (let i = 0; i < linhas.length; i++) {
        try {
            const temperatura = validarNumero(linhas[i], -30, 60, "temperatura");
            temperaturas.push(temperatura);
            soma += temperatura;
        } catch (erro) {
            prefixarLinha(erro, i + 1);
        }
    }

    console.log("\n===== RESUMO =====");

    if (temperaturas.length === 0) {
        console.log("O arquivo não possui temperaturas: a média não foi calculada.");
    } else {
        console.log(`Média: ${(soma / temperaturas.length).toFixed(2)} °C`);
        console.log(`\nLinhas acima de ${limite} °C:`);
        let acima = 0;

        for (let i = 0; i < temperaturas.length; i++) {
            if (temperaturas[i] > limite) {
                acima++;
                console.log(`Linha ${i + 1}: ${temperaturas[i]} °C`);
            }
        }

        if (acima === 0) {
            console.log("Nenhuma linha acima do limite.");
        }
    }
} catch (erro) {
    tratarErro(erro, "leitura");
} finally {
    if (arquivo !== undefined) {
        await arquivo.close();
    }
}
