import { somarColuna } from "./matrizes.js";

export function cabecalhoRelatorio(): string[] {
    return ["produto", "estoque_final", "unidades_vendidas", "receita", "percentual_meta", "classificacao", "barra"];
}

export function totaisPorPeriodo(vendas: number[][], receitas: number[][]): number[][] {
    if (vendas.length === 0 || vendas.length !== receitas.length || vendas[0].length !== receitas[0].length) {
        throw new RangeError("As matrizes de vendas e receitas devem ter as mesmas dimensões e não ser vazias.");
    }

    const totais: number[][] = [];

    for (let j = 0; j < vendas[0].length; j++) {
        totais.push([somarColuna(vendas, j), somarColuna(receitas, j)]);
    }

    return totais;
}

export function produtosComMaiorReceita(receitas: number[], ativos: boolean[]): number[] {
    if (receitas.length !== ativos.length) {
        throw new RangeError("Receitas e estados ativos devem ter o mesmo tamanho.");
    }

    let maior = -1;

    for (let i = 0; i < receitas.length; i++) {
        if (ativos[i] && receitas[i] > maior) {
            maior = receitas[i];
        }
    }

    const indices: number[] = [];

    if (maior < 0) {
        return indices;
    }

    for (let i = 0; i < receitas.length; i++) {
        if (ativos[i] && Math.abs(receitas[i] - maior) < 0.000001) {
            indices.push(i);
        }
    }

    return indices;
}

export function montarLinhasRelatorio(
    nomes: string[],
    estoques: number[],
    unidades: number[],
    receitas: number[],
    percentuais: number[],
    classificacoes: string[],
    barras: string[]
): string[][] {
    const n = nomes.length;

    if (estoques.length !== n || unidades.length !== n || receitas.length !== n
        || percentuais.length !== n || classificacoes.length !== n || barras.length !== n) {
        throw new RangeError("Todos os arrays do relatório devem ter o mesmo tamanho.");
    }

    const linhas: string[][] = [];

    for (let i = 0; i < n; i++) {
        linhas.push([
            nomes[i],
            String(estoques[i]),
            String(unidades[i]),
            receitas[i].toFixed(2),
            percentuais[i].toFixed(1),
            classificacoes[i],
            barras[i]
        ]);
    }

    return linhas;
}
