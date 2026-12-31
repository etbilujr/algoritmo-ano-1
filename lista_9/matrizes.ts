function validarMatriz(matriz: number[][]): void {
    if (matriz.length === 0 || matriz[0].length === 0) {
        throw new RangeError("A matriz não pode ser vazia.");
    }

    for (let i = 0; i < matriz.length; i++) {
        if (matriz[i].length !== matriz[0].length) {
            throw new RangeError(`A matriz não é retangular: a linha ${i} tem tamanho diferente.`);
        }

        for (let j = 0; j < matriz[i].length; j++) {
            if (!Number.isFinite(matriz[i][j])) {
                throw new RangeError(`Valor não finito na linha ${i}, coluna ${j}.`);
            }
        }
    }
}

export function somarLinha(matriz: number[][], linha: number): number {
    validarMatriz(matriz);

    if (!Number.isInteger(linha) || linha < 0 || linha >= matriz.length) {
        throw new RangeError(`Linha ${linha} inexistente.`);
    }

    let soma = 0;

    for (let j = 0; j < matriz[linha].length; j++) {
        soma += matriz[linha][j];
    }

    return soma;
}

export function somarColuna(matriz: number[][], coluna: number): number {
    validarMatriz(matriz);

    if (!Number.isInteger(coluna) || coluna < 0 || coluna >= matriz[0].length) {
        throw new RangeError(`Coluna ${coluna} inexistente.`);
    }

    let soma = 0;

    for (let i = 0; i < matriz.length; i++) {
        soma += matriz[i][coluna];
    }

    return soma;
}
