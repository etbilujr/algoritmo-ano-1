import { existeArquivo, gravarTexto } from "./arquivos.js";
import { confirmar } from "./entrada.js";

export async function gravarComConfirmacao(caminho: string, conteudo: string): Promise<boolean> {
    if (await existeArquivo(caminho)) {
        const substituir = await confirmar(`O arquivo "${caminho}" já existe. Deseja substituí-lo? (S/N): `);

        if (!substituir) {
            console.log("Substituição recusada: o arquivo não foi alterado.");
            return false;
        }
    }

    await gravarTexto(caminho, conteudo);
    console.log(`Arquivo gravado: ${caminho}`);
    return true;
}
