import { input } from "@inquirer/prompts";

let decimal = 0;

while (true) {
    const binario = await input({ message: "Digite um número binário (até 16 caracteres): " });

    let valido = binario.length >= 1 && binario.length <= 16;
    decimal = 0;

    for (const c of binario) {
        if (c === "0") {
            decimal = decimal * 2;
        } else if (c === "1") {
            decimal = decimal * 2 + 1;
        } else {
            valido = false;
        }
    }

    if (!valido) {
        console.log("Erro: digite de 1 a 16 caracteres, apenas 0 e 1. Tente novamente.");
        continue;
    }

    console.log(`Valor decimal: ${decimal}`);
    break;
}