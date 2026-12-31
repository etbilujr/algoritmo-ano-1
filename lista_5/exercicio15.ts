import { input } from "@inquirer/prompts";

let aprovados = 0;
let cancelados = 0;
let revisao = 0;

while (true) {
    const protocolo = (await input({ message: "Digite o protocolo (A, C e R): " })).toUpperCase();

    aprovados = 0;
    cancelados = 0;
    revisao = 0;
    let valido = protocolo.length > 0;

    for (const c of protocolo) {
        if (c === "A") {
            aprovados++;
        } else if (c === "C") {
            cancelados++;
        } else if (c === "R") {
            revisao++;
        } else {
            valido = false;
        }
    }

    if (!valido) {
        console.log("Erro: o protocolo deve ter apenas os caracteres A, C e R. Tente novamente.");
        continue;
    }
    break;
}

let meta = 0;

while (true) {
    meta = Number(await input({ message: "Digite a meta de aprovados: " }));

    if (meta < 0) {
        console.log("Erro: a meta não pode ser negativa. Tente novamente.");
        continue;
    }
    break;
}

let maior = aprovados;

if (cancelados > maior) {
    maior = cancelados;
}
if (revisao > maior) {
    maior = revisao;
}

console.log("\n===== RESUMO =====");
console.log(`Aprovados: ${aprovados}`);
console.log(`Cancelados: ${cancelados}`);
console.log(`Em revisão: ${revisao}`);

if (aprovados === 0) {
    console.log("A situação Aprovado não aparece.");
}
if (cancelados === 0) {
    console.log("A situação Cancelado não aparece.");
}
if (revisao === 0) {
    console.log("A situação Em revisão não aparece.");
}

console.log(`Situação(ões) de maior frequência (${maior}):`);

if (aprovados === maior) {
    console.log("- Aprovado");
}
if (cancelados === maior) {
    console.log("- Cancelado");
}
if (revisao === maior) {
    console.log("- Em revisão");
}

if (aprovados >= meta) {
    console.log(`Meta de ${meta} aprovados cumprida.`);
} else {
    console.log(`Meta de ${meta} aprovados não cumprida. Faltam ${meta - aprovados}.`);
}