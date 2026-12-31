export function calcularSubtotal(preco: number, quantidade: number): number {
    if (!Number.isFinite(preco) || preco < 0) {
        throw new RangeError("Preço inválido: deve ser um número finito não negativo.");
    }

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        throw new RangeError("Quantidade inválida: deve ser um inteiro não negativo.");
    }

    return preco * quantidade;
}

export function aplicarDesconto(valor: number, percentual: number): number {
    if (!Number.isFinite(valor) || valor < 0) {
        throw new RangeError("Valor inválido: deve ser um número finito não negativo.");
    }

    if (!Number.isFinite(percentual) || percentual < 0 || percentual > 100) {
        throw new RangeError("Percentual inválido: deve estar entre 0 e 100.");
    }

    return valor - valor * (percentual / 100);
}
