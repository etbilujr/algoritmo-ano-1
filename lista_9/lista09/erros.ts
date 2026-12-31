import { ehErroDeArquivo, mensagemErroArquivo } from "./arquivos.js";
import { ehErroPrevisto } from "./validacao.js";

export function tratarErro(erro: unknown, operacao: string): void {
    if (ehErroPrevisto(erro)) {
        console.log(`Erro: ${erro.message}`);
        return;
    }

    if (ehErroDeArquivo(erro)) {
        console.log(`Erro: ${mensagemErroArquivo(erro, operacao)}`);
        return;
    }

    throw erro;
}
