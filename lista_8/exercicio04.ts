import { lerInteiro, lerTexto } from "./entrada.js";

function normalizarTexto(texto: string): string {
    return texto.trim().toLowerCase();
}

function gerarIdentificador(nome: string, sobrenome: string, ano: number): string {
    return `${normalizarTexto(nome)}.${normalizarTexto(sobrenome)}.${ano}`;
}

const nome = await lerTexto("Digite o nome: ");
const sobrenome = await lerTexto("Digite o sobrenome: ");
const ano = await lerInteiro("Digite o ano de nascimento: ", 1, Infinity);
const consulta = await lerTexto("Digite o identificador para consulta: ");

const identificador = gerarIdentificador(nome, sobrenome, ano);

console.log("\n===== RESUMO =====");
console.log(`Identificador gerado: ${identificador}`);

if (normalizarTexto(consulta) === identificador) {
    console.log("O identificador consultado corresponde ao gerado.");
} else {
    console.log("O identificador consultado não corresponde ao gerado.");
}
