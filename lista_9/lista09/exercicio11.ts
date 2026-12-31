import { lerLinha } from "./entrada.js";
import { lerTexto } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";
import { gerarCsv, lerCsv } from "./csv.js";
import { prefixarLinha, validarEmail, validarTexto } from "./validacao.js";

const caminho = await lerLinha("Digite o caminho do cadastro CSV (nome;email): ");
const cabecalho = ["nome", "email"];
let operacao = "leitura";

try {
    const registros = lerCsv(await lerTexto(caminho), cabecalho);
    const cadastro: string[][] = [];

    for (let i = 0; i < registros.length; i++) {
        try {
            cadastro.push([validarTexto(registros[i][0], "nome"), validarEmail(registros[i][1], "email")]);
        } catch (erro) {
            prefixarLinha(erro, i + 2);
        }
    }

    console.log(`Quantidade de registros válidos: ${cadastro.length}`);

    operacao = "escrita";
    await gravarComConfirmacao(caminho, gerarCsv(cabecalho, cadastro));
} catch (erro) {
    tratarErro(erro, operacao);
}
