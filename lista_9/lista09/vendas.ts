export function calcularSubtotal(preco: number, quantidade: number): number {
    if (!Number.isFinite(preco) || preco < 0) {
        throw new RangeError("Preço inválido: deve ser um número finito não negativo.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        throw new RangeError("Quantidade inválida: deve ser um inteiro não negativo.");
    }

    return preco * quantidade;
}

export function calcularPercentual(realizado: number, meta: number): number {
    if (!Number.isFinite(realizado) || realizado < 0) {
        throw new RangeError("Valor realizado inválido: deve ser finito e não negativo.");
    }

    if (!Number.isFinite(meta) || meta <= 0) {
        throw new RangeError("Meta inválida: deve ser finita e positiva.");
    }

    return realizado / meta * 100;
}
