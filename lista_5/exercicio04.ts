import { input } from "@inquirer/prompts";

let tentativas = 0;
let senhaCorreta = "1234";

while (true) {
    const user = await input({ message: "Digite o nome de usuário: " });

    if (user.length < 4){
        console.log("Erro: o nome de usuário deve ter pelo menos 4 caracteres. Tente novamente.");
        continue;
    }
    break;
}
while (tentativas < 3) {
    const senha = await input({ message: "Digite a senha numérica: " });

    if (senha === senhaCorreta) {
        console.log("Acesso concedido.");
        break;
    } else {
        tentativas++;
        console.log(`Senha incorreta. Tente novamente.`);
    }
}
if (tentativas === 3) {
    console.log("Acesso negado. Conta bloqueada.")
}