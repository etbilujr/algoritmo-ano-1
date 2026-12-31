import { lerLinha } from "./entrada.js";
import { dividirLinhas, lerTexto } from "./arquivos.js";
import { gravarComConfirmacao } from "./saida.js";
import { tratarErro } from "./erros.js";

const nome = await lerLinha("Digite o nome da pessoa: ");
const setor = await lerLinha("Digite o setor: ");
const mensagem = await lerLinha("Digite a mensagem de atendimento: ");
const caminho = await lerLinha("Digite o caminho do arquivo de texto: ");

let operacao = "escrita";

try {
    const gravou = await gravarComConfirmacao(caminho, `${nome}\n${setor}\n${mensagem}\n`);

    if (gravou) {
        operacao = "leitura";
        const linhas = dividirLinhas(await lerTexto(caminho));

        console.log("\n===== CONTEÚDO DO ARQUIVO =====");
        for (let i = 0; i < linhas.length; i++) {
            console.log(`${i + 1}: ${linhas[i]}`);
        }
    } else {
        console.log("Gravação cancelada: o conteúdo do arquivo não foi exibido.");
    }
} catch (erro) {
    tratarErro(erro, operacao);
}
