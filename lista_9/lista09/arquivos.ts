import { access, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

export async function lerTexto(caminho: string): Promise<string> {
    return await readFile(caminho, "utf-8");
}

export async function gravarTexto(caminho: string, conteudo: string): Promise<void> {
    await writeFile(caminho, conteudo, "utf-8");
}

export function ehErroDeArquivo(erro: unknown): erro is Error & { code: string; path?: string } {
    return erro instanceof Error && "code" in erro && typeof erro.code === "string";
}

export function ehArquivoInexistente(erro: unknown): boolean {
    return ehErroDeArquivo(erro) && erro.code === "ENOENT";
}

export async function existeArquivo(caminho: string): Promise<boolean> {
    try {
        await access(caminho);
        return true;
    } catch (erro) {
        if (ehArquivoInexistente(erro)) {
            return false;
        }
        throw erro;
    }
}

export function mesmoCaminho(a: string, b: string): boolean {
    return resolve(a) === resolve(b);
}

export function dividirLinhas(texto: string): string[] {
    let conteudo = texto;

    if (conteudo.length > 0 && conteudo.charCodeAt(0) === 0xfeff) {
        conteudo = conteudo.substring(1);
    }

    if (conteudo === "") {
        return [];
    }

    const linhas = conteudo.split("\n");

    if (linhas[linhas.length - 1] === "") {
        linhas.pop();
    }

    for (let i = 0; i < linhas.length; i++) {
        if (linhas[i].endsWith("\r")) {
            linhas[i] = linhas[i].substring(0, linhas[i].length - 1);
        }
    }

    return linhas;
}

export function mensagemErroArquivo(erro: unknown, operacao: string): string {
    if (!ehErroDeArquivo(erro)) {
        return "erro desconhecido ao acessar arquivo.";
    }

    const alvo = erro.path === undefined ? "o arquivo" : `"${erro.path}"`;

    if (erro.code === "ENOENT") {
        if (operacao === "escrita") {
            return `a pasta de destino não existe (${alvo}).`;
        }
        return `arquivo inexistente: ${alvo}.`;
    }

    if (erro.code === "EACCES" || erro.code === "EPERM") {
        if (operacao === "escrita") {
            return `sem permissão para gravar em ${alvo}.`;
        }
        return `sem permissão para ler ${alvo}.`;
    }

    if (erro.code === "EISDIR") {
        return `${alvo} é uma pasta, não um arquivo.`;
    }

    return `falha de ${operacao} em ${alvo}: ${erro.message}`;
}
