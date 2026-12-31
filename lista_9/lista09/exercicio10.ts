import { confirmar, lerLinha } from "./entrada.js";
import { dividirLinhas, existeArquivo, gravarTexto, lerTexto, mesmoCaminho } from "./arquivos.js";
import { tratarErro } from "./erros.js";

const origem = await lerLinha("Digite o caminho do arquivo de origem: ");
let destino = "";

while (true) {
    destino = await lerLinha("Digite o caminho do arquivo de destino: ");

    if (mesmoCaminho(origem, destino)) {
        console.log("Erro: o destino não pode ser o próprio arquivo de origem. Tente novamente.");
        continue;
    }
    break;
}

const palavra = await lerLinha("Digite a palavra a procurar: ");
let operacao = "leitura";

try {
    const linhas = dividirLinhas(await lerTexto(origem));
    const copiadas: string[] = [];

    for (let i = 0; i < linhas.length; i++) {
        if (linhas[i].toLowerCase().includes(palavra.toLowerCase())) {
            copiadas.push(linhas[i]);
        }
    }

    if (copiadas.length === 0) {
        console.log(`Nenhuma linha contém "${palavra}": o destino não foi gravado.`);
    } else {
        operacao = "escrita";
        let gravar = true;

        if (await existeArquivo(destino)) {
            gravar = await confirmar(`O arquivo "${destino}" já existe. Deseja substituí-lo? (S/N): `);
        }

        if (gravar) {
            await gravarTexto(destino, copiadas.join("\n") + "\n");
            console.log(`${copiadas.length} linha(s) copiada(s) para "${destino}".`);
        } else {
            console.log("Substituição recusada: o destino não foi alterado.");
        }
    }
} catch (erro) {
    tratarErro(erro, operacao);
}

