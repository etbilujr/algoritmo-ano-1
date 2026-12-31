export function atualizarEstoque(atual: number, tipo: string, quantidade: number): number {
    if (!Number.isInteger(atual) || atual < 0) {
        throw new RangeError("Estoque atual inválido: deve ser um inteiro não negativo.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new RangeError("Quantidade inválida: deve ser um inteiro positivo.");
    }

    if (tipo !== "E" && tipo !== "S") {
        throw new RangeError("Tipo inválido: use E para entrada ou S para saída.");
    }

    if (tipo === "S") {
        if (quantidade > atual) {
            throw new RangeError(`Saída de ${quantidade} maior que o estoque (${atual}).`);
        }
        return atual - quantidade;
    }

    return atual + quantidade;
}

export function precisaReposicao(atual: number, minimo: number): boolean {
    if (!Number.isInteger(atual) || atual < 0) {
        throw new RangeError("Estoque atual inválido: deve ser um inteiro não negativo.");
    }

    if (!Number.isInteger(minimo) || minimo < 0) {
        throw new RangeError("Estoque mínimo inválido: deve ser um inteiro não negativo.");
    }

    return atual < minimo;
}
