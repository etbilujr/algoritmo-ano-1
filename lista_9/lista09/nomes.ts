import { ErroDados } from "./validacao.js";

export function normalizarNome(nome: string): string {
    const normalizado = nome.trim().toUpperCase();

    if (normalizado === "") {
        throw new ErroDados("O nome não pode ficar vazio.");
    }

    return normalizado;
}

export function nomesUnicos(nomes: string[]): boolean {
    const normalizados: string[] = [];

    for (let i = 0; i < nomes.length; i++) {
        normalizados.push(normalizarNome(nomes[i]));
    }

    for (let i = 0; i < normalizados.length; i++) {
        for (let j = i + 1; j < normalizados.length; j++) {
            if (normalizados[i] === normalizados[j]) {
                return false;
            }
        }
    }

    return true;
}
