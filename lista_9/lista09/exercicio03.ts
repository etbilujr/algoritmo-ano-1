import { lerLinha } from "./entrada.js";
import { dividirLinhas, ehArquivoInexistente, ehErroDeArquivo, lerTexto, mensagemErroArquivo } from "./arquivos.js";

const caminho = await lerLinha("Digite o caminho do arquivo de tarefas: ");
const palavra = await lerLinha("Digite a palavra para busca: ");

try {
    const linhas = dividirLinhas(await lerTexto(caminho));
    const encontradas: string[] = [];

    for (let i = 0; i < linhas.length; i++) {
        if (linhas[i].trim() !== "" && linhas[i].toLowerCase().includes(palavra.toLowerCase())) {
            encontradas.push(linhas[i]);
        }
    }

    console.log("\n===== RESULTADO DA BUSCA =====");

    if (encontradas.length === 0) {
        console.log(`Nenhuma tarefa contém a palavra "${palavra}".`);
    } else {
        console.log(`Tarefas que contêm "${palavra}": ${encontradas.length}`);

        for (let i = 0; i < encontradas.length; i++) {
            console.log(`${i + 1}. ${encontradas[i]}`);
        }
    }
} catch (erro) {
    if (ehArquivoInexistente(erro)) {
        console.log(`Erro: o arquivo "${caminho}" não existe.`);
    } else if (ehErroDeArquivo(erro)) {
        console.log(`Erro de leitura (outro problema, não é arquivo inexistente): ${mensagemErroArquivo(erro, "leitura")}`);
    } else {
        throw erro;
    }
}
