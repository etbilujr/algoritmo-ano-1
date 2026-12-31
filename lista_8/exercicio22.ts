import { lerInteiro, lerTexto } from "./entrada.js";

function encontrarComuns(lista1: string[], lista2: string[]): string[] {
    const comuns: string[] = [];

    for (let i = 0; i < lista1.length; i++) {
        const codigo = lista1[i].toLowerCase();
        const naSegunda = lista2.some((item) => item.toLowerCase() === codigo);
        const jaIncluido = comuns.some((item) => item.toLowerCase() === codigo);

        if (naSegunda && !jaIncluido) {
            comuns.push(lista1[i]);
        }
    }

    return comuns;
}

const quantidade1 = await lerInteiro("Digite a quantidade de códigos da primeira lista: ", 1, Infinity);
const lista1: string[] = [];

for (let i = 0; i < quantidade1; i++) {
    lista1.push(await lerTexto(`Primeira lista - código ${i + 1}: `));
}

const quantidade2 = await lerInteiro("Digite a quantidade de códigos da segunda lista: ", 1, Infinity);
const lista2: string[] = [];

for (let i = 0; i < quantidade2; i++) {
    lista2.push(await lerTexto(`Segunda lista - código ${i + 1}: `));
}

const comuns = encontrarComuns(lista1, lista2);

console.log("\n===== CÓDIGOS PRESENTES NAS DUAS LISTAS =====");

if (comuns.length > 0) {
    console.log(comuns.join(", "));
} else {
    console.log("A interseção está vazia: nenhum código aparece nas duas listas.");
}
