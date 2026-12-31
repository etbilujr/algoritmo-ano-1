import { input } from "@inquirer/prompts";
import { lerInteiro, lerTexto } from "./entrada.js";
import { normalizarNome, validarEmail } from "./texto.js";

const quantidade = await lerInteiro("Digite a quantidade de clientes: ", 1, Infinity);
const clientes: string[][] = [];

for (let i = 0; i < quantidade; i++) {
    const nome = normalizarNome(await lerTexto(`Digite o nome do cliente ${i + 1}: `));

    while (true) {
        const email = (await input({ message: `Digite o e-mail de ${nome}: ` })).trim();

        if (!validarEmail(email)) {
            console.log("Erro: e-mail inválido. Tente novamente.");
            continue;
        }

        let duplicado = false;

        for (let j = 0; j < clientes.length; j++) {
            if (clientes[j][1].toLowerCase() === email.toLowerCase()) {
                duplicado = true;
            }
        }

        if (duplicado) {
            console.log("Erro: e-mail já cadastrado. Tente novamente.");
            continue;
        }

        clientes.push([nome, email]);
        break;
    }
}

const dominio = await lerTexto("Digite o domínio para consulta (ex.: exemplo.com): ");
let encontrados = 0;

console.log(`\n===== CLIENTES DO DOMÍNIO ${dominio} =====`);
for (let i = 0; i < clientes.length; i++) {
    const dominioEmail = clientes[i][1].substring(clientes[i][1].indexOf("@") + 1);

    if (dominioEmail.toLowerCase() === dominio.toLowerCase()) {
        encontrados++;
        console.log(`${clientes[i][0]} - ${clientes[i][1]}`);
    }
}

if (encontrados === 0) {
    console.log("Nenhum cliente encontrado nesse domínio.");
}
