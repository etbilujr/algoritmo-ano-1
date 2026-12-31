export class ErroDados extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "ErroDados";
    }
}

function descreverFaixa(minimo: number, maximo: number): string {
    if (minimo === -Infinity && maximo === Infinity) {
        return "qualquer número finito";
    }

    if (maximo === Infinity) {
        return `maior ou igual a ${minimo}`;
    }

    if (minimo === -Infinity) {
        return `menor ou igual a ${maximo}`;
    }

    return `entre ${minimo} e ${maximo}`;
}

export function validarNumero(texto: string, minimo: number, maximo: number, campo: string = "valor"): number {
    const limpo = texto.trim();

    if (limpo === "") {
        throw new ErroDados(`${campo}: o texto está vazio.`);
    }

    for (const c of limpo) {
        if (!"0123456789.+-".includes(c)) {
            throw new ErroDados(`${campo}: "${limpo}" não é um número (use ponto decimal).`);
        }
    }

    const valor = Number(limpo);

    if (!Number.isFinite(valor)) {
        throw new ErroDados(`${campo}: "${limpo}" não é um número finito.`);
    }

    if (valor < minimo || valor > maximo) {
        throw new ErroDados(`${campo}: ${valor} fora do intervalo permitido (deve ser ${descreverFaixa(minimo, maximo)}).`);
    }

    return valor;
}

export function validarInteiro(texto: string, minimo: number, maximo: number, campo: string = "valor"): number {
    const valor = validarNumero(texto, minimo, maximo, campo);

    if (!Number.isInteger(valor)) {
        throw new ErroDados(`${campo}: ${valor} não é um número inteiro.`);
    }

    return valor;
}

export function validarBooleano(texto: string, campo: string = "valor"): boolean {
    const limpo = texto.trim();

    if (limpo === "true") {
        return true;
    }

    if (limpo === "false") {
        return false;
    }

    throw new ErroDados(`${campo}: "${limpo}" não é booleano (use apenas true ou false).`);
}

export function validarTexto(texto: string, campo: string = "texto"): string {
    const limpo = texto.trim();

    if (limpo === "") {
        throw new ErroDados(`${campo}: não pode ficar vazio.`);
    }

    return limpo;
}

export function validarEmail(texto: string, campo: string = "e-mail"): string {
    const email = texto.trim();

    if (email === "") {
        throw new ErroDados(`${campo}: não pode ficar vazio.`);
    }

    if (email.includes(" ")) {
        throw new ErroDados(`${campo}: "${email}" contém espaços.`);
    }

    let arrobas = 0;

    for (let i = 0; i < email.length; i++) {
        if (email[i] === "@") {
            arrobas++;
        }
    }

    const posicao = email.indexOf("@");

    if (arrobas !== 1) {
        throw new ErroDados(`${campo}: "${email}" deve ter exatamente um @.`);
    }

    if (posicao < 1) {
        throw new ErroDados(`${campo}: "${email}" precisa ter caracteres antes do @.`);
    }

    const dominio = email.substring(posicao + 1);

    for (let k = 1; k < dominio.length - 1; k++) {
        if (dominio[k] === ".") {
            return email;
        }
    }

    throw new ErroDados(`${campo}: "${email}" precisa de um ponto com caracteres dos dois lados após o @.`);
}

export function prefixarLinha(erro: unknown, linha: number): never {
    if (erro instanceof ErroDados) {
        throw new ErroDados(`Linha ${linha}: ${erro.message}`);
    }

    throw erro;
}

export function ehErroPrevisto(erro: unknown): erro is ErroDados | RangeError {
    return erro instanceof ErroDados || erro instanceof RangeError;
}
