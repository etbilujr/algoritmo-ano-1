import { input } from "@inquirer/prompts";

function validarCriterio(senha: string, verificar: (texto: string) => boolean): boolean {
    return verificar(senha);
}

const verificacoes: ((texto: string) => boolean)[] = [
    (texto) => texto.length >= 10,
    (texto) => {
        for (const c of texto) {
            if (c.toLowerCase() !== c.toUpperCase()) {
                return true;
            }
        }
        return false;
    },
    (texto) => {
        for (const c of texto) {
            if (c >= "0" && c <= "9") {
                return true;
            }
        }
        return false;
    },
    (texto) => !texto.includes(" ")
];

const mensagens: string[] = [
    "a senha deve ter pelo menos 10 caracteres.",
    "a senha deve conter pelo menos uma letra.",
    "a senha deve conter pelo menos um algarismo.",
    "a senha não pode conter espaços."
];

let tamanho = 0;

while (true) {
    const senha = await input({ message: "Digite a senha: " });
    let falhas = 0;

    for (let i = 0; i < verificacoes.length; i++) {
        if (!validarCriterio(senha, verificacoes[i])) {
            console.log(`Erro: ${mensagens[i]}`);
            falhas++;
        }
    }

    if (falhas > 0) {
        console.log("Tente novamente.");
        continue;
    }

    tamanho = senha.length;
    break;
}

console.log(`Quantidade de caracteres: ${tamanho}`);
