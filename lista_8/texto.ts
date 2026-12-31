export function normalizarNome(texto: string): string {
    return texto.trim().toUpperCase();
}

export function validarEmail(email: string): boolean {
    if (email.includes(" ")) {
        return false;
    }

    let arrobas = 0;

    for (let i = 0; i < email.length; i++) {
        if (email[i] === "@") {
            arrobas++;
        }
    }

    const posicao = email.indexOf("@");

    if (arrobas !== 1 || posicao < 1) {
        return false;
    }

    const dominio = email.substring(posicao + 1);

    for (let k = 1; k < dominio.length - 1; k++) {
        if (dominio[k] === ".") {
            return true;
        }
    }

    return false;
}
