import { input } from "@inquirer/prompts";

let senha = "";
let valida = false;

while (!valida) {
    senha = await input({ message: "Digite a senha: " });

    valida = true;

    if (senha.length < 10) {
        console.log("Erro: a senha deve ter pelo menos 10 caracteres.");
        valida = false;
    }

    if (!/[0-9]/.test(senha)) {
        console.log("Erro: a senha deve conter pelo menos um algarismo.");
        valida = false;
    }

    if (senha.includes(" ")) {
        console.log("Erro: a senha não pode conter espaços.");
        valida = false;
    }

    if (!valida) {
        console.log("Tente novamente.");
    }
}

console.log(`Quantidade de caracteres: ${senha.length}`);