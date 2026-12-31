import { input } from "@inquirer/prompts";

let ano: number = Number(await input({message:'Digite um ano:'}));

if ((ano % 400 === 0)) {
    console.log(`${ano} é um ano bissexto por ser divisível por 400.`);
} else if (ano % 4 === 0 && ano % 100 !== 0) {
    console.log(`${ano} é um ano bissexto por ser divisível por 4 e não por 100.`);
} else {
    console.log(`${ano} não é um ano bissexto.`);
}