import { lerTexto } from "./entrada.js";

function exibirBoasVindas(): void {
    console.log("Bem-vindo(a) ao sistema!");
}

function montarMensagem(nome: string, setor: string): string {
    return `Olá, ${nome}! Você está cadastrado(a) no setor ${setor}.`;
}

const nome = await lerTexto("Digite o nome: ");
const setor = await lerTexto("Digite o setor: ");

console.log("\n===== MENSAGENS =====");
exibirBoasVindas();
console.log(montarMensagem(nome, setor));

console.log("\n===== TESTE DA FUNÇÃO PARAMETRIZADA =====");
const esperada = "Olá, " + nome + "! Você está cadastrado(a) no setor " + setor + ".";

if (montarMensagem(nome, setor) === esperada) {
    console.log("Teste aprovado: a mensagem retornada é a esperada.");
} else {
    console.log("Teste reprovado: a mensagem retornada é diferente da esperada.");
}
