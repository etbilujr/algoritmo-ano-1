import { lerInteiro, lerLinha } from "./entrada.js";
import { dividirLinhas, lerTexto } from "./arquivos.js";
import { tratarErro } from "./erros.js";

class ErroLinhaInvalida extends Error {
    constructor(linha: number, motivo: string) {
        super(`Linha ${linha}: ${motivo}`);
        this.name = "ErroLinhaInvalida";
    }
}

class ErroPosicaoInexistente extends Error {
    constructor(posicao: number, tamanho: number) {
        super(`A posição ${posicao} não existe (o array tem ${tamanho} valor(es)).`);
        this.name = "ErroPosicaoInexistente";
    }
}

function converterValores(linhas: string[]): number[] {
    const valores: number[] = [];

    for (let i = 0; i < linhas.length; i++) {
        const texto = linhas[i].trim();

        if (texto === "") {
            throw new ErroLinhaInvalida(i + 1, "linha vazia.");
        }

        const valor = Number(texto);

        if (!Number.isFinite(valor)) {
            throw new ErroLinhaInvalida(i + 1, `"${texto}" não é um número finito.`);
        }

        valores.push(valor);
    }

    return valores;
}

function obterValor(valores: number[], posicao: number): number {
    if (!Number.isInteger(posicao) || posicao < 0 || posicao >= valores.length) {
        throw new ErroPosicaoInexistente(posicao, valores.length);
    }

    return valores[posicao];
}

const caminho = await lerLinha("Digite o caminho do arquivo de valores: ");
const posicao = await lerInteiro("Digite a posição para consulta: ", -Infinity, Infinity);

try {
    const valores = converterValores(dividirLinhas(await lerTexto(caminho)));
    const valor = obterValor(valores, posicao);

    console.log(`\nValor na posição ${posicao}: ${valor}`);
} catch (erro) {
    if (erro instanceof ErroLinhaInvalida || erro instanceof ErroPosicaoInexistente) {
        console.log(`Erro: ${erro.message}`);
    } else {
        tratarErro(erro, "leitura");
    }
}
