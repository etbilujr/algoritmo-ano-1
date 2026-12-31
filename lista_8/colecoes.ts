export function somar(valores: number[]): number {
    let total = 0;

    for (let i = 0; i < valores.length; i++) {
        if (!Number.isFinite(valores[i])) {
            throw new RangeError(`Valor não finito na posição ${i}.`);
        }
        total += valores[i];
    }

    return total;
}

export function calcularMedia(valores: number[]): number {
    if (valores.length === 0) {
        throw new RangeError("Não é possível calcular a média de um array vazio.");
    }

    return somar(valores) / valores.length;
}
