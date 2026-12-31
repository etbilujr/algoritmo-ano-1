import { input } from "@inquirer/prompts";

let quantidade = 0;

while (true) {
    quantidade = Number(await input({ message: "Digite a quantidade de usuários: " }));

    if (isNaN(quantidade) || quantidade < 1 || quantidade % 1 !== 0) {
        console.log("Erro: a quantidade deve ser um inteiro positivo. Tente novamente.");
        continue;
    }
    break;
}

const nomes: string[] = [];
const emails: string[] = [];

for (let i = 0; i < quantidade; i++) {
    let nome = "";
    let email = "";

    while (true) {
        nome = (await input({ message: `Digite o nome do usuário ${i + 1}: ` })).trim();

        if (nome === "") {
            console.log("Erro: o nome não pode ser vazio. Tente novamente.");
            continue;
        }
        break;
    }

    while (true) {
        email = await input({ message: `Digite o e-mail de ${nome}: ` });

        let arrobas = 0;
        let espacos = 0;

        for (let k = 0; k < email.length; k++) {
            if (email[k] === "@") {
                arrobas++;
            }
            if (email[k] === " ") {
                espacos++;
            }
        }

        const posArroba = email.indexOf("@");
        let temPonto = false;

        for (let k = posArroba + 2; k < email.length - 1; k++) {
            if (email[k] === ".") {
                temPonto = true;
            }
        }

        if (espacos > 0 || arrobas !== 1 || posArroba < 1 || !temPonto) {
            console.log("Erro: e-mail inválido. Tente novamente.");
            continue;
        }

        let duplicado = false;

        for (let j = 0; j < emails.length; j++) {
            if (emails[j].toLowerCase() === email.toLowerCase()) {
                duplicado = true;
            }
        }

        if (duplicado) {
            console.log("Erro: e-mail já cadastrado. Tente novamente.");
            continue;
        }
        break;
    }

    nomes.push(nome);
    emails.push(email);
}

let dominio = "";

while (true) {
    dominio = (await input({ message: "Digite o domínio para consulta (ex.: exemplo.com): " })).trim();

    if (dominio === "") {
        console.log("Erro: o domínio não pode ser vazio. Tente novamente.");
        continue;
    }
    break;
}

let encontrados = 0;

console.log(`\n===== USUÁRIOS DO DOMÍNIO ${dominio} =====`);
for (let i = 0; i < emails.length; i++) {
    const dominioEmail = emails[i].substring(emails[i].indexOf("@") + 1);

    if (dominioEmail.toLowerCase() === dominio.toLowerCase()) {
        encontrados++;
        console.log(`${nomes[i]} - ${emails[i]}`);
    }
}

if (encontrados === 0) {
    console.log("Nenhum usuário encontrado nesse domínio.");
}