import { input } from "@inquirer/prompts";

let frase = "";

while (true) {
    frase = await input({ message: "Digite uma frase: " });

    if (frase.length === 0) {
        console.log("Erro: a frase não pode estar vazia. Tente novamente.");
        continue;
    }
    break;
}

let maiusculas = 0;
let minusculas = 0;
let algarismos = 0;
let espacos = 0;
let outros = 0;
let vogais = 0;

for (const c of frase) {
    if ((c >= "A" && c <= "Z") || "ÁÀÂÃÉÊÍÓÔÕÚÇ".includes(c)) {
        maiusculas++;
    } else if (c !== c.toUpperCase()) {
        minusculas++;
    } else if (c >= "0" && c <= "9") {
        algarismos++;
    } else if (c === " ") {
        espacos++;
    } else {
        outros++;
    }

    if ("AEIOUÁÀÂÃÉÊÍÓÔÕÚ".includes(c.toUpperCase())) {
        vogais++;
    }
}

let maior = maiusculas;

if (minusculas > maior) {
    maior = minusculas;
}
if (algarismos > maior) {
    maior = algarismos;
}
if (espacos > maior) {
    maior = espacos;
}
if (outros > maior) {
    maior = outros;
}

console.log("\n===== RESUMO =====");
console.log(`Letras maiúsculas: ${maiusculas}`);
console.log(`Letras minúsculas: ${minusculas}`);
console.log(`Algarismos: ${algarismos}`);
console.log(`Espaços: ${espacos}`);
console.log(`Outros caracteres: ${outros}`);
console.log(`Vogais (maiúsculas ou minúsculas): ${vogais}`);
console.log(`Categoria(s) com mais ocorrências (${maior}):`);

if (maiusculas === maior) {
    console.log("- Letras maiúsculas");
}
if (minusculas === maior) {
    console.log("- Letras minúsculas");
}
if (algarismos === maior) {
    console.log("- Algarismos");
}
if (espacos === maior) {
    console.log("- Espaços");
}
if (outros === maior) {
    console.log("- Outros caracteres");
}