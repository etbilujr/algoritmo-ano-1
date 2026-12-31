export function calcularVariacao(anterior: number, atual: number): number {
    if (!Number.isFinite(anterior) || !Number.isFinite(atual) || anterior < 0 || atual < 0) {
        throw new RangeError("Valores inválidos: devem ser finitos e não negativos.");
    }

    if (anterior === 0) {
        throw new RangeError("O valor anterior é zero: a variação não pode ser calculada.");
    }

    return (atual - anterior) / anterior * 100;
}

export function calcularPercentual(parte: number, total: number): number {
    if (!Number.isFinite(parte) || !Number.isFinite(total) || parte < 0 || total < 0) {
        throw new RangeError("Valores inválidos: devem ser finitos e não negativos.");
    }

    if (total === 0) {
        throw new RangeError("O total é zero: o percentual não pode ser calculado.");
    }

    return parte / total * 100;
}
