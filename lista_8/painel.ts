import { gerarBarra } from "./indicadores.js";

export function classificarSituacaoEstoque(atual: number, precisaRepor: boolean): string {
    if (!Number.isInteger(atual) || atual < 0) {
        throw new RangeError("Estoque inválido: deve ser um inteiro não negativo.");
    }

    if (atual === 0) {
        return "Zerado";
    }

    if (precisaRepor) {
        return "Repor";
    }

    return "Adequado";
}

export function montarTabela(cabecalho: string[], linhas: string[][]): string[] {
    if (cabecalho.length === 0) {
        throw new RangeError("O cabeçalho da tabela não pode ser vazio.");
    }

    for (let l = 0; l < linhas.length; l++) {
        if (linhas[l].length !== cabecalho.length) {
            throw new RangeError(`A linha ${l} não tem ${cabecalho.length} colunas.`);
        }
    }

    const larguras: number[] = [];

    for (let c = 0; c < cabecalho.length; c++) {
        let largura = cabecalho[c].length;

        for (let l = 0; l < linhas.length; l++) {
            if (linhas[l][c].length > largura) {
                largura = linhas[l][c].length;
            }
        }

        larguras.push(largura);
    }

    let topo = "╔";
    let meio = "╠";
    let base = "╚";
    let titulo = "║";

    for (let c = 0; c < cabecalho.length; c++) {
        const borda = gerarBarra(larguras[c] + 2, "═");
        let fechoTopo = "╦";
        let fechoMeio = "╬";
        let fechoBase = "╩";

        if (c === cabecalho.length - 1) {
            fechoTopo = "╗";
            fechoMeio = "╣";
            fechoBase = "╝";
        }

        topo += borda + fechoTopo;
        meio += borda + fechoMeio;
        base += borda + fechoBase;
        titulo += ` ${cabecalho[c].padEnd(larguras[c])} ║`;
    }

    const saida: string[] = [topo, titulo, meio];

    for (let l = 0; l < linhas.length; l++) {
        let linha = "║";

        for (let c = 0; c < cabecalho.length; c++) {
            linha += ` ${linhas[l][c].padEnd(larguras[c])} ║`;
        }

        saida.push(linha);
    }

    saida.push(base);
    return saida;
}

export function montarBarras(linhas: string[][]): string[] {
    let maiorNome = 0;
    let maiorBarra = 0;

    for (let l = 0; l < linhas.length; l++) {
        if (linhas[l].length !== 3) {
            throw new RangeError(`A linha ${l} deve ter nome, barra e percentual.`);
        }

        if (linhas[l][0].length > maiorNome) {
            maiorNome = linhas[l][0].length;
        }

        if (linhas[l][1].length > maiorBarra) {
            maiorBarra = linhas[l][1].length;
        }
    }

    const saida: string[] = [];

    for (let l = 0; l < linhas.length; l++) {
        saida.push(`${linhas[l][0].padEnd(maiorNome)} | ${linhas[l][1].padEnd(maiorBarra)} | ${linhas[l][2]}`);
    }

    return saida;
}
