import { lerLinha } from "./entrada.js";
import { lerTexto, mesmoCaminho } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { ErroDados, validarTexto } from "./validacao.js";
import { gerarCsv, lerCsv } from "./csv.js";

function carregarCatalogo(texto: string, nomeArquivo: string): string[][] {
    const registros = lerCsv(texto, ["codigo", "nome"]);
    const catalogo: string[][] = [];

    for (let i = 0; i < registros.length; i++) {
        let codigo = "";
        let nome = "";

        try {
            codigo = validarTexto(registros[i][0], "codigo");
            nome = validarTexto(registros[i][1], "nome");
        } catch (erro) {
            if (erro instanceof ErroDados) {
                throw new ErroDados(`${nomeArquivo}, linha ${i + 2}: ${erro.message}`);
            }
            throw erro;
        }

        for (let j = 0; j < catalogo.length; j++) {
            if (catalogo[j][0].toLowerCase() === codigo.toLowerCase()) {
                throw new ErroDados(`${nomeArquivo}, linha ${i + 2}: código "${codigo}" repetido (já aparece na linha ${j + 2}).`);
            }
        }

        catalogo.push([codigo, nome]);
    }

    return catalogo;
}

const caminho1 = await lerLinha("Digite o caminho do primeiro catálogo CSV: ");
const caminho2 = await lerLinha("Digite o caminho do segundo catálogo CSV: ");
let saida = "";

while (true) {
    saida = await lerLinha("Digite o caminho do CSV de saída: ");

    if (mesmoCaminho(saida, caminho1) || mesmoCaminho(saida, caminho2)) {
        console.log("Erro: a saída não pode ser um dos arquivos de entrada. Tente novamente.");
        continue;
    }
    break;
}

let operacao = "leitura";

try {
    const catalogo1 = carregarCatalogo(await lerTexto(caminho1), "Primeiro catálogo");
    const catalogo2 = carregarCatalogo(await lerTexto(caminho2), "Segundo catálogo");
    const comuns: string[][] = [];

    for (let i = 0; i < catalogo1.length; i++) {
        for (let j = 0; j < catalogo2.length; j++) {
            if (catalogo1[i][0].toLowerCase() === catalogo2[j][0].toLowerCase()) {
                comuns.push([catalogo1[i][0], catalogo1[i][1]]);
            }
        }
    }

    console.log("\n===== REGISTROS PRESENTES NOS DOIS CATÁLOGOS =====");

    if (comuns.length === 0) {
        console.log("A interseção está vazia (o CSV de saída terá só o cabeçalho).");
    } else {
        for (let i = 0; i < comuns.length; i++) {
            console.log(`${comuns[i][0]} - ${comuns[i][1]}`);
        }
    }

    operacao = "escrita";
    await gravarComConfirmacao(saida, gerarCsv(["codigo", "nome"], comuns));
} catch (erro) {
    tratarErro(erro, operacao);
}
