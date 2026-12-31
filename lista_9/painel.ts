export function gerarBarra(quantidade: number, simbolo: string): string {
    if (!Number.isInteger(quantidade) || quantidade < 0) {
        throw new RangeError("Quantidade inválida: deve ser um inteiro não negativo.");
    }

    if (simbolo.trim() === "") {
        throw new RangeError("Símbolo inválido: não pode ser vazio.");
    }

    let barra = "";

    for (let i = 0; i < quantidade; i++) {
        barra += simbolo;
    }

    return barra;
}

export function classificarProduto(ativo: boolean, reposicao: boolean, percentual: number): string {
    if (!Number.isFinite(percentual) || percentual < 0) {
        throw new RangeError("Percentual inválido: deve ser finito e não negativo.");
    }

    if (!ativo) {
        return "Inativo";
    }

    if (reposicao) {
        return "Repor";
    }

    if (percentual < 80) {
        return "Atenção";
    }

    return "Em dia";
}
