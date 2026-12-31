import { input } from "@inquirer/prompts";

let codigo = "";

while (true) {
    codigo = await input({ message: "Digite o código (até 20 caracteres): " });

    if (codigo.length < 1 || codigo.length > 20) {
        console.log("Erro: o código deve ter de 1 a 20 caracteres. Tente novamente.");
        continue;
    }
    break;
}

let letras = 0;
let algarismos = 0;
let invalidos = 0;

for (let i = 0; i < codigo.length; i++) {
    const c = codigo[i];

    if (c >= "A" && c <= "Z") {
        letras++;
    } else if (c >= "0" && c <= "9") {
        algarismos++;
    } else {
        invalidos++;
        console.log(`Caractere inválido "${c}" na posição ${i + 1}.`);
    }
}

console.log("\n===== RESULTADO =====");

if (letras === 0) {
    console.log("Critério não atendido: o código precisa ter pelo menos uma letra maiúscula.");
}
if (algarismos === 0) {
    console.log("Critério não atendido: o código precisa ter pelo menos um algarismo.");
}

if (invalidos === 0 && letras > 0 && algarismos > 0) {
    console.log("Código válido.");
} else {
    console.log("Código inválido.");
}