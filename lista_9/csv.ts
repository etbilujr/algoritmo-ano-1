import { dividirLinhas } from "./arquivos.js";
import { ErroDados } from "./validacao.js";

export function validarCampoCsv(campo: string, descricao: string): void {
    if (campo.includes(";")) {
        throw new ErroDados(`${descricao}: o campo não pode conter ponto e vírgula (;).`);
    }

    if (campo.includes("\"")) {
        throw new ErroDados(`${descricao}: o campo não pode conter aspas.`);
    }

    if (campo.includes("\n") || campo.includes("\r")) {
        throw new ErroDados(`${descricao}: o campo não pode conter quebras de linha.`);
    }
}

export function lerCsv(texto: string, cabecalho: string[]): string[][] {
    const linhas = dividirLinhas(texto);

    if (linhas.length === 0) {
        throw new ErroDados("O arquivo CSV está vazio: falta o cabeçalho.");
    }

    const esperado = cabecalho.join(";");

    if (linhas[0] !== esperado) {
        throw new ErroDados(`Linha 1: cabeçalho inválido. Esperado "${esperado}", encontrado "${linhas[0]}".`);
    }

    const registros: string[][] = [];

    for (let i = 1; i < linhas.length; i++) {
        const numero = i + 1;

        if (linhas[i].includes("\"")) {
            throw new ErroDados(`Linha ${numero}: aspas não são permitidas no CSV.`);
        }

        if (linhas[i].trim() === "") {
            throw new ErroDados(`Linha ${numero}: linha vazia.`);
        }

        const campos = linhas[i].split(";");

        if (campos.length !== cabecalho.length) {
            throw new ErroDados(`Linha ${numero}: esperados ${cabecalho.length} campos, encontrados ${campos.length}.`);
        }

        registros.push(campos);
    }

    return registros;
}

export function gerarCsv(cabecalho: string[], linhas: string[][]): string {
    for (let j = 0; j < cabecalho.length; j++) {
        validarCampoCsv(cabecalho[j], `Cabeçalho, campo ${j + 1}`);
    }

    let texto = cabecalho.join(";") + "\n";

    for (let i = 0; i < linhas.length; i++) {
        if (linhas[i].length !== cabecalho.length) {
            throw new ErroDados(`Linha ${i + 2}: esperados ${cabecalho.length} campos, encontrados ${linhas[i].length}.`);
        }

        for (let j = 0; j < linhas[i].length; j++) {
            validarCampoCsv(linhas[i][j], `Linha ${i + 2}, campo ${j + 1}`);
        }

        texto += linhas[i].join(";") + "\n";
    }

    return texto;
}
